/**
 * The fetch the caption handlers use. On the server it is the global fetch; in the browser the
 * VIDEO tab runs the very same handlers through the Gaia browser extension (see extension.ts), so
 * YouTube and Bilibili see the learner's own connection instead of a walled data-centre IP.
 */
type Fetcher = (input: string, init?: RequestInit) => Promise<Response>;

let current: Fetcher | null = null;

export const net: Fetcher = (input, init) => (current ?? fetch)(input, init);

/** Run `work` with every caption request going through `f` (one import at a time in the browser). */
export async function withNet<T>(f: Fetcher, work: () => Promise<T>): Promise<T> {
  const prev = current;
  current = f;
  try {
    return await work();
  } finally {
    current = prev;
  }
}
