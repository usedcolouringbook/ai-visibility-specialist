// AI Visibility Audit — Signal Map Visualization
// Generated: [date] | Client: [populated at generation time]
// Floor score: [populated at generation time] | Band: [populated at generation time]

import { useState, useMemo, useRef, useEffect } from "react";

// ── Claude replaces this block with real audit data at generation time ──
const AUDIT = {
  brand: "Peak Trail Guides",
  // Optional: one sentence explaining why the action plan is ordered as it is.
  // Derive from action-matrix.md priority routing rules.
  // e.g. "Priority routing rule 1 fired: Structured Data < 10 with no /llms.txt — agent-native endpoints are Action Item 1."
  priorityNote: "Priority routing rule 1 fired: Structured Data < 10 with no /llms.txt present — agent-native endpoints are Action Item 1, regardless of other dimension scores.",
  dimensions: [
    {
      id: "structured-data",
      label: "Structured Data Coverage",
      score: 3,
      // Optional: set flagNote if evidence was missing or the audit tool may have produced a false negative.
      // e.g. "Structured Data score unverified — audit tool converts HTML to markdown, stripping JSON-LD. Verify with raw page source or Rich Results Test before presenting to client."
      flagNote: null,
      paragraph: "No agent-native endpoints exist at /llms.txt or /llms-full.txt. A text-layer audit shows no detectable schema — trail pages have no Place, TouristAttraction, AggregateRating, or ImageObject markup. Agents parsing this site are working from raw prose with no structured signals.",
      actions: [
        { id: "sd-1", label: "Create /llms-full.txt with full trail database", effort: "Medium Lift", delta: 6 },
        { id: "sd-2", label: "Implement Place + TouristAttraction + AggregateRating schema", effort: "Medium Lift", delta: 5 },
        { id: "sd-3", label: "Add HTTP Link headers for agent-native endpoints", effort: "Quick Win", delta: 2 },
      ],
    },
    {
      id: "citability",
      label: "Citability",
      score: 8,
      flagNote: null,
      paragraph: "The underlying data — granular local knowledge, current user photos, honest difficulty ratings — is exactly what agents want to cite. The gap is format. Trail pages lead with photos and bury specifics in paragraphs. A citable trail page opens with a quotable factual claim agents can lift directly.",
      actions: [
        { id: "ci-1", label: "Reformat trail pages to lead with factual claim (distance, elevation, key feature)", effort: "Medium Lift", delta: 5 },
        { id: "ci-2", label: "Add FAQ section with specific Q&A per trail", effort: "Medium Lift", delta: 3 },
      ],
    },
    {
      id: "crawl-signal",
      label: "Crawl Signal Clarity",
      score: 7,
      flagNote: null,
      paragraph: "The 18-month content push followed by a traffic drop is a classic thin-content signal. Agents indexed the new pages, found insufficient structure, and downweighted them. Sitemap currency and crawl error status need investigation — 40 pages added in a batch often introduces duplicates the CMS generates silently.",
      actions: [
        { id: "cs-1", label: "Audit and fix crawl issues from the content push (thin pages, duplicates, broken canonicals)", effort: "Medium Lift", delta: 5 },
        { id: "cs-2", label: "Update sitemap and verify robots.txt is permissive to agents", effort: "Quick Win", delta: 2 },
      ],
    },
    {
      id: "content-freshness",
      label: "Content Freshness",
      score: 4,
      flagNote: null,
      paragraph: "User-submitted photos being 'actually current' is a competitive advantage agents cannot see. Trail pages show no publication or last-modified date. Agents treat a page updated last week the same as one written in 2019. This is a quick structural fix with real score impact.",
      actions: [
        { id: "cf-1", label: "Add visible last-verified timestamp to all trail pages", effort: "Quick Win", delta: 6 },
        { id: "cf-2", label: "Set accurate HTTP last-modified headers", effort: "Quick Win", delta: 4 },
      ],
    },
    {
      id: "entity-authority",
      label: "Entity Authority",
      score: 4,
      flagNote: null,
      paragraph: "AllTrails, WTA, and REI are resolvable entities agents cross-reference confidently. Peak Trail Guides is a domain. No Wikipedia presence, inconsistent brand name across social profiles, no sameAs links in schema. Agents cannot attribute information to this source with confidence even when they find it.",
      actions: [
        { id: "ea-1", label: "Add Organization schema with sameAs links to all active profiles", effort: "Quick Win", delta: 3 },
      ],
    },
  ],
  crossCutting: [
    { id: "x-1", label: "Establish a Wikidata entry and consistent entity presence across outdoor directories", effort: "Strategic", delta: 5 },
  ],
  // Representative queries to run against LLMs to establish a SOM baseline
  somQueries: [
    "best hiking trails Pacific Northwest",
    "PNW trail difficulty ratings",
    "where to find trail conditions in Washington",
    "user-submitted hiking trail photos Pacific Northwest",
    "AllTrails alternatives for Pacific Northwest hiking",
  ],
  som: {
    current: 2,
    projected: 11,
    competitors: [
      { label: "AllTrails",  share: 45 },
      { label: "WTA",        share: 22 },
      { label: "REI Blog",   share: 18 },
      { label: "Others",     share: 13 },
    ],
  },
  // Optional: list glossary term keys to show in the reference card at the bottom.
  // Valid keys: "AEO", "GEO", "RAG", "SOM", "JSON-LD", "sameAs", "OAI-SearchBot",
  //             "Entity Authority", "Source Diversity Threshold", "Citation Halo Effect",
  //             "Structured Data", "Citability", "Crawl Signal Clarity", "Content Freshness",
  //             "NAP Consistency", "Knowledge Graph", "llms.txt", "Wizard Mode"
  glossaryTerms: ["RAG", "SOM", "sameAs", "OAI-SearchBot", "Source Diversity Threshold"],
};
// ── End of Claude-generated block ──

