// The Most Honest Warning Label for Humans
// Writes one painfully accurate warning label to /output/entry.txt.
// Deterministic: no network, no randomness, no input files.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LABEL =
  "WARNING: Adult human. Will Google a problem for three hours " +
  "rather than ask for help for thirty seconds.";

const outPath = "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LABEL + "\n", "utf8");
