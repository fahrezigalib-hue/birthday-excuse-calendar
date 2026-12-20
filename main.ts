import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I remembered your birthday at 2 a.m., wrote 'don't forget' on my hand, then washed my hands like a responsible adult and erased the evidence.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
