// Ordre des tokens dans les sources DTCG (README, « Ordre des tokens »).
//
// Des clés sœurs sont triées par ordre alphabétique, sauf quand elles appartiennent
// toutes à une même suite logique (tailles, densités, états, niveaux, rôles de
// couleur…) : elles suivent alors cette suite. Les clés `$…` (type, valeur,
// description, extensions) restent en tête, dans leur ordre d'origine.
//
// Usage : tsx scripts/token-order.ts tokens/component/card/tokens.json […]
// réécrit chaque fichier trié. `pnpm test` vérifie l'ordre des familles conformes.

import fs from "node:fs";

type Json = Record<string, unknown>;

/** Suites logiques, chacune dans son ordre. Une clé peut appartenir à plusieurs. */
export const SEQUENCES: readonly (readonly string[])[] = [
  // États (vocabulaire des sémantiques), combinés compris.
  [
    "default",
    "hovered",
    "pressed",
    "selected",
    "selected-hovered",
    "selected-pressed",
    "focus",
    "focused",
    "focus-inverted",
    "disabled",
    "dragged",
  ],
  // Densités.
  ["compact", "default", "touch"],
  // Tailles.
  ["xxsmall", "xsmall", "small", "medium", "large", "xlarge", "xxlarge", "xxxlarge"],
  // Breakpoints.
  ["watch", "mobile", "tablet", "laptop", "desktop", "tv"],
  // Niveaux d'intensité.
  ["subtlest", "subtle", "bold", "boldest"],
  // Rôles de couleur, dans l'ordre des sémantiques.
  ["neutral", "inverted", "comete", "brand", "success", "warning", "critical", "information", "accent"],
  // Accents.
  ["purple", "teal", "turquoise", "magenta", "blue-grey"],
];

const alphabetical = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

/** Ordre attendu de clés sœurs (hors `$…`). */
export function expectedOrder(keys: readonly string[]): string[] {
  if (keys.length > 1) {
    const sequence = SEQUENCES.find((candidate) => keys.every((key) => candidate.includes(key)));
    if (sequence) return [...keys].sort((a, b) => sequence.indexOf(a) - sequence.indexOf(b));
  }
  return [...keys].sort(alphabetical);
}

/** Groupes mal ordonnés d'un arbre, sous la forme « chemin : attendu ». */
export function orderViolations(node: unknown, path: string[] = []): string[] {
  if (typeof node !== "object" || node === null || "$value" in (node as Json)) return [];
  const keys = Object.keys(node as Json).filter((key) => !key.startsWith("$"));
  const expected = expectedOrder(keys);
  const own =
    keys.join() === expected.join() ? [] : [`${path.join(".") || "(racine)"} : ${expected.join(", ")}`];
  return [
    ...own,
    ...keys.flatMap((key) => orderViolations((node as Json)[key], [...path, key])),
  ];
}

/** Copie triée d'un arbre de tokens. */
export function sortTree(node: unknown): unknown {
  if (typeof node !== "object" || node === null || "$value" in (node as Json)) return node;
  const record = node as Json;
  const meta = Object.keys(record).filter((key) => key.startsWith("$"));
  const keys = expectedOrder(Object.keys(record).filter((key) => !key.startsWith("$")));
  return Object.fromEntries([
    ...meta.map((key) => [key, record[key]]),
    ...keys.map((key) => [key, sortTree(record[key])]),
  ]);
}

if (process.argv[1] === import.meta.filename) {
  const files = process.argv.slice(2);
  if (files.length === 0) {
    console.error("Usage : tsx scripts/token-order.ts <fichier.json> […]");
    process.exit(1);
  }
  for (const file of files) {
    const tree = JSON.parse(fs.readFileSync(file, "utf-8")) as unknown;
    fs.writeFileSync(file, `${JSON.stringify(sortTree(tree), null, 2)}\n`);
  }
}
