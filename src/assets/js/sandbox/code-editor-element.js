/* <se-code-editor data-exercise="day4-flag|day7-json"> — the three-pane
 * HTML/CSS/JS editor with a sandboxed iframe preview (PLAN.md 5.5). Exactly
 * two fixed exercises; no blank instance anywhere on the site. */
(function () {
  "use strict";
  if (typeof window === "undefined" || !window.customElements) return;

  var EXERCISES = {
    "day4-flag": {
      html: '<h1 id="greeting"></h1>',
      css: "h1 { font-family: sans-serif; }",
      js:
        "document.getElementById(\"greeting\").textContent =\n" +
        "  FEATURE_FLAGS.newGreeting ? \"Welcome back\" : \"Hello\";\n",
      flag: { key: "newGreeting", label: "newGreeting", initial: false },
      note:
        "You are not learning to write this. You are learning to recognise what it does. " +
        "Flip the flag above — the JS pane never changes, because a real feature flag is " +
        "configured remotely, not in the file.",
      original:
        "const FEATURES = { newGreeting: false };\n\n" +
        "function Greeting() {\n" +
        "  return <h1>{FEATURES.newGreeting ? \"Welcome back\" : \"Hello\"}</h1>;\n" +
        "}",
    },
    "day7-json": {
      html: '<pre id="output" style="font-family:monospace;"></pre>',
      css: "",
      js:
        "const response = {\n" +
        '  id: 8842,\n' +
        '  status: "active",\n' +
        "  premium: 4500000,\n" +
        '  holder: { name: "Ali Rezaei" }\n' +
        "};\n\n" +
        "// Write an expression that pulls the holder's name out of the object:\n" +
        "const holderName = response.holder.name; // <-- try changing this\n\n" +
        'document.getElementById("output").textContent = "holder.name = " + holderName;\n',
      note: "You are not learning to write this. You are learning to find any value inside a JSON response.",
    },
  };

  class CECodeEditor extends HTMLElement {
    constructor() { super(); }
  }

  CECodeEditor.prototype.connectedCallback = function () {
    var key = this.getAttribute("data-exercise");
    var ex = EXERCISES[key];
    if (!ex) { this.textContent = "Unknown exercise: " + key; return; }
    this.exercise = ex;
    this.flagState = ex.flag ? ex.flag.initial : null;
    this.build();
    this.renderPreview();
  };

  CECodeEditor.prototype.build = function () {
    var ex = this.exercise;
    this.innerHTML =
      (ex.flag
        ? '<div class="ce-flag-panel">' +
          '<label class="ce-flag-toggle"><input type="checkbox" class="ce-flag-input"' + (ex.flag.initial ? " checked" : "") + '> <span>FEATURE_FLAGS.' + ex.flag.key + "</span></label>" +
          '<span class="ce-flag-hint">Configured from outside the code, like a real flag service would be.</span>' +
          "</div>"
        : "") +
      '<div class="ce-panes">' +
      '<div class="ce-pane"><label>HTML</label><textarea class="ce-html" spellcheck="false"></textarea></div>' +
      '<div class="ce-pane"><label>CSS</label><textarea class="ce-css" spellcheck="false"></textarea></div>' +
      '<div class="ce-pane"><label>JS</label><textarea class="ce-js" spellcheck="false"></textarea></div>' +
      "</div>" +
      '<div class="ce-preview-wrap"><label>Preview</label><iframe class="ce-preview" title="Preview" sandbox="allow-scripts"></iframe></div>' +
      '<p class="sandbox-note">' + ex.note + "</p>" +
      (ex.original
        ? "<details class=\"ce-original\"><summary>See the original React/JSX version</summary><pre>" +
          ex.original.replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }) +
          "</pre></details>"
        : "");

    this.htmlBox = this.querySelector(".ce-html");
    this.cssBox = this.querySelector(".ce-css");
    this.jsBox = this.querySelector(".ce-js");
    this.iframe = this.querySelector(".ce-preview");
    this.htmlBox.value = ex.html;
    this.cssBox.value = ex.css;
    this.jsBox.value = ex.js;

    var self = this;
    var timer;
    [this.htmlBox, this.cssBox, this.jsBox].forEach(function (box) {
      box.addEventListener("input", function () {
        clearTimeout(timer);
        timer = setTimeout(function () { self.renderPreview(); }, 250);
      });
    });

    var flagInput = this.querySelector(".ce-flag-input");
    if (flagInput) {
      flagInput.addEventListener("change", function () {
        self.flagState = flagInput.checked;
        self.renderPreview();
      });
    }
  };

  CECodeEditor.prototype.renderPreview = function () {
    var ex = this.exercise;
    var flagScript = ex.flag ? "window.FEATURE_FLAGS = { " + ex.flag.key + ": " + (this.flagState ? "true" : "false") + " };" : "";
    var srcdoc =
      "<!doctype html><html><head><style>" + this.cssBox.value + "</style></head><body>" +
      this.htmlBox.value +
      "<script>" + flagScript + "<\/script>" +
      "<script>try{" + this.jsBox.value + "}catch(e){document.body.insertAdjacentHTML('beforeend','<pre style=\"color:#b5651d\">'+e+'<\/pre>');}<\/script>" +
      "</body></html>";
    this.iframe.setAttribute("srcdoc", srcdoc);
  };

  window.customElements.define("se-code-editor", CECodeEditor);
})();
