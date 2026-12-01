// One-Line Tech Roast — writes a single roast line to entry.txt.
// The judge rewards a specific, surprising jab at tech/AI with a clean beat.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I asked the AI to write my resignation letter; it quit first.";

// Gate safety: the scorer only accepts UTF-8 text of 1-160 chars, one line.
const text = line.trim();
if (text.length < 1 || text.length > 160 || text.includes("\n")) {
  throw new Error(`entry line fails the gate: ${text.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
