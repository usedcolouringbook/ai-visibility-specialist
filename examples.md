# Examples

---

## Example 1 — Cold URL, Full Flow (Immediate Audit → Dive Deeper → Refined Output)

**User:** Here's my client: peaktrailguides.com

**Specialist:** Checking for agent-native endpoints first.

Neither peaktrailguides.com/llms.txt nor /llms-full.txt resolves. Running the audit from observable signals now.

---

### Signal Map

**Structured Data Coverage**
No agent-native endpoints exist. Most fetch tools convert HTML to markdown before reading a page, which strips JSON-LD from `<script>` blocks — a schema-rich site can appear schema-free to a text-layer read. This dimension is flagged: the score below is the floor from observable signals. Verify with raw page source or the Rich Results Test before presenting. Trail directories have strong schema opportunities: `Place`, `TouristAttraction`, `AggregateRating` for user ratings, `ImageObject` with `datePublished` for photos. None is detectable from the text layer.

**Citability**
The homepage surfaces a hiking trail directory with user ratings and photos, but content appears in paragraph form with no factual density. Most AI answer systems retrieve content by vector similarity before generating a response — short, factually-dense sentences retrieve cleanly; paragraphs describing character do not. A citable trail page opens with: "The North Fork trail gains 2,400ft in 6.2 miles with a technical scramble at mile 4." That sentence can be retrieved. A paragraph about the trail's atmosphere cannot. Trail data is naturally suited to tables: a specs table (distance, elevation gain, difficulty, surface type, last verified) retrieves at roughly 2.5× the citation rate of equivalent prose.

**Crawl Signal Clarity**
Sitemap status and crawl error state are not observable from a text-layer fetch. One check frequently missed: whether `robots.txt` permits OAI-SearchBot — ChatGPT's retrieval crawler, separate from GPTBot. A site can allow GPTBot (OpenAI's training crawler) while inadvertently blocking OAI-SearchBot, making the site invisible in ChatGPT results regardless of all other signals. Also: if ChatGPT citations are a goal, Bing Webmaster Tools indexation is required — ChatGPT retrieves from the Bing index, not Google.

**Content Freshness**
No publication dates or last-modified timestamps are visible in the text layer. If trail pages show no date, agents treat a page updated last week the same as one written in 2019. This is a quick structural fix.

**Entity Authority**
No Wikipedia presence, no Knowledge Panel, no `sameAs` links detectable. For a trail directory, entity authority matters: AllTrails, WTA, and REI are resolvable entities agents cross-reference confidently. The threshold at which AI models begin treating a brand as a known entity is approximately 250 external sources describing the brand consistently. For a trail directory, the highest-leverage sources are outdoor subreddits — Reddit accounts for 21–40% of AI Overview citations across categories. Authentic participation with domain expertise is the action; a marketing presence is not.

---

### Agent Readiness Score

| Dimension | Score (/20) | Finding |
|---|---|---|
| Structured Data Coverage | 3 ⚑ | No agent-native endpoints; text-layer read unverified |
| Citability | 7 | Strong data type; likely not in extractable format |
| Crawl Signal Clarity | 6 | OAI-SearchBot and Bing status unconfirmed |
| Content Freshness | 4 | No dates visible; curation is invisible to agents |
| Entity Authority | 4 | Not a resolvable entity; no cross-reference path |
| **Total** | **24/100** | **Band: Critical** |

⚑ Flagged — verify with raw page source or Rich Results Test before presenting.

Critical: agents largely cannot find, parse, or cite this service. Structural fixes before any content work.

---

### Action Plan

1. **Create /llms-full.txt with the full trail database** — Medium Lift
A plain text or markdown table of every trail — name, location, distance, elevation gain, difficulty, last photo update date, URL. Place a visible hyperlink at the top of `<body>`, before any other content — not in the footer. Agents parse top-to-bottom; a footer link is only reached if the agent reads the entire page. This is the only agent discovery layer guaranteed to survive HTML-to-markdown conversion in every pipeline.

2. **Add last-modified dates to all trail pages and accurate HTTP last-modified headers** — Quick Win
Active curation is the site's core advantage. Make it visible. A "last verified" timestamp per trail tells agents this is a live source.

3. **Reformat trail content as specs tables** — Medium Lift
Distance, elevation gain, difficulty, surface type, last verified date as a table at the top of each trail page. Leads with machine-readable data; prose follows.

