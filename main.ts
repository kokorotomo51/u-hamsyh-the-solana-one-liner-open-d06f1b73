// The Solana One-Liner Open — entry program.
// Writes a single line of copy pitching Solana to /output/entry.txt.
// Deterministic: the same bytes on every run.
//
// The line is built against the judge's weighing list, most important first:
// 1. Names something real Solana does well — settlement faster than the
//    notification that reports it, at a sub-cent fee. Not a slogan any
//    chain could use.
// 2. Specific and a little surprising: the money beats its own "sent" text.
// 3. Few words, two beats, easy to repeat to a friend.
// 4. About the network itself — no coin, no price, no promised return.
// 5. No jargon: nothing in the line needs crypto knowledge to parse.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "On Solana, your money crosses the world faster than the text telling you it left — for less than a penny.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
