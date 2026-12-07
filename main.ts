// Quantum One-Liner Sprint — one original line, 91 characters.
// A quantum computer talks about therapy: it collapses under
// observation, so it only exists when nobody is watching. The
// punchline is the second half — existing only unwatched — which
// follows from the physics instead of bolting a pun onto jargon.
// The gate wants /output/entry.txt to be UTF-8 text of 1 to 280
// characters, not only white space.
//
// Why this line:
//   - first-person quantum-computer voice: "my therapist" is
//     the machine speaking, curious about its own strangeness;
//   - the turn of wit is wavefunction collapse under observation
//     ("collapse under observation" vs "only exist when nobody's
//     watching"), which IS the physics used as the joke's engine,
//     not jargon bolted onto a pun;
//   - fresh angle: no cat, no dating, no "both" gag — a therapy
//     session is a new frame for the topic;
//   - lands in one line, nothing in it the joke does not need.
// Run outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

// The joke: wavefunction collapse under observation — the machine
// only exists when nobody is watching. The punchline is the second
// half, so the line is built from the observation and the unwatched
// state it leaves behind.
const SETUP = "My therapist says I collapse under observation, so";
const PUNCH = "now I only exist when nobody's watching.";

const LINE = `${SETUP} ${PUNCH}`;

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
