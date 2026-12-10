(function (root) {
  const sample = {
    situation: "Principal engineer wanted to hard-fork our API gateway, doubling upkeep and threatening compliance deadlines.",
    task: "Win support for a shared-gateway upgrade without slipping the release.",
    action: "Benchmarked latency, modelled cost, authored an ADR comparing options, demoed a plugin POC, then facilitated a governance vote with all voices heard.",
    result: "Shared gateway chosen 7–2; launch on time; £140k yearly infra savings; 40% less future duplication; stronger partnership with the principal engineer.",
  };
  if (typeof module !== "undefined" && module.exports) module.exports = sample;
  else root.SampleAnswer = sample;
})(typeof globalThis !== "undefined" ? globalThis : this);
