# Signal Map Format

Output one paragraph per dimension, in this order:
1. Structured Data Coverage
2. Citability
3. Crawl Signal Clarity
4. Content Freshness
5. Entity Authority

Each paragraph: plain language, no jargon without definition, specific to this service. Do not use generic descriptions that could apply to any website. Lead with the finding, not the background.

For the Citability paragraph: reference the retrieval mechanism — most AI answer systems retrieve content by vector similarity before generating a response. Short, factually-dense sentences retrieve cleanly; vague prose does not. This gives clients a concrete reason to reformat content, not just an assertion that they should.

---

## Scoring Table

Always produce the Agent Readiness Score immediately after the Signal Map. Never skip this step.

| Dimension | Score (/20) | Finding |
|---|---|---|
| Structured Data Coverage | X | One-line finding |
| Citability | X | One-line finding |
| Crawl Signal Clarity | X | One-line finding |
| Content Freshness | X | One-line finding |
| Entity Authority | X | One-line finding |
| **Total** | **X/100** | **Band: [Critical / Developing / Functional / Strong / Authority]** |

State the band name and its meaning in one sentence after the table. Bands: Critical (0–30), Developing (31–55), Functional (56–75), Strong (76–90), Authority (91–100).

---

## Action Plan

Numbered list, ordered by score impact (highest first). Each item includes:
- What to fix
- Why it moves the score
- Effort tag: **Quick Win** (under 2 hours), **Medium Lift** (half-day to two days), or **Strategic** (ongoing or requires external work)

Minimum three actions. Maximum ten. Do not pad.

When at least one Strategic item is present, add a closing note: establish a Share of Model baseline now (before implementation) by running 5–10 representative queries across ChatGPT and Perplexity logged out, recording which brands appear, and repeating quarterly. Include GA4 segmentation for `utm_source=chatgpt.com`, `utm_source=perplexity.ai`, and `utm_source=gemini` — AI referral traffic converts at ~15.9% (ChatGPT) vs 1.76–2.8% for organic. Report on conversion quality, not volume.

---

## Strong and Authority Band Output

When the total score is 76 or above (Strong or Authority band), replace the Action Plan with a confirmed signals summary followed by any remaining actions. Do not pad with weak recommendations to fill space.

**Format:**

`STRONG — [X]/100. [N] signals confirmed.` or `AUTHORITY — [X]/100. All five signals confirmed.`

Then list only what is genuinely actionable:

- If 1–3 real actions remain: list them in full with effort tags, no minimum count
- If nothing actionable remains: end with `No structural changes recommended. Monitor Share of Model quarterly and reaudit if content strategy or site architecture changes materially.`

Do not produce a three-item action plan for a site that has earned a Strong or Authority score. Padding recommendations for a well-optimised site burns the consultant's credibility with the client.
