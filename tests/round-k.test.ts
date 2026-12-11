import { afterEach, describe, expect, it, vi } from "vitest";
import { autoSimplify, looksTraditional, simplifyCues, toSimplified } from "@/lib/chinese/t2sConverter";
import { guessLang, prepareChineseCues, splitStacked, stripFormatting, stripSoundEffects } from "@/lib/video/clean";
import { captionsInfo, chineseScript, isChineseTrack, mergeFragments, parseSrv3, parseTimedTextList } from "@/lib/video/youtube";
import { DEFAULT_AMBIENT } from "@/lib/types/domain";

describe("Traditional → Simplified", () => {
  it("converts phrase-aware and keeps regional vocabulary", () => {
    expect(toSimplified("頭髮")).toBe("头发");
    expect(toSimplified("裡面的東西")).toBe("里面的东西");
    expect(toSimplified("什麼時候")).toBe("什么时候");
    expect(toSimplified("網絡和軟件")).toBe("网络和软件");
    expect(toSimplified("衞生")).toBe("卫生");
  });
  it("only rewrites text that is really Traditional", () => {
    expect(looksTraditional("我們今天去學校，你覺得怎麼樣？")).toBe(true);
    expect(looksTraditional("我们今天去学校，你觉得怎么样？")).toBe(false);
    expect(autoSimplify("乾隆皇帝很喜欢喝茶。").converted).toBe(false); // a lone 乾 in Simplified text stays
    const cues = simplifyCues([{ startMs: 0, endMs: 1, text: "大王說了" }], true);
    expect(cues).toEqual({ cues: [{ startMs: 0, endMs: 1, text: "大王说了" }], converted: true });
  });
});

describe("subtitle cleaning", () => {
  it("strips formatting tags and sound-effect cues", () => {
    expect(stripFormatting('{\\an8}<font color="#fff"><i>你好</i></font>')).toBe("你好");
    expect(stripSoundEffects("[音乐] 你好 ♪")).toBe("你好");
    expect(stripSoundEffects("（笑声）真的吗？")).toBe("真的吗？");
    expect(stripSoundEffects("(Music)")).toBe("");
    expect(stripSoundEffects("他说（我也不知道）")).toBe("他说（我也不知道）");
  });
  it("splits stacked bilingual cues, joined or not", () => {
    expect(splitStacked("大王说了\nOur king has commanded")).toEqual({ zh: "大王说了", other: "Our king has commanded" });
    expect(splitStacked("大王说了\n大王说了\nOur king has commanded")).toEqual({ zh: "大王说了", other: "Our king has commanded" });
    expect(splitStacked("大王说了Our king has commanded")).toEqual({ zh: "大王说了", other: "Our king has commanded" });
    expect(splitStacked("我用iPhone拍照")).toEqual({ zh: "我用iPhone拍照", other: null });
  });
  it("prepares a Chinese track: drops SFX, keeps the translation line, converts, keeps source line breaks", () => {
    const p = prepareChineseCues(
      [
        { startMs: 0, endMs: 1000, text: "[音樂]" },
        { startMs: 1000, endMs: 2000, text: "大王說了\nOur king has commanded" },
        { startMs: 2100, endMs: 3000, text: "我們要去\nWe must go" },
        { startMs: 3200, endMs: 4500, text: "山上找吃的。\nto the mountain for food." },
      ],
      { traditional: true },
    );
    expect(p.converted).toBe(true);
    expect(p.cues.map((c) => c.text)).toEqual(["大王说了", "我们要去", "山上找吃的。"]);
    expect(p.cues[0]).toMatchObject({ startMs: 1000, endMs: 2000 });
    expect(p.cues[2]).toMatchObject({ startMs: 3200, endMs: 4500 });
    // Merging stays available only as an explicit opt-in.
    expect(prepareChineseCues([{ startMs: 0, endMs: 900, text: "大王说了" }, { startMs: 1000, endMs: 2000, text: "我们要去" }], { merge: true }).cues).toHaveLength(1);
    expect(p.secondary?.map((c) => c.text)).toEqual(["Our king has commanded", "We must go", "to the mountain for food."]);
    expect(guessLang(p.secondary!)).toBe("en");
  });
  it("merges mid-clause fragments under 450 ms and stops at 。！？…；", () => {
    const out = mergeFragments([
      { startMs: 0, endMs: 900, text: "今天天气" },
      { startMs: 1300, endMs: 2000, text: "很好；" },
      { startMs: 2100, endMs: 2600, text: "我们" },
      { startMs: 3200, endMs: 3600, text: "走吧" },
    ]);
    expect(out.map((c) => c.text)).toEqual(["今天天气很好；", "我们", "走吧"]);
  });
});

