import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { MESSAGES, L, t } from "@/i18n/messages";
import { scopeConflictKey } from "@/lib/sync/CloudSyncEngine";
import { captionsInfo, trackLabelVi } from "@/lib/video/youtube";
import { splitSentences } from "@/lib/nlp/text";
import { SAMPLE_EN_CAFE_TEXT, SAMPLE_EN_LAMP_TEXT } from "@/lib/samples";
import { builtinTranslation } from "@/lib/translation/builtin";
import { activeWorkspace, isWorkspace, scoped, WORKSPACE_LABEL } from "@/lib/workspace/workspace";

const DICT = join(process.cwd(), "public/dictionaries/zh-en-yomitan");
const json = (f: string) => JSON.parse(readFileSync(join(DICT, f), "utf8"));

describe("workspaces", () => {
  it("keeps 🇻🇳 storage names and namespaces 🇬🇧 ones", () => {
    expect(activeWorkspace()).toBe("vi");
    expect(scoped("gaia_studio_user", "vi")).toBe("gaia_studio_user");
    expect(scoped("gaia_studio_user", "en")).toBe("gaia_studio_en_user");
    expect(scoped("other-db", "en")).toBe("en:other-db");
    expect(["vi", "en", "ja", "ko", "fr"].every(isWorkspace) && !isWorkspace("es")).toBe(true);
    expect(scoped("gaia_studio_saved_items", "ja")).toBe("gaia_studio_ja_saved_items");
    expect(WORKSPACE_LABEL.en.name).toBe("Chinese – English");
  });

  it("has an English string for every UI message", () => {
    const vi = Object.keys(MESSAGES.vi);
    expect(Object.keys(MESSAGES.en).sort()).toEqual([...vi].sort());
    for (const k of vi) expect(MESSAGES.en[k as keyof typeof MESSAGES.en].trim(), k).not.toBe("");
    // The default (vi) workspace still renders Vietnamese.
    expect(t("nav.read")).toBe(MESSAGES.vi["nav.read"]);
    expect(L("Đã lưu", "Saved")).toBe("Đã lưu");
  });

  it("adds workspace_id to sync conflict keys only when the columns exist", () => {
    expect(scopeConflictKey("user_id,item_type,source_key", true)).toBe("user_id,workspace_id,item_type,source_key");
    expect(scopeConflictKey("user_id", true)).toBe("user_id,workspace_id");
    expect(scopeConflictKey("user_id", false)).toBe("user_id");
    expect(scopeConflictKey("user_id,workspace_id", true)).toBe("user_id,workspace_id");
    expect(scopeConflictKey(undefined, true)).toBeUndefined();
  });

  it("pairs Chinese captions with an English track in the 🇬🇧 workspace", () => {
    const track = (languageCode: string, kind?: string) => ({ baseUrl: `https://x/${languageCode}`, languageCode, kind, name: { simpleText: languageCode } });
    const p = { captions: { playerCaptionsTracklistRenderer: { captionTracks: [track("zh-Hans"), track("vi"), track("en", "asr"), track("en")] } } };
    const en = captionsInfo("dQw4w9WgXcQ", p, undefined, "en");
    expect(en.translationTrack?.lang).toBe("en");
    expect(en.translationTrack?.kind).toBe("manual");
    expect(en.chinese[0].label).toBe("Chinese (Simplified)");
    expect(captionsInfo("dQw4w9WgXcQ", p).translationTrack?.lang).toBe("vi");
    expect(trackLabelVi({ lang: "en", kind: "asr", name: "English" }, "en")).toBe("English (auto-generated)");
  });

  it("ships English translations for every starter sentence", () => {
    const lamp = splitSentences(SAMPLE_EN_LAMP_TEXT);
    expect(lamp).toHaveLength(16);
    for (const s of [...lamp, ...splitSentences(SAMPLE_EN_CAFE_TEXT)]) expect(builtinTranslation(s.text, "en"), s.text).toBeTruthy();
    expect(builtinTranslation("老板是一个很友好的人。", "en")).toBe("The owner is a very friendly man.");
    expect(builtinTranslation("老板是一个很友好的人。")).toBe("Ông chủ quán là một người rất dễ mến.");
  });
});

describe("CC-CEDICT (zh-en-yomitan) build", () => {
  const m = json("manifest.json");
  const lookup = (term: string) => {
    const shard = json(`shard_${String((term.codePointAt(0) ?? 0) % m.shardCount).padStart(2, "0")}.json`);
    const key = shard.terms[term] ? term : shard.aliases?.[term];
    return key ? { key, ...shard.terms[key] } : null;
  };
  const search = (k: string) => json(`search_${String((k.codePointAt(0) ?? 0) % m.searchShardCount).padStart(2, "0")}.json`)[k] ?? [];

  it("has an English-gloss manifest", () => {
    expect(m.id).toBe("zh-en-yomitan");
    expect(m.sources[0]).toMatchObject({ id: "cedict-en", glossLanguage: "en" });
    expect(m.shardCount).toBeGreaterThan(0);
  });

  it("finds 温暖 with pinyin, Traditional form and English senses", () => {
    const e = lookup("温暖");
    expect(e).not.toBeNull();
    const [, reading, defs] = e!.r[0];
    expect(reading).toBe("wēn nuǎn");
    expect(defs.toLowerCase()).toContain("warm");
    expect(e!.m.t).toContain("溫暖");
  });

  it("resolves a Traditional headword to its Simplified entry", () => {
    expect(lookup("溫暖")?.key).toBe("温暖");
  });

  it("searches by toneless pinyin, numbered pinyin and English", () => {
    expect(search("nihao")).toContain("你好");
    expect(search("ni3hao3")).toContain("你好");
    expect(search("hello")).toContain("你好");
  });
});
