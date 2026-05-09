# Agent Readiness Rubric

Five dimensions. 20 points each. 100 total.

Score each dimension against the evidence available. If evidence is missing for a dimension, flag it and ask before scoring.

---

## Dimension 1: Structured Data Coverage

Does the service tell agents what it is, who it's for, and what it contains — in a machine-readable format?

| Score | Descriptor |
|---|---|
| 0–4 | No schema markup. No JSON-LD. Agents parse raw HTML and guess at entity type. |
| 5–9 | Minimal schema. Basic `WebSite` or `Organization` only. Core entities untyped. |
| 10–14 | Core entity typed correctly (e.g., `SoftwareApplication`, `LocalBusiness`, `Product`). Some nested properties missing. No `sameAs` links. |
| 15–19 | Comprehensive schema. Multiple entity types, nested relationships, `AggregateRating` where applicable. Minor gaps only. |
| 20 | Full coverage. All key entities typed, linked via `sameAs`, and validated. Rich snippet eligible. Agents can parse the site's full offer without reading prose. |

**What to look for:** JSON-LD blocks in page source, Schema.org validation report, rich snippet eligibility in Google Search Console, presence of typed entities beyond `WebSite`.

---

## Dimension 2: Citability

Can agents extract and quote specific, verifiable claims from this service's content?

| Score | Descriptor |
|---|---|
| 0–4 | Content is vague, promotional, or cannot be quoted as a factual claim. "The best tool for your business" is not citable. |
| 5–9 | Some specific claims present but mixed with filler copy. Hard to extract a citable unit without reading full paragraphs. |
| 10–14 | Most key pages have at least one citable claim (stat, price, specification, named process). Some pages still marketing-led. |
| 15–19 | Content structured for citation. Headers act as claim labels. Stats are sourced. Definitions are precise. |
| 20 | Every key page opens with or contains a quotable, verifiable claim agents can confidently extract and attribute. |

**What to look for:** Opening sentences on service/product pages, presence of pricing tables, specifications, statistics with sources, FAQ content, definitions of named terms or processes.

---

## Dimension 3: Crawl Signal Clarity

Can agents find, access, and trust the technical integrity of this service's pages?

| Score | Descriptor |
|---|---|
| 0–4 | `robots.txt` blocks agents or is misconfigured. No sitemap. Critical crawl errors. Page speed under 50 (Lighthouse). |
| 5–9 | Sitemap present but stale or incomplete. Some crawl errors. Mobile usability issues. Load time 3–5s. |
| 10–14 | Sitemap current. `robots.txt` permissive to agents. Core pages load under 3s. Canonical tags present but not fully consistent. |
| 15–19 | Clean crawl report. Canonicals correct. Hreflang if multilingual. Sub-2.5s load. Zero critical crawl errors. |
| 20 | Perfect crawl hygiene. Sitemap auto-updates on publish. Sub-2s load. Zero crawl errors. Agents encounter no friction accessing any indexed page. |

**What to look for:** Google Search Console crawl report, Lighthouse score, sitemap last-modified date, `robots.txt` agent rules (check GPTBot and OAI-SearchBot separately — they are distinct crawlers), canonical tag consistency, Core Web Vitals, Bing Webmaster Tools indexation (required for ChatGPT citation coverage).

---

## Dimension 4: Content Freshness

Do agents see this service as a live, maintained source — or a static archive?

| Score | Descriptor |
|---|---|
| 0–4 | No dates visible anywhere. `last-modified` headers absent or incorrect. Content visibly references outdated events, prices, or products. |
| 5–9 | Some dates present but inconsistent. Core pages have not been updated in 12+ months. Update frequency signal is absent. |
| 10–14 | Dates on most content. Some pages updated in the last 6 months. `last-modified` headers present but not always accurate. |
| 15–19 | Consistent date signals across the site. Most content updated in the last 3 months. Headers accurate. Agents see this as maintained. |
| 20 | All content dated. `last-modified` headers accurate and auto-updating. Agents can confirm this is a live source with high confidence. |

**What to look for:** Visible publication/update dates, HTTP `last-modified` response headers, date of most recent content change, changelog or update log presence, timestamps on user-generated content.

---

## Dimension 5: Entity Authority

Can agents resolve this service to a real-world entity they can cross-reference and verify?

| Score | Descriptor |
|---|---|
| 0–4 | Brand is not a resolvable entity. Inconsistent name, address, or contact info across the web. No external validation. Agents cannot attribute information to this source with confidence. |
| 5–9 | Some external mentions exist but no authoritative sources. Wikipedia absent. Wikidata absent. `sameAs` links missing from schema. |
| 10–14 | Consistent NAP (Name, Address, Phone) or equivalent. Listed in 2–3 relevant directories. Some press or editorial coverage. Agents can find corroborating sources. |
| 15–19 | Named entity resolvable across multiple authoritative sources. Wikipedia or Wikidata presence. Strong `sameAs` links in schema. Agents cite this source with moderate confidence. |
| 20 | Full entity authority. Agents can resolve, verify, and cross-reference the brand across Wikipedia, Wikidata, authoritative directories, and press. Citation confidence is high. |

**What to look for:** Wikipedia or Wikidata entry, Google Knowledge Panel, `sameAs` links in schema, NAP consistency across Google Business Profile / Yelp / industry directories, editorial press mentions, authoritative backlink profile.

---

## Overall Score Bands

| Band | Score Range | Meaning |
|---|---|---|
| **Critical** | 0–30 | Agents largely cannot find, parse, or cite this service. Fix structural issues before any content or marketing work. |
| **Developing** | 31–55 | Agents can find the service but will not reliably cite it. Structured data and citability are the immediate priority. |
| **Functional** | 56–75 | Agents use this service inconsistently. Entity authority and freshness signals need strengthening. |
| **Strong** | 76–90 | Reliable agent citation source. Focus on maintaining freshness, expanding entity presence, and closing remaining schema gaps. |
| **Authority** | 91–100 | Agents treat this as a primary source. Maintain and expand — protect the signals that got you here. |
