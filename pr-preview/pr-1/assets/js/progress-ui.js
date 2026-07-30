/* Hydrates static HTML with the progress state from state.js: checkboxes,
 * capability/term toggles, team-link inputs, the mode switch, the home page
 * resume hero, and the single top-of-page banner slot. */
(function () {
  "use strict";
  if (!window.SEState) return;
  var S = window.SEState;

  function fetchSiteData() {
    return fetch(window.SE_PATH_PREFIX + "assets/data/site-data.json").then(function (r) { return r.json(); });
  }

  function labelFor(key) {
    var labels = {
      read: "I've read this chapter",
      handson: "Hands-on task done",
      conversation: "Conversation done",
      written: "Written exercise done",
      checkin: "Check-in done",
    };
    return labels[key] || key;
  }

  // --- Task checkboxes ----------------------------------------------------
  function hydrateTasks() {
    var boxes = document.querySelectorAll("[data-task-key]");
    boxes.forEach(function (box) {
      var key = box.getAttribute("data-task-key");
      box.checked = S.getState().tasks[key] === "done";
      box.addEventListener("change", function () {
        S.setTask(key, box.checked);
        maybeShowExportNudge();
      });
    });
  }

  // --- Capability (3-state) toggles ---------------------------------------
  var CAP_LABEL = { "not-yet": "Not yet", shaky: "Shaky", confident: "Confident" };
  function hydrateCapability() {
    document.querySelectorAll("[data-cap-id]").forEach(function (btn) {
      var id = btn.getAttribute("data-cap-id");
      render();
      function render() {
        var val = S.getState().capability[id] || "not-yet";
        btn.textContent = CAP_LABEL[val];
        btn.className = "tristate tristate--" + val;
      }
      btn.addEventListener("click", function () {
        S.cycleCapability(id);
        render();
      });
    });
  }

  // --- Term confidence toggles ---------------------------------------------
  function hydrateTerms() {
    document.querySelectorAll("[data-term-slug]").forEach(function (btn) {
      var slug = btn.getAttribute("data-term-slug");
      render();
      function render() {
        var val = S.getState().terms[slug] || "not-yet";
        btn.textContent = CAP_LABEL[val];
        btn.className = "tristate tristate--sm tristate--" + val;
        btn.title = "How well do you know “" + (btn.dataset.termName || slug) + "”? Click to cycle.";
      }
      btn.addEventListener("click", function () {
        S.cycleTerm(slug);
        render();
      });
    });
  }

  // --- Team-link inputs -----------------------------------------------------
  function hydrateTeamLinks() {
    document.querySelectorAll(".team-link-input").forEach(function (input) {
      var key = input.getAttribute("data-marker");
      input.value = S.getState().teamLinks[key] || "";
      var t;
      input.addEventListener("input", function () {
        clearTimeout(t);
        t = setTimeout(function () { S.setTeamLink(key, input.value); }, 300);
      });
    });
  }

  // --- Mode (team / solo) ---------------------------------------------------
  function applyModeAttr() {
    var mode = S.getState().mode || "team";
    document.body.setAttribute("data-mode", mode);
  }
  function hydrateModeSwitch() {
    document.querySelectorAll("[data-set-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        S.setMode(btn.getAttribute("data-set-mode"));
        applyModeAttr();
        renderBanner();
        document.querySelectorAll("[data-current-mode]").forEach(function (el) {
          el.textContent = S.getState().mode || "team";
        });
      });
    });
  }

  // --- Single top banner slot ------------------------------------------------
  function bannerSlot() { return document.getElementById("se-banner"); }

  function maybeShowExportNudge() {
    fetchSiteData().then(function (siteData) {
      var state = S.getState();
      var path = location.pathname;
      var chapter = siteData.chapters.find(function (c) {
        return path.indexOf(c.slug + "/") !== -1 || path === window.SE_PATH_PREFIX.slice(0, -1) + c.slug + "/";
      });
      if (!chapter) return;
      if (S.dayComplete(chapter) && !state.exportedDayPrompt[chapter.slug]) {
        state.exportedDayPrompt[chapter.slug] = true;
        showBanner(
          "day-done",
          (chapter.kind === "setup" ? "Setup" : "Day " + chapter.day) +
            " done. Progress lives only in this browser — worth exporting it now.",
          [{ label: "Export progress", action: doExport }, { label: "Dismiss", action: hideBanner }]
        );
      }
    });
  }

  function doExport() {
    var blob = new Blob([S.exportData()], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "speaking-engineering-progress.json";
    a.click();
    hideBanner();
  }

  function hideBanner() {
    var slot = bannerSlot();
    if (slot) slot.innerHTML = "";
  }

  function showBanner(kind, text, actions) {
    var slot = bannerSlot();
    if (!slot) return;
    var div = document.createElement("div");
    div.className = "se-banner se-banner--" + kind;
    var p = document.createElement("span");
    p.textContent = text;
    div.appendChild(p);
    (actions || []).forEach(function (a) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "se-banner-action";
      btn.textContent = a.label;
      btn.addEventListener("click", a.action);
      div.appendChild(btn);
    });
    slot.innerHTML = "";
    slot.appendChild(div);
  }

  function renderBanner() {
    var state = S.getState();
    if (!state.mode) {
      showBanner(
        "mode",
        "Quick one: are you doing this program with a manager and a team, or solo?",
        [
          { label: "With a team", action: function () { S.setMode("team"); applyModeAttr(); renderBanner(); } },
          { label: "Solo", action: function () { S.setMode("solo"); applyModeAttr(); renderBanner(); } },
        ]
      );
      return;
    }
    if (!state.dismissedNotice) {
      showBanner(
        "notice",
        "Your progress on this site is saved only in this browser — no account, no server. " +
          "Export it from the Progress page before switching devices or clearing browser data.",
        [
          { label: "Got it", action: function () { S.dismissNotice(); hideBanner(); } },
          { label: "Progress page", action: function () { location.href = window.SE_PATH_PREFIX + "progress/"; } },
        ]
      );
      return;
    }
    maybeShowExportNudge();
  }

  // --- Home page resume hero -------------------------------------------------
  function hydrateResumeHero() {
    var el = document.getElementById("resume-hero");
    if (!el) return;
    fetchSiteData().then(function (siteData) {
      var resume = S.computeResume(siteData);
      var prefix = window.SE_PATH_PREFIX;
      var html;
      if (resume.type === "start") {
        return; // static hero already says "start with setup"
      } else if (resume.type === "complete") {
        html =
          '<p class="eyebrow">You’ve finished all 8 days</p>' +
          "<h1>Nice work.</h1>" +
          '<p class="hero-lede">That’s the whole program. Come back to the ' +
          '<a href="' + prefix + 'glossary/">glossary</a> whenever a term slips, and ' +
          "revisit your confusion list before your next design review.</p>";
      } else {
        var chapterLabel = resume.chapter.kind === "setup" ? "Setup" : "Day " + resume.chapter.day;
        var days = S.daysSinceLastActive();
        var gap = days >= 3 ? '<p class="hero-lede">It’s been about ' + days + " days since your last visit.</p>" : "";
        html =
          '<p class="eyebrow">Continue where you left off</p>' +
          "<h1>" + chapterLabel + ": " + resume.chapter.title.replace(/^Day \d+: /, "") + "</h1>" +
          '<p class="hero-tagline">Next: ' + labelFor(resume.taskKey) + "</p>" +
          gap +
          '<div class="hero-actions"><a class="button button--primary" href="' +
          prefix + resume.chapter.slug.slice(1) + "/#" + (resume.taskKey === "read" ? "" : sectionForTask(resume.taskKey)) +
          '">Continue →</a></div>';
      }
      el.innerHTML = html;
      el.hidden = false;
      var staticHero = document.getElementById("static-hero");
      if (staticHero) staticHero.hidden = true;
    });
  }

  function sectionForTask(key) {
    return (
      {
        handson: "hands-on-task",
        conversation: "conversation-task",
        written: "written-exercise",
        checkin: "end-of-day-check-in",
      }[key] || ""
    );
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyModeAttr();
    hydrateTasks();
    hydrateCapability();
    hydrateTerms();
    hydrateTeamLinks();
    hydrateModeSwitch();
    hydrateResumeHero();
    renderBanner();
  });
})();
