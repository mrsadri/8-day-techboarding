# Day 6: Working Together on Code

## Why this matters

Yesterday you worked alone. Today two people change the same file, and everything
interesting happens.

The merge request is the single most important artifact in modern software collaboration. It
is where code gets reviewed, discussed, argued over, automatically tested, and finally
accepted. It is also, for a designer, a genuinely useful place to be present: it is the last
moment before a design becomes permanent.

Today you will create a merge request, review one, cause a conflict on purpose, and resolve
it.

## Learning objectives

By the end of today you will be able to:

1. Open a pull request on GitHub and explain what it is asking for
2. Read a diff and leave a useful comment on a specific line
3. Cause a merge conflict, understand exactly why it happened, and resolve it
4. Explain what the green and red checkmarks on a merge request mean
5. Explain what happens to a branch after it is merged

## Terms introduced today

### `pull request` (PR) / `merge request` (MR)

**In plain words.** A formal request to take the changes on one branch and add them to
another, usually `main`. It opens a page where the changes can be reviewed and discussed
before anyone accepts them.

**Example.** "MR 412: add empty state to policy list. 3 files changed, 47 additions, 8
deletions."

**Why a designer cares.** GitHub calls it a pull request, GitLab calls it a merge request.
They are the same thing, and both abbreviations get used interchangeably in conversation. It
is also the place where you can review the implementation of your own design against the
design, line by line, with a comment attached to the exact spot.

### `code review`

**In plain words.** Another engineer reading the proposed changes and giving feedback before
they are accepted.

**Example.** A reviewer asks why a value was hardcoded and suggests using a token instead.

**Why a designer cares.** It is design critique for code, with the same dynamics: the quality
of the feedback determines the quality of the result, and tone matters enormously.

### `reviewer`

**In plain words.** The person or people assigned to examine a merge request.

**Example.** Two reviewers, one required approval before merging.

**Why a designer cares.** You can be added as a reviewer on merge requests that touch design
system components. Ask for it.

### `approve` / `request changes`

**In plain words.** The two main verdicts a reviewer can give. Approving allows the merge;
requesting changes blocks it until addressed.

**Example.** One approval, one request for changes; the author fixes the issue and asks for
another look.

**Why a designer cares.** It is the mechanism that makes review binding rather than advisory.

### `merge`

**In plain words.** Combining the changes from one branch into another, so both histories are
joined.

**Example.** `feature/policy-empty-state` is merged into `main` and its commits become part
of the main history.

**Why a designer cares.** Merged into `main` is the moment work stops being a proposal and
becomes part of the product.

### `merge conflict`

**In plain words.** What happens when two branches changed the same lines of the same file
differently, and git cannot decide which version is right. It stops and asks a human.

**Example.** You changed the heading to "Welcome back" on your branch; someone else changed
the same line to "Hi again" on main. Git refuses to guess.

**Why a designer cares.** Conflicts are the reason developers are cautious about long-lived
branches. A branch open for three weeks conflicts with everything. It is also why "can you
just also change X while you are in there?" is more expensive than it sounds.

### `conflict markers`

**In plain words.** The `<<<<<<<`, `=======`, and `>>>>>>>` lines git inserts into a
conflicted file to show you both versions.

**Example.** This is what you'll see if you're on `feature/new-heading` and run
`git merge main`:
```
<<<<<<< HEAD
<h1>Welcome back</h1>
=======
<h1>Hi again</h1>
>>>>>>> main
```

**Why a designer cares.** Once you have seen these once, the phrase "I am dealing with
conflicts" stops being mysterious. The labels always name "where you are" and "what you are
pulling in" — `HEAD` is your current branch, and the name after `>>>>>>>` is whatever you
just told git to merge in. Also: if you ever see these characters in a live product, someone
shipped a conflict unresolved, which does happen.

### `resolve`

**In plain words.** Editing a conflicted file to produce the correct final version and
removing the markers.

**Example.** You keep one version, delete the other and the three marker lines, save, and
commit.

**Why a designer cares.** It is a judgment call, not an automated fix, which is why a person
has to do it.

### `revert`

**In plain words.** Creating a new commit that undoes a previous commit, leaving the history
intact.

**Example.** `git revert a1b2c3d` adds a new commit that reverses the change from that one.

