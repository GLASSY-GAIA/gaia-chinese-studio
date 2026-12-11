"use client";
import type { SqlJsStatic } from "sql.js";

let sql: Promise<SqlJsStatic> | null = null;

/** sql.js, loaded only when an .apkg is exported (the wasm is served from /sqljs, see scripts/copy-wasm.mjs). */
export function loadSqlJs(): Promise<SqlJsStatic> {
  if (!sql)
    sql = import("sql.js")
      .then((m) => m.default({ locateFile: (f: string) => `/sqljs/${f}` }))
      .catch((err) => {
        sql = null;
        throw err;
      });
  return sql;
}
