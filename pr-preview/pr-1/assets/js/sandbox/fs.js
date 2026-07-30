/* In-memory filesystem model for the terminal sandbox (PLAN.md 5.3).
 * Deliberately not a real filesystem: a plain, serializable tree plus the
 * 13 shell commands the curriculum actually teaches. Case-sensitive on
 * purpose (00:355's `cd Practice` vs `cd practice` lesson depends on it). */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) module.exports = factory();
  else root.SEFs = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function dir(name) { return { type: "dir", name: name, children: {} }; }
  function file(name, content) { return { type: "file", name: name, content: content || "" }; }

  function newState() {
    var home = dir("learner");
    var root = dir("");
    root.children["home"] = dir("home");
    root.children["home"].children["learner"] = home;
    return { root: root, cwd: "/home/learner", home: "/home/learner", prevCwd: "/home/learner" };
  }

  function splitPath(p) {
    return p.split("/").filter(function (s) { return s.length > 0; });
  }

  // Resolves a user-typed path (absolute, relative, ~, ., .., -) to an
  // absolute, normalized array of path segments.
  function resolveParts(state, input) {
    var base;
    var p = input || "";
    if (p === "-") p = state.prevCwd;
    if (p.indexOf("~") === 0) p = state.home + p.slice(1);
    if (p.charAt(0) === "/") base = [];
    else base = splitPath(state.cwd);
    var parts = base.concat(splitPath(p));
    var out = [];
    parts.forEach(function (seg) {
      if (seg === "." || seg === "") return;
      if (seg === "..") out.pop();
      else out.push(seg);
    });
    return out;
  }

  function resolve(state, input) {
    return "/" + resolveParts(state, input).join("/");
  }

  function getNode(state, absPathOrInput, fromCwd) {
    var parts = fromCwd === false ? splitPath(absPathOrInput) : resolveParts(state, absPathOrInput);
    var node = state.root;
    for (var i = 0; i < parts.length; i++) {
      if (!node || node.type !== "dir" || !node.children[parts[i]]) return null;
      node = node.children[parts[i]];
    }
    return node;
  }

  function getParentAndName(state, input) {
    var parts = resolveParts(state, input);
    var name = parts.pop();
    var parent = state.root;
    for (var i = 0; i < parts.length; i++) {
      if (!parent.children[parts[i]] || parent.children[parts[i]].type !== "dir") return { parent: null, name: name };
      parent = parent.children[parts[i]];
    }
    return { parent: parent, name: name };
  }

  function isHidden(name) { return name.charAt(0) === "."; }

  // --- Commands -------------------------------------------------------------

  function pwd(state) { return { ok: true, output: state.cwd }; }

  function cd(state, args) {
    var target = args[0] || "~";
    var abs = resolve(state, target);
    var node = getNode(state, abs, false);
    if (!node) return { ok: false, output: "bash: cd: " + target + ": No such file or directory" };
    if (node.type !== "dir") return { ok: false, output: "bash: cd: " + target + ": Not a directory" };
    state.prevCwd = state.cwd;
    state.cwd = abs === "" ? "/" : abs;
    return { ok: true, output: "" };
  }

  function ls(state, args) {
    var flags = args.filter(function (a) { return a.charAt(0) === "-"; }).join("");
    var showAll = flags.indexOf("a") !== -1;
    var long = flags.indexOf("l") !== -1;
    var pathArg = args.filter(function (a) { return a.charAt(0) !== "-"; })[0];
    var node = getNode(state, pathArg || ".");
    if (!node) return { ok: false, output: "ls: cannot access '" + pathArg + "': No such file or directory" };
    if (node.type === "file") return { ok: true, output: node.name };
    var names = Object.keys(node.children)
      .filter(function (n) { return showAll || !isHidden(n); })
      .sort();
    if (long) {
      return {
        ok: true,
        output: names
          .map(function (n) {
            var child = node.children[n];
            var kind = child.type === "dir" ? "d" : "-";
            var size = child.type === "file" ? child.content.length : 0;
            return kind + "rwxr-xr-x  1 learner learner  " + size + "  " + n + (child.type === "dir" ? "/" : "");
          })
          .join("\n"),
      };
    }
    return { ok: true, output: names.map(function (n) { return node.children[n].type === "dir" ? n + "/" : n; }).join("  ") };
  }

  function mkdirOne(state, target, recursive) {
    var parts = resolveParts(state, target);
    var node = state.root;
    for (var i = 0; i < parts.length; i++) {
      var seg = parts[i];
      var last = i === parts.length - 1;
      if (!node.children[seg]) {
        if (!last && !recursive) return false;
        node.children[seg] = dir(seg);
      } else if (node.children[seg].type !== "dir") {
        return false;
      }
      node = node.children[seg];
    }
    return true;
  }

  function mkdir(state, args) {
    var recursive = args.indexOf("-p") !== -1;
    var targets = args.filter(function (a) { return a !== "-p"; });
    if (!targets.length) return { ok: false, output: "mkdir: missing operand" };
    for (var i = 0; i < targets.length; i++) {
      if (!mkdirOne(state, targets[i], recursive)) {
        return { ok: false, output: "mkdir: cannot create directory '" + targets[i] + "': No such file or directory" };
      }
    }
    return { ok: true, output: "" };
  }

  function touch(state, args) {
    if (!args.length) return { ok: false, output: "touch: missing file operand" };
    args.forEach(function (target) {
      var pn = getParentAndName(state, target);
      if (pn.parent && !pn.parent.children[pn.name]) pn.parent.children[pn.name] = file(pn.name, "");
    });
    return { ok: true, output: "" };
  }

  function cat(state, args) {
    if (!args.length) return { ok: false, output: "cat: missing operand" };
    var outputs = [];
    for (var i = 0; i < args.length; i++) {
      var node = getNode(state, args[i]);
      if (!node) return { ok: false, output: "cat: " + args[i] + ": No such file or directory" };
      if (node.type === "dir") return { ok: false, output: "cat: " + args[i] + ": Is a directory" };
      outputs.push(node.content);
    }
    return { ok: true, output: outputs.join("\n") };
  }

  function echo(state, args) {
    var appendIdx = args.indexOf(">>");
    var writeIdx = args.indexOf(">");
    var redirIdx = appendIdx !== -1 ? appendIdx : writeIdx;
    var text = (redirIdx === -1 ? args : args.slice(0, redirIdx)).join(" ").replace(/^"|"$/g, "");
    if (redirIdx === -1) return { ok: true, output: text };
    var target = args[redirIdx + 1];
    if (!target) return { ok: false, output: "bash: syntax error near unexpected token `newline'" };
    var pn = getParentAndName(state, target);
    if (!pn.parent) return { ok: false, output: "bash: " + target + ": No such file or directory" };
    var existing = pn.parent.children[pn.name];
    if (appendIdx !== -1 && existing && existing.type === "file") existing.content += (existing.content ? "\n" : "") + text;
    else pn.parent.children[pn.name] = file(pn.name, text);
    return { ok: true, output: "" };
  }

  function rmOne(state, target, recursive, force) {
    var pn = getParentAndName(state, target);
    if (!pn.parent || !pn.parent.children[pn.name]) return force ? true : "rm: cannot remove '" + target + "': No such file or directory";
    var node = pn.parent.children[pn.name];
    if (node.type === "dir" && Object.keys(node.children).length && !recursive) {
      return "rm: cannot remove '" + target + "': Is a directory";
    }
    delete pn.parent.children[pn.name];
    return true;
  }

  function rm(state, args) {
    var recursive = args.indexOf("-r") !== -1 || args.indexOf("-rf") !== -1 || args.indexOf("-fr") !== -1;
    var force = args.indexOf("-f") !== -1 || args.indexOf("-rf") !== -1 || args.indexOf("-fr") !== -1;
    var targets = args.filter(function (a) { return a.charAt(0) !== "-"; });
    if (!targets.length) return { ok: false, output: "rm: missing operand" };
    for (var i = 0; i < targets.length; i++) {
      var result = rmOne(state, targets[i], recursive, force);
      if (result !== true) return { ok: false, output: result };
    }
    return { ok: true, output: "" };
  }

  function cloneNode(node) {
    if (node.type === "file") return file(node.name, node.content);
    var d = dir(node.name);
    Object.keys(node.children).forEach(function (k) { d.children[k] = cloneNode(node.children[k]); });
    return d;
  }

  function cp(state, args) {
    var recursive = args.indexOf("-r") !== -1;
    var rest = args.filter(function (a) { return a !== "-r"; });
    if (rest.length < 2) return { ok: false, output: "cp: missing destination file operand" };
    var src = getNode(state, rest[0]);
    if (!src) return { ok: false, output: "cp: cannot stat '" + rest[0] + "': No such file or directory" };
    if (src.type === "dir" && !recursive) return { ok: false, output: "cp: -r not specified; omitting directory '" + rest[0] + "'" };
    var pn = getParentAndName(state, rest[1]);
    if (!pn.parent) return { ok: false, output: "cp: cannot create '" + rest[1] + "'" };
    var destExistingDir = pn.parent.children[pn.name] && pn.parent.children[pn.name].type === "dir";
    var copy = cloneNode(src);
    if (destExistingDir) pn.parent.children[pn.name].children[copy.name] = copy;
    else { copy.name = pn.name; pn.parent.children[pn.name] = copy; }
    return { ok: true, output: "" };
  }

  function mv(state, args) {
    if (args.length < 2) return { ok: false, output: "mv: missing destination file operand" };
    var srcPn = getParentAndName(state, args[0]);
    if (!srcPn.parent || !srcPn.parent.children[srcPn.name]) return { ok: false, output: "mv: cannot stat '" + args[0] + "': No such file or directory" };
    var node = srcPn.parent.children[srcPn.name];
    var destPn = getParentAndName(state, args[1]);
    if (!destPn.parent) return { ok: false, output: "mv: cannot move to '" + args[1] + "'" };
    var destIsDir = destPn.parent.children[destPn.name] && destPn.parent.children[destPn.name].type === "dir";
    delete srcPn.parent.children[srcPn.name];
    if (destIsDir) { node.name = srcPn.name; destPn.parent.children[destPn.name].children[node.name] = node; }
    else { node.name = destPn.name; destPn.parent.children[destPn.name] = node; }
    return { ok: true, output: "" };
  }

  function head(state, args) {
    var n = 10;
    var chars = null;
    var nIdx = args.indexOf("-n");
    if (nIdx !== -1) n = parseInt(args[nIdx + 1], 10);
    var cIdx = args.indexOf("-c");
    if (cIdx !== -1) chars = parseInt(args[cIdx + 1], 10);
    var pathArg = args.filter(function (a, i) {
      return a.charAt(0) !== "-" && i !== nIdx + 1 && i !== cIdx + 1;
    })[0];
    var node = pathArg ? getNode(state, pathArg) : null;
    if (pathArg && !node) return { ok: false, output: "head: cannot open '" + pathArg + "' for reading: No such file or directory" };
    var content = node ? node.content : "";
    if (chars !== null) return { ok: true, output: content.slice(0, chars) };
    return { ok: true, output: content.split("\n").slice(0, n).join("\n") };
  }

  return {
    newState: newState,
    dir: dir,
    file: file,
    resolve: resolve,
    resolveParts: resolveParts,
    getNode: getNode,
    getParentAndName: getParentAndName,
    isHidden: isHidden,
    commands: { pwd: pwd, cd: cd, ls: ls, mkdir: mkdir, touch: touch, cat: cat, echo: echo, rm: rm, cp: cp, mv: mv, head: head },
  };
});
