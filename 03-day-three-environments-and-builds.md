# Day 3: Where Code Lives and How It Becomes Software

## Why this matters

There is a gap between "the developer finished writing it" and "I can click it in a browser."
That gap has a name for every step, and those names are the ones you hear most often in
standups: *build*, *staging*, *deploy*, *version*. Today you close that gap.

You will meet the word *repository* today, but only lightly. It gets its full treatment on
day 5, when you build one yourself. For today, treat a repository as "the folder where the
code lives, shared by the whole team." That is enough to proceed.

Today you go back to the terminal.

## Learning objectives

By the end of today you will be able to:

1. Explain what source code is and why it is not the same thing as the running product
2. Describe what a build does and why it exists
3. Name the environments your team uses, in order, and say who uses each one
4. Read a version number like `2.14.3` and know what each part means
5. Run a real build on your own machine and see the difference between the input and the
   output

## Terms introduced today

### `source code`

**In plain words.** The text files developers write. Human-readable instructions, before any
machine has processed them.

**Example.** A file called `PolicyList.tsx` containing a few hundred lines of TypeScript
describing how the policy list behaves.

**Why a designer cares.** Source code is the actual design system, the actual component
library, and the actual truth about what a screen does. Being able to open one and read the
names of things is a genuine superpower in design reviews.

### `repository` (repo) — light introduction

**In plain words.** The shared folder that holds all of a project's source code, plus its
full history. Day 5 covers this properly.

**Example.** `partner-portal-frontend` is a repository. Every developer has a copy; there is
one shared copy everyone syncs with.

**Why a designer cares.** "It is in the repo" means it exists in the codebase. Today you
only need to know the word points at a place.

### `dependency` (in code)

**In plain words.** Code written by someone else that your project uses instead of writing
its own. Yesterday's meaning applied to teams and services; this is the same idea applied to
software packages.

**Example.** React itself. A date-formatting library. A charting library.

**Why a designer cares.** When a developer says "we would need to add a dependency for
that," they are weighing a real cost: size, security, and maintenance. It is a legitimate
pushback on a design that needs an unusual component.

### `package manager`

**In plain words.** A tool that downloads and manages all of a project's dependencies.

**Example.** `npm` for JavaScript projects. `npm install` reads the list of dependencies and
fetches all of them.

**Why a designer cares.** If you ever publish a design system as code, `npm` is how other
people will install it. It is the distribution mechanism for design systems.

### `build`

**In plain words.** The automated process that takes source code and turns it into the
optimized files a browser or server can actually run.

**Example.** 400 source files become 3 compressed JavaScript files, one CSS file, and an
HTML file. Comments are stripped, names are shortened, images are compressed.

**Why a designer cares.** "The build is broken" means nothing can ship, not that a feature
looks wrong. It is a stop-everything event, and knowing that changes how you read the
message.

### `build fails` / `broken build`

**In plain words.** The build process hit an error and produced nothing usable.

**Example.** Someone referenced a design token that does not exist. The build stops and no
new version can be deployed.

**Why a designer cares.** It is the most common reason a promised release slips by a day.

### `artifact`

**In plain words.** The output of a build. The actual package that gets sent to a server.

**Example.** A zip file or container image containing the compiled application, tagged with
a version.

**Why a designer cares.** It is the noun that connects "build" to "deploy." Something is
built once and then that same artifact goes to each environment in turn.

### `environment`

**In plain words.** A separate, complete copy of the running system, used for a specific
purpose.

**Example.** The version on the developer's laptop, the version the team tests on, and the
version real customers use are three environments running the same product.

**Why a designer cares.** When someone says "it works on staging," they are telling you
which copy they looked at. Half of all "but I saw it working" confusion is an environment
mismatch.

### `local`

**In plain words.** The environment running on one person's own machine.

**Example.** A developer runs the app on their laptop at `localhost:3000` while working on
it.

**Why a designer cares.** You can often ask a developer to run a branch locally and screen
share it, which lets you review a design implementation before it goes anywhere. This is an
underused designer move.

### `development` / `dev environment`

