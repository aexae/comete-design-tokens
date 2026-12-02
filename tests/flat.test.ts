/**
 * Export plat (build/tokens.flat.json) et TOKENS.md : le canal des descriptions pour
 * les consommateurs qui ne lisent pas le CSS (autres langages, assistants IA).
 */
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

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
}

const BUILD = join(process.cwd(), "build");
const read = () =>
  JSON.parse(readFileSync(join(BUILD, "tokens.flat.json"), "utf-8")) as {
    version: string;
    count: number;
    tokens: FlatToken[];
  };

describe("export plat des tokens", () => {
  it("should be built with the package version", () => {
    const pkg = JSON.parse(readFileSync(join(process.cwd(), "package.json"), "utf-8")) as { version: string };
    expect(read().version).toBe(pkg.version);
  });

  it("should list every token once, with a CSS name and a known tier", () => {
    const { tokens, count } = read();
    expect(tokens.length).toBe(count);
    expect(new Set(tokens.map((t) => t.path)).size).toBe(tokens.length);
    for (const token of tokens) {
      expect(token.css).toMatch(/^--[\w-]+$/);
      expect(["base", "theme", "component"]).toContain(token.tier);
    }
  });

  it("should carry a description on every token that is not deprecated", () => {
    expect(read().tokens.filter((t) => !t.deprecated && !t.description).map((t) => t.path)).toEqual([]);
  });

  it("should resolve light and dark values (theme tokens differ at least once)", () => {
    const theme = read().tokens.filter((t) => t.tier === "theme");
    expect(theme.some((t) => t.light !== t.dark)).toBe(true);
    for (const token of theme) expect(token.light).not.toMatch(/\{/);
  });

  it("should point aliases to existing tokens", () => {
    const { tokens } = read();
    const paths = new Set(tokens.map((t) => t.path));
    expect(tokens.filter((t) => t.alias && !paths.has(t.alias)).map((t) => `${t.path} → ${t.alias}`)).toEqual([]);
  });

  it("should generate TOKENS.md", () => {
    expect(existsSync(join(BUILD, "TOKENS.md"))).toBe(true);
    expect(readFileSync(join(BUILD, "TOKENS.md"), "utf-8")).toContain("| Token | CSS | Clair | Sombre | Description |");
  });
});
