import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A three-ingredient 2 AM snack recipe (under 600 characters) for entry.txt:
// pantry staples only, gram amounts, timed steps, safety note last.
const entry = [
  "2 AM Feta-Honey Crunch Toast (serves 1)",
  "Ingredients: 60g sourdough (1 thick slice), 40g feta, 15g honey.",
  "1. Toast the bread in a dry hot pan, 90 seconds per side, until the edges crisp.",
  "2. Crumble the feta over it, cover the pan 45 seconds so it slumps but stays chunky.",
  "3. Drizzle the honey in a thin zigzag; rest 1 minute so it soaks in, not off.",
  "Eat over the sink. Mind the pan handle — it is hotter than you are awake.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
