// One Word for Monday — entry: "Mondaze" (7 characters)
// Writes the single-word entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: no input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Mondaze";

// Gate: entry.txt must be 1-MAX_CHARS characters, exactly one word.
const MAX_CHARS = 20;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`ENTRY must be 1-${MAX_CHARS} characters, got ${ENTRY.length}`);
}
if (!/^\S+$/.test(ENTRY)) {
  throw new Error("ENTRY must be exactly one word (no whitespace)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
