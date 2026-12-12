import type { StoryMeta } from "@/data/stories/types";
import type { DialogueTurn, StoryEvent, StoryLevel } from "@/types/story";
import type { AuditIssue } from "./storyLogicAuditor";

/*
 * Story continuity auditor. Every story's HSK levels are one learner's journey: the learner who
 * reaches HSK 3 at Haidilao has already eaten there at HSK 1 and 2. So, after a story's first level:
 *
 *   first-visit  no NPC asks or assumes it is the learner's first visit (第一次来吗？, 初次光临,
 *                欢迎新顾客…), and no fitting reply has the learner claim it. Talking about a
 *                friend's first time, or looking back ("跟第一次来的时候一样"), is fine.
 *   returning    a level that opens with someone the learner has already met opens with that
 *                person remembering them (又来啦, 上次…, 老顾客, 还记得…) on the first play,
 *                not only when a memory recall happens to fire.
 */

/** Phrases that only make sense on a first visit. */
const FIRST_VISIT = /(第一次|头一次|初次)(来|光临|到这|见面)|欢迎新(顾客|客人|朋友|同学)|(没|从没|从来没)来过|来过[^，。？！]{0,4}(吗|没有)|是新来的|新顾客吧/;
/** A question that assumes the learner is doing it for the first time ("第一次吃麻辣锅，感觉怎么样？"). */
const FIRST_TIME_Q = /(第一次|头一次|初次)/;
/** The clause is about someone else's first time. */
const THIRD_PARTY = /(朋友|客人|客户|贵客|他|她|同事|这位|那位|外国|大家|很多人|有人|别人|新员工|学弟|学妹|新同学)/;
/** The clause looks back at the first visit, or says it is NOT the first time. */
const LOOKING_BACK = /(的时候|那次|那年|当年|从你|从您|上次|还记得|记得|以前|一样|不是|年前|那会儿|现在)/;

/** Words that show a recurring character remembers the learner. */
export const RETURNING_CUE =
  /又|上次|上回|还记得|记得|老顾客|熟客|老熟人|老朋友|老街坊|老样子|老规矩|好久不见|回来|常来|天天来|经常来|每次|这么多次|这么久|以前|之前|那次|当年|年前|年时间|两年|你都|您都|熟面孔|去过|拍过|吃过了/;

const sentences = (s: string) => s.split(/(?<=[。？！?!…])/).map((x) => x.trim()).filter(Boolean);
const clauses = (s: string) => s.split(/[，,；;：:]/);

/** Does this line treat the learner as a first-time visitor? Returns the offending sentence. */
export function firstVisitPhrase(line: string): string | null {
  for (const sentence of sentences(line)) {
    const parts = clauses(sentence);
    for (let i = 0; i < parts.length; i++) {
      const c = parts[i];
      if (!FIRST_TIME_Q.test(c) && !FIRST_VISIT.test(c)) continue;
      // Look at the clauses around it for who and when ("我朋友，第一次来", "第一次来你还怕辣，现在嘛…").
      const ctx = `${parts[i - 1] ?? ""}${c}${parts[i + 1] ?? ""}`;
      if (THIRD_PARTY.test(ctx) || LOOKING_BACK.test(ctx)) continue;
      if (FIRST_VISIT.test(c)) return sentence;
      if (/[？?]$/.test(sentence)) return sentence;
    }
  }
  return null;
}

/** A learner reply only breaks continuity with first-visit phrasing ("我第一次煲汤" is a new skill, not a first visit). */
export function firstVisitReply(line: string): string | null {
  const hit = firstVisitPhrase(line);
  return hit && FIRST_VISIT.test(hit) ? hit : null;
}

function linesOf(e: StoryEvent): Array<{ who: "npc" | "reply"; text: string }> {
  const out: Array<{ who: "npc" | "reply"; text: string }> = [];
  const turn = (t: DialogueTurn) => {
    out.push({ who: "npc", text: t.npcLine.chinese }, { who: "npc", text: t.npcFollowUpSuccess.chinese });
    for (const o of t.options) if (o.isCorrect !== false) out.push({ who: "reply", text: o.chineseTemplate });
  };
  for (const v of e.variants) {
    turn(v);
    for (const t of v.turns ?? []) turn(t);
  }
  for (const r of e.recall ?? []) out.push({ who: "npc", text: r.line.chinese });
  return out;
}

export function auditContinuity(story: StoryMeta, levels: StoryLevel[] = story.levels()): AuditIssue[] {
  const issues: AuditIssue[] = [];
  const add = (event: string, detail: string) => issues.push({ story: story.id, event, rule: "continuity", severity: "error", detail });
  const met = new Set<string>();

  levels.forEach((level, li) => {
    const here = new Set<string>();
    const events = level.arcs.flatMap((a) => a.events);
    if (li > 0) {
      for (const e of events) {
        const seen = new Set<string>();
        for (const { who, text } of linesOf(e)) {
          const hit = who === "npc" ? firstVisitPhrase(text) : firstVisitReply(text);
          if (hit && !seen.has(hit)) {
            seen.add(hit);
            add(e.id, `HSK ${level.level}: ${who === "npc" ? "NPC" : "learner reply"} treats this as a first visit, but the learner has played HSK ${levels[0].level}–${levels[li - 1].level}: ${hit}`);
          }
        }
      }
      const opener = events[0];
      if (opener && met.has(opener.npcId) && !RETURNING_CUE.test(opener.variants[0].npcLine.chinese))
        add(opener.id, `HSK ${level.level} opens with someone the learner already knows, but their first line doesn't remember them: ${opener.variants[0].npcLine.chinese}`);
    }
    for (const e of events) here.add(e.npcId);
    here.forEach((n) => met.add(n));
  });
  return issues;
}