**Why a designer cares.** Contrast this with a rollback from day 4: a rollback puts a
previous *deployed version* back; a revert undoes a *change in the code*. The word "undo"
gets used for both.

### `squash`

**In plain words.** Combining several commits into one when merging, to keep the main history
clean.

**Example.** Fourteen messy commits on a branch become one tidy commit on `main`.

**Why a designer cares.** It explains why `main` history is short and readable while the
branch history was chaotic.

### `CI check` / `status check`

**In plain words.** An automated test or inspection that runs on every merge request, showing
a green tick or a red cross.

**Example.** Checks for "build passes", "tests pass", and "code style is correct."

**Why a designer cares.** This is the day-3 build and day-4 pipeline appearing on the merge
request itself. A red cross means it cannot merge, no matter how good the code looks.

### `linting`

**In plain words.** An automated check for code style and common mistakes.

**Example.** A rule that fails the build if an unused variable is left in the file.

**Why a designer cares.** The design equivalent would be a check that fails if a component
uses a raw hex value instead of a token. Some teams actually do this, and it is a good thing
to ask for.

### `test`

**In plain words.** Code written specifically to check that other code does what it should,
run automatically.

**Example.** A test asserting that the empty state appears when the policy list is empty.

**Why a designer cares.** Acceptance criteria from day 1 frequently become tests. Precise
criteria therefore become permanent guarantees. This is the strongest argument for writing
them carefully.

### `tag` / `release tag`

**In plain words.** A permanent label on a specific commit, usually marking a version.

**Example.** `v2.15.0` tags the exact commit that was built and shipped as that version.

**Why a designer cares.** It is how anyone can go back and see exactly what code was in
production on any date.

### `fork`

**In plain words.** Your own personal copy of someone else's repository, under your own
account.

**Example.** Forking an open-source library to propose a change to it.

**Why a designer cares.** It is how contributions to open source work, and how you would
contribute a fix to a library your team uses.

## Hands-on task

**Time: 110 minutes.**

Work continues on `dev-vocab-practice` from yesterday.

### Step 1: Open your first pull request

Go to your repository on GitHub. You should see a yellow banner mentioning your
`feature/new-heading` branch with a **Compare & pull request** button. Click it.

If the banner is gone: click the **Pull requests** tab, then **New pull request**, set base
to `main` and compare to `feature/new-heading`.

On the form:

- **Title:** `Try a new heading style`
- **Description:** write three or four sentences explaining what changed and why. Write it
  for a reviewer who has not seen your work. This is a real skill and it is worth practicing
  even here.

Click **Create pull request**.

**What you should see.** A page with tabs: Conversation, Commits, Files changed. Click
**Files changed**. Red lines are removed, green lines are added. **This is a diff, rendered.**

### Step 2: Review your own pull request

On the Files changed tab, hover over a changed line. A blue `+` appears in the margin. Click
it and write a comment, for example: *"Is this heading going to fit at 320px width?"* Click
**Add single comment**.

Go back to the Conversation tab. Your comment is there, attached to that exact line.

**This is the thing to remember from today.** As a designer you can comment on the exact line
where a value is wrong: a colour that should be a token, a hardcoded string that should be
translatable, a breakpoint that does not match the design. Not "the spacing looks off in the
build" in a chat channel, but a comment on line 34.

### Step 3: Cause a merge conflict on purpose

This is the most instructive twenty minutes of the week.

In your terminal:

```bash
cd ~/dev-vocab/build-demo
git switch main
```

Open `src/App.jsx` in VS Code and change **the same heading line** your branch changed, to
something different again. Save. Then:

```bash
git add .
git commit -m "Change heading on main"
git push
```

Now go back to the pull request page on GitHub and refresh.

**What you should see.** A red or grey box saying **This branch has conflicts that must be
resolved**.

Two branches changed the same line differently. Git will not guess.

### Step 4: Resolve the conflict in the terminal

```bash
git switch feature/new-heading
git merge main
```

**What you should see.**

```
Auto-merging src/App.jsx
CONFLICT (content): Merge conflict in src/App.jsx
Automatic merge failed; fix conflicts and then commit the result.
```

Open the file:

```bash
code src/App.jsx
```

You will see the conflict markers. Read them carefully:

- Between `<<<<<<< HEAD` and `=======` is **your branch's version**
- Between `=======` and `>>>>>>> main` is **main's version**

