const { getChapters, getResources } = require("../../lib/parse");

module.exports = function () {
  const chapters = getChapters();
  const flat = getResources(chapters);
  const groups = [];
  const byChapter = new Map();
  for (const r of flat) {
    if (!byChapter.has(r.chapterSlug)) {
      const group = { day: r.day, chapterTitle: r.chapterTitle, chapterSlug: r.chapterSlug, items: [] };
      byChapter.set(r.chapterSlug, group);
      groups.push(group);
    }
    byChapter.get(r.chapterSlug).items.push({ text: r.text, url: r.url, note: r.note });
  }
  return groups;
};
