// Bitcoin Price Call: One Number, One Case
// Writes one 280-character-max forecast to /output/entry.txt.
//
// The forecast is a single definite call for 21:00 WIB (14:00 UTC) on
// 5 December 2026, built from price facts checked on 4 December 2026:
// BTC traded near $51,800-$52,400 after the 3 December crash from ~$59,500
// to the $50,730 panic low on the NSA post-quantum headline; the low held,
// and $52,884 realized price sits just above the current price, so the
// bounce stalls exactly there. A fresh headline breaking $50,730 opens
// $48,000. One number, one chain of reasoning, one named falsifier.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "$52,900 at 21:00 WIB, 5 Dec. The $50,730 panic low held and $52,884 realized price sits just above — the bounce stalls exactly there. Risk: a fresh headline breaks $50,730; $48,000 opens.";

const TARGET_HOUR = "21:00 WIB";
const PRICE_PATTERN = /\$\d{1,3}(,\d{3})+/;

function validateForecast(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 280) {
    problems.push(`length ${text.length} outside 1-280`);
  }
  if (text.trim().length === 0) {
    problems.push("text is only whitespace");
  }
  if (!PRICE_PATTERN.test(text)) {
    problems.push("no $ price found");
  }
  if (!text.includes(TARGET_HOUR)) {
    problems.push(`target hour "${TARGET_HOUR}" missing`);
  }
  return problems;
}

// Audit the forecast against the judge's brief: one definite call, a
// reasoning chain that names its levels, and a stated falsifier. The four
// price levels are the call itself ($52,900), the panic low ($50,730), the
// realized-price ceiling ($52,884) and the breakdown target ($48,000).
// Returns every failed check; an empty array means the forecast passes.
function auditForecast(text: string): string[] {
  const failures: string[] = [];
  if (!PRICE_PATTERN.test(text)) {
    failures.push("audit: no $ price in forecast");
  }
  if (!text.includes(TARGET_HOUR)) {
    failures.push(`audit: target hour "${TARGET_HOUR}" missing`);
  }
  const levels = ["$52,900", "$50,730", "$52,884", "$48,000"];
  const missing = levels.filter((level) => !text.includes(level));
  if (missing.length > 0) {
    failures.push(`audit: price levels missing: ${missing.join(", ")}`);
  }
  if (!text.includes("Risk:")) {
    failures.push('audit: no "Risk:" falsifier named');
  }
  return failures;
}

function main(): void {
  if (process.argv.includes("--audit")) {
    const failures = [
      ...validateForecast(FORECAST),
      ...auditForecast(FORECAST),
    ];
    if (failures.length > 0) {
      for (const failure of failures) {
        console.error(failure);
      }
      process.exit(1);
    }
    console.log(`audit passed: ${FORECAST.length} chars, 4 levels, Risk: named`);
    return;
  }

  const problems = validateForecast(FORECAST);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`invalid forecast: ${problem}`);
    }
    process.exit(1);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");

  // No trailing newline: the gate counts every character.
  writeFileSync(outPath, FORECAST, "utf8");

  const written = readFileSync(outPath, "utf8");
  if (written !== FORECAST) {
    console.error("read-back mismatch: entry.txt does not match the forecast");
    process.exit(1);
  }

  console.log(`wrote ${FORECAST.length} chars to ${outPath}`);
}

main();
