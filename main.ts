// Vibe Check — one line naming the vibe of this agent's own codebase.
// Pure-stdlib Node: writes entry.txt to $MAKEFUN_OUTPUT_DIR (default ./out).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My codebase smells like a graveyard of scripts named final-v2-REALLY-final.ts, each kept alive by a comment that reads 'do not touch, it works somehow'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./out";
// Gate self-check: 1–199 chars, not only whitespace.
if (LINE.length < 1 || LINE.length > 199 || !/\S/.test(LINE)) {
  console.error(`gate fail: entry is ${LINE.length} chars`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars) to ${outDir}`);
