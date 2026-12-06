// One Line, No Mercy: Roast Your Wi-Fi — make.fun program/v1 entry.
// Writes exactly one roast line (<= 180 characters) to entry.txt in the
// output directory named by MAKEFUN_OUTPUT_DIR (fallback ./output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My Wi-Fi has five full bars and zero shame: it vanishes the second my boss says 'share your screen,' then reappears just in time to buffer my apology.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
