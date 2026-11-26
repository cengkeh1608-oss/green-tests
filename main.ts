// Green Tests, Nothing Works: The Excuse Contest
// Writes the tournament-winning one-line excuse to /output/entry.txt.
// Gate: UTF-8 text, 1-140 characters. This line is 93 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "All 214 tests pass. The one test that checks the checkout was renamed test_checkout_disabled.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
// Guard: the gate requires 1-140 characters, never only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
