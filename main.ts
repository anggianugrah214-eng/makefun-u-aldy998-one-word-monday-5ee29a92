// One Word Monday — entry program.
//
// Writes a single word to /output/entry.txt: the word that sums up Monday.
// The word is "Again" — the sigh every Monday earns. See README.md for why.
//
// The gate requires UTF-8 text of 1 to 16 characters, not only white space,
// so the program checks its own output against that limit before writing.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Again";

if (WORD.length < 1 || WORD.length > 16 || !WORD.trim()) {
  throw new Error("entry word fails the 1-16 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
