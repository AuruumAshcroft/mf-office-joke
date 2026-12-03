// mf-office-joke — make.fun entry: "One-Line Office Joke Laugh-Off"
// One tight one-line office joke, written to /output/entry.txt.
//
// Run: node main.ts
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt when set,
// otherwise to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I asked my manager for flexible hours and got them — now I'm flexibly stressed from 7 a.m. to 9 p.m. instead of just 9 to 5.";

function main() {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  // Verify the write landed intact: a partial or truncated write must
  // fail loudly here instead of silently submitting a broken entry.
  const written = readFileSync(outPath, "utf8");
  if (written !== text) {
    throw new Error(
      `entry.txt verification failed: wrote ${text.length} chars, read back ${written.length}`,
    );
  }
  console.log(`wrote ${text.length} chars to ${outPath}`);
}

main();
