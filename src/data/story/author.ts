import { pinyin as pinyinPro } from "pinyin-pro";
import type {
  BackgroundId,
  DialogueVariant,
  HskStage,
  InteractivePropConfig,
  WalkZoneId,
  MemoryPatch,
  NpcExpression,
  MenuCategory,
  NpcId,
  PlayerChoiceOption,
  RegisterKey,
  ServiceKey,
  PropType,
  LuckinOrderStep,
  MixueOrderStep,
  SceneHotspot,
  ServiceStatus,
  StoreService,
  StoryArc,
  StoryEvent,
  StoryLevel,
  StoryLine,
  ZoneId,
} from "@/types/story";
import { HOTSPOT_SLOTS, NPC_WORD } from "./scenes";

/*
 * Compact authoring for the campaign. A writer works in short tuples (Chinese · English ·
 * Vietnamese); this module expands them into the fully typed StoryLevel tree: pinyin is generated
 * with pinyin-pro (tone sandhi on, {slots} kept), hotspots get their stage bounds from the scene
 * layout, and each variant gets an in-character "didn't catch that" line.
 */

/** [Chinese, English, Vietnamese] */
export type Tri = readonly [string, string, string];
/** [English, Vietnamese] */
export type Duo = readonly [string, string];

/** [Chinese, English, Vietnamese, optimal?, note?] */
export type OptSrc = readonly [string, string, string, boolean?, Duo?];

/**
 * A replay paraphrase: [Chinese, English, Vietnamese, register, NPC reply?, note?]. The same
 * intent as the event's reply at the same index, in other natural words; the first one of a
 * variant is the optimal reply. The NPC reply, when given, answers this exact wording.
 */
export type ParaSrc = readonly [string, string, string, RegisterKey, Tri?, Duo?];

export interface VariantSrc {
  npc: Tri;
  ok: Tri;
  /** In-character clarification; defaults to the level's pool. */
  huh?: Tri;
  /** Paraphrased learner options for this variant (defaults to the event's). */
  opts?: OptSrc[];
  /**
   * Replay paraphrase set: replaces the event's replies on this variant. Index-aligned with the
   * event's `opts` when the event writes memory (`mem`), so reply N always means the same choice.
   */
  say?: ParaSrc[];
}

export interface EventSrc {
  id: string;
  title: Tri;
  bg: BackgroundId;
  npc: NpcId;
  /** "slot:word" pairs (see scenes.ts), e.g. "pot:番茄锅". */
  hot: string[];
  prop?: { type: PropType; prompt: Duo; pku?: string; n?: number; cat?: MenuCategory; zone?: WalkZoneId; targets?: string[]; item?: string; target?: number; start?: number; luckin?: { step: LuckinOrderStep; coupons?: string[]; drink?: string; cups?: number }; mixue?: { step: MixueOrderStep; promos?: string[]; product?: string; items?: number } };
  /** NPC's opening expression (default: welcoming, or explaining with a prop). */
  mood?: NpcExpression;
  opts: OptSrc[];
  /** Authored replies that do NOT fit the turn (shown as the distractor instead of a borrowed one). */
  wrong?: Tri[];
  v: VariantSrc[];
  /** Branch services this scene depends on (stage status pill). */
  services?: Partial<Record<StoreService, ServiceStatus>>;
  /** Rush hour: background queue silhouettes. */
  rush?: boolean;
  /** Listening flavour note, [English, Vietnamese]. */
  flavor?: Duo;
  /** Restaurant area (🗺️ explore overlay). */
  zone?: ZoneId;
  /** Branch perk the scene depends on (availability badge). */
  service?: ServiceKey;
  /** Memory written by the reply at this index of `opts`. */
  mem?: Record<number, MemoryPatch>;
  /** Register of the reply at this index of `opts` (inferred from the wording when missing). */
  reg?: Partial<Record<number, RegisterKey>>;
  /** NPC reply to the reply at this index of `opts`, when the replies mean different things. */
  replies?: Partial<Record<number, Tri>>;
  /** NPC opening lines that react to memory; may use {party} {allergy} {soup}. */
  recall?: Array<{ when: string; npc: Tri }>;
  /** HSK 7–9: Sichuan-flavoured version of the opening line (listening challenge). */
  sichuan?: Tri;
  /** HSK 7–9 Cantonese listening note: [粤语, Jyutping, Mandarin, English, Vietnamese]. */
  yue?: readonly [string, string, string, string, string];
  /** Memory written when the scene ends, whatever the reply. */
  remember?: MemoryPatch;
  /**
   * Multi-turn scenes: further exchanges after the first. Each turn lists its paraphrase variants
   * (one per replay set); `say` holds that turn's fitting replies, the first one optimal. The
   * event's `wrong` replies serve as the distractor of every turn, so write them off-topic.
   */
  more?: Array<Array<{ npc: Tri; ok: Tri; huh?: Tri; say: ParaSrc[] }>>;
}

