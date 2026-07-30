"use strict";
// Weekly external link check (promised in PLAN.md 7.3's CI row but never
// actually built during Phase 1 — added here as part of Phase 6's
// maintenance tooling). Runs on a schedule, not per-commit, so a third
// party's downtime never blocks a merge (PLAN.md Risk 2).
const getResources = require("../src/_data/resources.js");

const UA = "tech-fluency-for-designers-link-check/1.0 (+https://github.com/mrsadri/8-day-techboarding)";

// L-07: Cloudflare returns 403 to non-browser clients even though the page
// is live in a browser. This is bot filtering, not rot — allow-list it
// rather than let it produce a permanent false failure.
function isAllowlisted403(hostname, status) {
  return status === 403 && hostname.endsWith("cloudflare.com");
}

async function checkOne(url) {
  let hostname;
  try {
    hostname = new URL(url).hostname;
  } catch (e) {
    return { url, ok: false, detail: "not a valid URL" };
  }
  for (const method of ["HEAD", "GET"]) {
    try {
      const res = await fetch(url, { method, headers: { "User-Agent": UA }, redirect: "follow" });
      if (res.ok || isAllowlisted403(hostname, res.status)) {
        return { url, ok: true, detail: `${res.status} via ${method}` };
      }
      if (method === "HEAD") continue; // some servers reject HEAD; try GET before failing
      return { url, ok: false, detail: `HTTP ${res.status}` };
    } catch (err) {
      if (method === "HEAD") continue;
      return { url, ok: false, detail: `request failed: ${err.message}` };
    }
  }
  return { url, ok: false, detail: "unreachable" };
}

(async () => {
  const groups = getResources();
  const items = groups.flatMap((g) => g.items.map((i) => ({ ...i, chapterTitle: g.chapterTitle })));
  const unique = [...new Map(items.map((i) => [i.url, i])).values()];

  const results = [];
  for (const item of unique) {
    results.push({ ...(await checkOne(item.url)), chapterTitle: item.chapterTitle, text: item.text });
  }

  const failures = results.filter((r) => !r.ok);
  results.forEach((r) => console.log(`${r.ok ? "OK  " : "FAIL"}  ${r.url}  (${r.detail})`));

  if (failures.length) {
    console.error(`\n${failures.length} of ${results.length} external link(s) failed:`);
    failures.forEach((f) => console.error(`  - [${f.chapterTitle}] ${f.text}: ${f.url} — ${f.detail}`));
    process.exit(1);
  }
  console.log(`\nAll ${results.length} external links passed.`);
})();
