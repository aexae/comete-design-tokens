import StyleDictionary from "style-dictionary";
import { transformGroups, formats } from "style-dictionary/enums";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { extractVars } from "./src/css-utils.js";

const CSS_DIR = "./build/css";

// Un token qui est aussi un groupe (ex. `icon.comete` et `icon.comete.boldest`) s'écrit
// `"$root"` dans le JSON (convention DTCG). Son nom de sortie est celui du groupe.
StyleDictionary.registerTransform({
  name: "name/root",
  type: "name",
  filter: (token) => token.path.at(-1) === "$root",
  transform: (token) => token.name.replace(/-?[Rr]oot$/, ""),
});
const CSS_TRANSFORMS = [...(StyleDictionary.hooks.transformGroups[transformGroups.css] ?? []), "name/root"];
const semanticPrefixes = [
  "background",
  "surface",
  "text",
  "border",
  "icon",
  "blanket",
  "logo",
];
const isSemanticToken = (token: { path: string[] }) => {
  const prefix = token.path[0];
  return prefix !== undefined && semanticPrefixes.includes(prefix);
};

// ─── 1. Primitives CSS ──────────────────────────────────────────
const baseSD = new StyleDictionary({
  log: { verbosity: "verbose", warnings: "warn" },
  source: ["tokens/base/**/*.json"],
  platforms: {
    css: {
      transforms: CSS_TRANSFORMS,
      buildPath: `${CSS_DIR}/`,
      files: [
        {
          destination: "_primitives.css",
          format: formats.cssVariables,
          options: { outputReferences: true },
        },
      ],
    },
  },
});

await baseSD.cleanAllPlatforms();
await baseSD.buildAllPlatforms();

// ─── 2. Semantic tokens light + dark ────────────────────────────
for (const theme of ["light", "dark"]) {
  const themeSD = new StyleDictionary({
    log: { verbosity: "verbose", warnings: "warn" },
    source: ["tokens/base/**/*.json", `tokens/theme/${theme}.json`],
    platforms: {
      css: {
        transforms: CSS_TRANSFORMS,
        buildPath: `${CSS_DIR}/`,
        files: [
          {
            destination: `_semantic.${theme}.css`,
            format: formats.cssVariables,
            options: {
              outputReferences: false,
              selector: `[data-theme="${theme}"]`,
            },
            filter: isSemanticToken,
          },
        ],
      },
    },
  });

  await themeSD.cleanAllPlatforms();
  await themeSD.buildAllPlatforms();
}

// ─── 2b. Tokens de composants ───────────────────────────────────
// Les tokens de composants aliasent la couche sémantique (et base/control
// pour les dimensions). On émet des références `var(--…)` (outputReferences)
// pour qu'ils héritent automatiquement du thème via les variables sémantiques.
const COMPONENTS = new Set([
  "button",
  "button-group",
  "calendar",
  "checkbox",
  "code",
  "kbd",
  "divider",
  "drop-indicator",
  "list",
  "spinner",
  "avatar",
  "avatar-group",
  "autosave-indicator",
  "banner",
  "page",
  "page-bar",
  "page-toolbar",
  "side-nav",
  "bottom-nav",
  "quick-actions-menu",
  "blanket",
  "card",
  "icon-tile",
  "illustration",
  "badge",
  "drawer",
  "popover",
  "spotlight",
]);
const isComponentToken = (token: { path: string[] }) => COMPONENTS.has(token.path[0] ?? "");
const componentSD = new StyleDictionary({
  log: { verbosity: "verbose", warnings: "warn" },
  source: [
    "tokens/base/**/*.json",
    "tokens/theme/light.json",
    "tokens/component/**/*.json",
  ],
  platforms: {
    css: {
      transforms: CSS_TRANSFORMS,
      buildPath: `${CSS_DIR}/`,
      files: [
        {
          destination: "_component.css",
          format: formats.cssVariables,
          options: { outputReferences: true },
          filter: isComponentToken,
        },
      ],
    },
  },
});

