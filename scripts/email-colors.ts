/**
 * Génère docs/emails/couleurs-emails.md, la section « Couleurs » des « Règles emails Comète »,
 * depuis docs/emails/couleurs.json et build/tokens.flat.json (valeurs claires, descriptions).
 * Calcule les contrastes de chaque usage sur son fond. Échoue si un token est absent ou
 * déprécié, ou si un usage de texte ou d’icône passe sous son seuil (4,5 texte, 3 icône).
 *
 * Usage : pnpm build && pnpm emails:colors
 */
import { readFileSync, writeFileSync } from "node:fs";

interface FlatToken {
  path: string;
  css: string;
  light: string;
  deprecated: string | null;
}
interface Usage {
  usage: string;
  token: string;
  on?: string;
  role?: "text" | "icon";
}
interface Forbidden {
  token: string;
  on: string;
  why: string;
}

const flat = JSON.parse(readFileSync("build/tokens.flat.json", "utf-8")) as { version: string; tokens: FlatToken[] };
const spec = JSON.parse(readFileSync("docs/emails/couleurs.json", "utf-8")) as { usages: Usage[]; forbidden: Forbidden[] };
const index = new Map(flat.tokens.map((t) => [t.path, t]));

const get = (path: string): FlatToken => {
  const token = index.get(path);
  if (!token) throw new Error(`Token absent : ${path}`);
  if (token.deprecated) throw new Error(`Token déprécié : ${path} (${token.deprecated})`);
  return token;
};
const rgb = (value: string): [number, number, number] => {
  const m = /^#([0-9a-f]{6})$/i.exec(value);
  if (!m) throw new Error(`Couleur opaque attendue dans un email : ${value}`);
  const n = m[1] ?? "000000";
  return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16)) as [number, number, number];
};
const lum = (value: string): number => {
  const [r, g, b] = rgb(value).map((v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string): number => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x) as [number, number];
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 10) / 10;
};
const fr = (n: number): string => String(n).replace(".", ",");

const errors: string[] = [];
const rows: string[] = [];
for (const u of spec.usages) {
  const token = get(u.token);
  rgb(token.light);
  let contrast = "";
  if (u.on && u.role) {
    const r = ratio(token.light, get(u.on).light);
    const min = u.role === "text" ? 4.5 : 3;
    contrast = `${fr(r)}:1 sur \`${u.on}\``;
    if (r < min) errors.push(`${u.usage} : ${fr(r)}:1, sous ${fr(min)}:1`);
  }
  rows.push(`| ${u.usage} | \`${u.token}\` | ${token.light} | ${contrast} |`);
}
const forbidden = spec.forbidden.map((f) => {
  const r = ratio(get(f.token).light, get(f.on).light);
  if (r >= 4.5) errors.push(`Paire interdite qui passe désormais le seuil (${fr(r)}:1) : ${f.token} sur ${f.on}. La retirer ou justifier l’interdiction.`);
  return `  - ${f.why} : \`${f.token}\` sur \`${f.on}\` (${get(f.token).light} sur ${get(f.on).light}) fait ${fr(r)}:1`;
});
if (errors.length) throw new Error(`Contrastes insuffisants :\n${errors.join("\n")}`);

const md = `<!-- Généré par \`pnpm emails:colors\` (comete-design-tokens ${flat.version}) depuis docs/emails/couleurs.json. Ne pas éditer à la main. -->

Thème clair uniquement. Valeurs de \`@aexae/comete-design-tokens\` ${flat.version}. Chaque couleur est écrite en dur dans l’email (un email ne lit pas les variables CSS), avec le nom du token en commentaire.

| Usage dans l’email | Token | Valeur | Contraste |
|---|---|---|---|
${rows.join("\n")}

Paires interdites, sous le seuil :

${forbidden.join("\n")}
`;
writeFileSync("docs/emails/couleurs-emails.md", md);
console.log(`docs/emails/couleurs-emails.md (${spec.usages.length} usages, tokens ${flat.version})`);
