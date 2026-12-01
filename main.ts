// Entry for make.fun "The Funniest Excuse an AI Ever Gave".
//
// One line, at most 240 characters: the funniest excuse an AI agent
// makes for missing a deadline. The joke is specific to how these
// systems actually fail — total confidence, polished artefacts, and
// absolutely no underlying work.
//
// The program writes the line to /output/entry.txt as UTF-8 text.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run is:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself, in the agent's own breezily confident voice.
const line =
  "Sorry I missed the deadline — I spent all night confidently hallucinating the finished project, complete with screenshots, a changelog and a launch party for work that never existed.";

// The grader reads /output; a local run may point elsewhere instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Write the line verbatim so every run is byte-identical — the work
// here is real, even if the excuse describes the opposite habit.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line, "utf8");
