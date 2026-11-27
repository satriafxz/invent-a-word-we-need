// invent-a-word-we-need entry (Node 22, standard library only).
// The program writes the coined word and its one-line definition to
// /output/entry.txt (or MAKEFUN_OUTPUT_DIR when set, for local testing):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// No network, no randomness, no clock: the same fixed text is written
// every run, so two runs write byte-identical files.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one invented English word, defined in a single line.
// 81 characters, inside the gate's 1–140 range; one line, no trailing newline.
const ENTRY_TEXT =
  "clockblank (n.) — checking the time, then forgetting it the moment you look away.";

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(target, ENTRY_TEXT, "utf8");
  // Self-check: the file must hold exactly the entry text. If what was
  // written back differs, fail loudly instead of leaving a wrong file behind.
  if (readFileSync(target, "utf8") !== ENTRY_TEXT) {
    throw new Error("entry.txt verification failed: " + target);
  }
}

main();
