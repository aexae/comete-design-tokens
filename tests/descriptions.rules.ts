/**
 * Règle de rédaction des `$description` (README, « Descriptions des tokens »,
 * validée par Axel le 2026-12-02). Partagée par `descriptions.test.ts` et par
 * `scripts/descriptions-baseline.ts`.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const MAX_LENGTH = 240;

type Node = { [key: string]: unknown };

export interface DescribedToken {
  /** Chemin à points, `$root` exclu (`border.on-dark-surface`). */
  path: string;
  /** Fichier source relatif à `tokens/`. */
  file: string;
  description: string | undefined;
  deprecated: boolean;
  /** Texte de `$deprecated` quand c'est une chaîne. */
  deprecatedText: string | undefined;
  /** Description de groupe (famille de tokens), pas un token. */
  group?: boolean;
}

function walk(node: Node, prefix: string[], file: string, out: DescribedToken[]): void {
  for (const [key, value] of Object.entries(node)) {
    if ((key.startsWith("$") && key !== "$root") || value === null || typeof value !== "object") continue;
    const child = value as Node;
    const path = key === "$root" ? prefix : [...prefix, key];
    if (!("$value" in child) && typeof child.$description === "string") {
      out.push({
        path: path.join("."),
        file,
        description: child.$description,
        deprecated: false,
        deprecatedText: undefined,
        group: true,
      });
    }
    if ("$value" in child) {
      out.push({
        path: path.join("."),
        file,
        description: typeof child.$description === "string" ? child.$description : undefined,
        deprecated: Boolean(child.$deprecated),
        deprecatedText: typeof child.$deprecated === "string" ? child.$deprecated : undefined,
      });
      continue;
    }
    walk(child, path, file, out);
  }
}

/** Tous les tokens de `tokens/**` (les deux thèmes compris). */
export function readTokens(root = join(process.cwd(), "tokens")): DescribedToken[] {
  const out: DescribedToken[] = [];
  for (const entry of readdirSync(root, { recursive: true })) {
    const file = String(entry);
    if (!file.endsWith(".json")) continue;
    walk(JSON.parse(readFileSync(join(root, file), "utf-8")) as Node, [], file, out);
  }
  return out;
}

const RULES: Record<string, string> = {
  hex: "pas de valeur hexadécimale",
  px: "pas de valeur (px, rem, %, nombre seul)",
  theme: "pas de valeur par thème (« en clair », « en sombre »)",
  ref: "les tokens cités existent et ne sont pas dépréciés",
  color: "pas de nom de couleur (jaune, rouge, vert, bleu, navy…), le rôle plutôt que l'apparence",
  punctuation: "pas de tiret cadratin ni de point-virgule",
  typography: "apostrophe typographique (’) et pas de chevrons < > : Figma réencode ' < > en entités HTML",
  version: "pas de numéro de version ni d'historique",
  length: `${MAX_LENGTH} caractères au plus`,
  name: "pas une simple reprise du nom",
  "deprecated-prefix": "un token déprécié commence par « DEPRECATED : »",
  "prefix-not-deprecated": "« DEPRECATED : » réservé aux tokens dépréciés",
  replacement: "le remplaçant cité existe et n'est pas déprécié",
  missing: "description obligatoire sur tout token non déprécié",
  "deprecated-reason": "$deprecated commence par « Remplacé par `token` » (le même que la description) ou « Sans remplaçant direct »",
  themes: "même description dans les deux thèmes",
};

export function ruleLabel(id: string): string {
  return RULES[id] ?? id;
}

const normalize = (text: string): string =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** Noms de tokens cités en notation à points (`text.default.boldest.default`, `button.color.link.*`). */
function tokenReferences(text: string, roots: Set<string>): string[] {
  const out: string[] = [];
  for (const match of text.matchAll(/\b([a-z][\w-]*)((?:\.[\w-]+)+)(\.\*)?/gi)) {
    const root = match[1] ?? "";
    if (!roots.has(root)) continue;
    out.push(`${root}${match[2] ?? ""}${match[3] ?? ""}`.replace(/\.$/, ""));
  }
  return out;
}

