const { PATH_PREFIX } = require("./lib/config");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  eleventyConfig.addFilter("findChapter", function (chapters, day) {
    return chapters.find((c) => c.day === day && c.kind === "day");
  });

  eleventyConfig.addFilter("pluralize", function (n, word) {
    return `${n} ${word}${n === 1 ? "" : "s"}`;
  });

  eleventyConfig.addFilter("quizzesFor", function (quizzes, chapterSlug, sectionId) {
    return quizzes.filter((q) => q.chapterSlug === chapterSlug && q.sectionId === sectionId);
  });

  eleventyConfig.addShortcode("year", () => String(new Date().getFullYear()));

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    pathPrefix: PATH_PREFIX,
  };
};
