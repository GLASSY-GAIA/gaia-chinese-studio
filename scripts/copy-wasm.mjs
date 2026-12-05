// Copies the jieba-wasm binary into public/ so the browser fallback segmenter can load it.
import { copyFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
const require = createRequire(import.meta.url);
// "./node" resolves to pkg/nodejs/…; the web build sits next to it.
const src = path.join(path.dirname(require.resolve("jieba-wasm/node")), "../web/jieba_rs_wasm_bg.wasm");
mkdirSync("public/jieba", { recursive: true });
copyFileSync(src, "public/jieba/jieba_rs_wasm_bg.wasm");
