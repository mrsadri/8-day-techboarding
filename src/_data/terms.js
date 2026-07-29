const { getChapters, getTerms } = require("../../lib/parse");

module.exports = function () {
  const chapters = getChapters();
  return getTerms(chapters);
};
