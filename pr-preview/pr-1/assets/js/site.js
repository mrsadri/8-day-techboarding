(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("se-theme"); } catch (e) {}
  if (stored) root.setAttribute("data-theme", stored);

  var themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = root.getAttribute("data-theme");
      var isDark = current
        ? current === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
      var next = isDark ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("se-theme", next); } catch (e) {}
    });
  }

  var navToggle = document.querySelector(".nav-toggle");
  var navLinks = document.getElementById("nav-panel");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }
})();