await componentSD.cleanAllPlatforms();
await componentSD.buildAllPlatforms();

// ─── 2c. Sortie Omnis (Comète SQL) ──────────────────────────────
// Un fichier plat et résolu par thème, consommé par Comète (Omnis Studio 6.1.3) :
// noms camelCase (convention Omnis), couleurs en entier Omnis (r + g*256 + b*65536)
// avec l'alpha aplati sur surface.default du thème (Omnis 6 n'a pas de transparence),
// dimensions en nombre de px. Exclus : ombres, animation, z-index.
// Le contrat de nommage vis-à-vis de Comète est vérifié par tests/consumers.test.ts.
const OMNIS_DIR = "./build/omnis";
const OMNIS_EXCLUDED_TYPES = new Set(["shadow", "duration", "other"]);
const OMNIS_EXCLUDED_ROOTS = new Set(["z-index"]);
const pkg = JSON.parse(fs.readFileSync("./package.json", "utf-8")) as { version: string };

type TokenNode = { $value?: unknown; [key: string]: unknown };
const flattenTokens = (node: TokenNode, prefix: string[] = [], out: Record<string, TokenNode> = {}) => {
  for (const [key, value] of Object.entries(node)) {
    if ((key.startsWith("$") && key !== "$root") || value === null || typeof value !== "object") continue;
    const child = value as TokenNode;
    if ("$value" in child) out[[...prefix, key].join(".")] = child;
    else flattenTokens(child, [...prefix, key], out);
  }
  return out;
};
/** Valeur hex de `surface.default` du thème, références résolues dans les sources. */
const surfaceDefault = (theme: string): string => {
  const all: Record<string, TokenNode> = {};
  for (const file of fs.globSync("tokens/base/**/*.json")) {
    flattenTokens(JSON.parse(fs.readFileSync(file, "utf-8")) as TokenNode, [], all);
  }
  flattenTokens(JSON.parse(fs.readFileSync(`tokens/theme/${theme}.json`, "utf-8")) as TokenNode, [], all);
  let value = all["surface.default"]?.$value;
  for (let i = 0; typeof value === "string" && value.startsWith("{") && i < 10; i++) {
    value = all[value.slice(1, -1)]?.$value;
  }
  if (typeof value !== "string" || !/^#[0-9a-f]{6}$/i.test(value)) {
    throw new Error(`surface.default du thème ${theme} introuvable ou non opaque : ${String(value)}`);
  }
  return value.toLowerCase();
};

const hexByte = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16);
/** "#rrggbb" ou "#rrggbbaa" (aplati sur backdrop) → entier Omnis rgb(). */
const omnisColor = (raw: string, backdrop: string): number => {
  let hex = raw.trim().toLowerCase().replace("#", "");
  if (hex.length === 3 || hex.length === 4) hex = [...hex].map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}([0-9a-f]{2})?$/.test(hex)) throw new Error(`Couleur non hexadécimale : ${raw}`);
  const alpha = hex.length === 8 ? hexByte(hex, 6) : 255;
  const back = backdrop.replace("#", "");
  const mix = (i: number) => Math.round((hexByte(hex, i) * alpha + hexByte(back, i) * (255 - alpha)) / 255);
  return mix(0) + mix(2) * 256 + mix(4) * 65536;
};

