# Day 5: Git, Part One

## Why this matters

Git is the tool that answers a question every team faces: *how do many people change the
same files at the same time without destroying each other's work?*

It is the single most-referenced tool in engineering conversation. Commit, branch, push,
pull, and merge come up dozens of times a week. Today you stop hearing them as noise.

Everything today happens on your **own personal repository**. You will not touch any company
code. Nothing you do can break anything.

## Learning objectives

By the end of today you will be able to:

1. Explain what a repository is and what makes it different from a normal folder
2. Make commits and read a project's history
3. Explain what a branch is, using a physical analogy that actually works
4. Push your work to GitHub and see it in a browser
5. Explain, out loud, the sequence a developer goes through between starting work and
   sharing it

## Terms introduced today

### `version control`

**In plain words.** A system that records every change to a set of files over time, who made
it, when, and why, and lets you go back to any earlier state.

**Example.** You can see exactly what a file looked like six months ago and who changed the
line you are looking at.

**Why a designer cares.** Figma has this too, as version history. Git is the same idea with
much more control, and it is why "who changed this and why?" is an answerable question in
code but frequently not in design files.

### `git`

**In plain words.** The version control system nearly every software team uses. It runs on
your machine.

**Example.** `git commit`, `git push`, `git status` are all commands you type in the
terminal.

**Why a designer cares.** Git is the noun in half the sentences you do not understand.
Getting comfortable with five of its commands removes most of that fog.

### `GitHub`

**In plain words.** A website that hosts git repositories so teams can share them. Git is the
tool; GitHub is one place to keep repositories. GitLab and Bitbucket are alternatives.

**Example.** `github.com/yourname/your-project`.

**Why a designer cares.** Confusing git with GitHub is the most common beginner mistake, and
it makes people think they need the website to use the tool. They do not.

### `repository` (repo)

**In plain words.** A folder that git is tracking. It contains your files plus a hidden
`.git` folder holding the complete history.

**Example.** Your `build-demo` folder becomes a repository the moment you run `git init` in
it.

**Why a designer cares.** Today the light definition from day 3 becomes concrete: you will
make one and look inside it.

### `commit`

**In plain words.** A saved snapshot of your project at one moment, with a message explaining
what changed and why. The fundamental unit of history.

**Example.** `git commit -m "Add empty state to policy list"`.

**Why a designer cares.** A commit is not a save. Saving happens constantly; a commit is a
deliberate checkpoint with a written reason. Reading commit messages tells you the story of
how a feature actually developed.

### `commit message`

**In plain words.** The short description attached to a commit.

**Example.** `Fix spacing on partner card at mobile breakpoint`.

**Why a designer cares.** Good ones are written for the person reading them in a year. Bad
ones say "fix stuff." You will be reading these to understand why a component behaves the
way it does.

### `staging area` (the index)

**In plain words.** A holding space where you choose which changes go into your next commit.
You changed six files but only want three of them in this commit; you stage those three.

**Example.** `git add src/App.jsx` stages one file.

**Why a designer cares.** Mostly you need to know the word exists so `git add` makes sense.
Note that this *staging* has nothing to do with the *staging environment* from day 3. Same
word, two unrelated meanings. Engineers will not notice the ambiguity because they grew up
with it. You are allowed to ask which one they mean.

### `branch`

**In plain words.** A separate line of work that starts from a copy of the project and
develops independently, so that unfinished work does not affect anyone else.

**Example.** `feature/policy-empty-state` branches off `main`, gets four commits, and is
later merged back.

**Why a designer cares.** This is the mechanism behind "it is on a branch," which means the
work exists but is not part of the shared product yet. It is also why a developer can show
you an unfinished feature without anyone else being affected.

Think of it as duplicating a page in Figma, working on the duplicate, and merging your
changes back to the original page when you are happy. Git just does that at the level of
individual lines instead of whole files.

### `main` (formerly master)

**In plain words.** The primary branch, holding the version of the code the team treats as
the source of truth.

**Example.** All feature branches eventually merge into `main`.

**Why a designer cares.** "Is it on main?" means "is it part of the real product yet?"

### `checkout` / `switch`

**In plain words.** Moving your working folder to a different branch. The files on disk
change to match that branch.

**Example.** `git switch feature/policy-empty-state`.

**Why a designer cares.** It explains how one developer works on three features from one
folder. They are not copying folders; they are switching branches.

### `remote`

**In plain words.** A copy of the repository hosted somewhere else, usually on GitHub, that
your local copy syncs with.

**Example.** `origin` is the conventional name for the main remote.