Now decide. Keep one, keep the other, or write a third thing that combines them. Then delete
all three marker lines. The file must end up as valid code with no `<<<`, `===`, or `>>>`
anywhere.

Save, then:

```bash
git add src/App.jsx
git commit -m "Resolve conflict between new heading and main"
git push
```

Refresh the pull request. The conflict warning is gone and the merge button is green.

**Write in `day-06-notes.md`:** in your own words, why git could not resolve this
automatically, and what information a human had that git did not.

### Step 5: Merge and clean up

Click **Merge pull request**, then **Confirm merge**. GitHub offers to delete the branch;
click **Delete branch**.

Back in the terminal:

```bash
git switch main
git pull
git log --oneline
```

**What you should see.** Your branch's commits are now part of main's history, on your local
machine, having come from GitHub. The full loop is closed: branch, commit, push, pull
request, review, merge, pull.

### Step 6: Read a real merge request

`[Manager to fill in: link to two or three good recent merge requests in the team's real
repository that touch UI code]`

**No team right now?** Read three merge requests (GitHub calls them "pull requests") in a
named public repository instead — pick any active open-source project you use or admire, open
its **Pull requests** tab, and find two or three that are merged and touch visible UI. The
four questions below work identically on a public pull request.

With read-only access, open one real merge request from your team and answer in your notes:

1. How many files changed? How many lines added and removed?
2. What do the CI checks say? Name them.
3. How many comments are there? Find one that changed the outcome.
4. How long was it open between creation and merge?
5. Is there anything in the diff a designer should have commented on?

## Conversation task

**Time: 30 minutes. Person: a frontend developer.**

Ask them to walk you through a real merge request on screen share, then ask:

1. Which checks have to pass before you can merge here, and what does each one check?
2. Who has to approve, and what happens if they are on holiday?
3. Show me a merge request that had a real disagreement in the comments. How did it end?
4. How long do branches usually live here? What happens when one lives too long?
5. Would it be useful or annoying if I reviewed merge requests that touch design system
   components? Be honest.

That last question matters. Ask for the honest answer and take it seriously either way.

## Written exercise

**Time: 30 minutes.**

1. Add `## Day 6` to `my-glossary.md` for all fifteen terms.

2. Write the full lifecycle of one change, from the developer picking up a ticket to the
   code being on main, in 8 to 12 numbered steps, using the correct term at every step.
   From memory.

3. Write down the three word pairs that are easy to confuse, and how you tell them apart:
   - pull versus pull request
   - merge versus merge request
   - revert versus rollback

4. Add days 5 and 6 to your flashcards. You should have roughly 85 now.

## Time budget

| Activity | Time |
|---|---|
| Reading this chapter and the terms | 45 min |
| Hands-on: PR, comment, conflict, resolve, merge, read a real one | 110 min |
| Conversation | 30 min |
| Written exercise and flashcards | 30 min |
| Buffer | 10 min |
| **Total** | **~3h 55m** |

## End-of-day check-in

Questions for the manager to ask:

1. **(proof question)** Send me the link to your merged pull request. What did the conflict
   markers look like, and what decision did you have to make to resolve it?
2. What is the difference between pull and pull request?
3. What is the difference between a revert and a rollback?
4. On the real merge request you read, what did the CI checks check?
5. Would reviewing design system merge requests be useful or annoying to our developers?
   What did they say?

## By now you should be able to

- [ ] Open a pull request and write a description a reviewer can act on
- [ ] Read a diff and comment on a specific line
- [ ] Explain what causes a merge conflict and resolve one
- [ ] Say what the checks on a merge request are and why a red one blocks merging
- [ ] Describe the full lifecycle of a change from branch to main
- [ ] Tell apart pull/pull request, merge/merge request, and revert/rollback

## Resources

- [GitHub: about pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests) — the official model. 15 minutes.
- [GitHub: resolving a merge conflict](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-using-the-command-line) — the authoritative version of step 4. 10 minutes.
- [Learn Git Branching, "Ramping Up" sequence](https://learngitbranching.js.org/) — the visual model of merging. 25 minutes.
- [Google's code review guide: the standard](https://google.github.io/eng-practices/review/reviewer/standard.html) — how a large team defines a good review. Short and surprisingly applicable to design critique. 10 minutes.
- [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) — a commit message convention many teams use, and one you could apply to a design system changelog. 10 minutes.
