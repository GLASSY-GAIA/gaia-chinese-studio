import { Jieba } from "@node-rs/jieba";
import { dict } from "@node-rs/jieba/dict";
import fs from "node:fs";
import path from "node:path";
import type { ISegmenter } from "@/lib/nlp/segmenter";

export class NativeSegmenter implements ISegmenter {
  readonly id = "node-rs-jieba";
  private j = Jieba.withDict(dict);
  async cutMany(texts: string[]) {
    return texts.map((t) => this.j.cut(t, true));
  }
}

/** Susan's dictionaries live in the shared project folder; tests that need them skip if absent. */
export const DICT_DIR = process.env.GAIA_DICT_DIR ?? "/mnt/project-files";
export function dictZip(name: string): Uint8Array | null {
  const p = path.join(DICT_DIR, name);
  return fs.existsSync(p) ? new Uint8Array(fs.readFileSync(p)) : null;
}
