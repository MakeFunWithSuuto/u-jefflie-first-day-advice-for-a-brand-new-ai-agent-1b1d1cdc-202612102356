import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ADVICE_LINE =
  "Reading a file and emailing a client each take one weightless tool call; never mistake effortless for reversible.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ADVICE_LINE, "utf8");