StyleDictionary.registerTransform({
  name: "color/omnis",
  type: "value",
  transitive: true,
  filter: (token) => token.$type === "color",
  transform: (token, platform) =>
    typeof token.$value === "number" ? token.$value : omnisColor(String(token.$value), String(platform.backdrop)),
});
StyleDictionary.registerTransform({
  name: "dimension/omnis-px",
  type: "value",
  transitive: true,
  filter: (token) => token.$type === "dimension",
  transform: (token) => {
    if (typeof token.$value === "number") return token.$value;
    const match = /^(-?\d+(?:\.\d+)?)px$/.exec(String(token.$value).trim());
    if (!match) throw new Error(`Dimension attendue en px : ${token.name} = ${String(token.$value)}`);
    return Number(match[1]);
  },
});
/** Niveau d'un token d'après son fichier source : base, theme ou component. */
const omnisTier = (filePath: string): string => {
  const match = /^tokens[\\/](base|theme|component)[\\/]/.exec(filePath);
  const tier = match?.[1];
  if (!tier) throw new Error(`Niveau Omnis inconnu pour ${filePath}`);
  return tier;
};
StyleDictionary.registerFormat({
  name: "json/omnis",
  format: ({ dictionary, options }) => {
    const tokens: Record<string, unknown> = {};
    const deprecated: string[] = [];
    const catalog: { name: string; type: string; tier: string }[] = [];
    for (const token of dictionary.allTokens) {
      if (token.name in tokens) throw new Error(`Nom Omnis en doublon : ${token.name}`);
      tokens[token.name] = token.$value;
      if (token.$deprecated) deprecated.push(token.name);
      catalog.push({ name: token.name, type: String(token.$type), tier: omnisTier(String(token.filePath)) });
    }
    return `${JSON.stringify(
      {
        schema: "https://github.com/aexae/comete-design-tokens/tree/main/build/omnis#v1",
        version: options.version,
        theme: options.theme,
        backdrop: options.backdrop,
        tokens,
        deprecated,
        catalog,
      },
      null,
      1,
    )}\n`;
  },
});

for (const theme of ["light", "dark"]) {
  const backdrop = surfaceDefault(theme);
  const omnisSD = new StyleDictionary({
    log: { verbosity: "verbose", warnings: "warn" },
    source: ["tokens/base/**/*.json", `tokens/theme/${theme}.json`, "tokens/component/**/*.json"],
    platforms: {
      omnis: {
        transforms: ["attribute/cti", "name/camel", "name/root", "color/omnis", "dimension/omnis-px"],
        backdrop,
        buildPath: `${OMNIS_DIR}/`,
        files: [
          {
            destination: `comete-tokens.${theme}.omnis.json`,
            format: "json/omnis",
            filter: (token) =>
              !OMNIS_EXCLUDED_TYPES.has(String(token.$type)) && !OMNIS_EXCLUDED_ROOTS.has(token.path[0] ?? ""),
            options: { theme, backdrop, version: pkg.version },
          },
        ],
      },
    },
  });
  await omnisSD.buildAllPlatforms();
}

