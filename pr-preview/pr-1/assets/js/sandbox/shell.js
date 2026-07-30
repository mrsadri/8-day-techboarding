/* Command dispatcher: 13 shell commands + 18 git forms (PLAN.md 5.3). Any
 * input outside that closed contract gets one of three specified responses
 * — never a bare generic error. */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) {
    module.exports = factory(require("./fs.js"), require("./git.js"));
  } else {
    root.SEShell = factory(root.SEFs, root.SEGit);
  }
})(typeof self !== "undefined" ? self : this, function (Fs, Git) {
  "use strict";

  var SHELL_COMMANDS = ["pwd", "ls", "cd", "mkdir", "touch", "cat", "echo", "rm", "cp", "mv", "head", "clear", "history"];
  var GIT_FORMS = ["config", "init", "status", "add", "commit", "log", "diff", "branch", "switch", "checkout", "merge", "remote", "push", "pull", "revert", "clone"];
  var OUT_OF_SCOPE = ["npm", "node", "sudo", "apt", "curl", "code", "vim", "nano", "wsl", "du", "ssh", "python", "python3"];
  var UNSUPPORTED_FLAGS = {
    "ls -R": true,
  };

  function tokenize(line) {
    var out = [];
    var re = /"([^"]*)"|(\S+)/g;
    var m;
    while ((m = re.exec(line))) out.push(m[1] !== undefined ? m[1] : m[2]);
    return out;
  }

  function newSandboxState() {
    return {
      fs: Fs.newState(),
      git: null,
      gitRoot: null,
      gitConfig: Git.newGlobalConfig(),
      history: [],
    };
  }

  function ensureGit(state, root) {
    if (!state.git) {
      state.gitRoot = root || state.fs.cwd;
      state.git = Git.newGitState(state.gitRoot);
    }
    return state.git;
  }

  function outOfScopeMessage(cmd, hint) {
    return (
      cmd + ": not simulated here.\n" +
      "This sandbox has no network and no " + (cmd === "npm" || cmd === "node" ? "Node" : "shell of that kind") + ". " +
      "`" + cmd + "` is real work" + (hint ? ", " + hint : "") + " in your own terminal."
    );
  }

  function execute(state, rawLine, opts) {
    opts = opts || {};
    var line = rawLine.trim();
    if (!line) return { ok: true, output: "" };
    state.history.push(line);

    var argv = tokenize(line);
    var cmd = argv[0];
    var rest = argv.slice(1);

    if (cmd === "help") {
      return {
        ok: true,
        output:
          "Shell: " + SHELL_COMMANDS.join(", ") + "\n" +
          "Git: " + GIT_FORMS.map(function (g) { return "git " + g; }).join(", ") + "\n" +
          "Type `reset` to start this exercise over.",
      };
    }
    if (cmd === "reset") return { ok: true, output: "__RESET__" };

    if (SHELL_COMMANDS.indexOf(cmd) !== -1) {
      if (cmd === "clear") return { ok: true, output: "__CLEAR__" };
      if (cmd === "history") return { ok: true, output: state.history.map(function (h, i) { return i + 1 + "  " + h; }).join("\n") };
      if (cmd === "ls" && rest.indexOf("-R") !== -1) {
        return { ok: false, output: "ls: only `-a`, `-l`, and `-la` are supported here." };
      }
      return Fs.commands[cmd](state.fs, rest);
    }

    if (cmd === "git") {
      var sub = rest[0];
      if (sub === "config") return Git.commands.config(state.gitConfig, rest.slice(1));
      if (sub === "init") { ensureGit(state, state.fs.cwd); return Git.commands.init(state.fs, state.git); }
      if (GIT_FORMS.indexOf(sub) !== -1) {
        if (!state.git) ensureGit(state, state.fs.cwd);
        if (sub === "commit" && rest.indexOf("-m") === -1) {
          return {
            ok: false,
            output: "git commit: only `git commit -m \"message\"` is supported here.\n" +
              "Committing with no message normally opens an editor — the sandbox refuses instead of stranding you in one.",
          };
        }
        return Git.commands[sub](state.fs, state.git, rest.slice(1), state.gitConfig["user.name"]);
      }
      if (sub === "rebase" || sub === "stash" || sub === "cherry-pick") {
        return { ok: false, output: "git " + sub + ": not supported here. This sandbox covers: " + GIT_FORMS.map(function (g) { return "git " + g; }).join(", ") + "." };
      }
      return { ok: false, output: "git: '" + sub + "' is not a git command supported here. Run `help` to see what is." };
    }

    if (OUT_OF_SCOPE.indexOf(cmd) !== -1) {
      return { ok: false, output: outOfScopeMessage(cmd, opts.outOfScopeHint) };
    }

    return { ok: false, output: "bash: " + cmd + ": command not found" };
  }

  return { newSandboxState: newSandboxState, execute: execute, tokenize: tokenize, ensureGit: ensureGit };
});
