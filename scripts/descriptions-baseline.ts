/**
 * Régénère `tests/descriptions.baseline.json`, la liste des écarts à la règle
 * des descriptions antérieurs à son adoption. À lancer seulement pour retirer
 * des écarts corrigés : la liste ne doit jamais grossir.
 */
import { writeFileSync } from "node:fs";
import { findViolations, readTokens } from "../tests/descriptions.rules.js";

const violations = findViolations(readTokens());
writeFileSync("tests/descriptions.baseline.json", `${JSON.stringify(violations, null, 2)}\n`);
console.log(`${violations.length} écarts figés dans tests/descriptions.baseline.json`);
