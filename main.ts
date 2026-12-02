import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "You bought me for the aesthetic, then left me thirsty beside a decorative watering can.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, entry, "utf8");
