// The word-collisions the curriculum itself treats as a first-class teaching
// device (05:418-420, 06:358-361, 08:142-146), plus design token / auth
// token from PLAN.md T-09. See PLAN.md 4.5.
module.exports = [
  {
    a: { term: "staging area", meaning: "Git's index — the snapshot staged for your next commit.", day: 5 },
    b: { term: "staging environment", meaning: "The pre-production server that mirrors production for final testing.", day: 3 },
    test: "Does it involve a command you just ran, or a URL you'd visit? Commands touch the staging area; URLs point at the staging environment.",
  },
  {
    a: { term: "pull", meaning: "Downloading new commits from a remote into your local branch.", day: 5 },
    b: { term: "pull request", meaning: "Asking a teammate to review your branch before it merges into main.", day: 6 },
    test: "Is it something you run alone in a terminal, or something that needs another person to act on it? The second is always the request.",
  },
  {
    a: { term: "merge", meaning: "Combining one branch's history into another.", day: 6 },
    b: { term: "merge request", meaning: "GitLab's name for a pull request — the review step before a merge happens.", day: 6 },
    test: "Has it happened yet, or is it waiting on a reviewer? A merge request precedes a merge; the merge is the final act.",
  },
  {
    a: { term: "revert", meaning: "A new commit that undoes an earlier commit — kept in history, done in git.", day: 6 },
    b: { term: "rollback", meaning: "Putting a previous build artifact back in production — done in deployment, not git.", day: 4 },
    test: "Are you undoing a line of code, or undoing what's live on a server? Code → revert. Server → rollback.",
  },
  {
    a: { term: "deploy", meaning: "Putting a build artifact onto a server so it can run there.", day: 4 },
    b: { term: "release", meaning: "The moment users can actually see the change — not the same moment as deploy, if there's a feature flag involved.", day: 4 },
    test: "Could a real user see the change right now? If code is on the server but hidden behind a flag, it's deployed but not released.",
  },
  {
    a: { term: "design token", meaning: "A named, reusable design value (a color, a spacing amount) referenced everywhere it's used.", day: 2 },
    b: { term: "auth token", meaning: "A piece of data proving who a request is from — a credential, not a design value.", day: 7 },
    test: "Is it about how something looks, or about who's allowed to do something? Looks → design token. Permission → auth token.",
  },
];
