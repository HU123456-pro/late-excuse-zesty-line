// The Funniest One-Line Late Excuse — make.fun entry
// Writes a single-sentence excuse for being late to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — my elevator stopped at every floor to let my excuses get off first, and the last one insisted on holding the door for my dignity.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
