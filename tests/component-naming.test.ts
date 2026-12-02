/**
 * Règle de nommage des tokens de composant (README, « Tokens de composant : nommage ») :
 * `composant . [enfant…] . [variante…] . catégorie . propriété . état`.
 * Vérifiée sur les familles déjà conformes. Les autres attendent le renommage global
 * (`docs/renommage-tokens-composant.md`) et rejoindront `COMPLIANT` une fois migrées.
 */
import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const COMPLIANT = ["card"];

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
  const rest = path.slice(index + 1);
  if (path[index] === "color") {
    const family = typeof value === "string" ? /^\{([\w-]+)\./.exec(value)?.[1] : undefined;
    if (!rest[0] || !COLOR_FAMILIES.has(rest[0])) return [`${name} : la propriété de couleur est une famille sémantique`];
    if (rest[0] !== family) return [`${name} : la propriété (${rest[0]}) doit être la famille de l'alias (${family})`];
    if (rest.length > 2 || (rest[1] !== undefined && !isState(rest[1])))
      return [`${name} : après la propriété, seulement un état (${STATES.join(", ")})`];
    return [];
  }
  if (rest.length > 2) return [`${name} : au plus une propriété et un état après la catégorie`];
  return [];
}

describe("nommage des tokens de composant", () => {
  for (const component of COMPLIANT) {
    it(`should follow the naming rule for ${component}`, () => {
      const dir = join(process.cwd(), "tokens", "component", component);
      const tokens = readdirSync(dir)
        .filter((file) => file.endsWith(".json"))
        .flatMap((file) => leaves(JSON.parse(readFileSync(join(dir, file), "utf-8"))));
      expect(tokens.length).toBeGreaterThan(0);
      expect(tokens.every((token) => token.path[0] === component)).toBe(true);
      expect(tokens.flatMap(violations)).toEqual([]);
    });
  }
});
