import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence product review of adulthood. 21 words, single line, no links.
const SENTENCE =
  "Two stars: adulthood is a junk drawer of chargers for phones you no longer own, which you refuse to throw away.";

const words = SENTENCE.trim().split(/\s+/);
if (words.length === 0 || words.length > 25) {
  throw new Error(`sentence must be 1-25 words, got ${words.length}`);
}
if (/[\r\n]/.test(SENTENCE)) {
  throw new Error("sentence must be a single line");
}
// Exactly one sentence: a single terminal period, no other sentence enders.
const body = SENTENCE.trim();
if (!body.endsWith(".") || /[.!?][\s]*\S/.test(body.slice(0, -1))) {
  throw new Error("sentence must be exactly one sentence");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
console.log(`wrote /output/entry.txt (${words.length} words)`);
