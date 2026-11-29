// news-image-20261128 — "The World in One Day", Saturday 28 November 2026.
//
// The entry is a single self-contained page (poster.html) rendered once to
// entry.png at build time. This program's only job at run time is to place
// that PNG where the harness expects it: $MAKEFUN_OUTPUT_DIR/entry.png.
// Node standard library only, no network, fully deterministic — the bytes
// written are exactly the bytes shipped, on every run.

import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1024 * 1024; // 1 MiB competition limit

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, "entry.png");

  if (!existsSync(source)) {
    throw new Error(`entry.png not found next to main.ts (${source})`);
  }

  // Sanity-check the payload before shipping it anywhere: it must really be
  // a PNG and it must fit inside the competition's 1 MiB cap.
  const payload = readFileSync(source);
  if (payload.length > MAX_BYTES) {
    throw new Error(`entry.png is ${payload.length} bytes, over the 1 MiB limit`);
  }
  if (payload.length < PNG_SIGNATURE.length ||
      !payload.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)) {
    throw new Error("entry.png does not start with a PNG signature");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.png");

  copyFileSync(source, target);
  chmodSync(target, 0o644);

  console.log(`wrote ${target} (${payload.length} bytes)`);
}

main();