/**
 * Replay paraphrase sets for one level, keyed "arc1-e2". Entry i is the scene's variant i + 1
 * (variant 0 keeps the event's own replies): it gives that variant a `say` set, and may reword
 * the NPC lines. Past the authored variants, `npc` and `ok` are required and a variant is added.
 */
export type ReplaySrc = Record<string, Array<{ npc?: Tri; ok?: Tri; huh?: Tri; say: ParaSrc[] }>>;

/** Merge a level's replay paraphrase sets into its arcs. */
export function withReplays(arcs: ArcSrc[], replays: ReplaySrc): ArcSrc[] {
  const used = new Set<string>();
  const out = arcs.map((a) => ({
    ...a,
    events: a.events.map((e) => {
      const key = `${a.id}-${e.id}`;
      const sets = replays[key];
      if (!sets) return e;
      used.add(key);
      const v = [...e.v];
      sets.forEach((r, i) => {
        const at = i + 1;
        const base = v[at];
        if (!base && (!r.npc || !r.ok)) throw new Error(`replay ${key} #${at + 1}: a new variant needs npc and ok`);
        v[at] = { ...(base ?? {}), npc: r.npc ?? base!.npc, ok: r.ok ?? base!.ok, ...(r.huh ? { huh: r.huh } : {}), say: r.say };
      });
      return { ...e, v };
    }),
  }));
  for (const k of Object.keys(replays)) if (!used.has(k)) throw new Error(`replay set for unknown scene ${k}`);
  return out;
}

export interface ArcSrc {
  id: string;
  title: Tri;
  summary: Duo;
  events: EventSrc[];
}

/** Glossary for hotspot words: [English, Vietnamese, HSK]. */
export type Glossary = Record<string, readonly [string, string, HskStage, string?]>;

/* ------------------------------------------------------------------ pinyin */

const segmenter = typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter("zh", { granularity: "word" }) : null;
const PUNCT: Record<string, string> = { "，": ",", "。": ".", "？": "?", "！": "!", "、": ",", "：": ":", "；": ";", "（": "(", "）": ")", "“": "\"", "”": "\"", "‘": "'", "’": "'", "…": "…", "—": "—", "《": "«", "》": "»", "·": "·", "～": "~" };
const HAN = /\p{Script=Han}/u;

/** Restaurant words the segmenter splits or pinyin-pro misreads (肚 is dǔ as "tripe"). */
const JOIN: Array<[RegExp, string]> = [
  [/hǎidǐ lāo/gi, "Hǎidǐlāo"],
  [/máo dù/g, "máodǔ"],
  [/zhū dù/g, "zhūdǔ"],
  [/lāo pài/g, "lāopài"],
  [/xiā huá/g, "xiāhuá"],
  [/guō dǐ/g, "guōdǐ"],
  [/měi yí jiā/gi, "Měiyíjiā"],
  [/guǎng zhōu/gi, "Guǎngzhōu"],
  [/ruì xìng/gi, "Ruìxìng"],
  [/ná tiě/g, "nátiě"],
  [/měi shì/g, "měishì"],
  [/qǔ cān hào/g, "qǔcānhào"],
  [/mì xuě bīng chéng/gi, "Mìxuě Bīngchéng"],
  [/mìxuě bīngchéng/gi, "Mìxuě Bīngchéng"],
  [/xuě wáng/gi, "Xuě Wáng"],
  [/tián tǒng/g, "tiántǒng"],
];

