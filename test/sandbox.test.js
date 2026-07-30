"use strict";
// Runs the exact command sequences from 05:203-348 and 06:239-318 against
// the sandbox model and asserts the output strings those chapters promise
// (PLAN.md Phase 4 definition of done).
const test = require("node:test");
const assert = require("node:assert/strict");

const Fs = require("../src/assets/js/sandbox/fs.js");
const Git = require("../src/assets/js/sandbox/git.js");
const Shell = require("../src/assets/js/sandbox/shell.js");
const Seeds = require("../src/assets/js/sandbox/seeds.js");

function run(state, line) {
  return Shell.execute(state, line);
}

test("day 5: init through four commits and branching", () => {
  const state = Seeds.day5BuildDemo();

  assert.equal(run(state, 'git config --global user.name "Ada"').ok, true);
  run(state, 'git config --global user.email "ada@example.com"');
  const list = run(state, "git config --global --list");
  assert.match(list.output, /user\.name=Ada/);

  run(state, "cd ~/dev-vocab/build-demo");
  const init = run(state, "git init");
  assert.match(init.output, /^Initialized empty Git repository in \/home\/learner\/dev-vocab\/build-demo\/\.git\/$/);

  const ls = run(state, "ls -a");
  assert.match(ls.output, /\.git\//);

  const status1 = run(state, "git status");
  assert.match(status1.output, /Untracked files:/);
  assert.doesNotMatch(status1.output, /node_modules/, "node_modules must be hidden by .gitignore");

  const cat = run(state, "cat .gitignore");
  assert.match(cat.output, /node_modules/);

  run(state, "git add .");
  const status2 = run(state, "git status");
  assert.match(status2.output, /Changes to be committed:/);
  assert.equal(status2.richLines.some((l) => l.cls === "diff-added"), true);

  const commit1 = run(state, 'git commit -m "Initial commit: Vite React starter with feature flag demo"');
  assert.match(commit1.output, /^\[main \(root-commit\) [0-9a-f]{7}\] Initial commit/);

  // Step 5: edit App.jsx directly on the fs (as the paired editor would),
  // then read the diff and commit it.
  const appPath = "/home/learner/dev-vocab/build-demo/src/App.jsx";
  const before = Fs.getNode(state.fs, appPath).content;
  Fs.getNode(state.fs, appPath).content = before.replace("Hello", "Hi there");
  const diff1 = run(state, "git diff");
  assert.match(diff1.output, /-.*Hello/);
  assert.match(diff1.output, /\+.*Hi there/);

  run(state, "git add src/App.jsx");
  const commit2 = run(state, 'git commit -m "Change greeting text"');
  assert.match(commit2.output, /^\[main [0-9a-f]{7}\] Change greeting text/);

  // Two more trivial commits to reach four total.
  Fs.getNode(state.fs, appPath).content += "\n// note\n";
  run(state, "git add .");
  run(state, 'git commit -m "Add a note"');
  Fs.getNode(state.fs, appPath).content += "\n// note 2\n";
  run(state, "git add .");
  run(state, 'git commit -m "Add another note"');

  const log = run(state, "git log --oneline");
  assert.equal(log.output.trim().split("\n").length, 4);

  const branchCreate = run(state, "git switch -c feature/new-heading");
  assert.equal(branchCreate.output, "Switched to a new branch 'feature/new-heading'");

  const branchList = run(state, "git branch");
  assert.match(branchList.output, /\* feature\/new-heading/);

  Fs.getNode(state.fs, appPath).content = Fs.getNode(state.fs, appPath).content.replace("Hi there", "A whole new heading");
  run(state, "git add .");
  run(state, 'git commit -m "Try a new heading style"');

  const switchToMain = run(state, "git switch main");
  assert.equal(switchToMain.output, "Switched to branch 'main'");
  assert.match(Fs.getNode(state.fs, appPath).content, /Hi there/, "switching branches must genuinely swap file contents");
  assert.doesNotMatch(Fs.getNode(state.fs, appPath).content, /A whole new heading/);

  const switchBack = run(state, "git switch feature/new-heading");
  assert.equal(switchBack.output, "Switched to branch 'feature/new-heading'");
  assert.match(Fs.getNode(state.fs, appPath).content, /A whole new heading/);
});

test("day 5: unsupported commands produce one of the three specified responses", () => {
  const state = Seeds.day5BuildDemo();
  const npm = run(state, "npm install");
  assert.match(npm.output, /not simulated here/);

  const rebase = run(state, "git rebase main");
  assert.match(rebase.output, /not supported here/);

  const typo = run(state, "gti status");
  assert.equal(typo.output, "bash: gti: command not found");

  const help = run(state, "help");
  assert.match(help.output, /git status/);
});

test("day 5: case-sensitive paths (00:355 common mistakes)", () => {
  const state = Seeds.day5BuildDemo();
  run(state, "mkdir Practice");
  assert.equal(run(state, "cd Practice").ok, true);
  assert.equal(run(state, "cd practice").ok, false);
});

test("day 6: merging main into feature/new-heading produces the exact conflict output", () => {
  const state = Seeds.day6Conflict();

  const switchMain = run(state, "git switch main");
  assert.equal(switchMain.output, "Switched to branch 'main'");

  const appPath = "/home/learner/dev-vocab/build-demo/src/App.jsx";
  Fs.getNode(state.fs, appPath).content = Fs.getNode(state.fs, appPath).content.replace("Hello", "Hi again");

  run(state, "git add .");
  const commitOnMain = run(state, 'git commit -m "Change heading on main"');
  assert.match(commitOnMain.output, /^\[main [0-9a-f]{7}\] Change heading on main/);
  run(state, "git push");

  run(state, "git switch feature/new-heading");
  const merge = run(state, "git merge main");
  assert.equal(
    merge.output,
    "Auto-merging src/App.jsx\nCONFLICT (content): Merge conflict in src/App.jsx\nAutomatic merge failed; fix conflicts and then commit the result."
  );

  const content = Fs.getNode(state.fs, appPath).content;
  assert.match(content, /<<<<<<< HEAD/);
  assert.match(content, /Welcome back/);
  assert.match(content, /=======/);
  assert.match(content, /Hi again/);
  assert.match(content, />>>>>>> main/);

  // Resolve by keeping the feature branch's heading, matching the chapter's
  // instruction to delete all three marker lines.
  const resolved = content
    .replace(/<<<<<<< HEAD\n/, "")
    .replace(/=======\n[\s\S]*?>>>>>>> main\n?/, "");
  Fs.getNode(state.fs, appPath).content = resolved;
  run(state, "git add src/App.jsx");
  const resolveCommit = run(state, 'git commit -m "Resolve conflict between new heading and main"');
  assert.match(resolveCommit.output, /Resolve conflict between new heading and main/);

  const status = run(state, "git status");
  assert.match(status.output, /nothing to commit, working tree clean/);
});

test("day 6: git status colour-classes files as staged (green) vs untracked (red)", () => {
  const state = Seeds.day5BuildDemo();
  run(state, "cd ~/dev-vocab/build-demo");
  run(state, "git init");
  const before = run(state, "git status");
  assert.equal(before.richLines.every((l) => l.cls !== "diff-added"), true);
  run(state, "git add .");
  const after = run(state, "git status");
  assert.equal(after.richLines.some((l) => l.cls === "diff-added"), true);
});
