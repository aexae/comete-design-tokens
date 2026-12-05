/**
 * Contrastes des paires déclarées dans `$extensions["fr.aexae.comete"].pairs` des fonds,
 * calculés par le build (build/tokens.flat.json, champ `contrast`). Partagé par
 * `contrast.test.ts` et `scripts/contrast-baseline.ts`.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

export interface ContrastResult {
  background: string;
  with: string;
  role: string;
  min: number;
  light: number;
  dark: number;
}
export interface FlatToken {
  path: string;
  tier: string;
  deprecated: string | null;
  pairs?: Record<string, string[]>;
}

export function readFlat(): { tokens: FlatToken[]; contrast: ContrastResult[] } {
  return JSON.parse(readFileSync(join(process.cwd(), "build", "tokens.flat.json"), "utf-8")) as {
    tokens: FlatToken[];
    contrast: ContrastResult[];
  };
}

/** Paires sous le seuil, sous la forme `"<fond> | <posé dessus> | clair|sombre"`, triées. */
export function failingPairs(contrast: ContrastResult[]): string[] {
  const out = new Set<string>();
  for (const c of contrast) {
    const themes = [c.light < c.min ? "clair" : "", c.dark < c.min ? "sombre" : ""].filter(Boolean);
    if (themes.length) out.add(`${c.background} | ${c.with} | ${themes.join("+")}`);
  }
  return [...out].sort();
}

/** Fonds sémantiques qui doivent déclarer leurs paires (hors translucides posés sur une surface inversée, hors voiles, hors remplissages qui ne portent aucun contenu : squelette, pouce d'ascenseur, ombre de défilement). */
export function backgroundsWithoutPairs(tokens: FlatToken[]): string[] {
  return tokens
    .filter((t) => t.tier === "theme" && !t.deprecated && !t.pairs)
    .filter((t) => /^background\..+\.default$|^surface\./.test(t.path))
    .filter((t) => !/^background\.(inverted|focused|scroll-shadow|scrollbar|skeleton)\.|^surface\.mask\./.test(t.path))
    .filter((t) => !/\.(hovered|pressed)$/.test(t.path))
    .map((t) => t.path)
    .sort();
}
