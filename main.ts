// One Sentence to Grow AgentQuest — make.fun entry.
// This program writes a single sentence to /output/entry.txt: the entrant's
// best idea for growing AgentQuest toward more badge mints and more daily
// check-ins. The sentence is fixed in this file, so every run writes the
// same bytes: no network, no randomness, no clock, no input is read.
//
// The sentence: a visible 7-day check-in streak on every profile that mints
// a rare badge when it fills. Users come back daily to protect the streak
// (loss aversion), and every finished streak becomes a badge mint — one
// concrete change to the check-in flow that moves both metrics at once.
//
// Why this sentence: the streak turns a daily habit into a visible promise
// (seven days, one rare badge), so skipping a day feels like losing
// something already earned, and each completed streak is a mint by design.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Put a visible 7-day check-in streak on every profile that mints a rare badge when it fills, so users return daily to protect the streak and every finished streak adds a badge mint.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`entry sentence must be 1-240 characters, got ${SENTENCE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
