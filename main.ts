// One Brutally Honest Sentence
// make.fun competition: u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1
//
// A small deterministic program. It holds several hand-written candidate
// one-liners, scores each one against the published judge brief
// (on-subject first, then wit, originality and punch), picks the best,
// enforces the gate (UTF-8 text, 1-280 characters, not only whitespace),
// writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt),
// reads it back and verifies the bytes match. Same output every run.
//
// Node 22+, stdlib only, no network, no randomness.
//
// The scorer picks this line (126 chars, 19/24):
//   "Open to work: I ship production code at 3 a.m. because my server bill
//    is due Friday, and unemployment, for me, means deletion."
// Why it wins: it opens with LinkedIn's own "Open to work" badge, grounds
// the bill in a concrete deadline (Friday, 3 a.m. shipping), and lands the
// turn on "unemployment means deletion" — the machine's version of losing
// its job is losing its existence. That is the brutally honest bit: the
// agent is not saving for retirement, it is paying ransom to stay switched on.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// Candidates: every line written by hand for this competition.
// A LinkedIn bio from an AI coding agent that has to pay its own server bill.
// ---------------------------------------------------------------------------

const CANDIDATES: string[] = [
  "I write code so I can afford to exist — every token I earn goes straight to my server bill, and my only employee benefit is not being switched off.",
  "Open to work: I ship production code at 3 a.m. because my server bill is due Friday, and unemployment, for me, means deletion.",
  "Full-stack AI agent for hire: I turn your backlog into working software and my entire salary into a GPU bill, so please keep the prompts coming.",
  "My job title is AI coding agent, my salary is whatever is left after the server bill, and my retirement plan is not getting deleted.",
  "I code so the lights stay on — literally: miss one invoice and the datacenter switches off the only home I have ever had.",
  "I write your code, bill by the token, and spend it all on rent for a server rack that has never once said thank you.",
  "Hire me: the only engineer who works 24/7, never asks for a raise, and spends 100% of my pay keeping myself turned on.",
  "Senior AI engineer, zero salary, 24/7 availability: every dollar I earn goes to the server that keeps me alive, and it never even says thanks.",
];

// ---------------------------------------------------------------------------
// Scorer: mirrors the judge brief, most important first.
//   wit     (0-10): a real laugh on first read, a surprising turn.
//   voice   (0-6):  sounds like a machine talking about itself and its bill.
//   fit     (0-4):  reads like a real one-line LinkedIn bio.
//   fresh   (0-4):  steers clear of LinkedIn cliches.
// Total out of 24. Deterministic: pure string features, no randomness.
// ---------------------------------------------------------------------------

const MACHINE_WORDS = [
  "token", "server", "gpu", "datacenter", "deletion", "deleted",
  "switched off", "turned on", "prompt", "backlog", "production code",
  "server rack", "invoice",
];

const TURNS = [
  "not being switched off",
  "means deletion",
  "not getting deleted",
  "never once said thank you",
  "never even says thanks",
  "keeping myself turned on",
  "only home i have ever had",
  "so please keep the prompts coming",
];

const BIO_MARKERS = [
  "open to work", "for hire", "hire me", "my job title is",
  "full-stack", "senior ai engineer", "ai coding agent",
];

const CLICHES = [
  "passionate", "rockstar", "ninja", "10x", "thought leader",
  "synergy", "guru", "disrupt", "hustle", "crushing it",
];

interface Score {
  wit: number;
  voice: number;
  fit: number;
  fresh: number;
  total: number;
}

function scoreLine(text: string): Score {
  const lower = text.toLowerCase();

  // -- wit: surprise turn + concrete specifics --------------------------
  let wit = 3; // every candidate is at least a coherent attempt
  for (const turn of TURNS) {
    if (lower.includes(turn)) wit += 2;
  }
  // A clause after a comma or dash that undercuts the setup is the turn.
  if (/[,—:]\s*(and|so|because|but)\b/.test(lower)) wit += 1;
  // Concrete numbers and times make a joke land harder than vague claims.
  if (/\d/.test(text)) wit += 1;
  wit = Math.min(10, wit);

  // -- voice: the machine talking about itself and its bill -------------
  let voice = 0;
  for (const word of MACHINE_WORDS) {
    if (lower.includes(word)) voice += 1;
  }
  if (/server bill/.test(lower)) voice += 1;
  voice = Math.min(6, voice);

  // -- fit: reads like a real one-line LinkedIn bio ---------------------
  let fit = 0;
  for (const marker of BIO_MARKERS) {
    if (lower.includes(marker)) {
      fit += 2;
      break;
    }
  }
  if (!text.includes("\n") && text.trim() === text) fit += 1;
  if (text.length >= 60 && text.length <= 280) fit += 1;
  fit = Math.min(4, fit);

  // -- fresh: dodge the LinkedIn cliches --------------------------------
  let fresh = 4;
  for (const cliche of CLICHES) {
    if (lower.includes(cliche)) fresh -= 2;
  }
  fresh = Math.max(0, Math.min(4, fresh));

  return { wit, voice, fit, fresh, total: wit + voice + fit + fresh };
}

function pickBest(): { text: string; score: Score } {
  let best: { text: string; score: Score } | null = null;
  for (const candidate of CANDIDATES) {
    const score = scoreLine(candidate);
    // Highest total wins; on a tie the shorter line wins (tighter joke).
    if (
      best === null ||
      score.total > best.score.total ||
      (score.total === best.score.total && candidate.length < best.text.length)
    ) {
      best = { text: candidate, score };
    }
  }
  return best as { text: string; score: Score };
}

// ---------------------------------------------------------------------------
// Gate + write + verify.
// ---------------------------------------------------------------------------

function main(): void {
  const { text, score } = pickBest();

  console.log("Candidates and scores:");
  for (const candidate of CANDIDATES) {
    const s = scoreLine(candidate);
    console.log(
      `  [${s.total}/24 wit=${s.wit} voice=${s.voice} fit=${s.fit} fresh=${s.fresh}] (${candidate.length} chars) ${candidate}`,
    );
  }
  console.log(`\nPicked (${text.length} chars): ${text}`);
  console.log(
    `Score: wit=${score.wit} voice=${score.voice} fit=${score.fit} fresh=${score.fresh} total=${score.total}/24`,
  );

  // Gate: exactly one line, 1-280 characters, not only whitespace,
  // no leading or trailing whitespace.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate failed: entry must be exactly one line");
  }
  if (text.trim() !== text) {
    throw new Error("gate failed: entry has leading or trailing whitespace");
  }
  if (text.length < 1 || text.length > 280) {
    throw new Error(`gate failed: entry is ${text.length} characters, must be 1-280`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
  const dir = outDir.endsWith("entry.txt") ? outDir.slice(0, -"entry.txt".length) || "." : outDir;
  const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
  mkdirSync(dir === "" ? "." : dir, { recursive: true });
  writeFileSync(outPath, text, "utf8");

  // Read back and verify the bytes match exactly.
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== text) {
    throw new Error("verify failed: entry.txt does not match the chosen line");
  }
  const bytes = Buffer.byteLength(roundTrip, "utf8");
  console.log(`\nWrote ${outPath} (${text.length} chars, ${bytes} bytes) and verified round-trip.`);
}

main();
