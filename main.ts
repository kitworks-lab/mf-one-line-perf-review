import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { review } from "./src/review.ts";

const args = new Set(process.argv.slice(2));
const outputPath = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";
const chars = Array.from(review).length;

if (chars < 1 || chars > 140 || /[\r\n]/.test(review) || review.trim() === "") {
  throw new Error(`invalid entry: ${chars} chars`);
}

if (args.has("--print")) console.log(review);
if (args.has("--check-only")) process.exit(0);

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${review}\n`, "utf8");