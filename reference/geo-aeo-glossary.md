# GEO / AEO Glossary

Terms a consultant needs to speak the language with clients and read audit reports without guessing.

---

**AEO — Answer Engine Optimisation**
The practice of making a web service findable and usable by AI answer engines (ChatGPT, Perplexity, Claude, Gemini). Where SEO targets search result rankings, AEO targets agent citations and recommendations. A service optimised for AEO appears in AI-generated answers, not just blue links.

**GEO — Generative Engine Optimisation**
The practice of making a web service's content legible, citable, and authoritative to generative AI systems. GEO focuses on how agents read and interpret content — structured data, citability, freshness signals — rather than how users find it. GEO and AEO are complementary: GEO improves what agents see; AEO improves how often they see it. Note: as of early 2026, conversational AI platforms are integrating paid advertising; organic GEO and paid placement are becoming distinct channels within the same interface.

**Agent Readiness Score**
A 0–100 score across five signal dimensions (Structured Data Coverage, Citability, Crawl Signal Clarity, Content Freshness, Entity Authority) that quantifies how well a web service is positioned to be found, read, and cited by AI agents. Scores fall into five bands: Critical (0–30), Developing (31–55), Functional (56–75), Strong (76–90), and Authority (91–100).

**Signal Map**
A plain-language description of how an AI agent currently sees a web service, structured by the five Agent Readiness dimensions. The Signal Map is the diagnostic layer — it explains the score, not just the number.

**Structured Data**
Machine-readable markup embedded in a web page that tells agents what entities the page contains and how they relate. The dominant format is JSON-LD using Schema.org vocabulary. Without structured data, agents parse raw text and infer entity types — a process that introduces errors and reduces citation confidence.

**Schema.org**
The shared vocabulary for structured data on the web, maintained by Google, Microsoft, Yahoo, and Yandex. Schema.org defines entity types (`SoftwareApplication`, `LocalBusiness`, `Product`, `Person`, `FAQPage`, etc.) and their properties. When a page uses Schema.org correctly, agents can read it the way a human reads a structured form rather than a paragraph.

**JSON-LD**
JavaScript Object Notation for Linked Data. The recommended format for embedding Schema.org structured data in web pages. Appears as a `<script type="application/ld+json">` block in the page's HTML. Preferred over Microdata and RDFa because it does not require modifying existing HTML elements.

**Entity**
Any real-world thing — a business, person, product, place, concept — that can be uniquely identified and described. Agents reason about entities, not documents. A service that is a well-defined entity (with a consistent name, description, and set of properties agents can resolve) earns higher citation confidence than one that exists only as a domain name.

**Entity Authority**
The degree to which an agent can resolve a service to a verified, cross-referenced real-world entity. High entity authority means the brand appears consistently across Wikipedia, Wikidata, authoritative directories, and press — and that these sources agree on who the entity is and what it does.

**sameAs**
A Schema.org property that links a web entity to its representation on external authoritative sources (Wikipedia, Wikidata, Google Business Profile, etc.). Including `sameAs` in structured data tells agents: "this entity and that entity are the same thing." It is the primary mechanism for building entity authority programmatically.

**Citability**
The quality of content that allows an agent to extract and quote a specific, verifiable claim. The mechanism is retrieval: most AI answer systems use RAG (Retrieval-Augmented Generation), which converts page content into vector embeddings and retrieves the passages most semantically similar to a user's query. Short, factually-dense sentences retrieve cleanly; marketing prose and vague paragraphs do not. Citable content contains statements agents can lift verbatim: prices, specifications, statistics, named processes, definitions. Marketing copy ("the fastest, easiest solution") is not citable. A factual sentence ("the service processes invoices in under 30 seconds") is. GEO optimisation of the Citability dimension can improve source visibility by up to 40% in RAG-backed systems.

**Crawl Signal Clarity**
The technical quality of signals that tell agents how to access, interpret, and prioritise a service's pages. Includes `robots.txt` configuration, XML sitemap currency, page speed, canonical tags, and Core Web Vitals. Poor crawl signal clarity means agents encounter friction or ambiguity when indexing the service — even if the content itself is excellent.

**Content Freshness**
The degree to which agents can determine that a service's content is current. Freshness signals include visible publication and update dates, accurate HTTP `last-modified` headers, and recent content changes. Agents discount undated or stale content when answering time-sensitive queries.

