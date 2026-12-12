import { MENU } from "@/data/story/menu";
import { NPC_WORD } from "@/data/story/scenes";
import type { StoryMeta } from "@/data/stories/types";
import type { BackgroundId, MemoryPatch, NpcId, ServiceStatus, StoryChoice, StoryEvent, StoryLevel, StoryLine } from "@/types/story";
import { choiceIssues, choicesFor } from "./choiceValidator";
import { fittingTexts, paraphraseCoverage } from "./replayParaphraseEngine";
import { mixueWriterKeys } from "./mixueMemory";
import { auditContinuity } from "./continuityAuditor";

/*
 * Story logic auditor. Walks every event of every story in play order and reports what would
 * break the story for a learner:
 *
 *   structure   duplicate ids, empty arcs, too few replay variants, malformed recall keys
 *   choices     every variant (first play and replays) passes the multiple-choice rule
 *   replay      consecutive plays never show the same reply word for word
 *   memory      every recall read has an earlier writer with the same canonical value;
 *               memory-writing replies keep their index across paraphrase sets
 *   branching   replies that write different memory get their own NPC reply
 *   services    a scene's lines agree with its service status (支持 / 暂不支持 / 视门店情况而定)
 *   npc         one speaking NPC per scene, standing in a zone that fits their role
 *   chronology  Haidilao: no NPC names a soup base before the soup is chosen in that level
 *   level       HSK 1–2 replies stay short; no textbook phrasing; pinyin and translations present
 *   continuity  after a story's first level: no first-visit phrasing, and returning characters remember the learner
 *
 * Errors break the story and fail the test; warnings are worth a look and are listed in the report.
 */

export type Severity = "error" | "warn";
export interface AuditIssue {
  story: string;
  event: string;
  rule: string;
  severity: Severity;
  detail: string;
}

const HAN = /\p{Script=Han}/u;
const hanLen = (s: string) => [...s.replace(/\{\w+\}/g, "")].filter((c) => HAN.test(c)).length;

/** Where each NPC may stand. Vendors stand at their own stall, or at the shared scale / pay / entrance. */
const NPC_ZONES: Partial<Record<NpcId, BackgroundId[]>> = {
  greeter_xiaolin: ["entrance_facade", "reception_desk", "waiting_area"],
  server_xiaochen: ["dining_booth", "waiting_area", "sauce_bar", "noodle_stage", "entrance_facade"],
  noodle_master_wang: ["sauce_bar", "noodle_stage", "dining_booth"],
  cashier_xiaoyu: ["checkout_counter"],
  local_friend_anu: ["entrance_facade", "reception_desk", "waiting_area", "dining_booth", "sauce_bar", "noodle_stage", "checkout_counter"],
};
/* 求职冒险 (星禾零售集团): each role only appears where that person would really talk to a candidate. */
const RJ_ONLINE: BackgroundId[] = ["rj_portal", "rj_chat"];
Object.assign(NPC_ZONES, {
  rjob_lin: [...RJ_ONLINE, "rj_reception", "rj_interview", "rj_hr_room"],
  rjob_wang: ["rj_interview", "rj_boardroom", "rj_case_room"],
  rjob_chen: ["rj_interview", "rj_case_room", "rj_presentation"],
  rjob_li: ["rj_store_floor", "rj_service_desk", "rj_checkout", "rj_manager_office"],
  rjob_zhang: ["rj_boardroom", "rj_case_room", "rj_presentation"],
  rjob_zhou: [...RJ_ONLINE, "rj_reception", "rj_home"],
  rjob_zhao: [...RJ_ONLINE, "rj_home"],
  rjob_liu: ["rj_boardroom", "rj_case_room", "rj_hr_room", "rj_reception"],
  rjob_friend: [...RJ_ONLINE, "rj_home"],
} satisfies Partial<Record<NpcId, BackgroundId[]>>);
/* 城市出行记: station staff in stations, the driver at the kerb or in the car; 客服 only ever on the phone. */
const MD_STATIONS: BackgroundId[] = ["shanghai_metro_entrance", "metro_ticket_hall", "metro_platform_train", "beijing_transfer_hub", "night_concert_station", "metro_lost_and_found"];
const MD_STREET: BackgroundId[] = ["shenzhen_office_exit", "chengdu_didi_pickup", "rainy_hangzhou_street", "didi_car_interior"];
Object.assign(NPC_ZONES, {
  metro_staff: MD_STATIONS,
  driver_wang: ["chengdu_didi_pickup", "didi_car_interior", "rainy_hangzhou_street"],
  airport_staff: ["guangzhou_airport_terminal"],
  panel_speaker: ["tech_conference_stage"],
  didi_support: MD_STREET,
  auntie_chen: [...MD_STATIONS, ...MD_STREET],
  colleague_xiaoli: [...MD_STATIONS, ...MD_STREET],
  friend_xiaozhang: [...MD_STATIONS, ...MD_STREET, "guangzhou_airport_terminal"],
} satisfies Partial<Record<NpcId, BackgroundId[]>>);
/* 北京大学租房记: each role only speaks where that person would be. */
Object.assign(NPC_ZONES, {
  pku_wang: ["pku_campus", "pku_guestroom", "pku_shared", "pku_forum"],
  pku_li: ["pku_weigongcun", "pku_shared", "pku_studio", "pku_legal"],
  pku_zhang: ["pku_agency", "pku_studio", "pku_forum"],
  pku_chen: ["pku_shared"],
  pku_anna: ["pku_campus", "pku_guestroom", "pku_shared", "pku_forum"],
  pku_wuye: ["pku_property"],
  pku_neighbor: ["pku_shared"],
  pku_legal: ["pku_legal"],
  pku_office: ["pku_campus", "pku_forum"],
} satisfies Partial<Record<NpcId, BackgroundId[]>>);
const SHARED_MARKET: BackgroundId[] = ["gzm_entrance", "gzm_scale", "gzm_pay"];

