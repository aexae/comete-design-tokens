# AGENTS.md — comete-design-tokens

Instructions pour les assistants IA (Claude Code, Cursor, Copilot, Codex…) qui modifient ce dépôt.
`CLAUDE.md` importe ce fichier.

## Descriptions des tokens (règle obligatoire)

Avant de créer ou de modifier une `$description` dans `tokens/**`, ou la description d'une
variable Figma du fichier Comète (`YO9cW75K8aLcM5BbojZAqB`), appliquer la règle du `README.md`,
section « Descriptions des tokens (règle) ». Elle fait foi. En résumé :

- Français (jamais d'anglais, même pour les primitives), présent, apostrophe typographique (’),
  jamais `<` ni `>` (Figma les réencode en entités HTML), 1 à 3 phrases, 240 caractères au plus, sans tiret cadratin ni point-virgule.
- Ordre : rôle et usage, puis « Exemples : … » (vrais composants), puis l'appariement s'il existe,
  puis l'exclusion seulement si une confusion est probable (« Pas pour … (utiliser …) »).
- Jamais de valeur (hex, px, palier, « en clair / en sombre »), jamais d'historique ni de version,
  jamais une simple reprise du nom.
- États `hovered` et `pressed` : « État survolé de <token default>. »
- Composant : composant, variante et état, puis seulement ce qui s'ajoute à l'alias.
- Déprécié : `$description` commence par `DEPRECATED : ` (marqueur lu par les gardes du DS),
  puis « utiliser <remplaçant>. » ou « sans remplaçant direct, … ». `$deprecated` dit
  « Remplacé par `<remplaçant>` (raison, version). » ou « Sans remplaçant direct : raison. ».
  Accents graves, jamais `{…}` : Style Dictionary le résoudrait en valeur.
- Tout token non déprécié a une description, primitives comprises (phrase commune à la famille).
- Même texte dans `light.json` et `dark.json`, et dans la description de la variable Figma.

### Pourquoi cette règle (constats de l'audit de 11 design systems, 2026-12-02)

1. **L'usage plutôt que l'apparence** : on dit où et pour quoi employer le token (« Use for… »,
   « Fond de composant… »), pas à quoi il ressemble.
2. **Un exemple qui cite de vrais composants** (« such as », « Exemple : bouton primaire »). C'est ce
   qui aide le plus les designers.
3. **Jamais la valeur dans le texte.** La valeur est affichée ailleurs et le texte ne la répète pas.
   Primer est l'exception (« 12px - … »), et ce texte vieillit mal.
4. **Les états renvoient au token de base** : « Hovered state of X ». Une phrase type suffit.
5. **La dépréciation passe par un champ dédié** (`$deprecated`), avec un texte court qui nomme le
   remplaçant.
6. **Les primitives ne sont pas décrites une par une.** On explique la convention de nommage pour
   toute la famille.

`tests/descriptions.test.ts` vérifie la règle. Ne jamais ajouter d'entrée à
`tests/descriptions.baseline.json` pour faire passer le test : corriger la description.
Après une correction, lancer `pnpm descriptions:baseline` pour retirer l'écart de la liste.

### Comment la règle est garantie (4 niveaux)

1. **Le test bloque** : `tests/descriptions.test.ts` fait échouer la CI sur toute nouvelle
   description fautive, en nommant le token et la règle enfreinte. C'est la seule garantie réelle.
2. **Ce fichier** (`AGENTS.md`) est lu par la plupart des assistants (Cursor, Copilot, Codex…).
   `CLAUDE.md` l'importe pour Claude Code.
3. **Le DS y renvoie** : `../comete-design-system/docs/figma-mcp-rules.md` (importé par le
   `CLAUDE.md` du DS) pointe vers ce fichier, car la plupart des modifications de tokens partent
   d'une session ouverte dans le DS.
4. **La mémoire de Claude Code** du projet DS contient la règle (`feedback_token_descriptions_rule`).

Limite : une description saisie directement dans Figma n'est vérifiée par rien. Toujours écrire
le texte dans le JSON d'abord, puis le reporter dans Figma avec `pnpm figma:descriptions`
(`scripts/figma-descriptions.ts` : `check` compare les empreintes, `report` contrôle la code
syntax WEB des variables, `apply` écrit les écarts, le JSON fait foi). La code syntax WEB
(`var(--nom)`) est ce que Dev Mode et le MCP Figma donnent au développeur : toute variable
créée dans Figma en porte une, sinon `report` échoue. Les scripts générés s'exécutent dans Figma par le plugin (MCP `use_figma`), car
l'API REST des variables est réservée au plan Enterprise.

## Contrastes

Tout nouveau fond sémantique (`background.*.default`, `surface.*`) déclare ce qui se pose dessus
dans `$extensions["fr.aexae.comete"].pairs` (`text`, `icon`, `border`). Le build calcule les ratios,
`tests/contrast.test.ts` refuse une paire sous son seuil (4,5 texte, 3 icône ou bordure). Ne jamais
ajouter une entrée à `tests/contrast.baseline.json` pour faire passer le test sans arbitrage d'Axel.

## Descriptions de groupes

Une famille (groupe DTCG) peut porter une `$description` : la doctrine commune. Même règle que les
tokens. Elle est publiée dans `TOKENS.md` et `tokens.flat.json`.

## Couleurs des emails

`docs/emails/couleurs.json` associe chaque usage des emails HTML Comète à un token. `pnpm build &&
pnpm emails:colors` régénère `docs/emails/couleurs-emails.md`, la section « Couleurs » des « Règles
emails Comète » (OneDrive, Marque & Charte), et échoue sur un token absent ou déprécié ou un
contraste insuffisant. Après un renommage de token, mettre à jour ce fichier.

## Lire les tokens sans parser le CSS

`build/tokens.flat.json` (valeurs claire et sombre, alias, description, dépréciation) et
`build/TOKENS.md` (tables par famille) sont générés par `pnpm build`. Ne pas les éditer.

## Autres règles du dépôt

- Nommage des tokens de composant : `README.md`, section « Tokens de composant : nommage (règle) ».
- Toute modification sémantique se fait dans les deux thèmes.
- `pnpm build && pnpm test`, puis committer les sources et `build/`.
- Consigner les décisions dans `DECISIONS.md` et les faiblesses dans `TODO.md`.
