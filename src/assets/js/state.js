/* Tech Fluency for Designers — client-side progress state.
 * One versioned localStorage key, no backend, no accounts (PLAN.md section 6).
 * Exposed as window.SEState for the rest of the progress UI to use.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "speaking-engineering:v1";
  var SCHEMA_VERSION = 1;

  function emptyState() {
    var now = new Date().toISOString();
    return {
      schemaVersion: SCHEMA_VERSION,
      mode: null, // "team" | "solo" | null (undecided)
      startedAt: now,
      lastActiveAt: now,
      dismissedNotice: false,
      tasks: {},
      capability: {},
      terms: {},
      answers: {},
      teamLinks: {},
      exportedDayPrompt: {}, // chapterSlug -> true once the export nudge has shown
    };
  }

  function migrate(raw) {
    if (!raw || typeof raw !== "object") return emptyState();
    if (raw.schemaVersion === SCHEMA_VERSION) return raw;
    // No migrations exist yet beyond v1. If an unknown future version is
    // ever read by an older build, fail safe rather than corrupt it.
    if (raw.schemaVersion > SCHEMA_VERSION) return raw;
    raw.schemaVersion = SCHEMA_VERSION;
    return Object.assign(emptyState(), raw);
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return emptyState();
      return migrate(JSON.parse(raw));
    } catch (e) {
      return emptyState();
    }
  }

  var state = load();
  var listeners = [];

  function notify() {
    listeners.forEach(function (fn) {
      try { fn(state); } catch (e) {}
    });
    window.dispatchEvent(new CustomEvent("se:state-changed", { detail: state }));
  }

  function persist() {
    state.lastActiveAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* storage full or blocked; state still works for this page view */
    }
    notify();
  }

  function onChange(fn) {
    listeners.push(fn);
    return function unsubscribe() {
      listeners = listeners.filter(function (f) { return f !== fn; });
    };
  }

  function getState() { return state; }

  function setTask(key, done) {
    state.tasks[key] = done ? "done" : "todo";
    persist();
  }

  var CAP_STATES = ["not-yet", "shaky", "confident"];
  function cycleCapability(id) {
    var current = state.capability[id] || "not-yet";
    var idx = (CAP_STATES.indexOf(current) + 1) % CAP_STATES.length;
    state.capability[id] = CAP_STATES[idx];
    persist();
    return state.capability[id];
  }

  function cycleTerm(slug) {
    var current = state.terms[slug] || "not-yet";
    var idx = (CAP_STATES.indexOf(current) + 1) % CAP_STATES.length;
    state.terms[slug] = CAP_STATES[idx];
    persist();
    return state.terms[slug];
  }

  var TRISTATE_ORDER = { "not-yet": 0, shaky: 1, confident: 2 };
  // Only raises a term's confidence, never lowers it — used when a quiz
  // answer demonstrates knowledge (PLAN.md 5.2, "wire term confidence to
  // quiz outcomes"). A wrong answer never downgrades a term the learner had
  // already marked confident from a previous, unrelated pass.
  function raiseTerm(slug, value) {
    var current = state.terms[slug] || "not-yet";
    if ((TRISTATE_ORDER[value] || 0) > (TRISTATE_ORDER[current] || 0)) {
      state.terms[slug] = value;
      persist();
    }
  }

  function setTeamLink(key, value) {
    state.teamLinks[key] = value;
    persist();
  }

  function setMode(mode) {
    state.mode = mode;
    persist();
  }

  function dismissNotice() {
    state.dismissedNotice = true;
    persist();
  }

  function wipe() {
    state = emptyState();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    notify();
  }

  function exportData() {
    return JSON.stringify(state, null, 2);
  }

  // Rank functions used by merge-on-import so a partial file never regresses
  // more-complete local state (PLAN.md 5.1 failure-mode table, "two devices
  // diverge").
  var TASK_RANK = { todo: 0, done: 1 };
  var TRISTATE_RANK = { "not-yet": 0, shaky: 1, confident: 2 };

  function mergeByRank(target, incoming, rank) {
    var changed = 0, added = 0;
    Object.keys(incoming || {}).forEach(function (key) {
      var incomingVal = incoming[key];
      if (!(key in target)) {
        target[key] = incomingVal;
        added++;
      } else if ((rank[incomingVal] || 0) > (rank[target[key]] || 0)) {
        target[key] = incomingVal;
        changed++;
      }
    });
    return { added: added, changed: changed };
  }

  function mergeStrings(target, incoming) {
    var changed = 0, added = 0;
    Object.keys(incoming || {}).forEach(function (key) {
      var incomingVal = incoming[key];
      if (!incomingVal) return;
      if (!target[key]) {
        target[key] = incomingVal;
        added++;
      } else if (target[key] !== incomingVal && incomingVal.length > target[key].length) {
        target[key] = incomingVal;
        changed++;
      }
    });
    return { added: added, changed: changed };
  }

  function importMerge(jsonText) {
    var incoming;
    try {
      incoming = migrate(JSON.parse(jsonText));
    } catch (e) {
      return { ok: false, error: "That file isn't valid exported progress JSON." };
    }
    var summary = { tasks: mergeByRank(state.tasks, incoming.tasks, TASK_RANK) };
    summary.capability = mergeByRank(state.capability, incoming.capability, TRISTATE_RANK);
    summary.terms = mergeByRank(state.terms, incoming.terms, TRISTATE_RANK);
    summary.answers = mergeStrings(state.answers, incoming.answers);
    summary.teamLinks = mergeStrings(state.teamLinks, incoming.teamLinks);
    if (!state.mode && incoming.mode) state.mode = incoming.mode;
    persist();
    return { ok: true, summary: summary };
  }

  // --- Resume computation (PLAN.md 4.4) ---------------------------------
  var TASK_ORDER = ["read", "handson", "conversation", "written", "checkin"];

  function computeResume(siteData) {
    var chapters = siteData.chapters.slice().sort(function (a, b) { return a.day - b.day; });
    var highestStartedIdx = -1;
    chapters.forEach(function (c, i) {
      var anyDone = c.taskKeys.some(function (k) { return state.tasks[c.slug + "::" + k] === "done"; });
      if (anyDone) highestStartedIdx = i;
    });

    if (highestStartedIdx === -1) {
      return { type: "start", chapter: chapters[0] };
    }

    var chapter = chapters[highestStartedIdx];
    var orderedKeys = TASK_ORDER.filter(function (k) { return chapter.taskKeys.indexOf(k) !== -1; });
    var nextKey = orderedKeys.find(function (k) { return state.tasks[chapter.slug + "::" + k] !== "done"; });

    if (nextKey) {
      return { type: "continue", chapter: chapter, taskKey: nextKey };
    }
    var next = chapters[highestStartedIdx + 1];
    if (!next) return { type: "complete", chapter: chapter };
    return { type: "continue", chapter: next, taskKey: "read" };
  }

  function daysSinceLastActive() {
    var last = new Date(state.lastActiveAt).getTime();
    return Math.floor((Date.now() - last) / 86400000);
  }

  function dayComplete(chapterMeta) {
    return chapterMeta.taskKeys.every(function (k) { return state.tasks[chapterMeta.slug + "::" + k] === "done"; });
  }

  window.SEState = {
    getState: getState,
    onChange: onChange,
    setTask: setTask,
    cycleCapability: cycleCapability,
    cycleTerm: cycleTerm,
    raiseTerm: raiseTerm,
    setTeamLink: setTeamLink,
    setMode: setMode,
    dismissNotice: dismissNotice,
    wipe: wipe,
    exportData: exportData,
    importMerge: importMerge,
    computeResume: computeResume,
    daysSinceLastActive: daysSinceLastActive,
    dayComplete: dayComplete,
    CAP_STATES: CAP_STATES,
  };
})();
