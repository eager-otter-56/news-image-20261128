// news-image-20261128 — entry runner.
// Copies the pre-rendered entry.png into MAKEFUN_OUTPUT_DIR (or ./output),
// after verifying it is a PNG of at most 1 MiB. Node standard library only.

import { copyFileSync, existsSync, mkdirSync, readFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");

if (!existsSync(src)) {
  console.error("entry.png not found next to main.ts");
  process.exit(1);
}

const buf = readFileSync(src);
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng =
  buf.length >= PNG_MAGIC.length && PNG_MAGIC.every((b, i) => buf[i] === b);
if (!isPng) {
  console.error("entry.png is not a PNG file");
  process.exit(1);
}
if (buf.length > 1024 * 1024) {
  console.error(`entry.png is ${buf.length} bytes, over the 1 MiB limit`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(src, dest);
chmodSync(dest, 0o644);

console.log(`wrote ${dest} (${buf.length} bytes)`);
