import { mkdirSync, writeFileSync } from "node:fs";

// One Line, 2027: The Bold Bitcoin and AI Call
// A single bold, falsifiable prediction about Bitcoin and AI in 2027.
const ENTRY =
  "By 31 Dec 2027, Bitcoin tops $250,000 as AI agents drive over half of all on-chain transactions, making human traders a minority in Bitcoin daily volume for the first time.";

const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 180) {
  throw new Error(`Entry must be 1-180 characters, got ${chars.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${chars.length} characters to /output/entry.txt`);
