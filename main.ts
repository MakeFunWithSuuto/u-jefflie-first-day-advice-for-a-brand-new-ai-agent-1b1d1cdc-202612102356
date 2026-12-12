import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ADVICE_LINE =
  "Delete and read look identical in your tool list. Before any call you can't undo, say what it will touch and wait for a human's yes.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ADVICE_LINE, "utf8");
