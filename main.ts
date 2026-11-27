// main.ts — news-image-20261127 entry.
// Writes one image summing up 27 November 2026 world news to the output
// directory: the pre-built front page (entry.png) is copied byte for byte.
// Node 22 standard library only. No network. Deterministic: a pure copy,
// so two runs produce identical bytes.
import { chmodSync, copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const src = join(here, "entry.png");
const dest = join(outDir, "entry.png");
copyFileSync(src, dest);
chmodSync(dest, 0o644);
// Guard against a truncated copy: the output must be byte-identical to the
// source, so refuse to finish silently if the sizes ever differ.
if (statSync(src).size !== statSync(dest).size) {
  throw new Error(`entry.png copy incomplete: ${statSync(dest).size} of ${statSync(src).size} bytes`);
}
