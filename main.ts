// The Microwave's Best Excuse - writes the entry line to /output/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "The food is cold because I mistook 'reheat' for 'rotate gently until someone opens the door'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Pre-write self-check: 1-280 chars, non-blank, single line, printable ASCII only.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`ENTRY length ${ENTRY.length} out of range 1-280`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY is blank");
}
if (/[\n\r]/.test(ENTRY)) {
  throw new Error("ENTRY must be a single line");
}
if (!/^[\x20-\x7E]*$/.test(ENTRY)) {
  throw new Error("ENTRY must be printable ASCII only");
}
// No leading or trailing whitespace: the gate counts every character.
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not have leading or trailing whitespace");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Post-write read-back verification: exact match, same byte count, no trailing newline.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("entry.txt content does not match ENTRY");
}
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error("entry.txt byte length does not match ENTRY");
}
if (back.endsWith("\n") || back.endsWith("\r")) {
  throw new Error("entry.txt has a trailing newline");
}
// The written file must still be exactly one line.
if (back.split("\n").length !== 1) {
  throw new Error("entry.txt must be a single line");
}
