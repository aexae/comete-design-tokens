/**
 * Règle de rédaction des descriptions (README, « Descriptions des tokens »).
 * Les écarts antérieurs à la règle sont figés dans `descriptions.baseline.json` :
 * aucun nouvel écart, et un écart corrigé doit sortir de la liste.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { findViolations, readTokens, ruleLabel } from "./descriptions.rules.js";

const baseline = JSON.parse(
  readFileSync(join(process.cwd(), "tests", "descriptions.baseline.json"), "utf-8")
) as string[];

const explain = (entries: string[]): string[] =>
  entries.map((entry) => {
    const [rule = "", path = ""] = entry.split(" ");
    return `${path} : ${ruleLabel(rule)}`;
  });

describe("descriptions des tokens", () => {
  const violations = findViolations(readTokens());

  it("should not add any description that breaks the rule (README, Descriptions des tokens)", () => {
    const added = violations.filter((entry) => !baseline.includes(entry));
    expect(explain(added)).toEqual([]);
  });

  it("should remove fixed entries from tests/descriptions.baseline.json (pnpm descriptions:baseline)", () => {
    const fixed = baseline.filter((entry) => !violations.includes(entry));
    expect(fixed).toEqual([]);
  });
});
