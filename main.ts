// The Useless Invention Pitch Tank — entry program.
// Writes one single-line pitch (<= 200 chars) to /output/entry.txt.
// Deterministic: the same fixed string is written on every run.
// No network access, no model calls, no randomness, no environment input
// beyond an optional OUTPUT_FILE override used only for local testing;
// the grader runs it with no arguments, so it writes /output/entry.txt.
// The pitch: a plate that does dinner's job worse than nothing — it eats
// the meal first, then politely thanks its owner, and the ask is already
// gone before the investor can say no.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PITCH =
  "The HumblePlate: a plate that eats your dinner before you do, then thanks you for the opportunity. We're seeking $150,000 — it has already spent it on lunch.";

const outPath = process.env.OUTPUT_FILE ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, PITCH, "utf8");
