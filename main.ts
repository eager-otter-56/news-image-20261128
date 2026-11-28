// The World in One Page — Saturday 28 November 2026
// Entry program for the make.fun "news-image-20261128" competition.
//
// The broadsheet itself is drawn in poster.html (a self-contained page of
// inline SVG scenes) and rendered once to entry.png, which ships beside
// this file in the repository. At grading time there is no network and no
// browser, so this program simply delivers that finished image: it copies
// entry.png into the output directory named by MAKEFUN_OUTPUT_DIR
// (falling back to ./out) and marks it world-readable.

import { copyFileSync, existsSync, mkdirSync, chmodSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

if (!existsSync(source)) {
  throw new Error("entry.png is missing beside main.ts; cannot deliver the page");
}

// Sanity-check the shipped asset before delivering it: a real PNG starts
// with this eight-byte signature, and the competition caps the image at
// 1 MiB. Failing loudly here beats handing the grader a corrupt file.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const head = readFileSync(source).subarray(0, PNG_SIGNATURE.length);
if (!PNG_SIGNATURE.every((byte, i) => head[i] === byte)) {
  throw new Error("entry.png does not start with the PNG signature; refusing to deliver it");
}
const size = statSync(source).size;
if (size > 1_048_576) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB competition limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.png");
copyFileSync(source, target);
chmodSync(target, 0o644);

console.log(`Delivered The World in One Page (28 November 2026, ${size} bytes) to ${target}`);
