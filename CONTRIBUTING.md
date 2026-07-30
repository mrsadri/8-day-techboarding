# Contributing

Thank you for wanting to improve this. You do not need to know how to code, and you do not
need to install anything on your computer. Everything below can be done from a web browser.

## Fixing a typo, a wrong definition, or a broken link (no local setup)

1. Open the file you want to change. The nine content files are at the root of the
   repository: `README.md`, `00-setup.md`, and `01-day-one-...md` through
   `08-day-eight-...md`.
2. Click the pencil ("Edit this file") icon in GitHub's top right, or press `.` on your
   keyboard while viewing the file to open the full web-based editor.
3. Make your change directly in the browser.
4. Scroll down, add a short description of what you changed and why, and choose
   **"Create a new branch for this commit and start a pull request."**
5. Click **Propose changes**, then **Create pull request**.

That's it — GitHub does the rest. Within a couple of minutes, a bot will comment on your
pull request with a **preview link**, so you (and anyone reviewing it) can see exactly how
your change will look on the live site before it merges.

## What to know before editing

- **The Markdown is the source of truth.** The site (glossary, resources page, navigation,
  quizzes) is *generated* from these files at build time — you never need to touch anything
  under `src/`, `lib/`, or `_site/` to fix content.
- **A few structural conventions matter**, because the build depends on them:
  - Each day chapter (`01` through `08`) has exactly ten `##` sections, in the same order,
    with the same names (`## Why this matters`, `## Learning objectives`, and so on). Don't
    rename or reorder them.
  - A term entry is a `### `backticked term`` heading, followed by three paragraphs starting
    **In plain words.**, **Example.**, and **Why a designer cares.** — in that order.
  - `00-setup.md` follows its own different structure (`## Part 1` through `## Part 4`) —
    that's intentional, see `PLAN.md` section 3.4/C-02 if you're curious why.
  - CI runs a **content-convention linter** (`npm run check-conventions`) that fails the
    build if a chapter deviates from these — if your PR fails that check, the error message
    names the exact problem.
- **Some quiz questions cite specific line ranges.** If your edit moves text a quiz depends
  on, CI's anchor check (`npm run check-anchors`) will fail and tell you which quiz and
  which file/line. Usually the fix is just updating the line numbers in
  `src/_data/quizzes.js` to match your edit.
- **Don't add `[Manager to fill in: ...]` markers without a public fallback.** Every one of
  these already has a "no team right now?" sentence written directly after it in the
  Markdown — if you add a new one, add its fallback too (see any existing example for the
  pattern).

## Making a bigger change, or wanting to preview locally

```bash
git clone https://github.com/mrsadri/8-day-techboarding.git
cd 8-day-techboarding
npm ci
npm start        # serves the site locally with live reload
```

Before opening a pull request, run the full check suite that CI runs:

```bash
npm test              # sandbox model + custom-element smoke tests
npm run check-anchors  # quiz citations still match the source
npm run check-conventions  # chapter structure still matches what the parser expects
npm run build
npm run check-links    # every internal link resolves
```

## Reporting a problem instead of fixing it yourself

Use one of the issue templates:

- **[A term is wrong](https://github.com/mrsadri/8-day-techboarding/issues/new?template=term-wrong.yml)**
  — a definition, example, or "why a designer cares" line is inaccurate or unclear.
- **[A link is dead](https://github.com/mrsadri/8-day-techboarding/issues/new?template=dead-link.yml)**
  — an external resource link 404s, redirects somewhere unexpected, or an API used by the
  sandboxes has changed.

## If you're maintaining this project, not just contributing to it

See `RUNBOOK.md` for what to do when the weekly checks fail: a dead external link, a broken
sandbox endpoint, or a content-convention violation that slipped through.