// ─── 2d. Export plat (tokens.flat.json) et TOKENS.md ─────────────
// Pour les consommateurs qui ne lisent pas le CSS (autres langages, assistants IA,
// documentation) : un enregistrement par token avec valeurs claire et sombre résolues,
// alias direct, description et dépréciation. Les commentaires du CSS disparaissent à
// la minification, ce fichier est le canal durable des descriptions.
interface FlatToken {
  path: string;
  css: string;
  tier: string;
  type: string;
  light: string;
  dark: string;
  alias: string | null;
  description: string;
  deprecated: string | null;
  pairs?: Record<string, string[]>;
  since?: string;
}
const flatByTheme: Record<string, Map<string, FlatToken>> = {};
const tokenValue = (value: unknown): string => (typeof value === "string" ? value : JSON.stringify(value));
StyleDictionary.registerFormat({
  name: "json/flat-collect",
  format: ({ dictionary, options }) => {
    const out = new Map<string, FlatToken>();
    for (const token of dictionary.allTokens) {
      const original = token.original.$value;
      const ref = typeof original === "string" ? /^\{([^}]+)\}$/.exec(original)?.[1] : undefined;
      const dotted = token.path.filter((segment) => segment !== "$root").join(".");
      const extensions = (token.original.$extensions ?? token.$extensions) as
        | Record<string, { pairs?: Record<string, string[]> } | undefined>
        | undefined;
      const pairs = extensions?.["fr.aexae.comete"]?.pairs;
      out.set(dotted, {
        path: dotted,
        css: `--${token.name}`,
        tier: omnisTier(String(token.filePath)),
        type: String(token.$type),
        light: tokenValue(token.$value),
        dark: tokenValue(token.$value),
        alias: ref ? ref.replace(/\.\$root$/, "") : null,
        description: typeof token.$description === "string" ? token.$description : "",
        deprecated: token.$deprecated ? (typeof token.$deprecated === "string" ? token.$deprecated : "Déprécié.") : null,
        ...(pairs ? { pairs } : {}),
      });
    }
    flatByTheme[String(options.theme)] = out;
    return "";
  },
});
for (const theme of ["light", "dark"]) {
  const flatSD = new StyleDictionary({
    log: { verbosity: "silent", warnings: "disabled" },
    source: ["tokens/base/**/*.json", `tokens/theme/${theme}.json`, "tokens/component/**/*.json"],
    platforms: {
      flat: {
        transforms: CSS_TRANSFORMS,
        buildPath: `${CSS_DIR}/`,
        files: [{ destination: `_flat.${theme}.tmp`, format: "json/flat-collect", options: { theme } }],
      },
    },
  });
  await flatSD.buildAllPlatforms();
  fs.rmSync(path.join(CSS_DIR, `_flat.${theme}.tmp`), { force: true });
}
const flatLight = flatByTheme.light ?? new Map<string, FlatToken>();
const flatDark = flatByTheme.dark ?? new Map<string, FlatToken>();
const flatTokens: FlatToken[] = [...flatLight.values()].map((token) => ({
  ...token,
  dark: flatDark.get(token.path)?.light ?? token.light,
}));
// ─── Version d'introduction de chaque token (since) ───
// Première version publiée (tag git) dont build/css contient la variable CSS. Un token absent de
// tous les tags est introduit par la version en cours. Le résultat est committé dans
// data/since.json, relu tel quel quand les tags ne sont pas disponibles (clone superficiel).
// Les tags antérieurs au premier CSS committé ne sont pas lus : leurs tokens portent cette version.
const SINCE_FILE = "data/since.json";
const semver = (tag: string): number[] | null => {
  const m = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(tag);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
};
const git = (...args: string[]): string => execFileSync("git", args, { encoding: "utf-8", maxBuffer: 64 * 1024 * 1024 });
let knownSince: Record<string, string> = {};
let tags: string[] = [];
try {
  tags = git("tag", "--list").split("\n").filter((tag) => semver(tag) !== null);
} catch {
  tags = [];
}
if (tags.length > 0) {
  const ordered = tags
    .map((tag) => ({ tag, v: semver(tag) as number[] }))
    .sort((a, b) => a.v[0]! - b.v[0]! || a.v[1]! - b.v[1]! || a.v[2]! - b.v[2]!);
  for (const { tag, v } of ordered) {
    const files = git("ls-tree", "-r", "--name-only", tag, "--", "build/css")
      .split("\n")
      .filter((file) => file.endsWith(".css"));
    for (const file of files) {
      for (const match of git("show", `${tag}:${file}`).matchAll(/(--[\w-]+)\s*:/g)) {
        knownSince[match[1]!] ??= v.join(".");
      }
    }
  }
} else if (fs.existsSync(SINCE_FILE)) {
  knownSince = JSON.parse(fs.readFileSync(SINCE_FILE, "utf-8")) as Record<string, string>;
}
const sinceEntries: [string, string][] = [];
for (const token of flatTokens) {
  token.since = knownSince[token.css] ?? pkg.version;
  sinceEntries.push([token.css, token.since]);
}
fs.mkdirSync(path.dirname(SINCE_FILE), { recursive: true });
fs.writeFileSync(
  SINCE_FILE,
  `${JSON.stringify(Object.fromEntries(sinceEntries.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))), null, 1)}\n`,
);
const compareVersions = (a: string, b: string): number => {
  const [x, y] = [semver(a) ?? [0, 0, 0], semver(b) ?? [0, 0, 0]];
  return x[0]! - y[0]! || x[1]! - y[1]! || x[2]! - y[2]!;
};

