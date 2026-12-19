# TODO / faiblesses — comete-design-tokens

> Failles, faiblesses et pistes d'amélioration signalées au fil des échanges.



## Card, suites de la 0.100.0 (2026-12-19)

- [ ] **`card.color.bold.brand.background.hovered` et `.pressed` en sombre** : 4,03:1 puis 2,96:1 sous le texte blanc. Laissés sur `background.brand.bold.*` pour rester pilotés par le BrandProvider. Correction de fond : faire foncer `background.*.bold.hovered` et `.pressed` en sombre (touche aussi Button contained), ou générer des états sûrs dans le BrandProvider.
- [ ] **`border.warning.bold` (2,47:1), `border.accent.turquoise.bold` (1,64:1) et `border.selected.default` (2,96:1) sous 3:1 en clair** : contournés pour Card par des alias propres. Restent en défaut pour Tag, Bleed, Button outlined, DropIndicator, Menu, Select et Tabs.
- [ ] **Cartes subtle survolées et pressées** : 16 paires avec `text.neutral.subtle.default` restent dans `tests/contrast.baseline.json` (texte secondaire sous 4,5:1 sur le fond pressé).
- [ ] **Variables Figma** : créer `card/color/outlined/surface/*`, `card/color/subtle/*/border`, `card/drag-handle/size/target`, `card/selection-indicator/spacing/offset`, réaliaser les variables modifiées, marquer les deux élévations dépréciées.
- [ ] **Retirer `card.elevation.outlined.hovered` et `.pressed`** une fois le DS migré.

## Écarts de valeurs Figma ↔ code, relevé du 2026-12-09 (0.82.0)

Comparaison de chaque variable Figma (valeur résolue et premier alias, clair et sombre) avec `build/tokens.flat.json` : 1 764 identiques. Corrigé dans Figma le jour même : `page-bar/border-width/compact` et `side-nav/border-width/surface` aliasent `border-width/default` (décision du 2026-12-03), `page-bar/color/subtitle` a sa syntaxe de code.

- [x] **Surfaces sombres** (FAIT en 0.83.0) (Figma modifié après la 0.82.0) : `surface.raise.default` Figma `dark-grey/solid/200`, code `dark-grey.solid.300`. `surface.overlay.default` Figma `300`, code `200` (inversés). `surface.raise.hovered` Figma `dark-grey/solid/300`, code `grey.solid.900`. `surface.raise.pressed` Figma `dark-grey/solid/400`, code `grey.solid.800`. Suivent : `card.color.raised.surface.*`, `drawer.color.surface`.
- [x] **`border.comete.primary.bold` et `border.brand.bold` en clair** (FAIT en 0.83.0, Axel) : Figma `comete/blue/700`, code `comete.blue.900` (déjà relevé, à confirmer). Suivent : Button outlined comete et brand, Card outlined.
- [x] **`page.spacing.gutter.mobile`** (FAIT en 0.84.0) : Figma `space200` (16), code `space150` (12).
- [x] **`bottom-nav.color.item.icon.default`** (FAIT en 0.83.0) : Figma `icon/neutral/subtle`, code `icon.neutral.subtlest`.
- [ ] **Dépréciés encore présents dans `semantics` avec syntaxe de code** : `background.disabled.default`, `border.disabled`, `text.disabled`, `icon.disabled` (préfixe `DEPRECATED-`, description de dépréciation, masquées de la publication). Décision du 2026-12-19 : elles disparaissent au fil de la création des tokens de composant, sans migration dédiée. `text.link.default` et les `surface.overlay.*` de statut et d’accent sont supprimés de Figma.
- [ ] **10 variables `DEPRECATED-*` de `semantics` sans syntaxe de code** : `skeleton/default` et `border/{success,critical,warning,information,accent}` supprimées le 2026-12-09, après rebinding vers leur équivalent exact (`background/skeleton/default`, `border/<statut>/bold`, `border/accent/purple/bold`), sans changement visuel. Le 2026-12-18 (choix d’Axel), `text/link/default` relié à `text/information/subtle/default` et `icon/accent` à `icon/accent/purple` (calques et 4 alias de `DEPRECATED-components`), puis supprimées avec `text/accent-inverted` (plus aucun usage), après vérification du fichier entier par l’API REST. Le 2026-12-19 (choix d’Axel), les 9 `surface/overlay/*` reliés à `surface/overlay` (18 calques des cartes de ◆ Variables), `skeleton/subtle` à `background/skeleton/default` (déjà fait sur le Skeleton), l’alias `tag/color/outlined/brand/border/default` redirigé vers `border/brand/bold`, puis les 11 variables supprimées après vérification REST. Restent les 4 `*.disabled`.
- [ ] **`*.disabled` encore liés (relevé du 2026-12-19)** : environ 250 calques (Table 80, DropIndicator 40, Select 18, WeekRangePicker 16, Menu 10, Page 10, Switch 6, ButtonSquare 6, TextArea 5, TextField 4, Radio 2, et des instances sur les pages d’exemples) et 81 alias de `DEPRECATED-components` (Tag, Tabs, ToggleButton, Calendar, Radio, Checkbox, TextField, ButtonSquare). Chaque composant passe au disabled par opacité (`opacity/disabled`) quand sa famille de tokens est créée. Supprimer une variable quand le fichier entier n’y fait plus référence (grep REST).
- Écarts de forme seulement : alpha arrondi différemment (`white-30`, `black-30`, `white-90`, `black-90` : 0,3 donne 4c ou 4d), opacités en pourcentage et durées en texte dans Figma, élévations en chaîne de noms d’ombres.

## Thème de bloc, suites de la 0.76.0 (2026-12-05)

- ~~**Variables Figma à créer**~~ : `background/skeleton/default`, `background/scrollbar/default`, `background/scrollbar/hovered`, `background/scroll-shadow/default` créées dans la collection `semantics`. Reste à publier la bibliothèque Figma.
- **Pouce d’ascenseur unifié** : le pouce de ScrollArea fonce d’un cran en thème clair (choix de Claude, à confirmer par Axel, DECISIONS du 2026-12-05).
- **`color-scheme` sur `:root`** : une page sans fond explicite prend le fond sombre du navigateur en thème sombre, et une iframe d’un autre thème devient opaque. Sans effet connu sur le design system, à vérifier dans les applications (comete_webapp, Comète SQL ne lit pas le CSS).
- **`light-dark()`** : à réétudier quand les versions minimales de WebView seront connues. Supprimerait la redéclaration des alias sur chaque bloc thémé.
- **Troisième thème** : `[data-theme]` redéclare les composants pour toute valeur, mais seuls `light` et `dark` ont un sémantique. Une valeur inconnue garde le sémantique hérité.

## Tokens de composant à mettre en conformité (règles du 2026-12-03)

Seules `card` et `border-width` passent le test de nommage et d’ordre. Pour chaque famille : déclarer ses enfants dans `CHILDREN`, renommer en catégorie d’abord, `pnpm tokens:sort`, l’ajouter à `COMPLIANT`, puis renommer et recréer dans l’ordre ses variables Figma (code syntax compris), et suivre dans le DS.

- **Nommage à reprendre** : `blanket`, `bottom-nav`, `button` (`color.focus.border-inverted` : l’état va en feuille, `focus-inverted`), `page-bar`, `side-nav`, `spinner`. Les autres passent le test faute d’enfant déclaré à vérifier.
- **Ordre seul** : `autosave-indicator`, `avatar`, `banner`, `page`, `page-toolbar`, `quick-actions-menu`.
- **Sources hors composants** : `tokens/theme/*.json` et `tokens/base/**` ne sont pas encore soumis à la règle d’ordre.

## Surfaces sombres revues dans Figma (0.82.0, 2026-12-09)

Report fait en 0.82.0 (voir DECISIONS). Points relevés au passage, à arbitrer (Axel) :