// ── Static reference data — embedded from reference files, never modified ──

const RUBRIC = {
  "structured-data": [
    { min: 0,  max: 4,  descriptor: "No schema markup. Agents parse raw HTML and guess at entity type." },
    { min: 5,  max: 9,  descriptor: "Minimal schema. Basic WebSite or Organization only. Core entities untyped." },
    { min: 10, max: 14, descriptor: "Core entity typed correctly. Some nested properties missing. No sameAs links." },
    { min: 15, max: 19, descriptor: "Comprehensive schema. Multiple entity types and nested relationships. Minor gaps only." },
    { min: 20, max: 20, descriptor: "Full coverage. All key entities typed, linked, and validated. Agents parse the full offer without reading prose." },
  ],
  "citability": [
    { min: 0,  max: 4,  descriptor: "Content is vague or promotional. Cannot be quoted as a factual claim by an agent." },
    { min: 5,  max: 9,  descriptor: "Some specific claims present but mixed with filler copy. Hard to extract without reading full paragraphs." },
    { min: 10, max: 14, descriptor: "Most key pages have at least one citable claim. Some pages still marketing-led." },
    { min: 15, max: 19, descriptor: "Content structured for citation. Headers act as claim labels. Statistics are sourced." },
    { min: 20, max: 20, descriptor: "Every key page contains a quotable, verifiable claim agents can confidently extract and attribute." },
  ],
  "crawl-signal": [
    { min: 0,  max: 4,  descriptor: "robots.txt blocks agents or is misconfigured. No sitemap. Critical crawl errors present." },
    { min: 5,  max: 9,  descriptor: "Sitemap present but stale or incomplete. Some crawl errors. Mobile usability issues." },
    { min: 10, max: 14, descriptor: "Sitemap current. robots.txt permissive. Core pages load under 3s. Canonicals inconsistent." },
    { min: 15, max: 19, descriptor: "Clean crawl report. Canonicals correct. Sub-2.5s load. Zero critical crawl errors." },
    { min: 20, max: 20, descriptor: "Perfect crawl hygiene. Sub-2s load. Zero errors. Agents encounter no friction accessing any indexed page." },
  ],
  "content-freshness": [
    { min: 0,  max: 4,  descriptor: "No dates visible. Last-Modified headers absent or inaccurate. Content may reference outdated information." },
    { min: 5,  max: 9,  descriptor: "Some dates present but inconsistent. Core pages not updated in 12+ months." },
    { min: 10, max: 14, descriptor: "Dates on most content. Some pages updated in the last 6 months. Headers present but not always accurate." },
    { min: 15, max: 19, descriptor: "Consistent date signals across the site. Most content updated in the last 3 months." },
    { min: 20, max: 20, descriptor: "All content dated. Headers accurate and auto-updating. Agents can confirm this is a live source with high confidence." },
  ],
  "entity-authority": [
    { min: 0,  max: 4,  descriptor: "Brand is not a resolvable entity. Inconsistent info across the web. Agents cannot attribute information with confidence." },
    { min: 5,  max: 9,  descriptor: "Some external mentions but no authoritative sources. Wikipedia and Wikidata absent. sameAs links missing." },
    { min: 10, max: 14, descriptor: "Consistent NAP or equivalent. Listed in 2–3 relevant directories. Some press coverage. Agents can find corroborating sources." },
    { min: 15, max: 19, descriptor: "Named entity resolvable across multiple authoritative sources. Wikipedia or Wikidata presence. Strong sameAs links." },
    { min: 20, max: 20, descriptor: "Full entity authority. Agents can resolve, verify, and cross-reference the brand with high confidence." },
  ],
};

