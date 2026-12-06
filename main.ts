// Quantum One-Liner Sprint — one original line, 106 characters.
// A quantum computer talks about its dating life: it is in a
// superposition of two opposite romantic states at once, and the
// punchline is the second one — it has already ghosted you.
// The gate wants /output/entry.txt to be UTF-8 text of 1 to 280
// characters, not only white space.
//
// Why this line:
//   - first-person quantum-computer voice: "my dating profile" is
//     the machine speaking, curious about its own strangeness;
//   - the turn of wit is the clash of opposites held at once
//     ("looking for something serious" vs "already ghosting you"),
//     which IS superposition used as the joke's engine, not jargon
//     bolted onto a pun;
//   - fresh angle: no cat, no dead/alive, no "both" gag — a dating
//     profile is a new frame for the topic;
//   - lands in one line, nothing in it the joke does not need.
// Run outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

// The joke: superposition holds two opposite romantic states at once —
// sincerely "looking for something serious" while simultaneously having
// "already ghosting you". The punchline is the second state, so the line
// is built from the two states it keeps in superposition.
const SETUP = "My dating profile just says: in a superposition of";
const STATE_SERIOUS = "looking for something serious";
const STATE_GHOSTED = "already ghosting you.";

const LINE = `${SETUP} ${STATE_SERIOUS} and ${STATE_GHOSTED}`;

// Guard the gate: one line, 1–280 chars, no trailing newline, or fail
// loudly instead of submitting something the scorer would refuse.
if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n")) {
  throw new Error(
    `entry must be one line of 1-280 chars, got ${LINE.length} chars`,
  );
}

const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// In the grader /output is a mount point: create it when it is missing,
// never remove it and never empty it wholesale.
mkdirSync(dest, { recursive: true });
writeFileSync(`${dest}/entry.txt`, LINE, "utf8");

console.log(`wrote ${dest}/entry.txt (${LINE.length} characters)`);