**NAP Consistency**
Name, Address, Phone. The three core identifying attributes of a local or real-world business entity. Consistent NAP across all platforms (Google Business Profile, Yelp, directories, the service's own site) is a foundational entity authority signal. Inconsistencies confuse agents attempting to resolve and verify a business identity.

**Knowledge Graph**
A structured database of entities and their relationships, maintained by search engines and AI systems. Google's Knowledge Graph powers Knowledge Panels. AI agents use similar internal graphs to resolve entity references. A service with a Knowledge Graph entry is a named entity agents can cite with confidence; a service without one is a URL agents must interpret from scratch.

**RAG — Retrieval-Augmented Generation**
The architecture used by most AI answer systems (ChatGPT, Perplexity, Gemini, and others) to generate grounded responses. When a user submits a query, the system converts it to a vector embedding, retrieves the most semantically similar passages from an indexed knowledge base, and feeds those passages to the LLM as context before generating the response. A web service that is indexed, structured, and factually dense gets retrieved more reliably than one with thin or vague content. This is the technical reason Citability and Structured Data Coverage directly affect whether a service appears in AI-generated answers.

**Share of Model (SOM)**
A measurement metric that quantifies a brand's presence within AI-generated responses as a proportion of total brand mentions in its category. Analogous to Share of Voice in traditional media. Measured by running a set of representative queries against one or more LLMs, recording which brands appear and their position, and tallying mentions over time. SOM is the ongoing measurement layer above the Agent Readiness Score: the score diagnoses structural readiness at a point in time; SOM tracks whether optimisation is working in production. A brand with a high Agent Readiness Score should see SOM increase over subsequent measurement cycles.

**skill.md**
A declarative file placed at the root of a web service or documentation site that maps agent-callable capabilities: what the service can do, what inputs it accepts, what constraints apply, and which resources to consult. Companion to `llms.txt`. Relevant for services that offer API access or structured workflows agents can invoke directly, not just read.

**AGENTS.md**
A project-level entry point file for coding agents and AI assistants. Describes what an agent should know about the project before taking action: conventions, constraints, and capability pointers. Analogous to `CLAUDE.md` in development environments. Emerging standard alongside `llms.txt`.

**LLMO / AIO**
Alternative terms for GEO in use across the industry. LLMO (Large Language Model Optimisation) emphasises influence over a model's learned knowledge rather than retrieval-time visibility. AIO (Artificial Intelligence Optimisation) is a broader umbrella. Neither has an agreed definition as of early 2026. When a client uses these terms, treat them as synonyms for GEO until context indicates otherwise.

**Dive Deeper**
The intake protocol this specialist uses after the initial audit to refine flagged or uncertain scores. Five questions asked one at a time — what the service does, what agents should do with it, what has been tried before, who the current AI-cited competitors are, and what the client does better. Triggered by the consultant sending "dive deeper." Regenerates the full audit with updated scores when complete.

**OAI-SearchBot**
ChatGPT's dedicated web crawler, used to index pages for ChatGPT's retrieval layer. Distinct from GPTBot (OpenAI's general training crawler). A `robots.txt` directive that allows GPTBot does not automatically allow OAI-SearchBot — both must be explicitly permitted. A site that permits GPTBot but blocks OAI-SearchBot will not appear in ChatGPT search results.

**Citation Halo Effect**
The carry-over citation benefit from AI Overviews. Studies indicate that 35% of users who see a source cited in an AI Overview visit that source even without clicking its citation link — and 91% of AI Overview citations also appear in the top organic results. A brand that earns consistent AI citation therefore gains organic visibility as a secondary effect.

**Source Diversity Threshold**
The empirically observed threshold (~250 external sources) at which AI models begin treating a brand as a known entity — one they cite with high confidence rather than hedging or omitting. Below this threshold, AI citations are opportunistic (the brand's own content was retrieved) rather than authoritative (the model has internalised the brand as a real entity). Source diversity is built through consistent brand descriptions across Tier 1 sources (Wikipedia, Wikidata, Crunchbase), community platforms (Reddit: 21–40% of AI Overview citations), trade press, and directories.

**Universal Commerce Protocol (UCP)**
An open standard, launched January 2026 (founding partners: Shopify, Target, Walmart), enabling AI agents to discover products, construct carts, and complete purchases across participating platforms. Operates across four layers: Discovery, Cart, Checkout, and Post-purchase. Implementation pathways: API integration, Agent-to-Agent (A2A), or Model Context Protocol (MCP). Relevant to AEO for e-commerce services — product data that is not structured for natural language queries is invisible to AI shopping agents regardless of UCP adoption status.

**Feed Engineering**
The practice of structuring product data for AI interpretation rather than browser display. Key distinction from traditional feed management: titles must match natural language queries ("Waterproof Wireless Running Headphones") rather than optimise for keyword ranking; descriptions must be attribute-dense and factual ("IPX5, 8-hour battery, 28g, Bluetooth 5.2") rather than benefit-led. Directly affects AI shopping agent retrievability. Required for ChatGPT Shopping eligibility alongside merchant registration at chatgpt.com/merchants.