- ~~**Hiérarchie sombre inversée entre raise et overlay**~~ : FAIT en 0.83.0 (Axel a corrigé Figma : raise 200, 300, 400, overlay 300). Note d’origine : `surface.raise.default` (`dark-grey.solid.300`, #303134) est plus clair que `surface.overlay.default` (`dark-grey.solid.200`, #26272a), alors que la description d’overlay le place au-dessus de raise. Une carte posée sur la page ressort plus qu’un Popover ou un Drawer.
- ~~**`surface.raise.hovered` et `pressed` sombres sur la rampe `grey` du thème clair**~~ : FAIT en 0.83.0 (`dark-grey.solid.300` et `400`). Note d’origine (`grey.solid.900` et `800`), et non sur `dark-grey`. Inchangés dans Figma.
- ~~**Ombre de défilement invisible sur la page sombre**~~ : FAIT en 0.84.0 (`black.100`). Note d’origine : `background.scroll-shadow.default` sombre vaut `dark-grey.solid.100`, désormais égal à `surface.default` sombre. L’ombre ne se voit plus sur une zone posée sur la page (elle reste visible sur raise et overlay).
- **Syntaxe de code Figma de `border/surface/overlay-inner`** : elle valait `var(--border-surface-overlay)` (copie de la variable d’origine). Corrigée dans Figma le 2026-12-09, avec les descriptions des deux variables.
- ~~**Popover Figma lié à une variable dépréciée**~~ : FAIT le 2026-12-09 (variables `popover/*`). Note d’origine : son rayon (12 px) est lié à `DEPRECATED-popup/radius/inner`. À relier à `radius/150`.
- **Double contour des calques incomplet dans Figma** : Popover, Select et TimePicker ont le contour extérieur et le filet intérieur, ModalDialog et Drawer le filet intérieur seul, Popup surtout le contour extérieur seul, DatePicker, Spotlight et Menu aucun des deux.
- ~~**Écart Figma ↔ code hors gris, non reporté**~~ : FAIT en 0.83.0 (Axel : aligner sur Figma). Note d’origine : `border/comete/primary/bold` et `border/brand/bold` en clair pointent dans Figma sur `comete/blue/700`, dans le code sur `comete.blue.900`. À confirmer avant report.

## Surfaces Figma : arbitrage contraste en attente (2026-12-04)

**FAIT en 0.71.0** (valeurs revues par Axel dans Figma le 04/12, voir DECISIONS). Relevé précédent, pour mémoire : Aligner les surfaces sur Figma (alias relevés le 2026-12-04) casse 23 paires en sombre. Figma : `surface/default` sombre `dark-grey/solid/400`, `surface/sunken` sombre `dark-grey/solid/300`, `surface/raise` sombre `grey/solid/900`, `800`, `700`, `surface/inverted` clair `dark-grey/solid/400`, `surface/overlay` sombre `dark-grey/solid/300`. Les alias ont changé depuis le relevé du 2026-12-03 (section suivante) : Figma bouge encore.

- **Contrastes** : `text.critical.bold.default` sur `surface.default` sombre 3,79, `text.default.subtle.default` sur `surface.raise.pressed` sombre 2,77, `text.default.subtlest.default` sur `surface.raise.pressed` sombre 1,30, icônes de statut sur `surface.raise.pressed` sous 3. Options : garder les surfaces du code, ou foncer les états hovered et pressed de `raise` dans Figma, ou éclaircir les textes sombres de statut.
- **Hiérarchie** : dans Figma sombre, `surface/overlay` (300) est plus foncé que `surface/default` (400), alors qu’il décrit le niveau le plus haut. `sunken` et `overlay` ont la même valeur.
- **`surface/raise` sombre** pointe sur la rampe `grey` du thème clair, pas sur `dark-grey`.

## Surfaces : écarts Figma ↔ code relevés le 2026-12-03

- ~~**Valeurs sombres**~~ : FAIT en 0.71.0, revérifié le 2026-12-05 (toutes les surfaces de Figma et du code identiques, clair et sombre). Note d’origine : dans Figma, `surface/default` vaut `dark-grey/solid/400`, `surface/raise/default` et `surface/overlay` `dark-grey/solid/200`, `surface/sunken` `dark-grey/solid/300`, `surface/raise/hovered` `dark-grey/solid/100` et `pressed` `dark-grey/solid/50`. Le code a `100`, `300`, `300`, `50`, `400` et `500`. Ou bien la rampe `dark-grey` a été renumérotée dans Figma, ou bien les alias divergent. À trancher (Axel) avant d’aligner.
- ~~**`surface.sunken.hovered` et `pressed`**~~ : FAIT en 0.71.0, retirés (Axel). Absents de Figma (`surface/sunken` sans état), présents dans le code et consommés par InputContainer.
- **Spotlight** : aucune page Figma trouvée, contour overlay non vérifié côté Figma.

## Contrastes sous le seuil, recompte du 2026-12-05 (0.74.0, détail dans TOKENS.md)

- **67 paires au repos** (60 en 0.64.0), 368 en comptant les états survolé et pressé. Toutes figurent dans `tests/contrast.baseline.json`, aucune nouvelle régression.
- **Mise à jour 0.77.0** : réglés `text.neutral.subtlest` sombre, `border.focused.default` clair, `neutral.bold` (blanc fixe), `cycle.night` et `cycle.day` (descriptions), icônes d’accent sur fonds subtle en clair, action de la BottomNav. Restent : états survolé et pressé sombres des fonds bold sous texte blanc (assumés), Button contained subtlest et subtle (usage à décider).
- **Migration `text.default` → `text.neutral`** : 12 alias dépréciés à supprimer quand le DS, les apps et Comète SQL (clés Omnis `textDefault*`) auront migré.
- **Mise à jour 0.75.0** : `text.default.subtlest` clair en 600 (AA partout en clair). Reste le sombre (500 : 3,30 sur la page). `text.warning.bold` clair assumé (DECISIONS).
- **Surfaces sombres** : les valeurs de Figma reportées en 0.71.0 ont fait disparaître la plupart des 23 paires annoncées. Il reste `text.default.subtlest.default` sous 4,5 sur toutes les surfaces sombres (3,30 sur `surface.default`, 3,64 sur `raise`, 4,09 sur `overlay`, 4,27 sur `sunken`), et en clair (3,58 à 3,94). `text.critical.bold` sur la page sombre passe désormais.
- **Toujours ouverts** : la description de `background.cycle.day.bold` prescrit toujours `text.default.boldest.default` (1,62 en sombre). `neutral.bold` sombre avec texte ou icône inversés (2,60 et 1,90). `cycle.night.bold` sombre (2,30). `border.focused.default` en clair sur les surfaces (2,69 à 2,96). `text.warning.bold` en clair (3,64 à 4,01). Icônes de famille sur fonds subtle en clair (1,61 à 2,86). Action de la BottomNav sombre (1,99). `button.color.contained.subtlest` (2,32 et 3,35).
- **Assumés** (DECISIONS) : Button contained et Card bold comete et brand. ~~Turquoise (2,50), teal sombre (3,57)~~ : corrigés en 0.78.0.
- **Mise à jour 0.78.0** : liste de référence de 254 à 207 paires. Réglés : texte de famille sur les fonds subtlest sombres (fonds en 950), `accent.turquoise.bold` (encre fixe), `accent.teal.bold` sombre (600), texte turquoise clair. Restent sur les familles : états survolés des subtlest sombres (900, même niveau que l'ancien repos), `text.warning.bold` clair (assumé).
- **Fonds subtlest sombres en 950** : presque confondus avec `surface.default` sombre (1,00 à 1,29). Une pilule medium sans texte (Badge, Tag) ne se détache que par son libellé. À surveiller dans Figma (Tag, SectionMessage, Avatar).
- **Garde de paires sur le Badge low** : la pastille sans texte (`badge.color.low.*.icon`) n'a pas de paire déclarée, son contraste avec la surface (3:1) n'est pas vérifié par le test. Mesuré au 2026-12-05 : 3,86 à 11,05.

## Contrastes sous le seuil à l’état par défaut (0.64.0, 60 paires, historique)

- **Description à corriger** : `background.cycle.day.bold` prescrit `text.default.boldest.default`, qui devient clair en sombre (1,62:1). Il faudrait `text.on-light-surface.neutral.boldest.default`.
- **Fonds pleins** : `neutral.bold` sombre avec texte inversé (2,6), `accent.turquoise.bold` avec texte blanc (2,5 partout, Button et Card compris), `accent.teal.bold` et `brand.bold` sombres (3,57 et 4,03), `cycle.night.bold` sombre (2,3).
- **Textes de famille sur fonds subtlest et subtle** : `comete.primary` et `brand` (4,49 clair, 4,11 sombre), `warning` subtlest clair (3,7), `critical`, `accent.purple`, `accent.magenta`, `accent.blue-grey` subtlest sombres (3,6 à 3,8), autres entre 4,1 et 4,5.
- **Icônes de famille sur fonds subtle** : success, purple, teal, turquoise, magenta, `cycle.day`, `comete.secondary` en clair (1,6 à 2,9).
- **Surfaces** : `text.default.subtlest` sous 4,5 sur toutes les surfaces, `text.warning.bold` en clair (4,0), `border.focused.default` en clair (2,7 à 2,96, sous 3).
- **Composants** : `button.color.contained.subtlest` (3,35 et 2,32), action de la BottomNav sombre (1,99), icônes d’Avatar turquoise et magenta en clair.
- **États hovered et pressed** : 255 paires de plus, surtout les fonds qui foncent ou s’éclaircissent sous un texte fixe. À arbitrer famille par famille.

## comete.primary, comete.secondary, cycle, 0.63.0 (2026-12-02)

- **62 alias dépréciés de plus** (`*.comete.*` sans `primary`, `border.day.*`, `border.night.*`, `icon.day`, `icon.night`). À supprimer quand le design system et Comète SQL auront migré.
- **Comète SQL** lit toujours `borderCometeBold`, désormais déprécié : prévenir pour un passage à `borderCometePrimaryBold`.
- **Tokens de composant non renommés** : `button.color.contained.comete.*`, `card.bold.comete.*`, `avatar.color.comete.*` gardent `comete` (valeur de la prop `color`). À arbitrer si la prop doit devenir `comete-primary`.
- **`comete.secondary` incomplet par rapport à `comete.primary`** : pas de `boldest`, pas de `text.on-light-surface`, pas de `border` ni `icon` sur surface fixe. Créés à la demande.
- **Contraste de `text.comete.secondary.bold`** (`yellow.800` sur blanc, `yellow.300` sur surface sombre) : non mesuré.
- **`text.cycle.*` sans équivalent Figma avant ce jour** : variables créées dans Figma en même temps, à relire par Axel.
- **README, compteurs de la table des familles** (`--background-*` (158), `--text-*` (445)…) : non recalculés après l’ajout de `secondary` et `cycle`.

## comete.bold en 700 et cycle réactivé, 0.61.0 (2026-12-02)

- **Design system non recalé** : `@aexae/comete-design-system` n’a pas encore monté les tokens en 0.61.0. Le Button contained comete, la Card bold comete et l’action de la BottomNav changeront de bleu au bump (`#2c7ee4` vers `#2467d1`). À vérifier dans Storybook, thème sombre compris.
- **`background.comete.bold` et `background.brand.bold` identiques en clair** (`700` / `800` / `900`) : attendu tant qu’aucune marque client n’est chargée, mais plus rien ne distingue les deux familles à l’écran par défaut.
- **Sombre, contraste du texte sur `comete.bold`** : `blue.700` sous du texte blanc passe AA (5,34:1), mais les états survolé et pressé s’éclaircissent (`600`, `500`) et repassent sous 4,5:1.
- **`docs/inventaire-tokens.md`** : les 12 lignes `cycle` y sont encore marquées dépréciées, inventaire à régénérer (`pnpm inventory`).
- **`cycle` sans bordure ni texte dédiés** : seuls les fonds existent. Les applications prennent bordure et texte dans `warning` et `information`.
- **Renommage `comete` vers `comete.primary`** : 103 variables CSS, 31 tokens de composant, 20 fichiers du DS, et la clé Omnis `borderCometeBold` lue par Comète SQL (alias obligatoire).

## Après la synchro des descriptions vers Figma (2026-12-02)

- ~~**`logo/placeholder/default`**~~ : créé dans le code en 0.60.0.
- **Sans équivalent Figma** : `easing.emphasized` (à créer dans `base/easing`), `quick-actions-menu.item.elevation` (l'élévation passe par un style d'effet dans Figma, attendu).
- **Variables `DEPRECATED` de Figma** : 439 variables sans aucune liaison supprimées le 2026-12-05 (428 de `DEPRECATED-components`, 11 de `semantics`). Restent 415 : 410 liées à des nœuds (Tag, Calendar, TextField, Checkbox, Radio, Select, Tabs, Menu, Badge, `slot/text`…) et 5 cibles d’alias. Elles partiront avec la migration de ces composants vers la collection `component`. Note d’origine : **17 variables `DEPRECATED-*` de Figma sans syntaxe de code** (`border/success`, `skeleton/default`, `text/day`…) : déjà retirées du code, à supprimer de Figma quand plus aucun nœud ne les lie.
- ~~**Synchro future**~~ : outillée le 2026-12-05 (`pnpm figma:descriptions`). Premier passage sur 0.74.0 : 1 813 variables identiques, 0 écart. Sans variable Figma : `page-bar.color.subtitle` (0.74.0, à créer dans Figma) et `quick-actions-menu.item.elevation` (style d’effet, attendu).

## Descriptions des tokens, audit du 2026-12-02 (règle validée, README)

- ~~**Écarts figés à résorber**~~ : FAIT le 2026-12-02 (PR #9), plus aucun écart. `tests/descriptions.baseline.json` est vide.
- **Couverture** : la garde ne rend pas la description obligatoire. À ajouter quand les lots de rédaction auront rattrapé le retard (sémantiques d'abord).

- **Valeurs dans les descriptions** : espacements et rayons répètent la valeur (« Spacing 025 (2 px) », « Radius0 (0 px) »), plusieurs sémantiques citent leurs paliers par thème (« 950 en clair, 200 en sombre »). Elles dériveront au prochain réglage.
- **Historique dans les descriptions** : certains tokens de Button racontent un choix (« Aligné sur le rendu réel… »). Sa place est dans CHANGELOG ou DECISIONS.
- **Couverture** : 165 descriptions sémantiques sur 808, 5 sur 279 pour Button, 0 sur 183 primitives de couleur.
- **Dépréciés** : `$deprecated` et `$description` répètent la même information sous deux formes (166 tokens).
- ~~**Garde à prévoir**~~ : FAIT (`tests/descriptions.test.ts`, écarts résorbés). Pour mémoire : refuser `#hex`, `\d+ px` et « en clair / en sombre » dans `$description`, et un texte identique au nom. Vérifier la qualité, pas seulement la présence (Carbon a 100 descriptions vides sur 235 malgré une description obligatoire).

## Audit code ↔ Figma après 0.53.0 (2026-12-02)

Comparaison des 2 470 variables Figma (hors `DEPRECATED-components`) avec `build/css/comete-tokens.css` 0.53.0 : valeurs résolues en clair et en sombre pour le sémantique, cible d'alias pour les composants. Tout le reste est aligné.

- ~~**`dark-grey.solid` 50, 100 et 200**~~ : FAIT en 0.54.0.
- ~~**`bottom-nav.spacing.padding-x`**~~ : FAIT en 0.54.0.
- **4 tokens disabled dépréciés** : le DS passe à l'opacité (0.54.0, demande d'Axel). Les tokens restent tant que Comète SQL lit `textDisabled` et `backgroundDisabledDefault`. Dans Figma, Checkbox, TextField, Tabs (et sans doute d'autres) lient encore leur disabled aux variables `DEPRECATED-*` : à repasser en opacité pour que Figma et le code rendent pareil.
- **Breakpoints** : Figma `watch` → `tv`, code 0.53.0 encore `sm` / `md` / `lg`. ~~Couvert par la PR #11~~ : FAIT en 0.56.0.
- **Absent de Figma** : `easing.emphasized`. À créer dans Figma ou à déprécier. ~~Palette `yellow`~~ supprimée en 0.54.0.
- **Figma, code syntax manquante** : `base/typography/font-family/noto-sans-mono` n'a pas de syntaxe WEB (`var(--font-family-noto-sans-mono)`), alors que `font-family/code` l'aliase.
- **Attendus, rien à faire** : 71 alias dépréciés de migration n'existent que dans le code. `quick-actions-menu.item.elevation` n'existe que dans le code (l'élévation fait exception, le code fait foi). ~~`blanket.*` dans le thème~~ : passé en token de composant en 0.54.0.

## Audit Figma ↔ 0.54.0 et contrastes (2026-12-02, session remap-comete-button-colors)

- ~~**Banner, Figma modifié après 0.54.0**~~ : FAIT en 0.55.0. `banner.color.{announcement,success,information}.{text,icon}` pointent dans Figma sur `text.on-dark-surface.neutral.boldest.default` et `icon.on-dark-surface` (blanc fixe), le code sur `text.inverted.boldest.default` et `icon.inverted`. À reporter. Banner success en sombre : blanc sur `#009b60` à 3,59:1. FAIT en 0.57.0 : `background.success.bold` sombre passe à 700/600/500 (blanc sur `#00784d` à 5,0:1), comme Figma.
- ~~**Boutons contained survolés et pressés en sombre**~~ : ASSUMÉ par Axel (2026-12-02), rien à faire. le texte reste blanc alors que les fonds s'éclaircissent (500 puis 400). 116 paires d'état sous AA, par exemple turquoise 1,27, success 1,85, comete et brand 2,16, information 2,3. Outlined et subtle survolés en sombre aussi : critical 2,27, warning 2,33, accents vers 2,5.
- **`icon.inverted` sur `comete.bold` sombre** : 2,64:1, sous 3:1 (comete.bold sombre est à 600, le 3,4 à 3,6 noté plus bas datait du palier 500). Touche l'icône du bouton d'action de la BottomNav.
- ~~**Libellés en `text.subtlest`**~~ : FAIT en 0.57.0, passés en `text.default.subtle.default` (Figma et code). (label par défaut de la BottomNav, sous-titre de la SideNav, description de l'état vide) : 3,94:1 en clair, 4,27:1 en sombre. Ce sont de vrais libellés.
- ~~**Sélection à 4,49:1 en clair**~~ : FAIT en 0.57.0, `text.selected.default` clair passe à comete-blue.800 (Figma et code). Avatar comete couvert par le passage en `boldest` (0.55.0). (comete 700 sur comete 100) : label sélectionné de la BottomNav, item sélectionné de la SideNav, Avatar comete et selected. Il manque un cran.
- **Avatar** (mesures avant le passage des textes en `boldest`, 0.55.0, à refaire) : texte accent purple 3,63, magenta 3,83, blue-grey 3,8 en sombre, turquoise 3,49 en clair. Icônes turquoise 2,25 et magenta 2,86 en clair.
- **Texte bold sur fonds subtle et subtlest de sa famille** (tags, callouts) : warning 3,7 (subtlest clair) et 3,3 (subtle clair), critical 2,94 (subtle sombre), comete et brand 3,33 (subtle sombre), accents 3,0 à 3,8 en sombre. `text.link` sur sunken clair : 4,31.

## Suites du calage textes, icônes et bordures sur Figma (0.52.0, 2026-12-01)

- ~~**PR #11 (breakpoints)**~~ : fusionnée et publiée en 0.56.0.

- **Texte blanc des boutons contained sur bold, sous AA au repos** (0.53.0) : comete 4,0:1 dans les deux thèmes (comete.bold à 600), brand 4,0:1 en sombre, success et teal 3,6:1 en sombre, turquoise 2,5:1 partout. Libellé de 14 px, donc 4,5:1 requis. Pistes : comete.bold clair à 700 (comme brand), success et teal sombres à 700/600, turquoise en texte foncé (`on-light-surface`, 5,8:1 en sombre). Arbitrage Axel.
- **Textes subtlest et subtle sous AA** : au niveau bold, warning (4,0) et turquoise (3,9) en clair, critical (4,3) et blue-grey (3,8) en on-dark-surface. subtlest et subtle sont sous 4,5 dans la plupart des familles, attendu pour des niveaux secondaires mais à documenter.
- **DS à migrer au bump** : 693 `var(--…)` du DS (src et stories) visent un token déprécié, dont environ 620 nouveaux. Principaux : `--text-default-default` (112), `--text-subtlest-default` (90), `--text-subtle-default` (73), `--border-default` (65), `--text-inverted-default` (48), `--border-focused` (28), `--border-subtle` (26). Les gardes de tokens dépréciés du DS échoueront tant que la migration n'est pas faite. Plus `generateBrandTheme.ts` (brand bold et textes brand).
- **Comète SQL (Omnis)** : `oTheme` lit 18 clés dépréciées (`textDefaultDefault`, `borderDefault`, `borderSubtle`, `textSelected`, `backgroundCycle*`…). Elles existent toujours, à remplacer avant leur suppression.
- **416 tokens créés sans description** : la grille des textes, les icônes on-surface et les bordures renommées n'ont pas de `$description`. À écrire (usage, jamais la valeur).
- **Variables Figma** : `logo/comete/inverted` et `subtle-inverted` sont masqués à la publication. L'alias cassé de `component/quick-actions-menu/color/blanket` est réparé (2026-12-02). Corrigé par Axel le 2026-12-02 : `text/inverted/subtle/default` publié, `text/link` préfixé `DEPRECATED-`.
- **Élévation sombre plate** : `surface.default`, `surface.raise.default` et `surface.overlay.default` valent tous `dark-grey.solid.100` en sombre. Seules les ombres distinguent les niveaux.
- **`$root`** : convention DTCG, mais Style Dictionary 5 ne la gère pas nativement (nom en `-root`, `outputReferences` non converti). Contournée dans `build.ts`. À retirer si une version de Style Dictionary la prend en charge.

## Suites du renommage `subtler` → `subtle` (0.50.0, 2026-11-27)

- **Comète SQL (Omnis)** : les clés `background*Subtler*`, `backgroundSelectedSubtlest*` et `backgroundCycle*Subtlest*` n'existent plus dans la sortie Omnis. La classe `oTheme` doit lire les nouvelles clés avant de consommer la 0.50.0, sinon les couleurs concernées reviennent vides.
- **`background.inverted.subtlest.default` en sombre** : `grey.alpha.100A` posé par analogie, non validé par le design. À confirmer ou corriger.
- **PR #9 (descriptions du lot A)** : la branche `descriptions-lot-a` porte encore les anciens noms et l'ancien ordre. Elle entrera en conflit avec main sur `light.json` et `dark.json`. Rejouer le renommage et le tri dessus avant de la fusionner.
- **`selected.subtle` au palier 100** : le nom est cohérent avec `bold`, pas avec la valeur du `subtle` des autres familles (200). Assumé, à garder en tête si une famille `selected` à quatre niveaux apparaît.

## Suites des fonds calés sur Figma (0.51.0, 2026-11-27)

- **neutral.bold en sombre sous AA** : cool-grey.500, `text.inverted` (encre) à 3,7:1 et `icon.inverted` (cool-grey.900) à 2,7:1, sous AA texte et sous AA composant. Touche badge, tag bold, case cochée, snackbar, Button contained neutral. Pistes : neutral.bold sombre à 400 (encre 5,3:1, icône 3,9:1) ou texte blanc sur 500 (3,9:1, insuffisant). Arbitrage Axel.
- **Icônes inversées en sombre** : `icon.inverted` (cool-grey.900) est sous 4,5:1 sur comete, information et blue-grey bold (3,4:1 à 3,6:1) mais au-dessus de 3:1, donc AA composant seulement.
- **neutral.subtlest plus contrasté que neutral.subtle en sombre** : sur surface.default (cool-grey.900), subtlest 600 fait 1,9:1 et subtle 800 fait 1,16:1. L'échelle s'inverse en sombre. À confirmer par Axel.
- ~~**accent.turquoise : subtle et subtlest identiques en clair**~~ : FAIT en 0.51.1, subtle en 200/300/400.
- **icon.accent.turquoise sous 3:1 en clair** (turquoise.600) : 2,5:1 sur blanc, 2,1:1 sur turquoise.subtle (200). Défaut antérieur à 0.51.1. turquoise.700 donnerait 3,2:1 sur 200. Arbitrage Axel.
- ~~Texte sur `bold` en sombre, Button contained, Figma à aligner~~ : FAIT en 0.51.0, sauf neutral (voir ci-dessus).
- ~~DS à adapter au bump 0.45.0~~ : FAIT en DS alpha.203 (session Button). Reste pour 0.51.0 : `generateBrandTheme.ts`, brand bold sombre 500/400/300.

## Suites de `icon.on-comete` et des voiles (2026-11-20)

- ~~**`icon.on-warning` : dérive Figma ↔ repo**~~ : FAIT en 0.33.0, `icon.on-light-surface` (ex `icon.on-warning`) vaut cool-grey.950 partout.
- ~~**comete-icons** : `IconColor` n'a pas de valeur `on-comete`~~ : FAIT, `on-dark-surface` en comete-icons 0.13.0.
- ~~**Cadre « Dark background » de la page Spinner (Figma)**~~ : FAIT, relié à `surface/default` en mode sombre (Axel), `DEPRECATED-background/alpha/default` supprimée.
- ~~**background vs surface**~~ : FAIT, doctrine dans le README et DECISIONS (0.34.0).
- **Lot A** : les descriptions de `blanket`, `surface.mask.*` sont désormais sur main ; retirer du lot A celles des tokens supprimés (`interaction.*`, `alpha.default`, `surface.critical`) et reprendre les chemins `surface.*` (0.34.0).
- **`surface.comete`** : une surface qui porte la marque (navy) est à la frontière de la doctrine (une surface ne porte pas de sens). Tolérée parce que non interactive et sans état ; si un second cas apparaît (surface critical, surface brand), préférer un `background.*.boldest` et ne pas étendre `surface`.
- ~~**`background.default.*`** : nom trompeur depuis la doctrine~~ : FAIT en 0.36.0, `background.field.default` et `surface.inverted`.
- **Badge** (DS) : l'anneau de découpe (`box-shadow`) et la bordure d'AvatarGroup gardent `--surface-default` parce qu'ils imitent la surface sous l'élément. Documenter dans la description de `surface.default`.

## Tokens de composant Banner, Page, SideNav, BottomNav : écarts Figma / code (2026-11-20)

Variables créées dans Figma mais non liées là où Figma et le code divergent. Pour chaque point, Axel tranche lequel fait foi, puis on lie (ou on corrige le code).

- **Banner** : ~~icône warning~~ (Figma lié à `banner/color/warning/icon`, 950 partout), ~~taille d'icône~~ (`banner.size.icon`), apparences `success`, `information` et `discovery` ajoutées (0.33.0), `discovery` fusionné dans `announcement` (0.35.0). Reste : lisibilité de `text.inverted` sur les fonds bold success, information et announcement en sombre à vérifier.
- **PageBar** : fond de la barre compacte posé dans le code, absent de Figma. Variante `compact, leading=none` sans cadre `globalActions`.
- **PageToolbar** : regroupement via `❖ ButtonGroup` lié à `DEPRECATED-button-group/gap/default`. ~~Largeurs de la recherche~~ : `page-toolbar.size.search.{min-width,max-width}` (0.33.0). Recherche liée à `DEPRECATED-text-field/*`.
- **Page** : états chargement, vide et erreur du Body absents de Figma. Fond `background/surface/default` sur la racine Figma, absent du code. Nommage de la gouttière `mobile` / `laptop` (calé sur les breakpoints) à confirmer. Slot `{footer}` lié aux variables distantes `space/150` et `space/075`.
- **SideNav** : fond `surface/elevation/overlay` (Figma) contre `surface/default` (code), bordure `border/default` contre `border/subtle`, ligne de description absente du code, titre de section `xxxs` contre `xxs`, logo 32 contre 40 px : à trancher. Faits en 0.33.0 : indicateur de sélection retiré de Figma, retraits du code reportés dans Figma, item à 32 px (padding-y 4), disabled en opacité, largeur 240 px, en-tête 72 px, opacité 0,5 du pied. Restent : transition `100ms ease` en dur, variables distantes `space/150` et `space/075` sur les Slot, `DEPRECATED-logo/brand/default` sur les logos.
- **BottomNav** : faits en 0.33.0 : padding horizontal 4 px dans Figma, bouton d'action sur `comete.bold`, disabled en opacité seule. Restent : rayon de la barre et home indicator seulement dans Figma, ~~cellule de l'action Figma avec paddings et rayon sans équivalent code~~ (liée à `bottom-nav/spacing/item/padding-y` et `bottom-nav/radius/item` le 2026-11-26), badge sur `-DEPRECATED-badge/*`, ~~QuickActions mélange brand et comete~~ (famille `quick-actions` en 0.47.0). Non liables dans Figma : `size/action/offset`, `size/action/cradle-ring` et les deux `badge-offset` (positions absolues, laissé en l'état par Axel le 2026-11-26).
- ~~**Garde des tokens dépréciés contournée**~~ : FAIT en 0.33.0, `tests/deprecated.test.ts` interdit tout alias d'un token de composant vers un token `$deprecated`.
- **Reliquats Figma relevés le 2026-11-20** :
  - Card : aucune variante bold critical dans Figma (le code l'a, texte en `on-dark-surface`).
  - Switch : Figma pose une icône `icon/on-dark-surface` sur un cadre critical bold, le code n'a pas cette combinaison (pouce blanc, glyphe critical). À aligner.
  - PageToolbar : les variantes avec filtres actifs ont une largeur min de recherche de 120 px dans Figma, 160 px dans le code. Non liée.
  - SideNav : 2 indicateurs de sélection masqués dans d'anciens `Code parts / <Side navigation item>` (suppression refusée par Figma), master de l'indicateur conservé pour cette raison.
  - Banner : en-tête de la frame Parts encore sur `DEPRECATED-icon/accent` et `DEPRECATED-text/accent-inverted`.
  - Button et Tag outlined : variables `*/outlined/*/text/inverted` à revoir (hors fonds critical bold).

## Text accent et link (2026-11-19)

- **Divergence silencieuse Figma / dépôt** : `text/link/*` pointait sur `comete/blue/*` dans Figma alors que le dépôt pointe sur `blue/*` depuis l'origine. Rien ne détecte ce type d'écart. Piste : un script d'audit qui compare les alias des variables Figma `theme` aux `$value` du dépôt (la page Figma « Audit Tokens — CSS vs Figma » est manuelle).
- ~~**Scopes**~~ : audit fait le 2026-11-19 (voir la section suivante).
- **`DEPRECATED-text/accent-inverted`** (Figma seul, purple 50/950) reste lié à 187 nœuds, surtout les en-têtes de pages de documentation. À remplacer par `text/inverted` ou un token dédié, puis supprimer.
- **`text.accent.*.hovered/pressed`** : lus par `button.color.{link,link-subtle}.accent-*` depuis 0.27.1. Le Button du DS ne propose pas encore les couleurs accent (ni brand), donc toujours aucun rendu côté code.
- **Button `outlined` et `subtle`** : aucune couleur n'a de `text.hovered/pressed` (l'état passe par le fond). Si le texte doit aussi changer au survol, il faut créer `button.color.{outlined,subtle}.<couleur>.text.{hovered,pressed}` (décision en attente).
- ~~**Button `link` subtle / subtlest**~~ : `hovered` et `pressed` alignés sur Figma (0.35.0).
- ~~**`text.link.*`**~~ : déprécié (0.38.0). Plus lu par aucun composant du DS (alpha.197). **Reste** : recenser les usages dans les apps consommatrices, puis supprimer (dépôt et Figma, avec les variables `-DEPRECATED-button/color/link/*` et `-DEPRECATED-badge/color/primary-inverted/*` qui l'aliasent encore).

## Audit des variables Figma : scopes, publication, code syntax (2026-11-19)

Corrigé dans Figma (hors collections DEPRECATED) :

- **207 scopes harmonisés** sur la règle majoritaire de chaque groupe : primitives couleur `FRAME_FILL, SHAPE_FILL` (lime, teal, turquoise, magenta, alpha étaient en `ALL_SCOPES`), `background`/`blanket`/`interaction` `FRAME_FILL, SHAPE_FILL`, `border` `FRAME_FILL, SHAPE_FILL, STROKE_COLOR`, `icon` `SHAPE_FILL`, `text` `TEXT_FILL`, `control` par usage (`WIDTH_HEIGHT`, `GAP`, `CORNER_RADIUS`), `size700`/`space700` alignés. Les variables sans propriété Figma liable (`z-index`, `duration`, `easing`, `shadow`, `elevation`) passent en scope vide pour ne plus polluer les sélecteurs. Composants : `avatar/…/text` `TEXT_FILL`, `autosave-indicator/…/icon` `SHAPE_FILL`.
- **Code syntax WEB posée sur 618 variables**, chacune vérifiée contre le CSS généré. Aucune valeur existante n'était fausse.
- **6 orphelines renommées `DEPRECATED-`** : `border/{success,critical,warning,information,accent}` et `icon/accent` (sans équivalent CSS, lues seulement par des variables DEPRECATED).

Reste ouvert :

- **Exceptions de scope conservées (à revoir)** :
  - `cool-grey/950` et `white/100` (primitives) acceptent aussi `TEXT_FILL`, seules primitives dans ce cas. Une primitive ne devrait pas être proposée pour du texte, le texte passe par `text/*`.
  - `text/default/*`, `text/link/*` et `text/on-light-surface` acceptent aussi `SHAPE_FILL` (soulignement du lien, pictos dessinés en vecteur ?). Les autres `text/*` sont en `TEXT_FILL` seul.
  - À trancher : supprimer ces exceptions, ou les documenter dans la `description` des variables.
- ~~**Publication**~~ : FAIT 2026-11-19. `DEPRECATED-components` et les 20 `DEPRECATED-*` de `semantics` masqués (remplacement par des tokens de composant au cas par cas). `comete/blue/*` (aliasés par 3 à 18 variables du thème) et `logo/comete/*` (78 à 193 nœuds du Logo, 2 alias spinner) publiés. `yellow-DEPRECATED/*` (base/color, 11 variables) supprimé le 2026-11-20 : aucun alias ni nœud lié dans le fichier (vérifié via l'API REST). Les fichiers consommateurs n'ont pas pu être vérifiés (API d'analytics de bibliothèque refusée, plan sans accès) : une liaison éventuelle y sera détachée à la mise à jour de la librairie. Vérifier après publication de la librairie qu'aucun fichier consommateur ne perd de liaison.
- **Présents dans le CSS, absents de Figma** :
  - ~~consommés : `logo-comete-inverted`, `logo-comete-subtle-inverted`, `text-subtle-inverted`~~ créés dans Figma le 2026-11-20 (`semantics`, masqués à la publication, description « code uniquement »). `logo/comete/inverted` avait été supprimée de Figma alors que 69 vecteurs (parts internes du Logo, SideNav) y étaient encore liés : ils sont rebranchés sur la nouvelle variable. Le suffixe inverted (`_LogoEntitySuffix`) passe sur `logo/comete/subtle-inverted`, comme dans comete-logos.
  - **Apparence inverted du logo dans Figma** : les parts `_LogoEntity*` ont une variante inverted, mais les composants publiés `❖ Logo / Light` et `❖ Logo / Dark` n'exposent que brand et neutral. Règle retenue : poser `❖ Logo / Dark` sur une surface sombre. Les parts inverted restent utilisées par d'anciennes instances (pages Logo et SideNav, stickers) : à nettoyer ou à supprimer avec elles.
  - ~~non consommés : `text-subtlest-inverted`, `logo-comete-subtlest`~~ supprimés en 0.30.1 (2026-11-20).
  - incohérence : en sombre, `logo.comete.subtle-inverted` = cool-grey.600 mais `text.subtle-inverted` = cool-grey.700.
  - ~~polices `outfit`, `poppins`, `satoshi`, `space-grotesk`, `urbanist`~~ supprimées en 0.29.0.
- ~~**Présent dans Figma, absent du dépôt** : `font-family/noto-sans-mono`~~ ajouté en 0.29.0, `font-family.code` l'aliase.
- **Polices sans repli** : `--font-family-primary` vaut `Noto Sans` et `--font-family-code` `Noto Sans Mono`, sans famille générique. Si l'application ne charge pas la police, le navigateur retombe sur sa police par défaut (souvent serif). Les composants doivent ajouter le repli (`var(--font-family-code), monospace`), et chaque application doit charger Noto Sans et Noto Sans Mono.
- **Collection `component`** : mode unique nommé « Mode 1 » (cosmétique).

## Tokens de surface et dérive Figma ↔ repo sur comete / brand (2026-11-19)

Relevé pendant l'alignement `brand` = `comete` (0.26.0). À traiter dans le chantier
« descriptions » (lot A, surfaces, et lot C, brand / comete).

- **Surfaces** (signalé par Axel) : ~~`surface.critical` doublon de `overlay.critical`, hiérarchie
  à plat contre `elevation`~~ réglé en 0.34.0 (`surface.*` aplati, `critical` supprimé). Restent :
  `overlay.default` et `raise.default` valent tous deux `white.100` en clair (distinguer par
  l'ombre, ou fusionner) ; ~~`overlay.warning` pointe sur `yellow.50` dans le repo et `orange/50`
  dans Figma~~ réglé en 0.41.0 (orange) ; Figma porte encore `DEPRECATED-background/surface/comete` et
  `DEPRECATED-background/surface/elevation/overlay/accent` (à supprimer avec leurs instances).
- ~~**Valeurs Figma ≠ repo sur `comete` / `brand`**~~ fait en 0.27.0 (2026-11-19) : Figma
  réaligné sur le code (`bold`, `subtlest` des deux familles), `logo/comete/default`
  sombre passé à blanc dans le code, `border/brand` sans suffixe déprécié dans Figma.
- **Collection Figma `semantics`** (ex-`theme`) sans code syntax WEB : à poser lors de la
  synchro des descriptions.
- **`BottomNav.Action` consomme `background-brand-bold`** (charte client) alors que c'est
  un contrôle : l'ADR 0001 réserve `brand` aux surfaces ambiantes. Passer sur
  `comete.bold`. Côté DS.

## Tokens `text-subtle-inverted` / `text-subtlest-inverted` (2026-10-21)

- **Accessibilité — `text-subtlest-inverted` (cool-grey.500, #6f8488)** : contraste ~3,7 à 4,3:1 sur les surfaces inversées testées (cool-grey.950, surface dark) et ~3,9:1 sur blanc en dark. Sous le seuil AA 4,5:1 pour le petit texte. À réserver au texte large ou secondaire (même réserve que le `subtlest` non inversé), ne pas l'utiliser pour du corps de texte.
- **Incohérence de primitive** : en thème clair, `text.inverted` pointe sur `white.100` alors que ses variantes `subtle/subtlest-inverted` pointent sur `cool-grey.*`. Mélange de familles (white vs cool-grey) volontaire (suit l'échelle du thème opposé) mais à valider côté design si une teinte 100 % neutre blanche est attendue.
- ~~`text-subtlest-inverted`~~ supprimé en 0.30.1. `text-subtle-inverted` reste réservé au code (story Welcome).
- **Tokens non consommés** : aucun composant du DS n'utilise encore ces deux tokens. Risque de tokens morts tant qu'ils ne sont pas câblés (ex. texte secondaire sur Banner/Tooltip/surfaces bold). À adopter ou documenter l'usage cible.
- **Publication** : changement non commité et non publié (en attente de « livre »). Nécessitera bump de version tokens + tag, puis bump de la dép dans le DS (root + storybook) pour être exploitable.

## Changements de thème Figma répercutés dans le repo — FAIT 2026-11-09

- ~~Ramp dark `background/neutral/subtlest` 700/800/900~~ fait.
- ~~Tokens texte hover/press~~ fait, mais via **restructuration en groupes**
  `text.<couleur>.{default,hovered,pressed}` (CASSANT, renomme `--text-<couleur>` en
  `--text-<couleur>-default`). Couvre comete/success/critical/warning/information +
  subtle/subtlest.

### À réconcilier (divergences relevées pendant le miroir)

- ~~**`warning` : `yellow` (repo historique) vs `orange` (Figma).**~~ FAIT 0.41.0
  (2026-11-25) : toute la famille warning passe en `orange`, comme Figma (décision d'Axel).
  Reste : en sombre, `text.warning.default` sur `background.warning.subtlest` ne fait que
  3,3:1 (3,0:1 avant), sous le 4,5:1 du texte courant.
- **`text.brand` non restructuré.** Figma l'a groupé (default/hovered/pressed) avec
  des valeurs qui divergent du repo (brand/default Figma = `comete.blue.700` vs repo
  `comete.blue.900`). Laissé tel quel car c'est la couleur cliente runtime
  (BrandProvider) et le bouton ne l'utilise pas. À traiter séparément.

### Propagation DS requise (CASSANT)

Le renommage `--text-<couleur>` → `--text-<couleur>-default` casse le DS et les
apps qui consomment `--text-comete`, `--text-subtle`, `--text-subtlest`,
`--text-success`, `--text-critical`, `--text-warning`, `--text-information`. À mettre
à jour (DS `src/**` + storybook), puis bump de la dep tokens. Ensuite seulement,
faire consommer `--button-*` par `Button.module.css`.

## Audit des variables de composants DEPRECATED (2026-11-09)

Audit lecture seule des variables Figma (fichier DS `YO9cW75K8aLcM5BbojZAqB`),
en vue de réintroduire une couche de tokens de composants propre demandée par
les développeurs. Aucune écriture effectuée.

### Constat global

- Une collection Figma dédiée **`DEPRECATED-components`** contient **865
  variables** (718 COLOR, 147 FLOAT), réparties en **36 groupes de composants**
  (tag 269, button 208, button-square 45, badge 37, calendar 29, avatar 27,
  menu 24, checkbox 22, radio 20, section-message 16, snackbar 16, tabs 16,
  text-field 15, select 14, toggle-button 14, card 13, spinner 12, focus-ring 11,
  logo 10, modal-dialog 8, autosave-indicator 7, informative-state 6, code 5,
  slot 3, breadcrumbs 3, scrollbar 2, popup 2, page 2, media-picker 2, et une
  dizaine de groupes à 1).
- Côté code, le repo n'a **aucune couche composant** ni aucune variable de
  composant livrée dans le CSS. Les développeurs ne disposent donc d'aucun token
  de composant aujourd'hui. La demande revient à **créer une couche neuve**, pas
  à republier l'existant.

### Pourquoi elles ont été abandonnées (causes racines)

1. **Mono-mode `tokens` (pas de light/dark).** La collection n'a qu'un seul
   mode, elle ne peut physiquement pas porter le thème clair/sombre. C'est la
   raison de fond de l'abandon.
2. **Alias vers les primitives, pas vers la couche sémantique.** Sur 865
   variables, seules **2** pointent vers `theme`. Les autres résolvent vers
   `base/color` (492), `base/comete` (183, ex-`base/brand`), `base/sizing` (147). Elles
   court-circuitent la couche sémantique (`background/*`, `text/*`, `border/*`,
   `icon/*`), d'où double maintenance et theming impossible.

### Invalides

- **41 alias cassés** (référence vers une variable supprimée), concentrés sur
  les états de focus : tag 20, button 16, button-square 3, avatar 1,
  focus-ring 1 (essentiellement `.../border/focused`).
- **3 alias transitant par une variable deprecated** avant de retomber sur une
  primitive (checkbox / radio / text-field `background/default`).
- **Incohérence de nommage** : préfixe `-DEPRECATED-` (tiret initial : button,
  avatar, badge, blanket, breadcrumbs, autosave-indicator) vs `DEPRECATED-`
  (le reste).

### Obsolètes (groupe sans composant DS correspondant)

- `slot`, `media-picker`, `button-square` (pas de
  composant `ButtonSquare`, fonction reprise par Button/IconTile), `scrollbar`
  (renommé `ScrollArea`). À confirmer avant suppression définitive.
- `autosave-indicator` : FAIT 2026-11-18, recréé en couche composant (le
  composant existe dans Figma, pas encore dans le DS).

### Avancement de la couche composant (2026-11-18)

- Faits : `button`, `spinner`, `avatar`, `avatar-group`, `autosave-indicator` (nommage par catégorie depuis le 2026-11-19).
- Disabled en opacité : 24 composants du DS restent sur les couleurs `*-disabled` (73 usages), à migrer un par un. Les tokens sémantiques `background-disabled-default`, `text-disabled`, `border-disabled`, `icon-disabled` sont dépréciés depuis 0.24.1 : les supprimer (version cassante) quand le DS n'en lit plus aucun. Deprecated
  correspondantes supprimées de Figma (`DEPRECATED-components` : 819 restantes).
- Le ❖ AutosaveIndicator Figma garde des variables `DEPRECATED-tag/*` sur son
  item (coins, contour masqué, tailles du Slot) : à nettoyer avec la couche `tag`.
- `avatar-group.spacing.overlap.*` est en valeur brute négative, sans lien avec l'échelle `Space*` : si l'échelle change, le chevauchement ne suit pas. À reconsidérer si Style Dictionary reçoit un transform de calcul (ex. `calc(-1 * var(--space100))`), Figma restant limité à une valeur brute.
- Le ❖ Avatar Figma garde `DEPRECATED-badge/*` (badges) et
  `DEPRECATED-focus-ring/*` (anneau de focus) : à traiter avec ces couches.

### Manquantes (composant DS existant, zéro token)

- Sans tokens de couleur alors qu'ils en auraient besoin : Accordion, Banner,
  BottomNav, Drawer, Divider, Field / InputContainer, Hero, IconTile, List,
  Popover, ProgressBar, ProgressIndicator, ~~QuickActions~~ (famille `quick-actions-menu` depuis 0.48.0), SearchField, SideNav,
  Skeleton, Spotlight, Stepper, Switch, Table, TimePicker, DatePicker,
  (AvatarGroup fait le 2026-11-19 : `border-width` et `spacing.overlap`.)
- Légitimement sans tokens de couleur (primitives de layout) : Bleed, Cluster,
  Grid, Stack.

### Deprecated résiduelles hors collection composants

- **`theme` (9)** : `DEPRECATED-text/accent-inverted`, `DEPRECATED-border/day`,
  `DEPRECATED-border/night`, `DEPRECATED-background/surface/elevation/overlay/accent`,
  `DEPRECATED-skeleton/default`, `DEPRECATED-skeleton/subtle`,
  `DEPRECATED-text/day`, `DEPRECATED-text/night`,
  `DEPRECATED-background/surface/comete`. Celles-ci portent bien light/dark.
  Note : `skeleton/*` est deprecated mais le composant `Skeleton` existe
  toujours (à re-sémantiser, pas juste supprimer).
- **`base/typography` (1)** : `font-family/poppins-DEPRECATED` = valeur brute
  « Poppins », police abandonnée.

### Cible proposée (à valider avant toute écriture)

- Nouvelle couche composant **bi-mode light/dark**, aliasant la **couche
  sémantique `theme`** (et `base/control` / `base/sizing` pour les dimensions),
  jamais les primitives directement.
- Nommage propre `component/<composant>/<partie>/<variante>/<état>`, sans
  préfixe DEPRECATED ni tiret initial.
- Miroir côté repo : nouvelle source `tokens/component/<composant>/tokens.json`
  (format W3C, références vers les tokens de thème) compilée par Style
  Dictionary en variables CSS `--<composant>-...` avec light/dark hérité.
- Après migration : corriger ou abandonner les 41 alias cassés, supprimer la
  collection `DEPRECATED-components`, trancher le sort des obsolètes et des
  résiduelles `theme`/`typography`.

### Décisions requises avant exécution

1. Périmètre initial : les 36 groupes d'un coup, ou le sous-ensemble prioritaire
   réellement demandé par les développeurs ?
2. Réutiliser les 824 mappings valides comme base (renommage + re-pointage des
   primitives vers la couche sémantique) ou repartir de zéro ?
3. Portée : couleur seule, ou aussi dimensions / radius / typographie par
   composant ?

## Famille `illustration` (2026-12-04)

- **Non livrée** : sources, build et version 0.70.0 prêts dans la copie de travail `comete-design-tokens-illustration` (branche `feat/illustration-tokens`), rien de commité.
- **Variables Figma** : à publier depuis le fichier Comète pour que les illustrations puissent s'y relier.
- **Contrastes non déclarés** : les surfaces de la famille ne déclarent pas de paires. Les ondes sur l'écran et le symbole sur le badge mériteraient un seuil de 3 pour 1.
- **Liste blanche du build** : un composant absent de `COMPONENTS` dans `build.ts` sort dans `TOKENS.md` et `tokens.flat.json` mais pas dans le CSS, sans erreur. À garder par un test.

## Surfaces : écart entre Figma et les tokens (2026-12-04)

Figma fait foi (Axel). Neuf valeurs diffèrent. Alignement essayé puis retiré : il fait tomber 12 paires de contraste sous leur seuil en sombre, ce qui demande un arbitrage.

| Token | Tokens 0.69.0 | Figma |
|---|---|---|
| `surface.inverted` (clair) | `cool-grey.950` | `dark-grey.solid.400` |
| `surface.default` (sombre) | `dark-grey.solid.100` | `dark-grey.solid.300` |
| `surface.sunken.default` (sombre) | `dark-grey.solid.50` | `dark-grey.solid.200` |
| `surface.raise.default` (sombre) | `dark-grey.solid.300` | `grey.solid.900` |
| `surface.raise.hovered` (sombre) | `dark-grey.solid.400` | `grey.solid.800` |
| `surface.raise.pressed` (sombre) | `dark-grey.solid.500` | `grey.solid.700` |
| `surface.overlay.default` (sombre) | `dark-grey.solid.300` | `grey.solid.950` |

- `surface.sunken.hovered` et `pressed` n'existent pas dans Figma. Avec le nouveau repos, l'état pressé actuel vaudrait le repos : il faut deux valeurs, à décider.
- Paires en échec après alignement, surtout sur `surface.raise` : `text.default.subtle`, `text.critical.bold`, `text.comete.primary.bold`, `text.information.bold`, `text.success.bold`, `icon.neutral.subtle`, `icon.critical`, `icon.information`, `icon.success`, et `text.default.subtlest` sur `surface.sunken`.

## 2026-12-04 : suites de `surface.mask` sombre (0.70.0)

- [ ] `blanket.*` pointe sur `surface.mask.*` (dans le code comme dans Figma) : en thème sombre, le voile plein écran sous Drawer, ModalDialog, QuickActionsMenu et Spotlight devient un voile clair translucide. À contrôler visuellement dans Storybook après la montée de version du design system.
- [ ] Aucun test de contraste ne couvre un contenu posé sur `surface.mask` (spinner, texte de chargement) : à ajouter si un tel contenu existe.

## 2026-12-04 : suites des surfaces sombres (0.71.0)

- [ ] `text.default.subtlest.default` sur `surface.sunken.default` passe sous le seuil en sombre aussi (déjà le cas en clair). Accepté dans la liste de référence.
- [ ] `surface.raise` sombre pointe sur la rampe `grey` du thème clair (`950`, `900`, `800`), pas sur `dark-grey`. Choix de Figma, à garder en tête si la rampe `grey` bouge.
- [ ] Hiérarchie sombre : `surface.overlay` (`200`) et `surface.sunken` (`100`) sont plus foncés que `surface.default` (`300`). L’élévation ne se lit plus par la clarté, seulement par l’ombre.
- [ ] Aucun contrôle visuel des composants en sombre après ce changement (Storybook).
- [ ] InputContainer du design system lisait `surface.sunken.hovered` au survol : remplacé par `surface.sunken.default`. Un champ survolé mériterait un token `background.field.hovered`, à décider (Axel).
- [ ] `docs/inventaire-tokens.md` cite encore `surface.sunken.hovered` et `pressed` : inventaire daté, non régénéré.

## 2026-12-04 : thème posé sur un bloc (recommandation, en attente d’Axel)

- [x] Tokens de composant émis sous `[data-theme], :root` (0.73.0) : un bloc thémé recalcule ses couleurs de composant.
- [x] Sémantique clair émis sous `[data-theme="light"], :root` (0.73.0) : un bloc clair dans une page sombre repasse en clair.
- [x] Test de garde sur les sélecteurs du CSS généré (`tests/build.test.ts`, 0.73.0). Story de thème imbriqué côté design system : voir son `TODO.md`.
- [ ] Les consommateurs qui lisent le CSS par motif (`:root {`, première occurrence de `[data-theme="dark"]`) restent compatibles parce que `:root` est gardé en dernier dans les listes de sélecteurs : ne pas changer cet ordre sans les vérifier (design system : explorateur de tokens, `cssTokens.testUtils.ts`).
- [ ] Une surcharge posée sur `:root` seul par une application (couleur de marque par exemple) est écrasée dans un bloc `[data-theme]`, qui redéclare tout le sémantique : la surcharge doit viser les mêmes sélecteurs.
- [ ] Contrôle en navigateur fait dans Chromium seulement (trois cas de racine, blocs imbriqués), pas dans Safari ni Firefox.
- [ ] Pastilles de résultat : `icon.on-dark-surface` (blanc) sur `background.critical.bold.default` n’est pas couvert par un test de contraste propre aux illustrations.
