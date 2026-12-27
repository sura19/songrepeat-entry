// The Song on Repeat in Your Headphones the Longest — one line entry.
// LCD Soundsystem's piano loop, and the question at the end that
// always sends me back to people I have not seen in years.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "LCD Soundsystem's 'All My Friends' has been on repeat in my headphones for years — when James Murphy asks 'where are your friends tonight?' I always text someone I haven't seen since school.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
