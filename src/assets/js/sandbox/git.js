/* A model of git, not an implementation (PLAN.md 5.3). Commits store full
 * snapshots (these seeds hold under 20 files), hashes are short and stable
 * within a session, and the only merge case handled is the day 6 scenario:
 * a whole-file conflict when both sides changed the same content
 * differently. No rebase, no stash, no cherry-pick, no detached HEAD. */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) module.exports = factory(require("./fs.js"));
  else root.SEGit = factory(root.SEFs);
})(typeof self !== "undefined" ? self : this, function (Fs) {
  "use strict";

  function hash(content, seed) {
    // FNV-1a, truncated to 7 hex chars — short, stable, copy-pasteable,
    // not real SHA-1 (PLAN.md 5.3 explicitly does not need real hashes).
    var str = content + "|" + seed;
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h * 0x01000193) >>> 0;
    }
    return ("0000000" + h.toString(16)).slice(-7);
  }

  function newGitState(repoAbsPath) {
    return {
      initialized: false,
      root: repoAbsPath,
      HEAD: { branch: "main" },
      branches: {},
      commits: {},
      index: {},
      ignore: [],
      remotes: {},
      mergeState: null,
      lastPushedBranch: null,
    };
  }

  function newGlobalConfig() { return {}; }

  // --- Path helpers relative to the repo root --------------------------------

  function listWorkingFiles(state, git) {
    var out = {};
    (function walk(node, prefix) {
      Object.keys(node.children).sort().forEach(function (name) {
        var child = node.children[name];
        var rel = prefix ? prefix + "/" + name : name;
        if (child.type === "dir") walk(child, rel);
        else out[rel] = child.content;
      });
    })(Fs.getNode(state, git.root, false) || Fs.dir(""), "");
    return out;
  }

  function isIgnored(git, relPath) {
    return git.ignore.some(function (pattern) {
      if (pattern === relPath) return true;
      if (relPath === pattern || relPath.indexOf(pattern + "/") === 0) return true;
      if (pattern.charAt(0) === "*" && relPath.endsWith(pattern.slice(1))) return true;
      return false;
    });
  }

  function parseGitignore(content) {
    return (content || "")
      .split("\n")
      .map(function (l) { return l.trim(); })
      .filter(function (l) { return l && l.charAt(0) !== "#"; });
  }

  function currentBranchName(git) { return git.HEAD.branch; }
  function currentCommitHash(git) { return git.branches[currentBranchName(git)]; }
  function currentTree(git) {
    var h = currentCommitHash(git);
    return h ? git.commits[h].tree : {};
  }

  // --- Commands ---------------------------------------------------------

  function config(gitConfig, args) {
    var isGlobal = args.indexOf("--global") !== -1;
    var rest = args.filter(function (a) { return a !== "--global"; });
    if (rest[0] === "--list") {
      return {
        ok: true,
        output: Object.keys(gitConfig).map(function (k) { return k + "=" + gitConfig[k]; }).join("\n"),
      };
    }
    var key = rest[0];
    var value = (rest[1] || "").replace(/^"|"$/g, "");
    if (!key) return { ok: false, output: "usage: git config [--global] <key> <value>" };
    gitConfig[key] = value;
    return { ok: true, output: "" };
  }

  function init(state, git) {
    git.initialized = true;
    git.branches["main"] = null;
    git.HEAD = { branch: "main" };
    var repoNode = Fs.getNode(state, git.root, false);
    if (repoNode && repoNode.type === "dir" && !repoNode.children[".git"]) {
      repoNode.children[".git"] = Fs.dir(".git");
    }
    var gi = Fs.getNode(state, git.root + "/.gitignore", false);
    if (gi) git.ignore = parseGitignore(gi.content);
    return { ok: true, output: "Initialized empty Git repository in " + git.root + "/.git/" };
  }

  function requireInit(git) {
    if (!git.initialized) return { ok: false, output: "fatal: not a git repository (or any of the parent directories): .git" };
    return null;
  }

  function status(state, git) {
    var err = requireInit(git);
    if (err) return err;
    var working = listWorkingFiles(state, git);
    var tree = currentTree(git);
    var index = git.index;
    var staged = [], notStaged = [], untracked = [];
    var allPaths = new Set(Object.keys(tree).concat(Object.keys(index)).concat(Object.keys(working)));

    allPaths.forEach(function (p) {
      var inWorking = Object.prototype.hasOwnProperty.call(working, p);
      var inIndex = Object.prototype.hasOwnProperty.call(index, p);
      var inTree = Object.prototype.hasOwnProperty.call(tree, p);
      if (isIgnored(git, p)) return;

      if (!inIndex && !inTree && inWorking) { untracked.push(p); return; }
      if (inIndex && !inTree) staged.push({ path: p, kind: "new file" });
      else if (inIndex && inTree && index[p] !== tree[p]) staged.push({ path: p, kind: "modified" });
      else if (!inIndex && inTree && !inWorking) staged.push({ path: p, kind: "deleted" });

      if (inIndex && inWorking && index[p] !== working[p]) notStaged.push({ path: p, kind: "modified" });
      if (inIndex && !inWorking) notStaged.push({ path: p, kind: "deleted" });
    });

    var lines = ["On branch " + currentBranchName(git)];
    var rich = [{ text: lines[0], cls: "" }];
    if (git.mergeState) {
      lines.push("You have unmerged paths.");
      rich.push({ text: "You have unmerged paths.", cls: "" });
    }
    if (staged.length) {
      lines.push("Changes to be committed:");
      rich.push({ text: "Changes to be committed:", cls: "" });
      staged.forEach(function (s) {
        var t = "\t" + s.kind + ":   " + s.path;
        lines.push(t);
        rich.push({ text: t, cls: "diff-added" });
      });
    }
    if (notStaged.length) {
      lines.push("Changes not staged for commit:");
      rich.push({ text: "Changes not staged for commit:", cls: "" });
      notStaged.forEach(function (s) {
        var t = "\t" + s.kind + ":   " + s.path;
        lines.push(t);
        rich.push({ text: t, cls: "diff-removed" });
      });
    }
    if (untracked.length) {
      lines.push("Untracked files:");
      rich.push({ text: "Untracked files:", cls: "" });
      untracked.sort().forEach(function (p) {
        lines.push("\t" + p);
        rich.push({ text: "\t" + p, cls: "diff-removed" });
      });
    }
    if (!staged.length && !notStaged.length && !untracked.length) {
      lines.push("nothing to commit, working tree clean");
      rich.push({ text: "nothing to commit, working tree clean", cls: "" });
    }
    return { ok: true, output: lines.join("\n"), richLines: rich };
  }

  function add(state, git, args) {
    var err = requireInit(git); if (err) return err;
    var working = listWorkingFiles(state, git);
    if (args[0] === ".") {
      Object.keys(working).forEach(function (p) { if (!isIgnored(git, p)) git.index[p] = working[p]; });
      return { ok: true, output: "" };
    }
    if (!args.length) return { ok: false, output: "Nothing specified, nothing added." };
    for (var i = 0; i < args.length; i++) {
      var rel = args[i].replace(/^\.\//, "");
      if (!(rel in working)) return { ok: false, output: "fatal: pathspec '" + args[i] + "' did not match any files" };
      git.index[rel] = working[rel];
    }
    return { ok: true, output: "" };
  }

  function commit(state, git, args, author) {
    var err = requireInit(git); if (err) return err;
    var mIdx = args.indexOf("-m");
    if (mIdx === -1 || !args[mIdx + 1]) return { ok: false, output: 'error: switch `m\' requires a value\nhint: use `git commit -m "message"` — the sandbox does not support opening an editor.' };
    var message = args[mIdx + 1];
    var tree = currentTree(git);
    var same = Object.keys(git.index).length === Object.keys(tree).length &&
      Object.keys(git.index).every(function (k) { return tree[k] === git.index[k]; });
    if (same) return { ok: false, output: "nothing to commit, working tree clean" };
    var parentHash = currentCommitHash(git);
    var newTree = Object.assign({}, git.index);
    var h = hash(JSON.stringify(newTree) + message, Object.keys(git.commits).length);
    git.commits[h] = { hash: h, parents: parentHash ? [parentHash] : [], message: message, author: author || "learner", tree: newTree, timestamp: Date.now() };
    git.branches[currentBranchName(git)] = h;
    var fileCount = Object.keys(newTree).length;
    var branchLabel = currentBranchName(git) + (parentHash ? "" : " (root-commit)");
    return { ok: true, output: "[" + branchLabel + " " + h + "] " + message + "\n " + fileCount + " file(s) changed" };
  }

  function log(state, git, args) {
    var err = requireInit(git); if (err) return err;
    var oneline = args.indexOf("--oneline") !== -1;
    var h = currentCommitHash(git);
    if (!h) return { ok: true, output: "" };
    var out = [];
    while (h) {
      var c = git.commits[h];
      if (oneline) out.push(h + " " + c.message);
      else out.push("commit " + h + "\nAuthor: " + c.author + "\n\n    " + c.message + "\n");
      h = c.parents[0];
    }
    return { ok: true, output: out.join(oneline ? "\n" : "\n") };
  }

  function lineDiff(a, b) {
    var aLines = (a || "").split("\n");
    var bLines = (b || "").split("\n");
    var out = [];
    var max = Math.max(aLines.length, bLines.length);
    for (var i = 0; i < max; i++) {
      if (aLines[i] === bLines[i]) continue;
      if (aLines[i] !== undefined) out.push({ text: "-" + aLines[i], cls: "diff-removed" });
      if (bLines[i] !== undefined) out.push({ text: "+" + bLines[i], cls: "diff-added" });
    }
    return out;
  }

  function diff(state, git) {
    var err = requireInit(git); if (err) return err;
    var working = listWorkingFiles(state, git);
    var rich = [];
    Object.keys(git.index).forEach(function (p) {
      if (working[p] !== undefined && working[p] !== git.index[p]) {
        rich.push({ text: "diff --git a/" + p + " b/" + p, cls: "" });
        rich = rich.concat(lineDiff(git.index[p], working[p]));
      }
    });
    return { ok: true, output: rich.map(function (r) { return r.text; }).join("\n"), richLines: rich };
  }

  function branch(state, git, args) {
    var err = requireInit(git); if (err) return err;
    var mIdx = args.indexOf("-M");
    if (mIdx !== -1) {
      var newName = args[mIdx + 1];
      var oldName = currentBranchName(git);
      git.branches[newName] = git.branches[oldName];
      delete git.branches[oldName];
      git.HEAD.branch = newName;
      return { ok: true, output: "" };
    }
    return {
      ok: true,
      output: Object.keys(git.branches).sort().map(function (b) {
        return (b === currentBranchName(git) ? "* " : "  ") + b;
      }).join("\n"),
    };
  }

  function replaceWorkingTree(state, git, fromTree, toTree) {
    Object.keys(fromTree).forEach(function (p) {
      if (!(p in toTree)) {
        var pn = Fs.getParentAndName(state, git.root + "/" + p);
        if (pn.parent) delete pn.parent.children[pn.name];
      }
    });
    Object.keys(toTree).forEach(function (p) {
      var full = git.root + "/" + p;
      var dirParts = p.split("/").slice(0, -1);
      if (dirParts.length) {
        var built = git.root;
        dirParts.forEach(function (seg) {
          var node = Fs.getNode(state, built, false);
          if (!node.children[seg]) node.children[seg] = Fs.dir(seg);
          built += "/" + seg;
        });
      }
      var pn = Fs.getParentAndName(state, full);
      pn.parent.children[pn.name] = Fs.file(pn.name, toTree[p]);
    });
  }

  function doSwitch(state, git, args, isCheckout) {
    var err = requireInit(git); if (err) return err;
    var createIdx = args.indexOf(isCheckout ? "-b" : "-c");
    var name = createIdx !== -1 ? args[createIdx + 1] : args[0];
    if (!name) return { ok: false, output: "usage: git " + (isCheckout ? "checkout" : "switch") + " <branch>" };
    var fromTree = currentTree(git);
    if (createIdx !== -1) {
      if (git.branches[name] !== undefined) return { ok: false, output: "fatal: a branch named '" + name + "' already exists" };
      git.branches[name] = currentCommitHash(git);
      git.HEAD.branch = name;
      return { ok: true, output: "Switched to a new branch '" + name + "'" };
    }
    if (git.branches[name] === undefined) return { ok: false, output: "fatal: invalid reference: " + name };
    git.HEAD.branch = name;
    var toTree = currentTree(git);
    replaceWorkingTree(state, git, fromTree, toTree);
    git.index = Object.assign({}, toTree);
    return { ok: true, output: "Switched to branch '" + name + "'" };
  }

  function mergeBase(git, a, b) {
    var ancestors = new Set();
    var h = a;
    while (h) { ancestors.add(h); h = git.commits[h].parents[0]; }
    h = b;
    while (h) { if (ancestors.has(h)) return h; h = git.commits[h].parents[0]; }
    return null;
  }

  function merge(state, git, args) {
    var err = requireInit(git); if (err) return err;
    var branchName = args[0];
    if (!branchName || git.branches[branchName] === undefined) return { ok: false, output: "merge: " + branchName + " - not something we can merge" };
    var oursHash = currentCommitHash(git);
    var theirsHash = git.branches[branchName];
    if (oursHash === theirsHash) return { ok: true, output: "Already up to date." };
    var baseHash = mergeBase(git, oursHash, theirsHash);
    var base = baseHash ? git.commits[baseHash].tree : {};
    var ours = git.commits[oursHash].tree;
    var theirs = git.commits[theirsHash].tree;

    if (baseHash === oursHash) {
      // fast-forward
      git.branches[currentBranchName(git)] = theirsHash;
      replaceWorkingTree(state, git, ours, theirs);
      git.index = Object.assign({}, theirs);
      return { ok: true, output: "Updating " + oursHash + ".." + theirsHash + "\nFast-forward" };
    }

    var merged = {};
    var conflicts = [];
    var paths = new Set(Object.keys(base).concat(Object.keys(ours), Object.keys(theirs)));
    paths.forEach(function (p) {
      var b = base[p], o = ours[p], t = theirs[p];
      if (o === t) { if (o !== undefined) merged[p] = o; return; }
      if (o === b) { if (t !== undefined) merged[p] = t; return; }
      if (t === b) { if (o !== undefined) merged[p] = o; return; }
      merged[p] = "<<<<<<< HEAD\n" + (o || "") + "\n=======\n" + (t || "") + "\n>>>>>>> " + branchName;
      conflicts.push(p);
    });

    replaceWorkingTree(state, git, ours, merged);
    git.index = Object.assign({}, merged);
    for (var p2 in merged) { if (!conflicts.includes(p2)) git.index[p2] = merged[p2]; }

    if (conflicts.length) {
      git.mergeState = { incoming: branchName, conflicts: conflicts };
      return {
        ok: true,
        output: "Auto-merging " + conflicts[0] + "\nCONFLICT (content): Merge conflict in " + conflicts[0] + "\nAutomatic merge failed; fix conflicts and then commit the result.",
      };
    }
    var h = hash(JSON.stringify(merged) + "merge", Object.keys(git.commits).length);
    git.commits[h] = { hash: h, parents: [oursHash, theirsHash], message: "Merge branch '" + branchName + "'", author: "learner", tree: merged, timestamp: Date.now() };
    git.branches[currentBranchName(git)] = h;
    return { ok: true, output: "Merge made by the 'ort' strategy." };
  }

  function remoteAdd(git, args) {
    if (args[0] !== "add" || !args[1] || !args[2]) return { ok: false, output: "usage: git remote add <name> <url>" };
    git.remotes[args[1]] = { url: args[2], branches: {} };
    return { ok: true, output: "" };
  }

  function remoteV(git) {
    var lines = [];
    Object.keys(git.remotes).forEach(function (name) {
      lines.push(name + "\t" + git.remotes[name].url + " (fetch)");
      lines.push(name + "\t" + git.remotes[name].url + " (push)");
    });
    return { ok: true, output: lines.join("\n") };
  }

  function push(state, git, args) {
    var err = requireInit(git); if (err) return err;
    if (!git.remotes.origin) return { ok: false, output: "fatal: 'origin' does not appear to be a git repository\nfatal: Could not read from remote repository." };
    var branchName = currentBranchName(git);
    git.remotes.origin.branches[branchName] = currentCommitHash(git);
    git.lastPushedBranch = branchName;
    return { ok: true, output: "To " + git.remotes.origin.url + "\n * [new branch]      " + branchName + " -> " + branchName };
  }

  function pull(state, git) {
    var err = requireInit(git); if (err) return err;
    if (!git.remotes.origin) return { ok: false, output: "fatal: No remote repository specified." };
    var branchName = currentBranchName(git);
    var remoteHash = git.remotes.origin.branches[branchName];
    if (!remoteHash || remoteHash === currentCommitHash(git)) return { ok: true, output: "Already up to date." };
    var fromTree = currentTree(git);
    git.branches[branchName] = remoteHash;
    var toTree = currentTree(git);
    replaceWorkingTree(state, git, fromTree, toTree);
    git.index = Object.assign({}, toTree);
    return { ok: true, output: "Updating\nFast-forward" };
  }

  function revert(state, git, args) {
    var err = requireInit(git); if (err) return err;
    var targetHash = args[0];
    var target = git.commits[targetHash];
    if (!target) return { ok: false, output: "fatal: bad revision '" + targetHash + "'" };
    var parentTree = target.parents[0] ? git.commits[target.parents[0]].tree : {};
    var newTree = Object.assign({}, currentTree(git));
    var paths = new Set(Object.keys(target.tree).concat(Object.keys(parentTree)));
    paths.forEach(function (p) {
      if (parentTree[p] === undefined) delete newTree[p];
      else newTree[p] = parentTree[p];
    });
    var h = hash(JSON.stringify(newTree) + "revert", Object.keys(git.commits).length);
    var msg = 'Revert "' + target.message + '"';
    git.commits[h] = { hash: h, parents: [currentCommitHash(git)], message: msg, author: "learner", tree: newTree, timestamp: Date.now() };
    git.branches[currentBranchName(git)] = h;
    replaceWorkingTree(state, git, currentTree(git), newTree);
    git.index = Object.assign({}, newTree);
    return { ok: true, output: "[" + currentBranchName(git) + " " + h + "] " + msg };
  }

  function clone(args) {
    return { ok: false, output: "fatal: unable to access '" + (args[0] || "") + "': this sandbox has no network. `git clone` only works against real GitHub, in your real terminal." };
  }

  return {
    newGitState: newGitState,
    newGlobalConfig: newGlobalConfig,
    hash: hash,
    commands: {
      config: config, init: init, status: status, add: add, commit: commit, log: log, diff: diff,
      branch: branch, switch: function (s, g, a) { return doSwitch(s, g, a, false); },
      checkout: function (s, g, a) { return doSwitch(s, g, a, true); },
      merge: merge, remote: function (s, g, a) { return a[0] === "-v" ? remoteV(g) : remoteAdd(g, a); },
      push: push, pull: pull, revert: revert, clone: clone,
    },
  };
});
