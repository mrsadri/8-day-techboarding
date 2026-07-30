"use strict";
// Weekly liveness check for the two hosts the API sandbox and day 7 hands-on
// task depend on (PLAN.md 5.4 failure-mode table: "Open-Meteo changes its
// API... breaks silently for every visitor"). Run on a schedule, not per
// commit, so a third party's downtime never blocks a merge. Exits non-zero
// on failure so the scheduled workflow can open an issue.
//
// Pass a JSON string via CHECK_ENDPOINTS_OVERRIDE to point a named check at
// a different URL, e.g. to prove the failure path works:
//   CHECK_ENDPOINTS_OVERRIDE='{"meteoOk":"https://api.open-meteo.com/v1/does-not-exist"}' node lib/check-endpoints.js
const overrides = JSON.parse(process.env.CHECK_ENDPOINTS_OVERRIDE || "{}");

const CHECKS = [
  {
    name: "githubOk",
    url: overrides.githubOk || "https://api.github.com/users/octocat",
    expectStatus: 200,
    expectCors: true,
  },
  {
    name: "github404",
    url: overrides.github404 || "https://api.github.com/users/thisuserdefinitelydoesnotexist99999",
    expectStatus: 404,
    expectCors: true,
  },
  {
    name: "meteoOk",
    url: overrides.meteoOk || "https://api.open-meteo.com/v1/forecast?latitude=35.69&longitude=51.39&daily=temperature_2m_max&timezone=auto",
    expectStatus: 200,
    expectCors: true,
  },
  {
    name: "meteoDeliberateError",
    url: overrides.meteoDeliberateError || "https://api.open-meteo.com/v1/forecast?latitude=35.69&longitude=51.39&daily=temperature_2m_maxx&timezone=auto",
    expectStatus: 400,
    expectCors: true,
  },
];

async function runCheck(check) {
  try {
    const res = await fetch(check.url, { headers: { Origin: "https://example.github.io" } });
    const problems = [];
    if (res.status !== check.expectStatus) {
      problems.push(`expected HTTP ${check.expectStatus}, got ${res.status}`);
    }
    if (check.expectCors && !res.headers.get("access-control-allow-origin")) {
      problems.push("missing access-control-allow-origin header — the browser sandbox would be blocked by CORS");
    }
    return { name: check.name, url: check.url, ok: problems.length === 0, problems };
  } catch (err) {
    return { name: check.name, url: check.url, ok: false, problems: [`request failed: ${err.message}`] };
  }
}

(async () => {
  const results = await Promise.all(CHECKS.map(runCheck));
  const failures = results.filter((r) => !r.ok);
  results.forEach((r) => {
    console.log(`${r.ok ? "OK  " : "FAIL"}  ${r.name}  ${r.url}`);
    r.problems.forEach((p) => console.log(`      - ${p}`));
  });
  if (failures.length) {
    console.error(`\n${failures.length} of ${results.length} endpoint check(s) failed.`);
    process.exit(1);
  }
  console.log(`\nAll ${results.length} endpoint checks passed.`);
})();