/** Textbook phrasing nobody says at a counter, with what people actually say. */
const TEXTBOOK: Array<[RegExp, string]> = [
  [/商品的价格是多少/, "这个多少钱？"],
  [/我希望购买/, "给我来…"],
  [/我想要购买/, "我要… / 来…"],
  [/\d+克/, "斤 / 两"],
  [/请问.*的价格是/, "…怎么卖？"],
  [/我想要支付/, "我扫码 / 怎么付？"],
  [/请给我们添加/, "麻烦加点…"],
];

/** Words that tell the learner a service is off, or depends on the branch. */
const NEG = /(暂不|不支持|没有这个服务|做不了|不能|不行|没开通|停了|坏了|用不了|不提供|没法|不了)/;
const MAYBE = /(看门店|视门店|不一定|要看|得看|问一下|确认|试试|不确定|有的店|每家店|看情况)/;

const BROTHS = MENU.filter((m) => m.category === "broths").map((m) => m.zh);

const lineText = (l: StoryLine) => l.chinese;

function writerKeys(p: MemoryPatch | undefined): string[] {
  if (!p) return [];
  const out: string[] = [];
  if (p.spice !== undefined && p.spice) out.push(`spice:${p.spice}`);
  if (p.soup) out.push(`soup:${p.soup}`);
  if (p.dislike) out.push(`dislike:${p.dislike}`);
  for (const o of p.order ?? []) out.push(`order:${o}`, "ordered");
  if (p.allergy) out.push("allergy", `allergy:${p.allergy}`);
  if (p.budget != null) out.push("budget");
  if (p.birthday) out.push("birthday");
  if (p.party != null) out.push("party");
  if (p.goal) out.push("goal");
  for (const b of p.buy ?? []) out.push(`buy:${b}`, "buy");
  if (p.bones) out.push(`bones:${p.bones}`);
  // 瑞幸咖啡 coffee profile: read back as "coffee:temp:冰", "coffee:cat:latte", "coffee:coworker"…
  const c = p.coffee;
  if (c) {
    if (c.favoriteCategory) out.push(`coffee:cat:${c.favoriteCategory}`);
    if (c.preferredTemp) out.push(`coffee:temp:${c.preferredTemp}`, ...(c.preferredTemp === "少冰" || c.preferredTemp === "去冰" ? ["coffee:temp:冰"] : []));
    if (c.preferredSweetness) out.push(`coffee:sweet:${c.preferredSweetness}`);
    if (c.preferredMilk) out.push(`coffee:milk:${c.preferredMilk}`);
    if (c.coworkerUsualDrink) out.push("coffee:coworker");
    if (c.pastOrderMistake) out.push("coffee:mistake");
    if (c.budgetPerDrink != null) out.push("coffee:budget");
    if (c.order) out.push("coffee:regular");
  }
  out.push(...mixueWriterKeys(p.mixue));
  for (const [k, v] of Object.entries(p.cand ?? {})) out.push(`cand:${k}=${v}`, `cand:${k}`);
  return out;
}

const RECALL_KEYS = new Set(["ordered", "dislike", "spice", "soup", "order", "allergy", "budget", "birthday", "party", "goal", "buy", "bones", "regular", "coffee", "mixue", "cand"]);

/** Every event of a story, in play order. */
export function eventsInOrder(levels: StoryLevel[]): Array<{ level: StoryLevel; event: StoryEvent }> {
  const out: Array<{ level: StoryLevel; event: StoryEvent }> = [];
  for (const level of levels) for (const arc of level.arcs) for (const event of arc.events) out.push({ level, event });
  return out;
}

