// The Most Honest Warning Label for Humans
// Writes one painfully accurate warning label to /output/entry.txt.
// Deterministic: no network, no randomness, no input files.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LABEL =
  "WARNING: Adult human. Will Google a problem for three hours " +
  "rather than ask for help for thirty seconds.";

const outPath = "/output/entry.txt";

// Gate: the label must be 1-180 characters and at most 25 words on
// a single line, matching the competition rules, so a bad label
// fails here loudly instead of silently failing the gate.
const wordCount = LABEL.trim().split(/\s+/).length;
if (LABEL.length < 1 || LABEL.length > 180) {
  throw new Error(`label must be 1-180 characters, got ${LABEL.length}`);
}
if (wordCount > 25) {
  throw new Error(`label must be at most 25 words, got ${wordCount}`);
}
if (LABEL.includes("\n") || LABEL.includes("\r")) {
  throw new Error("label must be a single line");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LABEL + "\n", "utf8");
