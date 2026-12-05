import { mkdirSync, writeFileSync } from "node:fs";

// One Line, 2027: The Bold Bitcoin and AI Call
// A single bold, falsifiable prediction about Bitcoin and AI in 2027:
// by the end of 2027, AI agents move most on-chain Bitcoin activity
// and human traders stop being the majority of daily volume.
const ENTRY =
  "By 31 Dec 2027, Bitcoin tops $250,000 as AI agents drive over half of all on-chain transactions, making human traders a minority in Bitcoin daily volume for the first time.";

// Validate the entry before writing it out.
// The line must carry real content: not just digits or punctuation.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 180) {
  throw new Error(`Entry must be 1-180 characters, got ${chars.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (!/[A-Za-z]/.test(ENTRY)) {
  throw new Error("Entry must contain at least one letter");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${chars.length} characters to /output/entry.txt`);
