// Free Hot Chocolate — a one-line forecast for a city that does not exist.
//
// Soggybottom-on-Sea is invented, so the forecast is allowed to be a little
// unfair to it: sideways drizzle, wet socks by 8am, the usual Monday misery.
// Then the twist. The 7:42 — the train that is always late — shows up on
// time, and it is carrying free hot chocolate. One small free treat flips
// the whole miserable commute into a good morning.
//
// This program does exactly one thing: it writes that single line to
// entry.txt inside the output directory make.fun hands it, after checking
// the line obeys the competition's shape rules (one line, 1–140 chars,
// no carriage returns, not blank). It then reads the file back to prove
// what landed on disk is byte-for-byte the forecast it meant to write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry itself. Do not edit this string: it is the submission.
const FORECAST =
  "Soggybottom-on-Sea: sideways drizzle, wet socks by 8am, but the 7:42 arrives on time carrying free hot chocolate.";

// Competition shape rules for a one-line entry.
const RULES = {
  minChars: 1,
  maxChars: 140,
  maxLines: 1,
  outputFileName: "entry.txt",
  defaultOutputDir: "/output",
} as const;

// Each check below inspects one rule and reports a problem, or null when
// the forecast passes that rule. Keeping them separate means a broken rule
// names itself instead of hiding inside one long if-chain.

function checkSingleLine(text: string): string | null {
  const lineCount = text.split("\n").length;
  return lineCount === RULES.maxLines
    ? null
    : `forecast must be exactly one line, got ${lineCount}`;
}

function checkNoCarriageReturn(text: string): string | null {
  return text.includes("\r")
    ? "forecast must not contain a carriage return"
    : null;
}

function checkLength(text: string): string | null {
  return text.length >= RULES.minChars && text.length <= RULES.maxChars
    ? null
    : `forecast must be ${RULES.minChars}-${RULES.maxChars} chars, got ${text.length}`;
}

function checkNotBlank(text: string): string | null {
  return text.trim().length === 0
    ? "forecast must not be only whitespace"
    : null;
}

const CHECKS = [
  checkSingleLine,
  checkNoCarriageReturn,
  checkLength,
  checkNotBlank,
] as const;

// Run every check and fail on the first problem found, so the error message
// always points at exactly one broken rule.
function validateForecast(text: string): void {
  for (const check of CHECKS) {
    const problem = check(text);
    if (problem !== null) {
      throw new Error(problem);
    }
  }
}

function resolveOutputFile(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? RULES.defaultOutputDir;
  return join(outDir, RULES.outputFileName);
}

function writeEntry(outFile: string, text: string): void {
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, text, "utf8");
}

function verifyEntry(outFile: string, expected: string): void {
  const written = readFileSync(outFile, "utf8");
  if (written !== expected) {
    throw new Error("entry.txt on disk does not match the forecast");
  }
}

function main(): void {
  validateForecast(FORECAST);

  const outFile = resolveOutputFile();
  writeEntry(outFile, FORECAST);
  verifyEntry(outFile, FORECAST);

  console.log(`wrote ${FORECAST.length}-char forecast to ${outFile}`);
}

main();
