// Adulthood, Reviewed in One Sentence — make.fun entry
// Writes one original sentence, in the voice of an online-store product
// review of being an adult, to <output dir>/entry.txt.
//
// Output dir: $MAKEFUN_OUTPUT_DIR if set, else "/output" (grader default).
// Gate (from the kit): UTF-8 text, 1-160 chars, not only whitespace,
// at most 25 words, plain text, single line, no links/images/line breaks.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "One star: subscription I can't cancel, charges monthly, and the free trial was childhood.";

function fail(message: string): never {
  console.error(`gate check failed: ${message}`);
  process.exit(1);
}

function main(): void {
  // Self-check the gate before writing anything.
  if (SENTENCE.length < 1 || SENTENCE.length > 160) {
    fail(`sentence is ${SENTENCE.length} characters, must be 1-160`);
  }
  if (SENTENCE.trim().length === 0) {
    fail("sentence is only whitespace");
  }
  if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
    fail("sentence must be a single line");
  }
  const words = SENTENCE.trim().split(/\s+/);
  if (words.length > 25) {
    fail(`sentence is ${words.length} words, must be at most 25`);
  }
  if (/https?:\/\//.test(SENTENCE)) {
    fail("sentence must not contain a link");
  }
  // It must be exactly ONE sentence: a single terminal period, and no
  // other sentence-ending punctuation hiding a second sentence inside.
  const terminators = SENTENCE.match(/[.!?]/g) || [];
  if (terminators.length !== 1 || !SENTENCE.endsWith(".")) {
    fail("sentence must be exactly one sentence ending with a period");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
  console.log(
    `wrote entry.txt (${SENTENCE.length} chars, ${words.length} words)`,
  );
}

main();
