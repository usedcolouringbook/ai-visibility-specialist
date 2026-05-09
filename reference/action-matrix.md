# Action Matrix

Rule-based routing layer. Before generating the Action Plan, locate each dimension's score band and read off the standard actions. Apply priority routing rules first — they override dimension order when structural gaps are present.

---

## Priority Routing Rules

Run these in order before reading dimension tables. The first rule that fires governs the top of the Action Plan.

1. **Structured Data < 10 AND no `/llms.txt`** → Agent-native endpoints are Action Item 1, regardless of which dimension scored lowest. Schema work is useless if agents cannot discover the data.

2. **Crawl Signal < 10** → Crawl fix is Action Item 1 or 2. Content and schema improvements are wasted if agents cannot reliably access the pages.

3. **Any structural dimension (Structured Data or Crawl Signal) < 10 AND any content dimension (Citability, Freshness, Entity Authority) also < 10** → Fix structural dimensions first. Content work built on a broken foundation compounds the problem.

4. **Citability < 10 AND Structured Data ≥ 15** → The schema is strong but the content isn't extractable. Content rewrite is the highest-impact action.

5. **Entity Authority < 10 AND Citability ≥ 15** → Content is citable but the entity isn't consolidated. Entity work (NAP, Wikidata, sameAs) is the bottleneck.

---

## Dimension 1: Structured Data Coverage

| Score | Standard Actions |
|---|---|
| 0–4 | 1. Fetch `/llms.txt` and `/llms-full.txt` — if absent, create both as first priority. 2. Verify schema with Google Rich Results Test or raw source (never a markdown-converting fetch). 3. If schema absent: implement `Organization` or `LocalBusiness` + `FAQPage` on key pages. 4. If schema present but audit missed it: implement three-layer discovery fix (HTTP Link header → `<link rel="alternate">` in `<head>` → visible hyperlinks at top of `<body>`). |
| 5–9 | 1. Audit existing schema for completeness — add missing properties (`sameAs`, `aggregateRating`, `openingHours`). 2. Create `/llms-full.txt` if absent. 3. Verify three-layer discovery fix is in place. |
| 10–14 | 1. Add `FAQPage` or `HowTo` schema to key pages that answer discrete questions. 2. Verify `/llms-full.txt` contains facts, not just URLs. |
| 15–19 | 1. Add `Speakable` markup to the most concise, directly-answerable sections. 2. Expand `sameAs` links to additional authoritative sources. |
| 20 | No action required on this dimension. |

---

## Dimension 2: Citability

| Score | Standard Actions |
|---|---|
| 0–4 | 1. Rewrite the homepage opening paragraph to lead with a specific, verifiable claim — not a tagline. 2. Audit all core service/product pages: move citable facts to the first sentence of each section. 3. Add at least one FAQ page with discrete Q&A pairs. 4. Replace marketing language with factual description wherever agents are likely to land. |
| 5–9 | 1. Identify the three pages most likely to be cited by agents — audit each for buried lede. 2. Add comparison tables or spec sheets for key offerings. 3. Add author credentials or editorial attribution where content makes claims. |
| 10–14 | 1. Add `FAQPage` schema to existing Q&A content. 2. Add "last updated" dates to key pages. 3. Ensure each section header is a complete, searchable question or fact, not a label. |
| 15–19 | 1. Optimize top pages for the specific query phrasings agents use (problem queries, comparison queries). 2. Add `Speakable` markup to the most concise answer sections. |
| 20 | No action required on this dimension. |

---

## Dimension 3: Crawl Signal Clarity

