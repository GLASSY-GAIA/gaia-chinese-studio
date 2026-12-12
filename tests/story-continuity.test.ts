import { describe, expect, test } from "vitest";
import { STORIES } from "@/data/stories";
import { auditContinuity, firstVisitPhrase, firstVisitReply, RETURNING_CUE } from "@/lib/story/continuityAuditor";

/*
 * Story continuity: each HSK level continues the same learner's journey. After a story's first
 * level nobody asks "第一次来吗？", and a level that opens with someone the learner has met opens
 * with them remembering the learner. See src/lib/story/continuityAuditor.ts.
 */
describe("first-visit detector", () => {
  test.each([
    "第一次来吗？要不要我给您推荐几个？",
    "麻辣锅要几分辣？第一次来的话，建议微辣。",
    "第一次来？我们的生椰拿铁卖得最好。",
    "第一次吃麻辣锅，感觉怎么样？",
    "欢迎新顾客！今天有优惠。",
    "您来过我们店吗？",
    "初次光临，请多关照。",
  ])("flags %s", (line) => expect(firstVisitPhrase(line)).not.toBeNull());

  test.each([
    "外国朋友第一次来吧？有问题尽管问。",
    "几位晚上好，客人是第一次来吗？",
    "晓得了，第一次来你还怕辣，现在嘛…",
    "对，一碗担担面，跟第一次来的时候一样。",
    "这已经不是你第一次遇到做错单了吧？",
    "从你第一次在上海问路，到今天站在这个台上，你觉得自己最大的变化是什么？",
    "我第一次吃汤圆，差点被烫到！你吃过吗？",
    "又来啦！今天想喝点什么？",
  ])("allows %s", (line) => expect(firstVisitPhrase(line)).toBeNull());

  test("a learner trying something new is not a first visit", () => {
    expect(firstVisitReply("我第一次煲汤，你可以推荐一下吗？")).toBeNull();
    expect(firstVisitReply("对，我第一次来。")).not.toBeNull();
  });

  test("returning cues", () => {
    for (const s of ["又来啦！", "上次您吃的是番茄锅。", "您是我们的老顾客了。", "老熟人，今天买这么多啊？"]) expect(RETURNING_CUE.test(s)).toBe(true);
    expect(RETURNING_CUE.test("您好！欢迎光临海底捞！")).toBe(false);
  });
});

describe("every story builds on its earlier levels", () => {
  for (const s of STORIES)
    test(s.id, () => {
      expect(auditContinuity(s).map((i) => `${i.event}: ${i.detail}`)).toEqual([]);
    });
});
