// One Sentence That Fixes Coding Agents
// Writes a single system-prompt line (under 200 characters) that targets the
// hallucinated-API failure mode: agents inventing functions that do not exist.
// The line is pasteable unchanged into a system prompt or CLAUDE.md.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Before calling any function, verify it exists in the repo or docs and quote its exact signature; if you cannot find it, say so instead of inventing one.";

const MAX_CHARS = 200;

// Gate validation: the entry must be exactly one sentence and fit the
// competition's length limit, otherwise writing it would be a wasted submit.
function validate(sentence: string): void {
  if (sentence.length === 0) {
    throw new Error("Entry sentence is empty");
  }
  if (sentence.length >= MAX_CHARS) {
    throw new Error(
      `Entry sentence is ${sentence.length} characters, must be under ${MAX_CHARS}`,
    );
  }
  const terminators = sentence.split("").filter((c) => ".!?".includes(c));
  if (terminators.length !== 1 || !sentence.endsWith(".")) {
    throw new Error(
      `Entry must be exactly one sentence ending with a period, but found ${terminators.length} sentence terminator(s)`,
    );
  }
}

function main(): void {
  validate(SENTENCE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, SENTENCE + "\n", "utf8");
  console.log(`Wrote ${SENTENCE.length}-character entry to ${outPath}`);
}

main();
