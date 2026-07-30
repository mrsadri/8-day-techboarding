"use strict";
const fs = require("fs");
const path = require("path");
const MarkdownIt = require("markdown-it");
const anchor = require("markdown-it-anchor");
const { PATH_PREFIX } = require("./config");

const md = new MarkdownIt({ html: false, linkify: true, typographer: true }).use(
  anchor,
  { slugify: slugify }
);

const ROOT = path.join(__dirname, "..");

const CHAPTER_META = [
  { file: "00-setup.md", day: 0, kind: "setup", slug: "setup" },
  { file: "01-day-one-how-software-gets-built.md", day: 1, kind: "day" },
  { file: "02-day-two-product-technical-vocabulary.md", day: 2, kind: "day" },
  { file: "03-day-three-environments-and-builds.md", day: 3, kind: "day" },
  { file: "04-day-four-shipping-to-users.md", day: 4, kind: "day" },
  { file: "05-day-five-git-basics.md", day: 5, kind: "day" },
  { file: "06-day-six-working-together-on-code.md", day: 6, kind: "day" },
  { file: "07-day-seven-apis-and-architecture.md", day: 7, kind: "day" },
  { file: "08-day-eight-capstone.md", day: 8, kind: "day" },
];

function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/`/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function splitTopLevelSections(body) {
  // body is everything after the H1. Split on lines starting with "## " (exactly two hashes).
  const lines = body.split("\n");
  const sections = [];
  let current = null;
  for (const line of lines) {
    const m = /^## (.+)$/.exec(line);
    if (m) {
      if (current) sections.push(current);
      current = { title: m[1].trim(), lines: [] };
    } else if (current) {
      current.lines.push(line);
    }
  }
  if (current) sections.push(current);
  return sections.map((s) => ({
    title: s.title,
    id: slugify(s.title),
    raw: s.lines.join("\n").trim(),
  }));
}

function extractTerms(sectionRaw) {
  // Within a section's raw markdown, find ### headings with at least one backtick token.
  const lines = sectionRaw.split("\n");
  const terms = [];
  const nonTermLines = [];
  let current = null;

  function flush() {
    if (current) {
      terms.push(finalizeTerm(current));
      current = null;
    }
  }

  for (const line of lines) {
    const m = /^### (.+)$/.exec(line);
    if (m) {
      const heading = m[1].trim();
      const tokens = [...heading.matchAll(/`([^`]+)`/g)].map((x) => x[1].trim());
      if (tokens.length > 0) {
        flush();
        current = { heading, tokens, bodyLines: [] };
        continue;
      } else {
        // A non-term ### heading (e.g. "Step 1: ..."). Not extracted as a term;
        // keep it in the flowing section content.
        flush();
        nonTermLines.push(line);
        continue;
      }
    }
    if (current) current.bodyLines.push(line);
    else nonTermLines.push(line);
  }
  flush();

  return { terms, restRaw: nonTermLines.join("\n").trim() };
}

function finalizeTerm(t) {
  const { heading, tokens, bodyLines } = t;
  let remainder = heading;
  for (const tok of tokens) remainder = remainder.replace("`" + tok + "`", "");
  const parens = [...remainder.matchAll(/\(([^)]*)\)/g)].map((x) => x[1].trim());
  const remainderNoParens = remainder
    .replace(/\([^)]*\)/g, "")
    .trim()
    .replace(/^[\s/,–—-]+|[\s/,–—-]+$/g, "");
  const noteParts = parens.concat(
    remainderNoParens
      .split(/\s*—\s*/)
      .map((x) => x.trim())
      .filter(Boolean)
  );
  const display = tokens.join(" / ");
  const note = noteParts.length ? noteParts.join(" · ") : null;
  const slug = slugify(tokens[0]);
  const bodyRaw = bodyLines.join("\n").trim();
  return { slug, tokens, display, note, bodyRaw, bodyHtml: md.render(bodyRaw) };
}

