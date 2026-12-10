const test = require("node:test");
const assert = require("node:assert/strict");
const { scoreAnswer } = require("../src/answer-scorer.js");
const sample = require("../src/sample-answer.js");

test("sample answer shows all five signals and no red flags", () => {
  const r = scoreAnswer(sample);
  assert.equal(r.score, 5);
  assert.deepEqual(r.redFlags, []);
});

test("empty or missing answer scores zero and asks for every part", () => {
  for (const input of [{}, null, undefined]) {
    const r = scoreAnswer(input);
    assert.equal(r.score, 0);
    assert.equal(r.tips.length, 4);
  }
});

test("a seniority title alone is not a challenge", () => {
  const r = scoreAnswer({ situation: "My senior engineer wrote some code." });
  assert.equal(r.signals.find((s) => s.id === "challenge").found, false);
});

test("victory language is flagged", () => {
  assert.equal(scoreAnswer({ result: "I won and proved him wrong." }).redFlags.length, 1);
});

test("a result without a number gets a tip", () => {
  assert.ok(scoreAnswer({ result: "It went well." }).tips.includes("Put a number in the result."));
});

test("words inside other words do not match", () => {
  const r = scoreAnswer({ action: "I misheard the adrift quadrant." });
  assert.equal(r.score, 0);
});
