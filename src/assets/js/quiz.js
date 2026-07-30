/* Self-check widget (PLAN.md 5.2). Never auto-grades an open prompt — reveal
 * and self-grade only. Answering never gates any task checkbox. */
(function () {
  "use strict";

  function el(tag, attrs, children) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { e.appendChild(c); });
    return e;
  }

  function renderCategorize(root, q) {
    var list = el("div", { class: "quiz-items" });
    q.items.forEach(function (item, i) {
      var row = el("div", { class: "quiz-item" });
      row.appendChild(el("p", { class: "quiz-item-text", text: item.text }));
      var btnRow = el("div", { class: "quiz-item-options" });
      var feedback = el("p", { class: "quiz-item-feedback", hidden: "hidden" });
      q.categories.forEach(function (cat) {
        var btn = el("button", { type: "button", class: "quiz-option" }, [document.createTextNode(cat)]);
        btn.addEventListener("click", function () {
          var correct = cat === item.answer;
          Array.prototype.forEach.call(btnRow.children, function (b) { b.disabled = true; });
          btn.classList.add(correct ? "quiz-option--correct" : "quiz-option--wrong");
          if (!correct) {
            Array.prototype.forEach.call(btnRow.children, function (b) {
              if (b.textContent === item.answer) b.classList.add("quiz-option--correct");
            });
          }
          feedback.hidden = false;
          feedback.textContent = (correct ? "Right. " : "Not quite. ") + (item.explain || "");
          checkAllDone();
        });
        btnRow.appendChild(btn);
      });
      row.appendChild(btnRow);
      row.appendChild(feedback);
      list.appendChild(row);
    });
    root.appendChild(list);

    function checkAllDone() {
      var allAnswered = Array.prototype.every.call(list.querySelectorAll(".quiz-item-options"), function (r) {
        return Array.prototype.some.call(r.children, function (b) { return b.disabled; });
      });
      if (allAnswered && q.relatedTerms && window.SEState) {
        q.relatedTerms.forEach(function (t) { window.SEState.raiseTerm(t, "confident"); });
      }
    }
  }

  function renderOrder(root, q) {
    var shuffled = q.items.slice().sort(function () { return Math.random() - 0.5; });
    var list = el("ol", { class: "quiz-order-list" });
    shuffled.forEach(function (text) {
      var li = el("li", { class: "quiz-order-item" });
      var select = el("select", { class: "quiz-order-select" });
      select.appendChild(el("option", { value: "" }, [document.createTextNode("#")]));
      q.items.forEach(function (_, i) {
        select.appendChild(el("option", { value: String(i + 1) }, [document.createTextNode(String(i + 1))]));
      });
      li.appendChild(select);
      li.appendChild(el("span", { class: "quiz-order-text", text: text }));
      li.dataset ? (li.dataset.text = text) : li.setAttribute("data-text", text);
      list.appendChild(li);
    });
    var checkBtn = el("button", { type: "button", class: "quiz-check-btn", text: "Check order" });
    var feedback = el("p", { class: "quiz-item-feedback", hidden: "hidden" });
    checkBtn.addEventListener("click", function () {
      var correctCount = 0;
      Array.prototype.forEach.call(list.children, function (li) {
        var select = li.querySelector("select");
        var text = li.getAttribute("data-text");
        var correctPos = q.items.indexOf(text) + 1;
        var picked = Number(select.value);
        var right = picked === correctPos;
        li.classList.toggle("quiz-order-item--correct", right);
        li.classList.toggle("quiz-order-item--wrong", !right && !!picked);
        if (right) correctCount++;
      });
      feedback.hidden = false;
      feedback.textContent = correctCount === q.items.length
        ? "All in the right order."
        : correctCount + " of " + q.items.length + " in the right spot. Correct order: " + q.items.join(" → ");
    });
    root.appendChild(list);
    root.appendChild(checkBtn);
    root.appendChild(feedback);
  }

  function renderCompute(root, q) {
    var input = el("input", { type: "text", class: "quiz-compute-input", placeholder: "Your answer" });
    var checkBtn = el("button", { type: "button", class: "quiz-check-btn", text: "Check" });
    var feedback = el("p", { class: "quiz-item-feedback", hidden: "hidden" });
    checkBtn.addEventListener("click", function () {
      var raw = input.value.trim();
      var correct = false;
      if (q.accept.text) {
        correct = raw.toLowerCase() === q.accept.text.toLowerCase();
      } else if (typeof q.accept.min === "number") {
        var num = parseFloat(raw.replace(/[^0-9.]/g, ""));
        correct = !isNaN(num) && num >= q.accept.min && num <= q.accept.max;
      }
      feedback.hidden = false;
      feedback.textContent = (correct ? "Right. " : "Not quite. ") + (q.explanation || "");
      input.classList.toggle("quiz-compute-input--correct", correct);
      input.classList.toggle("quiz-compute-input--wrong", !correct);
      if (correct && q.relatedTerms && window.SEState) {
        q.relatedTerms.forEach(function (t) { window.SEState.raiseTerm(t, "confident"); });
      }
    });
    var row = el("div", { class: "quiz-compute-row" }, [input, checkBtn]);
    root.appendChild(row);
    root.appendChild(feedback);
  }

  function renderOpen(root, q) {
    var textarea = el("textarea", {
      class: "quiz-open-textarea",
      rows: "4",
      placeholder: "Write your answer here first — this is never saved or graded.",
    });
    var revealBtn = el("button", { type: "button", class: "quiz-check-btn", text: "Reveal a reference answer" });
    var reveal = el("div", { class: "quiz-open-reveal", hidden: "hidden" });
    reveal.appendChild(el("p", { class: "quiz-open-reveal-label", text: "Not scored — compare and self-grade:" }));
    reveal.appendChild(el("p", { text: q.modelAnswer }));
    revealBtn.addEventListener("click", function () {
      reveal.hidden = !reveal.hidden;
    });
    root.appendChild(textarea);
    root.appendChild(revealBtn);
    root.appendChild(reveal);
  }

  var RENDERERS = { categorize: renderCategorize, order: renderOrder, compute: renderCompute, open: renderOpen };

  function mount(container) {
    var dataEl = container.querySelector("script[type='application/json']");
    if (!dataEl) return;
    var q;
    try { q = JSON.parse(dataEl.textContent); } catch (e) { return; }
    var wrap = el("div", { class: "quiz-body" });
    wrap.appendChild(el("p", { class: "quiz-prompt", text: q.prompt }));
    var renderer = RENDERERS[q.type];
    if (renderer) renderer(wrap, q);
    container.appendChild(wrap);
    container.classList.add("quiz--mounted");
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".se-quiz").forEach(mount);
  });
})();
