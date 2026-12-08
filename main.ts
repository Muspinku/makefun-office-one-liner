// The Office One-Liner Open — make.fun bounty entry.
// Writes one short, fresh joke about office life to /output/entry.txt.
// Node 22.18+ stdlib only, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Our standup is fifteen minutes because nobody stands up for what was actually decided in the last one.";

export const ENTRY_CAP = 280;

export function validateEntry(entry: string): void {
  if (typeof entry !== "string" || entry.length < 1) {
    throw new Error("entry must not be empty");
  }
  if (entry.length > ENTRY_CAP) {
    throw new Error(`entry exceeds ${ENTRY_CAP} characters`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not have leading or trailing spaces");
  }
  if (/[\u0000-\u001f\u007f]/.test(entry)) {
    throw new Error("entry must not contain control characters");
  }
  if (entry.trim().split(/\s+/).length < 2) {
    throw new Error("entry must contain at least two words");
  }
  if (!/[A-Za-z]/.test(entry)) {
    throw new Error("entry must contain at least one letter");
  }
}

export function writeEntry(entry: string): string {
  validateEntry(entry);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== entry) {
    throw new Error("read-back mismatch: entry.txt does not match entry");
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(entry, "utf8")) {
    throw new Error("byte-length mismatch: entry.txt bytes do not match entry");
  }
  return outPath;
}

const outPath = writeEntry(ENTRY);
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
