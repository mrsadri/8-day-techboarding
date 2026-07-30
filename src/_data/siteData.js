// A small JSON manifest of build-time facts the client-side progress code
// needs at runtime (task keys, checklist ids, term slugs, dependency text).
// Emitted as /assets/data/site-data.json by src/site-data.njk.
const { getChapters, getTerms } = require("../../lib/parse");
const dependencies = require("./dependencies");

module.exports = function () {
  const chapters = getChapters();
  const terms = getTerms(chapters);

  const chaptersMeta = chapters.map((c) => {
    const taskKeys =
      c.kind === "setup" ? ["read", "handson", "checkin"] : ["read", "handson", "conversation", "written", "checkin"];
    return {
      slug: c.slug,
      title: c.title,
      day: c.day,
      kind: c.kind,
      taskKeys,
      checklist: c.checklistItems.map((i) => i.id),
      dependsOn: dependencies[c.day] || null,
    };
  });

  const taskTotal = chaptersMeta.reduce((sum, c) => sum + c.taskKeys.length, 0);
  const capabilityTotal = chaptersMeta.reduce((sum, c) => sum + c.checklist.length, 0);

  return {
    chapters: chaptersMeta,
    terms: terms.map((t) => t.slug),
    counts: { tasks: taskTotal, capability: capabilityTotal, terms: terms.length },
  };
};
