/**
 * L'empreinte des descriptions doit être identique dans Node et dans le plugin Figma, qui
 * exécute la même source (HASH_JS). Valeurs de référence FNV-1a 32 bits.
 */
import { describe, expect, it } from "vitest";
import { figmaText, hash } from "../scripts/figma-hash.js";

describe("empreinte des descriptions Figma", () => {
  it("should match FNV-1a 32 bits reference values", () => {
    expect(hash("")).toBe("811c9dc5");
    expect(hash("a")).toBe("e40c292c");
    expect(hash("foobar")).toBe("bf9cf968");
  });

  it("should use the typographic apostrophe written by Figma", () => {
    expect(figmaText("l'état")).toBe("l’état");
  });
});