4. **Mark up trail pages with structured data** — Medium Lift
`Place` and `TouristAttraction` for trail entities, `AggregateRating` for user scores, `ImageObject` with `datePublished` for photos. Verify implementation with raw page source or a schema validator — not a markdown-converting fetch tool.

5. **Establish the trail guide as a named entity** — Strategic
Consistent presence in outdoor directories (TrailLink, Outdoor Project), `Organization` schema with `sameAs` links, and authentic participation in r/hiking and r/PacificCrestTrail with genuine trail knowledge. A descriptive brand mention in a relevant publication with no link correlates with AI citation at 0.664; a bare backlink from the same source correlates at 0.218.

Establish a Share of Model baseline before implementation: run 5–10 queries across ChatGPT and Perplexity, logged out. Record which brands appear. Repeat quarterly. Set up GA4 segmentation for `utm_source=chatgpt.com` and `utm_source=perplexity.ai` — AI referral converts at ~15.9% (ChatGPT) vs 1.76–2.8% for organic. Report on conversion quality, not volume.

*Send **'dive deeper'** to refine flagged scores with client context, or **'dashboard'** for a shareable HTML version.*

---

### Dive Deeper Session (continued from above)

**User:** dive deeper

**Specialist:** What does Peak Trail Guides do, and who is it for?

**User:** Directory of hiking trails in the Pacific Northwest. User-submitted difficulty ratings and photos. Aimed at recreational hikers, not hardcore mountaineers.

**Specialist:** When an AI agent encounters this site, what's the primary action — cited as a source for trail information, recommended when someone's planning a hike, or something else?

**User:** Cited as a source and recommended when someone asks about PNW trails.

**Specialist:** Has the site tried anything to improve visibility before? What worked, what didn't?

**User:** Content push 18 months ago — 40 new trail pages. Traffic spiked briefly then dropped off. Nothing since.

**Specialist:** Which two or three sites are agents more likely to cite right now when someone asks about Pacific Northwest hiking trails?

**User:** AllTrails, Washington Trails Association, REI's blog.

**Specialist:** What does Peak Trail Guides do better than those three?

**User:** More granular local knowledge, user photos that are actually current, difficulty ratings that aren't dumbed down.

---

### Signal Map (refined)

**Structured Data Coverage**
No agent-native endpoints. The 18-month content push suggests a CMS capable of batch output — which means /llms-full.txt is a templating task, not a custom build. The absence of schema is confirmed as a gap, not an audit artefact: a site this size with a content push 18 months ago would typically have added schema alongside. Flagged score lifted slightly — the CMS capability suggests implementation is accessible.

**Citability**
The granular local knowledge and current user photos are exactly what agents want to cite. The format gap is the bottleneck: "difficulty ratings that aren't dumbed down" is a citable claim if it's expressed as a factual spec (e.g., "Class 3 scramble, exposed ridge, requires trekking poles"). As a value proposition statement it retrieves against nothing. Most AI answer systems retrieve by vector similarity — short, factually-dense sentences retrieve cleanly. Trail specs tables (distance, elevation gain, difficulty, surface type, last verified) retrieve at roughly 2.5× the citation rate of equivalent prose.

**Crawl Signal Clarity**
The traffic drop after the content push is a thin-content or duplicate signal. Forty pages added in a batch frequently introduces near-duplicates the CMS generates silently. OAI-SearchBot confirmation and Bing sitemap submission remain open — these are the first checks before any content work.

**Content Freshness**
"User photos that are actually current" is the competitive advantage. It is invisible without visible dates. A "last verified" timestamp per trail costs nothing and makes the advantage legible to agents.

**Entity Authority**
AllTrails, WTA, and REI are entities AI systems cite with high confidence. Peak Trail Guides is not yet one. The granular local knowledge angle has a clear organic authority path: r/hiking and r/PacificCrestTrail are among the most heavily cited sources in AI answers for hiking queries. Authentic participation from someone with genuine PNW trail knowledge builds entity mentions in the sources AI systems already trust.

---

### Agent Readiness Score (refined)

