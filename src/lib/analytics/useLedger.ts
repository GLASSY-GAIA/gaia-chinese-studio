"use client";
import { useEffect, useState } from "react";
import { getRepository } from "../storage/repository";
import { useProgress } from "../state/progress";
import type { ContentItem, ContentSentence, SpeakingAttempt, XpEventRecord } from "../types/domain";

/** Everything LIBRARY's analytics read, loaded once per visit from the active repository. */
export interface LedgerData {
  content: ContentItem[];
  attempts: SpeakingAttempt[];
  events: XpEventRecord[];
  sentences: ContentSentence[];
  totalSpeakingSeconds: number | null;
}

async function fetchLedger(withSentences: boolean): Promise<LedgerData> {
  const repo = getRepository();
  const [content, attempts, events, remote] = await Promise.all([
    repo.listContent({ includeArchived: true }),
    repo.listAttempts(),
    repo.listXpEvents(),
    repo.remoteStats().catch(() => null),
  ]);
  if (remote) useProgress.getState().apply(remote.stats, []);
  const sentences = withSentences ? (await Promise.all(content.map((c) => repo.getSentences(c.id).catch(() => [])))).flat() : [];
  return { content, attempts, events, sentences, totalSpeakingSeconds: remote?.totalSpeakingSeconds ?? null };
}

export function useLedger(opts: { sentences?: boolean } = {}) {
  const [data, setData] = useState<LedgerData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const withSentences = Boolean(opts.sentences);
  const lifetime = useProgress((s) => s.stats.lifetimeXp);

  // (Re)load on mount and whenever XP changes (a take finished elsewhere in the app).
  useEffect(() => {
    let alive = true;
    fetchLedger(withSentences).then(
      (d) => alive && setData(d),
      (err) => alive && setError(err instanceof Error ? err.message : String(err)),
    );
    return () => {
      alive = false;
    };
  }, [withSentences, lifetime]);

  return { data, error };
}
