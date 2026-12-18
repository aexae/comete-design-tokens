/**
 * Synchronise les descriptions des tokens (build/tokens.flat.json) vers les variables Figma du
 * fichier Comète (YO9cW75K8aLcM5BbojZAqB). L'API REST des variables est réservée au plan
 * Enterprise : les scripts générés s'exécutent dans Figma par le plugin (MCP `use_figma`).
 * Le JSON fait foi, une description saisie dans Figma est écrasée.
 *
 * Usage :
 *   pnpm build && pnpm figma:descriptions check
 *     → build/figma-sync/check.js, à exécuter dans Figma. Enregistrer le JSON qu'il retourne
 *       dans build/figma-sync/check-result.json.
 *   pnpm figma:descriptions report
 *     → lit check-result.json et contrôle la code syntax WEB : variable sans code syntax ou mal
 *       formée, code syntax vers un token inconnu, token actif sans variable. Code de sortie 1
 *       si l'un de ces écarts existe. Les variables liées à un token déprécié sont signalées.
 *   pnpm figma:descriptions apply
 *     → lit check-result.json, affiche le même rapport et écrit build/figma-sync/apply-N.js
 *       (lots de 40 Ko au plus), à exécuter dans Figma. Relancer `check` ensuite : 0 écart attendu.
 *
 * Le résultat de `check` reste court : les noms qui diffèrent, les index des tokens non trouvés et
 * les variables dont la code syntax manque ou est mal formée. Une variable Figma est rattachée au
 * token par sa code syntax WEB (`var(--nom)`), celle que Dev Mode et le MCP Figma donnent au
 * développeur. La collection `DEPRECATED-components` et les collections dont le nom commence par
 * `_` (explorations) sont ignorées.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { HASH_JS, figmaText, hash } from "./figma-hash.js";

interface FlatToken {
  css: string;
  description: string;
  deprecated: string | null;
}
interface CheckResult {
  same: number;
  differ: string[];
  unmatched: number[];
  /** Variables sans code syntax WEB (`collection :: nom`), hors variables `DEPRECATED-`. */
  noSyntax?: string[];
  /** Variables `DEPRECATED-` sans code syntax WEB : sans conséquence, comptées seulement. */
  deprecatedNoSyntax?: number;
  /** Code syntax WEB qui n'a pas la forme `var(--nom)` (`collection :: nom => valeur`). */
  malformed?: string[];
}

const OUT = join("build", "figma-sync");
const BATCH_MAX = 40_000;
const IGNORED_COLLECTION = "DEPRECATED-components";
/**
 * Tokens sans variable Figma, attendus : dans Figma, l'élévation de ces composants passe par un
 * style d'effet, qui n'a pas de code syntax.
 */
const EFFECT_STYLE_ONLY = new Set(["popover-elevation", "quick-actions-menu-item-elevation"]);

const flat = JSON.parse(readFileSync(join("build", "tokens.flat.json"), "utf-8")) as {
  version: string;
  tokens: FlatToken[];
};
const deprecated = new Set(flat.tokens.filter((t) => t.deprecated).map((t) => t.css.replace(/^--/, "")));
const want = new Map(flat.tokens.map((t) => [t.css.replace(/^--/, ""), figmaText(t.description)]));

/** Prélude commun : nom CSS de chaque variable Figma rattachée, hors collections ignorées. */
const PRELUDE = `${HASH_JS}
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const colName = new Map(cols.map((c) => [c.id, c.name]));
const skip = new Set(cols.filter((c) => c.name === ${JSON.stringify(IGNORED_COLLECTION)} || c.name.startsWith("_")).map((c) => c.id));
const vars = (await figma.variables.getLocalVariablesAsync()).filter((v) => !skip.has(v.variableCollectionId));
const cssName = (v) => ((v.codeSyntax && v.codeSyntax.WEB) || "").replace(/^var\\(--/, "").replace(/\\)$/, "");`;

function check(): void {
  const expected = [...want].map(([name, text]) => hash(`${name}\u0000${text}`)).join("");
  const js = `// Généré par pnpm figma:descriptions check (tokens ${flat.version}). Lecture seule.
${PRELUDE}
const E = ${JSON.stringify(expected)};
const expected = E.match(/.{8}/g);
const index = new Map(expected.map((x, i) => [x, i]));
const matched = new Set(), differ = [], noSyntax = [], malformed = [];
let deprecatedNoSyntax = 0;
for (const v of vars) {
  const web = v.codeSyntax && v.codeSyntax.WEB;
  const label = colName.get(v.variableCollectionId) + " :: " + v.name;
  if (!web) {
    if (/^-?DEPRECATED-/.test(v.name)) deprecatedNoSyntax++;
    else noSyntax.push(label);
    continue;
  }
  if (!/^var\\(--[\\w-]+\\)$/.test(web)) {
    malformed.push(label + " => " + web);
    continue;
  }
  const n = cssName(v);
  const i = index.get(h(n + "\\u0000" + v.description));
  if (i === undefined) differ.push(n);
  else matched.add(i);
}
const unmatched = expected.map((_, i) => i).filter((i) => !matched.has(i));
return { same: matched.size, differ, unmatched, noSyntax, deprecatedNoSyntax, malformed };`;
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "check.js"), js);
  console.log(`${join(OUT, "check.js")} (${Math.round(js.length / 1024)} Ko, ${want.size} tokens).`);
  console.log(`Exécuter dans Figma, puis enregistrer le résultat dans ${join(OUT, "check-result.json")}.`);
}

