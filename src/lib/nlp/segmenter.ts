import { EditionSegmenter, JK } from "@/lib/lang/engine";
import { TARGET_CLASS } from "@/lib/lang/script";
import { STORAGE_NS as NS } from "@/config/storageNs";
/**
 * Deterministic segmentation adapters. NEVER an LLM.
 *
 *  - Server: `@node-rs/jieba` behind POST /api/segment (fast native code).
 *  - Client fallback: `jieba-wasm` loaded lazily from /jieba/*.wasm.
 *  - Last resort: per-character segmentation (always available, used in tests/offline before wasm loads).
 */

export interface ISegmenter {
  readonly id: string;
  /** Segment many texts at once; output[i] concatenates back to texts[i]. */
  cutMany(texts: string[]): Promise<string[][]>;
}

export class CharacterSegmenter implements ISegmenter {
  readonly id = "character";
  async cutMany(texts: string[]) {
    return texts.map((t) => {
      const out: string[] = [];
      let latin = "";
      for (const ch of t) {
        if (/[A-Za-z0-9]/.test(ch)) {
          latin += ch;
          continue;
        }
        if (latin) {
          out.push(latin);
          latin = "";
        }
        out.push(ch);
      }
      if (latin) out.push(latin);
      return out;
    });
  }
}

type WasmModule = typeof import("jieba-wasm/web");

export class WasmSegmenter implements ISegmenter {
  readonly id = "jieba-wasm";
  private ready: Promise<WasmModule> | null = null;
  constructor(private readonly wasmUrl = "/jieba/jieba_rs_wasm_bg.wasm") {}

  private load() {
    if (!this.ready) {
      this.ready = (async () => {
        const mod = await import("jieba-wasm/web");
        await mod.default({ module_or_path: this.wasmUrl });
        return mod;
      })();
    }
    return this.ready;
  }

  async cutMany(texts: string[]) {
    const mod = await this.load();
    return texts.map((t) => mod.cut(t, true));
  }
}

export class RemoteSegmenter implements ISegmenter {
  readonly id = "node-rs-jieba";
  constructor(private readonly endpoint = "/api/segment") {}
  async cutMany(texts: string[]) {
    const res = await fetch(this.endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ texts }),
    });
    if (!res.ok) throw new Error(`segment ${res.status}`);
    const json = (await res.json()) as { words: string[][] };
    if (!Array.isArray(json.words) || json.words.length !== texts.length) throw new Error("segment: bad payload");
    return json.words;
  }
}

/** Tries each segmenter in order, remembering the first that works. */
export class FallbackSegmenter implements ISegmenter {
  private active = 0;
  constructor(private readonly chain: ISegmenter[]) {}
  get id() {
    return this.chain[this.active]?.id ?? "none";
  }
  async cutMany(texts: string[]) {
    for (let i = this.active; i < this.chain.length; i++) {
      try {
        const r = await this.chain[i].cutMany(texts);
        this.active = i;
        return r;
      } catch (err) {
        console.warn(`[segmenter] ${this.chain[i].id} failed, falling back`, err);
      }
    }
    throw new Error("No segmenter available");
  }
}

/**
 * Quick cut for the first paint: every run of Han characters becomes one span, which the
 * dictionary refine stage then splits with forward maximum matching. Used only while jieba is
 * still loading; those sentences are re-segmented with jieba as soon as it is ready.
 */
export function clauseCut(text: string): string[] {
  return text.match(new RegExp(`[${TARGET_CLASS}]+|[A-Za-z0-9]+|[^${TARGET_CLASS}A-Za-z0-9]`, "gu")) ?? [];
}

const REMOTE_KEY = `${NS}_segmenter`;

/**
 * The browser's segmenter. On Node hosts /api/segment (native jieba) answers; on Cloudflare Workers
 * it can't, so jieba-wasm runs in the page. The verdict is remembered, and `warm()` (app start)
 * loads whichever is needed in the background, so pasting a text never waits on a 4 MB download.
 */
export class ClientSegmenter implements ISegmenter {
  private readonly remote = new RemoteSegmenter();
  private readonly wasm = new WasmSegmenter();
  private readonly chars = new CharacterSegmenter();
  private mode: "unknown" | "remote" | "wasm" = "unknown";
  private wasmReady = false;
  private wasmP: Promise<boolean> | null = null;
  private probeP: Promise<void> | null = null;

  get id() {
    return this.mode === "remote" ? this.remote.id : this.wasm.id;
  }

  constructor() {
    try {
      if (typeof localStorage !== "undefined" && localStorage.getItem(REMOTE_KEY) === "wasm") this.mode = "wasm";
    } catch {
      /* private mode */
    }
  }

  private loadWasm(): Promise<boolean> {
    return (this.wasmP ??= this.wasm
      .cutMany(["你好"])
      .then(() => (this.wasmReady = true))
      .catch((err) => {
        console.warn("[segmenter] jieba-wasm failed", err);
        this.wasmP = null;
        return false;
      }));
  }

  private setMode(m: "remote" | "wasm") {
    this.mode = m;
    try {
      localStorage.setItem(REMOTE_KEY, m);
    } catch {
      /* ignore */
    }
  }

  /** Decide remote vs wasm once, and get the wasm loading early when it is the one that will be used. */
  warm(): Promise<void> {
    if (this.mode === "wasm") return this.loadWasm().then(() => undefined);
    return (this.probeP ??= this.remote
      .cutMany(["你好"])
      .then(() => this.setMode("remote"))
      .catch(() => {
        this.setMode("wasm");
        return this.loadWasm().then(() => undefined);
      }));
  }

  /** Full-quality segmentation (waits for jieba if needed). */
  async cutMany(texts: string[]): Promise<string[][]> {
    if (this.mode !== "wasm") {
      try {
        const r = await this.remote.cutMany(texts);
        if (this.mode === "unknown") this.setMode("remote");
        return r;
      } catch {
        this.setMode("wasm");
      }
    }
    if (await this.loadWasm()) return this.wasm.cutMany(texts);
    return this.chars.cutMany(texts);
  }

  /**
   * Never blocks on a cold jieba-wasm: when it isn't loaded yet the text is cut into Han runs
   * (refined by the dictionary) and `exact` is false; the caller re-segments later with cutMany.
   */
  async quickCut(texts: string[]): Promise<{ cuts: string[][]; exact: boolean }> {
    if (this.mode === "remote" || (this.mode === "unknown" && !this.wasmReady)) {
      try {
        const cuts = await this.remote.cutMany(texts);
        this.setMode("remote");
        return { cuts, exact: true };
      } catch {
        this.setMode("wasm");
      }
    }
    if (this.wasmReady) return { cuts: await this.wasm.cutMany(texts), exact: true };
    void this.loadWasm();
    return { cuts: texts.map(clauseCut), exact: false };
  }
}

let clientSegmenter: ClientSegmenter | null = null;
let editionSegmenter: EditionSegmenter | null = null;
/** Chinese: jieba (native or wasm). Japanese: Intl.Segmenter + conjugation merge. Korean: spaced words. */
export function getClientSegmenter(): ISegmenter & { quickCut(texts: string[]): Promise<{ cuts: string[][]; exact: boolean }>; warm(): Promise<void> } {
  if (JK) return (editionSegmenter ??= new EditionSegmenter());
  return (clientSegmenter ??= new ClientSegmenter());
}

/** Called once the app is idle: settles remote vs wasm and preloads jieba-wasm where it is needed. */
export function warmSegmenter() {
  if (typeof window === "undefined") return;
  void getClientSegmenter().warm();
}