describe("YouTube Chinese track detection", () => {
  it("recognises Chinese by code, vssId or name and ranks Simplified, Traditional, then auto", () => {
    expect(isChineseTrack({ lang: "und", vssId: ".zh-Hans" })).toBe(true);
    expect(isChineseTrack({ lang: "x-unknown", name: "中文（简体）" })).toBe(true);
    expect(isChineseTrack({ lang: "cmn-Hant" })).toBe(true);
    expect(isChineseTrack({ lang: "en", name: "English" })).toBe(false);
    expect(chineseScript({ lang: "zh-HK", kind: "manual" })).toBe("traditional");
    const info = captionsInfo(
      "2iefR6VbE8E",
      {
        videoDetails: { title: "中国奇谭", lengthSeconds: "1352" },
        captions: {
          playerCaptionsTracklistRenderer: {
            captionTracks: [
              { baseUrl: "u1", languageCode: "zh", vssId: "a.zh", kind: "asr", name: { simpleText: "中文（自动生成）" } },
              { baseUrl: "u2", languageCode: "zh-Hant", vssId: ".zh-Hant", name: { simpleText: "中文（繁體）" } },
              { baseUrl: "u3", languageCode: "zh-Hans", vssId: ".zh-Hans", name: { runs: [{ text: "中文（简体）" }] } },
              { baseUrl: "u4", languageCode: "en", vssId: ".en", name: { simpleText: "English" } },
            ],
          },
        },
      },
      undefined,
      "en",
    );
    expect(info.chinese.map((t) => [t.lang, t.script])).toEqual([
      ["zh-Hans", "simplified"],
      ["zh-Hant", "traditional"],
      ["zh", "auto"],
    ]);
    expect(info.chinese[1].label).toContain("auto-converted to Simplified");
    expect(info.translationTrack?.lang).toBe("en");
  });

  it("parses srv3 and the legacy timedtext list", () => {
    const cues = parseSrv3('<timedtext format="3"><body><p t="1200" d="1800"><s>大王</s><s t="400">说了</s></p><p t="3000" d="900">&amp;#39;好&amp;#39;</p></body></timedtext>');
    expect(cues).toEqual([
      { startMs: 1200, endMs: 3000, text: "大王说了" },
      { startMs: 3000, endMs: 3900, text: "'好'" },
    ]);
    expect(parseTimedTextList('<transcript_list><track id="0" name="" lang_code="zh-Hans" lang_original="中文" /><track lang_code="zh" kind="asr" name="auto"/></transcript_list>')).toEqual([
      { lang: "zh-Hans", kind: "manual", name: "" },
      { lang: "zh", kind: "asr", name: "auto" },
    ]);
  });

  it("finds captions when only one strategy answers (others bot-walled) and converts Traditional tracks", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
        const url = String(input instanceof Request ? input.url : input);
        if (url.includes("/watch?v=")) return new Response("<html>Sign in to confirm you're not a bot</html>");
        if (url.includes("youtubei/v1/player")) {
          const body = JSON.parse(String(init?.body ?? "{}")) as { context: { client: { clientName: string; hl: string } } };
          expect(body.context.client.hl).toBe("zh-CN");
          if (body.context.client.clientName !== "TVHTML5_SIMPLY_EMBEDDED_PLAYER") return Response.json({ playabilityStatus: { status: "LOGIN_REQUIRED" } });
          return Response.json({
            playabilityStatus: { status: "OK" },
            videoDetails: { videoId: "2iefR6VbE8E", title: "中国奇谭", lengthSeconds: "1352" },
            captions: { playerCaptionsTracklistRenderer: { captionTracks: [{ baseUrl: "https://www.youtube.com/api/timedtext?v=2iefR6VbE8E&lang=zh-Hant&sig=x", languageCode: "zh-Hant", name: { simpleText: "中文（繁體）" } }] } },
          });
        }
        if (url.includes("/oembed")) return Response.json({ title: "中国奇谭", author_name: "Made By Bilibili" });
        if (url.includes("timedtext") && url.includes("fmt=json3")) return Response.json({ events: [{ tStartMs: 0, dDurationMs: 1500, segs: [{ utf8: "大王說了" }] }, { tStartMs: 1600, dDurationMs: 1500, segs: [{ utf8: "[音樂]" }] }] });
        return new Response("", { status: 404 });
      }),
    );
    const { GET } = await import("@/app/api/youtube/captions/route");
    const info = (await (await GET(new Request("http://x/api/youtube/captions?videoId=2iefR6VbE8E&ws=vi"))).json()) as { chinese: Array<{ lang: string }>; notice: string | null; durationMs: number };
    expect(info.chinese.map((t) => t.lang)).toEqual(["zh-Hant"]);
    expect(info.notice).toBeNull();
    expect(info.durationMs).toBe(1352000);
    const track = (await (await GET(new Request("http://x/api/youtube/captions?videoId=2iefR6VbE8E&lang=zh-Hant&ws=vi"))).json()) as { cues: Array<{ text: string }>; converted: boolean };
    expect(track.cues.map((c) => c.text)).toEqual(["大王说了"]);
    expect(track.converted).toBe(true);
  });
  afterEach(() => vi.unstubAllGlobals());
});

