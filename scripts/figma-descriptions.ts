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
 *   pnpm figma:descriptions apply
 *     → lit check-result.json, affiche les écarts et écrit build/figma-sync/apply-N.js
 *       (lots de 40 Ko au plus), à exécuter dans Figma. Relancer `check` ensuite : 0 écart attendu.
 *
 * Le résultat de `check` reste court : les noms qui diffèrent et les index des tokens non trouvés.
 * Une variable Figma est rattachée au token par sa syntaxe de code WEB (`var(--nom)`). La
 * collection `DEPRECATED-components` est ignorée.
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
}

const OUT = join("build", "figma-sync");
const BATCH_MAX = 40_000;
const IGNORED_COLLECTION = "DEPRECATED-components";

const flat = JSON.parse(readFileSync(join("build", "tokens.flat.json"), "utf-8")) as {
  version: string;
  tokens: FlatToken[];
};
const deprecated = new Set(flat.tokens.filter((t) => t.deprecated).map((t) => t.css.replace(/^--/, "")));
const want = new Map(flat.tokens.map((t) => [t.css.replace(/^--/, ""), figmaText(t.description)]));

/** Prélude commun : nom CSS de chaque variable Figma rattachée, hors collection ignorée. */
const PRELUDE = `${HASH_JS}
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const skip = new Set(cols.filter((c) => c.name === ${JSON.stringify(IGNORED_COLLECTION)}).map((c) => c.id));
const vars = (await figma.variables.getLocalVariablesAsync()).filter((v) => !skip.has(v.variableCollectionId));
const cssName = (v) => ((v.codeSyntax && v.codeSyntax.WEB) || "").replace(/^var\\(--/, "").replace(/\\)$/, "");`;

function check(): void {
  const expected = [...want].map(([name, text]) => hash(`${name}\u0000${text}`)).join("");
  const js = `// Généré par pnpm figma:descriptions check (tokens ${flat.version}). Lecture seule.
${PRELUDE}
const E = ${JSON.stringify(expected)};
const expected = E.match(/.{8}/g);
const index = new Map(expected.map((x, i) => [x, i]));
const matched = new Set(), differ = [];
for (const v of vars) {
  const n = cssName(v);
  if (!n) continue;
  const i = index.get(h(n + "\\u0000" + v.description));
  if (i === undefined) differ.push(n);
  else matched.add(i);
}
const unmatched = expected.map((_, i) => i).filter((i) => !matched.has(i));
return { same: matched.size, differ, unmatched };`;
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "check.js"), js);
  console.log(`${join(OUT, "check.js")} (${Math.round(js.length / 1024)} Ko, ${want.size} tokens).`);
  console.log(`Exécuter dans Figma, puis enregistrer le résultat dans ${join(OUT, "check-result.json")}.`);
}

function apply(): void {
  const file = join(OUT, "check-result.json");
  if (!existsSync(file)) throw new Error(`${file} absent : lancer « check » et enregistrer son résultat.`);
  const result = JSON.parse(readFileSync(file, "utf-8")) as CheckResult;
  const names = [...want.keys()];
  const differ = new Set(result.differ);
  const toSet = result.differ.filter((n) => want.has(n));
  const figmaOnly = result.differ.filter((n) => !want.has(n));
  const missing = result.unmatched.map((i) => names[i] ?? "").filter((n) => !differ.has(n));

  console.log(`Identiques : ${result.same}. À écrire : ${toSet.length}.`);
  if (figmaOnly.length) console.log(`Dans Figma sans token (${figmaOnly.length}) : ${figmaOnly.join(", ")}`);
  const active = missing.filter((n) => !deprecated.has(n));
  if (active.length) console.log(`Tokens sans variable Figma (${active.length}) : ${active.join(", ")}`);
  const old = missing.length - active.length;
  if (old) console.log(`Tokens dépréciés sans variable Figma : ${old} (attendu, déjà retirés de Figma).`);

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
else if (mode === "apply") apply();
else throw new Error("Usage : pnpm figma:descriptions check | apply");
