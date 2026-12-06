// Call the Bitcoin number — entry program.
//
// Writes exactly one line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Node standard library only; offline; deterministic.
//
// The entry is a single Bitcoin price call for 00:00 UTC on
// 8 December 2026 plus one sentence of reasoning. The tape behind the
// call, read off Binance US spot shortly before the deadline: last
// $43,970, 24-hour range $40,807-$45,355, 24-hour volume-weighted
// average $43,399, day change -0.66%. The washout low held, the
// average has been reclaimed, and the number sits between the two:
// a drift back toward the range high, not a breakout.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. The gate takes 1..280 characters, so check
// the count before changing a word of it.
const TEXT =
  "Bitcoin trades at $44,650 at 00:00 UTC on 8 December 2026: the $40,807 washout low held twice, spot buyers reclaimed the $43,400 24-hour volume-weighted average, and thin weekend order books let that bid walk price up toward the $45,355 range high.";

const MAX_CHARS = 280;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > MAX_CHARS) {
    throw new Error(
      `entry.txt must be 1..${MAX_CHARS} characters, got ${points}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry.txt must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  // The brief is one definite price number for one named moment: fail
  // loudly if an edit ever drops either half of the call.
  if (!text.includes("$44,650")) {
    throw new Error("entry.txt must name the called price, $44,650");
  }
  if (!text.includes("00:00 UTC on 8 December 2026")) {
    throw new Error("entry.txt must name the target moment");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
