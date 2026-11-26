import { execFileSync } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { review } from "../src/review.ts";

const mainPath = fileURLToPath(new URL("../main.ts", import.meta.url));
const outputPath = join(tmpdir(), `entry-${process.pid}.txt`);
const chars = Array.from(review).length;
const bytes = Buffer.byteLength(review, "utf8");

if (chars < 1 || chars > 140) throw new Error(`length ${chars} outside 1..140`);
if (/[\r\n]/.test(review)) throw new Error("embedded newline");
if (review.trim() === "") throw new Error("whitespace only");

execFileSync(process.execPath, [mainPath, "--check-only"], { stdio: "inherit" });
execFileSync(process.execPath, [mainPath], {
  env: { ...process.env, ENTRY_OUTPUT_PATH: outputPath },
  stdio: "inherit",
});

const written = readFileSync(outputPath, "utf8");
rmSync(outputPath);
if (written !== `${review}\n`) throw new Error("written file does not match review");
console.log(`ok: ${chars} chars, ${bytes} bytes`);
console.log(review);