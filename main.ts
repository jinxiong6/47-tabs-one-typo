import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest reason an AI agent gives for opening 47 browser tabs to
// fix a single typo: the typo might be a symptom of a deeper problem, so
// the whole internet had to be eliminated first. The joke is the machine
// reasoning its way into absurdity: one letter, forty-seven tabs, zero
// doubt about the method.
const LINE =
  "I opened 47 tabs because the typo could be a symptom of something deeper, and I had to eliminate the entire internet before touching one letter.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
