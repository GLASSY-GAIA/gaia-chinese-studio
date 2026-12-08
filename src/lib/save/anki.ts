import { EDITION } from "@/config/appEdition";
import JSZip from "jszip";
import { itemSentence } from "../video/merge";
import type { SqlJsStatic } from "sql.js";
import { sentenceTranslation } from "../nlp/text";
import { MASTERY_LABEL } from "../srs/speaking";
import type { ContentSentence, SavedItem } from "../types/domain";

/*
 * Anki export for the SAVE collection.
 *  - .tsv: plain text with Anki's import headers (#separator, #html, #tags column).
 *  - .apkg: a real Anki package (collection.anki2 SQLite, schema v11, + numbered media files),
 *    one "GAIA STUDIO" note type, optional sentence audio, the context sentence and the source.
 * Note guids are the saved item ids, so re-importing an updated export updates notes instead
 * of duplicating them.
 */

export interface AnkiRow {
  id: string;
  type: SavedItem["itemType"];
  /** Front: the word (vocab) or the sentence. */
  hanzi: string;
  pinyin: string;
  vietnamese: string;
  /** Vocab: its sentence; video: previous / next subtitle lines. */
  context: string;
  source: string;
  notes: string;
  tags: string[];
  /** Text to synthesize for the audio field. */
  audioText: string;
}

const TYPE_TAG: Record<SavedItem["itemType"], string> = { vocab: "tu-vung", sentence: "cau", video_snippet: "video" };

function wordGlosses(s: ContentSentence | undefined): string {
  if (!s) return "";
  const seen = new Set<string>();
  return s.tokens
    .filter((t) => t.isHan && t.viGloss && !seen.has(t.text) && seen.add(t.text))
    .map((t) => `${t.text}: ${t.viGloss}`)
    .join(" · ");
}

export function toAnkiRows(items: SavedItem[], sentences: Record<string, ContentSentence> = {}): AnkiRow[] {
  return items.map((it) => {
    const s = itemSentence(it, sentences);
    const isVocab = it.itemType === "vocab";
    const natural = isVocab ? it.viTranslation?.trim() || "" : (s && sentenceTranslation(s)) || sentenceTranslation({ viTranslation: it.viTranslation, viTranslationSource: s?.viTranslationSource }) || "";
    const vietnamese = natural || (isVocab ? "" : wordGlosses(s));
    const context = isVocab
      ? it.rawText
      : it.itemType === "video_snippet" && it.context
        ? [it.context.prev && `↑ ${it.context.prev}`, it.context.next && `↓ ${it.context.next}`].filter(Boolean).join("\n")
        : "";
    const hanzi = isVocab ? (it.headword ?? "") : it.rawText;
    return {
      id: it.id,
      type: it.itemType,
      hanzi,
      pinyin: (isVocab ? it.pinyin : it.pinyin || s?.pinyinText || "").trim(),
      vietnamese,
      context,
      source: it.sourceTitle ?? "",
      notes: it.notes,
      tags: [
        "gaia-studio",
        TYPE_TAG[it.itemType],
        `muc-do::${MASTERY_LABEL[it.masteryStatus].toLowerCase().replace(/\s+/g, "-")}`,
        ...it.tags.map((t) => t.trim().replace(/\s+/g, "_")).filter(Boolean),
      ],
      audioText: hanzi,
    };
  });
}

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const html = (s: string) => escapeHtml(s).replace(/\r?\n/g, "<br>");

export const TSV_COLUMNS = ["Hanzi", "Pinyin", "Vietnamese", "Context", "Source", "Notes", "Tags"] as const;

/** Anki-importable TSV (File → Import detects the headers). */
export function toTsv(rows: AnkiRow[]): string {
  const cell = (s: string) => html(s).replace(/\t/g, " ");
  const lines = [
    "#separator:tab",
    "#html:true",
    `#columns:${TSV_COLUMNS.join("\t")}`,
    `#tags column:${TSV_COLUMNS.length}`,
    ...rows.map((r) => [r.hanzi, r.pinyin, r.vietnamese, r.context, r.source, r.notes].map(cell).concat(r.tags.join(" ")).join("\t")),
  ];
  return `${lines.join("\n")}\n`;
}

