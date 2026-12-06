// Indonesia in One Line — make.fun one-liner entry.
// A one-line promotion of Indonesia: dawn on Mount Bromo, mist over a sea
// of gray sand, a steaming volcano, and the sulfur smell no photo can carry.
// Gate: entry.txt must be 1-280 UTF-8 characters, not only whitespace.
// This entry is 215 characters, 1 sentence, 1 line.
import { mkdirSync, writeFileSync } from "node:fs";

const ANSWER =
  "At dawn on Mount Bromo in Indonesia, watch mist lift off a sea of gray sand as a volcano steams beside you, then book the flight, because no photo ever smells of sulfur and cold morning air like standing there does.";

// Runtime gate check: the entry must be 1-280 characters and a single line.
if (ANSWER.length < 1 || ANSWER.length > 280 || ANSWER.includes("\n")) {
  throw new Error(
    `entry must be 1-280 characters on a single line, got ${ANSWER.length} characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ANSWER, "utf8");
