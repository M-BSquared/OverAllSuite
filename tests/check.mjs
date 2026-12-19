/* OverAllSuite site checks — static validation of the suite site.
   Run: node tests/check.mjs   (from the repository root)

   Checks:
   1. i18n.js loads; en and de dictionaries have identical key sets.
   2. Every data-i18n / data-i18n-html key in index.html exists in both languages.
   3. No orphan dictionary keys (every string is used by HTML or app.js).
   4. English literals in the HTML match the en dictionary (no-JS fallback stays truthful).
   5. Every internal anchor (#...) resolves to an id; every local image exists.
   6. data.js: 18 skills, unique names, valid areas, bilingual blurbs. */

import { readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const siteDir = join(root, "site");

let errors = 0;
let warnings = 0;
function fail(msg) { errors++; console.error("FAIL  " + msg); }
function warn(msg) { warnings++; console.warn("WARN  " + msg); }
function ok(msg) { console.log("ok    " + msg); }

/* ---------- load the browser scripts in a sandbox ---------- */

function loadScript(file, globals) {
  const code = readFileSync(join(siteDir, file), "utf8");
  const ctx = vm.createContext({ window: {}, navigator: { language: "en" }, ...globals });
  vm.runInContext(code, ctx, { filename: file });
  return ctx.window;
}

const winI18n = loadScript("i18n.js", {});
const I18N = winI18n.OA_I18N;
if (!I18N || !I18N.en || !I18N.de) { console.error("FAIL  i18n.js did not define window.OA_I18N"); process.exit(1); }

const winData = loadScript("data.js", {});
const DATA = winData.OA_DATA;
if (!DATA || !Array.isArray(DATA.skills)) { console.error("FAIL  data.js did not define window.OA_DATA.skills"); process.exit(1); }

/* ---------- 1. dictionary key parity ---------- */

const enKeys = Object.keys(I18N.en).sort();
const deKeys = Object.keys(I18N.de).sort();
const missingInDe = enKeys.filter((k) => !deKeys.includes(k));
const missingInEn = deKeys.filter((k) => !enKeys.includes(k));
if (missingInDe.length) fail("keys missing in de: " + missingInDe.join(", "));
if (missingInEn.length) fail("keys missing in en: " + missingInEn.join(", "));
const emptyValues = [...enKeys, ...deKeys].filter((k) => {
  const v = I18N.en[k] ?? I18N.de[k];
  return typeof v !== "string" || !v.trim();
});
if (emptyValues.length) fail("empty values for: " + [...new Set(emptyValues)].join(", "));
if (!missingInDe.length && !missingInEn.length && !emptyValues.length) {
  ok(`i18n dictionaries complete (${enKeys.length} keys in en and de)`);
}

/* ---------- parse index.html ---------- */

const html = readFileSync(join(siteDir, "index.html"), "utf8");
const appJs = readFileSync(join(siteDir, "app.js"), "utf8");

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
}

/* ---------- 2. every HTML key exists in both dictionaries ---------- */

const htmlKeys = new Set();
for (const m of html.matchAll(/data-i18n(?:-html)?="([^"]+)"/g)) htmlKeys.add(m[1]);
let unknown = 0;
for (const k of htmlKeys) {
  if (!(k in I18N.en)) { fail(`index.html uses key "${k}" — missing in en`); unknown++; }
  if (!(k in I18N.de)) { fail(`index.html uses key "${k}" — missing in de`); unknown++; }
}
if (!unknown) ok(`${htmlKeys.size} i18n keys used in index.html, all present in en+de`);

/* ---------- 3. no orphan dictionary keys ---------- */

const appKeys = new Set();
for (const m of appJs.matchAll(/t\(\s*"([^"]+)"/g)) appKeys.add(m[1]);
const orphans = enKeys.filter((k) => !htmlKeys.has(k) && !appKeys.has(k));
if (orphans.length) fail("orphan dictionary keys (unused): " + orphans.join(", "));
else ok("no orphan i18n keys");

/* ---------- 4. English literals match the en dictionary ---------- */

let literalChecks = 0;
for (const m of html.matchAll(/<([a-z0-9]+)[^>]*\bdata-i18n="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g)) {
  const [, , key, inner] = m;
  if (inner.includes("<")) continue; // nested markup — regex comparison not reliable
  const literal = decodeEntities(inner).replace(/\s+/g, " ").trim();
  const dictVal = String(I18N.en[key] ?? "").replace(/\s+/g, " ").trim();
  literalChecks++;
  if (literal !== dictVal) {
    fail(`literal mismatch for "${key}"\n        html: ${JSON.stringify(literal)}\n        en:   ${JSON.stringify(dictVal)}`);
  }
}
ok(`${literalChecks} English literals compared against the en dictionary`);

/* ---------- 5. anchors and local images ---------- */

const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
let anchorProblems = 0;
for (const m of html.matchAll(/href="#([^"]+)"/g)) {
  if (!ids.has(m[1])) { fail(`anchor #${m[1]} has no matching id`); anchorProblems++; }
}
if (!anchorProblems) ok("all internal anchors resolve");

let imgProblems = 0;
for (const m of html.matchAll(/<img[^>]+src="([^"]+)"/g)) {
  const src = m[1];
  if (/^(https?:|data:)/.test(src)) continue;
  if (!existsSync(join(siteDir, src))) { fail(`missing image file: ${src}`); imgProblems++; }
}
if (!imgProblems) ok("all local images exist");

const css = readFileSync(join(siteDir, "style.css"), "utf8");
for (const m of css.matchAll(/url\((?!data:)[^)]+\)/g)) {
  const target = m[0].slice(4, -1).replace(/["']/g, "");
  if (!existsSync(join(siteDir, target))) fail(`style.css references missing file: ${target}`);
}

/* ---------- 6. skill data ---------- */

if (DATA.skills.length !== 18) fail(`expected 18 skills in data.js, found ${DATA.skills.length}`);
const areaIds = new Set(DATA.areas.map((a) => a.id));
const names = new Set();
let dataProblems = 0;
for (const s of DATA.skills) {
  if (!areaIds.has(s.area)) { fail(`skill "${s.name}" has unknown area "${s.area}"`); dataProblems++; }
  if (names.has(s.name)) { fail(`duplicate skill name "${s.name}"`); dataProblems++; }
  names.add(s.name);
  for (const f of ["en", "de"]) {
    if (!s[f] || !String(s[f]).trim()) { fail(`skill "${s.name}" is missing the ${f} blurb`); dataProblems++; }
  }
}
for (const a of DATA.areas) {
  const n = DATA.skills.filter((s) => s.area === a.id).length;
  if (!n) { fail(`area "${a.id}" has no skills`); dataProblems++; }
  else console.log(`      area ${a.id}: ${n} skill${n === 1 ? "" : "s"}`);
}
if (!dataProblems) ok("skill data consistent (18 skills, bilingual blurbs, valid areas)");

/* ---------- result ---------- */

console.log("");
if (errors) { console.error(`${errors} error(s), ${warnings} warning(s)`); process.exit(1); }
console.log(`PASS — site checks green (${warnings} warning(s))`);