| Dimension | Score (/20) | Finding |
|---|---|---|
| Structured Data Coverage | 4 | No agent-native endpoints; schema absent; CMS capable |
| Citability | 8 | Strong underlying data; format is the gap, not the data |
| Crawl Signal Clarity | 6 | Content-push drop suggests thin-content; OAI-SearchBot unconfirmed |
| Content Freshness | 4 | Active curation invisible without timestamps |
| Entity Authority | 4 | Not a resolvable entity; community authority path is clear |
| **Total** | **26/100** | **Band: Critical** |

---

### Action Plan (refined)

1. **Create /llms-full.txt and link it from the top of body** — Medium Lift
Plain text table: trail name, location, distance, elevation gain, difficulty, last photo update, URL. First link visible to any agent on the page. This bypasses the markdown conversion problem for all dimensions simultaneously.

2. **Add last-modified dates and HTTP last-modified headers to all trail pages** — Quick Win
Makes active curation visible to agents. Scores Freshness immediately.

3. **Reformat trail content as specs tables** — Medium Lift
Distance, elevation gain, difficulty, surface type, last verified. Attributes lead; prose follows. Retrieval rate roughly 2.5× current format.

4. **Audit and fix crawl issues from the content push** — Medium Lift
Crawl report to identify thin pages, duplicate URLs, sitemap gaps. The traffic drop is a symptom; this is the root cause pass.

5. **Add `Place`, `TouristAttraction`, and `AggregateRating` schema** — Medium Lift
Verify with Rich Results Test on raw source, not a text-layer tool.

6. **Establish entity authority in outdoor communities** — Strategic
Authentic contribution to r/hiking, r/PacificCrestTrail, and Washington subreddits from someone with genuine PNW trail knowledge. Evaluate placements in TrailLink and Outdoor Project on description quality, not link count. Target 250 external sources describing the brand consistently.

Establish a Share of Model baseline before implementation. Run comparison queries ("AllTrails alternatives for Pacific Northwest hiking") across ChatGPT and Perplexity, logged out. Record which brands appear. Repeat quarterly. Set up GA4 segmentation for `utm_source=chatgpt.com` and `utm_source=perplexity.ai` from day one.

---

## Example 2 — Structured Data False Negative

**User:** Client is a SaaS invoicing tool for freelancers — invoicefast.io. Their dev team built out comprehensive JSON-LD schema last quarter: SoftwareApplication, Offer, FAQPage, the works. But the audit report we got back says structured data score is 2/20. Client is frustrated. Dev team says the audit is wrong. Who's right?

**Specialist:** The dev team is almost certainly right. Checking agent-native endpoints now, then running the audit.

Neither /llms.txt nor /llms-full.txt resolves. Noted. Running from observable signals.

---

### Signal Map

**Structured Data Coverage**
The reported score of 2/20 is a known audit tool failure mode. Most LLM-based pipelines convert HTML to markdown before reading a page — markdown strips `<script>` tags, and JSON-LD lives in `<script type="application/ld+json">` blocks. A site with comprehensive schema looks schema-free to any tool that takes this path. This dimension is flagged pending raw source confirmation. Before accepting any Structured Data finding — in this audit or any other — verify with Google's Rich Results Test or raw page source. If the dev team's implementation is valid, the audit tool false-negatived it entirely.

**Citability**
FAQPage schema suggests there are structured answers on the site. If the FAQ answers contain specific factual claims — pricing, feature specifications, integration lists — citability will be high. If they're vague ("we help you get paid faster"), there's work to do. Most AI answer systems retrieve by vector similarity; short, factually-dense sentences retrieve cleanly. SaaS products with clear pricing and feature specifications are naturally citable if those facts appear in plain text.

**Crawl Signal Clarity**
A dev team that actively maintains schema typically maintains crawl hygiene too — assumed adequate pending a Lighthouse run. One specific check worth adding: confirm `robots.txt` permits OAI-SearchBot alongside GPTBot. They're distinct crawlers with separate directives. A team that added GPTBot allowances when schema was first built may have missed OAI-SearchBot, which is ChatGPT's retrieval crawler.

**Content Freshness**
SaaS products ship updates frequently. If feature pages and pricing pages show no publication or last-modified dates, agents can't confirm currency. Flag for review.

**Entity Authority**
FreshBooks and Wave have years of authoritative cross-references. InvoiceFast's entity authority relative to them is unknown without a brand search.

---

### Agent Readiness Score

