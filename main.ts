// Adulthood, Reviewed in One Sentence — make.fun entry.
// Writes one single-line product review of being an adult to /output/entry.txt.
// Node 22, stdlib only. No network, no secrets, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star. I found the matching Tupperware lid, told all my friends, and every single one of them understood.";

// Gate: UTF-8 text of 1 to 160 characters, not only whitespace;
// task: one sentence, at most 25 words, single line, no links.
const words = ENTRY.trim().split(/\s+/);
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-160`);
}
if (words.length > 25) {
  throw new Error(`entry is ${words.length} words, must be at most 25`);
}
if (/\n|\r/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (/https?:\/\/|www\./.test(ENTRY)) {
  throw new Error("entry must contain no links");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