**In plain words.** A shared environment where work-in-progress code from the whole team
runs together. Frequently broken, and that is expected.

**Example.** `dev.example.com`, updated many times a day.

**Why a designer cares.** Do not review visual polish here. Things are half-finished by
design.

### `staging`

**In plain words.** An environment that mirrors production as closely as possible, used for
final testing before release.

**Example.** `staging.example.com`, with the same configuration as production but with test
data.

**Why a designer cares.** This is your review environment. Staging is where you check that
what shipped matches what you designed, while there is still time to change it.

### `production` (prod)

**In plain words.** The live environment that real customers use. Real data, real money, real
consequences.

**Example.** `www.example.com`.

**Why a designer cares.** Every cautious behavior you see from engineers is about this one
environment. "Do not touch prod" is not superstition.

### `configuration` (config)

**In plain words.** The settings that differ between environments while the code stays the
same.

**Example.** The same build points at a test payment gateway on staging and the real one on
production, because a config value differs.

**Why a designer cares.** It explains how one artifact behaves differently in two places
without being rebuilt, and it is often the answer to "why does it work on staging but not
prod?"

### `version`

**In plain words.** A label identifying a specific released state of the software.

**Example.** `2.14.3`.

**Why a designer cares.** It lets you say precisely which state of the product you are
talking about in a bug report.

### `semantic versioning` (semver)

**In plain words.** The convention behind `MAJOR.MINOR.PATCH`. Major means a breaking
change, minor means a new backward-compatible feature, patch means a bug fix.

**Example.** `2.14.3` to `2.15.0` adds something new. `2.14.3` to `3.0.0` breaks something
that existed.

**Why a designer cares.** If you ever version a design system, this is the language you will
version it in. Renaming a token is a major change; adding one is minor.

### `changelog`

**In plain words.** A human-readable list of what changed in each version.

**Example.** "2.15.0: added date filtering to the policy list. Fixed empty state alignment
on mobile."

**Why a designer cares.** It is the record of what actually shipped, as opposed to what was
planned. Design systems need one too.

## Hands-on task

**Time: 100 minutes. Terminal required.**

You are going to run a real build and look at what comes out.

### Step 1: Check that Node and npm exist

Open your Ubuntu terminal:

```bash
node --version
npm --version
```

**If you see version numbers**, skip to step 2.

**If you see `command not found`**, install them:

```bash
sudo apt update
sudo apt install nodejs npm -y
```

Then check the versions again. If `node --version` shows something below `v18`, tell your
manager; you may need a newer version, but the exercise below will usually still work.

### Step 2: Create a real project

```bash
cd ~/dev-vocab
npm create vite@latest build-demo -- --template react
```

When it asks anything, press Enter to accept defaults. Then:

```bash
cd build-demo
ls
```

**What you should see.** A list including `src`, `package.json`, `index.html`, and
`vite.config.js`. This is source code. A human wrote every one of these files.

### Step 3: Install the dependencies

```bash
npm install
```

**What you should see.** A progress display, then a summary line like `added 270 packages in
15s`.

**What just happened.** `npm` read `package.json`, found the list of dependencies, downloaded
all of them plus everything *they* depend on, and put them in a new folder called
`node_modules`. Look at how big it is:

```bash
du -sh node_modules
```

Somewhere between 100 and 300 MB, for an app that does nothing yet. Sit with that number for
a second. This is what "adding a dependency" costs.

### Step 4: Run it locally

```bash
npm run dev
```

**What you should see.** A message with a URL like `http://localhost:5173/`. Hold Ctrl and
click it, or paste it into your browser.

**You are now looking at a local environment.** Nobody else in the world can see this page.

Leave it running. Open `src/App.jsx` in VS Code, change some visible text, and save. Look at
the browser: it updated without you refreshing. That is called *hot reload*, and it is why
developers can iterate quickly.

Now stop it: click back into the terminal and press **Ctrl + C**.

### Step 5: Run the build

```bash
npm run build
```

**What you should see.** A few lines ending with something like:

```
dist/index.html                   0.46 kB
dist/assets/index-a4f2b1c9.css    1.39 kB
dist/assets/index-7d3e9f21.js   143.21 kB
built in 1.2s
```