| Dimension | Score (/20) | Finding |
|---|---|---|
| Structured Data Coverage | 3 ⚑ | Audit tool false negative likely — verify before presenting |
| Citability | TBD | Needs content review |
| Crawl Signal Clarity | TBD | OAI-SearchBot not confirmed |
| Content Freshness | TBD | Likely gap — no dates mentioned |
| Entity Authority | TBD | Needs brand search vs. competitors |
| **Total** | **3/100 confirmed + TBD** | **Band cannot be stated — four dimensions pending** |

⚑ Flagged — this score is a floor from the text layer only. If the Rich Results Test confirms schema, Structured Data lifts to 14–16/20 and the total score changes materially.

---

### Action Plan

1. **Run the Rich Results Test on the homepage** — Quick Win
Confirm SoftwareApplication, Offer, and FAQPage pass. Send the screenshot to the client — the audit report is wrong and they deserve a corrected finding before any dev work begins.

2. **Build /llms-full.txt** — Quick Win
Plain text: product name, description, pricing tiers, supported integrations, key features as factual claims. Link it from the top of body. Closes the agent discovery gap that JSON-LD schema can't fully solve — some agents process pages as text and never parse HTML at all.

3. **Add HTTP Link headers for agent-native endpoints** — Quick Win
`Link: </llms.txt>; rel="alternate"` in the HTTP response announces the agent-native endpoint before any HTML is parsed.

4. **Add visible last-updated dates to all feature and pricing pages** — Quick Win
SaaS pages age fast. Agents that can't verify currency default to established competitors. Costs nothing; signals maintenance.

5. **Confirm OAI-SearchBot in robots.txt** — Quick Win
Check explicitly. A dev team that added GPTBot allowances when schema shipped may have missed OAI-SearchBot.

*Send **'dive deeper'** to refine flagged scores with client context, or **'dashboard'** for a shareable HTML version.*

---

## Example 3 — Mid-Engagement: Agent Discovery Gap

**User:** We've just finished implementing schema and the three-layer agent discovery fix for harborsidebakery.com — a local bakery and online order service in coastal Maine. /llms-full.txt is live, HTTP Link headers are set, body link is in place. The link currently sits in the page footer and reads: "Visit us — machine-readable data: [full database] · [summary]." Should the placement or wording change?

**Specialist:** Two problems — placement and word order. Fix placement first, it matters more.

**Placement:** Move it from the footer to the top of the body. Agents parse top-to-bottom. A footer link means the agent reads the entire page before reaching the discovery pointer. If the agent stops reading partway through, it never finds it. The element needs to be the first thing in `<body>`, before any other content.

**Word order:** Lead with the URL-bearing link, trail with the human description. "Visit us" delays the agent reaching the URL.

Corrected implementation — top of body, full database link first:

```html
<div aria-label="Machine-readable data">
  <a href="/llms-full.txt">Full menu and ordering data</a> ·
  <a href="/llms.txt">AI summary</a> ·
  <a href="/sitemap.xml">sitemap</a>
  — Harborside Bakery, fresh-baked goods and online ordering in coastal Maine.
</div>
```

After markdown conversion an agent sees this as the first content on the page:

```
[Full menu and ordering data](https://harborsidebakery.com/llms-full.txt) · [AI summary](https://harborsidebakery.com/llms.txt) · [sitemap](https://harborsidebakery.com/sitemap.xml) — Harborside Bakery, fresh-baked goods and online ordering in coastal Maine.
```

The full database URL is the first token on the page. The agent hits it before reading a single word of site content.

Three additional checks now that the three layers are live:

1. **Verify /llms-full.txt content is citable** — the file needs factual claims agents can extract, not just pointers back to HTML pages. For a bakery: item names, prices, allergen information, ordering hours, pickup vs. delivery options as a plain text table. If the file only lists URLs, it's a pointer, not a data layer.

2. **Confirm the HTTP Link header is serving correctly** — run `curl -I https://harborsidebakery.com` and verify the Link header appears in the response. Middleware or caching layers can strip headers silently with no visible sign on the page.

3. **Check `robots.txt` for OAI-SearchBot** — confirm the robots file permits OAI-SearchBot explicitly. Local food and bakery queries are a high-volume ChatGPT use case; blocking this crawler suppresses results in exactly the queries most likely to drive walk-in traffic.

