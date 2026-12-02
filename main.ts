// Late Line, Big Laugh — make.fun entry (program/v1, node22).
// Writes one fixed line excusing a late arrival to /output/entry.txt.
// Deterministic: one string literal, no randomness, clock, network or input.
// Gate: /output/entry.txt must be 1-140 UTF-8 chars; this line is 80.
import { mkdirSync, writeFileSync, readFileSync, renameSync, existsSync } from "node:fs";

const LINE =
  "Sorry I'm late — my neighbour's parrot learned my alarm and kept hitting snooze.";

if (!existsSync("/output")) mkdirSync("/output", { recursive: true });

// Atomic write: temp file + rename, then read back and verify.
writeFileSync("/output/entry.txt.tmp", LINE, "utf8");
renameSync("/output/entry.txt.tmp", "/output/entry.txt");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE || back.length < 1 || back.length > 140) {
  console.error("output verification failed");
  process.exit(1);
}