/* ----------------------------------------------------------------------------------------------
 * .apkg
 * -------------------------------------------------------------------------------------------- */

export interface AnkiMedia {
  /** Row id the audio belongs to. */
  rowId: string;
  data: Uint8Array;
  ext: string;
}

const FIELDS = ["Hanzi", "Pinyin", "Vietnamese", "Audio", "Context", "Source", "Notes"] as const;

const CSS = `.card { font-family: "Nunito Sans", Inter, Arial, sans-serif; font-size: 20px; text-align: center; color: #37343A; background: #FFF9F1; }
.zh { font-family: "Noto Serif SC", "Noto Sans SC", serif; font-size: 34px; line-height: 1.6; }
.py { color: #B4566F; margin-top: 6px; }
.vi { margin-top: 10px; }
.ctx { font-family: "Noto Sans SC", sans-serif; font-size: 16px; color: #6b6870; margin-top: 12px; }
.meta { font-size: 13px; color: #8c8890; margin-top: 12px; }
hr#answer { border: 0; border-top: 1.5px solid #37343A; }`;

const QFMT = `<div class="zh">{{Hanzi}}</div>{{Audio}}`;
const AFMT = `{{FrontSide}}<hr id="answer"><div class="py">{{Pinyin}}</div><div class="vi">{{Vietnamese}}</div>{{#Context}}<div class="ctx">{{Context}}</div>{{/Context}}{{#Source}}<div class="meta">📖 {{Source}}</div>{{/Source}}{{#Notes}}<div class="meta">✎ {{Notes}}</div>{{/Notes}}`;

const SCHEMA = `
CREATE TABLE col (id integer primary key, crt integer not null, mod integer not null, scm integer not null, ver integer not null, dty integer not null, usn integer not null, ls integer not null, conf text not null, models text not null, decks text not null, dconf text not null, tags text not null);
CREATE TABLE notes (id integer primary key, guid text not null, mid integer not null, mod integer not null, usn integer not null, tags text not null, flds text not null, sfld integer not null, csum integer not null, flags integer not null, data text not null);
CREATE TABLE cards (id integer primary key, nid integer not null, did integer not null, ord integer not null, mod integer not null, usn integer not null, type integer not null, queue integer not null, due integer not null, ivl integer not null, factor integer not null, reps integer not null, lapses integer not null, left integer not null, odue integer not null, odid integer not null, flags integer not null, data text not null);
CREATE TABLE revlog (id integer primary key, cid integer not null, usn integer not null, ease integer not null, ivl integer not null, lastIvl integer not null, factor real not null, time integer not null, type integer not null);
CREATE TABLE graves (usn integer not null, oid integer not null, type integer not null);
CREATE INDEX ix_notes_usn on notes (usn);
CREATE INDEX ix_cards_usn on cards (usn);
CREATE INDEX ix_revlog_usn on revlog (usn);
CREATE INDEX ix_cards_nid on cards (nid);
CREATE INDEX ix_cards_sched on cards (did, queue, due);
CREATE INDEX ix_revlog_cid on revlog (cid);
CREATE INDEX ix_notes_csum on notes (csum);`;

// Fixed ids so repeated exports land in the same note type and deck.
const MODEL_ID = 1733490000001;
const DECK_ID = 1733490000002;

async function checksum(text: string): Promise<number> {
  const digest = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(text.replace(/<[^>]*>/g, "")));
  const b = new Uint8Array(digest);
  return ((b[0] << 24) >>> 0) + (b[1] << 16) + (b[2] << 8) + b[3];
}

function dconf(nowS: number) {
  return {
    1: {
      id: 1, name: "Default", mod: nowS, usn: 0, maxTaken: 60, autoplay: true, timer: 0, replayq: true, dyn: false,
      new: { delays: [1, 10], ints: [1, 4, 7], initialFactor: 2500, order: 1, perDay: 20, bury: true, separate: true },
      rev: { perDay: 200, ease4: 1.3, fuzz: 0.05, maxIvl: 36500, ivlFct: 1, bury: true, minSpace: 1 },
      lapse: { delays: [10], mult: 0, minInt: 1, leechFails: 8, leechAction: 0 },
    },
  };
}

