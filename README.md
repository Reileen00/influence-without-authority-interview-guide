# Influence without authority: interview guide

How to answer "Tell me about a time you disagreed with a senior engineer", with a page for practising your own answer.

## What interviewers are looking for

- Confidently challenge senior views when data or principles warrant it.
- Back proposals with metrics, design docs and prototypes, not hierarchy.
- Listen first; collaborate over winning arguments.
- Use structured processes (ADRs, RFCs) to reach timely closure.
- Prioritise customer and business impact over personal victory.

## Sample response (STAR)

| Part | Answer |
| --- | --- |
| **Situation** | Principal engineer wanted to hard-fork our API gateway, doubling upkeep and threatening compliance deadlines. |
| **Task** | Win support for a shared-gateway upgrade without slipping the release. |
| **Action** | Benchmarked latency, modelled cost, authored an ADR comparing options, demoed a plugin POC, then facilitated a governance vote with all voices heard. |
| **Result** | Shared gateway chosen 7–2; launch on time; £140k yearly infra savings; 40% less future duplication; stronger partnership with the principal engineer. |

This is an example. Use a story and numbers of your own.

## Practise

Open `index.html` in a browser. Write your answer, or load the sample, and select **Check my answer**. Drafts stay in your browser.

The checker looks for key words. It can spot a missing ingredient, but it can't tell whether a story is convincing.

## More

- [Follow-up questions to prepare for](docs/follow-up-questions.md)
- [ADR template](templates/architecture-decision-record-template.md)
- [RFC template](templates/request-for-comments-template.md)

## Run the tests

Needs Node.js 20 or later. There is nothing to install.

```sh
npm test
```
