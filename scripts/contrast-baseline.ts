/**
 * Régénère `tests/contrast.baseline.json`, les paires sous le seuil connues et assumées.
 * À lancer après `pnpm build`, seulement pour retirer des paires corrigées ou pour
 * enregistrer un écart arbitré par Axel (à consigner dans DECISIONS.md).
 */
import { writeFileSync } from "node:fs";
import { failingPairs, readFlat } from "../tests/contrast.rules.js";

const failing = failingPairs(readFlat().contrast);
writeFileSync("tests/contrast.baseline.json", `${JSON.stringify(failing, null, 2)}\n`);
console.log(`${failing.length} paires sous le seuil figées dans tests/contrast.baseline.json`);