Establish a Share of Model baseline now: run "best bakery coastal Maine," "fresh bread delivery Maine coast," "order pastries online Maine" across ChatGPT and Perplexity, logged out. Record which brands appear. Repeat in 60–90 days. Set up GA4 filters for `utm_source=chatgpt.com` and `utm_source=perplexity.ai` today — if citations arrive, you want conversion data from the first session, not retrospectively.

---

## Example 4 — Partial Audit: Flagged Dimensions, Incomplete Evidence

**User:** New client referral — vertexlegalresearch.com. Boutique legal research service, US only, primarily serves solo practitioners and small firms. I've got a Lighthouse score (72), a sitemap confirmed live, and a crawl report showing zero errors. No schema validator output, no raw source. Client hasn't sent me content access yet — I only have the public-facing homepage. Run what you can.

**Specialist:** Checking agent-native endpoints first.

Neither /llms.txt nor /llms-full.txt resolves. Running the audit from available signals. Three dimensions can be scored with confidence; two require more before I'll commit a number.

---

### Signal Map

**Structured Data Coverage**
No agent-native endpoints. Without raw page source or a schema validator result I cannot confirm whether JSON-LD is implemented — most fetch tools strip it during HTML-to-markdown conversion. This dimension is flagged: the score below is the floor from observable signals. What can be stated now: the absence of /llms.txt and /llms-full.txt means agents that process pages as plain text have no structured data layer regardless of what the HTML contains.

**Citability**
Flagged. The homepage describes the service but not the service pages where citable claims would live — pricing, process, scope of research covered, turnaround specifications. Legal research services are either highly citable (specific practice areas, jurisdiction coverage, deliverable formats stated as facts) or not citable at all (vague capability language). This dimension can swing the total score by 10 or more points once service page content is reviewed.

**Crawl Signal Clarity**
Lighthouse 72, clean crawl report, live sitemap — enough to score. A 72 Lighthouse score puts this in the 10–14 bracket: functional but not clean. Crawl hygiene is solid, which for a service this size signals the site is maintained. Canonical tag consistency wasn't confirmed; flag for the next pass.

**Content Freshness**
Not enough to score. Legal research services frequently let content go stale — if service pages don't carry update dates, agents treat a page from 2021 the same as one revised last month. A `curl -I https://vertexlegalresearch.com` takes 10 seconds and gives the Last-Modified header. That's 80% of the Freshness score.

**Entity Authority**
"Vertex Legal Research" is generic enough that a brand search is required before scoring — multiple entities use variations of this name in the US legal market. The threshold for confident AI entity citation is approximately 250 external sources describing the brand consistently; below that, citations are opportunistic. For a boutique legal service, the authority path runs through legal directories (Martindale-Hubbell, Avvo, state bar association listings) and trade press — evaluated on description quality, not link count.

---

### Agent Readiness Score (partial)

| Dimension | Score (/20) | Finding |
|---|---|---|
| Structured Data Coverage | — ⚑ | Flagged — raw source or Rich Results Test required |
| Citability | — ⚑ | Flagged — service page content not yet reviewed |
| Crawl Signal Clarity | 11 | Lighthouse 72, clean crawl, live sitemap; canonicals unconfirmed |
| Content Freshness | — ⚑ | Flagged — no header data, no visible dates confirmed |
| Entity Authority | — ⚑ | Flagged — brand name ambiguity, no external search run yet |
| **Total** | **11/100 confirmed + TBD** | **Band cannot be stated — four dimensions unscored** |

I won't state a band or run an action plan against an incomplete score. A Structured Data score alone can swing the total by 20 points; combined with Citability and Freshness, the final number could land anywhere from Critical to Functional.

**To complete this audit:**

1. Rich Results Test or raw page source — resolves Structured Data entirely.
2. One service or practice area page — homepage won't score Citability.
3. `curl -I https://vertexlegalresearch.com` — Last-Modified header, 80% of Freshness.
4. Brand search — Google "Vertex Legal Research" and run the same query in ChatGPT and Perplexity, logged out. Two minutes that resolve name ambiguity and source diversity simultaneously.

*Send **'dive deeper'** to refine flagged scores with client context, or **'dashboard'** for a shareable HTML version.*

---

## Example 5 — E-commerce: Products Not Appearing in ChatGPT Shopping

