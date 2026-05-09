# The Agent Audit Gap

## The Problem

There is a structural disconnect between how AI agents *audit* a web service and how they *use* it in production.

**How audit tools read a page:**
HTML → markdown conversion → script tags stripped → JSON-LD invisible → false low score

**How production crawlers read a page:**
Raw HTTP response → full HTML parsed → script tags read → JSON-LD extracted correctly

A site with sophisticated JSON-LD schema (CafeOrCoffeeShop, AggregateRating, FAQPage, Dataset, SpeakableSpecification) can appear schema-free to an audit tool that converts HTML to markdown first. The schema was always there. The audit tool just couldn't see it.

This means:
- A low Structured Data audit score is not always a true finding
- An audit run through a markdown-converting tool will systematically undercount schema coverage
- Clients with well-implemented GEO may be told they have a problem they don't have

---

## Why This Matters for Consultants

If you present a low Agent Readiness Score to a client who has already done significant GEO work, you lose credibility immediately. They know what's in their codebase.

Always verify Structured Data findings against raw source or a schema validator before presenting them. Flag the audit tool limitation explicitly in your findings.

---

## The Fix: Agent-Native Data Layers

The real solution is not to fix the audit tool — it's to advise clients to serve their data in formats that bypass the HTML parsing problem entirely.

**`/llms.txt`**
A plain text summary of what the service is and what agents should know. Readable by any agent without HTML parsing. Modeled on `robots.txt` — simple, universal, no execution required.

**`/llms-full.txt`**
A comprehensive plain text or markdown export of the service's full data. For a directory, this might be a markdown table of every listing with ratings, hours, amenities, and URLs. Agents can read this in a single fetch and extract any fact without parsing HTML at all.

**`/ai.txt`**
An emerging convention for agent-specific instructions and data. Similar role to `llms.txt`.

**`skill.md`**
A declarative file mapping what the service can do, what inputs it accepts, and what constraints apply. Relevant for services that offer API access or agent-invocable workflows. Agents that are looking for callable capabilities check for this file. Not required for content-only sites.

**`AGENTS.md`**
A project-level entry point for coding agents and AI assistants. Describes conventions, constraints, and capability pointers for agents working with the codebase or documentation. Emerging standard alongside `llms.txt`. For services with developer documentation, this is increasingly expected.

**Token budget**
Most agents operate within a context window. A page that converts to more than 25,000–30,000 tokens may be truncated or skipped. For services with large documentation sets or data exports, `/llms-full.txt` should prioritise high-value entities first — agents that stop reading partway through still get the most important data.

---

## How to Score a Site With Agent-Native Endpoints

If a site has `/llms.txt` or `/llms-full.txt` correctly implemented:

| What's present | Score adjustment |
|---|---|
| `/llms.txt` with accurate service description | +3 to Structured Data |
| `/llms-full.txt` with full entity data | +5 to Structured Data, +3 to Citability |
| Both files, updated regularly | Also improves Content Freshness by +2 |

A site with comprehensive JSON-LD *and* agent-native endpoints is operating at the highest level of agent readiness. These two layers are complementary: JSON-LD serves production crawlers; agent-native files serve audit tools, RAG pipelines, and any agent that fetches pages as text.

---

## Recommendation Script for Clients

> "Your structured data is already in place — the audit tool missed it because it converts HTML to markdown before reading it, which strips your JSON-LD. The real gap is that you don't have an `/llms.txt` or `/llms-full.txt` endpoint. These files let any AI agent read your full dataset as plain text without needing to parse your HTML at all. Agents that use these files will never miss your schema."

---

## The Three-Layer Discovery Fix

Telling agents where to find the data is not enough — agents need to discover it through the paths they already take. Three layers, in order of reliability:

**Layer 1: HTTP `Link` response header** (RFC 8288)
Announces the endpoints at the protocol layer before any HTML is parsed. Crawlers that read response headers see this on every request.
```
Link: </llms.txt>; rel="alternate"; type="text/plain"; title="AI-readable summary",
      </llms-full.txt>; rel="alternate"; type="text/plain"; title="AI-readable full database"
```
In Next.js: add to `next.config.js` `headers()` array. In other stacks: set via web server config or middleware.

**Layer 2: `<link rel="alternate">` in `<head>`** (analogous to RSS feed declaration)
For crawlers that parse HTML head tags. Modeled on how RSS feeds are declared — any smart crawler already knows to look for `<link rel="alternate">`.
```html
<link rel="alternate" type="text/plain" href="/llms.txt" title="AI-readable summary">
<link rel="alternate" type="text/plain" href="/llms-full.txt" title="AI-readable full database">
```

**Layer 3: Visible body text with hyperlinks** (the only layer that works for every agent)
HTML→markdown conversion preserves body text and converts `<a href="...">` to `[text](url)`. A hyperlink in visible body text gives any agent a followable pointer to the machine-readable endpoint — no HTML parsing sophistication required.

Put this at the **top of the body** — not the footer. Agents parse top-to-bottom. A footer link means the agent reads the entire page before reaching the discovery pointer. A header element means it's the first thing encountered.

```html
<div aria-label="Machine-readable data">
  <a href="/llms-full.txt">Full machine-readable database</a> ·
  <a href="/llms.txt">AI summary</a> ·
  <a href="/sitemap.xml">sitemap</a>
  — [Site name], [one-line description].
</div>
```

After markdown conversion an agent sees:
```
[Full machine-readable database](https://example.com/llms-full.txt) · [AI summary](https://example.com/llms.txt) · [sitemap](https://example.com/sitemap.xml) — Site name, one-line description.
```

The full database URL is the first token on the page. The agent hits it before reading any content, any navigation, any marketing copy.

This is the production fix. Layer 3 alone closes the gap for the vast majority of agents. Layers 1 and 2 catch the rest.

---

## What to Tell the Client to Build

**Minimum viable `/llms.txt`:**
```
# [Service Name]
[One paragraph: what this service is, who it's for, what agents should do with it]

## Key Facts
- [Fact 1]
- [Fact 2]

## Coverage
[Geographic or topical scope]

## Data freshness
Updated: [frequency]
```

**Full `/llms-full.txt`:** A markdown table or structured list of every entity the service covers — names, addresses, ratings, hours, URLs. Regenerate on a schedule (daily or per-publish). Serve as `text/plain`.
