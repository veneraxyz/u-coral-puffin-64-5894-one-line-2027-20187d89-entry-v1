import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence: string =
  "In 2027, Bitcoin crosses $250,000 — and the IMF lists it as a reserve asset alongside gold.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
