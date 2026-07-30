# Maintenance runbook

For whoever is maintaining this site, including future-you after months away. Everything
here assumes you can run `npm ci` and read a failed GitHub Actions run.

## How the site is built and deployed, in one sentence

Every push to `main` runs `npm test`, `check-anchors`, `check-conventions`, and `build`, then
publishes `_site/` to the `gh-pages` branch (`.github/workflows/deploy.yml`). GitHub Pages
serves straight from that branch. Nothing is hand-edited on `gh-pages` — it is only ever
overwritten by CI.

**To regenerate everything from the Markdown alone**, from a clean checkout:

```bash
npm ci
npm run build      # writes _site/ — every page, the glossary, resources, everything
```

That's the entire pipeline. If `_site/` ever looks wrong, deleting it and re-running
`npm run build` is always safe — nothing is hand-maintained there.

## When the weekly endpoint health check opens an issue

`.github/workflows/health-check.yml` runs `lib/check-endpoints.js` weekly against the two
live hosts the day 7 API sandbox and hands-on task depend on: `api.github.com` and
`api.open-meteo.com`. It checks status codes and the presence of CORS headers.

1. Open the failed run linked from the issue and see which check failed and why.
2. Reproduce locally: `npm run check-endpoints`.
3. Likely causes:
   - **A status code changed** (e.g. the day 7 "break it on purpose" request no longer
     returns 400). Update the expected status in `lib/check-endpoints.js`, and update the
     corresponding text in `07-day-seven-apis-and-architecture.md` and the canned responses
     in `src/assets/js/sandbox/api-sandbox-element.js` (the `CANNED` object) to match.
   - **A CORS header disappeared.** This is the serious case — it means the API sandbox
     (`<se-api-sandbox>`) will start failing for every visitor, not just the health check.
     Confirm from a browser console on the live site, then update the offline canned
     fallback and add a visible note if the endpoint needs to be swapped out entirely.
4. Once fixed, close the issue manually (it isn't auto-closed).

## When the weekly external link check opens an issue

`.github/workflows/link-check.yml` runs `lib/check-external-links.js` against every URL in
every chapter's `## Resources` section (and any inline links markdown-it picks up).

1. Reproduce locally: `npm run check-external-links`. The output names the exact URL, which
   chapter it's in, and the failure reason.
2. If it's a genuine 404 or redirect: find a replacement, update the Markdown directly (the
   `- [text](url) — note.` line in the relevant `## Resources` section), and verify with
   `npm run check-external-links` again before committing.
3. If it's a **403 from a specific domain that works fine in a real browser** (bot
   filtering, not rot — this happened once with Cloudflare, see PLAN.md L-07): add the
   domain to the `isAllowlisted403` check in `lib/check-external-links.js` rather than
   treating it as a dead link.

## When `npm run check-anchors` fails (in CI, on a PR)

A quiz in `src/_data/quizzes.js` cites a file/line range that no longer contains the exact
anchor text it depends on — almost always because someone edited the chapter the quiz sits
on top of. The error message names the quiz id and the file/line range. Open that quiz entry,
find where the cited text moved to in the edited chapter, and update `lineStart`/`lineEnd`
(and `anchorText` if the wording itself changed) to match.

## When `npm run check-conventions` fails (in CI, on a PR)

A chapter's structure deviated from what the parser depends on (`lib/check-conventions.js`,
PLAN.md section 8). The error message tells you exactly what's wrong:

- **A day chapter's `##` sections don't match the canonical ten, in order.** Someone
  renamed, reordered, added, or removed a top-level section. Either revert the structural
  change or, if it's intentional, update `DAY_SECTIONS` in `lib/check-conventions.js` and
  the day-page template (`src/day.njk`) together — the checklist injection points, task
  checkboxes, and quiz placements are all keyed to these exact section ids.
- **A term entry is missing "In plain words." / "Example." / "Why a designer cares.".** The
  glossary generator and the term auto-linker both depend on every term following this
  three-paragraph shape. Add the missing paragraph(s).
- **Setup is missing a "Part N" section.** Setup deliberately uses a different skeleton from
  the day chapters (`## Part 1` through `## Part 4`) — see PLAN.md C-02. If you're
  restructuring setup on purpose, update this check alongside it.

## Cleaning up stale PR previews

`pr-preview-action` (`.github/workflows/pr-preview.yml`) removes a PR's preview from the
`gh-pages` branch automatically when the pull request closes. If one is ever left behind
(a workflow run failed mid-way), it's just a stale directory under `pr-preview/pr-<number>/`
on the `gh-pages` branch — delete it directly with a commit to that branch. It never affects
the production site, which is always the root of `gh-pages`.

## Rotating a dead resource link vs. a broken sandbox endpoint

These are different failure classes and get fixed in different places:

| Symptom | Fix location |
|---|---|
| A `## Resources` link 404s | The `.md` file's Resources section |
| The API sandbox's live request fails for visitors | `src/assets/js/sandbox/api-sandbox-element.js` (`CANNED` fallback, `ALLOWED_HOSTS`) |
| A quiz's cited text moved | `src/_data/quizzes.js` (`citation` field) |
| The terminal sandbox's simulated output no longer matches what real git/bash would print | `src/assets/js/sandbox/git.js` or `fs.js`, then re-run `npm test` — the test suite asserts the exact promised strings |

## If you inherit this project after a long gap

Read PLAN.md in full first — it's the design document this entire site was built from, and
it explains *why*, not just *what*, for nearly every decision here (URL structure, the
localStorage-only state model, the sandbox scope contracts, why certain things were
deliberately left out of v1). Section 9's phase list is the honest current status: this
repository has shipped Phases 0 through 6. Section "Explicitly out of scope for v1" lists
what was deliberately never built and why — read it before adding any of those things back.
