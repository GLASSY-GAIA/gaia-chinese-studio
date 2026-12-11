// Copies browser-side WebAssembly into public/ (git-ignored; regenerated on every install):
//  - jieba-wasm: the client fallback segmenter
//  - @ffmpeg/core (ESM build): on-demand video clip export in the VIDEO pane
import { copyFileSync, mkdirSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
const require = createRequire(import.meta.url);
// "./node" resolves to pkg/nodejs/…; the web build sits next to it.
const src = path.join(path.dirname(require.resolve("jieba-wasm/node")), "../web/jieba_rs_wasm_bg.wasm");
mkdirSync("public/jieba", { recursive: true });
copyFileSync(src, "public/jieba/jieba_rs_wasm_bg.wasm");

// require resolves the UMD build; the ESM files (needed by the module worker) sit beside it.
const core = path.join(path.dirname(require.resolve("@ffmpeg/core")), "../esm");
mkdirSync("public/ffmpeg", { recursive: true });
for (const f of ["ffmpeg-core.js", "ffmpeg-core.wasm"]) copyFileSync(path.join(core, f), path.join("public/ffmpeg", f));

// The @ffmpeg/ffmpeg wrapper is served as-is (not bundled): its worker is created with a runtime
// `new URL(…, import.meta.url)` that bundlers can't resolve, so the browser loads it from /ffmpeg/lib/.
const lib = path.join(path.dirname(require.resolve("@ffmpeg/ffmpeg")), "../esm");
mkdirSync("public/ffmpeg/lib", { recursive: true });
for (const f of readdirSync(lib)) if (f.endsWith(".js")) copyFileSync(path.join(lib, f), path.join("public/ffmpeg/lib", f));

// sql.js (browser build): writes the Anki .apkg collection (SQLite) on SAVE → Xuất Anki.
const sqljs = path.join(path.dirname(require.resolve("sql.js")), "sql-wasm-browser.wasm");
mkdirSync("public/sqljs", { recursive: true });
copyFileSync(sqljs, "public/sqljs/sql-wasm-browser.wasm");