**Why a designer cares.** It is why work on someone's laptop is invisible to you until they
push.

### `push`

**In plain words.** Sending your commits from your machine up to the remote.

**Example.** `git push` after making three commits.

**Why a designer cares.** "I pushed it" means "it is now visible to the team." Before that,
it existed only on one laptop.

### `pull`

**In plain words.** Bringing down commits other people have pushed, and applying them to your
copy.

**Example.** `git pull` at the start of the day to get everyone else's work.

**Why a designer cares.** It completes the loop. Push sends, pull receives. Note that *pull*
here is different from *pull request*, which you meet tomorrow. Yes, this is confusing. Yes,
everyone finds it confusing at first.

### `clone`

**In plain words.** Making your own local copy of an existing remote repository, with its
full history.

**Example.** `git clone https://github.com/someone/project.git`.

**Why a designer cares.** It is the first thing anyone does when joining a project, and it is
how you would get a copy of the design system code to read.

### `.gitignore`

**In plain words.** A file listing things git should not track, such as `node_modules` or
local secrets.

**Example.** A `.gitignore` containing `node_modules` keeps 250 MB of downloaded
dependencies out of the repository.

**Why a designer cares.** It is why the repository is small even though the project folder is
huge, and it is why running `npm install` is a required step after cloning.

### `diff`

**In plain words.** The exact set of lines added and removed between two states.

**Example.** A diff showing three lines removed in red and five added in green.

**Why a designer cares.** Diffs are how code review works, and tomorrow you will read a real
one. It is the closest thing engineering has to Figma's compare-versions view.

## Hands-on task

**Time: 110 minutes. All on your own repository.**

### Step 1: Tell git who you are

```bash
git config --global user.name "Your Name"
git config --global user.email "your-github-email@example.com"
```

Use the same email as your GitHub account. Check it worked:

```bash
git config --global --list
```

### Step 2: Turn your project into a repository

```bash
cd ~/dev-vocab/build-demo
git init
```

**What you should see.** `Initialized empty Git repository in /home/you/dev-vocab/build-demo/.git/`

Now look at the hidden folder that just appeared:

```bash
ls -a
```

You see `.git` in the list. **That folder is the entire history of the project.** Delete it
and the project becomes an ordinary folder again, losing everything git knows.

### Step 3: See what git thinks

```bash
git status
```

**What you should see.** A long list of files in red under "Untracked files", and a line
saying `nothing added to commit`.

Notice that `node_modules` is *not* in the list. Open the `.gitignore` file that Vite created
for you:

```bash
cat .gitignore
```

`node_modules` is listed there. This is the day-3 dependency lesson meeting today's tooling.

### Step 4: Your first commit

```bash
git add .
git status
```

**What you should see.** The same files, now green, under "Changes to be committed." They are
staged.

```bash
git commit -m "Initial commit: Vite React starter with feature flag demo"
```

**What you should see.** A summary line like `[main (root-commit) a1b2c3d] Initial commit...`
followed by a count of files changed.

That string `a1b2c3d` is the commit's ID, called a hash. Every commit has a unique one.

### Step 5: Make changes and read the history

Open `src/App.jsx` in VS Code and change a visible piece of text. Save. Then:

```bash
git status
git diff
```

**What you should see from `git diff`.** The line you removed prefixed with `-`, and the line
you added prefixed with `+`. **That is a diff.** Press `q` to exit if it is showing in a
pager.

Commit it:

```bash
git add src/App.jsx
git commit -m "Change greeting text"
```

Do this two more times with two more small changes, so you have four commits. Then:

```bash
git log --oneline
```

**What you should see.** Four lines, newest first, each with a short hash and your message.
**You are reading history.** This is what a developer means when they say "let me check the
log."

### Step 6: Branch

```bash
git switch -c feature/new-heading
```

**What you should see.** `Switched to a new branch 'feature/new-heading'`

The `-c` means "create it." Confirm where you are:

```bash
git branch
```

The `*` marks your current branch.

Now change the main heading in `src/App.jsx` to something obviously different. Save, then:

```bash
git add .
git commit -m "Try a new heading style"
```

Now the important moment. Switch back:

```bash
git switch main
```

**Open `src/App.jsx` in VS Code and look at it.** Your change is gone. The heading is back to
what it was.

Switch again:

```bash
git switch feature/new-heading
```

Look at the file again. Your change is back.

**Sit with this for a minute.** Nothing was copied, nothing was deleted, no folders were
duplicated. Two versions of the project exist in one folder and you move between them with
one command. This is the thing that makes it possible for eight developers to work on one
codebase simultaneously.

