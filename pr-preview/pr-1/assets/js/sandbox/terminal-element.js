/* <se-terminal data-seed="setup|day5|day6"> — the terminal sandbox UI
 * (PLAN.md 5.3). Loads its seed, renders a scrollback + input line, an
 * optional paired file editor and branch/index panel for the git seeds, and
 * an optional guided-steps checklist. Framework-free, no bundler. */
(function () {
  "use strict";
  if (typeof window === "undefined" || !window.customElements) return;
  var Fs = window.SEFs, Git = window.SEGit, Shell = window.SEShell, Seeds = window.SESeeds, Guided = window.SEGuided;
  if (!Fs || !Shell || !Seeds) return;

  var SEED_BUILDERS = {
    setup: Seeds.setupPractice,
    day5: Seeds.day5BuildDemo,
    day6: Seeds.day6Conflict,
  };
  var GIT_ROOTS = {
    day5: "/home/learner/dev-vocab/build-demo",
    day6: "/home/learner/dev-vocab/build-demo",
  };

  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function normalizeCmd(s) {
    return s.trim().replace(/\s+/g, " ").replace(/'/g, '"');
  }

class SETerminal extends HTMLElement {
    constructor() { super(); }
  }

  SETerminal.prototype.connectedCallback = function () {
    var seedName = this.getAttribute("data-seed") || "setup";
    this.seedName = seedName;
    this.gitRoot = GIT_ROOTS[seedName];
    this.guidedSteps = Guided && Guided[seedName] ? Guided[seedName] : null;
    this.stepIndex = 0;
    this.histIndex = -1;
    this.build();
    this.resetState();
  };

  SETerminal.prototype.build = function () {
    this.innerHTML =
      '<div class="se-term-toolbar">' +
      '<span class="se-term-title">Simulated terminal</span>' +
      '<div class="se-term-actions">' +
      '<button type="button" class="se-term-btn" data-action="help">help</button>' +
      '<button type="button" class="se-term-btn se-term-btn--reset" data-action="reset">Reset</button>' +
      "</div></div>" +
      '<div class="se-term-layout">' +
      '<div class="se-term-main">' +
      '<div class="se-term-screen" role="log" aria-live="polite"></div>' +
      '<div class="se-term-inputline">' +
      '<span class="se-term-prompt"></span>' +
      '<input class="se-term-input" autocomplete="off" spellcheck="false" aria-label="Terminal input">' +
      "</div></div>" +
      '<div class="se-term-side">' +
      (this.gitRoot ? '<div class="se-term-panel se-term-git-panel"></div><div class="se-term-panel se-term-files-panel"></div>' : "") +
      (this.guidedSteps ? '<div class="se-term-panel se-term-guided-panel"></div>' : "") +
      "</div></div>";

    this.screen = this.querySelector(".se-term-screen");
    this.input = this.querySelector(".se-term-input");
    this.prompt = this.querySelector(".se-term-prompt");
    this.gitPanel = this.querySelector(".se-term-git-panel");
    this.filesPanel = this.querySelector(".se-term-files-panel");
    this.guidedPanel = this.querySelector(".se-term-guided-panel");

    var self = this;
    this.querySelector('[data-action="reset"]').addEventListener("click", function () {
      if (confirm("Reset this exercise? Everything you've typed here will be lost.")) self.resetState();
    });
    this.querySelector('[data-action="help"]').addEventListener("click", function () {
      self.runLine("help");
    });
    this.input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var val = self.input.value;
        self.input.value = "";
        self.histIndex = -1;
        self.runLine(val);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        self.historyStep(1);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        self.historyStep(-1);
      } else if (e.key === "Tab") {
        e.preventDefault();
        self.tabComplete();
      }
    });
    this.screen.addEventListener("click", function () { self.input.focus(); });
  };

  SETerminal.prototype.resetState = function () {
    this.state = SEED_BUILDERS[this.seedName]();
    this.stepIndex = 0;
    this.screen.innerHTML = "";
    this.printSystem("Simulated terminal — real commands, no real machine. Type `help` for what's supported.");
    this.renderPrompt();
    this.renderPanels();
    this.input.focus();
  };

  SETerminal.prototype.renderPrompt = function () {
    var short = this.state.fs.cwd.replace(/^\/home\/learner/, "~");
    this.prompt.textContent = "learner@sandbox:" + short + "$";
  };

  SETerminal.prototype.printSystem = function (text) {
    var div = document.createElement("div");
    div.className = "se-term-line se-term-line--system";
    div.textContent = text;
    this.screen.appendChild(div);
  };

  SETerminal.prototype.printCommand = function (promptText, cmdText) {
    var div = document.createElement("div");
    div.className = "se-term-line se-term-line--cmd";
    div.innerHTML = '<span class="se-term-prompt-echo">' + escapeHtml(promptText) + "</span> " + escapeHtml(cmdText);
    this.screen.appendChild(div);
  };

  SETerminal.prototype.printResult = function (result) {
    if (!result.output) return;
    if (result.richLines) {
      result.richLines.forEach(function (l) {
        var div = document.createElement("div");
        div.className = "se-term-line" + (l.cls ? " " + l.cls : "");
        div.textContent = l.text;
        this.screen.appendChild(div);
      }, this);
      return;
    }
    result.output.split("\n").forEach(function (line) {
      var div = document.createElement("div");
      div.className = "se-term-line" + (result.ok === false ? " se-term-line--error" : "");
      div.textContent = line;
      this.screen.appendChild(div);
    }, this);
  };

  SETerminal.prototype.historyStep = function (delta) {
    var hist = this.state.history;
    if (!hist.length) return;
    this.histIndex = Math.max(-1, Math.min(hist.length - 1, this.histIndex + delta));
    this.input.value = this.histIndex === -1 ? "" : hist[hist.length - 1 - this.histIndex];
  };

  SETerminal.prototype.tabComplete = function () {
    var val = this.input.value;
    var parts = val.split(" ");
    var last = parts[parts.length - 1];
    var node = Fs.getNode(this.state.fs, ".");
    if (!node || node.type !== "dir") return;
    var matches = Object.keys(node.children).filter(function (n) { return n.indexOf(last) === 0; });
    if (matches.length === 1) {
      parts[parts.length - 1] = matches[0] + (node.children[matches[0]].type === "dir" ? "/" : "");
      this.input.value = parts.join(" ");
    } else if (matches.length > 1) {
      this.printCommand(this.prompt.textContent, val);
      this.printSystem(matches.join("  "));
    }
  };

  SETerminal.prototype.runLine = function (raw) {
    var promptText = this.prompt.textContent;
    this.printCommand(promptText, raw);
    var result = Shell.execute(this.state, raw);
    if (result.output === "__CLEAR__") { this.screen.innerHTML = ""; }
    else if (result.output === "__RESET__") { this.resetState(); return; }
    else this.printResult(result);
    this.renderPrompt();
    this.renderPanels();
    this.advanceGuided(raw, result);
    this.screen.scrollTop = this.screen.scrollHeight;
  };

  SETerminal.prototype.advanceGuided = function (raw, result) {
    if (!this.guidedSteps || result.ok === false) return;
    var step = this.guidedSteps[this.stepIndex];
    if (!step || step.manual) return;
    if (normalizeCmd(raw) === normalizeCmd(step.command)) {
      this.stepIndex++;
      this.renderPanels();
    }
  };

  SETerminal.prototype.renderPanels = function () {
    if (this.gitPanel) this.renderGitPanel();
    if (this.filesPanel) this.renderFilesPanel();
    if (this.guidedPanel) this.renderGuidedPanel();
  };

  SETerminal.prototype.renderGitPanel = function () {
    var git = this.state.git;
    if (!git || !git.initialized) {
      this.gitPanel.innerHTML = '<h3>Git</h3><p class="se-term-muted">Not a repository yet.</p>';
      return;
    }
    var current = git.HEAD.branch;
    var branchesHtml = Object.keys(git.branches).sort().map(function (b) {
      return '<li class="' + (b === current ? "se-term-branch--current" : "") + '">' + (b === current ? "* " : "") + escapeHtml(b) + "</li>";
    }).join("");
    var h = git.branches[current];
    var log = [];
    while (h && log.length < 5) { log.push(git.commits[h]); h = git.commits[h].parents[0]; }
    var logHtml = log.map(function (c) { return "<li><code>" + c.hash + "</code> " + escapeHtml(c.message) + "</li>"; }).join("");
    var indexCount = Object.keys(git.index || {}).length;
    this.gitPanel.innerHTML =
      "<h3>Git</h3>" +
      '<p><strong>Branch:</strong> ' + escapeHtml(current) + "</p>" +
      "<ul class=\"se-term-branch-list\">" + branchesHtml + "</ul>" +
      '<p class="se-term-muted">Index: ' + indexCount + " file(s) staged</p>" +
      (log.length ? "<p><strong>Log:</strong></p><ul class=\"se-term-log-list\">" + logHtml + "</ul>" : "");
  };

  SETerminal.prototype.renderFilesPanel = function () {
    var self = this;
    var repoNode = Fs.getNode(this.state.fs, this.gitRoot, false);
    var files = [];
    (function walk(node, prefix) {
      Object.keys(node.children).sort().forEach(function (name) {
        if (name === ".git" || name === "node_modules") return;
        var child = node.children[name];
        var rel = prefix ? prefix + "/" + name : name;
        if (child.type === "dir") walk(child, rel);
        else files.push(rel);
      });
    })(repoNode, "");

    if (!this._openFile || files.indexOf(this._openFile) === -1) this._openFile = files.indexOf("src/App.jsx") !== -1 ? "src/App.jsx" : files[0];

    var listHtml = files.map(function (f) {
      return '<button type="button" class="se-term-file-btn' + (f === self._openFile ? " se-term-file-btn--active" : "") + '" data-file="' + escapeHtml(f) + '">' + escapeHtml(f) + "</button>";
    }).join("");

    var openNode = this._openFile ? Fs.getNode(this.state.fs, this.gitRoot + "/" + this._openFile, false) : null;
    this.filesPanel.innerHTML =
      '<h3>Files <span class="se-term-muted">(paired editor)</span></h3>' +
      '<div class="se-term-file-list">' + listHtml + "</div>" +
      '<textarea class="se-term-editor" spellcheck="false">' + escapeHtml(openNode ? openNode.content : "") + "</textarea>" +
      '<p class="se-term-muted">Editing here is the same as editing in VS Code — save happens as you type.</p>';

    this.filesPanel.querySelectorAll(".se-term-file-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        self._openFile = btn.getAttribute("data-file");
        self.renderFilesPanel();
      });
    });
    var textarea = this.filesPanel.querySelector(".se-term-editor");
    textarea.addEventListener("input", function () {
      var node = Fs.getNode(self.state.fs, self.gitRoot + "/" + self._openFile, false);
      if (node) node.content = textarea.value;
    });
  };

  SETerminal.prototype.renderGuidedPanel = function () {
    var self = this;
    var stepsHtml = this.guidedSteps.map(function (step, i) {
      var cls = i < self.stepIndex ? "se-term-step--done" : i === self.stepIndex ? "se-term-step--current" : "";
      return '<li class="' + cls + '">' + escapeHtml(step.label) + (step.manual ? " <em>(edit in the files panel)</em>" : "") + "</li>";
    }).join("");
    var current = this.guidedSteps[this.stepIndex];
    var showBtn = current && !current.manual
      ? '<button type="button" class="se-term-btn" data-action="reveal">Show me the command</button>'
      : current && current.manual
      ? '<button type="button" class="se-term-btn" data-action="mark-done">Mark this step done</button>'
      : "";
    this.guidedPanel.innerHTML =
      "<h3>Guided steps</h3>" +
      '<ol class="se-term-step-list">' + stepsHtml + "</ol>" +
      showBtn;
    var revealBtn = this.guidedPanel.querySelector('[data-action="reveal"]');
    if (revealBtn) revealBtn.addEventListener("click", function () { self.input.value = current.command; self.input.focus(); });
    var markBtn = this.guidedPanel.querySelector('[data-action="mark-done"]');
    if (markBtn) markBtn.addEventListener("click", function () { self.stepIndex++; self.renderPanels(); });
  };

  window.customElements.define("se-terminal", SETerminal);
})();
