// main.ts — writes the last slice's one line to /output/entry.txt.
// Entry for make.fun bounty "Last Slice, One Line".
// The judge reads exactly one line from /output/entry.txt, so the program
// validates the line against the bounty gate before writing it out.
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
const chars = [...text].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry.txt must be 1-140 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
// The bounty judges exactly one line: reject anything that spans lines.
// A single trailing newline in entry.txt is fine — trim() above removes it.
if (text.includes("\n")) {
  throw new Error("entry.txt must be exactly one line");
}
// The gate reads the file as UTF-8 text: reject control characters other
// than the tab the line never needs, so the judge sees clean text.
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(text)) {
  throw new Error("entry.txt must not contain control characters");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote /output/entry.txt (${chars} characters).`);
console.log(`Preview: ${text}`);