export function auditStory(story: StoryMeta, opts: { minVariants?: number } = {}): AuditIssue[] {
  const minVariants = opts.minVariants ?? 3;
  const levels = story.levels();
  const issues: AuditIssue[] = [];
  const add = (event: string, rule: string, severity: Severity, detail: string) => issues.push({ story: story.id, event, rule, severity, detail });

  const ids = new Set<string>();
  const written = new Set<string>();
  let buys = 0;

  for (const l of levels) for (const a of l.arcs) if (!a.events.length) add(a.id, "structure", "error", "arc has no events");

  // Haidilao chronology: soup chosen per level.
  let soupLevel = -1;

  for (const { level, event: e } of eventsInOrder(levels)) {
    const lv = level.level;
    if (ids.has(e.id)) add(e.id, "structure", "error", "duplicate event id");
    ids.add(e.id);
    if (e.variants.length < minVariants) add(e.id, "replay", "error", `only ${e.variants.length} variant(s); replays need ${minVariants}`);

    // ---- choices: every variant is a valid multiple-choice turn
    for (const v of [...e.variants, ...e.variants.flatMap((x) => x.turns ?? [])]) {
      const list: StoryChoice[] = choicesFor(e, v, levels);
      for (const i of choiceIssues(v.variantId, list)) add(e.id, "choices", "error", `${v.variantId}: ${i.problem}`);
      for (const o of v.options) {
        if (!o.pinyinTemplate || HAN.test(o.pinyinTemplate.replace(/\{\w+\}/g, ""))) add(e.id, "level", "error", `bad pinyin: ${o.chineseTemplate}`);
        if (!o.translationsByLang.en || !o.translationsByLang.vi) add(e.id, "level", "error", `missing translation: ${o.chineseTemplate}`);
        for (const [re, better] of TEXTBOOK) if (re.test(o.chineseTemplate)) add(e.id, "level", "error", `textbook phrasing "${o.chineseTemplate}" (say ${better})`);
        if (o.isCorrect !== false && lv <= 2 && hanLen(o.chineseTemplate) > 12) add(e.id, "level", "warn", `HSK ${lv} reply is long (${hanLen(o.chineseTemplate)} chars): ${o.chineseTemplate}`);
        if (o.isCorrect !== false && !o.register) add(e.id, "replay", "error", `reply has no register tag: ${o.chineseTemplate}`);
      }
    }

    // ---- replay: consecutive plays show new wording
    const cov = paraphraseCoverage(e);
    for (const [i, j] of cov.repeats) add(e.id, "replay", "error", `plays ${i + 1} → ${j + 1} repeat a reply word for word`);

    // ---- memory: reads have earlier writers; memory-writing replies keep their index
    for (const r of e.recall ?? []) {
      const [key, value] = r.when.split(":");
      if (!RECALL_KEYS.has(key)) {
        add(e.id, "memory", "error", `unknown recall key "${r.when}"`);
        continue;
      }
      const sub = r.when.split(":").slice(0, 2).join(":");
      const ok =
        key === "regular" ? buys >= 4 : key === "coffee" ? written.has(r.when) || written.has(`${sub}:*`) : key === "mixue" ? written.has(r.when) : written.has(value ? `${key}:${value}` : key);
      if (!ok) add(e.id, "memory", "error", `recall "${r.when}" is read before any scene writes it`);
    }
    if (e.memoryByOption) {
      const maxIdx = Math.max(...Object.keys(e.memoryByOption).map(Number));
      e.variants.forEach((v) => {
        const fits = v.options.filter((o) => o.isCorrect !== false);
        if (fits.length <= maxIdx) add(e.id, "memory", "error", `${v.variantId}: reply ${maxIdx + 1} writes memory but the set has only ${fits.length}`);
      });
      // Replies that write different memory must hear different NPC replies.
      const patches = fits0(e).map((_, i) => JSON.stringify(e.memoryByOption?.[i] ?? null));
      if (new Set(patches).size > 1)
        for (const v of e.variants) {
          const fits = v.options.filter((o) => o.isCorrect !== false);
          const replies = fits.map((o) => o.npcReplyOverride?.chinese ?? v.npcFollowUpSuccess.chinese);
          for (let i = 0; i < fits.length; i++)
            for (let j = i + 1; j < fits.length; j++)
              if (patches[i] !== patches[j] && replies[i] === replies[j])
                add(e.id, "branching", "error", `${v.variantId}: replies ${i + 1} and ${j + 1} choose differently but hear the same NPC reply`);
        }
    }
    for (const p of Object.values(e.memoryByOption ?? {})) for (const k of writerKeys(p)) written.add(k);
    for (const k of writerKeys(e.memoryOnDone)) written.add(k);
    buys += e.memoryOnDone?.buy?.length ?? 0;
    if (e.interactiveProp?.type === "jin_scale" && e.interactiveProp.scaleItem) {
      written.add(`buy:${e.interactiveProp.scaleItem}`);
      buys++;
    }
    // The 瑞幸 📱 app writes whatever drink, temperature, sweetness and milk the learner picks.
    if (e.interactiveProp?.type === "luckin_order") for (const k of ["cat", "temp", "sweet", "milk"]) written.add(`coffee:${k}:*`);
    if (e.interactiveProp?.type === "ordering_tablet") {
      // The tablet can order anything on its tab; broths are a soup choice.
      const cat = e.interactiveProp.presetCategory;
      for (const m of MENU) if (!cat || m.category === cat) written.add(m.category === "broths" ? `soup:${m.zh}` : `order:${m.zh}`);
      if (cat !== "broths") written.add("ordered");
      if (!cat || cat === "broths") soupLevel = lv;
    }
    if (Object.values(e.memoryByOption ?? {}).some((p) => p.soup) || e.memoryOnDone?.soup) soupLevel = lv;

    // ---- chronology (Haidilao): no soup base named before one is chosen in this level
    if (story.id === "haidilao-adventure" && soupLevel !== lv && !e.interactiveProp) {
      const choosing = Object.values(e.memoryByOption ?? {}).some((p) => p.soup);
      const talksSoup = /锅底|点锅|什么锅|选锅|汤底/.test(e.variants.map((v) => v.npcLine.chinese).join(""));
      if (!choosing && !talksSoup)
        for (const v of e.variants)
          for (const t of [v.npcLine, v.npcFollowUpSuccess].map(lineText))
            for (const b of BROTHS) if (t.includes(b) && !/(推荐|可以选|有|试试|要不要)/.test(t)) add(e.id, "chronology", "warn", `NPC names ${b} before a soup is chosen at HSK ${lv}: ${t}`);
    }

    // ---- services
    const statuses: Array<[string, ServiceStatus]> = [...Object.entries(e.services ?? {})] as Array<[string, ServiceStatus]>;
    if (e.service && story.branch) statuses.push([e.service, story.branch.services[e.service]]);
    for (const [svc, st] of statuses) {
      const text = e.variants.map((v) => `${v.npcLine.chinese}${v.npcFollowUpSuccess.chinese}`).join("|");
      if (st === "not_available" && !NEG.test(text)) add(e.id, "services", "error", `${svc} is 暂不支持 but no NPC line says so`);
      if (st === "available" && /暂不支持|不提供这个服务/.test(text)) add(e.id, "services", "error", `${svc} is 支持服务 but an NPC line refuses it`);
      if (st === "unverified" && !MAYBE.test(text) && !NEG.test(text)) add(e.id, "services", "warn", `${svc} is 视门店情况而定 but every line treats it as certain`);
    }

    // ---- npc role and zone; voice stays the NPC's own
    const allowed = NPC_ZONES[e.npcId];
    if (allowed && !allowed.includes(e.backgroundId)) add(e.id, "npc", "error", `${NPC_WORD[e.npcId].word} speaks at ${e.backgroundId}`);
    if (e.npcId.startsWith("gzm_") && e.backgroundId !== e.npcId && !SHARED_MARKET.includes(e.backgroundId)) add(e.id, "npc", "error", `${NPC_WORD[e.npcId].word} speaks at another stall (${e.backgroundId})`);
    if (!NPC_WORD[e.npcId]?.voice) add(e.id, "npc", "error", `no TTS voice for ${e.npcId}`);
  }
  return issues;
}

const fits0 = (e: StoryEvent) => e.variants[0].options.filter((o) => o.isCorrect !== false);

export function auditAll(stories: StoryMeta[]): AuditIssue[] {
  // continuity runs on whole stories only: later levels build on earlier ones (see continuityAuditor.ts)
  return stories.flatMap((s) => [...auditStory(s), ...auditContinuity(s)]);
}

/** Plain-text report, grouped by story and rule. */
export function formatAudit(issues: AuditIssue[]): string {
  if (!issues.length) return "Story logic audit: no issues.";
  const by = new Map<string, AuditIssue[]>();
  for (const i of issues) by.set(`${i.story} · ${i.rule}`, [...(by.get(`${i.story} · ${i.rule}`) ?? []), i]);
  const out: string[] = [];
  for (const [k, list] of by) {
    out.push(`\n## ${k} (${list.length})`);
    for (const i of list) out.push(`  [${i.severity}] ${i.event}: ${i.detail}`);
  }
  return out.join("\n");
}

export { fittingTexts };
