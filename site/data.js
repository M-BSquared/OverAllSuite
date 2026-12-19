/* OverAllSuite site data — the skill catalog shown on the home page.
   Blurbs are short editorial summaries; the authoritative descriptions live in
   each SKILL.md frontmatter (M-BSquared/OverAllSkills). Regenerate by hand or
   adapt scripts when skills change. */

window.OA_DATA = {
  areas: [
    { id: "work",        en: "Work",        de: "Arbeit" },
    { id: "engineering", en: "Engineering", de: "Engineering" },
    { id: "design",      en: "Design",      de: "Design" },
    { id: "docs",        en: "Documents",   de: "Dokumente" },
    { id: "finance",     en: "Finance",     de: "Finanzen" }
  ],

  skillsRoot: "https://github.com/M-BSquared/OverAllSkills/tree/main/skills",

  skills: [
    // ---- work ----
    { area: "work", name: "brainstorming",
      en: "Draws out what you actually want before anything gets built — the result is an approved design doc.",
      de: "Fragt vor dem Bauen nach, was du wirklich willst — Ergebnis ist ein abgestimmtes Design-Dokument." },
    { area: "work", name: "clarify-before-building",
      en: "One round of targeted questions when open points would shape the build — then it builds.",
      de: "Eine Runde gezielte Rückfragen, wenn offene Punkte das Ergebnis prägen würden — dann wird gebaut." },
    { area: "work", name: "code-review",
      en: "Findings ranked by severity, verified against the real code, plus a verdict. Review only — fixes on request.",
      de: "Befunde nach Schwere graduiert, gegen den echten Code geprüft, plus Votum. Nur Review — Fixes auf Wunsch." },
    { area: "work", name: "writing-plans",
      en: "Turns a spec into a task-by-task implementation plan with exact interfaces and tests.",
      de: "Macht aus einem Spec einen Aufgabenplan mit genauen Schnittstellen und Tests." },
    { area: "work", name: "executing-plans",
      en: "Executes an existing plan as the implementer — no re-brainstorming unless a concrete gap blocks it.",
      de: "Führt einen fertigen Plan als Implementierer aus — kein erneutes Brainstorming, außer eine Lücke blockiert." },
    { area: "work", name: "verification-before-completion",
      en: "Evidence before assertions: runs the real checks before any “done” claim.",
      de: "Belege vor Behauptungen: fährt die echten Prüfungen, bevor „fertig“ behauptet wird." },
    { area: "work", name: "caveman",
      en: "Terse voice on explicit request — answer first, fluff gone, every technical fact kept.",
      de: "Kompante Stimme auf explizite Anfrage — Antwort zuerst, Füllwörter raus, alle Fakten bleiben." },

    // ---- engineering ----
    { area: "engineering", name: "systematic-debugging",
      en: "Root cause before any fix — diagnosis first, no redesign.",
      de: "Ursache vor dem Fix — erst Diagnose, kein Redesign." },
    { area: "engineering", name: "test-driven-development",
      en: "RED→GREEN: no implementation code without a failing test first.",
      de: "RED→GREEN: kein Implementierungscode ohne vorher scheiternden Test." },
    { area: "engineering", name: "webapp-testing",
      en: "Playwright against what already runs — verify UI behavior, screenshots, browser logs.",
      de: "Playwright gegen das, was schon läuft — UI-Verhalten prüfen, Screenshots, Browser-Logs." },
    { area: "engineering", name: "mcp-builder",
      en: "Research, implement, test and evaluate an MCP server for your API.",
      de: "Recherchieren, implementieren, testen und bewerten einen MCP-Server für deine API." },
    { area: "engineering", name: "prd-to-app",
      en: "Leads the full build from PRD to production-ready app — hands design and browser checks to specialists.",
      de: "Führt den kompletten Build vom PRD zur produktionsreifen App — Design und Browser-Checks gehen an Spezialisten." },

    // ---- design ----
    { area: "design", name: "web-design",
      en: "Briefing → anti-slop veto pass → clean build → review. The full pipeline for new pages, dashboards and redesigns.",
      de: "Briefing → Anti-Slop-Veto → sauberer Build → Review. Die komplette Pipeline für neue Seiten, Dashboards und Redesigns." },
    { area: "design", name: "web-replication",
      en: "Faithful frontend replica of a site you own — authorization gate first, the target's look wins.",
      de: "Getreue Frontend-Replik einer Website, die dir gehört — Genehmigung zuerst, das Original gewinnt optisch." },

    // ---- docs ----
    { area: "docs", name: "doc-writing",
      en: "You author, it assists — structured docs with no AI attribution in the document.",
      de: "Du schreibst, es assistiert — strukturierte Dokumente ohne KI-Zuschreibung im Dokument." },
    { area: "docs", name: "pdf-to-web",
      en: "PDF → a single-page website that stays as close to the original as possible.",
      de: "PDF → eine Singlepage-Website so nah am Original wie möglich." },
    { area: "docs", name: "pdf-to-ppt",
      en: "PDF → polished multi-slide presentation, checked against the source document.",
      de: "PDF → mehrseitige Präsentation, gegen das Quelldokument geprüft." },

    // ---- finance ----
    { area: "finance", name: "stock-analyst",
      en: "Multi-source analysis report — names period, unit and sources; marks missing data.",
      de: "Multi-Source-Analysebericht — nennt Zeitraum, Einheit und Quellen; markiert fehlende Daten." }
  ]
};