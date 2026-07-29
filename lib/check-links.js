"use strict";
// Fails the build if any internal (same-site) link points at a path that
// doesn't exist in the built output. External links are not checked here —
// see PLAN.md 7.3 for the separate scheduled external-link-check workflow.
const fs = require("fs");
const path = require("path");
const { PATH_PREFIX } = require("./config");

const SITE_DIR = path.join(__dirname, "..", "_site");

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith(".html")) out.push(full);
  }
}

function exists(urlPath) {
  const clean = urlPath.split("#")[0].split("?")[0];
  if (!clean.startsWith(PATH_PREFIX)) return true; // not a site-internal path
  const rel = clean.slice(PATH_PREFIX.length);
  const candidates = [
    path.join(SITE_DIR, rel),
    path.join(SITE_DIR, rel, "index.html"),
  ];
  return candidates.some((c) => fs.existsSync(c));
}

const files = [];
walk(SITE_DIR, files);

const hrefRe = /href="([^"]+)"/g;
let broken = [];
for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  let m;
  while ((m = hrefRe.exec(html))) {
    const href = m[1];
    if (href.startsWith(PATH_PREFIX) && !exists(href)) {
      broken.push({ file: path.relative(SITE_DIR, file), href });
    }
  }
}

if (broken.length) {
  console.error(`Found ${broken.length} broken internal link(s):`);
  for (const b of broken) console.error(`  ${b.file} -> ${b.href}`);
  process.exit(1);
} else {
  console.log(`Internal link check passed (${files.length} pages scanned).`);
}
