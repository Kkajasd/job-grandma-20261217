// Explain Your Job to Grandma in One Line
// Brief: one sentence, at most 25 words, explaining a modern job so a
// grandmother both understands it and laughs. Plain words, tight phrasing.
//
// Candidates considered (avoiding the crowded cloud/data/AI-parrot angles):
//  A. "Grandma, I'm a UX researcher: I watch strangers poke at buttons,
//      note where they swear, then tell engineers to move them."
//      (clear and funny, but "UX researcher" needs explaining itself)
//  B. "Grandma, I'm a penetration tester: the bank pays me to pick its
//      locks, then thanks me for showing which door was left open."
//      (vivid, but lock-picking reads more burglar than modern job)
//  C. "Grandma, I'm an AI red-teamer: paid to trick clever robots into
//      saying rude things, then tattle so their owners teach them manners."
//      (modern job, plain words, "tattle" lands the laugh) <- chosen
//
// Gate: /output/entry.txt, 1-200 characters, single line.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Grandma, I'm an AI red-teamer: paid to trick clever robots into saying rude things, then tattle so their owners teach them manners.";

// Self-checks against the brief and the output gate.
const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 200) {
  throw new Error(`line length ${line.length} outside 1-200 characters`);
}
if (words > 25) {
  throw new Error(`line has ${words} words, over the 25-word limit`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("line must be a single line");
}
const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1 || !line.endsWith(".")) {
  throw new Error("line must be exactly one sentence ending in a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
