"use strict";
// Fails the build if any quiz's cited line range no longer contains its
// anchor text — i.e. the chapter was edited and the quiz is now answerable
// from something that isn't there anymore (PLAN.md 5.2 failure-mode table,
// Risk 2). Run this on every build, not just in CI, so a local edit catches
// it immediately too.
const fs = require("fs");
const path = require("path");
const quizzes = require("../src/_data/quizzes.js");

const ROOT = path.join(__dirname, "..");
const cache = new Map();

function linesOf(file) {
  if (!cache.has(file)) {
    cache.set(file, fs.readFileSync(path.join(ROOT, file), "utf8").split("\n"));
  }
  return cache.get(file);
}

let failures = [];
for (const q of quizzes) {
  const { file, lineStart, lineEnd, anchorText } = q.citation;
  const lines = linesOf(file);
  const slice = lines.slice(lineStart - 1, lineEnd).join("\n");
  if (!slice.includes(anchorText)) {
    failures.push(`${q.id}: "${anchorText}" not found in ${file}:${lineStart}-${lineEnd}`);
  }
}

if (failures.length) {
  console.error(`Anchor check failed for ${failures.length} quiz(zes):`);
  for (const f of failures) console.error("  " + f);
  process.exit(1);
} else {
  console.log(`Anchor check passed (${quizzes.length} quizzes verified against source).`);
}