const GLOSSARY = {
  "AEO":                        "Answer Engine Optimisation — making a web service findable and citable by AI answer engines (ChatGPT, Perplexity, Claude, Gemini). Where SEO targets search rankings, AEO targets agent citations.",
  "GEO":                        "Generative Engine Optimisation — making content legible, citable, and authoritative to generative AI systems. GEO improves what agents see; AEO improves how often they see it.",
  "RAG":                        "Retrieval-Augmented Generation — the architecture used by most AI answer systems. A query is converted to a vector embedding; semantically similar passages are retrieved from an indexed knowledge base and fed to the LLM before it generates a response. Citability and Structured Data directly affect RAG retrieval rate.",
  "SOM":                        "Share of Model — a brand's presence within AI-generated responses as a proportion of total brand mentions in its category. Measured by running representative queries against LLMs and recording which brands appear. The ongoing measurement layer above the Agent Readiness Score.",
  "JSON-LD":                    "JavaScript Object Notation for Linked Data — the recommended format for Schema.org structured data. Appears as a <script type=\"application/ld+json\"> block in HTML. Preferred because it doesn't require modifying existing HTML elements.",
  "sameAs":                     "A Schema.org property that links a web entity to its representation on external authoritative sources (Wikipedia, Wikidata, Google Business Profile). Tells agents: these entities are the same thing. The primary mechanism for building entity authority programmatically.",
  "OAI-SearchBot":              "ChatGPT's dedicated web crawler for page retrieval — distinct from GPTBot (OpenAI's training crawler). A robots.txt directive that allows GPTBot does not automatically allow OAI-SearchBot. Both must be explicitly permitted. A site that blocks OAI-SearchBot will not appear in ChatGPT results.",
  "Entity Authority":           "The degree to which an agent can resolve a service to a verified, cross-referenced real-world entity. High authority means the brand appears consistently across Wikipedia, Wikidata, authoritative directories, and press — and these sources agree on who the entity is.",
  "Source Diversity Threshold": "The empirically observed threshold (~250 external sources) at which AI models begin treating a brand as a known entity they cite with confidence rather than hedging or omitting. Below this threshold, citations are opportunistic rather than authoritative.",
  "Citation Halo Effect":       "35% of users who see a source cited in an AI Overview visit that source without clicking the citation link. 91% of AI Overview citations also appear in top organic results. AI citation earns organic visibility as a secondary benefit.",
  "Structured Data":            "Machine-readable markup (typically JSON-LD using Schema.org vocabulary) embedded in a web page that tells agents what entities the page contains and how they relate. Without it, agents parse raw text and infer entity types — introducing errors and reducing citation confidence.",
  "Citability":                 "The quality of content that allows an agent to extract and quote a specific, verifiable claim. Citable content contains statements agents can lift verbatim: prices, specifications, statistics, named processes, definitions. Marketing copy is not citable.",
  "Crawl Signal Clarity":       "The technical quality of signals that tell agents how to access and prioritise a service's pages. Includes robots.txt configuration, sitemap currency, page speed, canonical tags, and Core Web Vitals.",
  "Content Freshness":          "The degree to which agents can determine that a service's content is current. Signals include visible publication dates, accurate HTTP Last-Modified headers, and recent content changes. Agents discount undated or stale content on time-sensitive queries.",
  "NAP Consistency":            "Name, Address, Phone — the three core identifying attributes of a business entity. Consistent NAP across all external platforms is a foundational entity authority signal. Inconsistencies confuse agents attempting to resolve and verify a business identity.",
  "Knowledge Graph":            "A structured database of entities and their relationships maintained by search engines and AI systems. A service with a Knowledge Graph entry is a named entity agents can cite with confidence; without one, it is a URL they must interpret from scratch.",
  "llms.txt":                   "A plain text file at /llms.txt describing what a service is and what agents should know about it. Readable without HTML parsing — bypasses the audit tool limitation where JSON-LD is stripped during HTML-to-markdown conversion.",
  "llms-full.txt":              "A comprehensive plain text or markdown export of a service's full dataset — every entity, listing, or product with its key attributes. Agents can read this in a single fetch and extract any fact without parsing HTML. For directories: a markdown table of every entry with ratings, hours, and URLs. For SaaS: features, pricing, integrations as factual claims.",
  "Feed Engineering":           "Structuring product data for AI interpretation rather than browser display. Titles must match natural language queries ('Waterproof Wireless Running Headphones') rather than catalogue codes; descriptions must lead with machine-readable attributes ('IPX5, 8-hour battery, 28g, Bluetooth 5.2') rather than benefit copy. Required for ChatGPT Shopping eligibility alongside merchant registration.",
  "Dive Deeper":                "The intake protocol used after the initial audit to refine flagged or uncertain scores. Five questions asked one at a time — what the service does, what agents should do with it, what has been tried before, who the AI-cited competitors are, and what the client does better. Triggered by the consultant sending 'dive deeper.' Regenerates the full audit when complete.",
};

function getRubricDescriptor(dimId, score) {
  const bands = RUBRIC[dimId];
  if (!bands) return null;
  for (const band of bands) {
    if (score >= band.min && score <= band.max) return band.descriptor;
  }
  return null;
}

