#!/usr/bin/env node
// Compares the OCR Output section of README.md against ocr-reference.txt.
const fs = require("fs");
const path = require("path");

const root = __dirname;
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
const reference = fs.readFileSync(path.join(root, "ocr-reference.txt"), "utf8").trim();

const match = readme.match(/## OCR Output[\s\S]*?```\n([\s\S]*?)```/);
if (!match) {
  console.error("FAIL: could not find the OCR Output code block in README.md");
  process.exit(1);
}

const current = match[1].trim();
if (current === reference) {
  console.log("OK: README OCR Output matches ocr-reference.txt");
} else {
  console.error("FAIL: README OCR Output differs from ocr-reference.txt");
  console.error("--- expected (ocr-reference.txt) ---");
  console.error(reference);
  console.error("--- actual (README.md) ---");
  console.error(current);
  process.exit(1);
}
