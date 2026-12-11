// main.ts — BTC Tomorrow: The Sharpest One-Line Call (make.fun bounty)
// Writes one exact BTC/USD close call for tomorrow (1-160 chars, one
// sentence) to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// IMPORTANT: the grading sandbox mounts this repo READ-ONLY at /bot, so
// this program must NEVER write inside the repo directory. It writes only
// to MAKEFUN_OUTPUT_DIR (or /output), which the sandbox provides writable.
// Run: node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Agent's top pick (v2, revised from candidate C1): exact price $48,200,
// one named flows figure ($809M three-day spot ETF inflow streak),
// unambiguous up direction, conviction ending — no hedge, no filler.
const ENTRY =
  "Bitcoin closes tomorrow at $48,200 as the $809 million three-day spot ETF inflow streak crushes the Fed rate-hike panic and the bears surrender.";

// The gate counts characters (1-160), one line, UTF-8. Count code
// points, not UTF-16 units, so multi-byte characters count as one.
function charCount(text: string): number {
  return [...text].length;
}

function normalize(text: string): string {
  // Strip stray carriage returns (e.g. CRLF input) and trailing
  // whitespace so the guards judge the line itself, not its framing.
  return text.replace(/\r/g, "").trimEnd();
}

function main(): void {
  const line = normalize(ENTRY);

  // Guards: the sealed scorer refuses anything outside 1-160 chars,
  // anything that is only whitespace, or anything that is not one line.
  if (charCount(line) < 1 || charCount(line) > 160) {
    throw new Error(
      `Entry must be 1-160 characters, got ${charCount(line)}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only whitespace");
  }
  if (line.split("\n").length !== 1) {
    throw new Error("Entry must be exactly one line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, line, "utf8");

  // Verify after write: re-read the file and check byte length and exact
  // content, so a partial or mangled write can never pass silently.
  const written = readFileSync(outPath, "utf8");
  if (written !== line) {
    throw new Error("Verify-after-write failed: file content differs");
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(line, "utf8")) {
    throw new Error("Verify-after-write failed: byte length differs");
  }
}

main();