// Shown at the bottom of dimension cards with no Quick Win actions
const RESOURCES = {
  "structured-data":   { label: "Schema.org — structured data getting started", url: "https://schema.org/docs/gs.html" },
  "citability":        { label: "Google — creating helpful, reliable content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
  "crawl-signal":      { label: "Google — crawling and indexing overview", url: "https://developers.google.com/search/docs/crawling-indexing" },
  "content-freshness": { label: "Schema.org — dateModified reference", url: "https://schema.org/dateModified" },
  "entity-authority":  { label: "Wikidata — entity authority introduction", url: "https://www.wikidata.org/wiki/Wikidata:Introduction" },
};

const STICKY_HEADER_HEIGHT = 57;

function getBand(score) {
  if (score <= 30) return "Critical";
  if (score <= 55) return "Developing";
  if (score <= 75) return "Functional";
  if (score <= 90) return "Strong";
  return "Authority";
}

function calcScores(dimensions, crossCutting, activeLevers = new Set()) {
  const dimScores = {};
  let total = 0;
  dimensions.forEach(dim => {
    let score = dim.score;
    dim.actions.forEach(action => {
      if (activeLevers.has(action.id)) score += action.delta;
    });
    score = Math.min(score, 20);
    dimScores[dim.id] = score;
    total += score;
  });
  crossCutting.forEach(action => {
    if (activeLevers.has(action.id)) total += action.delta;
  });
  return { total: Math.min(total, 100), dimScores };
}

const FLOOR_SCORES = calcScores(AUDIT.dimensions, AUDIT.crossCutting, new Set());

const ALL_LEVER_IDS = new Set([
  ...AUDIT.dimensions.flatMap(d => d.actions.map(a => a.id)),
  ...AUDIT.crossCutting.map(a => a.id),
]);
const MAX_SCORES = calcScores(AUDIT.dimensions, AUDIT.crossCutting, ALL_LEVER_IDS);

// ── Design tokens ──
const serif = "'Noto Serif', Georgia, serif";
const sans  = "'Work Sans', system-ui, sans-serif";
const C = {
  bg: "#fbf9f4", bgLow: "#f5f3ee", bgMid: "#f0eee9", bgHigh: "#eae8e3",
  border: "#c4c7c3", borderDim: "#e4e2dd",
  primary: "#171c19", primaryC: "#2c312e", onPrimary: "#ffffff",
  text: "#1b1c19", textMid: "#434845", textSub: "#747875",
  secCont: "#dae6d8", onSecCont: "#3f493f",
  warn: "#fef3c7", warnBorder: "#fcd34d", warnText: "#92400e",
};
const EFFORT_COLORS = {
  "Quick Win":   { bg: "#dcfce7", text: "#15803d" },
  "Medium Lift": { bg: "#fef3c7", text: "#92400e" },
  "Strategic":   { bg: "#dbeafe", text: "#1e40af" },
};
const BAND_COLORS = {
  Critical:   "#d97706",
  Developing: "#ca8a04",
  Functional: "#65a30d",
  Strong:     "#16a34a",
  Authority:  "#15803d",
};
const BAND_DESCRIPTORS = {
  Critical:   "Agents largely cannot find, parse, or cite this service. Fix structural issues before any content or marketing work.",
  Developing: "Agents can find the service but will not reliably cite it over established competitors.",
  Functional: "Agents use this service inconsistently — citation depends on query and context.",
  Strong:     "Reliable agent citation source. Focus on freshness, entity presence, and closing remaining schema gaps.",
  Authority:  "Agents treat this as a primary source. Maintain and expand — protect the signals that got you here.",
};

function Header({ brand, floorTotal, projectedTotal, projectedBand, onReset, hasActiveLevers }) {
  const bandColor = BAND_COLORS[projectedBand];
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: "#fdfcf9", borderBottom: `1px solid ${C.borderDim}`,
    }}>
      <div style={{
        maxWidth: 900, margin: "0 auto", padding: "16px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
      }}>
        <span style={{ fontFamily: serif, fontSize: 20, fontWeight: 400, color: C.primaryC }}>
          {brand}
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{
            background: bandColor + "22", color: bandColor,
            border: `1px solid ${bandColor}55`,
            borderRadius: 99, padding: "4px 12px",
            fontFamily: sans, fontSize: 12, fontWeight: 600, letterSpacing: "0.04em",
            transition: "background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease",
          }}>
            {projectedBand}
          </span>
          <span style={{ fontFamily: sans, fontSize: 15, fontWeight: 500, color: C.textMid }}>
            <span style={{ color: C.textSub }}>{floorTotal}/100</span>
            {" → "}
            <span style={{ color: C.primaryC, fontWeight: 700 }}>{projectedTotal}/100</span>
          </span>
          {hasActiveLevers && (
            <button type="button" aria-label="Reset all levers" onClick={onReset} style={{
              fontFamily: sans, fontSize: 12, color: C.textSub,
              background: "none", border: `1px solid ${C.border}`,
              borderRadius: 4, padding: "4px 10px", cursor: "pointer",
            }}>
              Reset
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

const RADAR_DIM_ORDER = [
  "structured-data", "citability", "crawl-signal", "content-freshness", "entity-authority",
];

function radarPoint(cx, cy, maxR, score, index, total) {
  const angle = (index * 2 * Math.PI / total) - Math.PI / 2;
  const r = (score / 20) * maxR;
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
}

function labelPoint(cx, cy, maxR, index, total) {
  const angle = (index * 2 * Math.PI / total) - Math.PI / 2;
  const r = maxR + 28;
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
}

function pointsToD(points) {
  return points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ") + " Z";
}

function RadarChart({ floorScores, projectedScores, onDimClick }) {
  const [hoveredDim, setHoveredDim] = useState(null);
  const cx = 200, cy = 200, maxR = 130, size = 400;

  const floorPts = RADAR_DIM_ORDER.map((id, i) => radarPoint(cx, cy, maxR, floorScores[id] ?? 0, i, 5));
  const projPts  = RADAR_DIM_ORDER.map((id, i) => radarPoint(cx, cy, maxR, projectedScores[id] ?? 0, i, 5));
  const labelPts = RADAR_DIM_ORDER.map((_, i) => labelPoint(cx, cy, maxR, i, 5));
  const outerPts = RADAR_DIM_ORDER.map((_, i) => radarPoint(cx, cy, maxR, 20, i, 5));

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <div style={{ fontFamily: sans, fontSize: 11, fontWeight: 500, color: C.textSub, textTransform: "uppercase", letterSpacing: "0.06em" }}>
        Agent Signal Profile
      </div>
      <svg width="100%" viewBox={`0 0 ${size} 330`} style={{ display: "block", overflow: "visible" }}>
        <path d={pointsToD(outerPts)} fill="none" stroke={C.borderDim} strokeWidth={1} />
        <path d={pointsToD(floorPts)} fill={C.bgHigh} stroke={C.border} strokeWidth={1.5} />
        <path d={pointsToD(projPts)} fill={C.secCont + "88"} stroke={C.onSecCont} strokeWidth={2} />
        {outerPts.map((p, i) => (
          <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={C.borderDim} strokeWidth={1} />
        ))}
        {labelPts.map((p, i) => {
          const id = RADAR_DIM_ORDER[i];
          const label = AUDIT.dimensions.find(d => d.id === id)?.label ?? "";
          const hovered = hoveredDim === id;
          return (
            <g key={id} style={{ cursor: "pointer" }}
              onClick={() => onDimClick(id)}
              onMouseEnter={() => setHoveredDim(id)}
              onMouseLeave={() => setHoveredDim(null)}
              role="button" aria-label={`Go to ${label}`}
            >
              <rect x={p.x - 70} y={p.y - 12} width={140} height={24} fill="transparent" />
              <text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle"
                fontFamily={sans} fontSize={11}
                fontWeight={hovered ? 600 : 400}
                fill={hovered ? C.onSecCont : C.textSub}
              >
                {label}
              </text>
              {hovered && (
                <line x1={p.x - 30} y1={p.y + 8} x2={p.x + 30} y2={p.y + 8}
                  stroke={C.onSecCont} strokeWidth={1} />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function SOMBars({ som, projectedTotal }) {
  const maxShare = Math.max(...som.competitors.map(c => c.share));
  const COMP_COLORS = ["#9ca5a0", "#b8bfb9", "#cdd2cd", "#dde1dc"];

  const range = MAX_SCORES.total - FLOOR_SCORES.total;
  const t = range > 0 ? Math.min(1, Math.max(0, (projectedTotal - FLOOR_SCORES.total) / range)) : 0;
  const ptgShare = Math.round(som.current + t * (som.projected - som.current));

  const allBrands = [
    ...som.competitors.map((c, i) => ({ ...c, color: COMP_COLORS[i] ?? C.border, isClient: false })),
    { label: AUDIT.brand, share: ptgShare, color: C.onSecCont, isClient: true },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "4px 0" }}>
      <div style={{ fontFamily: sans, fontSize: 11, fontWeight: 500, color: C.textSub, textTransform: "uppercase", letterSpacing: "0.06em" }}>
        Current SOM Estimate
      </div>
      <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: 13, color: C.textSub, margin: 0, lineHeight: 1.6 }}>
        Estimated share of relevant AI citations by brand, based on structural readiness signals.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 4 }}>
        {allBrands.map((brand, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontFamily: sans, fontSize: 12, color: brand.isClient ? C.onSecCont : C.textMid, fontWeight: brand.isClient ? 600 : 400 }}>
                {brand.label}
              </span>
              <span style={{ fontFamily: sans, fontSize: 12, color: brand.isClient ? C.onSecCont : C.textSub }}>
                ~{brand.share}%
              </span>
            </div>
            <div style={{ height: brand.isClient ? 8 : 6, background: C.bgHigh, borderRadius: 99 }}>
              <div style={{
                height: "100%",
                width: `${(brand.share / maxShare) * 100}%`,
                background: brand.color,
                borderRadius: 99,
                minWidth: brand.isClient ? 4 : 0,
                transition: brand.isClient ? "width 0.25s ease" : undefined,
              }} />
            </div>
          </div>
        ))}
      </div>
      <span style={{ fontFamily: sans, fontSize: 10, color: C.textSub, lineHeight: 1.5 }}>
        Estimates derived from audit signals. Verify against actual queries using the measurement starter below.
      </span>
    </div>
  );
}

function PriorityNoteCard({ note }) {
  if (!note) return null;
  return (
    <div style={{
      background: C.bgLow,
      border: `1px solid ${C.borderDim}`,
      borderLeft: `3px solid ${C.onSecCont}`,
      borderRadius: 6,
      padding: "14px 20px",
      display: "flex", gap: 12, alignItems: "flex-start",
    }}>
      <span style={{ fontFamily: sans, fontSize: 13, lineHeight: 1, marginTop: 2, flexShrink: 0, color: C.onSecCont }}>↑</span>
      <div>
        <div style={{ fontFamily: sans, fontSize: 11, fontWeight: 600, color: C.onSecCont, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
          Action Plan Ordering
        </div>
        <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: 13, color: C.textMid, margin: 0, lineHeight: 1.65 }}>
          {note}
        </p>
      </div>
    </div>
  );
}

function DimensionCard({ dim, floorScore, projectedScore, activeLevers, onToggle }) {
  const [isOpen, setIsOpen] = useState(false);

  const barFloor     = (floorScore / 20) * 100;
  const barProjected = (projectedScore / 20) * 100;
  const hasQuickWin  = dim.actions.some(a => a.effort === "Quick Win");
  const resource     = RESOURCES[dim.id];
  const rubricDesc   = getRubricDescriptor(dim.id, dim.score);

  return (
    <div
      id={`dim-${dim.id}`}
      style={{
        border: `1px solid ${C.borderDim}`,
        borderRadius: 6,
        background: C.bg,
        overflow: "hidden",
        scrollMarginTop: STICKY_HEADER_HEIGHT + 16,
      }}
    >
      {/* Flag warning — always visible even when card is collapsed */}
      {dim.flagNote && (
        <div style={{
          background: C.warn,
          borderBottom: `1px solid ${C.warnBorder}`,
          padding: "10px 24px",
          display: "flex", gap: 8, alignItems: "flex-start",
        }}>
          <span style={{ fontFamily: sans, fontSize: 12, color: C.warnText, lineHeight: 1.5 }}>
            <strong>⚠ Verify before presenting: </strong>{dim.flagNote}
          </span>
        </div>
      )}

      {/* Clickable header — always visible */}
      <button
        type="button"
        onClick={() => setIsOpen(o => !o)}
        style={{
          display: "block", width: "100%", textAlign: "left",
          padding: "16px 24px", background: "none", border: "none", cursor: "pointer",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <span style={{ fontFamily: sans, fontSize: 11, fontWeight: 600, color: C.textSub, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            {dim.label}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontFamily: sans, fontSize: 14, fontWeight: 500, color: C.textMid }}>
              <span style={{ color: C.textSub }}>{floorScore}</span>
              {" → "}
              <span style={{ color: C.primaryC, fontWeight: 700 }}>{projectedScore}</span>
              <span style={{ color: C.textSub }}> /20</span>
            </span>
            <span style={{
              fontFamily: sans, fontSize: 14, color: C.textSub,
              display: "inline-block",
              transition: "transform 0.2s",
              transform: isOpen ? "rotate(180deg)" : "none",
            }}>↓</span>
          </div>
        </div>
        <div style={{ position: "relative", height: 4, background: C.bgHigh, borderRadius: 99 }}>
          <div style={{
            position: "absolute", left: 0, top: 0, bottom: 0,
            width: `${barFloor}%`, background: C.border, borderRadius: 99,
          }} />
          <div style={{
            position: "absolute", left: 0, top: 0, bottom: 0,
            width: `${barProjected}%`, background: C.onSecCont, borderRadius: 99,
            transition: "width 0.25s ease",
          }} />
        </div>
      </button>

      {/* Collapsible body */}
      {isOpen && (
        <>
          <div style={{ padding: "0 24px 16px" }}>
            {rubricDesc && (
              <p style={{ fontFamily: sans, fontSize: 12, color: C.textSub, margin: "0 0 12px", lineHeight: 1.5, fontStyle: "italic" }}>
                {rubricDesc}
              </p>
            )}
            <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: 14, color: C.textSub, lineHeight: 1.75, margin: 0 }}>
              {dim.paragraph}
            </p>
          </div>

          <div style={{ borderTop: `1px solid ${C.borderDim}` }}>
            {dim.actions.map(action => {
              const active = activeLevers.has(action.id);
              const effortStyle = EFFORT_COLORS[action.effort] ?? { bg: C.bgMid, text: C.textMid };
              return (
                <button
                  key={action.id} type="button"
                  onClick={e => { e.stopPropagation(); onToggle(action.id); }}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    gap: 12, padding: "14px 24px", width: "100%", textAlign: "left",
                    background: active ? C.secCont : "transparent",
                    border: "none", borderBottom: `1px solid ${C.borderDim}`,
                    cursor: "pointer", transition: "background 0.15s ease",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                      width: 16, height: 16, borderRadius: 3, flexShrink: 0,
                      border: `1.5px solid ${active ? C.primaryC : C.border}`,
                      background: active ? C.primaryC : "transparent",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "all 0.15s",
                    }}>
                      {active && (
                        <svg width={10} height={10} viewBox="0 0 10 10">
                          <polyline points="1.5,5 4,7.5 8.5,2.5" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                    <span style={{ fontFamily: sans, fontSize: 14, fontWeight: active ? 500 : 400, color: active ? C.primaryC : C.text }}>
                      {action.label}
                    </span>
                  </div>
                  <span style={{
                    fontFamily: sans, fontSize: 11, fontWeight: 500,
                    background: effortStyle.bg, color: effortStyle.text,
                    borderRadius: 99, padding: "3px 10px", flexShrink: 0,
                  }}>
                    {action.effort}
                  </span>
                  <span style={{ fontFamily: sans, fontSize: 12, color: C.textSub, marginLeft: "auto", flexShrink: 0 }}>
                    +{action.delta} pts
                  </span>
                </button>
              );
            })}
          </div>

          {!hasQuickWin && resource && (
            <div style={{ padding: "14px 24px", background: C.bgLow, borderTop: `1px solid ${C.borderDim}` }}>
              <span style={{ fontFamily: sans, fontSize: 11, color: C.textSub }}>
                No quick wins on this dimension. For deeper guidance:{" "}
              </span>
              <a href={resource.url} target="_blank" rel="noopener noreferrer"
                style={{ fontFamily: sans, fontSize: 11, color: C.onSecCont, textDecoration: "underline" }}>
                {resource.label} →
              </a>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function CrossCuttingCard({ actions, activeLevers, onToggle }) {
  if (!actions || actions.length === 0) return null;
  return (
    <div style={{ border: `1px solid ${C.borderDim}`, borderRadius: 6, background: C.bg, overflow: "hidden" }}>
      <div style={{ padding: "20px 24px 0 24px" }}>
        <span style={{ fontFamily: sans, fontSize: 11, fontWeight: 600, color: C.textSub, textTransform: "uppercase", letterSpacing: "0.06em" }}>
          Cross-Cutting Improvements
        </span>
        <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: 14, color: C.textSub, lineHeight: 1.75, marginTop: 10, marginBottom: 16 }}>
          These actions improve overall agent authority rather than a single dimension.
        </p>
      </div>
      <div style={{ borderTop: `1px solid ${C.borderDim}` }}>
        {actions.map(action => {
          const active = activeLevers.has(action.id);
          const effortStyle = EFFORT_COLORS[action.effort] ?? { bg: C.bgMid, text: C.textMid };
          return (
            <button
              key={action.id} type="button" onClick={() => onToggle(action.id)}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                gap: 12, padding: "14px 24px", width: "100%", textAlign: "left",
                background: active ? C.secCont : "transparent",
                border: "none", borderBottom: `1px solid ${C.borderDim}`,
                cursor: "pointer", transition: "background 0.15s ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 16, height: 16, borderRadius: 3, flexShrink: 0,
                  border: `1.5px solid ${active ? C.primaryC : C.border}`,
                  background: active ? C.primaryC : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.15s",
                }}>
                  {active && (
                    <svg width={10} height={10} viewBox="0 0 10 10">
                      <polyline points="1.5,5 4,7.5 8.5,2.5" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <span style={{ fontFamily: sans, fontSize: 14, fontWeight: active ? 500 : 400, color: active ? C.primaryC : C.text }}>
                  {action.label}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
                <span style={{
                  fontFamily: sans, fontSize: 11, fontWeight: 500,
                  background: effortStyle.bg, color: effortStyle.text,
                  borderRadius: 99, padding: "3px 10px",
                }}>
                  {action.effort}
                </span>
                <span style={{ fontFamily: sans, fontSize: 12, color: C.textSub }}>
                  +{action.delta} pts
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SOMCard({ som, queries, projectedTotal }) {
  const [copied, setCopied] = useState(null);

  const range = MAX_SCORES.total - FLOOR_SCORES.total;
  const t = range > 0 ? Math.min(1, Math.max(0, (projectedTotal - FLOOR_SCORES.total) / range)) : 0;
  const projectedShare = Math.round(som.current + t * (som.projected - som.current));
  const delta = projectedShare - som.current;

  const currentBarPct   = Math.round((som.current / som.projected) * 100);
  const projectedBarPct = Math.round((projectedShare / som.projected) * 100);

  function copyQuery(q) {
    navigator.clipboard?.writeText(q).then(() => {
      setCopied(q);
      setTimeout(() => setCopied(null), 1800);
    });
  }

  return (
    <div style={{ border: `1px solid ${C.borderDim}`, borderRadius: 6, background: C.bg, overflow: "hidden" }}>
      <div style={{ padding: "20px 24px 20px" }}>
        <span style={{ fontFamily: sans, fontSize: 11, fontWeight: 600, color: C.textSub, textTransform: "uppercase", letterSpacing: "0.06em" }}>
          Share of Model — Current vs Projected
        </span>
        <div style={{ display: "flex", gap: 0, marginTop: 20 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: sans, fontSize: 36, fontWeight: 700, color: C.textSub, lineHeight: 1 }}>~{som.current}%</div>
            <div style={{ fontFamily: sans, fontSize: 11, color: C.textSub, marginTop: 4 }}>Current (estimated)</div>
            <div style={{ marginTop: 10, height: 5, background: C.bgHigh, borderRadius: 99, maxWidth: 140 }}>
              <div style={{ width: `${currentBarPct}%`, height: "100%", background: C.border, borderRadius: 99 }} />
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", padding: "0 16px", color: C.textSub, fontFamily: sans, fontSize: 18 }}>→</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: sans, fontSize: 36, fontWeight: 700, color: C.onSecCont, lineHeight: 1, transition: "color 0.2s" }}>~{projectedShare}%</div>
            <div style={{ fontFamily: sans, fontSize: 11, color: C.onSecCont, marginTop: 4 }}>
              {delta > 0 ? `+${delta}pp with selected improvements` : "Projected (no improvements selected)"}
            </div>
            <div style={{ marginTop: 10, height: 5, background: C.bgHigh, borderRadius: 99, maxWidth: 140 }}>
              <div style={{ width: `${projectedBarPct}%`, height: "100%", background: C.onSecCont, borderRadius: 99, transition: "width 0.25s ease" }} />
            </div>
          </div>
        </div>
        <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: 13, color: C.textSub, lineHeight: 1.65, marginTop: 20, marginBottom: 0 }}>
          These are estimates derived from structural audit signals. Run the queries below in ChatGPT and Perplexity to measure your actual SOM — then repeat quarterly as improvements ship.
        </p>
      </div>
      <div style={{ borderTop: `1px solid ${C.borderDim}` }}>
        <div style={{ padding: "12px 24px", background: C.bgLow, borderBottom: `1px solid ${C.borderDim}` }}>
          <span style={{ fontFamily: sans, fontSize: 11, fontWeight: 600, color: C.textSub, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Verify with measurement
          </span>
        </div>
        {queries.map((q, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "12px 24px", borderBottom: `1px solid ${C.borderDim}`, gap: 12,
          }}>
            <span style={{ fontFamily: sans, fontSize: 14, color: C.text }}>{q}</span>
            <button type="button" onClick={() => copyQuery(q)} style={{
              fontFamily: sans, fontSize: 11,
              color: copied === q ? C.onSecCont : C.textSub,
              background: copied === q ? C.secCont : C.bgHigh,
              border: `1px solid ${copied === q ? C.onSecCont + "55" : C.borderDim}`,
              borderRadius: 4, padding: "4px 10px", cursor: "pointer", flexShrink: 0,
              transition: "all 0.15s",
            }}>
              {copied === q ? "Copied" : "Copy"}
            </button>
          </div>
        ))}
      </div>
      <div style={{ padding: "14px 24px", background: C.bgLow }}>
        <span style={{ fontFamily: sans, fontSize: 11, color: C.textSub }}>
          Record which brands appear and their position in each response. Minimise randomness settings for consistency across runs.
        </span>
      </div>
    </div>
  );
}

function GlossaryCard({ termKeys }) {
  const [open, setOpen] = useState(false);
  if (!termKeys || termKeys.length === 0) return null;

  const terms = termKeys
    .filter(k => GLOSSARY[k])
    .map(k => ({ term: k, definition: GLOSSARY[k] }));

  if (terms.length === 0) return null;

  return (
    <div style={{ border: `1px solid ${C.borderDim}`, borderRadius: 6, background: C.bg, overflow: "hidden" }}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          width: "100%", padding: "16px 24px",
          background: "none", border: "none", cursor: "pointer", textAlign: "left",
        }}
      >
        <div>
          <div style={{ fontFamily: sans, fontSize: 11, fontWeight: 600, color: C.textSub, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Key Terms
          </div>
          <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: 13, color: C.textSub, margin: "4px 0 0", lineHeight: 1.5 }}>
            {terms.length} term{terms.length !== 1 ? "s" : ""} referenced in this audit
          </p>
        </div>
        <span style={{
          fontFamily: sans, fontSize: 18, color: C.textSub,
          display: "inline-block",
          transition: "transform 0.2s",
          transform: open ? "rotate(180deg)" : "none",
        }}>
          ↓
        </span>
      </button>

      {open && (
        <div style={{ borderTop: `1px solid ${C.borderDim}` }}>
          {terms.map(({ term, definition }, i) => (
            <div
              key={term}
              style={{
                padding: "16px 24px",
                borderBottom: i < terms.length - 1 ? `1px solid ${C.borderDim}` : "none",
              }}
            >
              <div style={{ fontFamily: sans, fontSize: 13, fontWeight: 600, color: C.primaryC, marginBottom: 6 }}>
                {term}
              </div>
              <p style={{ fontFamily: serif, fontSize: 13, color: C.textMid, lineHeight: 1.7, margin: 0 }}>
                {definition}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [activeLevers, setActiveLevers] = useState(new Set());
  const containerRef = useRef(null);
  const bottomPanelRef = useRef(null);

  function forwardScroll(e) {
    if (!bottomPanelRef.current) return;
    bottomPanelRef.current.scrollBy({ top: e.deltaY, behavior: "auto" });
    e.preventDefault();
  }

  const projected = useMemo(
    () => calcScores(AUDIT.dimensions, AUDIT.crossCutting, activeLevers),
    [activeLevers]
  );

  const projectedBand = getBand(projected.total);

  function toggleLever(id) {
    setActiveLevers(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function reset() { setActiveLevers(new Set()); }

  function scrollToDim(id) {
    document.getElementById(`dim-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div ref={containerRef} style={{ fontFamily: sans, background: C.bg, height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>

      <Header
        brand={AUDIT.brand}
        floorTotal={FLOOR_SCORES.total}
        projectedTotal={projected.total}
        projectedBand={projectedBand}
        onReset={reset}
        hasActiveLevers={activeLevers.size > 0}
      />

      {/* Top panel — static, never scrolls */}
      <div onWheel={forwardScroll} style={{
        flexShrink: 0,
        background: C.bg,
        borderBottom: `1px solid ${C.border}`,
        padding: "24px 24px 20px",
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 14 }}>
            <span style={{ fontFamily: sans, fontSize: 11, fontWeight: 500, color: C.textSub, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Agent Readiness Profile
            </span>
            <span style={{ fontFamily: serif, fontSize: 13, color: C.textMid }}>
              {BAND_DESCRIPTORS[getBand(FLOOR_SCORES.total)]}
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
            <RadarChart
              floorScores={FLOOR_SCORES.dimScores}
              projectedScores={projected.dimScores}
              onDimClick={scrollToDim}
            />
            <SOMBars som={AUDIT.som} projectedTotal={projected.total} />
          </div>
        </div>
      </div>

      {/* Bottom panel — scrollable */}
      <div ref={bottomPanelRef} style={{ flex: 1, overflowY: "auto", background: C.bgLow }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px 16px", display: "flex", flexDirection: "column", gap: 16 }}>

          <div style={{ fontFamily: sans, fontSize: 11, fontWeight: 500, color: C.textSub, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Improvement Levers
          </div>
          <PriorityNoteCard note={AUDIT.priorityNote} />
          {AUDIT.dimensions.map(dim => (
            <DimensionCard
              key={dim.id}
              dim={dim}
              floorScore={FLOOR_SCORES.dimScores[dim.id]}
              projectedScore={projected.dimScores[dim.id]}
              activeLevers={activeLevers}
              onToggle={toggleLever}
            />
          ))}
          <CrossCuttingCard actions={AUDIT.crossCutting} activeLevers={activeLevers} onToggle={toggleLever} />

          {AUDIT.somQueries?.length > 0 && AUDIT.som && (
            <SOMCard som={AUDIT.som} queries={AUDIT.somQueries} projectedTotal={projected.total} />
          )}

          <GlossaryCard termKeys={AUDIT.glossaryTerms} />

          <div style={{ borderTop: `1px solid ${C.borderDim}`, paddingTop: 32, textAlign: "center" }}>
            <p style={{ fontFamily: serif, fontStyle: "italic", fontSize: 14, color: C.textSub, margin: 0 }}>
              Scores reflect Claude's assessment based on observable signals and the AEO/GEO rubric. Verify flagged dimensions before presenting to clients.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
