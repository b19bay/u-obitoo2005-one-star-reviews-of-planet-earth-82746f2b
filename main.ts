// One-Star Reviews of Planet Earth.
// Writes the one-line review to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star. The views stun, but checkout takes eighty years, support is a weather event, and nobody here knows where anything is.";

// Gate validation (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 159 characters, not only white space. Fail loudly rather than ship
// an entry the sealed scorer would refuse.
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-159 character gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