**That is a build, and `dist` is your artifact.**

### Step 6: Compare the input and the output

```bash
ls src
ls dist/assets
```

Now open one of the built files:

```bash
cat dist/assets/index-*.js | head -c 800
```

**What you should see.** A dense, unreadable wall of characters with single-letter variable
names and no spaces.

**Write down in `day-03-build-notes.md`:**

1. How many files are in `src` versus `dist/assets`?
2. What happened to the readable code?
3. Why would anyone want the output to be unreadable? (Think about download size and how
   long a user waits for a page.)
4. In one sentence: what is the difference between source code and a build artifact?

### Step 7: Break the build on purpose

Open `src/App.jsx` in VS Code. Find a line and delete a single closing bracket `}` or `)`.
Save. Then:

```bash
npm run build
```

**What you should see.** A red error message naming a file and a line number, and no new
`dist` output.

**This is a broken build.** Read the error message carefully. Notice that it tells you
exactly where the problem is. Now undo your change (`Ctrl + Z`), save, and run
`npm run build` again to confirm it works.

Write down what the error message said. Next time someone tells you the build is broken, you
will know what they are looking at.

## Conversation task

**Time: 20 minutes. Person: a frontend developer.**

Ask:

1. What environments do we have, what are their URLs, and who uses each one?
2. Walk me through what happens between you finishing a ticket and me being able to see it
   on staging. How long does it take?
3. Show me a build running in our real pipeline. What does it look like when it fails?
4. Do we use semantic versioning? Where do I find the current version of what is on
   production?
5. Is there a changelog I can read?

Write the environment names and URLs into a permanent note. You will use them constantly.

`[Manager to fill in: the team's environment names and URLs, if they are stable enough to
write down here]`

**No team right now?** This one has no public equivalent worth faking — a stranger's
environment URLs would teach you nothing. Treat this box as optional and move on to the
written exercise; you already have the concept from the terminal steps above.

## Written exercise

**Time: 30 minutes.**

1. Add `## Day 3` to `my-glossary.md` for all sixteen terms.

2. Draw or write the pipeline from source code to production, naming every stage in order,
   with your team's real environment names. Keep it to five or six boxes. You will extend
   this diagram tomorrow.

3. Write one paragraph, 100 words, answering: *why do teams have more than one environment?*
   Answer it as if explaining to another designer who thinks it is unnecessary complexity.

## Time budget

| Activity | Time |
|---|---|
| Reading this chapter and the terms | 45 min |
| Hands-on: install, run, build, break | 100 min |
| Conversation | 20 min |
| Written exercise | 30 min |
| Buffer | 15 min |
| **Total** | **~3h 30m** |

## End-of-day check-in

Questions for the manager to ask:

1. **(proof question)** You broke your build on purpose. What did the error message say, and
   what did you have to do to fix it?
2. What is in the `dist` folder that is not in the `src` folder, and why is it unreadable?
3. Name our environments in order and say who uses each one.
4. If a version goes from 2.14.3 to 3.0.0, what does that tell you?
5. How big was `node_modules`? What does that number make you think about adding
   dependencies?

## By now you should be able to

- [ ] Explain the difference between source code and a build artifact
- [ ] Run `npm install`, `npm run dev`, and `npm run build` and say what each one does
- [ ] Recognize a build error and read the file and line number out of it
- [ ] Name your team's environments and their purposes
- [ ] Read a semantic version number correctly
- [ ] Explain why "it works on my machine" is a real phenomenon and not an excuse

## Resources

- [MDN: what is a web server](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server) — the ground under everything today. 10 minutes.
- [Vite: why bundle for production](https://vite.dev/guide/why.html) — the reasoning behind step 6, from the tool you just used. 12 minutes.
- [Semantic versioning, official spec](https://semver.org/) — read only the summary at the top. 5 minutes.
- [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) — the convention behind good changelogs, and a template you could apply to a design system. 10 minutes.
- [npm: about packages](https://docs.npmjs.com/about-packages-and-modules) — what you were actually downloading. 15 minutes.
