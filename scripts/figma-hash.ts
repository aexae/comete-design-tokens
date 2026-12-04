/**
 * Empreinte FNV-1a 32 bits (8 caractères hexadécimaux), partagée par le script de
 * synchronisation et par le code exécuté dans Figma (plugin) : la même source JavaScript sert
 * des deux côtés, pour que les empreintes soient comparables.
 */

/** Corps de la fonction `h(s)`, injecté tel quel dans les scripts exécutés par le plugin Figma. */
export const HASH_JS =
  "function h(s){let x=0x811c9dc5;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,0x01000193)>>>0;}return x.toString(16).padStart(8,'0');}";

// REASON: une seule source pour Node et le plugin, évaluée ici plutôt que réécrite en TypeScript.
export const hash = new Function(`${HASH_JS} return h;`)() as (s: string) => string;

/** Texte écrit dans Figma : apostrophe typographique, car Figma réencode `'` en `&#39;`. */
export const figmaText = (description: string): string => description.replace(/'/g, "’");
