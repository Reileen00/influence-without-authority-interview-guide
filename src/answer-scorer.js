// Keyword-based feedback on a STAR answer. It spots missing ingredients;
// it cannot judge whether a story is true or well told.
(function (root) {
  "use strict";

  const PARTS = ["situation", "task", "action", "result"];

  // A signal is found when every pattern in `all` matches the answer.
  const SIGNALS = [
    {
      id: "challenge",
      title: "Challenges senior views with data or principles",
      all: [
        /\b(principal|senior|staff|lead|director|head of|vp|cto|architect|manager)\b/i,
        /\b(challeng\w*|disagree\w*|push(ed|ing)? back|alternatives?|options?|proposed|recommended|counter-?propos\w*)\b/i,
      ],
      tip: "Name who held the opposing view and the alternative you put forward.",
    },
    {
      id: "evidence",
      title: "Backs proposals with evidence, not hierarchy",
      all: [/\b(benchmark\w*|measur\w*|metrics?|data|model+ed|prototyp\w*|poc|proof of concept|design docs?|load[- ]test\w*|experiment\w*)\b/i],
      tip: "Say what you measured, modelled or prototyped.",
    },
    {
      id: "collaborate",
      title: "Listens first and collaborates",
      all: [/\b(listen\w*|heard|understood|asked|feedback|collaborat\w*|partner\w*|facilitat\w*|together|concerns?)\b/i],
      tip: "Show what you learned from the other person's view.",
    },
    {
      id: "closure",
      title: "Uses a structured process to reach closure",
      all: [/\b(adrs?|rfcs?|vote[ds]?|decision (record|log|meeting)|governance|design review|time-?box\w*|disagree and commit)\b/i],
      tip: "Explain how the decision was made and closed: an ADR, RFC, review or vote.",
    },
    {
      id: "impact",
      title: "Puts customer and business impact first",
      all: [/(\b(customers?|users?|revenue|cost|sav(ed|ings?)|compliance|launch\w*|on time|downtime|risk)\b|[£$€₹])/i],
      tip: "End on what the customer or business gained.",
    },
  ];

  const RED_FLAGS = [
    { pattern: /\b(i won|i was right|proved? (him|her|them) wrong|beat (him|her|them))\b/i, tip: "This sounds like a personal victory. Reframe it around the outcome." },
    { pattern: /\b(stubborn|clueless|incompetent|idiot|ego)\b/i, tip: "Criticising the other person counts against you. Describe their reasoning instead." },
    { pattern: /\b(went over (his|her|their) head|behind (his|her|their) back)\b/i, tip: "Bypassing someone reads as a failure to collaborate." },
  ];

  function scoreAnswer(answer) {
    const text = {};
    PARTS.forEach((p) => { text[p] = String((answer && answer[p]) || "").trim(); });
    const full = PARTS.map((p) => text[p]).join("\n");

    const signals = SIGNALS.map((s) => ({
      id: s.id,
      title: s.title,
      found: s.all.every((re) => re.test(full)),
      tip: s.tip,
    }));

    const tips = [];
    PARTS.forEach((p) => { if (!text[p]) tips.push("Add the " + p + "."); });
    if (text.result && !/\d/.test(text.result)) tips.push("Put a number in the result.");
    if (text.action && !/\bI\b/.test(text.action)) tips.push("Say \"I\" in the action, so it is clear what you did yourself.");
    const words = full.split(/\s+/).filter(Boolean).length;
    if (words > 350) tips.push("About " + words + " words is over two minutes spoken. Trim it.");

    return {
      signals,
      score: signals.filter((s) => s.found).length,
      outOf: signals.length,
      tips,
      redFlags: RED_FLAGS.filter((f) => f.pattern.test(full)).map((f) => f.tip),
      words,
    };
  }

  const api = { PARTS, SIGNALS, scoreAnswer };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.AnswerScorer = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
