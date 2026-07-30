"use strict";
// Mounts each sandbox custom element in a fake DOM (jsdom) and drives basic
// interaction. This is what caught the custom elements being defined with
// ES5-style prototype inheritance instead of a real `class ... extends
// HTMLElement` — a bug the Custom Elements spec rejects silently enough
// that it would have shipped broken to every real browser.
const test = require("node:test");
const assert = require("node:assert/strict");
const { JSDOM } = require("jsdom");
const fs = require("fs");
const path = require("path");

function loadPage() {
  const dom = new JSDOM("<!doctype html><html><body></body></html>", { runScripts: "dangerously", url: "https://example.test/" });
  const win = dom.window;
  win.fetch = () => Promise.reject(new Error("no network in test"));
  win.navigator.clipboard = { writeText: () => Promise.resolve() };
  const files = [
    "src/assets/js/sandbox/fs.js",
    "src/assets/js/sandbox/git.js",
    "src/assets/js/sandbox/shell.js",
    "src/assets/js/sandbox/seeds.js",
    "src/assets/js/sandbox/guided.js",
    "src/assets/js/sandbox/terminal-element.js",
    "src/assets/js/sandbox/code-editor-element.js",
    "src/assets/js/sandbox/api-sandbox-element.js",
  ];
  files.forEach((f) => {
    const code = fs.readFileSync(path.join(__dirname, "..", f), "utf8");
    win.eval(code);
  });
  return win;
}

test("se-terminal mounts for all three seeds and runs a command", async () => {
  for (const seed of ["setup", "day5", "day6"]) {
    const win = loadPage();
    const doc = win.document;
    const el = doc.createElement("se-terminal");
    el.setAttribute("data-seed", seed);
    doc.body.appendChild(el);
    assert.ok(el.querySelector(".se-term-screen"), "seed " + seed + " should render a screen");
    el.runLine("pwd");
    assert.match(el.screen.textContent, /\/home\/learner/);
    el.runLine("help");
    assert.match(el.screen.textContent, /git status/);
  }
});

test("se-terminal guided mode advances on a matching command (day5)", async () => {
  const win = loadPage();
  const doc = win.document;
  const el = doc.createElement("se-terminal");
  el.setAttribute("data-seed", "day5");
  doc.body.appendChild(el);
  assert.equal(el.stepIndex, 0);
  el.runLine('git config --global user.name "Your Name"');
  assert.equal(el.stepIndex, 1);
  el.runLine('git config --global user.email "you@example.com"');
  assert.equal(el.stepIndex, 2);
});

test("se-terminal reset button restores initial state", async () => {
  const win = loadPage();
  const doc = win.document;
  const el = doc.createElement("se-terminal");
  el.setAttribute("data-seed", "day5");
  doc.body.appendChild(el);
  el.runLine("mkdir somewhere");
  el.resetState();
  const result = require("../src/assets/js/sandbox/fs.js").commands.ls(el.state.fs, []);
  assert.doesNotMatch(result.output, /somewhere/);
});

test("se-code-editor mounts for both exercises and toggles the flag", async () => {
  for (const exercise of ["day4-flag", "day7-json"]) {
    const win = loadPage();
    const doc = win.document;
    const el = doc.createElement("se-code-editor");
    el.setAttribute("data-exercise", exercise);
    doc.body.appendChild(el);
    assert.ok(el.querySelector(".ce-preview"), exercise + " should render a preview iframe");
    assert.ok(el.querySelector(".ce-html").value.length > 0);
  }
  const win = loadPage();
  const doc = win.document;
  const el = doc.createElement("se-code-editor");
  el.setAttribute("data-exercise", "day4-flag");
  doc.body.appendChild(el);
  const flagInput = el.querySelector(".ce-flag-input");
  assert.ok(flagInput, "day4-flag should render a flag toggle");
  assert.equal(el.flagState, false);
  flagInput.checked = true;
  flagInput.dispatchEvent(new win.Event("change"));
  assert.equal(el.flagState, true);
});

test("se-api-sandbox mounts, enforces the host allow-list, and falls back offline", async () => {
  const win = loadPage();
  const doc = win.document;
  const el = doc.createElement("se-api-sandbox");
  doc.body.appendChild(el);
  assert.ok(el.querySelector(".api-url"));
  assert.equal(el.hostAllowed(), true);

  el.url = "https://evil.example.com/steal";
  el.urlInput.value = el.url;
  el.send();
  assert.match(el.tabContent.textContent, /api\.github\.com/);

  el.presetId = "octocat";
  el.url = "https://api.github.com/users/octocat";
  await el.send();
  await new Promise((r) => setTimeout(r, 10));
  assert.match(el.tabContent.textContent, /saved example|octocat/i);
});