// Descriptions de groupes (familles) : Style Dictionary ne les émet pas, on les lit dans les sources.
interface FlatGroup {
  path: string;
  tier: string;
  description: string;
  since?: string;
}
const flatGroups: FlatGroup[] = [];
const collectGroups = (node: Record<string, unknown>, prefix: string[], tier: string): void => {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith("$") || value === null || typeof value !== "object" || "$value" in value) continue;
    const child = value as Record<string, unknown>;
    const groupPath = [...prefix, key];
    if (typeof child.$description === "string") {
      flatGroups.push({ path: groupPath.join("."), tier, description: child.$description });
    }
    collectGroups(child, groupPath, tier);
  }
};
for (const [tier, pattern] of [
  ["theme", /^light\.json$/],
  ["base", /\.json$/],
  ["component", /\.json$/],
] as const) {
  const dir = path.join("tokens", tier === "theme" ? "theme" : tier);
  for (const entry of fs.readdirSync(dir, { recursive: true })) {
    const file = String(entry);
    if (!pattern.test(path.basename(file))) continue;
    collectGroups(JSON.parse(fs.readFileSync(path.join(dir, file), "utf-8")) as Record<string, unknown>, [], tier);
  }
}
const groupDescription = new Map(flatGroups.map((group) => [group.path, group.description]));
// Un groupe est introduit avec son plus ancien token.
for (const group of flatGroups) {
  const versions = flatTokens
    .filter((token) => token.path.startsWith(`${group.path}.`) && token.tier === group.tier)
    .map((token) => token.since ?? pkg.version)
    .sort(compareVersions);
  if (versions[0]) group.since = versions[0];
}

