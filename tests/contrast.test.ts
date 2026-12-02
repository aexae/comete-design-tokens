/**
 * Non-régression des contrastes : aucune paire déclarée ne passe sous son seuil
 * (4,5:1 texte, 3:1 icône ou bordure, WCAG 1.4.3 et 1.4.11). Les écarts connus et
 * assumés sont figés dans `contrast.baseline.json` : la liste ne peut que diminuer.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { backgroundsWithoutPairs, failingPairs, readFlat } from "./contrast.rules.js";

const baseline = JSON.parse(
  readFileSync(join(process.cwd(), "tests", "contrast.baseline.json"), "utf-8")
) as string[];

describe("contrastes des paires déclarées", () => {
  const { tokens, contrast } = readFlat();
  const failing = failingPairs(contrast);

  it("should compute every declared pair", () => {
    expect(contrast.length).toBeGreaterThan(0);
    expect(contrast.filter((c) => Number.isNaN(c.light) || Number.isNaN(c.dark))).toEqual([]);
  });

  it("should not let a pair fall under its threshold (new regression)", () => {
    expect(failing.filter((entry) => !baseline.includes(entry))).toEqual([]);
  });

  it("should remove fixed pairs from tests/contrast.baseline.json (pnpm contrast:baseline)", () => {
    expect(baseline.filter((entry) => !failing.includes(entry))).toEqual([]);
  });

  it("should declare pairs on every semantic background and surface", () => {
    expect(backgroundsWithoutPairs(tokens)).toEqual([]);
  });
});
