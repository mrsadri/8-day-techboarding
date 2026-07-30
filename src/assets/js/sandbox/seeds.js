/* Per-exercise starting states for the terminal sandbox (PLAN.md 5.3). */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) {
    module.exports = factory(require("./fs.js"), require("./git.js"), require("./shell.js"));
  } else {
    root.SESeeds = factory(root.SEFs, root.SEGit, root.SEShell);
  }
})(typeof self !== "undefined" ? self : this, function (Fs, Git, Shell) {
  "use strict";

  var APP_JSX_TEMPLATE = function (heading) {
    return (
      "export default function App() {\n" +
      "  return (\n" +
      "    <div className=\"App\">\n" +
      "      <h1>" + heading + "</h1>\n" +
      "    </div>\n" +
      "  );\n" +
      "}\n"
    );
  };

  function populateBuildDemo(state, heading) {
    var base = "/home/learner/dev-vocab/build-demo";
    Fs.commands.mkdir(state.fs, ["-p", base + "/src"]);
    Fs.commands.echo(state.fs, ["<!doctype html><html><body><div id=\"root\"></div></body></html>", ">", base + "/index.html"]);
    Fs.commands.echo(state.fs, ["{\"name\":\"build-demo\",\"private\":true,\"scripts\":{\"dev\":\"vite\",\"build\":\"vite build\"}}", ">", base + "/package.json"]);
    Fs.commands.echo(state.fs, ["export default {}", ">", base + "/vite.config.js"]);
    Fs.commands.echo(state.fs, ["node_modules", ">", base + "/.gitignore"]);
    Fs.commands.echo(state.fs, [APP_JSX_TEMPLATE(heading), ">", base + "/src/App.jsx"]);
    Fs.commands.echo(state.fs, ["import App from \"./App\"", ">", base + "/src/main.jsx"]);
    Fs.commands.mkdir(state.fs, ["-p", base + "/node_modules/.placeholder"]);
    Fs.commands.echo(state.fs, ["installed by npm install — not part of your project", ">", base + "/node_modules/.placeholder/readme.txt"]);
    return base;
  }

  // Day 5: setup Part 3 is done, day 3's build-demo exists, git has never
  // been touched yet — the learner runs every command themselves.
  function day5BuildDemo() {
    var state = Shell.newSandboxState();
    populateBuildDemo(state, "Hello");
    state.fs.cwd = "/home/learner";
    return state;
  }

  // Day 6, steps 3-4: continues from day 5's end state. main and
  // feature/new-heading have already diverged (matching 05:301-344), and a
  // remote already has both branches pushed (matching 05:349-390). The
  // learner reproduces the actual conflict themselves by editing main.
  function day6Conflict() {
    var state = Shell.newSandboxState();
    var base = populateBuildDemo(state, "Hello");
    state.gitRoot = base;
    var git = Git.newGitState(base);
    state.git = git;
    state.gitConfig["user.name"] = "learner";
    state.gitConfig["user.email"] = "learner@example.com";
    git.initialized = true;
    git.ignore = ["node_modules"];

    var treeA = {
      "index.html": Fs.getNode(state.fs, base + "/index.html").content,
      "package.json": Fs.getNode(state.fs, base + "/package.json").content,
      "vite.config.js": Fs.getNode(state.fs, base + "/vite.config.js").content,
      ".gitignore": "node_modules",
      "src/App.jsx": APP_JSX_TEMPLATE("Hello"),
      "src/main.jsx": Fs.getNode(state.fs, base + "/src/main.jsx").content,
    };
    var hashA = Git.hash(JSON.stringify(treeA) + "Initial commit: Vite React starter with feature flag demo", 0);
    git.commits[hashA] = { hash: hashA, parents: [], message: "Initial commit: Vite React starter with feature flag demo", author: "learner", tree: treeA, timestamp: Date.now() - 100000 };
    git.branches["main"] = hashA;
    git.HEAD = { branch: "main" };

    git.branches["feature/new-heading"] = hashA;
    var treeB = Object.assign({}, treeA, { "src/App.jsx": APP_JSX_TEMPLATE("Welcome back") });
    var hashB = Git.hash(JSON.stringify(treeB) + "Try a new heading style", 1);
    git.commits[hashB] = { hash: hashB, parents: [hashA], message: "Try a new heading style", author: "learner", tree: treeB, timestamp: Date.now() - 50000 };
    git.branches["feature/new-heading"] = hashB;

    git.remotes.origin = { url: "https://github.com/learner/build-demo.git", branches: { main: hashA, "feature/new-heading": hashB } };

    // HEAD stays on main, working tree at main's committed state — the
    // learner's first command in day 6 step 3 is `git switch main`.
    git.HEAD = { branch: "main" };
    git.index = Object.assign({}, treeA);

    return state;
  }

  // Setup Part 3's six commands, reachable before installing WSL (PLAN.md
  // 5.3's stated payoff for this whole component). Seeds a `Practice` folder
  // so the Common Mistakes case-sensitivity demo (00:355) works immediately.
  function setupPractice() {
    var state = Shell.newSandboxState();
    Fs.commands.mkdir(state.fs, ["/home/learner/Practice"]);
    state.fs.cwd = "/home/learner";
    return state;
  }

  return { day5BuildDemo: day5BuildDemo, day6Conflict: day6Conflict, setupPractice: setupPractice };
});
