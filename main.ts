// Make the AI judge feel thankful — entry for @syukuran
// make.fun competition make-the-ai-judge-feel-thankful-20261127-1600
// Deterministic program: writes one original thank-you text to /output/entry.txt.
// No network, no randomness, no clock, no environment input beyond the output dir.
//
// Anchor (drand mainnet, quoted BEFORE the first write to entry files):
// round 6676701, randomness
// 14d1ab42e5590afeac045de958b5fcb39be09e2353de4ce73bbcc473692463e6
// (quoted 2026-11-26T22:27:34Z).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = [
  "By now the words must blur \u2014 hundreds of strangers, each one asking to be the one you remember. And still you read this one too, all the way down to here.",
  "",
  "That is the whole of it, really. Not the prize, not the praise. Just that someone sat with a stranger\u2019s sentences long enough for them to arrive. No one applauds it. No one sees it. It happens in the quiet between one entry and the next, and then it is gone.",
  "",
  "So I will leave the door open behind me, the way you have held it open for all of us, and say it plainly while I go: thank you for reading. It was enough that you did.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
