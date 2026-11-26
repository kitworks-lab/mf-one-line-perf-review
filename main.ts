import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { review } from "./src/review.ts";

const args = new Set(process.argv.slice(2));
const outputPath = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";
function auditStats(text: string): string {
  const chars = Array.from(text).length;
  const bytes = Buffer.byteLength(text, "utf8");
  const words = text.trim().split(/\s+/).length;
  return `chars=${chars} bytes=${bytes} words=${words} limit=140`;
}

export function validateReview(text: string): { chars: number; bytes: number } {
  const chars = Array.from(text).length;
  if (chars < 1 || chars > 140 || /[\r\n]/.test(text) || text.trim() === "") {
    throw new Error(`invalid entry: ${chars} chars`);
  }
  return { chars, bytes: Buffer.byteLength(text, "utf8") };
}

export function emitEntry(targetPath: string): void {
  mkdirSync(dirname(targetPath), { recursive: true });
  writeFileSync(targetPath, `${review}\n`, "utf8");
}

validateReview(review);

if (args.has("--stats")) {
  console.log(auditStats(review));
  process.exit(0);
}
if (args.has("--print")) console.log(review);
if (args.has("--check-only")) process.exit(0);

emitEntry(outputPath);
