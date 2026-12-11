import { describe, expect, it } from "vitest";
import { formatChineseParagraphs } from "@/lib/chinese/formatChineseParagraphs";

describe("formatChineseParagraphs", () => {
  it("joins layout line breaks inside a paragraph with no space", () => {
    const src = "从前有一座山，山上有一座庙，\n庙里有一个老和尚在给小和尚\n讲故事。老和尚说：从前有一\n座山。";
    expect(formatChineseParagraphs(src)).toBe("从前有一座山，山上有一座庙，庙里有一个老和尚在给小和尚讲故事。老和尚说：从前有一座山。");
  });
  it("keeps blank lines and indented lines as paragraph breaks", () => {
    const src = "第一段的第一行文字很长很长，\n第一段结束了。\n\n第二段开始，这一行也很长很长\n继续写。\n　　第三段用全角空格缩进开始，\n然后接着写。";
    expect(formatChineseParagraphs(src)).toBe("第一段的第一行文字很长很长，第一段结束了。\n\n第二段开始，这一行也很长很长继续写。\n第三段用全角空格缩进开始，然后接着写。");
  });
  it("keeps a single break after a short line that ends a sentence", () => {
    const src = "这是一行很长很长很长很长的文字，\n这也是一行很长很长很长很长的文\n字到这里结束。\n下一段落从这里开始写很长很长的\n文字。";
    const out = formatChineseParagraphs(src);
    expect(out).toBe("这是一行很长很长很长很长的文字，这也是一行很长很长很长很长的文字到这里结束。\n下一段落从这里开始写很长很长的文字。");
  });
  it("removes spaces before punctuation, collapses newlines, normalizes", () => {
    expect(formatChineseParagraphs("你好 ，世界 ！\n\n\n\n再见 。")).toBe("你好，世界！\n\n再见。");
    expect(formatChineseParagraphs("⼤家好")).toBe("大家好"); // Kangxi radical → standard
  });
});
