/* <se-api-sandbox> — the day 7 request builder (PLAN.md 5.4). Hard
 * allow-list of two hosts, GET is the only method that actually sends,
 * canned offline fallbacks for the four built-in presets, never a bare
 * spinner. */
(function () {
  "use strict";
  if (typeof window === "undefined" || !window.customElements) return;

  var ALLOWED_HOSTS = ["api.github.com", "api.open-meteo.com"];

  var STATUS_MEANINGS = {
    200: "Success — everything worked.",
    201: "Success — something was created.",
    400: "The client (you) sent something wrong. Fix the request, not the server.",
    401: "Not logged in. Show a login prompt.",
    403: "Logged in, but not allowed to do this. Don't tell them to log in again.",
    404: "This does not exist. Offer a way back, not a dead end.",
    429: "Rate limited — you're sending too fast. Slow down and retry later.",
    500: "The server broke, not you. Offer a retry.",
    503: "Service temporarily unavailable. Retry shortly.",
  };

  var PRESETS = [
    { id: "octocat", label: "GitHub: octocat user", method: "GET", url: "https://api.github.com/users/octocat" },
    { id: "github404", label: "GitHub: a user that doesn't exist (404)", method: "GET", url: "https://api.github.com/users/thisuserdefinitelydoesnotexist99999" },
    { id: "meteo", label: "Open-Meteo: Tehran forecast", method: "GET", url: "https://api.open-meteo.com/v1/forecast?latitude=35.69&longitude=51.39&daily=temperature_2m_max&timezone=auto" },
    { id: "meteoError", label: "Open-Meteo: break it on purpose (400)", method: "GET", url: "https://api.open-meteo.com/v1/forecast?latitude=35.69&longitude=51.39&daily=temperature_2m_maxx&timezone=auto" },
    { id: "mylocation", label: "Open-Meteo: use my location", method: "GET", url: null },
  ];

  var CANNED = {
    octocat: {
      status: 200, statusText: "OK",
      headers: { "content-type": "application/json; charset=utf-8", "x-ratelimit-limit": "60", "x-ratelimit-remaining": "58" },
      body: { login: "octocat", id: 583231, name: "The Octocat", company: "@github", blog: "https://github.blog", bio: null, public_repos: 8, followers: 18000, following: 9 },
    },
    github404: {
      status: 404, statusText: "Not Found",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: { message: "Not Found", documentation_url: "https://docs.github.com/rest" },
    },
    meteo: {
      status: 200, statusText: "OK",
      headers: { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*" },
      body: {
        latitude: 35.69, longitude: 51.39, timezone: "Asia/Tehran",
        daily_units: { temperature_2m_max: "°C" },
        daily: { time: ["2026-07-30", "2026-07-31", "2026-08-01", "2026-08-02", "2026-08-03"], temperature_2m_max: [38.2, 37.9, 39.1, 38.5, 37.2] },
      },
    },
    meteoError: {
      status: 400, statusText: "Bad Request",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: { error: true, reason: "Data corrupted at path ''. Cannot initialize ForecastVariableDaily from invalid String value temperature_2m_maxx." },
    },
  };

  function hostOf(url) {
    try { return new URL(url).hostname; } catch (e) { return null; }
  }

  function paramsFromUrl(url) {
    try {
      var u = new URL(url);
      return [...u.searchParams.entries()];
    } catch (e) { return []; }
  }

  function buildUrl(base, params) {
    try {
      var u = new URL(base);
      u.search = "";
      params.forEach(function (p) { if (p[0]) u.searchParams.append(p[0], p[1]); });
      return u.toString();
    } catch (e) { return base; }
  }

  class SEApiSandbox extends HTMLElement {
    constructor() { super(); }
  }

  SEApiSandbox.prototype.connectedCallback = function () {
    this.method = "GET";
    this.presetId = "octocat";
    this.url = PRESETS[0].url;
    this.activeTab = "body";
    this.lastResult = null;
    this.timings = [];
    this.build();
    this.syncFromUrl();
  };

  SEApiSandbox.prototype.build = function () {
    var self = this;
    this.innerHTML =
      '<div class="api-toolbar">' +
      '<select class="api-preset"></select>' +
      '<select class="api-method">' +
      ["GET", "POST", "PUT", "PATCH", "DELETE"].map(function (m) { return '<option value="' + m + '">' + m + "</option>"; }).join("") +
      "</select>" +
      '<input type="text" class="api-url" spellcheck="false">' +
      '<button type="button" class="se-term-btn api-send">Send</button>' +
      '</div>' +
      '<div class="api-params"></div>' +
      '<div class="api-buttons-row">' +
      '<button type="button" class="se-term-btn api-send5">Send 5 times</button>' +
      '<button type="button" class="se-term-btn api-curl">Copy as curl</button>' +
      "</div>" +
      '<div class="api-response">' +
      '<div class="api-tabs">' +
      ["Body", "Headers", "Status", "Timing"].map(function (t) {
        return '<button type="button" class="api-tab" data-tab="' + t.toLowerCase() + '">' + t + "</button>";
      }).join("") +
      "</div>" +
      '<div class="api-tab-content"><p class="sandbox-note">Choose a preset and press Send.</p></div>' +
      "</div>";

    var presetSelect = this.querySelector(".api-preset");
    PRESETS.forEach(function (p) { presetSelect.appendChild(new Option(p.label, p.id)); });
    presetSelect.value = this.presetId;
    presetSelect.addEventListener("change", function () { self.applyPreset(presetSelect.value); });

    this.methodSelect = this.querySelector(".api-method");
    this.methodSelect.value = this.method;
    this.methodSelect.addEventListener("change", function () {
      self.method = self.methodSelect.value;
      self.renderNonGetNotice();
    });

    this.urlInput = this.querySelector(".api-url");
    this.urlInput.value = this.url;
    this.urlInput.addEventListener("change", function () { self.url = self.urlInput.value; self.syncFromUrl(); });

    this.paramsBox = this.querySelector(".api-params");
    this.tabContent = this.querySelector(".api-tab-content");

    this.querySelector(".api-send").addEventListener("click", function () { self.send(); });
    this.querySelector(".api-send5").addEventListener("click", function () { self.sendFiveTimes(); });
    this.querySelector(".api-curl").addEventListener("click", function () { self.copyCurl(); });
    this.querySelectorAll(".api-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        self.activeTab = btn.getAttribute("data-tab");
        self.renderTab();
      });
    });
  };

  SEApiSandbox.prototype.applyPreset = function (id) {
    this.presetId = id;
    var preset = PRESETS.filter(function (p) { return p.id === id; })[0];
    if (id === "mylocation") {
      var self = this;
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          function (pos) {
            self.url = "https://api.open-meteo.com/v1/forecast?latitude=" + pos.coords.latitude.toFixed(2) +
              "&longitude=" + pos.coords.longitude.toFixed(2) + "&daily=temperature_2m_max&timezone=auto";
            self.urlInput.value = self.url;
            self.syncFromUrl();
          },
          function () {
            self.url = PRESETS[2].url;
            self.urlInput.value = self.url;
            self.syncFromUrl();
          }
        );
        return;
      }
      this.url = PRESETS[2].url;
    } else {
      this.url = preset.url;
    }
    this.urlInput.value = this.url;
    this.syncFromUrl();
  };

  SEApiSandbox.prototype.syncFromUrl = function () {
    var self = this;
    var params = paramsFromUrl(this.url);
    this.paramsBox.innerHTML =
      "<table class=\"api-params-table\"><thead><tr><th>Param</th><th>Value</th></tr></thead><tbody>" +
      params.map(function (p, i) {
        return "<tr><td><input class=\"api-param-key\" data-i=\"" + i + "\" value=\"" + p[0].replace(/"/g, "&quot;") + "\"></td>" +
          "<td><input class=\"api-param-val\" data-i=\"" + i + "\" value=\"" + String(p[1]).replace(/"/g, "&quot;") + "\"></td></tr>";
      }).join("") +
      "</tbody></table>";
    this.paramsBox.querySelectorAll("input").forEach(function (input) {
      input.addEventListener("change", function () { self.paramsChanged(); });
    });
    this.renderNonGetNotice();
  };

  SEApiSandbox.prototype.paramsChanged = function () {
    var keys = [...this.paramsBox.querySelectorAll(".api-param-key")].map(function (i) { return i.value; });
    var vals = [...this.paramsBox.querySelectorAll(".api-param-val")].map(function (i) { return i.value; });
    var pairs = keys.map(function (k, i) { return [k, vals[i]]; });
    this.url = buildUrl(this.url, pairs);
    this.urlInput.value = this.url;
  };

  SEApiSandbox.prototype.renderNonGetNotice = function () {
    if (this.method === "GET") return;
    this.tabContent.innerHTML =
      '<p class="sandbox-note">A <code>' + this.method + "</code> request to this URL would look exactly like the request you've built — " +
      "method, headers, and body — but this sandbox only actually <em>sends</em> <code>GET</code> requests. " +
      "Neither host here accepts anonymous writes, and repeating a " + this.method + " on purpose is exactly the kind of thing " +
      "that's unsafe to automate in a public sandbox. Switch back to GET to send for real.</p>";
  };

  SEApiSandbox.prototype.hostAllowed = function () {
    return ALLOWED_HOSTS.indexOf(hostOf(this.url)) !== -1;
  };

  SEApiSandbox.prototype.send = function () {
    var self = this;
    if (this.method !== "GET") { this.renderNonGetNotice(); return; }
    if (!this.hostAllowed()) {
      this.tabContent.innerHTML = '<p class="sandbox-note">This sandbox only calls <code>api.github.com</code> and <code>api.open-meteo.com</code> — no open proxy here. Use a preset or edit the query params instead of the host.</p>';
      return;
    }
    this.tabContent.innerHTML = '<p class="sandbox-note">Sending…</p>';
    var start = performance.now();
    fetch(this.url)
      .then(function (r) {
        var ms = Math.round(performance.now() - start);
        return r.text().then(function (text) {
          var headers = {};
          r.headers.forEach(function (v, k) { headers[k] = v; });
          var body;
          try { body = JSON.parse(text); } catch (e) { body = text; }
          self.lastResult = { status: r.status, statusText: r.statusText, headers: headers, body: body, ms: ms, offline: false };
          self.timings.push(ms);
          self.renderTab();
        });
      })
      .catch(function () {
        self.showOffline();
      });
  };

  SEApiSandbox.prototype.showOffline = function () {
    var canned = CANNED[this.presetId];
    if (!canned) {
      this.tabContent.innerHTML =
        '<p class="sandbox-offline-banner">Could not reach that host from here (blocked network, or you edited the URL). ' +
        "No saved example for this exact request — try one of the presets instead.</p>";
      return;
    }
    this.lastResult = Object.assign({ ms: 0, offline: true }, canned);
    this.renderTab();
  };

  SEApiSandbox.prototype.sendFiveTimes = function () {
    var self = this;
    if (this.method !== "GET" || !this.hostAllowed()) { this.renderNonGetNotice(); return; }
    this.timings = [];
    var remaining = 5;
    this.tabContent.innerHTML = '<p class="sandbox-note">Sending 5 times…</p>';
    function next() {
      var start = performance.now();
      fetch(self.url)
        .then(function () {
          self.timings.push(Math.round(performance.now() - start));
          remaining--;
          if (remaining > 0) next();
          else self.showTimingSummary();
        })
        .catch(function () { self.showOffline(); });
    }
    next();
  };

  SEApiSandbox.prototype.showTimingSummary = function () {
    var sorted = this.timings.slice().sort(function (a, b) { return a - b; });
    var min = sorted[0], max = sorted[sorted.length - 1];
    var median = sorted[Math.floor(sorted.length / 2)];
    this.activeTab = "timing";
    this.querySelectorAll(".api-tab").forEach(function (b) { b.classList.toggle("api-tab--active", b.dataset.tab === "timing"); });
    this.tabContent.innerHTML =
      "<p>Five requests: <strong>" + this.timings.join("ms, ") + "ms</strong></p>" +
      "<p>min <strong>" + min + "ms</strong> · median <strong>" + median + "ms</strong> · max <strong>" + max + "ms</strong></p>" +
      '<p class="sandbox-note">This is the number 04:168 and 07:170 ask you to hold before designing a loading state.</p>';
  };

  SEApiSandbox.prototype.copyCurl = function () {
    var cmd = 'curl -i "' + this.url + '"';
    if (navigator.clipboard) navigator.clipboard.writeText(cmd).catch(function () {});
    this.tabContent.innerHTML = '<p class="sandbox-note">Copied:</p><pre>' + cmd.replace(/</g, "&lt;") + "</pre>";
  };

  SEApiSandbox.prototype.renderTab = function () {
    this.querySelectorAll(".api-tab").forEach((b) => b.classList.toggle("api-tab--active", b.dataset.tab === this.activeTab));
    var r = this.lastResult;
    if (!r) { this.tabContent.innerHTML = '<p class="sandbox-note">Choose a preset and press Send.</p>'; return; }
    var banner = r.offline ? '<p class="sandbox-offline-banner">Couldn\'t reach the real API from here — showing a saved example response instead.</p>' : "";
    if (this.activeTab === "body") {
      this.tabContent.innerHTML = banner + "<pre class=\"api-json\">" + JSON.stringify(r.body, null, 2).replace(/</g, "&lt;") + "</pre>";
    } else if (this.activeTab === "headers") {
      var rows = Object.keys(r.headers).map(function (k) { return "<tr><td>" + k + "</td><td>" + r.headers[k] + "</td></tr>"; }).join("");
      this.tabContent.innerHTML = banner + "<table class=\"api-headers-table\"><tbody>" + rows + "</tbody></table>";
    } else if (this.activeTab === "status") {
      var cls = r.status < 300 ? "diff-added" : "diff-removed";
      var meaning = STATUS_MEANINGS[r.status] || "Check the docs for what this class of code means.";
      this.tabContent.innerHTML = banner + '<p class="api-status-code ' + cls + '">' + r.status + " " + r.statusText + "</p><p>" + meaning + "</p>";
    } else if (this.activeTab === "timing") {
      this.tabContent.innerHTML = banner + "<p>" + (r.offline ? "No timing — this is a saved example." : "Round-trip time: <strong>" + r.ms + "ms</strong>") + "</p>" +
        '<p class="sandbox-note">Use "Send 5 times" to see a range instead of one number.</p>';
    }
  };

  window.customElements.define("se-api-sandbox", SEApiSandbox);
})();
