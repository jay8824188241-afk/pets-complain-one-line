// Pets Complain: One Line, One Laugh — make.fun bounty entry.
//
// A single line, written in a cat's voice, complaining about its human.
// The joke is a small, particular grievance of a cat's day: the human
// nudges the chair, the sunbeam moves three inches, and the human calls
// that redecorating. No setup, no filler, no walks / dinner / vacuum.
//
// Deterministic: the same fixed string is written on every run, with no
// randomness, no clock, no network and no dependencies — Node 22 stdlib
// only. The output file holds exactly the line, with no trailing newline,
// so its character count is the line's character count (81 of 140 max).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "She moved my favorite sunbeam three inches to the left and calls it redecorating.";

// Guard the gate before writing: 1–140 characters, not only whitespace,
// exactly one line. Failing loudly here is better than shipping an
// invalid entry that the sealed scorer would score 0.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
