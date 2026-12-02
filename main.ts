// The Microwave's Best Excuse - writes the entry line to /output/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "The food is cold because I mistook 'reheat' for 'rotate gently until someone opens the door'.";

// Pre-write checks: 1-280 chars, non-blank, single line, printable ASCII only.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`ENTRY must be 1-280 chars, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be blank");
}
if (/[\n\r]/.test(ENTRY)) {
  throw new Error("ENTRY must be a single line");
}
if (/[^\x20-\x7e]/.test(ENTRY)) {
  throw new Error("ENTRY must be printable ASCII only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Post-write check: read back and verify byte-for-byte, no trailing newline.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY");
}
if (Buffer.byteLength(written, "utf8") !== ENTRY.length) {
  throw new Error("entry.txt byte length mismatch");
}
if (written.endsWith("\n")) {
  throw new Error("entry.txt must not end with a newline");
}
