import { describe, expect, test } from "vitest";
import { STORIES } from "@/data/stories";
import { auditAll, formatAudit } from "@/lib/story/storyLogicAuditor";

/*
 * Runs src/lib/story/storyLogicAuditor.ts over every story. Errors fail the build; warnings are
 * printed with AUDIT=1 (AUDIT=1 npx vitest run tests/story-logic-audit.test.ts).
 */
describe("story logic audit", () => {
  const issues = auditAll(STORIES);
  if (process.env.AUDIT) console.log(formatAudit(issues));
  for (const s of STORIES)
    test(`${s.id}: no logic errors`, () => {
      const errors = issues.filter((i) => i.story === s.id && i.severity === "error");
      expect(errors.map((i) => `${i.event} [${i.rule}] ${i.detail}`)).toEqual([]);
    });
});
