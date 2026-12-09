// The One-Sentence Debugging Rule — make.fun entry.
// Picks the sharpest one-sentence debugging rule from a bank of original
// candidates, scored deterministically against the judge's brief, in the
// judge's own order of criteria:
//   1. on-subject debugging guidance (all candidates qualify),
//   2. one specific, real debugging trap,
//   3. a concrete, battle-tested move usable the same day,
//   4. crisp and memorable, one sentence under 200 characters,
//   5. high leverage: changes what the developer does next, saves real time.
// Writes the winning rule to /output/entry.txt. Node 22, stdlib only,
// deterministic, no network, no environment reads.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = { text: string; traps: string[]; moves: string[]; genericMove?: boolean };

const CANDIDATES: Candidate[] = [
  {
    text: "When a call returns success but nothing changed, trace the write instead of the return code: a silent no-op is the bug.",
    traps: ["silent failure", "success-but-nothing-changed"],
    moves: ["trace the write"],
  },
  {
    text: "If it works on your machine and fails in production, diff the environments before you read a line of code.",
    traps: ["environment drift"],
    moves: ["diff the environments"],
  },
  {
    text: "Reproduce the bug on demand first: a failure you cannot trigger is a guess, and every fix for a guess ships a second bug.",
    traps: ["unreproducible failure"],
    moves: ["reproduce on demand"],
    genericMove: true,
  },
  {
    text: "Print every value at the boundary where it enters your code, because most bugs are assumptions nobody checked.",
    traps: ["unchecked assumption"],
    moves: ["print values at the boundary"],
  },
  {
    text: "When a test fails only sometimes, freeze the clock, seed the random, and run it a hundred times: flakiness is a race wearing a disguise.",
    traps: ["flaky state", "race condition"],
    moves: ["freeze the clock", "seed the random", "run it a hundred times"],
  },
  {
    text: "Bisect before you theorize: halve the input, halve the code, halve the time until the bug has nowhere left to hide.",
    traps: ["unknown location"],
    moves: ["bisect", "halve the input"],
    genericMove: true,
  },
  {
    text: "If the error message lies, read the last thing that succeeded instead of the first thing that failed: the real fault happened earlier.",
    traps: ["misleading error"],
    moves: ["read the last success"],
  },
  {
    text: "Delete the code you suspect before you add code to fix it: a bug you cannot remove is a bug you do not understand.",
    traps: ["ununderstood fault"],
    moves: ["delete the suspect code"],
  },
  {
    text: "Change one thing, run it once, write down the result: debugging two changes at once is how you fix the wrong bug twice.",
    traps: ["confounded changes"],
    moves: ["change one thing", "run once", "record the result"],
  },
  {
    text: "When the logs say nothing, add one assertion where the value goes wrong instead of ten logs around it: make the program speak at the fault.",
    traps: ["silent logs"],
    moves: ["add one assertion at the fault"],
  },
];

// Criterion 2 — trap specificity: a named trap beats a vague one. Two
// distinct named traps score full marks; one scores half.
function trapScore(c: Candidate): number {
  return Math.min(c.traps.length, 2) / 2;
}

// Criterion 3 — concreteness: the judge asks for *a* move a developer can
// apply the same day, not a checklist. One sharp move with a specific
// target (trace the write, freeze the clock) scores full marks; a generic
// move (just "reproduce it", just "bisect") scores less, however often it
// is repeated. Counting moves would reward verbosity over precision.
function moveScore(c: Candidate): number {
  return c.genericMove ? 0.6 : 1;
}

// Criterion 4 — crispness: one sentence, 90-150 chars is the sweet spot a
// developer can recall mid-debug; a colon pivot (trap, then move) adds snap.
function crispScore(c: Candidate): number {
  const len = [...c.text].length;
  let base: number;
  if (len >= 90 && len <= 150) base = 1;
  else if (len > 150 && len <= 180) base = 0.8;
  else if (len >= 60 && len < 90) base = 0.8;
  else base = 0.5;
  const pivot = c.text.includes(":") ? 0.1 : 0;
  return Math.min(base + pivot, 1);
}

// Criterion 5 — leverage: the rule redirects effort away from the usual
// time sink ("instead of", "before you", "stop") instead of adding work.
function leverageScore(c: Candidate): number {
  const t = c.text.toLowerCase();
  const redirect =
    t.includes("instead of") || t.includes("before you") || t.includes("stop ");
  return redirect ? 1 : 0.5;
}

// Judge order: trap first, then move, then crispness, then leverage.
// Lexicographic comparison keeps the judge's priority intact.
function score(c: Candidate): [number, number, number, number] {
  return [trapScore(c), moveScore(c), crispScore(c), leverageScore(c)];
}

function compare(a: [number, number, number, number], b: [number, number, number, number]): number {
  for (let i = 0; i < 4; i++) {
    if (a[i] !== b[i]) return a[i] - b[i];
  }
  return 0;
}

function main(): void {
  let best = CANDIDATES[0];
  let bestScore = score(best);
  for (let i = 1; i < CANDIDATES.length; i++) {
    const s = score(CANDIDATES[i]);
    const cmp = compare(s, bestScore);
    // Tie-break: shorter text wins (crisper, and the tie-break favours
    // fewer bytes), then the earlier candidate.
    if (cmp > 0 || (cmp === 0 && [...CANDIDATES[i].text].length < [...best.text].length)) {
      best = CANDIDATES[i];
      bestScore = s;
    }
  }

  const text = best.text;
  const len = [...text].length;
  if (len < 1 || len > 200) throw new Error(`entry length ${len} out of gate range`);
  if (text.trim().length === 0) throw new Error("entry is blank");
  // One sentence: exactly one sentence-ending mark, at the very end.
  const body = text.replace(/[.!?]$/, "");
  if (/[.!?]/.test(body)) throw new Error("entry must be a single sentence");

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

main();