/** Un nom cité est valide s'il désigne un token, une famille (préfixe) ou `famille.*`, non dépréciés. */
function referenceExists(ref: string, known: Map<string, boolean>): boolean {
  const base = ref.endsWith(".*") ? ref.slice(0, -2) : ref;
  if (known.has(base)) return !known.get(base);
  return [...known].some(([path, deprecated]) => path.startsWith(`${base}.`) && !deprecated);
}

/** Écarts à la règle, sous la forme `"<règle> <chemin>"`, triés et sans doublon. */
export function findViolations(tokens: DescribedToken[]): string[] {
  const out = new Set<string>();
  const known = new Map<string, boolean>();
  for (const token of tokens) {
    if (!token.group) known.set(token.path, (known.get(token.path) ?? false) || token.deprecated);
  }

  const roots = new Set([...known.keys()].map((path) => path.split(".")[0] ?? ""));
  const byTheme = new Map<string, Set<string>>();
  for (const token of tokens) {
    const text = token.description;
    if (/^theme[\\/]/.test(token.file)) {
      const key = token.group ? `${token.path} (groupe)` : token.path;
      const set = byTheme.get(key) ?? new Set<string>();
      set.add(text ?? "");
      byTheme.set(key, set);
    }
    if (text === undefined) {
      out.add(`${token.deprecated ? "deprecated-prefix" : "missing"} ${token.path}`);
      continue;
    }
    const add = (rule: string): void => void out.add(`${rule} ${token.path}`);
    if (/#[0-9a-f]{3,8}\b/i.test(text)) add("hex");
    if (/\d\s?(px|rem)\b|\d\s?%|^[\d\s.,/]+$/i.test(text)) add("px");
    if (/\ben (thème )?(clair|sombre)\b/i.test(text)) add("theme");
    const prose = text.replace(/\b[a-z][\w-]*(?:\.[\w*-]+)+/gi, "");
    if (/\b(jaune|rouge|verte?|bleue?|navy|violet|violette|orange)\b/i.test(prose)) add("color");
    if (/[—;]/.test(text)) add("punctuation");
    if (/['<>]/.test(text)) add("typography");
    if (!token.deprecated) {
      for (const ref of tokenReferences(text, roots)) {
        if (!referenceExists(ref, known)) add("ref");
      }
    }
    if (/\b(tokens? )?\d+\.\d+\.\d+\b/i.test(text)) add("version");
    if (text.length > MAX_LENGTH) add("length");
    if (normalize(text) === normalize(token.path)) add("name");
    const prefixed = text.startsWith("DEPRECATED : ");
    if (token.deprecated && !prefixed) add("deprecated-prefix");
    if (!token.deprecated && /^DEPRECATED/i.test(text)) add("prefix-not-deprecated");
    if (token.deprecated && prefixed) {
      // « utiliser text.default.subtle.default » ou une famille « button.color.link.* ».
      const match = /\butiliser ([\w.-]+[\w-])(\.\*)?/i.exec(text);
      const target = match?.[1];
      if (target?.includes(".")) {
        const valid = match?.[2]
          ? [...known].some(([path, dep]) => path.startsWith(`${target}.`) && !dep)
          : known.has(target) && !known.get(target);
        if (!valid) add("replacement");
      }
      const reason = token.deprecatedText ?? "";
      const replaced = /^Remplacé par `([^`]+)`/.exec(reason)?.[1];
      if (replaced) {
        if (replaced !== target || !known.has(replaced) || known.get(replaced)) add("deprecated-reason");
      } else if (!reason.startsWith("Sans remplaçant direct") || (target?.includes(".") && !match?.[2])) {
        // « Sans remplaçant direct » : la description ne peut citer qu'une famille (`x.*`), pas un token précis.
        add("deprecated-reason");
      }
    }
  }
  for (const [path, set] of byTheme) if (set.size > 1) out.add(`themes ${path}`);
  return [...out].sort();
}
