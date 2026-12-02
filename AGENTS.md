# AGENTS.md — comete-design-tokens

Instructions pour les assistants IA (Claude Code, Cursor, Copilot, Codex…) qui modifient ce dépôt.
`CLAUDE.md` importe ce fichier.

## Descriptions des tokens (règle obligatoire)

Avant de créer ou de modifier une `$description` dans `tokens/**`, ou la description d'une
variable Figma du fichier Comète (`YO9cW75K8aLcM5BbojZAqB`), appliquer la règle du `README.md`,
section « Descriptions des tokens (règle) ». Elle fait foi. En résumé :

- Français, présent, 1 à 3 phrases, 240 caractères au plus, sans tiret cadratin ni point-virgule.
- Ordre : rôle et usage, puis « Exemples : … » (vrais composants), puis l'appariement s'il existe,
  puis l'exclusion seulement si une confusion est probable (« Pas pour … (utiliser …) »).
- Jamais de valeur (hex, px, palier, « en clair / en sombre »), jamais d'historique ni de version,
  jamais une simple reprise du nom.
- États `hovered` et `pressed` : « État survolé de <token default>. »
- Composant : composant, variante et état, puis seulement ce qui s'ajoute à l'alias.
- Déprécié : `$description` commence par `DEPRECATED : ` (marqueur lu par les gardes du DS),
  puis « utiliser <remplaçant>. » ou « sans remplaçant direct, … ».
- Même texte dans `light.json` et `dark.json`, et dans la description de la variable Figma.

`tests/descriptions.test.ts` vérifie la règle. Ne jamais ajouter d'entrée à
`tests/descriptions.baseline.json` pour faire passer le test : corriger la description.
Après une correction, lancer `pnpm descriptions:baseline` pour retirer l'écart de la liste.

## Autres règles du dépôt

- Nommage des tokens de composant : `README.md`, section « Tokens de composant : nommage (règle) ».
- Toute modification sémantique se fait dans les deux thèmes.
- `pnpm build && pnpm test`, puis committer les sources et `build/`.
- Consigner les décisions dans `DECISIONS.md` et les faiblesses dans `TODO.md`.
