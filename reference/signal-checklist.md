# Signal Checklist

Pre-audit reference. Use this to confirm you have enough evidence to score each dimension before committing a number. If a box cannot be checked, flag the gap and ask the client or consultant before scoring.

---

## Dimension 1: Structured Data Coverage

⚠️ **Critical audit note:** Most agent-facing fetch tools (including WebFetch-style tools) convert HTML to markdown before reading it. Markdown conversion strips `<script>` tags. JSON-LD lives in `<script type="application/ld+json">` blocks. This means a site with comprehensive schema can appear schema-free to an audit tool. **Never score this dimension from a markdown-converted fetch alone.**

**Check in this order:**
- [ ] Check for `/llms.txt` and `/llms-full.txt` first — these are agent-native plain text data layers that bypass the HTML parsing problem entirely. A site with these correctly implemented scores higher than raw HTML parsing suggests.
- [ ] Use a schema validator (schema.org/SchemaValidator, Google Rich Results Test) or view raw page source — not a markdown-converting tool — to check for JSON-LD blocks
- [ ] Confirmed whether JSON-LD blocks are present in raw source
- [ ] Identified which entity types are currently used (if any)
- [ ] Checked whether `AggregateRating`, `Offer`, or `FAQPage` markup is present where applicable
- [ ] Noted whether `sameAs` links appear in any schema block

**Cannot score without:** At least one data source that reads raw HTML or an agent-native endpoint. A markdown-converted fetch is insufficient for this dimension.

---

## Dimension 2: Citability

- [ ] Read the opening paragraph of the homepage
- [ ] Read the opening paragraph of at least one core service or product page
- [ ] Identified whether any specific, verifiable claims appear (prices, specs, statistics, definitions, named processes)
- [ ] Noted whether content is predominantly marketing language or factual description
- [ ] Checked for FAQ pages, spec sheets, or pricing tables
- [ ] **Assessed content section length against RAG extraction window.** RAG systems retrieve in 150–250 word passages. Sections longer than ~250 words may have key facts fall outside the retrieved chunk. Sections under 40 words may lack sufficient context to score as citable. Ideal: 40–250 words per discrete claim section.

**Cannot score without:** Direct access to page content, or a content summary from the consultant detailed enough to distinguish factual claims from marketing copy.

---

## Dimension 3: Crawl Signal Clarity

- [ ] Confirmed `robots.txt` is accessible and reviewed its agent rules
- [ ] **Checked explicitly for OAI-SearchBot (ChatGPT's web crawler) — distinct from GPTBot.** A site may allow GPTBot but inadvertently block OAI-SearchBot. Check for both. Verify alongside ClaudeBot and PerplexityBot.
- [ ] **If ChatGPT Shopping or ChatGPT citations are relevant: confirmed indexation in Bing Webmaster Tools** — ChatGPT's retrieval uses the Bing index, not Google. Google Search Console alone is insufficient.
- [ ] Confirmed an XML sitemap exists and noted its last-modified date
- [ ] Checked page speed via Lighthouse score or PageSpeed Insights (homepage minimum)
- [ ] Noted presence or absence of canonical tags on key pages
- [ ] Identified any known crawl errors (from Google Search Console or a crawl report)

**Cannot score without:** At minimum, a Lighthouse score and confirmation that a sitemap exists. Flag if only partial data is available.

---

## Dimension 4: Content Freshness

- [ ] Checked whether visible publication or update dates appear on key pages
- [ ] Checked HTTP `last-modified` response headers on at least the homepage (use browser dev tools or curl)
- [ ] Identified the most recently updated content on the site
- [ ] Noted whether the site publishes new content on a regular cadence (blog, changelog, updates)
- [ ] Assessed whether any content references outdated events, pricing, or products

**Cannot score without:** At least one data point confirming whether dates are present and whether content has been updated in the past 12 months.

---

## Dimension 5: Entity Authority

- [ ] Searched for the brand name on Wikipedia and Wikidata
- [ ] Checked whether a Google Knowledge Panel exists for the brand
- [ ] Verified NAP consistency across at least two external platforms (Google Business Profile, Yelp, LinkedIn, or relevant industry directory)
- [ ] Checked whether `sameAs` links appear in the site's schema (see Dimension 1)
- [ ] Noted any authoritative press mentions or editorial coverage
- [ ] **Run a brand search in ChatGPT and Perplexity (logged-out).** Read the sources cited. If the AI draws only from the brand's own content and one or two directories, source diversity is the bottleneck. The threshold for confident entity citation is approximately 250 external sources describing the brand consistently.

**Cannot score without:** A brand name search result and at least one check of an external platform. If the brand is purely online with no physical presence, NAP consistency applies to name and contact info consistency across social/directory profiles.

---

## Before Scoring

If any dimension has unchecked boxes and the gap is material (would affect the score by more than 3 points), flag it explicitly in the Signal Map and note what information would resolve it. Do not estimate to fill a gap — ask.
