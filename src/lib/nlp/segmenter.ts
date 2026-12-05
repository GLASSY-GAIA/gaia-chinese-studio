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

let clientSegmenter: ISegmenter | null = null;
export function getClientSegmenter(): ISegmenter {
  if (!clientSegmenter)
    clientSegmenter = new FallbackSegmenter([new RemoteSegmenter(), new WasmSegmenter(), new CharacterSegmenter()]);
  return clientSegmenter;
}
