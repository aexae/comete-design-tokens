/**
 * Règle de nommage des tokens de composant (README, « Tokens de composant : nommage ») :
 * `composant . [enfant…] . catégorie . [variante…] . propriété . état`, et ordre des clés
 * (README, « Ordre des tokens », `scripts/token-order.ts`).
 * Vérifiée sur les familles déjà conformes. Les autres rejoindront `COMPLIANT` une fois
 * migrées (TODO.md, « Tokens de composant à mettre en conformité »).
 */
import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { orderViolations } from "../scripts/token-order.js";

const COMPLIANT = ["badge", "card", "drawer", "icon-tile", "illustration", "list"];

/**
 * Enfants déclarés de chaque famille conforme. Seuls eux peuvent précéder la catégorie :
 * une variante (apparence, couleur, taille) se place après elle.
 */
const CHILDREN: Record<string, string[]> = {
  badge: ["cutout"],
  card: ["drag-handle", "selection-indicator", "skeleton"],
  drawer: ["body", "footer", "handle", "header", "stack", "subtitle", "title"],
  illustration: ["backdrop", "device", "object", "result", "screen", "stroke"],
  list: [
    "box",
    "divider",
    "head",
    "icon",
    "item",
    "overline",
    "secondary",
    "secondary-action",
    "skeleton",
    "state",
    "text",
    "trailing",
  ],
};

/** Fichiers hors composants soumis à la règle d'ordre. */
const ORDERED_FILES = ["tokens/base/border-width/tokens.json"];

const CATEGORIES = new Set([
  "color",
  "size",
  "spacing",
  "radius",
  "border-width",
  "opacity",
  "elevation",
  "duration",
  "easing",
]);
const STATES = ["default", "hovered", "pressed", "selected", "disabled", "focus", "dragged", "inverted"];
const COLOR_FAMILIES = new Set(["background", "text", "icon", "border", "surface", "blanket", "logo"]);

interface Leaf {
  path: string[];
  value: unknown;
}

function leaves(node: unknown, path: string[] = []): Leaf[] {
  if (typeof node !== "object" || node === null) return [];
  const record = node as Record<string, unknown>;
  if ("$value" in record) return [{ path, value: record["$value"] }];
  return Object.entries(record)
    .filter(([key]) => !key.startsWith("$"))
    .flatMap(([key, child]) => leaves(child, [...path, key]));
}

const isState = (segment: string): boolean =>
  segment.split("-").every((part) => STATES.includes(part));

/** Écarts d'un token à la règle, vides s'il est conforme. */
function violations({ path, value }: Leaf): string[] {
  const name = path.join(".");
  const indexes = path.flatMap((segment, index) => (index > 0 && CATEGORIES.has(segment) ? [index] : []));
  if (indexes.length !== 1) return [`${name} : une et une seule catégorie (${[...CATEGORIES].join(", ")})`];
  const index = indexes[0] ?? 0;
  const children = CHILDREN[path[0] ?? ""] ?? [];
  const before = path.slice(1, index).filter((segment) => !children.includes(segment));
  if (before.length > 0)
    return [`${name} : ${before.join(".")} précède la catégorie sans être un enfant déclaré (variante après la catégorie)`];
  const rest = path.slice(index + 1);
  if (path[index] === "color") {
    // Après la catégorie : [variante…] . famille . [état]
    const last = rest.at(-1);
    const withState = rest.length >= 2 && last !== undefined && isState(last) && !COLOR_FAMILIES.has(last);
    const property = withState ? rest.at(-2) : last;
    const family = typeof value === "string" ? /^\{([\w-]+)\./.exec(value)?.[1] : undefined;
    if (!property || !COLOR_FAMILIES.has(property))
      return [`${name} : la propriété de couleur (avant l'état) est une famille sémantique`];
    // Une échelle propre au composant pointe sur une primitive (README, « Valeur ») : la propriété
    // nomme alors le rôle peint, elle ne peut pas reprendre la famille d'un alias sémantique.
    const aliasesSemantic = family !== undefined && COLOR_FAMILIES.has(family);
    if (aliasesSemantic && property !== family)
      return [`${name} : la propriété (${property}) doit être la famille de l'alias (${family})`];
    const variants = rest.slice(0, withState ? -2 : -1);
    if (variants.some((segment) => COLOR_FAMILIES.has(segment)))
      return [`${name} : une seule propriété de couleur, en fin de chemin (avant l'état)`];
  }
  return [];
}

const familyTrees = (component: string): unknown[] => {
  const dir = join(process.cwd(), "tokens", "component", component);
  return readdirSync(dir)
    .filter((file) => file.endsWith(".json"))
    .map((file) => JSON.parse(readFileSync(join(dir, file), "utf-8")) as unknown);
};

describe("nommage des tokens de composant", () => {
  for (const component of COMPLIANT) {
    it(`should follow the naming rule for ${component}`, () => {
      const tokens = familyTrees(component).flatMap((tree) => leaves(tree));
      expect(tokens.length).toBeGreaterThan(0);
      expect(tokens.every((token) => token.path[0] === component)).toBe(true);
      expect(tokens.flatMap(violations)).toEqual([]);
    });

    it(`should sort the keys of ${component}`, () => {
      expect(familyTrees(component).flatMap((tree) => orderViolations(tree))).toEqual([]);
    });
  }

  for (const file of ORDERED_FILES) {
    it(`should sort the keys of ${file}`, () => {
      expect(orderViolations(JSON.parse(readFileSync(join(process.cwd(), file), "utf-8")))).toEqual([]);
    });
  }
});