function deck(id: number, name: string, nowS: number) {
  return {
    id, name, desc: "", mod: nowS, usn: -1, collapsed: false, browserCollapsed: false, dyn: 0, conf: 1,
    extendNew: 0, extendRev: 0, newToday: [0, 0], revToday: [0, 0], lrnToday: [0, 0], timeToday: [0, 0],
  };
}

export interface ApkgOptions {
  SQL: SqlJsStatic;
  deckName?: string;
  media?: AnkiMedia[];
  now?: Date;
}

export async function buildApkg(rows: AnkiRow[], opts: ApkgOptions): Promise<Uint8Array> {
  const nowMs = (opts.now ?? new Date()).getTime();
  const nowS = Math.floor(nowMs / 1000);
  const deckName = opts.deckName ?? EDITION.appName;
  const db = new opts.SQL.Database();
  try {
    db.run(SCHEMA);
    const model = {
      id: MODEL_ID, name: `${EDITION.appName} · Nghe & nói`, type: 0, mod: nowS, usn: -1, sortf: 0, did: DECK_ID,
      tmpls: [{ name: "Nghe & nói", ord: 0, qfmt: QFMT, afmt: AFMT, did: null, bqfmt: "", bafmt: "" }],
      flds: FIELDS.map((name, ord) => ({ name, ord, sticky: false, rtl: false, font: "Arial", size: 20, media: [] })),
      css: CSS, latexPre: "", latexPost: "", latexsvg: false, req: [[0, "any", [0]]], tags: [], vers: [],
    };
    const conf = { activeDecks: [1], curDeck: 1, newSpread: 0, collapseTime: 1200, timeLim: 0, estTimes: true, dueCounts: true, curModel: String(MODEL_ID), nextPos: rows.length + 1, sortType: "noteFld", sortBackwards: false, addToCur: true };
    db.run("INSERT INTO col VALUES (1, ?, ?, ?, 11, 0, 0, 0, ?, ?, ?, ?, '{}')", [
      nowS, nowMs, nowMs, JSON.stringify(conf), JSON.stringify({ [MODEL_ID]: model }),
      JSON.stringify({ 1: deck(1, "Default", nowS), [DECK_ID]: deck(DECK_ID, deckName, nowS) }), JSON.stringify(dconf(nowS)),
    ]);

    const zip = new JSZip();
    const mediaMap: Record<string, string> = {};
    const soundFor = new Map<string, string>();
    (opts.media ?? []).forEach((m, i) => {
      const name = `gaia-${m.rowId}.${m.ext}`;
      mediaMap[String(i)] = name;
      soundFor.set(m.rowId, name);
      zip.file(String(i), m.data);
    });

    const insNote = db.prepare("INSERT INTO notes VALUES (?, ?, ?, ?, -1, ?, ?, ?, ?, 0, '')");
    const insCard = db.prepare("INSERT INTO cards VALUES (?, ?, ?, 0, ?, -1, 0, 0, ?, 0, 0, 0, 0, 0, 0, 0, 0, '')");
    let i = 0;
    for (const r of rows) {
      const sound = soundFor.get(r.id);
      const flds = [html(r.hanzi), escapeHtml(r.pinyin), html(r.vietnamese), sound ? `[sound:${sound}]` : "", html(r.context), html(r.source), html(r.notes)];
      const noteId = nowMs + i;
      insNote.run([noteId, r.id, MODEL_ID, nowS, ` ${r.tags.join(" ")} `, flds.join("\x1f"), flds[0], await checksum(flds[0])]);
      insCard.run([nowMs + rows.length + i, noteId, DECK_ID, nowS, i + 1]);
      i++;
    }
    insNote.free();
    insCard.free();

    zip.file("collection.anki2", db.export());
    zip.file("media", JSON.stringify(mediaMap));
    return await zip.generateAsync({ type: "uint8array", compression: "DEFLATE" });
  } finally {
    db.close();
  }
}

export function audioExt(mime: string): string {
  if (mime.includes("mpeg") || mime.includes("mp3")) return "mp3";
  if (mime.includes("ogg")) return "ogg";
  if (mime.includes("webm")) return "webm";
  return "wav";
}

export function exportFileName(ext: "apkg" | "tsv", now = new Date()): string {
  return `gaia-chinese-studio-${now.toISOString().slice(0, 10)}.${ext}`;
}
