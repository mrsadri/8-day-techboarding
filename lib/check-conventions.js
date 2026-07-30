"use strict";
// Content-convention linter (PLAN.md section 8): the glossary/nav/quiz
// generators all depend on conventions the corpus follows by habit, not by
// rule (C-01's "### heading with a backtick is a term" and the ten-section
// day-chapter skeleton). This fails the build the moment a chapter deviates,
// converting an invisible convention into an enforced one.
const { getChapters } = require("./parse");

const DAY_SECTIONS = [
  "Why this matters",
  "Learning objectives",
  "Terms introduced today",
  "Hands-on task",
  "Conversation task",
  "Written exercise",
  "Time budget",
  "End-of-day check-in",
  "By now you should be able to",
  "Resources",
];

const REQUIRED_TERM_LABELS = ["In plain words.", "Example.", "Why a designer cares."];

const problems = [];

function check(condition, message) {
  if (!condition) problems.push(message);
}

const chapters = getChapters();

for (const chapter of chapters) {
  if (chapter.kind === "day") {
    const titles = chapter.sections.map((s) => s.title);
    check(
      titles.length === DAY_SECTIONS.length && titles.every((t, i) => t === DAY_SECTIONS[i]),
      `${chapter.file}: expected the ten canonical day sections in order (${DAY_SECTIONS.join(" / ")}), got (${titles.join(" / ")})`
    );
  } else if (chapter.kind === "setup") {
    const titles = chapter.sections.map((s) => s.title);
    ["Part 1", "Part 2", "Part 3", "Part 4"].forEach((prefix) => {
      check(
        titles.some((t) => t.indexOf(prefix) === 0),
        `${chapter.file}: expected a section titled "${prefix}: ..." (setup's C-02 structure), none found`
      );
    });
    check(titles.includes("By now you should be able to"), `${chapter.file}: missing "By now you should be able to"`);
    check(titles.includes("Resources"), `${chapter.file}: missing "Resources"`);
  }

  for (const term of chapter.terms) {
    // Setup's Part 3 (the six shell commands) is a deliberate exception:
    // it teaches live commands with a "what you should see" style, not the
    // In plain words / Example / Why a designer cares term-entry format.
    if (term.sectionTitle && term.sectionTitle.indexOf("Part 3") === 0) continue;
    let cursor = -1;
    for (const label of REQUIRED_TERM_LABELS) {
      const idx = term.bodyRaw.indexOf(label, cursor + 1);
      check(idx !== -1, `${chapter.file}: term "${term.display}" is missing the "${label}" paragraph the glossary parser expects`);
      if (idx !== -1) cursor = idx;
    }
  }
}

if (problems.length) {
  console.error(`Content-convention check failed (${problems.length} problem(s)):`);
  problems.forEach((p) => console.error("  - " + p));
  process.exit(1);
} else {
  console.log(`Content-convention check passed (${chapters.length} chapters, ${chapters.reduce((n, c) => n + c.terms.length, 0)} terms).`);
}
