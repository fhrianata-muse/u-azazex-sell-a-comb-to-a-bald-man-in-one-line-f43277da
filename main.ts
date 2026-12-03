// run244 — Sell a Comb to a Bald Man in One Line.
// Writes one fixed sales line to /output/entry.txt (program/v1, no network).
// The output is fully deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Our mirrors: see yourself exactly as others see you — now 50% off for vampires, fangs optional, garlic-free glass, coffin-friendly size, reflection not included.";

const MAX_CHARS = 199;

function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  checkLine(LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character in the file.
  writeFileSync(target, LINE, "utf8");
  console.log(
    `wrote ${target}: ${[...LINE].length} chars, ${Buffer.byteLength(LINE, "utf8")} bytes, no trailing newline`,
  );
}

main();
