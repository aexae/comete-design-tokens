/**
 * Integration tests — vérifient la structure du fichier CSS généré par le build.
 * Nécessite que `pnpm build` ait été exécuté au préalable.
 */
import { describe, it, expect } from "vitest";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const CSS_OUTPUT = join(process.cwd(), "build/css/comete-tokens.css");

function readOutput(): string {
  if (!existsSync(CSS_OUTPUT)) {
    throw new Error(
      `Fichier de build absent : ${CSS_OUTPUT}\nLancer pnpm build avant les tests d'intégration.`
    );
  }
  return readFileSync(CSS_OUTPUT, "utf-8");
}

describe("build output — structure CSS", () => {
  it("should produce comete-tokens.css", () => {
    expect(existsSync(CSS_OUTPUT)).toBe(true);
  });

  it("should contain :root block for default light semantic tokens", () => {
    expect(readOutput()).toContain(":root {");
  });

  it('should contain [data-theme="dark"] block for dark semantic tokens', () => {
    expect(readOutput()).toContain('[data-theme="dark"]');
  });

  it("should contain @media (prefers-color-scheme: dark) fallback", () => {
    expect(readOutput()).toContain("@media (prefers-color-scheme: dark)");
  });

  it("should contain at least one CSS custom property", () => {
    expect(readOutput()).toMatch(/--[a-z]/);
  });

  it("should emit every component family of tokens/component", () => {
    // Un dossier oublié dans COMPONENTS (build.ts) disparaît du CSS sans autre erreur.
    const css = readOutput();
    const missing = readdirSync(join(process.cwd(), "tokens/component")).filter(
      (family) => !css.includes(`--${family}-`)
    );
    expect(missing).toEqual([]);
  });

  it("should include the AUTO-GENERATED header comment", () => {
    expect(readOutput()).toContain("AUTO-GENERATED — DO NOT EDIT MANUALLY");
  });
});

describe("build output — intégrité des tokens", () => {
  it("should not leave any unresolved Style Dictionary reference", () => {
    const unresolved = readOutput().match(/\{[a-z0-9.-]+\}/gi) ?? [];

    expect(unresolved).toEqual([]);
  });

  it("should only reference custom properties that are defined", () => {
    const css = readOutput();
    const defined = new Set(
      [...css.matchAll(/^\s*(--[a-z0-9-]+)\s*:/gim)].map((match) => match[1])
    );
    const used = [...css.matchAll(/var\((--[a-z0-9-]+)/gi)].map((match) => match[1]);

    const dangling = [...new Set(used)].filter((name) => !defined.has(name));

    expect(dangling).toEqual([]);
  });

  it("should expose a large set of custom properties (regression guard)", () => {
    const count = [...readOutput().matchAll(/^\s*--[a-z0-9-]+\s*:/gim)].length;

    expect(count).toBeGreaterThanOrEqual(1000);
  });

  it("should redeclare every dark token in the prefers-color-scheme fallback", () => {
    const css = readOutput();

    expect(declaredProps(css, '[data-theme="dark"]').sort()).toEqual(
      declaredProps(css, ':root:not([data-theme="light"])').sort()
    );
  });
});

// Un var() se résout sur l'élément où il est déclaré : pour qu'un bloc portant son propre
// `data-theme` soit thémé en entier, le sémantique clair et les tokens de composant doivent
// y être redéclarés, pas seulement sur `:root` (DECISIONS.md, 2026-12-04).
describe("build output — thème posé sur un bloc", () => {
  it("should declare the light semantic tokens on [data-theme=light] as well as :root", () => {
    expect(readOutput()).toContain('[data-theme="light"],\n:root {');
  });

  it("should declare the same semantic tokens in light and in dark", () => {
    const css = readOutput();

    expect(declaredProps(css, '[data-theme="light"],\n:root {').sort()).toEqual(
      declaredProps(css, '[data-theme="dark"]').sort()
    );
  });

  it("should redeclare the component tokens on every themed block", () => {
    const css = readOutput();
    const component = declaredProps(css, "[data-theme],\n:root {");

    expect(component).toContain("--illustration-backdrop-color-surface");
    expect(component).toContain("--card-drag-handle-size-icon");
  });

  it("should not leave a component token that reads the theme on :root alone", () => {
    const css = readOutput();
    const themed = new Set(declaredProps(css, '[data-theme="dark"]'));
    const component = new Set(declaredProps(css, "[data-theme],\n:root {"));
    const stranded = [...css.matchAll(/^\s*(--[a-z0-9-]+)\s*:\s*var\((--[a-z0-9-]+)\)/gim)]
      .filter(([, name = "", target = ""]) => themed.has(target) && !themed.has(name) && !component.has(name))
      .map(([, name]) => name);

    expect(stranded).toEqual([]);
  });
});

// Chaque thème pose `color-scheme` : contrôles natifs, ascenseurs non stylés et `light-dark()`
// suivent alors le thème, sur `<html>` comme sur un bloc (DECISIONS.md, 2026-12-05).
describe("build output — color-scheme", () => {
  it("should set color-scheme light on the light selector", () => {
    expect(readOutput()).toContain('[data-theme="light"],\n:root {\n  color-scheme: light;');
  });

  it("should set color-scheme dark on the dark selector", () => {
    expect(readOutput()).toContain('[data-theme="dark"] {\n  color-scheme: dark;');
  });

  it("should set color-scheme dark in the prefers-color-scheme fallback", () => {
    expect(readOutput()).toContain(':root:not([data-theme="light"]) {\n    color-scheme: dark;');
  });

  it("should declare color-scheme exactly once per theme selector", () => {
    expect(readOutput().match(/^\s*color-scheme:/gm)).toHaveLength(3);
  });
});

function declaredProps(css: string, selector: string): string[] {
  const selectorIndex = css.indexOf(selector);
  if (selectorIndex === -1) {
    throw new Error(`Sélecteur introuvable dans le CSS : ${selector}`);
  }

  const open = css.indexOf("{", selectorIndex);
  let depth = 0;
  let end = open;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") {
      depth++;
    } else if (css[i] === "}") {
      depth--;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }

  return [...css.slice(open + 1, end).matchAll(/(--[a-z0-9-]+)\s*:/gi)].map((match) => match[1]!);
}
