// One Line on Next Week: Bitcoin and AI Agents
// Writes the final one-line entry to /output/entry.txt.
// Deterministic, no network access, no external input.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Next week Bitcoin falls under $40,000 while AI agents, trained on a decade of bull-market tweets, keep shouting 'buy the dip' into the void.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Create /output if it does not exist. Never delete the directory itself.
mkdirSync(OUTPUT_DIR, { recursive: true });

// Write the entry as UTF-8 exactly as written — no trailing newline,
// so the file content is byte-for-byte the one-line entry.
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_FILE}`);
