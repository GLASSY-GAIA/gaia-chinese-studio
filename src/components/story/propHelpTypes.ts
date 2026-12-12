import type { PropSelection } from "@/types/story";

/**
 * The fallback every story widget offers so a learner is never stuck: hints that go one step further
 * each time (in the workspace language), and the worked answer, which can also carry the story on.
 * `answer` is null only for widgets whose Done button is always available.
 */
export interface PropHelp {
  hints: string[];
  answer: PropSelection | null;
}