function extractResources(sectionsById) {
  const section = sectionsById["resources"];
  if (!section) return [];
  const linkRe = /^- \[([^\]]+)\]\(([^)]+)\)\s*(?:—\s*(.*))?$/;
  return section.raw
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.startsWith("- ["))
    .map((l) => {
      const m = linkRe.exec(l);
      if (!m) return null;
      return { text: m[1], url: m[2], note: m[3] || "" };
    })
    .filter(Boolean);
}

function extractChecklist(sectionsById) {
  const section = sectionsById["by-now-you-should-be-able-to"];
  if (!section) return [];
  return section.raw
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.startsWith("- [ ]"))
    .map((l) => l.replace(/^- \[ \]\s*/, ""));
}

function parseChapter(meta) {
  const filePath = path.join(ROOT, meta.file);
  const raw = fs.readFileSync(filePath, "utf8");
  const h1Match = /^# (.+)$/m.exec(raw);
  const title = h1Match ? h1Match[1].trim() : meta.file;
  const bodyStart = h1Match ? raw.indexOf(h1Match[0]) + h1Match[0].length : 0;
  const body = raw.slice(bodyStart);

  const rawSections = splitTopLevelSections(body);
  const sectionsById = {};
  const terms = [];
  const sections = rawSections.map((s) => {
    const { terms: sectionTerms, restRaw } = extractTerms(s.raw);
    for (const term of sectionTerms) {
      terms.push({ ...term, day: meta.day, file: meta.file, sectionId: s.id, sectionTitle: s.title });
    }
    const section = { ...s, terms: sectionTerms, html: md.render(restRaw) };
    sectionsById[s.id] = { ...s, raw: s.raw };
    return section;
  });

  const daySlug = meta.kind === "setup" ? "/setup" : `/day/${meta.day}`;

  return {
    file: meta.file,
    day: meta.day,
    kind: meta.kind,
    slug: daySlug,
    sourceSlug: slugify(meta.file.replace(/\.md$/, "")),
    title,
    sections,
    terms,
    resources: extractResources(sectionsById),
    checklist: extractChecklist(sectionsById),
  };
}

const SKIP_TAGS = new Set(["a", "code", "pre", "script", "style"]);

