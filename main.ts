// Free Hot Chocolate — one line of weather for a city that does not exist.
//
// The joke's angle: the forecast opens like a miserable Monday commute —
// sideways drizzle, wet socks by 8am — then the 7:42 train, the one that is
// always late, arrives on time, and it is carrying free hot chocolate.
// The last word flips the whole miserable setup into a small free treat.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const FORECAST =
  "Soggybottom-on-Sea: sideways drizzle, wet socks by 8am, but the 7:42 arrives on time carrying free hot chocolate.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  // Gate: exactly one line, 1-140 chars, not only whitespace.
  const lines = FORECAST.split("\n");
  if (lines.length !== 1) {
    throw new Error(`forecast must be exactly one line, got ${lines.length}`);
  }
  if (FORECAST.includes("\r")) {
    throw new Error("forecast must not contain a carriage return");
  }
  if (FORECAST.length < 1 || FORECAST.length > 140) {
    throw new Error(`forecast must be 1-140 chars, got ${FORECAST.length}`);
  }
  if (FORECAST.trim().length === 0) {
    throw new Error("forecast must not be only whitespace");
  }

  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, FORECAST, "utf8");

  // Read back what we wrote: the file on disk must be exactly the forecast.
  const written = readFileSync(outFile, "utf8");
  if (written !== FORECAST) {
    throw new Error("entry.txt on disk does not match the forecast");
  }
  console.log(`wrote ${FORECAST.length}-char forecast to ${outFile}`);
}

main();
