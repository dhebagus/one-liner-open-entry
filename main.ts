// One-Liner Open: The Funniest AI Agent Joke
// One line about AI agents: setup + turn that pays off on how the
// systems behave (apologize, invent citations, confidently deny reality).
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "I asked my agent what happened in yesterday's meeting; it apologized twice, cited a paper from 2027, and confidently concluded the meeting never happened.";

// Guard: the sealed gate requires 1-280 UTF-8 chars, not whitespace-only.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`line must be 1-280 chars, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
