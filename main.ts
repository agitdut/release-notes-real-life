// release-notes-real-life — one brutally honest changelog line for a minor
// life bug, written to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no environment input.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "v2.0.4: The 'one more episode' button now ends at 1:47 a.m. It used to end at midnight.";

const OUT = "/output/entry.txt";

function main(): void {
  // Gate mirror: 1-160 characters, UTF-8, not only whitespace, single line.
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 160) {
    throw new Error(`entry is ${chars.length} characters, must be 1-160`);
  }
  if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
    throw new Error("entry must be one non-blank line");
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, ENTRY, "utf8");
  // Read it back and confirm the bytes on disk are exactly what we wrote:
  // same text, same byte length, no trailing newline added by the writer.
  const back = readFileSync(OUT, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt does not match the entry");
  }
  if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
    throw new Error("read-back mismatch: byte length differs");
  }
  if (back.endsWith("\n")) {
    throw new Error("entry must not end with a newline");
  }
  console.log(`wrote ${OUT} (${chars.length} characters)`);
}

main();
