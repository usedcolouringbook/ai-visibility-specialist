# AI Visibility Audit

Drop this folder into a Claude project. Send a URL. Get a scored audit and a prioritised action plan in one conversation.

---

## The problem it solves

Clients are asking why competitors show up in ChatGPT and Perplexity answers and they don't. Traditional SEO tools don't answer that question — AI agents retrieve and cite content differently than search engines index it. Consultants need a structured way to diagnose the gap, score it, and hand the client a prioritised plan they can act on.

This specialist runs that audit. It reads a site the way an AI agent reads it, scores five structural signals that determine whether the site gets found, parsed, and cited, and produces findings the consultant can defend in a client meeting.

---

## Quick start

1. Upload this folder to a Claude project as project knowledge — include the `reference/` subfolder
2. Open a new conversation
3. Send: "Here's my client: [URL]."

The specialist responds immediately: Signal Map → scored table → action plan → interactive dashboard. No setup questions, no preamble.

Send "dive deeper" after any audit to refine flagged scores with client context.

---

## What it produces

The audit delivers three things in one response: a Signal Map of five plain-English paragraphs on how agents currently see the site, a scored table across five dimensions with a band from Critical to Authority, and a prioritised action plan ordered by score impact with effort tags and point deltas on each action.

Sites that score 76 or above get an honest result — confirmed signals listed, genuine remaining actions only. No padded recommendations for a site that has already done the work.

The dashboard is generated automatically at the end of every audit — a React artifact with live score toggles, a radar chart, a competitor Share of Model bar, and a collapsible glossary. Client-facing, no extra steps.

---

## What it covers

Structured Data Coverage, Citability, Crawl Signal Clarity, Content Freshness, and Entity Authority.

It does not cover traditional SEO, paid traffic, social media, UX, or development implementation. It produces the specification.

---

## Folder map

| File | Purpose |
|------|---------|
| `identity.md` | Who the specialist is, point of view, scope |
| `rules.md` | Operating modes, behavioral rules, what it never does |
| `examples.md` | Seven worked audits across common client scenarios |
| `reference/agent-audit-gap.md` | The HTML-to-markdown problem and how to work around it |
| `reference/agent-readiness-rubric.md` | Scoring criteria for all five dimensions |
| `reference/action-matrix.md` | Priority routing rules for the action plan |
| `reference/signal-map-format.md` | Output format, scoring table, band definitions, action plan rules |
| `reference/dive-deeper-protocol.md` | Five intake questions for refining flagged scores |
| `reference/artifact-spec.md` | Data schema for populating the dashboard |
| `reference/artifact.jsx` | Complete dashboard template |
| `reference/geo-aeo-glossary.md` | Term definitions embedded in the dashboard |
| `reference/signal-checklist.md` | Pre-audit checklist |