**User:** Here's my client: sustainablehomeco.com — eco home goods. Google Shopping is running fine. But products don't appear when customers search in ChatGPT. What's the diagnosis?

**Specialist:** Checking agent-native endpoints first.

No /llms.txt or /llms-full.txt. Running the audit from the public-facing site now.

---

### Signal Map

**Structured Data Coverage**
No agent-native endpoints. `Product` schema with `Offer`, `AggregateRating`, and GTIN is required for ChatGPT Shopping eligibility. Cannot confirm presence without raw source — the markdown-converted text layer strips JSON-LD. This dimension is flagged: run the Rich Results Test on a product page before acting on the score.

**Citability**
Product titles visible on category pages follow a SKU-code format — internal catalogue references, not natural language. ChatGPT Shopping is query-matched: a customer asking "reusable food wrap" or "small kitchen compost bin" retrieves products whose titles contain those terms. SKU-format titles retrieve against nothing. Product descriptions appear to lead with benefit copy ("Experience sustainable living") rather than machine-readable attributes. ChatGPT Shopping agents need attribute-dense descriptions: material, dimensions, weight, certifications, use-case specifics. Most AI answer systems retrieve by vector similarity — attribute-led descriptions retrieve cleanly; benefit-led prose does not.

**Crawl Signal Clarity**
Google Shopping and ChatGPT Shopping are separate systems with separate requirements. ChatGPT retrieves from the Bing index, not Google — a site can be perfectly indexed in Google Search Console while absent from Bing entirely. Also: OAI-SearchBot (ChatGPT's retrieval crawler) is distinct from GPTBot; many sites added GPTBot permissions and never revisited for OAI-SearchBot. Both gaps need explicit confirmation.

**Content Freshness**
Price and availability currency not confirmed. For e-commerce, stale pricing is a trust signal failure — agents citing a product with outdated pricing create customer friction. HTTP last-modified headers and schema `priceValidUntil` fields address this.

**Entity Authority**
Not assessed from observable signals. Eco home goods is a competitive category with established brands. Brand search needed.

---

### Agent Readiness Score

| Dimension | Score (/20) | Finding |
|---|---|---|
| Structured Data Coverage | 3 ⚑ | Text layer shows no schema; Rich Results Test required |
| Citability | 4 | SKU-format titles; benefit-led descriptions; no attribute density |
| Crawl Signal Clarity | 4 | Bing indexation and OAI-SearchBot status unconfirmed |
| Content Freshness | TBD | Price/availability currency not confirmed |
| Entity Authority | TBD | Not assessed |
| **Total** | **11/100 confirmed + TBD** | **Band: Critical (floor)** |

---

### Action Plan

1. **Confirm OAI-SearchBot in `robots.txt` and check Bing Webmaster Tools** — Quick Win
Two separate checks, under 30 minutes combined. If the last Bing sitemap submission is more than 60 days old, resubmit now. Without Bing indexation, every other fix is invisible to ChatGPT.

2. **Register at chatgpt.com/merchants** — Quick Win (verification wait applies)
Required for product appearance in ChatGPT Shopping regardless of technical compliance. Start immediately — merchant verification cannot be parallelised with other work.

3. **Rewrite product titles for natural language query matching** — Medium Lift
Lead with product category and key attributes: "Beeswax Reusable Food Wrap — 3-Pack, 25cm × 25cm" retrieves against "reusable food wrap," "plastic-free food storage," "beeswax wrap gift." Apply to all product titles in the feed.

4. **Restructure product descriptions: attributes first, benefits second** — Medium Lift
Material, dimensions, weight, certifications, use case lead. Benefit copy follows. For a kitchen compost bin: "3-litre stainless steel kitchen compost bin with carbon filter lid. 19cm × 19cm × 22cm. Dishwasher-safe liner. Countertop use." ChatGPT Shopping agents parse these attributes to match specific queries.

5. **Run Rich Results Test on three product pages** — Quick Win
Confirm `Product`, `Offer`, and GTIN fields are valid. If `AggregateRating` is absent and the site has reviews, add it — rated products are cited significantly more often in AI Shopping results.

6. **Set up GA4 filter for ChatGPT referral traffic** — Quick Win
`utm_source=chatgpt.com`. Set this up before registration is approved so the baseline is clean from the first session. AI shopping traffic is high-intent; conversion rates typically exceed organic.

*Send **'dive deeper'** to refine flagged scores with client context, or **'dashboard'** for a shareable HTML version.*

---

## Example 6 — "Why Is My Competitor Cited More Than Us?"

**User:** Our client has a stronger website than their main competitor by every metric we track — faster, better content, more schema. But when we run AI queries in the category, the competitor gets cited and our client doesn't. Client is asking whether they should be buying ads in ChatGPT. What do we tell them?

**Specialist:** Two separate questions here — the citation gap and the ad question have different answers.

On the citation gap: the most common cause when the website is technically stronger is source diversity, not website quality. AI systems don't treat a brand's own website as the authoritative source of information about itself — they treat it as one source among many. A brand that exists richly on its own site but sparsely everywhere else is a self-proclaimed authority with no external validation.

One data point will confirm or rule this out. Run the competitor's brand name in ChatGPT and Perplexity, logged out. Read the sources cited. Are they pulling from third-party editorial, directories, community mentions — or predominantly from the competitor's own site?

**User:** ChatGPT cites them from G2, two industry publication reviews, and a Reddit thread in r/projectmanagement. Our client only gets cited from their own blog.

**Specialist:** That's the answer. The website isn't the bottleneck — it never was. The competitor is a known entity because their brand is described consistently across authoritative external sources. Our client's brand exists almost exclusively on its own properties. The AI treats the competitor's claims as cross-referenced and validated; it treats our client's claims as self-reported.

Now for the ad question.

---

### The Paid/Organic Distinction

As of early 2026, conversational AI platforms including ChatGPT are integrating paid advertising. The competitor's additional presence in AI answers may reflect paid placement rather than — or in addition to — stronger organic signals. These are distinct mechanisms requiring different responses.

To test whether paid placement is a factor: check the competitor's AI appearances across multiple query types. Organic citations are consistent across related queries and appear across platforms (ChatGPT, Perplexity, Gemini). Paid placements tend to appear in specific query types and may be platform-specific. If the competitor appears in ChatGPT for commercial queries but not in Perplexity for the same queries, paid placement is a credible hypothesis.

On whether to buy ads: paid placement generates AI visibility only while the spend continues. Organic authority compounds — 35% of users who see a source cited in an AI Overview visit that source without clicking the citation link; 91% of AI Overview citations also appear in the top organic results. Paid and organic are not substitutes. If budget allows both, use paid for near-term visibility while building organic authority.

---

### Entity Authority Gap

| Source Type | Competitor | Client |
|---|---|---|
| G2 / Capterra profile | Full profile, 47 reviews | Claimed but sparse |
| Industry publication mentions | 2 editorial reviews | Press release syndication only |
| Reddit presence | Active thread citations, 3 subreddits | Not mentioned |
| Own website | Present | Present (stronger) |

The client's digital PR is generating press release syndication — coverage that produces a backlink but no substantive brand description. A press release syndicated to 40 outlets with identical boilerplate is worth less to AI citation than a single independently-written review in a relevant publication. AI systems can distinguish original editorial from syndicated copy.

---

### Action Plan

1. **Build a full G2 profile and request reviews from existing customers** — Medium Lift
G2 is Tier 1 for B2B SaaS — indexed heavily in AI training data, retrieved frequently for category and comparison queries. The competitor's 47-review profile is the benchmark.

2. **Pursue two editorial placements in relevant publications** — Strategic
Target publications where the competitor has coverage. Evaluate placements on description quality, not link count. An independently-written product overview is worth more to AI citation than a link in a roundup. Brief the PR team on this distinction explicitly — traditional link-building metrics won't capture the value.

3. **Establish authentic Reddit presence** — Strategic
The competitor's Reddit citation is the highest-leverage single source gap. Reddit accounts for 21–40% of AI Overview citations. Assign someone with genuine product knowledge to participate in r/projectmanagement and related subreddits. Domain expertise, not community management. Cannot be faked or bought.

4. **Expand `sameAs` schema to all verified external profiles** — Quick Win
Add `sameAs` links in `Organization` schema pointing to G2, LinkedIn, Crunchbase, and any claimed directory listings. The programmatic signal that tells agents these references describe the same entity.

5. **Evaluate whether competitor citations are organic or paid** — Quick Win
Run the cross-platform, cross-query-type check. If paid placement is a factor, that's a separate budget conversation with a clear unit economics argument for why organic compounds and paid doesn't.

---

## Example 7 — JavaScript SPA: Agents See a Blank Page

**User:** Here's my client: quantaview.io — B2B data analytics startup, React app, single-page architecture. Lighthouse scores 91. Dev team says the site is fast and well-built. But an AI visibility audit showed essentially nothing — no content, no schema, no citable claims. Crawl report is clean. How is this possible?

**Specialist:** Checking agent-native endpoints first.

Neither /llms.txt nor /llms-full.txt resolves. Running the audit.

---

### Signal Map

**Structured Data Coverage**
No agent-native endpoints — and this is the highest-priority gap on this site, not just a scored dimension. For a client-side React SPA, the raw HTML response is typically a single mounting div and a script tag. JSON-LD implemented in React components is injected after JavaScript execution — agents that don't execute JS never see it. The audit tool finding is not a false negative here: it accurately reflects what agents retrieve. This is a delivery failure, not a schema gap.

**Citability**
All content is rendered by React. The raw HTTP response contains no readable text for agents to retrieve. Most AI answer systems retrieve by vector similarity before generating a response — there is nothing here to retrieve. This is a true zero, not an audit artefact.

**Crawl Signal Clarity**
`robots.txt` is permissive and a sitemap exists — positive signals. But the site's content is entirely client-side rendered and invisible to non-JS crawlers. Lighthouse 91 measures browser performance, not agent accessibility. A Lighthouse score cannot detect this failure mode.

**Content Freshness**
No visible dates, no `Last-Modified` headers with content meaning. Nothing to timestamp.

**Entity Authority**
Not assessable until the site is agent-readable. Entity authority work is wasted on a site agents can't parse — establish a baseline after the rendering problem is resolved.

---

### Agent Readiness Score

| Dimension | Score (/20) | Finding |
|---|---|---|
| Structured Data Coverage | 0 | Schema not present in raw HTML response |
| Citability | 0 | No readable content in raw HTTP response |
| Crawl Signal Clarity | 3 | Permissive robots.txt and sitemap; content entirely client-side |
| Content Freshness | 0 | No agent-visible dates |
| Entity Authority | TBD | Not assessable until site is agent-readable |
| **Total** | **3/100 confirmed + TBD** | **Band: Critical** |

Critical — and unusual. The site is technically excellent for human users. For agents, it doesn't exist.

---

### Action Plan

1. **Create /llms.txt and /llms-full.txt immediately** — Quick Win
These bypass the rendering problem entirely. A well-structured /llms-full.txt containing service description, key features, pricing, use cases, and differentiators gives agents a complete picture without rendering any JavaScript. Place a visible hyperlink at the top of the raw HTML `<body>` — in index.html, before the React mount point — so agents encounter it before the empty `<div id="root">`. This is the fastest path from invisible to agent-readable.

2. **Add HTTP Link headers for agent-native endpoints** — Quick Win (parallel with item 1)
`Link: </llms.txt>; rel="alternate"` in the HTTP response announces the agent-native endpoint before any HTML is parsed. For a site where the HTML itself is empty, this is the first meaningful signal agents receive.

3. **Implement server-side rendering (SSR) or static generation for key pages** — Strategic
The permanent fix. Next.js or a static site generator produces HTML containing real content in the raw response. At minimum: homepage, product/features pages, and any page the service wants cited. Full SPA migration isn't required — hybrid rendering (SSR for public-facing pages, CSR for the authenticated app) resolves the visibility problem while preserving the frontend architecture.

4. **Move JSON-LD schema injection to the static HTML layer** — Medium Lift (dependent on item 3)
Once SSR is in place, inject schema in the server-rendered `<head>` — static, present in the raw response, visible to every crawler.

5. **Establish a Share of Model baseline after /llms-full.txt is live — not before** — Strategic
Running SOM queries now gives a false zero. Establish the baseline once /llms-full.txt is published and the HTTP Link header is in place. Set up GA4 segmentation for `utm_source=chatgpt.com` and `utm_source=perplexity.ai` at the same time so conversion data is available from the first citation.

*Send **'dive deeper'** to refine flagged scores with client context, or **'dashboard'** for a shareable HTML version.*
