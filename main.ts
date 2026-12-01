// Planet Earth, reviewed in one line — one star.
// Writes the review to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. The views stun, but checkout takes eighty years, support is a weather event, and nobody here knows where anything is.";

// The sealed scorer only accepts text inside the 1-159 char window.
// Fail loudly rather than ship an entry it would refuse to judge.
function checkEntry(text: string): void {
  const len = text.length;
  if (len < 1 || len > 159 || text.trim().length === 0) {
    throw new Error(`entry fails the 1-159 char gate: ${len} chars`);
  }
}

checkEntry(REVIEW);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), REVIEW, "utf8");