function readResult(): CheckResult {
  const file = join(OUT, "check-result.json");
  if (!existsSync(file)) throw new Error(`${file} absent : lancer « check » et enregistrer son résultat.`);
  const result = JSON.parse(readFileSync(file, "utf-8")) as CheckResult;
  if (!result.noSyntax || !result.malformed) {
    throw new Error(`${file} vient d'un ancien check.js, sans contrôle de la code syntax : relancer « check ».`);
  }
  return result;
}

/** Affiche les écarts de code syntax et de descriptions. Retourne le nombre d'écarts bloquants. */
function report(result: CheckResult): number {
  const names = [...want.keys()];
  const differ = new Set(result.differ);
  const unmatched = new Set(result.unmatched);
  const figmaOnly = result.differ.filter((n) => !want.has(n));
  const missing = result.unmatched.map((i) => names[i] ?? "").filter((n) => !differ.has(n));
  const active = missing.filter((n) => !deprecated.has(n));
  const absent = active.filter((n) => !EFFECT_STYLE_ONLY.has(n));
  const expected = active.length - absent.length;
  const noSyntax = result.noSyntax ?? [];
  const malformed = result.malformed ?? [];
  const linkedDeprecated = names.filter((n, i) => deprecated.has(n) && (!unmatched.has(i) || differ.has(n)));
  const list = (title: string, items: string[]): void => {
    if (items.length) console.log(`${title} (${items.length}) :\n  ${items.join("\n  ")}`);
  };

  console.log(`Descriptions identiques : ${result.same}. À écrire : ${result.differ.length - figmaOnly.length}.`);
  list("❌ Variables sans code syntax WEB", noSyntax);
  list("❌ Code syntax WEB mal formée, attendu var(--nom)", malformed);
  list("❌ Code syntax WEB vers un token inconnu", figmaOnly);
  list("❌ Tokens actifs sans variable Figma", absent);
  list("⚠️ Variables liées à un token déprécié, à supprimer de Figma quand plus rien ne les lie", linkedDeprecated);
  if (expected) console.log(`Tokens sans variable, attendus (style d'effet) : ${expected}.`);
  if (result.deprecatedNoSyntax) console.log(`Variables DEPRECATED- sans code syntax : ${result.deprecatedNoSyntax} (sans conséquence).`);
  const old = missing.length - active.length;
  if (old) console.log(`Tokens dépréciés sans variable Figma : ${old} (attendu, déjà retirés de Figma).`);
  const errors = noSyntax.length + malformed.length + figmaOnly.length + absent.length;
  console.log(errors ? `${errors} écart(s) de code syntax.` : "✅ Code syntax WEB : aucun écart.");
  return errors;
}

function apply(): void {
  const result = readResult();
  const toSet = result.differ.filter((n) => want.has(n));
  report(result);

  const batches: [string, string][][] = [[]];
  let size = 0;
  for (const n of toSet) {
    const entry: [string, string] = [n, want.get(n) ?? ""];
    const len = JSON.stringify(entry).length;
    if (size + len > BATCH_MAX && batches[batches.length - 1]!.length) {
      batches.push([]);
      size = 0;
    }
    batches[batches.length - 1]!.push(entry);
    size += len;
  }
  batches
    .filter((b) => b.length)
    .forEach((batch, i) => {
      const js = `// Généré par pnpm figma:descriptions apply (tokens ${flat.version}), lot ${i}.
${PRELUDE}
const W = new Map(${JSON.stringify(batch)});
let set = 0;
const failed = [];
for (const v of vars) {
  const n = cssName(v);
  if (!W.has(n)) continue;
  v.description = W.get(n);
  if (v.description === W.get(n)) set++;
  else failed.push(n);
}
return { batch: ${i}, expected: ${batch.length}, set, failed };`;
      writeFileSync(join(OUT, `apply-${i}.js`), js);
      console.log(`${join(OUT, `apply-${i}.js`)} : ${batch.length} descriptions.`);
    });
}

const mode = process.argv[2];
if (mode === "check") check();
else if (mode === "report") process.exitCode = report(readResult()) ? 1 : 0;
else if (mode === "apply") apply();
else throw new Error("Usage : pnpm figma:descriptions check | report | apply");
