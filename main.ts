// main.ts — entry for make.fun's "Last Slice, One Line" bounty.
// The last slice speaks exactly one line; this program carries it to
// the judge.
//
// It reads entry.txt next to this file, checks the line against the
// bounty gate (one line, 1–140 characters, no control characters, not
// blank), and writes it out to /output/entry.txt for grading.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(scriptDir, "entry.txt"), "utf8");
const line = source.replace(/\r\n?/g, "\n").trim();

const length = Array.from(line).length;
if (length === 0 || length > 140) {
  throw new Error(`line must be 1-140 characters long, found ${length}`);
}
if (line.includes("\n")) {
  throw new Error("line must not span more than one line");
}
if (/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(line)) {
  throw new Error("line must not contain control characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read it back: the judge must see exactly the line we validated, byte
// for byte, so refuse to report success if the write came out different.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("verification failed: /output/entry.txt differs from entry.txt");
}
console.log(`Wrote /output/entry.txt (${length} characters).`);
console.log(line);
