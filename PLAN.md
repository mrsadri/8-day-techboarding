# PLAN.md

> **Historical note (2026-07-30):** the project described below was renamed from "Speaking
> Engineering" to **"Tech Fluency for Designers"** after this plan was written and largely
> implemented. This document is left as the historical design record it was written as —
> the "Speaking Engineering" name throughout the body (including the C-05 decision to
> retitle to that name) reflects the project's name at the time of writing, not its current
> name.

Plan for turning the `8-day-techboarding` Markdown curriculum into a public, interactive,
open-source learning site hosted on GitHub Pages.

This document is a plan only. No site code exists yet and none was written in the session
that produced this file. The curriculum Markdown was read in full, line by line, and was not
modified. Every fix below is a proposal, not an applied change.

All external links in the corpus were fetched and checked while writing this plan, and the
two candidate sandbox APIs were probed for CORS headers and error behaviour. Those results
appear in sections 3 and 5 and are facts about the live web as of 2026-07-29, not
assumptions.

---

## 1. Inventory method

Ten Markdown files were read completely: `README.md`, `00-setup.md`, and eight day chapters
`01` through `08`. Nothing was sampled. For each file the following were extracted: every
`##` and `###` heading, every term entry, every fenced code block, every checklist item,
every external link, every `[Manager to fill in: ...]` marker, and every point where the text
uses a word it has not yet defined.

Raw counts, measured rather than estimated:

| File | Words | `##` sections | `###` headings | Fenced code blocks |
|---|---|---|---|---|
| `README.md` | 1390 | 7 | 4 | 0 |
| `00-setup.md` | 2199 | 10 | 21 | 15 |
| `01-day-one-how-software-gets-built.md` | 2009 | 10 | 15 | 1 |
| `02-day-two-product-technical-vocabulary.md` | 2111 | 10 | 16 | 0 |
| `03-day-three-environments-and-builds.md` | 2391 | 10 | 23 | 12 |
| `04-day-four-shipping-to-users.md` | 2452 | 10 | 20 | 6 |
| `05-day-five-git-basics.md` | 2653 | 10 | 23 | 18 |
| `06-day-six-working-together-on-code.md` | 2448 | 10 | 21 | 8 |
| `07-day-seven-apis-and-architecture.md` | 2711 | 10 | 22 | 6 |
| `08-day-eight-capstone.md` | 1774 | 10 | 5 | 1 |
| **Total** | **22138** | | | **67** |

Note that the `###` count is not the term count. In every chapter, `###` is used for two
different things: term entries under `## Terms introduced today`, and numbered steps under
`## Hands-on task`. This overloading is an IA problem and is addressed in section 3, issue
C-01, and section 4.

---

## 2. Chapter inventory

### 2.1 Per-chapter table