Write in `day-05-notes.md`: your own analogy for what a branch is. Not the Figma one from
this chapter. Your own.

### Step 7: Push to GitHub

1. Go to `github.com`, click the **`+`** in the top right, choose **New repository**
2. Name it `dev-vocab-practice`
3. Leave it **Public** and do **not** tick any of the "Initialize" boxes
4. Click **Create repository**

GitHub shows you a page of commands. Use the ones under "push an existing repository":

```bash
git switch main
git remote add origin https://github.com/YOURNAME/dev-vocab-practice.git
git branch -M main
git push -u origin main
```

**Authentication.** When it asks for a username and password, the password is **not** your
GitHub password. You need a Personal Access Token:

1. On GitHub, click your avatar, then **Settings**
2. Scroll to the bottom, **Developer settings**
3. **Personal access tokens**, then **Tokens (classic)**
4. **Generate new token (classic)**, name it `dev-vocab`, set expiry 30 days, tick the
   **repo** checkbox
5. Generate, then **copy the token immediately**. You cannot see it again.
6. Paste it as the password in the terminal. Nothing appears as you paste. That is normal.

**What you should see.** Progress lines ending in `branch 'main' set up to track
'origin/main'`.

Now refresh your GitHub repository page in the browser. **Your files are there, with your
commit messages.** Click on a commit to see the diff rendered in green and red.

Now push your branch too:

```bash
git switch feature/new-heading
git push -u origin feature/new-heading
```

Refresh GitHub. There is now a branch dropdown showing two branches. Switch between them in
the browser and watch the file contents change. Leave the branch there; you need it tomorrow.

## Conversation task

**Time: 20 minutes. Person: any developer.**

Ask them to share their screen and show you, live:

1. `git status` and `git log --oneline` on a real company repository
2. How many branches exist right now, and what the team's branch naming convention is
3. A commit they are proud of and one they are not, and why
4. What they do first every morning before starting work
5. What is the worst thing that has happened to them with git, and how they recovered

That last question is the useful one. It tells you what is genuinely dangerous versus what
merely feels dangerous.

## Written exercise

**Time: 30 minutes.**

1. Add `## Day 5` to `my-glossary.md` for all sixteen terms. Pay particular attention to
   writing your own words for *branch*, *commit*, and *push*.

2. Write, in exactly the right order, the sequence of commands a developer runs from
   "starting a new piece of work" to "it is visible to the team on GitHub." Six to eight
   steps. Do it from memory first, then check.

3. In your notes, write down the two word collisions you met today: *staging* (area versus
   environment) and *pull* (the command versus the request you meet tomorrow). Note how you
   will tell them apart in conversation.

## Time budget

| Activity | Time |
|---|---|
| Reading this chapter and the terms | 45 min |
| Hands-on: init through push | 110 min |
| Conversation | 20 min |
| Written exercise | 30 min |
| Buffer | 15 min |
| **Total** | **~3h 40m** |

## End-of-day check-in

Questions for the manager to ask:

1. **(proof question)** Send me the link to your GitHub repository. Which branch has the new
   heading on it, and what happened to that heading when you switched to main?
2. Explain a branch to me in your own words, without using the word "branch."
3. What is the difference between `git add` and `git commit`?
4. What is in the `.git` folder and what happens if you delete it?
5. Your developer told you their worst git story. What was it?

## By now you should be able to

- [ ] Turn a folder into a repository and explain what changed
- [ ] Make a commit with a message that would still be useful in a year
- [ ] Read `git log` and `git diff` and say what they are telling you
- [ ] Create a branch, switch between branches, and explain what happens to the files
- [ ] Push to GitHub and find your own commits in the browser
- [ ] Explain the difference between git and GitHub

## Resources

- [GitHub: Git handbook](https://docs.github.com/en/get-started/using-git/about-git) — the official plain-language introduction. 20 minutes.
- [Learn Git Branching](https://learngitbranching.js.org/) — an interactive visual game. Do the first four levels of the "Introduction Sequence". The animation of branching will do more for your intuition than any text. 30 minutes, genuinely worth it.
- [Oh Shit, Git!?!](https://ohshitgit.com/) — short recipes for getting out of common messes. Bookmark it now; you will need it eventually. 10 minutes.
- [How to write a Git commit message](https://cbea.ms/git-commit/) — the standard reference on the craft of commit messages. 15 minutes.
- [GitHub: creating a personal access token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) — the authoritative version of step 7. 8 minutes.
