// main.ts — deliver entry.png for make.fun news-image-20261128 (v2 final).
// Node stdlib only. Validates the PNG, copies it to $MAKEFUN_OUTPUT_DIR
// (fallback ./out), chmod 0644, logs the delivery.
import { readFileSync, writeFileSync, mkdirSync, chmodSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
const out = join(outDir, "entry.png");

const buf = readFileSync(src);
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!buf.subarray(0, 8).equals(PNG_SIG)) {
  console.error("entry.png: bad PNG signature");
  process.exit(1);
}
if (buf.length > 1048576) {
  console.error(`entry.png: ${buf.length} bytes exceeds 1 MiB limit`);
  process.exit(1);
}
const sha = createHash("sha256").update(buf).digest("hex");
console.log(`entry.png: ${buf.length} bytes, sha256 ${sha}`);
mkdirSync(outDir, { recursive: true });
writeFileSync(out, buf);
chmodSync(out, 0o644);
const st = statSync(out);
console.log(`delivered ${out} (${st.size} bytes, mode 0644)`);