| Day | File | Title | Terms introduced | Exercise types present | Length (words) | Depends on |
|---|---|---|---|---|---|---|
| n/a | `README.md` | Speaking Engineering: A Two-Week Vocabulary Program for Product Designers | none (index only) | none; contains the progress tracker table and the manager guidance | 1390 | nothing |
| Setup | `00-setup.md` | Setup: Getting Your Machine Ready | `terminal`, `command`, `Linux`, `WSL` (4 formally defined); plus `flag`, `prompt`, `sudo`, `apt`, `pwd`, `ls`, `mkdir`, `cd`, `touch`, `cat` taught inline without term entries | hands-on (WSL install, 6 commands, VS Code, GitHub account, Postman account, glossary file); no conversation; no written exercise; no check-in | 2199 | nothing; must be finished before day 1 |
| 1 | `01-day-one-how-software-gets-built.md` | Day 1: How Software Gets Built | `requirement`, `scope`, `scope creep`, `ticket`, `backlog`, `sprint`, `estimate`, `acceptance criteria`, `edge case`, `happy path`, `MVP`, `spec` (12) | hands-on (dissect one real ticket, 90 min, uses terminal despite claiming not to), conversation (PM, 20 min, 5 questions), written (glossary + 100 to 150 word paragraph), check-in (4 questions, 1 proof) | 2009 | setup (needs `dev-vocab` folder and `my-glossary.md` from `00-setup.md:307-315`) |
| 2 | `02-day-two-product-technical-vocabulary.md` | Day 2: The Words in Your Meetings | `white-label`, `multi-tenant`, `tenant`, `platform`, `integration`, `third party`, `SLA`, `uptime`/`downtime`, `tech debt`, `refactor`, `legacy`, `dependency`, `scalability` (13) | hands-on (white-label test on own design system, dependency map, debt hunt; no terminal), conversation (manager or tech lead, 25 min, 5 questions), written (glossary + 150 to 200 word analogy + 25 flashcards), check-in (5 questions, 1 proof) | 2111 | day 1 (flashcards cover days 1 and 2 combined, `02:252`) |
| 3 | `03-day-three-environments-and-builds.md` | Day 3: Where Code Lives and How It Becomes Software | `source code`, `repository` (light), `dependency` (in code), `package manager`, `build`, `build fails`, `artifact`, `environment`, `local`, `development`, `staging`, `production`, `configuration`, `version`, `semantic versioning`, `changelog` (16) | hands-on (100 min terminal: node/npm check, `npm create vite`, `npm install`, `npm run dev`, `npm run build`, inspect `dist`, break the build), conversation (frontend dev, 20 min, 5 questions), written (glossary + pipeline diagram + 100 word paragraph), check-in (5 questions, 1 proof) | 2391 | setup (needs a working Linux terminal); day 2 (`dependency` is explicitly the same idea re-applied, `03:53-54`) |
| 4 | `04-day-four-shipping-to-users.md` | Day 4: Getting It to Real Users, Safely | `deploy`, `release`, `pipeline`/`CI/CD`, `rollout`, `canary release`, `blue-green deployment`, `feature flag`, `rollback`, `hotfix`, `downtime`/`outage`, `incident`, `monitoring`, `alert`, `regression`, `smoke test`, `QA` (16) | hands-on (100 min: build a feature flag in `src/App.jsx`, simulate a rollback with `cp`/`rm`/`mv`, observe the team's real pipeline and monitoring, extend the day 3 diagram), conversation (tech lead or release owner, 30 min, 6 questions), written (glossary + 200 to 250 word release narrative + flashcards to ~55), check-in (5 questions, 1 proof) | 2452 | day 3 directly; the exercise reuses `~/dev-vocab/build-demo` created on day 3 (`04:217`) and the diagram started on day 3 (`04:292`) |
| 5 | `05-day-five-git-basics.md` | Day 5: Git, Part One | `version control`, `git`, `GitHub`, `repository` (full), `commit`, `commit message`, `staging area`, `branch`, `main`, `checkout`/`switch`, `remote`, `push`, `pull`, `clone`, `.gitignore`, `diff` (16) | hands-on (110 min: `git config`, `git init` on `build-demo`, `git status`, `git add`, `git commit`, `git diff`, `git log`, branch and switch, create a GitHub repo, PAT auth, `git push` two branches), conversation (any developer, 20 min, screen share, 5 questions), written (glossary + command sequence from memory + word-collision notes), check-in (5 questions, 1 proof) | 2653 | day 3 (operates on the same `build-demo` project, `05:219`), setup (GitHub account, `00:286-295`) |
| 6 | `06-day-six-working-together-on-code.md` | Day 6: Working Together on Code | `pull request`/`merge request`, `code review`, `reviewer`, `approve`/`request changes`, `merge`, `merge conflict`, `conflict markers`, `resolve`, `revert`, `squash`, `CI check`, `linting`, `test`, `tag`, `fork` (15) | hands-on (110 min: open a PR on GitHub, comment on a line, cause a conflict on purpose, resolve it in the terminal, merge and delete the branch, then read a real team merge request), conversation (frontend dev, 30 min, screen share, 5 questions), written (glossary + 8 to 12 step lifecycle from memory + 3 confusable pairs + flashcards to ~85), check-in (5 questions, 1 proof) | 2448 | day 5 hard dependency (needs the pushed `feature/new-heading` branch left behind at `05:390`); day 3 and day 4 for `CI check` (`06:151`) |
| 7 | `07-day-seven-apis-and-architecture.md` | Day 7: How the Pieces Talk | `client`/`server`, `frontend`, `backend`, `API`, `endpoint`, `request`/`response`, `HTTP method`, `status code`, `JSON`, `payload`/`body`, `header`, `token`/`authentication`/`authorization`, `latency`, `timeout`, `database`, `BFF`, `mock`, `rate limit` (18) | hands-on (110 min: `curl` against the GitHub API, `curl -i` for status and headers, a 404 on purpose, Postman against Open-Meteo, break a parameter, then Chrome DevTools Network tab on the learner's own product), conversation (backend dev, 30 min, 6 questions), written (glossary + status code table for designers + 150 words + flashcards to ~103), check-in (5 questions, 1 proof) | 2711 | setup (Postman account `00:298-303`, terminal); day 5 (`07:255` expects the learner's own public repo to appear in `public_repos`) |
| 8 | `08-day-eight-capstone.md` | Day 8: Capstone | none by design (`08:23`); consolidates ~110 terms | hands-on (150 min: 800 to 1200 word end-to-end narrative in 8 sections mapped one per day, a one-page map, review the day 1 prediction, prepare a 20 min talk), conversation (45 min presentation to manager, 3 follow-up questions), written (45 min: final glossary pass, confusion list, forward list), check-in (the presentation itself, with assessment signals for the manager) | 1774 | all of days 1 to 7; explicitly re-opens `day-01-ticket-analysis.md` (`08:93`) and the day 3 and day 4 diagram (`08:82-86`) |

### 2.2 Dependency graph

```
00-setup ──┬──> 01 ──> 02
           │            │
           ├──> 03 ─────┴──> 04
           │     │
           │     └──> 05 ──> 06
           │
           └──> 07
                  │
      01,02,03,04,05,06,07 ──> 08
```

Three dependency chains matter for the site:

1. **The artifact chain.** `00-setup` creates `~/dev-vocab` and `my-glossary.md`. Day 3
   creates `build-demo` inside it. Day 4, day 5, and day 6 all mutate that same folder. A
   learner who skips day 3 cannot do days 4, 5, or 6 as written.
2. **The GitHub chain.** Day 5 step 7 pushes two branches and explicitly says "Leave the
   branch there; you need it tomorrow" (`05:390`). Day 6 step 1 opens a pull request from
   exactly that branch. Day 7 step 1 expects the day 5 repository to be counted in the
   learner's public `public_repos` (`07:255`).
3. **The document chain.** Day 1 writes a prediction (`01:206-212`) that day 8 grades
   (`08:91-99`). Day 3 starts a diagram, day 4 extends it (`04:292-296`), day 8 finishes it
   (`08:80-89`). The glossary accretes on every single day.

### 2.3 External link inventory

53 unique URLs appear across the corpus, of which 43 are genuine resource links (the rest are
bare URLs inside prose such as `https://github.com/`, `localhost:5173`, and example clone
URLs). Link status results are in section 3.

### 2.4 Code and command inventory

67 fenced blocks. By language and purpose:

| Chapter | Commands and code taught |
|---|---|
| `00-setup` | `wsl --install` (PowerShell), `sudo apt update && sudo apt upgrade -y`, `code .`, `pwd`, `ls`, `ls -la`, `mkdir`, `cd`, `cd ..`, `touch`, `cat`, `Tab` / `Up arrow` / `Ctrl+C`, `winver` |
| `01` | `cd`, `touch`, `code .` |
| `02` | none |
| `03` | `node --version`, `npm --version`, `sudo apt install nodejs npm -y`, `npm create vite@latest`, `ls`, `npm install`, `du -sh`, `npm run dev`, `npm run build`, `cat ... \| head -c 800` |
| `04` | `npm run dev`, `npm run build`, `cp -r`, `rm -rf`, `mv`; JSX snippets for a feature flag |
| `05` | `git config --global` (3 forms), `git init`, `ls -a`, `git status`, `cat .gitignore`, `git add .`, `git add <file>`, `git commit -m`, `git diff`, `git log --oneline`, `git switch -c`, `git branch`, `git switch`, `git remote add origin`, `git branch -M`, `git push -u origin` |
| `06` | `git switch`, `git add .`, `git commit -m`, `git push`, `git merge main`, `code <file>`, `git pull`, `git log --oneline`; conflict marker syntax |
| `07` | `curl <url>`, `curl -i <url>`; Postman GET with query params; Chrome DevTools Network tab; a JSON example object |
| `08` | `cd`, `touch`, `code .` |

That list is the specification for the simulated terminal in section 5.3.

---

## 3. Consistency audit

Issues are grouped by class and given IDs so the build plan can reference them. Every issue
cites file and line. Fixes are proposals for a later session; nothing here has been applied.

### 3.1 Dead and stale external links (verified by fetch)

All 53 URLs were requested with redirects followed. Three are genuinely dead and three
redirect to new canonical locations.

| ID | File:line | Issue | Proposed fix |
|---|---|---|---|
| L-01 | `05-day-five-git-basics.md:459` | `https://docs.github.com/en/authentication/keeping-your-account-secure/managing-your-personal-access-tokens` returns **404**. GitHub renamed the docs category from `keeping-your-account-secure` to `keeping-your-account-and-data-secure`. | Replace with `https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens` (verified 200). |
| L-02 | `07-day-seven-apis-and-architecture.md:407` | `https://www.freecodecamp.org/news/what-is-an-api-in-english-please-b880104c2d5/` returns **404**. The article was removed; no slug variant resolves. | Replace with `https://aws.amazon.com/what-is/api/` (verified 200), which is vendor-flavoured but analogy-led and stable, or drop the entry since `MDN: an overview of HTTP` at `07:404` already covers the ground. Recommendation: replace, because the chapter explicitly asks the learner to compare an analogy-led explanation against their own. |
| L-03 | `04-day-four-shipping-to-users.md:361` | `https://www.split.io/glossary/canary-deployment/` returns **404**. Split was acquired and its glossary was retired. | Replace with `https://martinfowler.com/bliki/CanaryRelease.html` (verified 200). This also keeps the chapter's existing Fowler citation style consistent. `https://launchdarkly.com/blog/what-is-a-canary-release/` also resolves 200 if a longer piece is wanted. |
| L-04 | `03-day-three-environments-and-builds.md:407` | MDN "What is a web server" 301-redirects to `/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server`. Works today, will rot. | Update to the redirect target. |
| L-05 | `07-day-seven-apis-and-architecture.md:406` | MDN "Working with JSON" 301-redirects to `/en-US/docs/Learn_web_development/Core/Scripting/JSON`. The chapter's instruction "read the first two sections only" no longer maps cleanly onto the restructured page. | Update the URL and change the reading instruction to "read up to and including *Active learning*". |
| L-06 | `03-day-three-environments-and-builds.md:408` | `vitejs.dev` redirects to `vite.dev`. | Update to `https://vite.dev/guide/why.html`. |
| L-07 | `02-day-two-product-technical-vocabulary.md:292` | Cloudflare returns **403** to non-browser clients. The page is live in a browser; this is bot filtering, not rot. | No content change. Configure the CI link checker to allow-list `cloudflare.com` so it does not produce a permanent false failure. |

### 3.2 Factually wrong instructions (the learner will see something different from what the text promises)

| ID | File:line | Issue | Proposed fix |
|---|---|---|---|
| F-01 | `07-day-seven-apis-and-architecture.md:299` | "Now break it deliberately: change `daily` to `dailyy` and send. Read the error response and the status code." **Open-Meteo silently ignores unknown query keys.** Verified: that request returns **HTTP 200** with a valid body and no `daily` object. The learner is told to expect an error and gets a success, and the day 7 written exercise item 2 (`07:304`) asks them to record a status code and message that will not exist. | Break the **value**, not the key. Verified: `daily=temperature_2m_maxx` returns **HTTP 400** with body `{"error":true,"reason":"Data corrupted at path ''. Cannot initialize ForecastVariableDaily from invalid String value temperature_2m_maxx."}`. Rewrite the step as: change `temperature_2m_max` to `temperature_2m_maxx`. Optionally add the even clearer `latitude=999` case, which returns 400 with `Latitude must be in range of -90 to 90°`. |
| F-02 | `05-day-five-git-basics.md:365-374` | "When it asks for a username and password, the password is **not** your GitHub password. You need a Personal Access Token." This is correct for WSL/Ubuntu, where no credential helper is installed. It is **wrong for the Git Bash fallback path** the setup chapter sanctions at `00:331-343`: Git for Windows ships Git Credential Manager, which opens a browser OAuth window instead of prompting in the terminal. A learner on the fallback will follow six steps to generate a token they are never asked for, and will not recognise the screen they actually get. | Split step 7 into two labelled sub-paths, "If you are on WSL/Ubuntu" (current text) and "If you are on Git Bash" (a browser window opens, sign in, click Authorize, no token needed). Both must be visible; do not hide one behind a details toggle, because the learner does not yet know which one they are. |
| F-03 | `03-day-three-environments-and-builds.md:217-222` | The Node install path is `sudo apt update && sudo apt install nodejs npm -y`. The setup chapter promises the Git Bash fallback "handles everything in this program **except** the `sudo apt` commands" (`00:335`) but never says what a Git Bash learner does instead. Day 3, day 4, day 5, and day 6 all depend on the `build-demo` project that this step creates, so the fallback path silently dead-ends at the first chapter that needs it. | Add a Git Bash branch at `03:217`: download the Node LTS Windows installer from `https://nodejs.org/`, run it, close and reopen Git Bash, re-run `node --version`. Then correct `00:335` to say the fallback needs one extra manual install on day 3, and say so in the setup chapter so the learner can decide before day 3 arrives. |
| F-04 | `03-day-three-environments-and-builds.md:224-226` | "If `node --version` shows something below `v18`, tell your manager; you may need a newer version, but the exercise below will usually still work." Ubuntu's `apt` package for `nodejs` lags well behind, and current Vite requires a modern Node. The step will fail hard on an old apt Node with a version error, not degrade gracefully. | Change to a hard gate rather than a soft warning: if the version is below the Vite minimum, install a current Node via NodeSource or `nvm` before continuing, with the exact commands given. Do not leave "usually still work" in a chapter three later chapters depend on. |
| F-05 | `06-day-six-working-together-on-code.md:99-106` vs `06:283-285` | The `conflict markers` term entry shows `<<<<<<< HEAD` containing "Hi again" and `>>>>>>> feature/new-heading` containing "Welcome back", which is the orientation you get merging the feature branch **into** main. Step 4 has the learner run `git merge main` **from** the feature branch, which produces the opposite orientation, and `06:283-285` correctly describes that opposite. The learner meets a definition, then does an exercise that contradicts it. | Rewrite the example at `06:99-106` to match the exercise: `<<<<<<< HEAD` holds the feature branch's line, `>>>>>>> main` holds main's. Add one sentence stating that the labels always name "where you are" and "what you are pulling in", which is the transferable rule. |
| F-06 | `01-day-one-how-software-gets-built.md:11` and `01:166` | Both say day 1 has no terminal work, but step 2 of the hands-on task (`01:181-187`) has the learner run `cd`, `touch`, and `code .`. | Change both claims to "no new terminal commands today; you will reuse three from setup". The exercise is fine; only the claim is wrong. |
| F-07 | `05-day-five-git-basics.md:282` | "Press `q` to exit if it is showing in a pager." The word `pager` has never been defined and the learner has no way to know whether they are in one. This is the single most common place a beginner concludes the terminal has frozen. | Expand to one sentence: if the output fills the screen and the bottom line shows a `:` instead of your prompt, you are in a scrolling viewer called a pager; press `q`. Add `pager` to the setup chapter's escape-hatch list next to `Ctrl + C` at `00:274-280`. |

### 3.3 Terms defined twice, or used before they are defined

| ID | Where | Issue | Proposed fix |
|---|---|---|---|
| T-01 | `02:112` (`uptime` / `downtime`) and `04:131` (`downtime` / `outage`) | `downtime` is given two separate term entries in two chapters with no cross-reference, unlike every other repeated term in the corpus, which is explicitly flagged. Both definitions are compatible, but a generated glossary will produce two `downtime` entries. | Keep both entries. Add a cross-reference line at `04:131` in the same style already used at `03:53` and `05:100`, and have the glossary render `downtime` as one term with two chapter citations. |
| T-02 | `02:160` (`dependency`, teams and services) and `03:51` (`dependency`, code packages) | Deliberate and well handled: `03:53-54` explicitly says "Yesterday's meaning applied to teams and services; this is the same idea applied to software packages." Not a defect, but it is the model the glossary must support. | No content change. The glossary data model must allow one term with multiple sense-scoped definitions. |
| T-03 | `03:40` (`repository`, light) and `05:60` (`repository`, full) | Deliberate, declared at `03:9-11` and `05:68`. | No content change. Glossary shows the light definition with a "full definition on day 5" pointer. |
| T-04 | `03:137` (`staging`, environment) and `05:92` (`staging area`, git index) | Deliberate collision, explicitly taught at `05:99-102` and re-tested at `08:142-146`. This is one of the best things in the curriculum. | No content change. Promote it: the glossary should carry a first-class "confusable pairs" view, see section 4.5. |
| T-05 | `05:158` (`pull`) and `06:28` (`pull request`) | Deliberate, declared at `05:165-168`. | No content change. Feed into the confusable-pairs view. |
| T-06 | `03:94` (`artifact`, a build output) vs `06:8` ("The merge request is the single most important **artifact** in modern software collaboration") and `08:88` ("a genuinely useful artifact for the next designer") | `artifact` is given a precise technical definition on day 3, then used twice in its loose general-English sense on days 6 and 8, in a program whose entire premise is that words have precise meanings. A learner who has just memorised the day 3 definition will read `06:8` as a claim that a merge request is a build output. | Reword `06:8` to "the single most important **document** in modern software collaboration" and `08:88` to "a genuinely useful **reference** for the next designer". Cheap fix, removes a real trap. |
| T-07 | `01:101` | `API` is used inside the `estimate` example ("assuming the API already returns the seller name") on day 1. `API` is defined on day 7. The README claims at `README:36` that "Each day only uses words that an earlier day already defined." | Either change the day 1 example to avoid the word, or accept it and add a site-level affordance: any term used before its defining day renders as a dotted-underline "defined on day 7" chip rather than a normal glossary link. Recommendation: the site affordance, because it turns a defect into a teaching moment and generalises to T-08 through T-11. |
| T-08 | `03:350`, `03:366` | `pipeline` is used in the day 3 conversation task and written exercise. It is defined on day 4 (`04:46`). | Same treatment as T-07. |
| T-09 | `03:89`, `03:188`, `06:47`, `06:161`, `06:229`, `02:42` | `design token` / `token` is used six times across three chapters and is **never defined anywhere in the program**, despite being the single most design-relevant technical term in the corpus and despite `02:294` linking to a design tokens glossary. Separately, `token` in the authentication sense **is** defined, on day 7 (`07:157`). So the corpus uses one word for two concepts, defines the one the learner needs less, and never flags the collision. | Add a `design token` term entry to day 2, where it is first used and where white-label theming makes it load-bearing (`02:40-42`). Then add `design token` versus `auth token` to the confusable-pairs list alongside staging/staging area. This is the highest-value content addition in this audit. |
| T-10 | `04:52` | "the pipeline has run the tests" uses `test`, defined on day 6 (`06:164`). | Same treatment as T-07. |
| T-11 | `03:33`, `03:57`, `03:98` | `TypeScript`, `React`, and `container image` appear in day 3 examples with no definition. `Node` appears at `03:206` as a step heading with no definition at all, though `package manager` and `npm` are defined. | Do not add full term entries; these are proper nouns, not program vocabulary. Add them to a site-level "background words" tooltip layer: one sentence on hover, explicitly marked "not on the exam". |
| T-12 | `03:277` (`hot reload`), `00:110` (`flag`, CLI sense), `00:146` (`prompt`), `05:269` (`hash`) | Four terms are introduced in italics or bold mid-prose, defined properly, and then excluded from the chapter's official term count and from the day 8 tally at `08:27-37`. | Keep them inline in the prose, but tag them so the generated glossary picks them up as secondary terms. The day 8 count of ~110 stays as the count of primary terms. |

### 3.4 Structural and heading-depth inconsistencies

| ID | Where | Issue | Proposed fix |
|---|---|---|---|
| C-01 | Every chapter | `###` means two different things: a term entry under `## Terms introduced today`, and a step under `## Hands-on task`. `00-setup.md` also uses `###` for steps under `## Part 2` and for terms under `## Part 1`. Any glossary generator that walks `###` headings will pull `Step 4: Your first commit` into the glossary alongside `commit`. | Do not restructure the Markdown. Scope the glossary parser to `###` headings **that occur between `## Terms introduced today` and the next `##`**, and additionally require the heading text to be wrapped in backticks, which every real term entry already is and no step heading is. Both conditions hold across all 8 chapters as written, so this parser works today with zero content edits. |
| C-02 | `00-setup.md` | The setup chapter uses a completely different section skeleton from the eight day chapters. It has `## Part 1` through `## Part 4` instead of `## Terms introduced today` / `## Hands-on task`, and it has no `## Why this matters`, no `## Learning objectives`, no `## Time budget`, no `## Conversation task`, no `## Written exercise`, and no `## End-of-day check-in`. Days 1 to 8 are perfectly uniform: all ten `##` sections, same names, same order. | Keep the setup chapter's structure. It is genuinely a different kind of chapter and forcing it into the day template would add empty sections. Instead, make the site's page template branch on a `kind: setup` versus `kind: day` flag in the chapter metadata (section 8), and give the setup page a reduced chrome: no time budget widget, no conversation card, no check-in card. |
| C-03 | `08-day-eight-capstone.md:217` | `### If you want to keep going` is the only `###` in the corpus that is neither a term nor a hands-on step, and it sits under `## Resources`. | Harmless once the parser rule in C-01 is applied, since it is not inside a terms section and is not backticked. No content change; noted so the parser author does not treat it as an exception. |
| C-04 | `README.md:63-73` | The README's core-terms column is a lossy summary of every chapter, and it is wrong in every row. Day 1 lists 8 of 12 terms (missing `scope creep`, `sprint`, `happy path`, `spec`). Day 2 lists 10 of 13 (missing `tenant`, `dependency`, `scalability`). Day 3 lists 11 of 16. Day 4 lists 12 of 16. Day 6 lists 9 of 15. Day 7 lists 16 of 18 (missing `timeout`, `rate limit`). Setup lists `shell` and `directory`, **neither of which the setup chapter defines**, and omits nothing else. | Delete the hand-maintained column entirely. Generate the day index from the parsed term entries at build time, so it cannot drift again. This is a strong argument for Markdown-as-source-of-truth, section 8. |
| C-05 | `README.md:1`, `README:28`, `README:116`, `04:302`, `08:6`, `08:99`, `08:147`, `00:307` | The program is titled "A **Two-Week** Vocabulary Program", the repository is named `8-day-techboarding`, and `README:30` says 8 working days. Eight working days is two calendar weeks, so nothing is false, but the site will present "8 days" in navigation while the prose says "two weeks" nine times. | Standardise on "8 days" everywhere the site navigates by, and keep "two weeks" only where it refers to elapsed calendar time. Retitle to "Speaking Engineering: An 8-Day Vocabulary Program for Product Designers". |
| C-06 | `02:252`, `04:323`, `06:363`, `07:369` | Flashcard running totals are 25, "around 55", "roughly 85", "around 103". Actual cumulative primary-term counts are 25, 57, 88, 106. | Either make them exact or drop the numbers. Recommendation: replace with a generated count, since the site knows the real number. |

### 3.5 Windows-hostility and platform assumptions

The program is explicitly for a Windows learner and, to its credit, gets most of this right:
it installs WSL2 rather than assuming a Unix machine, it uses `Win + R` and `winver`, it says
"Press **F12**" for Chrome DevTools rather than a Mac chord, and it provides a Git Bash
fallback. The problems are narrower than "it assumes macOS" and are listed below.

| ID | Where | Issue | Proposed fix |
|---|---|---|---|
| W-01 | `00-setup.md:38` | "Instead of opening **Finder-equivalent** windows and double-clicking through four folders". Finder is the macOS file manager. The one concrete file-manager reference in a Windows-only program names the Mac one and then hedges. | Change to "File Explorer". |
| W-02 | `03:221`, and see F-03 | `sudo apt install nodejs npm -y` has no Git Bash equivalent given, breaking the sanctioned fallback path for the four chapters that depend on `build-demo`. | See F-03. |
| W-03 | `05:374`, `00:131-133` | "Nothing appears as you paste. That is normal." Correct for WSL. In Windows Terminal, paste is `Ctrl + Shift + V` or right-click, and in the legacy console right-click pastes immediately. The learner is told the outcome but not the keystroke, and `Ctrl + V` does not reliably work in either. | Add the paste keystroke explicitly at `00:274-280` alongside Tab, Up arrow, and `Ctrl + C`, since it is needed on day 5 and day 7. |
| W-04 | `04:258`, `04:271-273` | `cp -r`, `rm -rf`, `mv`. These work in WSL and in Git Bash, so they are fine. Flagged only because `rm -rf` is the first destructive command in the program and it is given with no warning at all, to a learner who has been using a terminal for two days. | Add one line: this deletes without a recycle bin and without confirmation; check `pwd` first. |
| W-05 | `00:19-24` | The Windows version gate and the "WSL may be blocked by corporate IT" caveat are correct and well placed. Flagged as a positive, and as a constraint on the site: the site cannot assume every visitor completed WSL, so every terminal exercise must state which shell it assumes. | The site's terminal sandbox (section 5.3) is shell-neutral and works regardless of which path the learner took, which partially insulates the program from this. |

There are no Mac-only instructions in the corpus. There are no Linux-desktop assumptions.
The audit found no case of a keyboard shortcut given in `Cmd` form.

### 3.6 Content that only works for one specific learner, not a public audience

This is the largest category by volume, and the most important one for an open-source
publication. The corpus was written for a named individual inside one company with one
manager, and that shows in five distinct ways.

| ID | Where | Issue | Proposed fix |
|---|---|---|---|
| P-01 | `README:110-131`, `README:149-152`, `08:166-197`, `00:25` | The learner is referred to as "she" and "her" **27 times**, all inside manager-facing guidance. A public reader who is not a woman is being talked about in the third person in a document addressed to a manager they do not have. | Rewrite all 27 instances to "they/them", or better, rewrite the manager guidance to address the learner's reader directly where possible ("your manager should ask you..."). Neutral pronouns are the minimum; second person is the stronger fix. |
| P-02 | `README:114`, `03:45` | "Shoraka" appears twice as the employer's name: as the example product in the manager guidance, and as `shoraka-frontend` in the `repository` example. | Replace with a neutral placeholder: "your product" at `README:114`, and `acme-frontend` or `partner-portal-frontend` at `03:45`. |
| P-03 | 6 files, 7 occurrences: `00:25`, `01:176`, `03:357`, `04:281`, `06:322`, `07:353`, `README:130` | `[Manager to fill in: ...]` markers. For the original learner these are blanks a manager completes. For a public reader they are **dead ends inside the hands-on task**, and in three cases (`04:281` step 3, `06:322` step 6, `07:353`) the marker gates the entire step. | Do not delete them. Convert each into a two-state UI block on the site: a "your team's link goes here" input the learner fills in once and the site remembers in local storage (section 6), plus a "no team? do this instead" public fallback exercise. Concrete fallbacks: `04:281` becomes "browse a public GitHub Actions run on any large open-source repo"; `06:322` becomes "read three merge requests in a named public repository"; `07:353` becomes "read the Open-Meteo API docs as if they were your team's". `01:176` becomes "use a public issue from a large open-source project". `03:357` has no public equivalent and should remain optional. |
| P-04 | Throughout: `01:69`, `02:36-38`, `02:49`, `03:33`, `07:131`, `07:204-208` | Every example in the corpus is drawn from one domain, insurance and partner portals, with Persian-language names (`Ali Rezaei`) and Tehran and Mashhad coordinates in the day 7 API exercise (`07:284`, `07:294`). | Do **not** neutralise these. A consistent worked domain is a teaching asset, and the examples are concrete precisely because they are specific. Instead, state the domain once on the site's about page ("all examples come from one running example, an insurance partner portal, so that the vocabulary accumulates against a single mental model") and keep them. Change nothing in the files. The one exception is the day 7 coordinates, which should stay as-is in the text but be pre-loadable to the reader's own location in the API sandbox. |
| P-05 | `README:102-143`, and the `## End-of-day check-in` section in all 8 chapters | The manager check-in is structurally required by the program: `README:79-81` defines "genuinely done" as including the check-in, and the day 8 assessment **is** the manager presentation. A solo public learner has no manager and therefore cannot complete any day by the program's own definition. | This is the deepest public-audience problem and it cannot be fixed with a find-and-replace. Add a site-level "learning mode" chosen on first visit and stored locally: **With a team** (current program, unchanged) or **Solo**. In Solo mode, each check-in section renders as a self-assessment: the proof question becomes a written prompt the learner answers into the site, and the conversation task becomes a clearly-labelled "you are skipping the highest-value part of this day" notice plus a reduced substitute (post the question in a public community, or write out the answer you would expect). Solo mode must never pretend the substitute is equivalent, because it is not. See section 5.4. |

### 3.7 Summary of proposed content changes

For a later session, the fix list in priority order:

1. **P-01** neutral pronouns, 27 instances. Blocks public launch.
2. **P-03** manager-marker fallbacks, 7 instances. Blocks solo use of 3 hands-on steps.
3. **F-01** the day 7 Open-Meteo instruction that does not produce the promised error.
4. **F-02**, **F-03** the Git Bash fallback dead ends.
5. **L-01**, **L-02**, **L-03** three dead links.
6. **T-09** define `design token`.
7. **T-06** the `artifact` collision, **F-05** the conflict marker orientation.
8. **P-02**, **C-04**, **C-05**, **C-06**, **W-01**, **W-03**, **W-04**, **F-06**, **F-07**, **L-04** to **L-06** cleanup.

---

## 4. Information architecture

Designed against the corpus as it is: ten files, uniform ten-section day chapters, one
irregular setup chapter, one README that is half index and half manager handbook, ~110 primary
terms spread across 8 days, and a hard linear dependency chain.

### 4.1 Page inventory

| # | Page | Source | Purpose |
|---|---|---|---|
| 1 | Home | `README.md:1-45` plus generated data | What this is, who it is for, the shape of the 8 days, and a single primary action that is either "Start setup" or "Resume day N". |
| 2 | Start here / Setup | `00-setup.md` | The setup chapter, rendered with the reduced chrome from C-02. Contains the first terminal sandbox. |
| 3 to 10 | Day 1 through Day 8 | `01` to `08` | One page per day. Full chapter, all ten sections, with interactive blocks injected in place. |
| 11 | Glossary | generated from all chapters | Every primary term, searchable and filterable. See 4.5. |
| 12 | Confusable pairs | generated plus curated | The five collisions the corpus already flags, promoted to their own page. See 4.5. |
| 13 | Your progress | local state | Completion across all 8 days, the learner's saved answers, export and import. |
| 14 | For managers | `README.md:102-143` | The manager handbook, split out of the README so the learner page is not addressed to someone else. Linkable so a learner can send it. |
| 15 | Resources index | generated from all `## Resources` sections | All 43 resource links in one place, grouped by day, with the reading-time estimates the corpus already provides. |
| 16 | About and contributing | new | Domain note from P-04, licence, how to propose a fix, link-checker status. |
| 17 | 404 | new | GitHub Pages serves `404.html` on unknown paths. |

Seventeen pages. No pagination beyond that, no per-term pages. Per-term pages were considered
and rejected: ~110 near-empty pages would dilute the glossary, hurt search, and add 110 files
to maintain for content that is three sentences long.

### 4.2 URL structure

GitHub Pages project sites are served from a subpath (`https://<user>.github.io/<repo>/`), so
every internal link must be built through a `pathPrefix`-aware helper. Hardcoded absolute
paths starting with `/` are the single most common way a Pages deployment breaks, and they
break only in production, never locally.

```
/                             Home
/setup/                       Setup chapter
/day/1/ ... /day/8/           The eight day chapters
/glossary/                    All terms
/glossary/#term-white-label   Deep link to one term (anchor, not a page)
/confusables/                 Confusable pairs
/progress/                    Progress dashboard, export and import
/managers/                    Manager handbook
/resources/                   All external resources
/about/                       About and contributing
/404.html                     Not found
```

Decisions and why:

- **`/day/3/` not `/03-day-three-environments-and-builds/`.** The day number is the only
  thing a learner will ever type or remember, and the file names are long enough to wrap in a
  chat message. Slugs are also less stable than day numbers if a chapter is ever retitled.
- **Trailing slashes everywhere.** Pages serves `path/index.html` for `path/`. Omitting the
  slash produces a redirect on some paths and a 404 on others.
- **Redirects from the source filenames.** Anyone who has the repository bookmarked will
  guess `/03-day-three-environments-and-builds/`. Emit a tiny meta-refresh page at each
  source-derived slug pointing at the canonical `/day/N/`. Cheap, and it means links in the
  raw Markdown on GitHub still work if someone copies them.
- **Section anchors are generated from the heading text and frozen.** Every `##` and every
  term `###` gets a stable slug (`#hands-on-task`, `#term-feature-flag`). These will be
  pasted into Slack messages and must not change when prose is edited. The term anchor is
  prefixed with `term-` precisely so that a term named `test` does not collide with a section
  named `Test`.

### 4.3 Navigation model

Three navigation layers, no more.

**Global header, persistent.** Program name, then: Days, Glossary, Progress, About. The Days
item opens a panel listing all 8 days plus setup, with a completion state dot on each. This
is the only place the full day list lives at small sizes.

**Day rail, on chapter pages, desktop only.** A left rail listing the ten `##` sections of the
current chapter, since every day chapter has exactly the same ten, in the same order. This
uniformity is the strongest structural asset in the corpus and the IA should exploit it: the
rail becomes a shape the learner recognises by day 3. Sections the learner has completed get
a check. On mobile the rail collapses to a sticky "jump to section" control.

**Sequential footer.** Previous day, next day, and a "what you need before this day" line
generated from the dependency graph in 2.2. The corpus is strictly linear and says so
(`README:36-37`, "Do not skip ahead"), so the site should make forward motion the default
action and make skipping possible but visibly discouraged.

**Deliberately not built:** breadcrumbs (the hierarchy is two levels deep), a mega-menu, and
a tag taxonomy. There are four term families named in the program brief, but the corpus does
not tag terms by family and retro-fitting a taxonomy over 110 terms is invented structure. The
day is the taxonomy.

### 4.4 Resuming mid-program

This is the central interaction of the whole site. The program takes 8 working days across at
least two calendar weeks, so **every visit after the first is a resume**, and the first-run
experience is the rare case.

The rule: **the site always knows the single next action, and the home page is that action.**

Resume state is computed, not stored as a cursor:

1. Find the highest day with any completion signal.
2. Within that day, find the first of the five per-day tasks (read, hands-on, conversation,
   written, check-in) that is not marked done. The five come straight from the README's own
   progress tracker columns (`README:82-92`).
3. Render the home page hero as: `Day 4, Getting It to Real Users, Safely. Next: the
   conversation task with your tech lead.` with a deep link to `/day/4/#conversation-task`.
4. If nothing is started, the hero is `Start with setup, 2 to 3 hours`.
5. If day 8 is complete, the hero becomes the "After the program" content from `README:147-154`.

Computing rather than storing means a learner who ticks things out of order, or who imports a
progress file from another device, always gets a sensible answer, and there is no cursor to
get out of sync with the checkboxes.

Two supporting affordances:

- **A "you last worked on this N days ago" line** when the gap exceeds three days, with a
  one-paragraph recap of the previous day generated from that chapter's
  `## By now you should be able to` list. The corpus already wrote the recap; it just needs
  surfacing.
- **Scroll position is not restored.** Restoring scroll inside a 2500-word chapter puts the
  learner somewhere they cannot orient. Deep-linking to a named section does the same job
  legibly.

### 4.5 The glossary and its relationship to the chapters

The glossary is generated, never hand-written. It is the strongest argument for keeping
Markdown as the source of truth (section 8), because a hand-maintained glossary of 110 terms
across 10 files will drift within one month, exactly as the README's core-terms column already
has (C-04).

**Extraction rule** (works on the corpus unmodified, per C-01): for each chapter, take every
`###` heading that appears between `## Terms introduced today` and the next `##`, and whose
text contains a backticked token. That yields the term name from the backticks, any qualifier
from the rest of the heading (`(Minimum Viable Product)`, or the dashed "light introduction"
suffix used at `03:40`), and the
three body paragraphs the corpus uses uniformly: **In plain words**, **Example**, **Why a
designer cares**.

**Data shape per term:**

```
{ id: "feature-flag",
  display: "feature flag",
  aliases: ["feature toggle"],          // from headings like `feature flag` (feature toggle)
  senses: [ { day: 4, file: "04-...md", plain: "...", example: "...", whyDesigner: "..." } ],
  collidesWith: ["flag"],               // curated, small list
  usedBeforeDefinedIn: [ ]              // computed, drives the T-07 chip
}
```

`senses` is an array because of T-02 and T-03: `dependency` and `repository` each have two
legitimate definitions on different days. One term, two senses, both shown, day-labelled.

**Glossary page behaviour:**

- Default view is alphabetical, all 110 terms, one line each: term plus the "In plain words"
  sentence only. Full detail expands in place; it does not navigate away.
- Filter by day, which doubles as "what should be in my glossary by day N", answering the
  question the day 8 table at `08:27-37` asks.
- Filter to "terms I have marked as confident", tied to progress state.
- Instant client-side search over term names, aliases, and definition text. 110 terms is far
  too small to justify a search index library; a linear scan over a 60KB JSON blob is faster
  than loading one.

**Relationship to chapters, in both directions:**

- **Chapter to glossary.** Inside a chapter body, the first occurrence of any glossary term in
  each `##` section becomes a link to `/glossary/#term-x`, rendered as a subtle dotted
  underline. Only the first occurrence per section, or the day 7 chapter becomes a field of
  blue. Terms inside code blocks are never linked.
- **Forward references get a different treatment.** A term used before its defining day
  (T-07 through T-11) renders with a distinct marker and a hover card reading "you will meet
  this properly on day 7". This converts the README's slightly false claim at `README:36`
  into an honest and useful signal.
- **Glossary to chapter.** Every term entry links back to the exact chapter section that
  defines it, and shows the day badge.

**Confusable pairs** get their own page because the corpus treats them as a first-class
teaching device three separate times (`05:418-420`, `06:358-361`, `08:142-146`) and because
the day 8 manager guidance explicitly says an empty confusion list is a **failure signal**
(`08:183-184`). The page carries the five pairs the corpus names, plus `design token` versus
`auth token` from T-09, each as a two-column comparison with a one-line disambiguation test.

**Personal glossary.** The program's real deliverable is `my-glossary.md`, written in the
learner's own words, never copied (`00:325-327`, `README:94-98`). The site must not replace
this. It should offer a per-term "my definition" field that saves locally and exports as
Markdown formatted exactly like the file the program asks for, so that the site assists the
artifact rather than substituting for it. If the site ever renders its own definition into
the learner's glossary, it has broken the program's central instruction.

---

## 5. The interactive learning layer

This is the point of the project, so the standard applied here is: **every feature names the
chapter and exercise it serves, and states what it does better than the text already does.**
A feature that cannot pass that test is not in this plan.

### 5.1 Progress tracking and completion state

**What exists in the corpus today.** `README.md:77-92` is a Markdown table with 45 empty
checkboxes across 9 rows and 5 columns. Every chapter also ends with a
`## By now you should be able to` checklist: 7 items in setup (`00:361-367`), 6 in each of
days 1 to 8. That is 45 tracker cells plus 55 self-assessment checkboxes, all of which are
inert text on GitHub, and all of which a learner would have to edit the repository to tick.

**What the feature does.**

Three tiers of state, and no more:

1. **Task completion, 5 per day, 41 total.** Read, hands-on, conversation, written, check-in,
   exactly matching the README's columns, with the two `n/a` cells for setup preserved
   (`README:84`). Rendered as a checkbox at the head of each corresponding `##` section, and
   aggregated on the day page and the home page.
2. **Capability self-assessment, 55 total.** The `## By now you should be able to` items,
   each with three states rather than two: not yet, shaky, confident. Two states force a lie;
   the whole program is built around noticing what you half-know, and `08:183` explicitly
   treats "no confusion" as a warning sign.
3. **Term confidence, 110 total.** One tap per glossary term, same three states, surfaced in
   the glossary filters and used to build the day 8 "confusion list" (`08:142-146`).

Everything a learner types into the site (see 5.2 and 5.4) is also stored, and everything
exports to a single JSON file and to a Markdown summary.

**Which chapters and exercises it applies to.** All of them. This is the only capability in
this plan with universal scope, which is why it ships first (section 9, phase 1).

**Why it beats reading the same text.** Three specific reasons, each grounded in the corpus:

- The program is 8 working days spread over 2+ calendar weeks with a hard linear dependency
  chain (2.2). The dominant failure is not misunderstanding, it is losing the thread over a
  weekend. A computed resume state (4.4) removes the re-orientation cost that currently falls
  entirely on the learner.
- `README:79-81` defines "genuinely done" as three things happening, and the day 8 assessment
  depends on the day 1 prediction and the day 3 diagram still existing. Tracking makes the
  program's own definition of done operational instead of aspirational.
- The three-state capability checklist creates a retrieval cue. Marking `Explain tech debt
  without the debt analogy` as "shaky" on day 2 and seeing it resurface on day 8 is a
  spaced-review mechanism the flat text cannot provide.

**Failure modes.**

| Failure | Consequence | Mitigation |
|---|---|---|
| Learner ticks everything to feel finished | Progress becomes meaningless and the day 8 self-assessment is worthless | Never gate content on completion. Ticks are private, unshared, and unscored. Add no streaks, no percentages on the home page, no celebration. The proof questions (`(proof question)` in all 8 chapters) stay with a human precisely because self-report is not evidence. |
| State is lost, see section 6 | Learner believes days of work vanished | Persistent, dismissible banner on first visit stating where progress is stored. Prominent export. Auto-prompt to export on completing each day. |
| Tracking becomes the product | Learner optimises the dashboard instead of doing the hands-on work | The `/progress/` page shows the export button and the confusion list, and nothing else quantitative. No score. |
| Two devices diverge | Silent partial loss on import | Import merges rather than replaces, taking the "more complete" value per field, and shows a diff summary before applying. |

### 5.2 In-page quizzes and self-checks

**Design constraint.** Every question must be answerable from the chapter it sits in, and must
target something the corpus already treats as a checkable fact. No invented content, no trivia.
The corpus is unusually rich in these because the manager check-in questions are already
written as assessments.

**Question types, in order of how much of the corpus they cover:**

1. **Discrimination pairs.** Two terms, one scenario, pick which applies. Directly serves the
   five collisions the program names (`05:418-420`, `06:358-361`, `08:142-146`). This is the
   highest-value type because the corpus itself says confusion between these pairs is the
   main risk.
2. **Compute and check.** A free-text or numeric answer with a checkable result.
3. **Classify.** Given an artifact (a status code, a version bump, a scenario), assign it to a
   category.
4. **Order.** Arrange steps into the correct sequence.
5. **Open prompt with a model answer.** The learner writes, then reveals a reference answer
   and self-grades. Not auto-scored, and honest about that.

**Concrete question set, mapped to chapter and exercise.** This is a specification, not an
illustration; a developer can build exactly these.

| Chapter | Anchored to | Type | Question |
|---|---|---|---|
| Setup | `00:355` "Common mistakes", `cd Practice` versus `cd practice` | Classify | Which of these four commands will fail on Linux, and why? |
| Setup | `00:359-367` By now you should be able to | Open prompt | Explain what WSL is in one sentence. Reveal shows `00:69-71`. |
| Day 1 | `01:245` written exercise, "the real test of today" | Discrimination | Three statements about a partner policy list. Label each as requirement, ticket, or acceptance criterion. |
| Day 1 | `01:262` proof question, edge cases | Classify | Six scenarios; mark which are edge cases and which are happy path. |
| Day 1 | `01:150-153` MVP | Discrimination | Four releases described. Which are MVPs by the chapter's own test ("can you name what you are trying to learn?") |
| Day 2 | `02:283` By now you should be able to, and `02:117-119` | Compute | 99.5% uptime is how many hours of downtime per month? Accepts a range, shows the working, links `uptime.is` per `02:293`. This is the single cleanest checkable fact in the entire corpus. |
| Day 2 | `02:132-136` tech debt | Discrimination | Five statements. Which are tech debt, which are a deliberate constraint, which are a third-party limitation? Mirrors the exact question `02:219-220` asks the learner to formulate. |
| Day 2 | `02:44-66` multi-tenant and tenant | Classify | Given a settings screen, is this setting at tenant level, user level, or system level? Serves `02:63-66`. |
| Day 3 | `03:392` check-in question 4 | Classify | Six changes to a design system. Which are MAJOR, MINOR, or PATCH? Uses the chapter's own example at `03:188` ("renaming a token is major; adding one is minor"). |
| Day 3 | `03:320` step 6 question 4 | Discrimination | Six items. Source code or build artifact? |
| Day 3 | `03:390` check-in question 2 | Order | Put source code, build, artifact, deploy, environment in pipeline order. |
| Day 4 | `04:350` By now you should be able to | Discrimination | Six statements about a Wednesday deploy and a Sunday launch. Deploy or release? Serves the chapter's stated most-important distinction (`04:18`). |
| Day 4 | `04:351` | Classify | Three rollout descriptions. Canary, percentage rollout, or blue-green? |
| Day 4 | `04:130` revert versus rollback, forward-linked from day 6 | Discrimination | Deferred to day 6 so both halves are defined. |
| Day 5 | `05:440` check-in question 3 | Discrimination | `git add` or `git commit`? Four descriptions. |
| Day 5 | `05:418-420` word collisions | Discrimination | Six sentences containing the word "staging". Which mean the git index and which mean the environment? |
| Day 5 | `05:415-416` written exercise 2 | Order | Arrange eight commands into the correct order from starting work to visible on GitHub. The corpus asks for exactly this "from memory first, then check", so the quiz is the check. |
| Day 6 | `06:358-361` written exercise 3 | Discrimination | pull versus pull request; merge versus merge request; revert versus rollback. Three pairs, three scenarios each. |
| Day 6 | `06:96-110` conflict markers | Classify | Given a conflicted file, which lines came from your branch and which from main? Fixes the F-05 orientation confusion by drilling the rule instead of the example. |
| Day 6 | `06:151-152` CI checks | Compute | A merge request has 4 green checks and 1 red. Can it merge? Why not? |
| Day 7 | `07:361-364` written exercise 2, the status code table | Classify | For each of 400, 401, 403, 404, 429, 500, 503: whose fault, and what should the primary action on the error screen be? This is the highest-value quiz in the program, because the corpus explicitly says the resulting table is "directly reusable in real design work". |
| Day 7 | `07:102-104` HTTP methods | Discrimination | Which of these actions is safe to repeat? Connects to the disabled-submit-button point the chapter makes. |
| Day 7 | `07:135-136` JSON | Compute | Given a JSON response, type the value at `holder.name`. Free text, exact match. Serves "find any value inside a JSON response" (`07:397`). |
| Day 8 | `08:142-146` confusion list | Open prompt | All five confusable pairs, in one pass, from memory. Generates the learner's confusion list as an export. |
| Day 8 | `08:188-194` manager's post-presentation questions | Open prompt | The four "walk me backwards" questions, presented as writing prompts with no model answer, because there is not one. |

That is 25 self-checks, between 2 and 4 per day, which fits inside each chapter's existing
buffer time (`01:255`, `02:264`, and so on) without inflating the day.

**Why it beats reading the same text.** The retrieval effect is the mechanism, and the corpus
is already built on it: every chapter ends with a check-in whose stated purpose is "to catch a
term that was memorized instead of understood" (`README:105-106`). But that check happens once
a day, with a human, at the end. An in-page discrimination question fires at the moment of
first exposure, when the confusion is cheap to fix. The specific gain is on the collision pairs:
reading "pull is not pull request" produces recognition, being forced to classify six sentences
produces discrimination, and discrimination is what the day 8 assessment actually tests.

**Failure modes.**

| Failure | Consequence | Mitigation |
|---|---|---|
| Multiple choice teaches the shape of the question, not the concept | Learner scores well and understands nothing | Prefer discrimination and free-text over 4-option multiple choice. Where options are used, no fewer than 5 and every distractor is a real confusion drawn from the audit in section 3, not filler. |
| Quizzes displace the hands-on and conversation work | The program's core is hollowed out | Quizzes are never the day's completion criterion. The day's five task checkboxes do not include "quizzes". Cap at 4 per chapter. |
| Auto-grading an open prompt | False confidence, or worse, a wrong "correct" | Open prompts are never scored. Reveal-and-self-grade only, and the UI says so. No LLM grading; the site is static and must stay so. |
| The 25 questions rot when the chapters are edited | Silent contradictions between quiz and text | Every question stores the file and line range it derives from. A CI check fails the build if a cited line range no longer contains the cited anchor text. |

### 5.3 Live editable code, form 1: the simulated terminal

**Which chapters and exercises this serves, precisely.**

| Chapter | Exercise | Coverage |
|---|---|---|
| Setup | `00:207-281` Part 3, the six commands | **Full.** `pwd`, `ls`, `ls -la`, `mkdir`, `cd`, `cd ..`, `touch`, `cat`, plus Tab completion and Up-arrow history. |
| Setup | `00:347-355` Common mistakes table | **Full.** Case sensitivity (`cd Practice` versus `cd practice`) and `command not found` are reproducible in the sandbox, which is better than reading a table about them. |
| Day 3 | `03:206-338` the build exercise | **None, and deliberately.** See "what is out of scope" below. |
| Day 5 | `05:203-348` steps 1 to 6, `git config` through branching | **Full.** This is the primary target of the whole sandbox. |
| Day 5 | `05:349-390` step 7, push to real GitHub with a PAT | **None.** Stays real. |
| Day 6 | `06:233-318` steps 3 to 5, cause and resolve a merge conflict | **Full for the local git half** (`git switch`, `git merge main`, edit the file, `git add`, `git commit`). The GitHub PR half stays real. |

**What it does.** A terminal emulator in the page, backed by an in-memory filesystem and an
in-memory git model. No network, no server, no WebAssembly Linux. It exists to make the
seventeen git commands of day 5 and day 6 repeatable and undoable, which the real terminal is
not.

**Supported commands, exhaustively.** Anything not on this list is unsupported, and the plan
for unsupported input is specified below. The list is derived directly from the command
inventory in 2.4, plus the small set needed to recover from mistakes.

*Shell and filesystem:*

```
pwd
ls [-a] [-l] [-la] [path]
cd [path | .. | ~ | -]
mkdir [-p] <dir>
touch <file>
cat <file>
echo <text> [> file | >> file]
rm [-r] [-f] <path>
cp [-r] <src> <dst>
mv <src> <dst>
head [-n N] [-c N] <file>
clear
history
```

*Git:*

```
git config --global user.name "<name>"
git config --global user.email "<email>"
git config --global --list
git init
git status
git add <path> | git add .
git commit -m "<message>"
git log [--oneline]
git diff
git branch [-M <name>]
git switch <branch> | git switch -c <branch>
git checkout <branch> | git checkout -b <branch>     (alias of switch, taught as such)
git merge <branch>
git remote add origin <url>
git remote -v
git push [-u origin <branch>]
git pull
git revert <hash>
git clone <url>
```

That is 13 shell commands and 18 git forms. Everything the corpus asks a learner to type on
day 5 and day 6 is in that list, with three additions (`git revert` for the day 6 term at
`06:126`, `echo` for creating file content without an editor, and `git remote -v` for
confirming step 7).

**A note on the editor.** Days 5 and 6 repeatedly say "Open `src/App.jsx` in VS Code and change
a line". The sandbox cannot open VS Code. It ships a minimal two-pane layout: terminal on one
side, a plain textarea file editor on the other, with a file list. Editing a file in the pane
marks it modified in the git model exactly as an external editor would. This is the only
honest substitute, and it must be visually distinct from a real editor so the learner does not
form the wrong mental model.

**Unsupported commands: three distinct responses, never a generic error.**

1. **Known but deliberately out of scope** (`npm`, `node`, `sudo`, `apt`, `curl`, `code`,
   `vim`, `nano`, `wsl`, `du`, `ssh`). Response:

   ```
   npm: not simulated here.
   This sandbox has no network and no Node. `npm install` is real work
   for day 3, step 3, in your own terminal.
   -> Open day 3, step 3
   ```

   Never fake success. A sandbox that pretends `npm install` worked teaches the learner that
   the sandbox is lying, and they will stop trusting the git output too.

2. **Supported command, unsupported flag or argument** (`ls -R`, `git rebase`,
   `git commit` with no `-m`). Response names the supported forms:

   ```
   git commit: only `git commit -m "message"` is supported here.
   ```

   `git commit` with no `-m` opening an editor is exactly the trap that strands beginners in
   `vim`, and refusing it with a clear message is better teaching than reproducing the trap.

3. **Genuinely unknown token.** Reproduce bash verbatim, because the exact string is taught in
   the setup chapter's Common mistakes table at `00:353`:

   ```
   bash: gti: command not found
   ```

   A learner who mistypes `gti` should see the same thing they will see in their real
   terminal.

**Filesystem model.**

A single plain JavaScript object, serialisable to JSON, held in memory and checkpointed to
local storage per exercise:

```
node := { type: "dir",  name, children: { name -> node } }
      | { type: "file", name, content: string }

state := { root: node, cwd: "/home/learner", env: { HOME: "/home/learner" } }
```

- Root is `/`. Home is `/home/learner`, and `~` expands to it, so `pwd` returns
  `/home/learner` exactly as `00:217` promises.
- Path resolution handles absolute, relative, `.`, `..`, `~`, and `-` (previous directory).
- **Case-sensitive**, on purpose, because `00:355` teaches that `cd Practice` fails where
  `cd practice` works, and a case-insensitive sandbox would silently contradict the chapter.
- Hidden files are any name starting with `.`, shown only under `-a`, because `00:232-234`
  teaches this and promises "you will meet an important one on day 5", which is `.gitignore`.
- Each exercise starts from a named seed. The day 5 seed is a pre-populated `build-demo`
  directory containing the files a Vite React scaffold produces (`index.html`,
  `package.json`, `vite.config.js`, `.gitignore` containing `node_modules`, `src/App.jsx`,
  `src/main.jsx`), plus a `node_modules` directory holding a single placeholder file. That
  seed exists so `git status` can demonstrate the `.gitignore` lesson at `05:243-250` without
  the learner having run `npm install`.

**Git model.**

Not a git implementation. A model of git sufficient to make days 5 and 6 true.

```
repo := {
  initialized: bool,
  root: "/home/learner/dev-vocab/build-demo",
  config: { "user.name": ..., "user.email": ... },
  HEAD: { type: "branch", name: "main" } | { type: "detached", commit: hash },
  branches:  { name -> commitHash },
  commits:   { hash -> { parents: [hash], message, author, timestamp,
                         tree: { path -> content } } },
  index:     { path -> content },          // the staging area, day 5 term
  ignore:    [ glob ],                     // parsed from .gitignore
  remotes:   { origin: { url, branches: { name -> commitHash } } },
  mergeState: null | { incoming: branch, conflicts: [path] }
}
```

Design decisions and their justifications:

- **Commits store a full snapshot of tracked file contents, not deltas.** These repositories
  hold under 20 small files and under 10 commits. A snapshot model makes `git switch` a
  genuine tree replacement, which means the day 5 step 6 moment, where the learner switches
  branches and watches their heading disappear and reappear (`05:326-344`), is really
  happening rather than being narrated. The chapter calls that moment "the important moment"
  and asks the learner to "sit with this for a minute". It must not be faked.
- **Hashes** are 7 hex characters from an FNV-1a hash of the commit's content plus timestamp.
  Not real SHA-1. They only need to be short, stable, unique within a session, and
  copy-pasteable into `git revert`.
- **`git status`** computes three sets by comparing `HEAD.tree`, `index`, and the live
  filesystem, then filters by `ignore`. Untracked files render red, staged files green,
  matching what `05:240` and `05:259` tell the learner to expect.
- **`git diff`** is a line-level diff of filesystem versus index, rendered with `-` and `+`
  prefixes and colour, matching `05:280-282`.
- **Merging** is the one genuinely hard part, and it only needs to handle the day 6 case.
  Algorithm: for each file, compute the set of line indices changed on each side relative to
  the merge base. If the sets are disjoint, apply both. If they intersect, write conflict
  markers into the working file in the exact format at `06:100-106`, add the path to
  `mergeState.conflicts`, and print the exact three-line output at `06:269-273`. Marker
  orientation follows the F-05 rule: `<<<<<<< HEAD` is where you are, `>>>>>>> <branch>` is
  what you are pulling in.
- **Committing with markers still present is allowed**, because real git allows it and because
  `06:108-110` explicitly tells the learner that shipping unresolved markers "does happen".
  The sandbox permits it and then flags it in the exercise checker, which teaches the lesson
  far better than preventing it would.
- **`git push`** writes to `remotes.origin.branches` and unlocks a static mock "repository
  page" panel showing branches and commit messages. It is labelled **Simulated GitHub** in
  plain language, with a link to the real day 5 step 7. Never dressed up as github.com.
- **`git clone`** works only for a small set of canned URLs used in worked examples, and
  otherwise reports that the sandbox has no network.

**Why it beats reading the same text.** Three reasons specific to this corpus:

- Day 5 and day 6 are the only chapters where the learner runs commands that **change state
  they cannot easily inspect**. The `.git` folder is invisible, and the chapter has to resort
  to "sit with this for a minute" (`05:341`) because there is nothing to show. The sandbox can
  render the branch pointer, the index, and the commit graph live beside the terminal while
  the learner types. That visualisation is the actual pedagogical gain, not the terminal.
- The conflict exercise (`06:233-302`) is the corpus's own "most instructive twenty minutes of
  the week", and it is also the most fragile: it requires two branches in a specific state, and
  a learner who mistypes recovers by reading `ohshitgit.com` (`05:457`) rather than by learning
  anything. In the sandbox, reset is one button and the learner can cause the conflict five
  times.
- The setup chapter's six commands (`00:207-281`) are currently gated behind a 2-to-3-hour
  WSL2 install that `00:22-24` admits corporate IT may block outright. A browser sandbox lets
  someone start learning on minute one and decide the install is worth it, rather than
  bouncing at the first hurdle. For a public open-source site this is the difference between a
  visitor and a learner.

**Failure modes.**

| Failure | Consequence | Mitigation |
|---|---|---|
| The learner believes they have "done day 5" without touching a real terminal | The program's central promise, that a designer stops being afraid of the terminal, is not delivered | The sandbox is framed as a rehearsal space, never as the exercise. The day 5 task checkbox is only satisfiable by the real work: the proof question at `05:437` asks for a link to a real GitHub repository, which the sandbox cannot produce. Keep it that way. |
| Simulation diverges from real git and teaches something false | Worse than no sandbox; the learner confidently does the wrong thing in front of an engineer | Constrain scope hard: 18 git forms, no rebase, no stash, no cherry-pick, no detached HEAD workflows. Every simulated output is copied from real git's actual wording. A test suite runs the day 5 and day 6 command sequences against the model and asserts the exact output strings the chapters promise. |
| Scope creep into a real Linux (WebAssembly, container-in-browser) | One maintainer, unmaintainable, megabytes of payload | Explicitly out of scope for all versions. The command list above is a contract, not a starting point. |
| Learner gets stuck in the sandbox with no escape | Frustration at the one place designed to be safe | Always-visible Reset, plus `help` listing every supported command, plus a "show me the answer" that types the correct command for them. |

**What is deliberately not simulated, and why.** Day 3's build exercise (`03:206-338`) is not
simulated. It is tempting, because a fake `npm install` and a fake `npm run build` are easy to
render. It would also destroy the lesson. The entire point of `03:255-262` is that the learner
runs `du -sh node_modules`, sees a real 100 to 300 MB for an app that does nothing, and is told
to "sit with that number for a second". A simulated number is a claim in a textbox. The same
applies to `03:308`, where the learner is told to look at real minified output; a fabricated
wall of characters proves nothing about what a build does. Day 3 stays real.

### 5.4 Live editable code, form 2: the API request sandbox

**Which chapters and exercises this serves, precisely.**

| Chapter | Exercise | Coverage |
|---|---|---|
| Day 7 | `07:239-256` step 1, `curl https://api.github.com/users/octocat` | **Full.** Same endpoint, real request, real response. |
| Day 7 | `07:258-276` step 2, `curl -i`, status codes, headers, a deliberate 404 | **Full**, and better: response headers are hard to read in a terminal and easy to read in a table. |
| Day 7 | `07:278-308` step 3, Postman against Open-Meteo | **Full**, and removes the Postman account requirement from `00:298-303` as a hard prerequisite. |
| Day 7 | `07:309-334` step 4, DevTools on the learner's own product | **None.** Stays real. |
| Day 4 | `04:168` alert thresholds, `07:170-178` latency | **Partial.** The sandbox measures and displays real round-trip time, which makes `latency` a number the learner produced rather than a definition they read. |

**The endpoint choice, with evidence.**

Two endpoints, both already used by the curriculum, both verified by direct request while
writing this plan.

**Primary: Open-Meteo forecast API.**
`https://api.open-meteo.com/v1/forecast?latitude=35.69&longitude=51.39&daily=temperature_2m_max&timezone=auto`

Verified facts:

- Returns **HTTP 200** with a JSON body.
- Sends `access-control-allow-origin: *`, `access-control-allow-methods: GET, POST, OPTIONS`,
  and `access-control-max-age: 600`. Confirmed with an `Origin: https://example.github.io`
  request header, which is the origin class a GitHub Pages site will actually send. **A
  browser-based sandbox on GitHub Pages can call it directly with `fetch`, with no proxy and
  no backend.** This is the single non-negotiable requirement and most public APIs fail it.
- Requires **no API key, no token, no account, no sign-up** for non-commercial use. Nothing to
  leak in a public repository, and nothing for a maintainer to rotate.
- Returns a **genuine HTTP 400 with a readable JSON error** for a bad parameter value, which
  is what day 7's "break it deliberately" step needs. Verified:
  `daily=temperature_2m_maxx` returns 400 and
  `{"error":true,"reason":"Data corrupted at path ''. Cannot initialize ForecastVariableDaily from invalid String value temperature_2m_maxx."}`.
  Also verified: `latitude=999` returns 400 with
  `Latitude must be in range of -90 to 90°. Given: 999.0.`
- The response has **structural depth worth teaching**: nested objects, parallel arrays, and a
  `_units` sibling object, which is exactly the shape day 7's exercise 3 exploits when it asks
  the learner to say what a forecast screen could and could not show (`07:305-308`).
- **It is already the endpoint the curriculum uses** (`07:284`), and its docs are already a
  listed resource (`07:408`). Choosing it means the sandbox rehearses the exercise rather than
  replacing it with something else.

**Secondary: GitHub REST users endpoint.** `https://api.github.com/users/octocat`

Verified facts:

- Returns **HTTP 200**, sends `access-control-allow-origin: *`, and critically sends
  `access-control-expose-headers` including `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and
  `X-RateLimit-Reset`. Confirmed live values: `x-ratelimit-limit: 60`,
  `x-ratelimit-remaining: 58`.
- Unauthenticated requests are capped at **60 per hour per IP**, and exceeding it returns
  **403** with a rate-limit body.
- `https://api.github.com/users/thisuserdefinitelydoesnotexist99999` returns a real **404**
  with a JSON message, which is exactly step 2's exercise.

That combination teaches four day 7 terms with one endpoint that the curriculum already uses:
`status code` (200 and 404), `header`, `rate limit` (`07:222-230`, including the chapter's own
note that exceeding it produces a 429-class response), and `endpoint`. The exposed rate-limit
headers are unusual and pedagogically valuable: the learner can watch `X-RateLimit-Remaining`
decrement with each send, which makes an abstract term concrete in about four clicks.

**Why not others.** `jsonplaceholder.typicode.com` was checked and does send CORS headers, but
its data is meaningless filler, it cannot demonstrate a real error, and it has no rate limit to
observe. Anything requiring a key is disqualified outright: a key in a public static site is a
key in the repository, and rotating it is unpaid work for a solo maintainer forever.

**What it does.**

A request builder, not a Postman clone:

- Method selector limited to `GET`, `POST`, `PUT`, `PATCH`, `DELETE`. Only `GET` actually
  sends, since neither endpoint accepts writes from an anonymous browser. Selecting a
  non-`GET` method shows what the request would look like and explains why the sandbox will
  not send it, which serves the `07:102-104` lesson about which methods are safe to repeat far
  better than a fake success would.
- A query-parameter table, mirroring Postman's Params tab that `07:292` tells the learner to
  look at. Editing the table rewrites the URL and editing the URL rewrites the table.
- Presets for every request the chapter names, plus a "use my location" preset so P-04's
  Tehran and Mashhad coordinates stay in the text while the learner can also see their own.
- Response pane with four tabs matching what DevTools shows at `07:315-321`, since step 4 asks
  the learner to use those exact panes: **Body** (JSON tree, collapsible, with a copy-path
  action), **Headers** (table), **Status** (the code, its class, and one line on what it means
  for a designer, taken from `07:108-118`), and **Timing** (round-trip milliseconds).
- A **send-five-times** button that reports min, median, and max latency, because `07:298`
  asks the learner to send the same request five times and write down the range. Automating
  the tedium while keeping the observation.
- A **copy as curl** action, so the browser exercise hands the learner the exact command line
  from `07:240`, closing the loop back to the real terminal instead of replacing it.

**Why it beats reading the same text.** The chapter's own claim is that reading a JSON response
is "a superpower during design: you stop guessing whether a field exists" (`07:135-136`). That
claim is only true if the learner has actually looked. Today the exercise requires a Postman
account and install (`00:298-303`) before a single request is sent, and Postman's interface is
built for engineers doing engineering work, not for someone meeting the word `endpoint` for the
first time. Moving first contact into the page removes a 20-minute install from the critical
path and lets the learner send a request within seconds of reading the definition. The latency
measurement is the second gain: `07:176-178` tells the designer to "ask for real latency numbers
before designing a loading strategy", and a learner who has watched the same request vary between
80ms and 400ms holds that advice differently.

**Failure modes.**

| Failure | Consequence | Mitigation |
|---|---|---|
| Open-Meteo changes its API, adds a key requirement, or drops the wildcard CORS header | Day 7's centrepiece breaks silently for every visitor | A scheduled GitHub Action runs the exact sandbox requests weekly and opens an issue on any non-200 or missing `access-control-allow-origin`. Ship a bundled canned response so the sandbox degrades to a clearly-labelled offline mode rather than to a spinner. |
| GitHub's 60-per-hour limit is exhausted, especially behind a shared corporate NAT | Learner sees 403s and thinks they broke it | Detect the rate-limit response specifically and render it as the intended lesson, not as an error: "you just hit a rate limit, which is the term at day 7. Here is the header that told you." Make Open-Meteo the default so GitHub is only hit when the learner chooses it. |
| The learner is on a corporate network that blocks both hosts | Sandbox is dead | Detect failed `fetch` and fall back to the bundled canned responses with a visible banner. Never show a bare spinner. |
| The sandbox becomes a general HTTP client and someone uses the site to probe arbitrary hosts | The project acquires an abuse surface it cannot police | Hard allow-list of two hosts, enforced in code, with the arbitrary-URL field disabled and a note explaining why. This is a static site with no server, so an allow-list is the only control available and it must be real. |
| Learner concludes they have "done APIs" and skips step 4 | The highest-value exercise in day 7, inspecting their own product, gets skipped | Step 4 is a separate task checkbox with its own proof question (`07:386-387` asks which screen they inspected and which field the API returns that the product does not display). The sandbox cannot answer that question. |

### 5.5 Live editable code, form 3: the embedded HTML/CSS/JS editor

**Which chapters and exercises this serves, precisely.**

| Chapter | Exercise | Coverage |
|---|---|---|
| Day 4 | `04:213-250` step 1, build a feature flag | **Full, in a rewritten form.** The corpus does this in JSX inside a Vite React project. In the editor it becomes plain HTML and JS, no build step, no framework. |
| Day 4 | `04:246-250` the two written questions about what is in the shipped code when a flag is off | **Better than the original.** A "view built output" toggle shows the learner both branches of the flag sitting in the source they just shipped, which is the exact point of question 1. |
| Day 3 | `03:314-320` step 6, compare input and output | **Partial only.** A minify-preview toggle illustrates the idea. The real `du -sh` and real `dist` inspection stay on day 3. |
| Day 7 | `07:135-136` reading JSON | **Full.** A small exercise where the learner writes the expression that pulls `holder.name` out of the day 7 example object and sees the value render. |
| Day 6 | `06:96-118` conflict markers | **Support role.** The conflicted file from the terminal sandbox opens in the same editor component for resolution, so the learner edits and removes markers in a real text field rather than in a simulated `code` command. |

**What it does.** Three panes, HTML, CSS, JS, plus a sandboxed `<iframe>` preview with
`sandbox="allow-scripts"` and a `srcdoc` assembled from the three panes, debounced. No
bundler, no transpiler, no npm, no module resolution. If an exercise needs React, that
exercise does not belong in this editor.

**The feature flag exercise, respecified.** The corpus asks the learner to add
`const FEATURES = { newGreeting: false }` and a ternary in JSX (`04:225-238`). Rewritten for
the editor, in plain JS:

```
HTML:  <h1 id="greeting"></h1>
JS:    const FEATURES = { newGreeting: false };
       document.getElementById("greeting").textContent =
         FEATURES.newGreeting ? "Welcome back" : "Hello";
```

Same lesson, same two states, no React, no build. Then a **Flag panel** above the editor with
a real toggle switch, wired to `FEATURES.newGreeting`. Flipping it re-renders the preview
instantly. That toggle is the thing the chapter is actually describing when it says real flags
"are configured remotely rather than in the file" (`04:241-243`), and it is the part the
current file-editing exercise cannot show: the learner sees the value change from outside the
code, without the code changing. A designer who has flipped that switch understands why "ship
it behind a flag" is a sentence that gets risky designs approved (`04:104-106`).

**Why it beats reading the same text.** Day 4's hands-on step is currently the weakest exercise
in the program relative to its importance. The chapter calls feature flags "the most useful
term on this list for a designer" (`04:103`), and then the exercise is to edit `false` to
`true` in a file and look at a browser tab. The gain from the editor is not that it is easier;
it is that the flag becomes **external to the code**, which is the entire concept. Everything
else in the editor is secondary and should be judged by whether it earns its place, not
included because an editor exists.

**Failure modes.**

| Failure | Consequence | Mitigation |
|---|---|---|
| The editor drifts toward being a general playground | Unbounded scope for a solo maintainer, and a site that teaches JavaScript, which this program explicitly is not (`README:7-9`) | Exactly four exercises, listed above. The component takes fixed starter code and a fixed task. No blank editor anywhere on the site. No sharing, no saved snippets, no gallery. |
| The learner thinks they are learning to code | Directly contradicts the program's premise and wastes the learner's time | Every editor instance carries the same one-line frame: "you are not learning to write this. You are learning to recognise what it does." |
| Untrusted code execution | A visitor's snippet does something hostile to another visitor | Nothing is shared or persisted server-side, there is no server, and the preview runs in a sandboxed iframe without `allow-same-origin`. The blast radius is the author's own tab. |
| The plain-JS rewrite diverges from the JSX in `04:225-238` | Learner reads one thing and does another | Show both. The editor is the plain-JS version; a collapsed panel beside it shows the original JSX with a note that the idea is identical and the syntax is React's. The learner will meet JSX in the real repository, so seeing both is a gain rather than a compromise. |

### 5.6 What must stay real, and why forcing it into the browser would weaken the program

This section is the most important constraint in this plan. The corpus is not a reading course
with exercises attached; it is a program of real work in a real workplace, and the site's job
is to support that, not to absorb it.

**All seven conversation tasks stay real.** `01:216-231` (PM), `02:224-238` (manager or tech
lead), `03:343-358` (frontend developer), `04:300-312` (tech lead), `05:392-405` (any
developer), `06:334-346` (frontend developer), `07:336-353` (backend developer), plus the day
8 presentation (`08:120-131`).

Why they cannot move: the questions are not questions with answers. They are questions with
**answers about this specific team**. "Which of our third-party dependencies fails most often,
and what does the user see when it does?" (`02:236-237`) has no general answer, and a simulated
one would be a fabrication. More importantly, the program's stated purpose is social, not
informational: `README:116-118` says the point is "that being confused in front of you is safe,
so that she is not confused silently in front of engineers for the next two years". A chatbot
that answers "what is the worst thing that has ever happened to you with git?" (`05:403`)
removes the only exercise in the program that builds a relationship with a colleague, and that
relationship is the actual deliverable. The site's contribution is a preparation card:
printable, with the exact questions, a place to record answers, and a nudge to book the time.
Nothing more.

**The manager check-ins and all eight proof questions stay real.** The proof question in each
chapter exists because self-report is worthless: `README:110-112` instructs the manager to ask
one question the learner can only answer if they actually did the work, and to declare the day
unfinished otherwise. Day 5's proof question asks for a link to a real GitHub repository
(`05:437`). Day 7's asks which of the learner's own product's screens they inspected
(`07:386`). No browser feature can verify either. Auto-grading them would replace a working
verification mechanism with a broken one.

**The real installs stay real: WSL2, VS Code, Node.** The 2-to-3-hour setup (`00:1-8`) is
front-loaded pain with a purpose. `00:41-43` names it: "You do not need to be fast in it. You
need to stop being afraid of it." A learner who has only ever used a simulated terminal has not
stopped being afraid; they have been protected from it. The sandbox exists so they arrive at
the real terminal already knowing what to type, which is a different thing from replacing it.

**Day 3's build exercise stays real,** for the `du -sh node_modules` and minified-output reasons
given in 5.3.

**Day 5 step 7 and day 6 steps 1, 2, and 5 stay real.** Pushing to github.com, generating a
personal access token, opening a pull request, commenting on line 34 of a diff, and clicking
Merge. `06:227-231` is explicit that the point is being able to comment on the exact line
rather than saying "the spacing looks off" in a chat channel. That is a claim about a real tool
that the learner's colleagues really use, and a mock GitHub would teach the interface of a site
that does not exist.

**The three observation tasks stay real** where a team exists: `04:279-291` (the team's real
pipeline and monitoring dashboard), `06:320-332` (real merge requests), `07:309-334` (DevTools
on the learner's own product). For public solo learners these get the P-03 fallbacks, which are
clearly labelled as substitutes, not equivalents. `07:309-334` in particular is called "one of
the highest-value habits a product designer can have" (`07:333`) and there is no substitute for
doing it on a product you actually work on.

**The written artifacts stay in the learner's own files.** `my-glossary.md`, the day 1
prediction, the day 8 narrative and map. `00:325-327` says "Never copy the definitions from
this program", and a site that offers a text field pre-filled with the program's own definition
is inviting exactly that. The site assists with structure and export, and never with content.

The general rule, stated once: **simulate the mechanics, never the relationships and never the
evidence.** Git branching is mechanics and belongs in the browser. An engineer's worst git
story is a relationship. A link to your own pushed repository is evidence. The first can be
faithfully modelled; the other two cannot be modelled at all, only counterfeited.

---

## 6. Where learner state lives

**Decision: `localStorage`, one versioned key, no backend, no accounts, no cookies, no
third-party analytics.**

GitHub Pages serves static files. Adding a backend would mean a second host, a second bill, a
privacy policy, a data-deletion process, and an auth system, for a project that must remain
maintainable by one person. Everything in section 5 works without one. The decision is not a
compromise forced by the host; it is the correct decision for this project independently, and
the host makes it easy.

**Shape.**

```
key:   "speaking-engineering:v1"
value: {
  schemaVersion: 1,
  mode: "team" | "solo",                  // per P-05
  startedAt, lastActiveAt,
  tasks:       { "day3.handson": "done", "day3.conversation": "todo", ... },   // 41
  capability:  { "day3.c2": "shaky", ... },                                    // 55
  terms:       { "feature-flag": "confident", ... },                           // 110
  answers:     { "day1.prediction": "...", "day7.statusTable": {...} },
  teamLinks:   { "ticketTracker": "https://...", "pipeline": "https://..." },  // per P-03
  sandbox:     { "day5.fsSnapshot": {...} }
}
```

One key, not thirty, so export, import, wipe, and migration are each a single operation.
`schemaVersion` is present from day one because the alternative is discovering in phase 4 that
existing learners' data cannot be read, which is unrecoverable when the data lives only on their
machine.

**Storage budget.** Everything except sandbox snapshots is well under 100KB. Sandbox filesystem
snapshots are the only thing that could grow, so they are capped: one snapshot per exercise,
pruned when the exercise is reset, and excluded from export by default.

**Why not the alternatives:**

| Option | Rejected because |
|---|---|
| `sessionStorage` | Cleared when the tab closes. The program runs over two weeks. |
| Cookies | Sent on every request for no benefit, size-limited, and trigger consent obligations in some jurisdictions for zero gain. |
| IndexedDB | Correct if there were megabytes of data or a need for structured queries. There are neither. It costs async complexity everywhere in exchange for headroom the project will not use. |
| URL-encoded state | A resume link would be enormous and unshareable, and it fails the moment the learner types the bare domain. |
| GitHub OAuth against a Gist | Technically possible with no backend, but it demands an OAuth app, a token in the browser, and a sign-in wall on a site for people who just made their first GitHub account yesterday. The cost is paid by every learner; the benefit reaches the few with two devices. |

**The consequences, stated honestly.** These are not caveats to bury; the site must say them
out loud, because the alternative is a learner losing eight days of self-assessment and
concluding the site is broken.

1. **Progress does not follow the learner across devices.** Start on the work laptop, open it
   on a home machine, and the site shows a fresh program. There is no sync and there will not
   be one.
2. **Progress does not survive clearing browsing data.** "Clear cookies and site data",
   most privacy cleaners, and some corporate endpoint-management policies wipe `localStorage`
   along with everything else. The learner will not connect the two events.
3. **Private and incognito windows keep nothing.** State is discarded when the window closes,
   with no warning.
4. **Progress is per-browser, not per-person.** Chrome and Edge on the same machine are two
   separate learners as far as the site is concerned. This will bite anyone who follows a link
   from Slack into a different default browser.
5. **Progress is per-origin.** A fork published to a different `github.io` subdomain starts
   empty, and moving the site to a custom domain later orphans everyone's existing state.
6. **Safari caps `localStorage` lifetime.** Under Intelligent Tracking Prevention, script-written
   local storage on a site with no user interaction history can be evicted after roughly seven
   days of no visits. A learner who takes a two-week break may return to nothing. This is
   platform behaviour and cannot be worked around without a backend.
7. **Nothing is backed up and nothing is recoverable.** No support channel can restore it,
   because nobody else ever had it.

**Mitigations, all of which are real work that must be in the build plan:**

- A first-visit notice, dismissible once and then permanently available from `/progress/`,
  stating in one sentence that progress is stored in this browser only.
- **Export** to a single `.json` file from `/progress/`, always one click away.
- **Auto-prompt to export** on completing each day, at the moment the learner feels the most
  investment. Eight natural checkpoints, no nagging in between.
- **Import** merges rather than overwrites, showing a summary of what changed before applying.
- A **Markdown export** that produces the confusion list and the personal glossary in the exact
  format `08:137-148` asks for, so that even total loss of local state leaves the learner
  holding the artifact the program actually cares about.
- If the site is ever moved to a custom domain, ship a one-time migration page on the old
  origin that exports and hands over the file. Plan for this now; it is impossible to retrofit
  after the old origin is gone.

**Custom domain: do not use one.** Stay on `<user>.github.io/<repo>/` permanently. A custom
domain adds DNS to the maintenance surface, adds a renewal that will eventually lapse, and
orphans all learner state on the day it changes. The URL is not the product.

---

## 7. Tech stack

### 7.1 Constraints being scored against

1. **Deployability to GitHub Pages.** Static output, correct handling of the `/<repo>/` path
   prefix, no server.
2. **Build-step burden** for the maintainer on an ordinary day, meaning: fix a typo, add a
   term, publish.
3. **Support for the three sandboxes** in section 5: a stateful terminal emulator, a `fetch`
   client, and a sandboxed iframe editor. All three are stateful client-side components living
   inside otherwise static prose.
4. **Long-term maintenance by one person**, including dependency count, upgrade churn, and
   what happens after six months of neglect.
5. **Contributor friendliness for an open-source repository**, where the likeliest contributor
   is a designer fixing a typo or a term definition, on Windows, who should not have to install
   a toolchain to do it.

### 7.2 Comparison

Scores are 1 to 5, 5 is best. The Total column is unweighted, but constraints 4 and 5 are the
ones that decide the project's survival and are discussed in the defence below.

| Option | Pages deploy | Build burden | Sandbox support | Solo maintenance | Contributor friendliness | Total |
|---|---|---|---|---|---|---|
| **A. Hand-written HTML + vanilla JS, no build** | 5 (copy files) | 5 (none) | 5 (nothing in the way) | 2 (nav, glossary, and the day index duplicated across 17 pages by hand; C-04 recurs immediately) | 2 (a content fix means editing HTML, and the Markdown either dies or drifts) | 19 |
| **B. Jekyll (Pages' built-in)** | 5 (native, zero config, builds on push with no Action) | 4 (none locally if you never preview) | 3 (fine, but Liquid fights you when a component needs per-page JSON data) | 3 (stable and boring, which is good; Ruby dependency updates are rare) | 2 (local preview needs Ruby and a working native-extension toolchain on Windows, which is the single worst first-run experience of any option here) | 17 |
| **C. Eleventy (11ty)** | 5 (static HTML, `pathPrefix` is a first-class option) | 4 (`npx @11ty/eleventy`, one dev dependency tree, no framework runtime) | 5 (output is plain HTML; sandboxes are plain JS web components with zero framework coupling) | 5 (small dependency surface, no client framework to upgrade, and the built HTML keeps working untouched for years) | 5 (contributors edit the same `.md` files that already exist and can do it in GitHub's web editor without cloning) | 24 |
| **D. Astro + Starlight** | 5 (static adapter, documented Pages workflow) | 3 (heavier build, more config surface, MDX toolchain) | 5 (islands are exactly the right model for three stateful widgets in static prose) | 3 (fast-moving; Starlight and Astro both ship majors, and a neglected six-month-old project will not `npm install` cleanly) | 4 (Markdown and MDX are approachable, but the repository looks like an app and the theme has opinions to learn) | 20 |
| **E. Docusaurus** | 4 (documented, but the config surface for Pages is larger) | 2 (React build, slowest of the five, most config) | 4 (React components everywhere, though the terminal wants imperative DOM control that React makes more awkward, not less) | 2 (React plus MDX plus plugin ecosystem; major upgrades are real projects) | 3 (MDX is not Markdown, and a designer fixing a typo can break the build with a stray `<`) | 15 |

### 7.3 Recommendation: Eleventy

**Build the site with Eleventy, writing the interactive layer as framework-free custom
elements, and deploy with a GitHub Actions workflow that runs `eleventy` and publishes to
Pages.**

The defence, against the constraints that actually decide whether this project is alive in two
years:

**The content already is the source, and Eleventy is the only option that leaves it alone.**
The repository contains ten Markdown files, uniformly structured, that a non-technical person
can read and edit as-is. Eleventy consumes them directly. It does not require MDX, it does not
require front matter (metadata can live in a directory data file, section 8), and it does not
require the files to become components. Options D and E both nudge content toward MDX, and MDX
is a programming language wearing Markdown's clothes. The moment a designer's typo fix can fail
a build, the contributor pool is engineers only, and for a curriculum written for designers
that is a design flaw.

**The three sandboxes want the DOM, not a framework.** A terminal emulator is a mutable buffer
with imperative focus and scroll management. A JSON tree viewer is a large recursive structure
with expensive re-renders. An iframe preview is deliberately outside the framework's world.
React helps with none of these and complicates two of them. Eleventy's output is plain HTML, so
each sandbox is a self-registering custom element in a plain `.js` file, loaded only on the
pages that use it. No hydration, no bundler config, no framework upgrade that can break a
component nobody has touched in a year.

**Neglect resistance is the deciding factor.** The realistic failure mode for a one-person
open-source educational site is not a bad architecture, it is eight months of silence followed
by an attempt to make a small fix. At that moment, Eleventy is a handful of dev dependencies
producing HTML that has been serving fine the whole time. Docusaurus is a React app with a
plugin ecosystem that has moved two majors. Astro is somewhere between. Jekyll is comparably
stable to Eleventy, and loses only on the Windows contributor experience, which for a
Windows-first curriculum is disqualifying: a program whose first chapter is about not being
afraid of the terminal should not greet contributors with a Ruby native-extension build error.

**On rejecting option A.** No-build is genuinely tempting for a 17-page site and it wins on two
constraints outright. It loses because of C-04. The README's hand-maintained term list is wrong
in **every single row** today, after a few weeks of existence, with one author. A glossary of
110 terms, a day index, a resources page, and per-chapter navigation all hand-maintained across
17 HTML files will be wrong within a month, and the wrongness will be invisible. Generation is
not a convenience here; it is the only mechanism that keeps the site honest about its own
content.

**Concrete stack:**

| Layer | Choice | Note |
|---|---|---|
| Generator | Eleventy 3.x | `pathPrefix` set to the repository name |
| Templates | Nunjucks | Widest documentation, no JS-in-template |
| Markdown | markdown-it, Eleventy's default | Plus two small plugins: anchor generation for stable section IDs (4.2), and a custom rule for term linking (4.5) |
| Content parsing | ~150 lines of Node in `_data/` | Implements the C-01 extraction rule and emits `terms.json`, `chapters.json`, and `resources.json` at build time |
| Styling | Hand-written CSS with custom properties | No Tailwind, no preprocessor. One stylesheet, a token layer for light and dark, and a print stylesheet for the conversation cards. A design-vocabulary site whose own CSS demonstrates tokens is a small joke worth making. |
| Interactivity | Vanilla JS custom elements, ES modules, no bundler | Modern Pages targets support ES modules natively. Each sandbox is one file. |
| Syntax highlighting | Build-time via Shiki or Prism through Eleventy | Zero client-side cost, and the corpus has 67 code blocks |
| Search | Client-side linear scan over `terms.json` | 110 terms; an index would be larger than the data |
| Tests | Node's built-in test runner | Asserts the git model reproduces the exact outputs promised in day 5 and day 6, and that the quiz line-anchors in 5.2 still match the source |
| CI | GitHub Actions: build, HTML link check, external link check, deploy | External link check runs weekly on a schedule, not per-commit, so a third party's downtime never blocks a merge |

**Runner-up, and when to switch.** Astro with Starlight. If the site ever needs multiple
languages, a real search index over full chapter text, or more than three contributors working
concurrently, Starlight's built-in solutions to those are worth its heavier build. None of
those are true today, and adopting them speculatively is how a solo project acquires a
maintenance burden it never uses.

---

## 8. Relationship between the Markdown and the published site

**Decision: the Markdown files stay the single source of truth. Every page is generated from
them at build time. The Markdown is never converted-and-retired, and the generated HTML is
never edited.**

**How it works concretely.**

- `00-setup.md` through `08-...md` stay exactly where they are, at the repository root, with
  the names they have. They remain readable on GitHub, which matters: they are the fallback
  when the site is down, the diff surface for every content change, and the artifact someone
  can print.
- **No front matter is added.** Chapter metadata (day number, title, slug, kind, dependencies,
  estimated hours) lives in one Eleventy directory data file that maps filename to metadata.
  This keeps the Markdown byte-clean for readers on GitHub and keeps all ordering and routing
  decisions in one place instead of scattered across ten file headers. It also means the fix
  list in section 3.7 can be applied without touching structure.
- **Everything derived is derived.** The glossary, the day index, the resources page, the term
  counts, the flashcard totals (C-06), the "core terms" column (C-04), and the dependency
  footer all come from parsing the Markdown at build time. None of them can drift, because
  none of them are written down twice.
- **Interactive blocks are injected by position, not by markup in the content.** The build
  knows, from a single configuration file, that the terminal sandbox belongs after
  `## Hands-on task` step 6 on day 5, that quiz set `day7-status-codes` belongs at the end of
  `## Written exercise` on day 7, and so on. The Markdown stays free of custom directives.
  This is the key decision that makes source-of-truth viable: the content files never learn
  that a website exists.
- **The one exception, handled explicitly:** the seven `[Manager to fill in: ...]` markers
  (P-03). The build detects that exact literal pattern and replaces it with the team-link input
  component plus the public fallback. No content change needed, and the marker keeps working as
  plain text on GitHub.

**What breaks under this choice.**

- Anything the site wants that Markdown cannot express must live in a sidecar config keyed by
  chapter and section. If those keys and the headings drift apart, injection points go missing.
  Mitigation: a build-time assertion that every configured injection point resolves to a real
  heading, failing the build otherwise.
- Rich page-specific layout is not available. Everything renders through one chapter template.
  This is acceptable because all eight day chapters are structurally identical, and the one
  irregular file gets the C-02 branch.
- Contributors cannot preview their change without running the build. Mitigation: a preview
  deployment on every pull request, so the GitHub web editor remains a complete contribution
  path.
- The parser is coupled to conventions the corpus follows by habit rather than by rule:
  backticked term headings, `## Terms introduced today` as the section name. Mitigation: a
  linter in CI that fails if a chapter deviates, which converts an invisible convention into an
  enforced one.

**What breaks under the alternative (convert once, retire the Markdown).**

- The corpus stops being readable and reviewable on GitHub, which removes the only
  contribution path a non-technical contributor has.
- Every content fix becomes an HTML edit, so the designer audience this program is written for
  is locked out of improving it.
- The 45 checkboxes, 110 term entries, and 43 resource links become hand-maintained in markup.
  C-04 already proves what happens: the README's term list is wrong in all six rows it covers
  after a few weeks.
- Diffs become unreviewable. A one-word definition change in a wrapped HTML paragraph produces
  a diff nobody can read, and code review of content is how a curriculum stays correct.
- The site could never be regenerated with a different design without redoing the content.

The one honest argument for converting and retiring is that maintaining two representations is
a tax. It does not apply here, because there is only one representation: the Markdown is the
content and the HTML is a build artifact, which is exactly the distinction day 3 teaches
(`03:28-38`, `03:94-102`). The repository should practise it.

**A note on the fix list.** Section 3.7 proposes edits to the Markdown. Under this decision
those edits are made to the `.md` files and flow to the site automatically. They must be made
as a separate, reviewable pull request before or alongside phase 1, never as a side effect of
building the site.

---

## 9. Phased build plan

Ordering principle: **the site is publicly useful at the end of phase 1 and stays useful after
every phase.** The sandboxes are the point of the project and they come last, because they are
the largest risk and the site must not depend on them to justify existing.

### Phase 0: Content corrections

**Goal.** Fix the corpus before it is published, so the site is not shipping known-wrong
instructions to strangers.

**Work.** Apply the section 3.7 fix list, priority items 1 through 6 at minimum: neutral
pronouns (P-01), manager-marker fallbacks written as prose (P-03), the day 7 Open-Meteo
correction (F-01), the Git Bash Node path (F-02, F-03), the three dead links (L-01 to L-03),
and the `design token` definition (T-09). No site code.

**Definition of done.** All 27 gendered references removed. All 3 dead links replaced with
verified-200 URLs. `curl` verification of the corrected day 7 step produces the 400 the text
promises. Every `[Manager to fill in: ...]` marker has an adjacent public fallback in the
Markdown itself, so the files are usable by a solo learner even with no site.

### Phase 1: The readable site

**Goal.** Every chapter published, navigable, and linkable. This is the version that is worth
sharing even if the project stops here.

**Work.** Eleventy scaffold with `pathPrefix`. Chapter data file. Markdown to HTML with stable
anchors. The 17-page inventory from 4.1, minus `/progress/` and `/confusables/`. Global header,
day rail, sequential footer. Generated glossary from the C-01 parser, including the two-sense
handling for `dependency` and `repository`. Generated resources page. Term auto-linking with
first-occurrence-per-section rule and the forward-reference chip (T-07). Responsive layout,
light and dark, print stylesheet. GitHub Actions build and deploy. Internal link check in CI.

**Definition of done.** All 10 source files render with no content loss, verified by a
word-count comparison against the source. All 110 primary terms appear in the glossary with
correct day attribution, verified against the day 8 table at `08:27-37`. Every internal link
resolves under the `/<repo>/` path prefix on the live Pages URL, not just locally. Lighthouse
accessibility 95+ on a chapter page. The site is legible at 320px, which is the width the day 6
exercise itself asks about (`06:224`). A cold-cache chapter page is under 150KB.

### Phase 2: Progress and resume

**Goal.** The site becomes something a learner returns to across two weeks.

**Work.** The 5.1 state model on the section 6 storage decision. 41 task checkboxes, 55
three-state capability items, 110 term-confidence toggles. Computed resume per 4.4. Home page
hero as next action. `/progress/` with export, import-with-merge, Markdown export, and wipe.
First-visit storage notice. Auto-prompt to export on day completion. Team-link inputs replacing
the seven manager markers (P-03). Solo versus team mode (P-05) with the check-in sections
rendering differently in each.

**Definition of done.** State survives a browser restart. Export, wipe, and import round-trips
to identical state, asserted by a test. Import from a partial file merges without loss.
Schema version present and a no-op migration path exercised by a test. A learner in solo mode
can complete all 8 days without ever seeing an instruction that assumes a manager, and every
substitute is labelled as a substitute. Storage consequences 1 through 7 are stated on
`/progress/` in plain language.

### Phase 3: Quizzes and self-checks

**Goal.** Retrieval practice at the point of first exposure.

**Work.** Question data format, five question-type components from 5.2, the 25 questions
specified in the table, and the CI check that fails the build when a question's cited line
range no longer contains its anchor text. Confusable-pairs page. Wire term confidence to quiz
outcomes.

**Definition of done.** Every one of the 25 questions is answerable purely from the chapter it
sits in, verified by review against the cited lines. No question is auto-graded that has no
single correct answer. No chapter carries more than 4. The anchor CI check demonstrably fails
when a cited line is edited.

### Phase 4: The terminal sandbox

**Goal.** Days 5 and 6 become rehearsable, and setup Part 3 becomes reachable before the WSL
install.

**Work.** Filesystem model, shell parser, the 13 shell commands, the 18 git forms, the
three-class unsupported-command response, the paired file editor, the branch and index
visualisation, per-exercise seeds, and Reset. Guided exercise mode with a checker for the day 5
step 1 to 6 sequence and the day 6 step 3 to 4 conflict sequence.

**Definition of done.** A test suite runs the exact command sequences from `05:203-348` and
`06:239-318` and asserts the output strings the chapters promise, including
`Initialized empty Git repository in ...` (`05:223`), the three-line conflict output
(`06:269-273`), and `git status` colour-classing files exactly as `05:240` and `05:259`
describe. `node_modules` is absent from `git status` because `.gitignore` is honoured, per
`05:243-250`. Switching branches genuinely swaps file contents, per `05:326-344`. Every
unsupported command produces one of the three specified responses and never a bare error.
`help` lists every supported command. Nothing in the sandbox marks a day 5 or day 6 task
complete.

### Phase 5: The API sandbox and the code editor

**Goal.** Day 7 first contact moves into the page, and day 4's feature flag becomes external to
the code.

**Work.** Request builder with the two-host allow-list, param table, four-tab response pane,
send-five-times latency measurement, copy-as-curl, canned offline fallbacks, and the weekly
endpoint health check Action. Three-pane editor with sandboxed iframe preview, the four fixed
exercises, and the external flag toggle.

**Definition of done.** Both endpoints called live from the deployed Pages origin, confirming
the CORS behaviour verified in 5.4 holds in a real browser and not only in `curl`. The
deliberate-error case returns the 400 the corrected day 7 text promises. Rate-limit responses
render as the teaching moment, not as an error. Blocked-network fallback shows canned data with
a visible banner and never a spinner. The scheduled health check opens an issue on failure,
demonstrated by pointing it at a deliberately broken URL once. Non-`GET` methods explain rather
than send. The editor has no blank instance anywhere on the site.

### Phase 6: Public-project polish

**Goal.** The site can accept contributions and survive its author's attention lapsing.

**Work.** `/about/` with the P-04 domain note, licence, contributing guide aimed at a designer
using the GitHub web editor, issue templates for "a term is wrong" and "a link is dead", PR
preview deployments, the content-convention linter from section 8, and a maintenance runbook.

**Definition of done.** A contributor can fix a typo entirely in the GitHub web UI and see a
preview before merge. CI catches a chapter that deviates from the parser's conventions. The
runbook documents what to do when an endpoint dies, when a link check fails, and how to
regenerate everything from the Markdown alone.

### Explicitly out of scope for v1

Named so nobody has to relitigate them:

- **Accounts, sync, and any backend.** Section 6.
- **A real Linux in the browser** via WebAssembly. The 31-command list in 5.3 is a contract.
- **Simulated GitHub.** No mock pull request UI, no mock repository browser beyond the minimal
  push confirmation panel. Day 5 step 7 and day 6 steps 1, 2, and 5 stay on real github.com.
- **Any AI or chatbot feature**, including grading open prompts and answering "ask a
  question about this chapter". It would make the site non-static, add a key and a bill, and,
  per 5.6, directly substitute for the conversation tasks that are the program's actual value.
- **Simulating day 3's build.** Section 5.3, closing note.
- **Translation and i18n.** English only. Revisit only if a translator volunteers, and note it
  is a reason to reconsider Astro Starlight.
- **A general-purpose code playground.** Four fixed exercises, no blank editor.
- **Spaced-repetition flashcards as a site feature.** The corpus asks for physical cards or a
  free app of the learner's choice (`02:252-254`). Building a competitor to Anki is a
  different project. The site exports terms in a format Anki can import, and stops there.
- **Comments, forums, accounts-based community features.** Moderation is unbounded work for one
  person. Point at GitHub Discussions.
- **A custom domain.** Section 6.
- **Analytics.** No third-party scripts. If usage data is ever wanted, GitHub's own traffic
  panel is enough and costs the learner nothing.

---

## 10. Risks

The three most likely ways this project stalls or is abandoned, in order of probability.

### Risk 1: The sandboxes consume the project and phase 1 never ships

The terminal simulator is the most interesting thing in this plan and by far the largest piece
of work. A git model with branching, an index, a merge algorithm, and conflict markers is
weeks of careful work with a long tail of "well, real git actually does X". Meanwhile the
site's actual value, 22,000 words of good curriculum that nobody can read in a browser, waits
behind it. The classic ending is a repository containing an impressive half-finished terminal
emulator and no published site.

**Why this is the most likely failure.** It is the most enjoyable part to build and the easiest
to justify working on, and its scope has no natural boundary. Every session ends with an
obvious next command to support.

**Mitigation.** Phase 1 ships before a single line of sandbox code is written, and phase 1 is
deliberately small enough to finish: Markdown in, static site out, no state. Once it is live at
a URL, the project has already delivered most of its value and every later phase is upside
rather than a prerequisite. Reinforce this with three commitments: the phase order in section 9
is not negotiable; the 31-command list in 5.3 is a closed contract, and adding a command
requires naming the chapter line it serves; and if phase 4 stalls, the site stays live and
useful indefinitely without it. Concretely, tag and announce the phase 1 deployment publicly
before starting phase 2, so there is a shipped thing with a URL that other people have seen.

### Risk 2: The curriculum and the site drift apart, and the site starts teaching things that are wrong

The corpus already demonstrates this failure mode internally. The README's core-terms column is
wrong in every row it covers (C-04), the flashcard totals are wrong in all four places (C-06),
one exercise instructs the learner to expect an error that the API does not return (F-01), and
three resource links are dead (L-01 to L-03), all within a few weeks of authoring, with one
author and no site. Add a site with 25 quiz questions citing specific lines, a glossary parser
depending on heading conventions, two live external APIs, and injection points keyed to section
names, and the number of things that can quietly become false multiplies. A learning site that
teaches something incorrect is worse than no site: the whole premise is that this vocabulary
can be trusted.

**Mitigation.** Make drift fail the build rather than fail the learner. Four specific
mechanisms, all in the phase plan: the glossary and every index are generated, never
hand-maintained, so C-04 and C-06 become structurally impossible; every quiz question stores
the file and line range it derives from, and CI fails if the cited anchor text has moved
(phase 3); a weekly scheduled Action link-checks all 43 external resources and both sandbox
endpoints and opens an issue on failure, so the next L-01 is caught in seven days instead of
seven months; and a content linter enforces the heading conventions the parser depends on, so a
future chapter cannot silently break the glossary. Each of these is small. Together they mean
the site's correctness does not depend on one person remembering.

### Risk 3: The public audience never materialises because the program still assumes a manager, a team, and a company

This plan treats the corpus as a public open-source resource, but the corpus was written for
one learner inside one company, and the assumption is not cosmetic. Seven of the eight days
require a conversation with a specific colleague. Every day's completion criterion includes a
manager check-in. Seven hands-on steps are gated behind a `[Manager to fill in: ...]` marker.
The day 8 assessment is a 45-minute presentation to a manager. A solo visitor from a search
result hits the day 1 conversation task within two hours and finds the program is not for them.
The site gets traffic, no completions, and the maintainer loses interest for the ordinary reason
that nobody appears to be using it.

**Mitigation.** Do not paper over it, and do not pretend the substitutes are equivalent, because
that is a worse product. Three concrete moves. First, the solo mode from P-05 is a phase 2
deliverable, not a phase 6 nice-to-have, and every conversation task in solo mode carries the
honest framing already in the corpus: this is the highest-value part of the day and skipping it
costs you something real. Second, every one of the seven manager markers ships with a specific
public fallback naming a real public repository or a real public API, per P-03, so no hands-on
step is a dead end. Third, be accurate about the audience on the home page: this program is
strongest for a designer who has a team and a manager, it is usable alone with named
compromises, and the setup chapter plus days 3, 5, 6, and 7 stand on their own for anyone. A
site that tells a visitor in the first paragraph which parts will work for them keeps more of
them than one that discovers the mismatch on day 1. It also makes the honest case to the people
most likely to spread it: managers looking for an onboarding program, who are exactly the
missing half of the audience the corpus is already written for.

---

## Open questions

Decisions that depend on information not present in this repository. Each is called out rather
than guessed.

1. **Who owns the repository, and what is the GitHub username and repository name?** These
   determine the `pathPrefix`, every internal URL, and the Actions deployment configuration.
   Nothing in the repository names an owner, and there is no git history to infer one from.
2. **What licence?** There is no `LICENSE` file. A public educational resource needs one, and
   the choice matters: CC BY-SA or CC BY-NC for the prose, MIT or similar for the site code.
   Dual-licensing content and code separately is normal for this kind of project, but the
   author's intent about commercial reuse and training is not recorded anywhere.
3. **Is "Shoraka" (P-02) the author's real employer, and may it be named?** The plan assumes it
   should be genericised for a public site, but if the company is happy to be credited, the
   examples are stronger with a real name attached.
4. **Should the original learner's completed program be published as a worked example?** The
   day 8 capstone artifacts, a real narrative and a real map, would be the single most useful
   addition to the site for someone deciding whether to start. Whether those artifacts exist
   and whether they can be shared is not knowable from this repository.
5. **Is Persian or another language a target?** The examples use Persian names and Iranian
   cities, which suggests a possible audience the English-only decision in section 9 would
   exclude. If translation is on the table, revisit the section 7 stack choice before phase 1,
   not after.
6. **What is the intended relationship to the reader's employer?** P-05 proposes a solo mode,
   but if the real goal is to distribute this to managers as a team onboarding program, the IA
   should lead with `/managers/` rather than treat it as a secondary page, and solo mode drops
   in priority.
7. **Does the author want the day 7 API sandbox to allow a learner's own endpoint?** The plan
   hard-allow-lists two hosts for abuse reasons (5.4). A designer wanting to inspect their own
   product's API would be well served by a third field, but it turns the site into an open
   proxy-free request tool, and whether that trade is acceptable is the owner's call.
