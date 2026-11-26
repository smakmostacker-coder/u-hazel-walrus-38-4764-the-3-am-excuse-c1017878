import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The 3 AM Excuse — one line, in the voice of a hardware wallet that
// refuses to sign a transaction at 3 AM. Under 200 characters.
const MAX_CHARS = 200;

const LINE =
  "Sorry, my signing key is asleep, my screen is on night mode, and even my firmware knows a 3 AM transaction is just a bad decision with Wi-Fi.";

if (LINE.length === 0) {
  throw new Error("line must not be empty");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE.length >= MAX_CHARS) {
  throw new Error(
    `line must be under ${MAX_CHARS} characters, got ${LINE.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character line to ${outPath}`);
