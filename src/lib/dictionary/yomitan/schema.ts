import { z } from "zod";

/**
 * Yomitan dictionary format (v1/v3) validation.
 * See https://github.com/yomidevs/yomitan/tree/master/ext/data/schemas
 */

export const yomitanIndexSchema = z
  .object({
    title: z.string().min(1),
    revision: z.string().default(""),
    format: z.number().int().optional(),
    version: z.number().int().optional(),
    sequenced: z.boolean().optional(),
    author: z.string().optional(),
    url: z.string().optional(),
    description: z.string().optional(),
    attribution: z.string().optional(),
    sourceLanguage: z.string().optional(),
    targetLanguage: z.string().optional(),
    frequencyMode: z.string().optional(),
  })
  .passthrough();

export type YomitanIndex = z.infer<typeof yomitanIndexSchema>;

/** Structured content is recursive and loosely typed; we flatten it to text. */
export type StructuredContent =
  | string
  | StructuredContent[]
  | { tag?: string; content?: StructuredContent; [k: string]: unknown };

export type GlossaryItem =
  | string
  | { type: "text"; text: string }
  | { type: "structured-content"; content: StructuredContent }
  | { type: "image"; path: string; description?: string; alt?: string }
  | [string, string[]] // deinflection form (format 3)
  | Record<string, unknown>;

/** Term bank v3 row: [term, reading, defTags, rules, score, glossary, sequence, termTags] */
export const termRowV3Schema = z.tuple([
  z.string(),
  z.string(),
  z.union([z.string(), z.null()]),
  z.string(),
  z.number(),
  z.array(z.unknown()),
  z.number(),
  z.string(),
]);

/** Term bank v1 row: [term, reading, defTags, rules, score, ...glossary strings] */
export const termRowV1Schema = z.array(z.unknown()).min(5);

/** Term meta bank row: [term, mode, data] */
export const termMetaRowSchema = z.tuple([z.string(), z.string(), z.unknown()]);

/** Tag bank row: [name, category, order, notes, score] */
export const tagRowSchema = z.tuple([z.string(), z.string(), z.number(), z.string(), z.number()]);
