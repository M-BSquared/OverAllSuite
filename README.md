# OverAllSuite

**The OverAll ecosystem in one place — a project website that explains every
skill and plugin, links them all, and invites you to star, fork and spread the
word.** One suite, one style: deep-ink dark theme with the Otto-orange accent,
bilingual (English/Deutsch toggle), hosted on GitHub Pages.

| | What it is | Repo |
|---|---|---|
| **OverAllSkills** | 18 curated agent skills in five areas — portable across OpenCode, Hermes Agent, Claude Code, Qwen Code and DeepSeek Harness | [M-BSquared/OverAllSkills](https://github.com/M-BSquared/OverAllSkills) |
| **OverAllCost** | Total/week/today/session/agent costs in the OpenCode desktop bar and terminal TUI footer — model panel, history chart, currencies, i18n | [M-BSquared/OverAllCost](https://github.com/M-BSquared/OverAllCost) |
| **OverAllTokenSpeed** | Live tokens/s per model and session — composer pill, graph, sparkline footer; measured locally from OpenCode's event stream | [M-BSquared/OverAllTokenSpeed](https://github.com/M-BSquared/OverAllTokenSpeed) |
| **OverAllOtto** | The OpenCode desktop mascot in Clippy style — an O with two eyes, a gag bag, costumes and physics | [M-BSquared/OverAllOtto](https://github.com/M-BSquared/OverAllOtto) |

The site itself lives in [`site/`](site/index.html) — a single static page
(no build step, no dependencies): hero with the animated Otto mascot, project
cards, the full skill catalog rendered from `data.js`, plugin deep-dives with
real screenshots, a three-step install guide, and a links section with an
embeddable badge for your own README.

## Run it locally

```bash
# any static server works; e.g.
npx serve site          # or: python3 -m http.server -d site 8080
```

Then open the printed URL. The language toggle (top right) switches between
English and Deutsch; the choice persists in `localStorage`, first visit follows
the browser language.

## Checks

```bash
node tests/check.mjs
```

Static validation of the suite site: i18n key parity (en ↔ de), every HTML
`data-i18n` key present in both languages, no orphan strings, English literals
matching the dictionary (the no-JS fallback stays truthful), internal anchors
and local images resolving, and the skill catalog data consistent (18 skills,
bilingual blurbs, valid areas).

## Repository layout

```text
OverAllSuite/
├── README.md                  # this file
├── LICENSE                    # MIT — M-BSquared
├── .github/workflows/pages.yml  # GitHub Pages deploy (uploads site/)
├── tests/check.mjs            # static site checks (node tests/check.mjs)
└── site/                      # the project website — no build step
    ├── index.html             # single page, English literals as no-JS fallback
    ├── style.css              # the suite's shared design system
    ├── app.js                 # language toggle, skill grid rendering, copy buttons
    ├── i18n.js                # en/de string dictionaries
    ├── data.js                # skill catalog (areas + bilingual blurbs)
    └── img/                   # screenshots copied from the plugin repos
```

## GitHub Pages

The `pages` workflow deploys `site/` on every push to `main` via the official
Pages actions. The repository's Pages source must be set to **GitHub Actions**
(Settings → Pages → Source); the workflow then publishes automatically.

## Updating content

- **Skill blurbs** live in `site/data.js` — short editorial summaries; the
  authoritative descriptions are each skill's `SKILL.md` frontmatter in
  [OverAllSkills](https://github.com/M-BSquared/OverAllSkills). When skills
  change there, update the catalog here and re-run `node tests/check.mjs`.
- **Strings** live in `site/i18n.js` — keep en and de key sets identical; the
  checker enforces it.
- **Screenshots** in `site/img/` are copies from the plugin repos' `docs/`
  folders (same author, MIT); refresh them when a plugin's UI changes.

## License

[MIT](LICENSE) © 2026 Maximilian Böck (M-BSquared). Screenshots and content of
the individual projects keep their own licenses — see the linked repos.

---

## Deutsche Zusammenfassung

**OverAllSuite** ist die Projekt-Website des OverAll-Ökosystems: eine statische,
einstimmig gestaltete Seite (dunkles Theme, Otto-Orange, DE/EN-Umschalter), die
alle vier Projekte vorstellt — die Skill-Sammlung **OverAllSkills** (18 Skills in
fünf Bereichen), die Plugins **OverAllCost** (Kosten in Desktop-Leiste und TUI),
**OverAllTokenSpeed** (Live-Tokens/s pro Modell und Session) und **OverAllOtto**
(desktop Maskottchen im Clippy-Stil) — und am Ende allenthalben verlinkt: GitHub,
Interaktive Site, Installations-Kurzanleitung und ein einbettbares Badge fürs
eigene README.

Lokal ansehen: `npx serve site` (oder `python3 -m http.server -d site 8080`).
Prüfungen: `node tests/check.mjs` (i18n-Vollständigkeit, Anker, Bilder, Skill-Katalog).
Deployment: GitHub-Pages-Workflow in `.github/workflows/pages.yml`; die Pages-Quelle
auf **GitHub Actions** stellen. Lizenz: MIT © Maximilian Böck (M-BSquared).