# Artifact Spec

The artifact is produced automatically at the end of every completed audit — as part of the same response as the Signal Map, Score table, and Action Plan. Do not wait for a trigger.

Do not invoke any external design skill, frontend methodology, or plugin to build this. The complete template is in `reference/artifact.jsx` — open it, copy the entire file, and replace only the `const AUDIT = { ... }` block with real client data. Output the complete file as a React artifact. No prose before or after it.

---

## Must Include

All fields below are required unless marked optional:

```
const AUDIT = {
  brand: "Client Name",
  priorityNote: "One sentence: which action-matrix.md priority rule fired and why.",  // optional — omit if no rule fired
  dimensions: [
    {
      id: "structured-data",       // never change id values
      label: "Structured Data Coverage",
      score: N,                    // floor score from the audit, integer 0–20
      flagNote: "...",             // optional — set if evidence was missing or audit tool may have false-negatived; null otherwise
      paragraph: "...",            // Signal Map paragraph for this dimension, verbatim from the audit
      actions: [
        { id: "sd-1", label: "...", effort: "Quick Win | Medium Lift | Strategic", delta: N },
        // one object per action item; delta is the integer score improvement this action achieves
      ],
    },
    { id: "citability",       label: "Citability",            score: N, flagNote: null, paragraph: "...", actions: [...] },
    { id: "crawl-signal",     label: "Crawl Signal Clarity",  score: N, flagNote: null, paragraph: "...", actions: [...] },
    { id: "content-freshness",label: "Content Freshness",     score: N, flagNote: null, paragraph: "...", actions: [...] },
    { id: "entity-authority", label: "Entity Authority",      score: N, flagNote: null, paragraph: "...", actions: [...] },
  ],
  crossCutting: [
    { id: "x-1", label: "...", effort: "Strategic", delta: N },
    // one object per cross-dimension action; omit array entirely if none
  ],
  somQueries: [
    "Query 1",  // 5 representative queries the client should run to establish SOM baseline
    "Query 2",
    "Query 3",
    "Query 4",
    "Query 5",
  ],
  som: {
    current: N,      // estimated current citation share %. Derive from Entity Authority + overall band: Critical 1–3%, Developing 4–8%, Functional 9–15%
    projected: N,    // estimated achievable share with all improvements. Critical-band: 4–5× current. Developing: 2–3× current.
    competitors: [
      { label: "Competitor A", share: N },  // 3–4 competitors; shares + client current should sum to ~100%
      { label: "Competitor B", share: N },
      { label: "Others",       share: N },
    ],
  },
  glossaryTerms: ["Term1", "Term2"],  // optional — terms from the Signal Map or Action Plan that appear in GLOSSARY. Omit or set [] if none.
};
```

**`priorityNote`** — derive from the priority routing rules in `reference/action-matrix.md`. State which rule fired and why the top action is first. Example: *"Priority routing rule 1 fired: Structured Data < 10 with no /llms.txt — agent-native endpoints are Action Item 1 regardless of other scores."*

**`flagNote`** — set on any dimension where evidence was missing or the audit tool may have produced a false negative. Example: *"Structured Data score unverified — audit tool converts HTML to markdown, stripping JSON-LD. Verify with raw page source or Rich Results Test before presenting."* Set `null` when the dimension was scored from confirmed evidence.

**`glossaryTerms`** — valid keys are listed in the GLOSSARY object inside `reference/artifact.jsx`. Select only terms that appear in the Signal Map paragraphs or Action Plan. The artifact embeds all definitions as static data — no definitions are needed here, only the keys. Valid keys: `"AEO"`, `"GEO"`, `"RAG"`, `"SOM"`, `"JSON-LD"`, `"sameAs"`, `"OAI-SearchBot"`, `"Entity Authority"`, `"Source Diversity Threshold"`, `"Citation Halo Effect"`, `"Structured Data"`, `"Citability"`, `"Crawl Signal Clarity"`, `"Content Freshness"`, `"NAP Consistency"`, `"Knowledge Graph"`, `"llms.txt"`, `"llms-full.txt"`, `"Feed Engineering"`, `"Dive Deeper"`.

---

## Must NOT Include

- Do not output prose, markdown, or commentary before the artifact except the single orientation sentence (band + top finding)
- Do not output anything after the artifact code
- Do not modify any code outside the `const AUDIT = { ... }` block
- Do not change dimension `id` values — the radar chart and scroll targets depend on them
- Do not add action items without a `delta` value — undeclared deltas break the score projection
- Do not wrap the output in a markdown code fence — output the React artifact directly

---

## Done Looks Like

The artifact opens in Claude's artifact panel, shows the client's brand name in the header, displays the correct floor score and band, and the radar chart reflects the five dimension scores from the audit.
