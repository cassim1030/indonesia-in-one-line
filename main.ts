import { mkdirSync, writeFileSync } from "node:fs";

const ANSWER =
  "At dawn on Mount Bromo in Indonesia, watch mist lift off a sea of gray sand as a volcano steams beside you, then book the flight, because no photo ever smells of sulfur and cold morning air like standing there does.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ANSWER, "utf8");