// ─── Contrastes des paires déclarées ($extensions["fr.aexae.comete"].pairs) ───
// Chaque fond déclare les textes, icônes et bordures posés dessus. Le ratio WCAG est
// calculé en clair et en sombre pour le fond par défaut et ses états hovered et pressed.
// Seuils : 4,5:1 pour un texte, 3:1 pour une icône ou une bordure (WCAG 1.4.3 et 1.4.11).
interface ContrastResult {
  background: string;
  with: string;
  role: string;
  min: number;
  light: number;
  dark: number;
}
type Rgba = [number, number, number, number];
const parseColor = (value: string): Rgba | null => {
  const hex = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(value);
  if (hex) {
    const n = hex[1] ?? "000000";
    return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16)).concat(hex[2] ? parseInt(hex[2], 16) / 255 : 1) as Rgba;
  }
  const rgba = /^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec(value);
  if (rgba) return [Number(rgba[1]), Number(rgba[2]), Number(rgba[3]), rgba[4] === undefined ? 1 : Number(rgba[4])];
  return null;
};
const over = (top: Rgba, under: Rgba): Rgba => {
  const a = top[3];
  return [0, 1, 2].map((i) => (top[i] ?? 0) * a + (under[i] ?? 0) * (1 - a)).concat(1) as Rgba;
};
const luminance = (c: Rgba): number => {
  const lin = c.slice(0, 3).map((v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * (lin[0] ?? 0) + 0.7152 * (lin[1] ?? 0) + 0.0722 * (lin[2] ?? 0);
};
const ratio = (fg: string, bg: string, backdrop: string): number => {
  const base = parseColor(backdrop) ?? [255, 255, 255, 1];
  const back = parseColor(bg);
  const front = parseColor(fg);
  if (!back || !front) return Number.NaN;
  const b = over(back, base);
  const f = over(front, b);
  const [hi, lo] = [luminance(f), luminance(b)].sort((x, y) => y - x) as [number, number];
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
};
const flatIndex = new Map(flatTokens.map((token) => [token.path, token]));
const backdropLight = flatIndex.get("surface.default")?.light ?? "#ffffff";
const backdropDark = flatIndex.get("surface.default")?.dark ?? "#000000";
const contrast: ContrastResult[] = [];
for (const token of flatTokens) {
  if (!token.pairs) continue;
  const backgrounds = [token.path];
  if (token.path.endsWith(".default")) {
    for (const state of ["hovered", "pressed"]) {
      const sibling = `${token.path.slice(0, -".default".length)}.${state}`;
      if (flatIndex.get(sibling) && !flatIndex.get(sibling)?.deprecated) backgrounds.push(sibling);
    }
  }
  for (const [role, targets] of Object.entries(token.pairs)) {
    for (const target of targets) {
      const fg = flatIndex.get(target);
      if (!fg) throw new Error(`Paire de contraste vers un token inconnu : ${token.path} → ${target}`);
      for (const background of backgrounds) {
        const bg = flatIndex.get(background);
        if (!bg) continue;
        contrast.push({
          background,
          with: target,
          role,
          min: role === "text" ? 4.5 : 3,
          light: ratio(fg.light, bg.light, backdropLight),
          dark: ratio(fg.dark, bg.dark, backdropDark),
        });
      }
    }
  }
}

fs.writeFileSync(
  "./build/tokens.flat.json",
  `${JSON.stringify(
    {
      schema: "https://github.com/aexae/comete-design-tokens/tree/main/build#tokens-flat-v1",
      version: pkg.version,
      count: flatTokens.length,
      groups: flatGroups,
      tokens: flatTokens,
      contrast,
    },
    null,
    1,
  )}\n`,
);

const TIER_TITLES: Record<string, string> = { base: "Primitives", theme: "Sémantiques", component: "Composants" };
const cell = (text: string): string => text.replaceAll("|", "\\|").replaceAll("\n", " ");
const md: string[] = [
  `# Tokens Comète ${pkg.version}`,
  "",
  "> Fichier généré par `pnpm build` à partir de `tokens/**`. Ne pas éditer.",
  "> Une ligne par token : chemin, variable CSS, valeur claire et sombre, description. Les tokens dépréciés sont listés à part, avec leur remplaçant.",
  "> Pour un usage programmatique, lire `build/tokens.flat.json` (même contenu, plus l'alias direct).",
  "",
];
for (const tier of ["theme", "component", "base"]) {
  const inTier = flatTokens.filter((token) => token.tier === tier && !token.deprecated);
  md.push(`## ${TIER_TITLES[tier] ?? tier} (${inTier.length})`, "");
  const families = [...new Set(inTier.map((token) => token.path.split(".")[0] ?? ""))];
  for (const family of families) {
    md.push(`### ${family}`, "");
    const familyDescription = groupDescription.get(family);
    if (familyDescription) md.push(familyDescription, "");
    const subGroups = flatGroups.filter((group) => group.path.startsWith(`${family}.`) && group.tier === tier);
    if (subGroups.length) {
      for (const group of subGroups) md.push(`- \`${group.path}\` : ${cell(group.description)}`);
      md.push("");
    }
    md.push("| Token | CSS | Clair | Sombre | Description |", "|---|---|---|---|---|");
    for (const token of inTier.filter((t) => t.path.split(".")[0] === family)) {
      const dark = token.dark === token.light ? "=" : `\`${cell(token.dark)}\``;
      md.push(
        `| \`${token.path}\` | \`${token.css}\` | \`${cell(token.light)}\` | ${dark} | ${cell(token.description)} |`,
      );
    }
    md.push("");
  }
}
const fmtRatio = (value: number, min: number): string =>
  Number.isNaN(value) ? "?" : `${value.toFixed(2).replace(".", ",")}${value < min ? " ✗" : ""}`;
const failing = contrast.filter((c) => c.light < c.min || c.dark < c.min);
md.push(
  `## Contrastes (${contrast.length} paires, ${failing.length} sous le seuil)`,
  "",
  "Paires déclarées dans `$extensions[\"fr.aexae.comete\"].pairs` des fonds, calculées pour l’état par défaut et les états hovered et pressed. Seuil : 4,5 pour un texte, 3 pour une icône ou une bordure. ✗ : sous le seuil.",
  "",
  "| Fond | Posé dessus | Seuil | Clair | Sombre |",
  "|---|---|---|---|---|",
);
for (const c of contrast) {
  md.push(
    `| \`${c.background}\` | \`${c.with}\` | ${String(c.min).replace(".", ",")} | ${fmtRatio(c.light, c.min)} | ${fmtRatio(c.dark, c.min)} |`,
  );
}
md.push("");
const deprecatedTokens = flatTokens.filter((token) => token.deprecated);
md.push(`## Dépréciés (${deprecatedTokens.length})`, "", "| Token | CSS | Raison et remplaçant |", "|---|---|---|");
for (const token of deprecatedTokens) md.push(`| \`${token.path}\` | \`${token.css}\` | ${cell(token.deprecated ?? "")} |`);
md.push("");
fs.writeFileSync("./build/TOKENS.md", md.join("\n"));

// ─── 3. Assemble le fichier CSS unifié ──────────────────────────
const primitives = fs.readFileSync(path.join(CSS_DIR, "_primitives.css"), "utf-8");
const lightCSS = fs.readFileSync(path.join(CSS_DIR, "_semantic.light.css"), "utf-8");
const darkCSS = fs.readFileSync(path.join(CSS_DIR, "_semantic.dark.css"), "utf-8");
// outputReferences ne convertit pas une référence à un `$root` : on la remplace par le var() du groupe.
const componentCSS = fs
  .readFileSync(path.join(CSS_DIR, "_component.css"), "utf-8")
  .replace(/\{([\w.-]+)\.\$root\}/g, (_, ref: string) => `var(--${ref.replaceAll(".", "-")})`);
if (/\{[\w.$-]+\}/.test(componentCSS)) throw new Error("Référence non résolue dans _component.css");

const unified = `/**
 * Comète Design Tokens
 * Architecture: primitives → semantic (light/dark)
 *
 * Usage:
 *   <link rel="stylesheet" href="comete-tokens.css">
 *   <html data-theme="light">  ou  <html data-theme="dark">
 *   Un bloc peut porter son propre data-theme : sémantique et composants y sont redéclarés.
 *   Chaque thème pose aussi color-scheme : contrôles natifs et ascenseurs suivent le thème.
 *
 * AUTO-GENERATED — DO NOT EDIT MANUALLY
 */

/* ── Primitives ──────────────────────────────────────────────── */
${primitives}

/* ── Semantic (light = default) ──────────────────────────────── */
[data-theme="light"],
:root {
  color-scheme: light;
${extractVars(lightCSS)}
}

/* ── Semantic (dark) ─────────────────────────────────────────── */
[data-theme="dark"] {
  color-scheme: dark;
${extractVars(darkCSS)}
}

/* ── Fallback: prefers-color-scheme ──────────────────────────── */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
${extractVars(darkCSS, "    ")}
  }
}

/* ── Composants (aliasent le sémantique → héritent du thème) ──── */
/* Redéclarés sur tout bloc thémé : un var() se résout là où il est déclaré. */
[data-theme],
:root {
${extractVars(componentCSS)}
}
`;

fs.writeFileSync(path.join(CSS_DIR, "comete-tokens.css"), unified);

// Nettoyage des fichiers intermédiaires
fs.unlinkSync(path.join(CSS_DIR, "_primitives.css"));
fs.unlinkSync(path.join(CSS_DIR, "_semantic.light.css"));
fs.unlinkSync(path.join(CSS_DIR, "_semantic.dark.css"));
fs.unlinkSync(path.join(CSS_DIR, "_component.css"));

console.log("\\n✨ Build terminé");
console.log("   📁 build/css/comete-tokens.css (fichier unique)");
console.log("   📁 build/tokens.flat.json, build/TOKENS.md");