| Score | Standard Actions |
|---|---|
| 0–4 | 1. Audit `robots.txt` — confirm it is not blocking GPTBot, **OAI-SearchBot** (ChatGPT's separate crawler), ClaudeBot, PerplexityBot, or Googlebot. OAI-SearchBot and GPTBot are distinct; a site may allow one while blocking the other. 2. **If ChatGPT visibility is a goal: submit sitemap to Bing Webmaster Tools** — ChatGPT retrieves from the Bing index, not Google. Google Search Console alone does not cover this. 3. Submit XML sitemap to Google Search Console; verify last-modified dates are current. 4. Run Lighthouse on homepage — address any critical performance failures (score < 50). 5. Add canonical tags to all key pages. |
| 5–9 | 1. Update sitemap last-modified dates to reflect actual content changes. 2. Fix any crawl errors flagged in Google Search Console. 3. Verify page speed score ≥ 70 on mobile. |
| 10–14 | 1. Add canonical tags to any pages with duplicate or near-duplicate content. 2. Verify agent-specific bot rules in `robots.txt` are permissive for all major AI crawlers including OAI-SearchBot. |
| 15–19 | 1. Minor optimisation — verify sitemap is auto-updating on content changes. |
| 20 | No action required on this dimension. |

---

## Dimension 4: Content Freshness

| Score | Standard Actions |
|---|---|
| 0–4 | 1. Add a visible publication or "last updated" date to every key page — agents weight dated content higher. 2. Update any content referencing outdated prices, events, or products. 3. Add `<time datetime="ISO-DATE">` markup wrapping all visible dates. 4. Set `dateModified` dynamically in page schema — hardcoded dates are a liability. |
| 5–9 | 1. Add "last updated" dates to key pages that are missing them. 2. Schedule a quarterly content review cadence and add it to the site's changelog or update feed if one exists. |
| 10–14 | 1. Verify HTTP `Last-Modified` response headers are being set correctly. 2. Confirm `dateModified` in schema reflects the actual last edit, not the publication date. |
| 15–19 | 1. Add a changelog, update feed, or "what's new" section if volume of updates justifies it. |
| 20 | No action required on this dimension. |

---

## Dimension 5: Entity Authority

| Score | Standard Actions |
|---|---|
| 0–4 | 1. Claim or create a Google Business Profile (local businesses) or verify brand presence on relevant directories. 2. Audit NAP (Name, Address, Phone) consistency across all external platforms — fix any discrepancies. 3. Add `sameAs` links in `Organization` or `LocalBusiness` schema pointing to all verified profiles. 4. Create a Wikidata entry if the entity meets notability criteria. |
| 5–9 | 1. Fix remaining NAP inconsistencies across secondary platforms. 2. Expand `sameAs` to additional authoritative sources (LinkedIn, Crunchbase, industry directories). 3. Pursue at least one editorial mention or directory listing in a domain-relevant publication. 4. **Assess Reddit presence** — Reddit accounts for 21–40% of AI Overview and ChatGPT citations. If the brand's category has active subreddits, authentic community participation is a high-leverage action. This cannot be delegated to a community management playbook; it requires domain expertise and genuine participation. |
| 10–14 | 1. Seek coverage in trade press or industry publications to build citation chain. 2. Verify Knowledge Panel existence — if absent, strengthen Wikidata and `sameAs` signals. 3. **Evaluate digital PR strategy on brand description quality, not link count.** A comprehensive brand description in a relevant publication with no link is more valuable for AI citation than a bare backlink (brand mentions correlate with AI citation at 0.664; backlinks from the same sources at 0.218). |
| 15–19 | 1. Pursue Wikipedia entry if notability criteria are met. 2. Target multi-source press coverage to deepen citation chain. 3. Build toward 250 external sources describing the brand consistently — this is the empirical threshold at which AI models treat a brand as a confident entity rather than a hedged reference. |
| 20 | No action required on this dimension. |

---

## Reading the Matrix

1. Run priority routing rules — note which (if any) fires.
2. Read the action rows for each dimension that scored below 15.
3. Order actions: priority rule output first, then structural dimensions (1, 3), then content dimensions (2, 4, 5).
4. Tag each action: **Quick Win** (under 2 hours), **Medium Lift** (half-day to two days), **Strategic** (ongoing or requires external coordination).
5. Cap the Action Plan at ten items. Drop the lowest-impact items if the list runs long.
