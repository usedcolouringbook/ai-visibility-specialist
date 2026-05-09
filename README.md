# AI Visibility Audit

Drop this folder into a Claude project. Claude becomes an AEO/GEO auditor. Ask one question, answer five, get an interactive client dashboard — scored, prioritised, and ready to present.

---

## How to use it

1. Upload this folder to a Claude project as project knowledge — include the `reference/` subfolder (the dashboard requires `reference/artifact.jsx`)
2. Open a new conversation in that project
3. Send: **"Here's my client: [URL]."**

Claude audits the site, scores it across five dimensions, and delivers a prioritised action plan — all in the conversation. Send **"dive deeper"** to refine flagged scores with client context, or **"dashboard"** for a shareable HTML version to present to your client.

---

## What the artifact produces

- The header shows the client's score and band, updating live as actions are toggled
- The radar chart maps all five dimensions visually — clicking a label scrolls directly to that card
- Each dimension card shows what the score means in plain English, the Signal Map finding, and the specific actions that would improve that score, with the point delta on each
- Toggling any action immediately moves the score in the header, shifts the radar, and animates the client's Share of Model bar against competitors
- At the bottom: five representative queries the client can copy and run in ChatGPT and Perplexity to verify citations are arriving
- A collapsible glossary defines any technical terms referenced in the audit

---

## What it covers

Structured Data Coverage, Citability, Crawl Signal Clarity, Content Freshness, and Entity Authority. Each dimension gets a paragraph of findings, a score out of 20, and specific action items tied to that score.

It does not cover traditional SEO, paid traffic, social media, UX design, or development implementation. It produces the specification. You implement it.
