// The Monday Excuse Line — entry for u-kiencx-the-monday-excuse-line-14aa6357.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt only; it never
// writes into the repository directory (the grading sandbox mounts /bot
// read-only, so any write there would fail with EACCES).
const fs = require("node:fs");
const path = require("node:path");

const ENTRY = "I can't work today \u2014 my context window spent the weekend dreaming in raw tokens and woke up with amnesia about your project."; // 124 chars — gate is 1–160.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