describe("background music catalog", () => {
  it("lists Ghibli first plus 6 reading soundtracks with chapters, and keeps custom tracks through settings merging", async () => {
    expect(DEFAULT_AMBIENT.musicVolume).toBe(35);
    expect(DEFAULT_AMBIENT.music).toBe("ghibli_yt");
    const { BUILTIN_SOUNDTRACKS, chapterAt, parseChapters, youTubeId } = await import("@/lib/audio/bgm-catalog");
    expect(BUILTIN_SOUNDTRACKS[0].id).toBe("ghibli_yt");
    expect(BUILTIN_SOUNDTRACKS.slice(1).map((s) => [s.videoId, s.chapters.length])).toEqual([
      ["Zu_pBbCwovA", 17], ["OxqooRcaw8w", 15], ["EgJcriSSrMI", 14], ["8GLzz0m-c10", 19], ["mIK7heN1skI", 17], ["dby9Er6c2hc", 8],
    ]);
    for (const s of BUILTIN_SOUNDTRACKS) {
      expect(s.chapters[0].start).toBe(0);
      for (let i = 1; i < s.chapters.length; i++) expect(s.chapters[i].start).toBeGreaterThan(s.chapters[i - 1].start);
    }
    expect(chapterAt(BUILTIN_SOUNDTRACKS[1].chapters, 1e6)).toBe(16);
    expect(parseChapters("Tracklist\n00:00 Intro\n3:15 - Rain\n1:02:03 Night walk\nthanks")).toEqual([
      { title: "Intro", start: 0 }, { title: "Rain", start: 195 }, { title: "Night walk", start: 3723 },
    ]);
    expect(parseChapters("0:30 late start\n1:00 b")).toEqual([]);
    expect(youTubeId("https://youtu.be/dby9Er6c2hc?t=4")).toBe("dby9Er6c2hc");
    expect(youTubeId("https://www.youtube.com/watch?v=Zu_pBbCwovA&list=x")).toBe("Zu_pBbCwovA");
    expect(youTubeId("not a link")).toBeNull();
    const { mergeSettings } = await import("@/lib/state/settings");
    expect(mergeSettings({ ambient: { music: "starlight_kalimba" } } as never).ambient.music).toBe("ghibli_yt");
    expect(mergeSettings({ ambient: { music: "yt:abc" } } as never).ambient.music).toBe("yt:abc");
    expect(mergeSettings({ ambient: { music: "mp3:1" } } as never).ambient.music).toBe("mp3:1");
    expect(mergeSettings({ ambient: { music: null } } as never).ambient.music).toBeNull();
  });
});

describe("Ghibli background music from YouTube", () => {
  it("maps the playhead to the 19 pieces and keeps the choice through settings merging", async () => {
    const { GHIBLI_TRACKS, ghibliTrackAt } = await import("@/lib/audio/ghibli-bgm");
    expect(GHIBLI_TRACKS).toHaveLength(19);
    expect(ghibliTrackAt(0)).toBe(0);
    expect(ghibliTrackAt(290)).toBe(1);
    expect(ghibliTrackAt(5300)).toBe(18);
    const { mergeSettings } = await import("@/lib/state/settings");
    expect(mergeSettings({ ambient: { music: "ghibli_yt", ytTrack: 7 } } as never).ambient).toMatchObject({ music: "ghibli_yt", ytTrack: 7 });
    expect(mergeSettings({ ambient: { music: "ghibli_yt", ytTrack: 99 } } as never).ambient.ytTrack).toBe(0);
  });
});