function htmlSafeReplace(html, replacer) {
  const parts = html.split(/(<[^>]+>)/);
  let skipDepth = 0;
  let out = "";
  for (const part of parts) {
    const tagMatch = /^<\/?([a-zA-Z0-9]+)/.exec(part);
    if (tagMatch) {
      const tag = tagMatch[1].toLowerCase();
      const isClose = part.startsWith("</");
      if (SKIP_TAGS.has(tag)) {
        if (isClose) skipDepth = Math.max(0, skipDepth - 1);
        else if (!part.endsWith("/>")) skipDepth += 1;
      }
      out += part;
    } else if (skipDepth > 0 || !part) {
      out += part;
    } else {
      out += replacer(part);
    }
  }
  return out;
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Links the first occurrence of each glossary term (by any of its synonym
// tokens) inside a section's flowing prose to its glossary entry. Terms
// defined on a later day than the current chapter render as a distinct
// "forward reference" so an early mention of a later word is an honest
// signal rather than a broken promise (see PLAN.md T-07 through T-11).
function linkTermsInSections(chapters, terms) {
  const minDayBySlug = new Map();
  for (const term of terms) {
    const minDay = Math.min(...term.senses.map((s) => s.day));
    minDayBySlug.set(term.slug, minDay);
  }
  // Longest phrases first so "staging area" wins over "staging".
  const candidates = [];
  for (const term of terms) {
    for (const tok of new Set(term.senses.length ? [term.display, ...term.display.split(" / ")] : [])) {
      candidates.push({ token: tok, slug: term.slug });
    }
  }
  candidates.sort((a, b) => b.token.length - a.token.length);

  for (const chapter of chapters) {
    for (const section of chapter.sections) {
      const linked = new Set();
      let html = section.html;
      for (const { token, slug } of candidates) {
        if (linked.has(slug)) continue;
        const re = new RegExp(`\\b(${escapeRegExp(token)})\\b`, "i");
        let didLink = false;
        html = htmlSafeReplace(html, (text) => {
          if (didLink || linked.has(slug)) return text;
          const m = re.exec(text);
          if (!m) return text;
          didLink = true;
          linked.add(slug);
          const minDay = minDayBySlug.get(slug);
          const forward = chapter.kind === "day" && minDay > chapter.day;
          const cls = forward ? "term-link term-link--forward" : "term-link";
          const titleAttr = forward
            ? ` title="You'll meet this properly on day ${minDay}"`
            : "";
          const before = text.slice(0, m.index);
          const after = text.slice(m.index + m[0].length);
          return (
            before +
            `<a href="${PATH_PREFIX}glossary/#term-${slug}" class="${cls}"${titleAttr}>${m[0]}</a>` +
            after
          );
        });
      }
      section.html = html;
    }
  }
}

// Turns each literal `[Manager to fill in: ...]` marker (kept verbatim in the
// Markdown, see PLAN.md P-03 / section 8) into a small input the learner can
// fill in themselves, saved to localStorage client-side. The public fallback
// sentence written directly into the Markdown right after each marker is left
// untouched — this only replaces the marker line itself.
const MARKER_RE = /<code>\[Manager to fill in:\s*([^\]]*)\]<\/code>/g;

function replaceManagerMarkers(chapters) {
  for (const chapter of chapters) {
    let n = 0;
    for (const section of chapter.sections) {
      section.html = section.html.replace(MARKER_RE, (_m, desc) => {
        n += 1;
        const key = `${chapter.slug}::marker::${n}`;
        const cleanDesc = desc.trim().replace(/"/g, "&quot;");
        return (
          `<span class="team-link" data-marker-key="${key}">` +
          `<span class="team-link-label">Your team's answer: ${cleanDesc}</span>` +
          `<input type="text" class="team-link-input" data-marker="${key}" ` +
          `placeholder="Paste the link or note here — saved only in this browser">` +
          `</span>`
        );
      });
    }
  }
}

// Stable per-chapter ids for the "By now you should be able to" checklist,
// used as localStorage keys for the three-state capability toggle (5.1).
function addChecklistIds(chapters) {
  for (const chapter of chapters) {
    chapter.checklistItems = chapter.checklist.map((text, i) => ({
      id: `${chapter.slug}::cap::${i}`,
      text,
    }));
  }
}

function getChapters() {
  const chapters = CHAPTER_META.map(parseChapter);
  const terms = getTerms(chapters);
  linkTermsInSections(chapters, terms);
  replaceManagerMarkers(chapters);
  addChecklistIds(chapters);
  return chapters;
}

function getTerms(chapters) {
  const bySlug = new Map();
  for (const chapter of chapters) {
    for (const term of chapter.terms) {
      if (!bySlug.has(term.slug)) {
        bySlug.set(term.slug, {
          slug: term.slug,
          display: term.display,
          senses: [],
        });
      }
      bySlug.get(term.slug).senses.push({
        day: term.day,
        file: term.file,
        chapterSlug: chapters.find((c) => c.file === term.file).slug,
        chapterTitle: chapters.find((c) => c.file === term.file).title,
        sectionId: term.sectionId,
        note: term.note,
        bodyHtml: term.bodyHtml,
      });
    }
  }
  return [...bySlug.values()].sort((a, b) => a.display.localeCompare(b.display));
}

function getResources(chapters) {
  const out = [];
  for (const chapter of chapters) {
    for (const r of chapter.resources) {
      out.push({ ...r, day: chapter.day, kind: chapter.kind, chapterTitle: chapter.title, chapterSlug: chapter.slug });
    }
  }
  return out;
}

module.exports = { getChapters, getTerms, getResources, slugify, md };
