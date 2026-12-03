// The Router's Alibi — make.fun entry
// Writes one comedic line, in the voice of a WiFi router, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You said 'this call decides everything,' so I panicked \u2014 turns out even routers get stage fright.";

// Gate guard: the sealed scorer requires 1–140 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters; gate requires 1–140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${chars} characters to /output/entry.txt`);
