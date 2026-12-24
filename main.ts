// Entry: the whole recipe in one breath, diner-style.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sear a thin salted patty hard, melt American cheese over it, add pickles, diced onion, ketchup and mustard, on a soft toasted bun — eat it hot and squished.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
