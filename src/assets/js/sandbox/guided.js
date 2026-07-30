/* Guided-exercise checklists for the terminal sandbox (PLAN.md Phase 4:
 * "a checker for the day 5 step 1 to 6 sequence and the day 6 step 3 to 4
 * conflict sequence"). Each step either expects a typed command (checked
 * against what was actually run) or is a manual instruction (checked off by
 * the learner, typically an edit made in the paired file editor). */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) module.exports = factory();
  else root.SEGuided = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  return {
    day5: [
      { command: 'git config --global user.name "Your Name"', label: "Tell git your name" },
      { command: 'git config --global user.email "you@example.com"', label: "Tell git your email" },
      { command: "cd ~/dev-vocab/build-demo", label: "Go into the project" },
      { command: "git init", label: "Turn the folder into a repository" },
      { command: "ls -a", label: "Look for the hidden .git folder" },
      { command: "git status", label: "See what git thinks is here" },
      { command: "cat .gitignore", label: "Check what's excluded" },
      { command: "git add .", label: "Stage everything" },
      { command: "git status", label: "See it staged, in green" },
      { command: 'git commit -m "Initial commit: Vite React starter with feature flag demo"', label: "Make your first commit" },
      { manual: true, label: "Open src/App.jsx in the editor pane and change the heading text, then save" },
      { command: "git diff", label: "Read the diff of your change" },
      { command: "git add src/App.jsx", label: "Stage the change" },
      { command: 'git commit -m "Change greeting text"', label: "Commit it" },
      { command: "git log --oneline", label: "Read the history" },
      { command: "git switch -c feature/new-heading", label: "Create and switch to a new branch" },
      { command: "git branch", label: "Confirm which branch you're on" },
      { manual: true, label: "Change the heading again in the editor, to something obviously different" },
      { command: "git add .", label: "Stage it" },
      { command: 'git commit -m "Try a new heading style"', label: "Commit on the feature branch" },
      { command: "git switch main", label: "Switch back — watch the file change" },
      { command: "git switch feature/new-heading", label: "Switch again — watch it change back" },
    ],
    day6: [
      { command: "git switch main", label: "Make sure you're on main" },
      { manual: true, label: "Change the same heading line in the editor, to something different again" },
      { command: "git add .", label: "Stage it" },
      { command: 'git commit -m "Change heading on main"', label: "Commit on main" },
      { command: "git push", label: "Push main" },
      { command: "git switch feature/new-heading", label: "Switch to your feature branch" },
      { command: "git merge main", label: "Merge main in — this is where the conflict happens" },
      { manual: true, label: "Open src/App.jsx, resolve the conflict, delete the marker lines, save" },
      { command: "git add src/App.jsx", label: "Stage the resolved file" },
      { command: 'git commit -m "Resolve conflict between new heading and main"', label: "Commit the resolution" },
      { command: "git push", label: "Push the resolution" },
    ],
  };
});