/** Word-grouped tone-marked pinyin: "Huānyíng guānglín Hǎidǐlāo, qǐngwèn jǐ wèi?" ({slots} kept). */
export function toPinyin(text: string): string {
  const out: string[] = [];
  for (const chunk of text.split(/(\{\w+\})/)) {
    if (!chunk) continue;
    if (/^\{\w+\}$/.test(chunk)) {
      out.push(` ${chunk} `);
      continue;
    }
    const syl = pinyinPro(chunk, { type: "array", toneSandhi: true, nonZh: "consecutive" });
    // Map each Han char to its syllable, in order.
    const hanSyl: string[] = [];
    let k = 0;
    for (const ch of chunk) {
      if (HAN.test(ch)) {
        while (k < syl.length && !/[a-zü]/i.test(syl[k])) k++;
        hanSyl.push(syl[k] ?? "");
        k++;
      }
    }
    let h = 0;
    const words = segmenter ? [...segmenter.segment(chunk)].map((s) => s.segment) : [...chunk];
    for (const w of words) {
      if ([...w].some((c) => HAN.test(c))) {
        const n = [...w].filter((c) => HAN.test(c)).length;
        out.push(` ${hanSyl.slice(h, h + n).join("")} `);
        h += n;
      } else if (PUNCT[w] || /^[,.?!:;]$/.test(w)) out.push(`${PUNCT[w] ?? w} `);
      else if (/^\s+$/.test(w)) out.push(" ");
      else out.push(` ${w} `);
    }
  }
  let s = out.join("").replace(/\s+/g, " ").replace(/\s+([,.?!:;…)»"])/g, "$1").replace(/([(«])\s+/g, "$1").trim();
  for (const [re, to] of JOIN) s = s.replace(re, to);
  // Capitalise the first letter of each sentence.
  s = s.replace(/(^|[.?!]\s+)([a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü])/g, (_, p: string, c: string) => p + c.toUpperCase());
  return s;
}

/* ------------------------------------------------------------------ expansion */

const line = (t: Tri): StoryLine => ({ chinese: t[0], pinyin: toPinyin(t[0]), translationsByLang: { en: t[1], vi: t[2] } });

const option = (o: OptSrc, id: string, register?: RegisterKey, reply?: Tri): PlayerChoiceOption => ({
  id,
  chineseTemplate: o[0],
  pinyinTemplate: toPinyin(o[0]),
  translationsByLang: { en: o[1], vi: o[2] },
  ...(o[4] ? { pragmaticNoteByLang: { en: o[4][0], vi: o[4][1] } } : {}),
  isOptimal: o[3] ?? false,
  register: register ?? inferRegister(o[0]),
  ...(reply ? { npcReplyOverride: line(reply) } : {}),
});

const paraphrase = (p: ParaSrc, i: number, id: string, fallbackReply?: Tri): PlayerChoiceOption =>
  option([p[0], p[1], p[2], i === 0, p[5]], id, p[3], p[4] ?? fallbackReply);

/**
 * Register of a reply from its wording, for replies authored without a tag. Formal (您 + softener),
 * colloquial (老板 / 来… / sentence-final particles), polite (请问 / 麻烦 / 不好意思 / 可以…吗),
 * detailed (long, several clauses), else direct.
 */
export function inferRegister(zh: string): RegisterKey {
  const t = zh.replace(/\{\w+\}/g, "X");
  if (/(麻烦您|请您|您看|能否|是否|烦请|劳驾|不知道您|打扰一下|恐怕|实在)/.test(t)) return "formal";
  if (/(老板|^来[一两半个份杯点]|给我来|[吧啦呗哈咯嘛呀哦]([，。！？]|$)|哎|嗯|咱)/.test(t)) return "colloquial";
  if (/(请问|麻烦|不好意思|劳烦|谢谢|可以.*吗|能不能|能.*吗|您)/.test(t)) return "polite";
  const clauses = t.split(/[，,；;]/).length;
  if ([...t].length > 16 || clauses >= 3) return "detailed";
  return "direct";
}

/** Clarification lines, by band: polite and simple at first, natural and colloquial later. */
const HUH_POOL: Record<"low" | "mid" | "high", Tri[]> = {
  low: [
    ["不好意思，店里有点吵，我没听清楚，您可以再说一遍吗？", "Sorry, it's a bit noisy in here and I didn't catch that. Could you say it again?", "Xin lỗi, trong quán hơi ồn, tôi nghe không rõ. Anh/chị nói lại được không?"],
    ["对不起，我没听懂，请再说一次，好吗？", "Sorry, I didn't understand. Could you say it once more?", "Xin lỗi, tôi chưa hiểu. Anh/chị nói lại một lần nữa nhé?"],
    ["嗯？您说什么？慢一点说就好。", "Hm? What did you say? Just say it a little slower.", "Hả? Anh/chị nói gì ạ? Cứ nói chậm một chút là được."],
  ],
  mid: [
    ["不好意思，店里有点吵，我没听清楚，您可以再说一遍吗？", "Sorry, it's a bit noisy in here and I didn't catch that. Could you say it again?", "Xin lỗi, trong quán hơi ồn, tôi nghe không rõ. Anh/chị nói lại được không?"],
    ["抱歉，您刚才说的是……？麻烦您再说一次。", "Sorry, you just said…? Would you mind saying it again?", "Xin lỗi, anh/chị vừa nói là…? Phiền anh/chị nói lại lần nữa."],
    ["嗯？我好像没听明白，您能慢一点再说一遍吗？", "Hm? I don't think I caught that. Could you say it again, a bit slower?", "Hả? Hình như tôi chưa nghe rõ, anh/chị nói chậm lại một lần nữa được không?"],
  ],
  high: [
    ["哎，您说的是……？我怕听岔了，您再讲一下？", "Sorry, did you say…? I'm afraid I misheard. Could you run that by me again?", "Ơ, anh/chị nói là…? Tôi sợ nghe nhầm, anh/chị nói lại giúp tôi nhé?"],
    ["不好意思，这边太热闹了，刚才那句我没抓住，您再说一遍？", "Sorry, it's lively over here and I missed that last bit. Say it once more?", "Xin lỗi, bên này náo nhiệt quá, câu vừa rồi tôi chưa nghe kịp, anh/chị nói lại nhé?"],
    ["您的意思我大概懂，但想确认一下，您能换个说法再说一次吗？", "I think I get the gist, but just to be sure, could you say that again another way?", "Ý anh/chị tôi hiểu đại khái, nhưng muốn xác nhận lại, anh/chị nói lại theo cách khác được không?"],
  ],
};

const band = (level: HskStage) => (level <= 2 ? "low" : level <= 5 ? "mid" : "high");

/**
 * Expand one level. `prefix` keeps event ids unique across stories (Haidilao has none for
 * backward-compatible progress; later stories use e.g. "myj-"). `huhPool` replaces the default
 * clarification lines when a story is not set in a shop or restaurant.
 */
export function expandLevel(level: HskStage, competency: Duo, arcs: ArcSrc[], glossary: Glossary, prefix = "", huhPool?: Tri[]): StoryLevel {
  return {
    level,
    competencyByLang: { en: competency[0], vi: competency[1] },
    arcs: arcs.map((a, ai) => {
      const arcId = `${prefix}hsk${level}-${a.id}`;
      const arc: StoryArc = {
        id: arcId,
        level,
        order: ai + 1,
        titleByLang: { zh: a.title[0], en: a.title[1], vi: a.title[2] },
        summaryByLang: { en: a.summary[0], vi: a.summary[1] },
        events: a.events.map((e, ei) => expandEvent(level, arcId, ei, e, glossary, huhPool)),
      };
      return arc;
    }),
  };
}

function expandEvent(level: HskStage, arcId: string, index: number, e: EventSrc, glossary: Glossary, huhPool?: Tri[]): StoryEvent {
  const id = `${arcId}-${e.id}`;
  const pool = huhPool ?? HUH_POOL[band(level)];
  const variants: DialogueVariant[] = e.v.map((v, vi) => ({
    variantId: `${id}-v${vi + 1}`,
    npcLine: line(v.npc),
    options: [
      ...(v.say
        ? v.say.map((p, oi) => paraphrase(p, oi, `${id}-v${vi + 1}-o${oi + 1}`, e.replies?.[oi]))
        : (v.opts ?? e.opts).map((o, oi) => option(o, `${id}-v${vi + 1}-o${oi + 1}`, v.opts ? undefined : e.reg?.[oi], v.opts ? undefined : e.replies?.[oi]))),
      // Authored distractors: one per variant, rotating, so each turn has exactly one wrong reply.
      ...(e.wrong?.length ? [{ ...option(e.wrong[vi % e.wrong.length], `${id}-v${vi + 1}-w`), isCorrect: false }] : []),
    ],
    npcFollowUpSuccess: line(v.ok),
    npcFollowUpConfused: line(v.huh ?? pool[(index + vi) % pool.length]),
  }));
  const hotspots: SceneHotspot[] = e.hot.map((h) => hotspot(h, e.bg, glossary, id));
  const npcWord = NPC_WORD[e.npc];
  hotspots.push({
    id: `${id}-npc`,
    word: npcWord.word,
    pinyin: toPinyin(npcWord.word),
    glossByLang: { en: npcWord.en, vi: npcWord.vi },
    hskLevel: npcWord.hsk,
    bounds: HOTSPOT_SLOTS.npc,
    isNpc: true,
  });
  const prop: InteractivePropConfig | undefined = e.prop
    ? {
        type: e.prop.type,
        promptLabelByLang: { en: e.prop.prompt[0], vi: e.prop.prompt[1] },
        ...(e.prop.n ? { requiredSelections: e.prop.n } : {}),
        ...(e.prop.cat ? { presetCategory: e.prop.cat } : {}),
        ...(e.prop.zone ? { startZone: e.prop.zone } : {}),
        ...(e.prop.targets ? { targets: e.prop.targets } : {}),
        ...(e.prop.item ? { scaleItem: e.prop.item } : {}),
        ...(e.prop.target ? { targetLiang: e.prop.target } : {}),
        ...(e.prop.start ? { startLiang: e.prop.start } : {}),
        ...(e.prop.luckin ? { luckin: e.prop.luckin } : {}),
        ...(e.prop.mixue ? { mixue: e.prop.mixue } : {}),
        ...(e.prop.pku ? { pku: { mode: e.prop.pku } } : {}),
      }
    : undefined;
  return {
    id,
    arcId,
    order: index + 1,
    titleByLang: { zh: e.title[0], en: e.title[1], vi: e.title[2] },
    backgroundId: e.bg,
    npcId: e.npc,
    hotspots,
    ...(prop ? { interactiveProp: prop } : {}),
    ...(e.mood ? { introExpression: e.mood } : {}),
    ...(e.services ? { services: e.services } : {}),
    ...(e.rush ? { rush: true } : {}),
    ...(e.flavor ? { flavorNoteByLang: { en: e.flavor[0], vi: e.flavor[1] } } : {}),
    ...(e.zone ? { zone: e.zone } : {}),
    ...(e.service ? { service: e.service } : {}),
    ...(e.mem ? { memoryByOption: e.mem } : {}),
    ...(e.recall ? { recall: e.recall.map((r) => ({ when: r.when, line: line(r.npc) })) } : {}),
    ...(e.sichuan ? { sichuan: line(e.sichuan) } : {}),
    ...(e.yue ? { cantonese: { yue: e.yue[0], jyutping: e.yue[1], mandarin: e.yue[2], meaningByLang: { en: e.yue[3], vi: e.yue[4] } } } : {}),
    ...(e.remember ? { memoryOnDone: e.remember } : {}),
    variants,
    ...(e.more?.length
      ? {
          followUps: e.more.map((turn, ti) =>
            turn.map((v, vi): DialogueVariant => {
              const vid = `${id}-t${ti + 2}-v${vi + 1}`;
              return {
                variantId: vid,
                npcLine: line(v.npc),
                options: [
                  ...v.say.map((p, oi) => paraphrase(p, oi, `${vid}-o${oi + 1}`)),
                  ...(e.wrong?.length ? [{ ...option(e.wrong[(vi + ti + 1) % e.wrong.length], `${vid}-w`), isCorrect: false }] : []),
                ],
                npcFollowUpSuccess: line(v.ok),
                npcFollowUpConfused: line(v.huh ?? pool[(index + vi + ti + 1) % pool.length]),
              };
            }),
          ),
        }
      : {}),
  };
}

function hotspot(spec: string, bg: BackgroundId, glossary: Glossary, eventId: string): SceneHotspot {
  const [slot, word] = spec.split(":");
  const g = glossary[word];
  if (!g) throw new Error(`story glossary is missing "${word}" (${eventId})`);
  const bounds = HOTSPOT_SLOTS[bg]?.[slot];
  if (!bounds) throw new Error(`scene ${bg} has no hotspot slot "${slot}" (${eventId})`);
  return { id: `${eventId}-${slot}`, word, pinyin: g[3] ?? toPinyin(word), glossByLang: { en: g[0], vi: g[1] }, hskLevel: g[2], bounds };
}
