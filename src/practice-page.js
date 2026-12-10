(function () {
  "use strict";
  const { PARTS, SIGNALS, scoreAnswer } = AnswerScorer;
  const KEY = "star-draft";
  const $ = (id) => document.getElementById(id);

  function item(text, className) {
    const li = document.createElement("li");
    li.textContent = text;
    if (className) li.className = className;
    return li;
  }

  function read() {
    return Object.fromEntries(PARTS.map((p) => [p, $(p).value]));
  }

  function fill(answer) {
    PARTS.forEach((p) => { $(p).value = (answer && answer[p]) || ""; });
    save();
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(read())); } catch (e) { /* storage unavailable */ }
  }

  function showFeedback() {
    const r = scoreAnswer(read());
    $("feedback").hidden = false;
    $("score").textContent = r.score + " of " + r.outOf + " signals found (" + r.words + " words)";
    $("signal-results").replaceChildren(...r.signals.map((s) =>
      item((s.found ? "✓ " : "✗ ") + s.title + (s.found ? "" : ". " + s.tip), s.found ? "found" : "missing")));
    const notes = [...r.redFlags.map((t) => item(t, "flag")), ...r.tips.map((t) => item(t))];
    $("tips").replaceChildren(...notes);
    $("tips-heading").hidden = notes.length === 0;
  }

  $("signals").replaceChildren(...SIGNALS.map((s) => item(s.title)));
  try { fill(JSON.parse(localStorage.getItem(KEY))); } catch (e) { /* no usable draft */ }
  PARTS.forEach((p) => $(p).addEventListener("input", save));
  $("check").addEventListener("click", showFeedback);
  $("load-sample").addEventListener("click", () => {
    const hasDraft = PARTS.some((p) => $(p).value.trim());
    if (hasDraft && $("load-sample").dataset.armed !== "yes") {
      $("load-sample").dataset.armed = "yes";
      $("load-sample").textContent = "Replace my draft with the sample";
      return;
    }
    $("load-sample").dataset.armed = "";
    $("load-sample").textContent = "Load sample";
    fill(SampleAnswer);
    showFeedback();
  });
})();
