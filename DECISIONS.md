# Décisions — comete-design-tokens

> Journal des décisions (date, décision, contexte / raison).

## 2026-12-24 — Button link sur fond fixe, gap du Banner (0.106.0)

- **Décision** (Axel) : le bouton `link` gagne les couleurs `on-dark-surface` et `on-light-surface` (`button.color.link.on-{dark,light}-surface.text.{default,hovered,pressed}`). Elles aliasent `text.on-{dark,light}-surface.neutral.boldest.*` et ne changent pas avec le thème.
- **Raison** : sur un fond de couleur fixe (Banner, Card bold, image), `inverted` et `neutral` suivent le thème et deviennent illisibles en sombre. Surcharger le bouton dans chaque composant conteneur dupliquerait la règle. Approche retenue après comparaison du marché : couleur statique portée par le bouton (Spectrum `staticColor`, Primer `onEmphasis`, Fluent `StaticInverted`), même vocabulaire que les couleurs `on-*-surface` d’Icon. Première version limitée à `link`.
- **Banner** : `banner.spacing.gap` passe de `{Space150}` à `{Space100}`, reprise de la variable Figma modifiée par Axel.

## 2026-12-19 — List : famille list (0.105.0)

- **Décision** (Axel, « traite tout », audit de List face aux DS du marché) : famille `list.*` de 44 tokens, lue par `List` et `ListView` du DS, pour que la page ❖ List puisse passer « Ready for dev ».
- Enfants : `box` (liste encadrée), `divider`, `head` (titre de section), `icon`, `item` (ligne), `overline`, `secondary`, `secondary-action`, `skeleton`, `state` (vide, erreur), `text`, `trailing`. Densités `default` et `dense` sur les marges et la hauteur des lignes et du titre.
- Valeurs reprises du code (rendu inchangé). L’anneau de focus aliase `background.focused.default`, comme le code.
- Famille ajoutée à `COMPLIANT` de `tests/component-naming.test.ts`.

## 2026-12-19 — IconTile : famille icon-tile (0.104.0)

- **Décision** (Axel, 2026-12-19) : famille `icon-tile.*` de 34 tokens, sur le modèle d’Avatar. Fond `*.subtlest.default` et icône du même rôle pour chacune des 12 apparences, côté de tuile et taille d’icône par taille, arrondi carré et rond.
- **Tailles d’icône** 16, 20, 24 et 28 (Size200 à Size350) pour les tuiles de 24, 32, 40 et 48, identiques dans Figma et dans le code. Figma posait 14, 18, 24 et 26 avec marge, sans variable, et le code 16, 20, 24 et 24.
- Famille ajoutée à `COMPLIANT` de `tests/component-naming.test.ts`.

## 2026-12-19 — DropIndicator : famille drop-indicator (0.103.0)

- **Décision** (Axel) : famille `drop-indicator` pour que la page ❖ DropIndicator puisse passer
  « Ready for dev ». `drop-indicator.color.default` aliase `border.selected.default` (couleur que lit
  déjà le code, sa description cite DropIndicator), et non `border.focused.default`, réservé au focus
  clavier, que Figma utilisait par la variable `DEPRECATED-drop-indicator/color/default`.
- `drop-indicator.size.thickness` aliase `border-width.selected`, `size.cap` (pastille ronde)
  `Size075`, `size.angle` (triangle rentrant) `Size050`.

## 2026-12-19 — Card : surface de la carte outlined, contrastes, sélection (0.100.0)

- **Décision** (Axel, « traite tout » après l’audit de Card du 2026-12-18) : la carte outlined reçoit une surface opaque, `card.color.outlined.surface.default` (alias `surface.default`), avec ses états `hovered` et `pressed` (alias `surface.raise.hovered` et `.pressed`, `surface.default` n’ayant pas d’états). Elle réagit par sa surface, comme les trois autres apparences. `card.elevation.outlined.hovered` et `.pressed` sont dépréciés.
- **Choix de Claude, à valider par Axel** :
  - `card.color.outlined.warning.border` et `card.color.outlined.accent.turquoise.border` pointent sur des primitives (`orange.700`, `turquoise.700`) : `border.warning.bold` et `border.accent.turquoise.bold` sont sous 3:1 en clair, et aucun sémantique de bordure n’atteint 3:1 dans les deux thèmes. Les sémantiques ne sont pas modifiés (ils servent aussi à Tag, Bleed et Button).
  - Fonds survolés et pressés des cartes bold (hors `brand`, `warning`, `accent.turquoise`) sur les primitives des valeurs claires : ils foncent dans les deux thèmes. Les sémantiques `background.*.bold.hovered` s’éclaircissent en sombre sous un texte blanc, d’où 21 paires sous le seuil retirées de `tests/contrast.baseline.json`.
  - `card.color.border.selected` passe de `border.selected.default` (2,96:1 sur blanc) à `border.comete.primary.bold`.
  - `card.color.raised.border` passe de `border.surface.raise` (invisible en sombre) à `border.neutral.subtlest` (même valeur en clair).
  - `card.color.subtle.<couleur>.border` (12 tokens) : contour discret de la carte subtle, alias `border.<rôle>.subtle`, prévu par sa description pour un encart teinté.
  - `card.drag-handle.size.target` (24 px) et `card.selection-indicator.spacing.offset` (enfant `selection-indicator` déclaré dans le test de nommage). La case de sélection lit les tokens `checkbox.*`.

## 2026-12-18 — SideNav et PageToolbar : bouton de bascule du rail, recherche à 120 (0.99.0)

- **Décision** (Axel) : la largeur minimale de la recherche de la PageToolbar passe à 120 px (`page-toolbar.size.search.min-width`), alignée sur Figma.
- **Décision** (Axel, « le rail doit utiliser un token de side-nav ») : `side-nav.size.header.toggle` sert à centrer le bouton de bascule de l’en-tête dans le rail. Le bouton est un `Button` du DS en densité default : le token aliase `Control.Height.Default` pour suivre sa hauteur.
- **Décision** (Axel, Figma modifié le 2026-12-18) : marge basse de l’en-tête de la SideNav (`side-nav.spacing.header.padding-bottom`) passée de `Space100` à `Space200`.

## 2026-12-18 — Kbd : famille kbd (0.98.0)

- **Décision** (Axel, aspect validé dans Figma le 2026-12-18, « créé les tokens ») : famille `kbd.*` de 10 tokens pour la touche clavier Kbd. Fond `surface.raise`, contour `border.neutral.bold`, texte `text.neutral.boldest`.
- Relief par un contour du bas plus épais (`kbd.border-width.bottom`, primitive), au lieu de `border-width.selected` qui sert à la sélection.
- Largeur minimale par taille (s, m, l) pour qu’une touche d’un caractère ne soit pas plus étroite que haute.

## 2026-12-18 — Figma : remplaçants de `text/link/default` et `icon/accent`

- **Décision** (Axel) : dans Figma, `DEPRECATED-text/link/default` est remplacé par
  `text/information/subtle/default` et `DEPRECATED-icon/accent` par `icon/accent/purple`.
  `DEPRECATED-text/accent-inverted`, sans usage restant, est supprimée.
- Les calques et les 4 alias de `DEPRECATED-components` (lien du Button, discovery du
  SectionMessage, accents du Tag) sont reliés, puis les 3 variables supprimées. Le fichier entier a
  été vérifié par l'API REST avant la suppression.

## 2026-12-19 — Divider subtle sur border.neutral.subtle (0.101.0)

- **Décision** (Axel) : `divider.color.subtle` aliase `border.neutral.subtle` au lieu de
  `border.neutral.subtlest`. Le trait subtlest était presque invisible sur une surface claire,
  surtout en vertical. Figma a été modifié de la même façon par Axel.

## 2026-12-18 — Divider : famille divider (0.97.0)

- **Décision** (Axel) : famille `divider` pour que la page ❖ Divider puisse passer « Ready for
  dev ». `divider.color.subtle` (apparence par défaut) et `divider.color.bold` aliasent
  `border.neutral.subtlest` et `border.neutral.bold`, `divider.size.thickness` aliase
  `border-width.default`, `divider.spacing.margin` aliase `Space050`.
- Figma suit le code : le ❖ Divider prend les deux apparences, `subtle` par défaut (il n'avait que le
  trait `border/neutral/bold`).




## 2026-12-18 — Contrôle de la code syntax WEB, version de TOKENS.md

- **Décision** (Axel) : `pnpm figma:descriptions report` contrôle la code syntax WEB des variables
  Figma. Échec si une variable n'en a pas, si elle n'a pas la forme `var(--nom)`, si elle vise un
  token inconnu, ou si un token actif n'a pas de variable (hors `popover.elevation` et
  `quick-actions-menu.item.elevation`, styles d'effet dans Figma). Les variables liées à un token
  déprécié sont signalées sans bloquer. Les collections dont le nom commence par `_` sont ignorées.
- **Version de TOKENS.md** : conservée dans le titre. Elle est écrite par le build depuis
  `package.json`, la CI refuse un `build/` commité obsolète et la publication reconstruit. Un test
  vérifie en plus que le titre porte la version du paquet.

**Contexte / raison** : sans Code Connect (plan Figma ni Organization ni Enterprise), la code
syntax est le seul lien entre une variable Figma et son token pour le développeur (Dev Mode, MCP).
Audit du jour : aucune variable active sans code syntax. Un faux écart de version de TOKENS.md
venait d'une réinstallation pendant la lecture, pas du build.

## 2026-12-18 — Code : famille code, fragment cliquable (0.96.0)

- **Décision** (Axel, arbitrage du 2026-12-18) : famille `code.*` de 10 tokens, alias de tokens existants. Remplace les variables Figma `DEPRECATED-code/*`.
- Fond au repos inchangé (`background.neutral.subtle`), discret sur blanc : la police mono signale le code.
- Code devient cliquable quand une action est fournie (insérer une rubrique dans une formule) : survol et clic sur `background.neutral.subtle.*`, fragment actif sur la famille `selected` (`background.selected.subtle.*`, `text.selected.default`) comme List et Calendar. Focus par FocusRing, désactivé par opacité, sans token.
- Pas de token de taille de texte : Code reprend la taille du texte qui l’entoure.

## 2026-12-18 — Checkbox : famille checkbox, contraste en thème sombre (0.95.0)

- **Décision** (Axel, « traite les 18 points », choix validés le 2026-12-18) : famille `checkbox.*` de 36 tokens, alias de tokens existants, posée d’abord dans Figma pour validation.
- Contour de la case vide sur `icon.neutral.subtle`, `bold` et `boldest` (repos, survol, clic) : seul gris à 3:1 au moins sur toutes les surfaces dans les deux thèmes. L’ancien contour (`background.neutral.bold.default`) tombait à 2,3:1 dans les calques sombres. Mélange icône et bordure assumé (Axel).
- Case cochée sur la famille `selected` (`background.selected.bold.*`), comme Switch et Calendar, et non plus sur `information` ni `comete`.
- Case cochée en erreur sur `background.critical.bold.*` (Axel préfère bold à boldest), coche en `icon.on-dark-surface` (`checkbox.mark.color.invalid`) pour rester lisible sur le rouge en sombre. Limite : le rouge plein fait 2,75:1 sur une surface de calque sombre.
- Densités compact, default, touch : case 16, 16, 20, zone 20, 24, 48, halo 24, 32, 40.

## 2026-12-18 — Calendar : la TimeList suit ListItem (0.94.0)

- **Décision** (Axel) : dans Figma, la TimeList est composée de ❖ List et `<ListItem>` (sélection en fond léger, texte 16 px, lignes de 40 px), et non plus du sous-composant d’option de Select. Les créneaux lisent les tokens sémantiques de List.
- Les 8 tokens `calendar.time.option.*` (choix plein, rayon, hauteur et marges d’une option) sont supprimés, sans dépréciation préalable : seul le DS les lisait et il passe sur ListItem dans la même livraison.
- Créés avec l’accord d’Axel : `calendar.time.spacing.padding-x` et `padding-y`, marge de la liste autour des créneaux (Figma liait cette marge aux tokens d’option).
- `calendar.time.size.max-height` garde 240 px (Axel) : la liste reste à la hauteur d’un Calendar posé à côté.

## 2026-12-18 — Calendar : numéro clair sur la pastille du jour choisi (0.93.0)

- **Décision** (Axel, option C de la frame de démonstration) : la pastille du jour courant choisi reste `background.comete.primary.bold.default`, même bleu dans les deux thèmes, et son numéro passe sur un token créé avec son accord, `calendar.today.color.text-selected` (`text.on-dark-surface.neutral.boldest.default`).
- **Pourquoi** : en sombre, le texte de la sélection (sombre) n’atteignait que 2,7:1 sur cette pastille. `icon.selected` en pastille corrigeait le sombre mais tombait à 4,0:1 en clair, rendait la pastille presque invisible en sombre (1,2:1) et faisait d’un token d’icône un fond. Avec C, le numéro atteint 5,3:1 dans les deux thèmes.

## 2026-12-18 — Calendar : suppression des tokens de la barre et du fond de semaine (0.92.0)

- **Décision** (Axel) : `calendar.today.size.indicator` et `calendar.week.color.background.current`, dépréciés en 0.90.0 et 0.91.0, sont supprimés avec leurs variables Figma. Ni le DS (depuis alpha.274), ni un autre dépôt, ni un nœud Figma ne les lisait.

## 2026-12-18 — Calendar : jour courant en pastille (0.90.0)

- **Décision** (Axel, ajustements Figma du 2026-12-18) : le jour courant est marqué par une pastille ronde derrière son numéro, en graisse normale, au lieu d’un contour. La semaine en cours prend la même pastille sur son numéro, la barre verticale disparaît.
- `calendar.today.color.indicator` passe sur `background.neutral.subtle.default`. Deux tokens créés avec l’accord d’Axel : `indicator-selected` (`background.comete.primary.bold.default`, jour courant choisi ou borne de plage) et `indicator-range` (`background.information.subtle.default`, jour courant dans une plage).
- `calendar.today.size.indicator` déprécié, sans remplaçant (plus de barre verticale). En 0.91.0, `calendar.week.color.background.current` aussi : dans Figma, la ligne de la semaine en cours n’a plus de fond.
- Écart signalé : en sombre, le texte de la date choisie sur `indicator-selected` reste sous 4,5:1 (TODO).

## 2026-12-17 — Calendar : choix plein, jour courant neutre, densité touch (0.89.0)

- **Décision** (Axel, recommandations du rapport Calendar) :
  - date, mois, année ou semaine choisie en fond plein (`background.selected.bold`, texte `text.inverted.boldest`), comme Material, Atlassian, Spectrum et Carbon. Une date seule ne paraît plus moins choisie qu’une borne de plage ;
  - dates du mois en `text.neutral.boldest` : les dates hors du mois, en `text.neutral.subtlest`, s’en détachent nettement (elles étaient presque de la même teinte que `subtle`) ;
  - jour courant marqué par un contour neutre (`border.neutral.boldest`) et non plus par la couleur de la sélection, comme Material et Fluent. Le repère de la semaine en cours suit ;
  - `calendar.cell.size.touch` (48 px) pour la densité touch, au niveau des cibles tactiles d’iOS (44) et d’Android (48).
- Les noms des tokens `today.*` sont gardés, seules leurs cibles et descriptions changent.

## 2026-12-17 — famille `calendar` (0.88.0)

- **Décision** (Axel, « créé ses tokens ») : 34 tokens `calendar.*` couvrent conteneur, en-tête, jours de la semaine, cellules (taille, rayon, états), jour courant, semaine en cours, double calendrier et liste horaire.
- **Sélection sur la famille `selected`**, comme Figma : cellule choisie en `background.selected.subtle` et `text.selected`, bornes de plage en `background.selected.bold`, intervalle en `background.selected.subtle`. Le code détournait `border.comete.primary.bold` (un token de bordure) pour le fond des bornes, et `text.information.bold` (un rôle de statut) pour le texte choisi. Rendu légèrement changé : bornes un peu plus sombres en clair, plus claires en sombre, intervalle plus clair.
- **Jour courant** : trait en `border.selected.default` au lieu de `border.focused.default`, réservé à l’anneau de focus.
- **Liste horaire** alignée sur les options de Select : 32 px de haut (28 px avant), marges `Space075` / `Space150`, créneau choisi en `background.selected.bold`.
- **Gardé du code contre Figma** : noms des jours en `text.neutral.subtlest` (Figma : `subtle`), pour les détacher des dates. Pas de bordure sur la cellule choisie (Figma en posait une).
- `drawer.spacing.gap` : description mise à jour, les boutons du pied passent par ButtonGroup.

## 2026-12-17 — famille `button-group` (0.87.0)

- **Décision** (Axel) : l’écart entre les boutons d’un groupe devient `button-group.spacing.gap`, pour standardiser toute rangée de boutons et éviter qu’un développeur improvise un écart. Il aliase `Space100`, l’écart déjà utilisé par le DS et par Figma.
- Les pieds de Drawer, de ModalDialog et du Spotlight posent aujourd’hui leur propre écart. Ils passent par ButtonGroup côté DS (Drawer d’abord, les autres suivent).

## 2026-12-13 — famille `spotlight` (0.86.0)

- **Décision** (Axel, option « tokens spotlight.* ») : la largeur de la carte du Spotlight et la période de sa pulsation deviennent des tokens de composant, plutôt que des multiples écrits en dur de `size` ou de `duration` (`duration.slower` plafonne bien en dessous de la période voulue).
- `spotlight.pulse.color` et `spotlight.pulse.width` aliasent `border.focused.default` et `border-width.focused` : la pulsation garde l’apparence d’un anneau de focus, avec ses propres tokens pour que Figma s’y lie.
- La carte n’a pas de token de surface : elle reprend ceux du popover (`popover.*`).

## 2026-12-07 — `drawer.radius.side` retiré (0.81.0)

- **Décision** (Axel, « je ne vois aucun radius en horizontal et c’est mieux, on reste à 0 ») : les drawers left et right n’ont aucun coin arrondi. `drawer.radius.side` est retiré sans dépréciation (publié la veille, seul le DS l’utilisait). `drawer.radius.bottom` garde ses 16 px.

## 2026-12-06 — `drawer.radius` scindé en `side` et `bottom` (0.80.0)

- **Décision** (Axel) : 12 px (`Radius150`) sur les drawers left et right, 16 px (`Radius200`) gardés sur le drawer bottom. `drawer.radius` devient `drawer.radius.side` et `drawer.radius.bottom`.
- **Retrait sans dépréciation** de `drawer.radius` : publié la veille en 0.79.0, utilisé seulement par le DS, qui passe aux deux nouveaux tokens dans la même livraison.
- Le mode inline n’a aucun coin (panneau collé au bord de son conteneur).

## 2026-12-05 — famille `drawer` (0.79.0)

- **Décision** (Axel, refonte du Drawer, lots 1 et 2) : largeurs en px au lieu de pourcentages,
  `narrow` 320, `medium` 480 (défaut), `wide` 640, alignées sur Atlassian et Carbon. `extended`
  et `full` restent en pourcentage dans le code (90 et 100 %). Rayon 16 px (`Radius200`), comme
  Figma et Material 3. Couleurs, ombre, marges, durées et courbes passent par `drawer.*`.
- **Empilement** : gardé pour la MCE (`drawer.stack.*` : voile par niveau et retrait des bords).
  Le mode « push » est supprimé du DS.
- **Poignée** : réservée au drawer `bottom` (`drawer.handle.*`).

## 2026-12-05 — `icon.comete.secondary` gardé tel quel

- **Décision** (Axel, « on laisse icon.comete.secondary tel quel ») : le jaune de marque reste en `comete.yellow.500` en clair, à 1,61:1 sur `background.comete.secondary.subtle`. Raison : icône décorative, qui ne porte pas seule une information, donc hors du seuil de 3:1. La paire reste dans la liste de référence des contrastes.

## 2026-12-05 : famille `badge`, contrastes des fonds subtlest sombres, turquoise et teal (0.78.0)

Contexte : audit du Badge avant sa migration vers les tokens de composant. Arbitrages d’Axel : la liste de couleurs du code fait foi et le Badge suit les paires déclarées par ses fonds, comme `neutral.bold` en 0.77.0 (« on respecte la logique qu’on vient d’intégrer ailleurs, et les paires »), et les contrastes sont corrigés à la source (« on corrige tout bien propre »). Annule les contrastes assumés du 2026-11-27 pour turquoise (2,50) et teal sombre (3,57).

- **Fonds subtlest sombres** de information, critical, success, warning et des 5 accents en 950/900/800 (au lieu de 900/800/700). Le texte de famille (`text.<rôle>.bold`, 400) passe AA : 4,88 (blue-grey) à 10,30. Éclaircir le texte en 300 aurait rendu `bold` identique à `boldest` en sombre.
- **`accent.turquoise.bold`** : texte et icône en encre fixe (`text.on-light-surface.neutral.boldest.default`, `icon.on-light-surface`), 5,81 dans les deux thèmes, comme warning. Couleur trop lumineuse pour du blanc (2,50 partout). Survolé et pressé clairs s’éclaircissent (500, 400) pour garder l’encre lisible. `button.color.contained.accent-turquoise.text.default` et `card.color.bold.accent.turquoise.{text,icon}` suivent.
- **`accent.teal.bold` sombre** en 600/500/400 (au lieu de 500/400/300) : texte blanc à 5,14.
- **`text.accent.turquoise` clair** : `bold` en 800/900/950 (5,20 sur subtlest, 5,76 sur la page) et `boldest` en 900/950/950. La palette n’a pas de cran au-delà de 950, d’où `boldest` pressé égal au survolé.
- **Famille `badge`** (63 tokens, conforme à la règle de nommage, enfant `cutout`) : `badge.color.{high,medium,low}.<couleur>`, couleurs du code (`neutral`, `information`, `information-inverted`, `critical`, `success`, `warning`, `accent.{purple,teal,turquoise,magenta,blue-grey}`). high sur `bold` avec le texte de sa paire, medium sur `subtlest` avec `text.<rôle>.bold` (neutral sur `neutral.subtle`, warning en `text.neutral.boldest`, paire déclarée). low (pastille) sur `icon.<rôle>`, au lieu du fond bold : 3:1 sur la surface dans les deux thèmes, ce que les fonds bold ne tenaient pas en sombre (2,33 à 2,84). `information-inverted` sur `background.field` (texte `text.information.bold` en high, `text.selected` en medium). Découpe : `badge.cutout.border-width` (2 px, comme le code) et `badge.cutout.color.surface` (`surface.default`, redéfini par les conteneurs sur une autre surface). Dimensions, rayon, marge et `badge.opacity.disabled`.
- **Garde** : `tests/build.test.ts` vérifie que chaque dossier de `tokens/component` sort dans le CSS. `badge` n’y était pas, faute d’entrée dans `COMPONENTS` (`build.ts`).

## 2026-12-05 — `text.default` renommé en `text.neutral`, focus, neutral.bold, icônes d’accent, BottomNav (0.77.0)

- **Renommage** (Axel, fait d’abord dans Figma) : la famille `text.default.*` devient `text.neutral.*`, comme les autres familles (`background.neutral`, `border.neutral`, `icon.neutral`). Les 12 anciens noms restent des alias dépréciés, clés Omnis `textDefault*` comprises, le temps que le DS, les apps et Comète SQL migrent.
- **`text.neutral.subtlest` sombre** sur `cool-grey` 400, 300, 200 (Figma) : AA sur toutes les surfaces sombres (4,72 à 6,11).
- **`border.focused.default` clair** sur `comete.blue.600` : 4,03 sur les surfaces, 3,66 sur `surface.sunken` (seuil 3 d’un indicateur de focus). Le sombre reste en 400.
- **`background.neutral.bold`** : texte et icône blancs fixes (`text.on-dark-surface.neutral.boldest.default`, `icon.on-dark-surface`), 7,42 en clair et 5,58 en sombre. Raison : en sombre, `text.inverted` devient de l’encre sur un gris moyen (2,60). Survolé et pressé sombres s’éclaircissent et repassent sous le seuil avec le blanc, comme les autres fonds bold (assumé, voir 2026-12-02).
- **Icônes d’accent en clair** un ou deux crans plus foncées pour 3:1 sur leurs fonds subtle et subtlest : `icon.success` green 700, `icon.accent.turquoise` 700, `magenta`, `teal`, `purple` 600, `icon.cycle.day` orange 700. `icon.comete.secondary` inchangé (jaune de marque, décoratif), en attente d’arbitrage.
- **BottomNav** : icône d’action en `icon.on-dark-surface` (blanc fixe, 5,34 dans les deux thèmes), le fond étant le bleu Comète fixe.
- **Cycle** : `cycle.night.bold` prescrit `text.inverted.boldest.default` et `icon.inverted` (6,36 et 6,32), `cycle.day.bold` prescrit `text.on-light-surface.neutral.boldest.default` (8,44).
- **Effet** : la liste de référence des contrastes passe de 298 à 254 paires.

## 2026-12-05 — `text.default.subtlest` plus foncé en clair, `text.warning.bold` assumé (0.75.0)

- **Décision** (Axel) : `text.default.subtlest` passe en clair sur `cool-grey` 600, 700, 800 (repos, survol, pressé), comme dans Figma. Le sombre reste en 500, 400, 300.
- **Effet** : en clair, le texte discret passe AA sur toutes les surfaces (5,58 sur la page, 5,08 sur `surface.sunken`) et sur le Button contained subtlest (4,74). Sept paires ne restent sous le seuil qu’en sombre (3,30 à 4,27, Button subtlest 2,32).
- **Assumé** (Axel) : `text.warning.bold` en clair (3,64 à 4,01 sur les surfaces). « Je suis au max » : `orange` 700, 800, 900, sous `boldest` en 800, 900, 950.

## 2026-12-05 — Synchronisation des descriptions vers Figma outillée, nettoyage des variables dépréciées

- **Décision** (Axel, « ok » au plan du 2026-12-04) : `pnpm figma:descriptions` (`scripts/figma-descriptions.ts`) remplace la synchronisation manuelle. `check` produit un script en lecture seule qui compare des empreintes FNV-1a (16 Ko pour 1 941 tokens), `apply` produit les scripts d’écriture des seuls écarts. Le JSON fait foi. Raison : l’API REST des variables exige le plan Enterprise, le plugin reste le seul accès en écriture.
- **Premier passage (0.74.0)** : 1 813 variables identiques, 0 écart. Sans variable Figma : `page-bar.color.subtitle` et `quick-actions-menu.item.elevation`.
- **Décision** (Axel, « supprime les variables DEPRECATED inutilisées ») : suppression dans Figma des 439 variables dépréciées liées à aucun nœud des 84 pages, à aucun style local et à aucune variable par alias. Les 415 autres restent. Limite : un fichier Figma abonné à la bibliothèque qui lierait une variable supprimée la verra manquante à la prochaine mise à jour de la bibliothèque.

## 2026-12-04 — Couleurs sombres de brand, critical et cycle calées sur Figma (0.69.0)

- **Décision** (Axel) : sur les écarts relevés entre les variables Figma et les tokens 0.68.0, Figma fait foi. Les alias sont repris tels quels : `background.brand.bold` sombre en `comete.blue` 700, 600, 500, `text.brand.boldest` sombre en 200, 100, 50, `text.critical.boldest` sombre en `red` 200, 100, 50, `border.cycle.day.subtle` en `orange.300` (clair) et `orange.700` (sombre).
- **Effet** : 7 paires de contraste sombres repassent au-dessus du seuil (Button contained brand, Card bold brand, encarts brand et critical subtle), retirées de `tests/contrast.baseline.json`.
- **Surfaces différées** : les valeurs sombres de `surface.default`, `surface.sunken.*`, `surface.raise.*` et la valeur claire de `surface.inverted` de Figma font passer 23 paires sous le seuil en sombre (texte critique sur la page à 3,79, texte discret sur `surface.raise.pressed` à 1,30). La règle du dépôt interdit d’élargir la base de contraste sans arbitrage : elles restent en 0.68.0 en attendant la décision d’Axel (TODO).

## 2026-12-03 — Largeur maximale du contenu de Page (0.68.0)

- **Décision** (Axel) : `page.size.content-max-width.{narrow,medium,wide}` pour la prop `contentWidth` de `Page` (DS). Valeurs calées sur les breakpoints : `wide` aliase `breakpoint.laptop`, `medium` et `narrow` sont des valeurs propres à la Page. Le DS élargit `--page-gutter` au lieu de poser un `max-width`, pour garder Bar, Toolbar et Body alignés et laisser `Bleed isFull` aller jusqu’au bord.

## 2026-12-03 — Échelles propres à un composant sur les primitives

- **Décision** (Axel) : un token de composant pointe vers le sémantique du même rôle quand il existe. Une échelle propre au composant, indexée sur sa taille, reste sur les primitives : `avatar-group.border-width.*` (anneau de 1 à 4 px selon la taille d’avatar) et `side-nav.border-width.divider`. Pas une dette : les pointer sur `border-width.default` les ferait bouger avec le contour par défaut, et 3 ou 4 px n’ont pas de rôle sémantique.

## 2026-12-03 — Tokens de composant : catégorie d’abord, ordre des clés, `border-width` sémantique (0.67.0)

- **Ordre des segments** (Axel) : `composant . [enfant…] . catégorie . [variante…] . propriété . état`, sur le modèle du Button. Remplace l’ordre « variante d’abord » du 26/11. Raisons : dans Figma, `card/color` regroupe enfin toutes les couleurs du composant (« color ne contient pas toutes les couleurs »), et la plupart des familles suivaient déjà cet ordre, d’où un renommage limité à la Card au lieu de 476 tokens. Contrepartie acceptée : Primer et SLDS placent la variante d’abord, et les tokens d’une variante ne sont plus groupés. Le plan `docs/renommage-tokens-composant.md` est obsolète.
- **Ordre des clés** (Axel) : alphabétique, sauf suite logique (états, densités, tailles, niveaux, rôles de couleur, accents). `scripts/token-order.ts`, commande `pnpm tokens:sort`, vérifié par le test sur les familles conformes.
- **`border-width.default`, `selected`, `focused`** (Axel) : épaisseurs par rôle dans `tokens/base`, hors thème comme `opacity.disabled`. `card.border-width.*`, `page-bar.border-width.compact` et `side-nav.border-width.surface` pointent dessus.
- **Card** : 116 tokens renommés (`card.outlined.neutral.color.border` → `card.color.outlined.neutral.border`), valeurs inchangées. Le test refuse désormais tout segment avant la catégorie qui n’est pas un enfant déclaré.

## 2026-12-03 — Popover et sélecteurs sur `surface.overlay` (0.66.1)

- **Décision** (Axel, planche « Surfaces » de la page Variables, nœud 20784:4873) : le Popover et les panneaux des sélecteurs sont des calques flottants, donc `surface.overlay`, comme le disait déjà le README (« `overlay` (menu, popover, dialogue) »). `surface.raise` reste aux contenus posés dans la page : carte, tuile, panneau détaché.
- **Descriptions** : `surface.raise.default`, `surface.overlay.default`, `border.surface.raise` et `border.surface.overlay` citaient le Popover et les sélecteurs en raise et réduisaient overlay à la couche modale. Elles suivent maintenant la planche. Valeurs inchangées.
- **Consommateurs** : le Popover et les panneaux des sélecteurs passent sur `surface.overlay.default` et `border.surface.overlay` (DS). Seule la Card raised consomme `border.surface.raise`.

## 2026-12-02 — Version d’introduction des tokens (0.66.0)

- **Décision** (Axel, maquette Figma du Token Explorer, nœud 21625:3631) : l’explorateur affiche « Introduit dans la version X » sous chaque famille. Le champ `since` est ajouté à chaque token et à chaque groupe de `tokens.flat.json`.
- **Calcul** : première version publiée (tag git) dont `build/css` contient la variable CSS, sinon la version en cours. Committé dans `data/since.json` pour les clones sans tags. La CI récupère l’historique complet et vérifie que le fichier est à jour.
- **Limites** : un renommage compte comme une introduction. Les tokens antérieurs au premier CSS committé portent 0.14.0. Pas de version dans les descriptions (règle inchangée) : c’est une métadonnée.

## 2026-12-02 — Couleurs des emails générées depuis les tokens

- **Décision** (Axel, plan « descriptions », phase 4) : la section « Couleurs » des « Règles emails Comète » est générée (`pnpm emails:colors`) depuis `docs/emails/couleurs.json` (usage → token) et `build/tokens.flat.json`. Valeurs, contrastes et paires interdites suivent les tokens publiés, plus de copie à la main.
- **Mise à jour des noms** (v4 sur tokens 0.19.0) : primitives et tokens de logo remplacés par des tokens sémantiques (`text.on-dark-surface.comete.primary.boldest.default` pour le texte secondaire du bandeau, `text.comete.primary.boldest.default` pour les titres, `surface.comete` pour le bandeau), tokens dépréciés remplacés (`surface.overlay.information`, `text.link`).
- **Paire retirée des interdits** : le lien sur fond gris passe à 4,9:1 avec les valeurs actuelles. Le générateur refuse une paire interdite qui passe le seuil.

## 2026-12-02 — `border.surface.raise` et `border.surface.overlay` (0.65.0)

- **Décision** (Axel) : « en raise et overlay theme light, ajoute un border subtle ». Depuis 0.58.0, `surface.raise` et `surface.overlay` sont blanches sur une page blanche en clair : seule l’ombre les détache.
- **Tokens** : `border.surface.raise` et `border.surface.overlay` valent `border.neutral.subtlest` en clair (corrigé par Axel en 0.65.1, `subtle` en 0.65.0) et `white.0` (transparent) en sombre, où la différence de surface suffit. Un composant ne peut pas écrire une couleur par thème, d’où un token sémantique. `card.raised.color.border` pointe vers `border.surface.raise`.
- **Consommateurs** : Card raised, Popover, panneaux de DatePicker, MonthPicker, WeekPicker, YearPicker et TimePicker (raise), ModalDialog, Drawer et Spotlight (overlay).

## 2026-12-02 — Contrastes calculés et descriptions de groupes (0.64.0)

- **Contrastes** (Axel, « ok pour les trois temps ») : 1. les fonds déclarent leurs paires (`$extensions["fr.aexae.comete"].pairs`), générées depuis les descriptions (« Texte en X, icône en Y ») puis complétées par règle de niveau (subtlest avec le texte bold de la famille, subtle avec le boldest, bold avec le texte on-surface, boldest avec le texte inversé), 124 fonds. 2. Le build calcule 826 ratios en clair et en sombre, états compris, publiés dans `tokens.flat.json` et `TOKENS.md`. 3. `tests/contrast.test.ts` refuse toute régression : les 315 écarts actuels (dont 60 à l’état par défaut) sont figés dans `tests/contrast.baseline.json`.
- **Exclus du calcul** : fonds translucides posés sur une surface inversée (`background.inverted.*`, `button.color.contained.inverted.*`), voiles (`surface.mask`), focus de fond.
- **Descriptions de groupes** (Axel, « ok ») : 104 familles décrites (thème, palettes, primitives, composants), publiées dans `TOKENS.md` et `tokens.flat.json`, vérifiées par le test des descriptions.

## 2026-12-02 — Export plat des tokens et TOKENS.md (0.62.0)

- **Décision** (Axel, plan « descriptions », phase 4) : le build génère `build/tokens.flat.json` et `build/TOKENS.md`, publiés et exportés (`./flat`, `./TOKENS.md`). Le DS y renvoie depuis ses instructions pour les assistants IA.
- **Raison** : les descriptions n'étaient lisibles que dans les commentaires du CSS, qui disparaissent à la minification, et le catalogue Omnis ne porte que le nom, le type et le niveau. Les autres langages et les assistants IA n'avaient pas accès au rôle des tokens.
- **Garde** : `tests/flat.test.ts` (version, unicité, description sur tout token non déprécié, valeurs résolues, alias existants, présence de TOKENS.md).

## 2026-12-02 — comete.primary, comete.secondary et famille cycle complète (0.63.0)

- **Décision** (Axel) : « modifie les tokens comete en comete.primary et crée leurs équivalences comete.secondary avec le yellow. Ces derniers seront utilisés pour les filets et éléments de décoration », selon la planche de marque (Figma 18448:410). Valeurs du jaune proposées par Claude et validées (« ok go »).
- **Renommage** : 62 tokens sémantiques passent de `<catégorie>.comete.*` à `<catégorie>.comete.primary.*` (`background`, `text`, `text.on-light-surface`, `text.on-dark-surface`, `border`, `border.on-*-surface`, `icon`, `icon.on-*-surface`). Les anciens noms restent en alias dépréciés, pour ne casser ni le design system ni Comète SQL (qui lit `borderCometeBold`). `surface.comete` et `logo.comete.*` ne bougent pas. Les tokens de composant gardent leur nom (`button.color.contained.comete.*` : `comete` y est la valeur de la prop `color`) et pointent vers les nouveaux noms.
- **Création de `comete.secondary`** (`comete.yellow`) : `background` en `subtlest` (50 / 100 / 200, sombre 950 / 900 / 800), `subtle` (100 / 200 / 300, sombre 900 / 800 / 700) et `bold` (500 / 600 / 700, sombre 500 / 400 / 300). `border` en `subtle` (200, sombre 800) et `bold` (500). `icon` en 500. `text.comete.secondary.bold` en 800 / 900 / 950 (sombre 300 / 200 / 100), parce que le jaune sur blanc est interdit par la planche. `text.on-dark-surface.comete.secondary` en `subtle` (500 / 400 / 300, l’Or de la planche) et `bold` (300 / 200 / 100), demandé par Axel pour le texte jaune sur la surface navy.
- **Décision** (Axel) : « restaure tous les tokens de cycle, icon, texte, background et border ». `border.cycle.day`, `border.cycle.night` (`subtle`, `bold`), `icon.cycle.day` et `icon.cycle.night` reprennent les valeurs de `border.day.*`, `border.night.*`, `icon.day` et `icon.night`, qui deviennent des alias dépréciés. Choix de Claude : les ranger sous `cycle`, comme les fonds, plutôt que de rétablir les anciens noms. `text.cycle.day.bold` et `text.cycle.night.bold` sont nouveaux (aucun texte de cycle n’existait), calés sur `text.warning.bold` et `text.information.bold`.
- **`build/inventory.json`** : sortie de `pnpm inventory`, dépend du design system local. Ajouté au `.gitignore`.

## 2026-12-02 — background.comete.bold en 700, cycle réactivé (0.61.0)

- **Décision** (Axel) : « je passe background.comete en 700 sur Figma, reporte-le dans le code ». `background.comete.bold` passe à `comete.blue.700` / `800` / `900` en clair et `700` / `600` / `500` en sombre. Raison : c’est le « Bleu action » de la planche de marque (Figma 18448:410) et du texte blanc dessus atteint 5,34:1, contre 4,03:1 avec `blue.600`. Doctrine rappelée par Axel : une surface inerte prend `surface.comete`, un élément cliquable prend `background.comete.bold`.
- **Écart constaté** : au moment du report, Figma portait `700` en sombre mais encore `600` en clair. Le mode clair a été aligné dans Figma par Claude (`700` / `800` / `900`), à confirmer par Axel.
- **Décision** (Axel) : `background.cycle.day` et `background.cycle.night` reviennent dans les familles actives (« je les avais mis en deprecated sur Figma mais ok, remets-les »). Raison : `comete_webapp` en a besoin pour les vacations de jour et de nuit du planning, et Comète SQL lit déjà `backgroundCycleDayBoldDefault` et `backgroundCycleNightBoldDefault`. Le marqueur `$deprecated` est retiré des 12 tokens, descriptions réécrites, préfixe `DEPRECATED-` retiré des 12 variables Figma.
- **En attente** : renommage `comete.*` en `comete.primary.*` et création de `comete.secondary.*` (jaune), demandé par Axel le même jour, valeurs du jaune à valider.

## 2026-12-02 — logo.placeholder.default (0.60.0)

- **Décision** (Axel) : « logo/placeholder/default : crée-le dans le code ». Le token reprend la variable Figma : `cool-grey.600` en clair, `cool-grey.200` en sombre. Il colore le logo client neutre des bases de démo (28 nœuds du composant Logo dans Figma). Description réécrite selon la règle et recopiée dans Figma.

## 2026-12-02 — Tokens de composant `card` (0.59.0)

- **Décision** (Axel, après l'audit des Card de 11 DS) : 127 tokens `card.*` créés selon la règle de nommage.
  - Communs : rayon, épaisseurs de bordure, bordure sélectionnée, opacité désactivée, ombre de glissement, durée et courbe de transition.
  - `outlined` : bordure par couleur, ombre seule au survol.
  - `raised` : `surface.raise.*` avec ombre `xsmall` constante, survol par la couleur.
  - `subtle` : `background.<couleur>.subtlest.*`.
  - `bold` : `background.<couleur>.bold.*`, comete et brand compris (plus de navy). Texte et icônes en blanc fixe (`on-dark-surface`), sauf warning en `on-light-surface`. Ombre `xsmall` constante.
  - Enfants : `drag-handle`, `skeleton`.
- **Règle de nommage étendue** : catégories `duration` et `easing` (les tokens d'animation existent, la liste avait été faite sur les tokens de composant de l'époque), état `dragged`.
- **Test de nommage** : `tests/component-naming.test.ts` ajouté, appliqué aux familles conformes (`card`). Le README l'annonçait mais il n'existait pas.
- **Contrastes assumés** (Axel) : bold comete et brand comme le Button contained (texte blanc à 4,03:1 au repos), turquoise à 2,5:1, teal à 3,6:1 en sombre.

## 2026-12-02 — Descriptions synchronisées vers Figma

- **Décision** (Axel) : « merge la PR #9 et synchronise Figma ». Les 1 631 variables Figma qui ont un équivalent dans le code (hors collection `DEPRECATED-components`) portent la même description que le `$description` du JSON. Vérification par empreinte de chaque texte : 1 631 concordent.
- **Typographie** : Figma réencode `'`, `<` et `>` en entités HTML. Les descriptions passent à l'apostrophe typographique (’) et n'utilisent plus de chevrons, dans le JSON comme dans Figma, pour garder un texte identique. La garde le vérifie.
- **Méthode** : la correspondance passe par la syntaxe de code WEB des variables (`var(--nom)`). Les états `hovered` et `pressed` sont générés à partir du nom de la variable, puis contrôlés contre le texte du code. Le REST des variables n'est pas utilisable (plan Enterprise requis), la synchro passe par le plugin.

## 2026-12-02 — Surfaces : états, `raise` et `sunken` en clair, overlays colorés dépréciés (0.58.0)

- **Doctrine amendée** (Axel, audit des Card de 11 DS) : une surface peut porter un état d'interaction quand le contenant entier est la cible (carte, tuile). C'est le modèle d'Atlassian (`elevation.surface.raised.hovered`), de Polaris, de Fluent et de Carbon. Le mélange d'une surface au repos et d'un background en état reste proscrit.
- **Primitives** (Figma fait foi) : `grey.solid.50` passe à `#f8f8f8` et `grey.solid.100` à `#f4f4f4`. Le 50 était plus foncé que le 100, si bien que `surface.raise.hovered` éclaircissait au lieu d'assombrir. `border.neutral.boldest` sombre suit (`grey.solid.100`).
- **`surface.raise` clair** : `white.100`, puis `grey.solid.50` et `grey.solid.100`. La carte surélevée se distingue de la page par son ombre, comme chez Atlassian.
- **`surface.sunken` clair** : `grey.solid.100`, `200` et `300` (était `cool-grey` 50, 100 et 200), comme Figma.
- **`surface.overlay.{success,warning,critical,information,accent.*}` dépréciées** (Figma les a dépréciées) : une surface ne porte pas de sens. Aucun consommateur dans le DS. Le statut passe par un background ou un SectionMessage posé sur `surface.overlay.default`.

## 2026-12-02 — Descriptions du lot A réécrites selon la règle (PR #9)

- **Décision** (Axel) : « refais une passe sur la PR #9 avec ces règles ». Les 73 descriptions du lot A (rédigées le 2026-11-25 avec l'ancienne règle) sont réécrites sur les noms actuels (0.52.0 et suivants) : 66 tokens par défaut des familles neutres, Comète, brand, sélection, focus, champ, surfaces, textes et icônes neutres, inversés et on-surface, bordures.
- **Retiré des textes** : classes et ratios de contraste (« AA texte », « sous AA »), valeurs par thème (« encre en clair, blanc en sombre »), faits d'inventaire. Les exemples citent les composants qui lisent réellement le token dans le DS.
- **États** : tous les `hovered` et `pressed` non dépréciés du thème (406) prennent la phrase type « État survolé de <token>.default. », en clair comme en sombre.
- **Abandonné de la PR** : sa règle (160 caractères, classes AA), remplacée par celle du README. Gardé : l'outil `pnpm descriptions:apply`.
- **Toutes les descriptions revues** (Axel : « revérifie bien toutes les descriptions, j'en vois encore qui contiennent des valeurs ») : 254 descriptions de plus nettoyées, hors lot A. Primitives (espacement, rayons, tailles, contrôles, typographie, breakpoints) en phrase de famille, composants sans leur valeur en px, fonds `boldest` des statuts et accents sans paliers, Banner sans nom de couleur, `logo.comete.default` sans ses deux renvois vers des tokens inexistants.
- **Description obligatoire** (Axel : « je vois les descriptions sur les états mais pas sur leurs valeurs par défaut ») : 996 descriptions ajoutées, dont les tokens par défaut de toutes les familles de couleur (statuts, accents, Comète, brand, on-surface), Button, Avatar et toutes les primitives (phrase de famille). Les 3 349 variables du CSS ont un commentaire. Le test exige désormais une description sur tout token non déprécié.
- **`$deprecated` harmonisé** : « Remplacé par `X` (renommage, tokens 0.52.0). » ou « Sans remplaçant direct : raison. ». Le test vérifie que le remplaçant est le même que dans la description. Accents graves plutôt que `{X}` recommandé par DTCG : Style Dictionary 5 résout les références jusque dans `$deprecated` et y aurait écrit une valeur.
- **Garde durcie** : valeurs en rem, en % et nombre seul, noms de couleur (jaune, rouge, vert, bleu, navy…), tiret cadratin et point-virgule, et tout token cité doit exister sans être déprécié. `tests/descriptions.baseline.json` est vide : toute description fautive fait échouer la CI.

## 2026-12-02 — Règle de rédaction des descriptions de tokens

- **Décision** (Axel) : « valide la règle, consigne-la et ajoute le test ». La règle est dans le README, section « Descriptions des tokens (règle) ». Elle vaut aussi pour les descriptions des variables Figma, qui doivent porter le même texte.
- **Contexte** : audit de 11 design systems (Atlassian, Primer, Polaris, Carbon, SLDS 2, Spectrum, Material 3, Fluent 2, DSFR, Codex, spécification DTCG). Tous décrivent l'usage plutôt que l'apparence, avec des exemples concrets, et aucun des meilleurs n'écrit la valeur. Les descriptions de Comète répétaient des valeurs (« Spacing 025 (2 px) », paliers par thème), qui dérivent à chaque réglage.
- **Écart à l'audit** : les dépréciés gardent le préfixe `DEPRECATED : ` au lieu de « Déprécié. », car les gardes du DS repèrent les tokens dépréciés à ce marqueur dans le commentaire CSS.
- **Garde** : `tests/descriptions.test.ts` (hex, px, « en clair / en sombre », version, 240 caractères, reprise du nom, préfixe des dépréciés, remplaçant existant, même texte dans les deux thèmes). Les 191 écarts existants sont figés dans `tests/descriptions.baseline.json`, une liste qui ne peut que diminuer. La garde vérifie le contenu, pas la seule présence : Carbon a rendu la description obligatoire et se retrouve avec 100 descriptions vides sur 235.
- **Assistants IA** : `AGENTS.md` (lu par la plupart des outils) résume la règle, `CLAUDE.md` l'importe. Le DS renvoie vers ce fichier depuis ses propres instructions.

## 2026-12-02 — Contrastes : libellés de nav, sélection, success sombre (0.57.0)

- **Décision** (Axel, après l'audit Figma ↔ 0.54.0) :
  - libellés de navigation (`bottom-nav.color.item.label.default`, `side-nav.color.header.subtitle`, `side-nav.color.empty.description`) en `text.default.subtle.default` au lieu de `subtlest` (3,94:1 en clair, sous AA) ;
  - `text.selected.default` en clair passe de comete-blue.700 à 800 (4,49:1 sur comete-blue.100, il manquait un cran) ;
  - `background.success.bold` en sombre passe à 700/600/500 (Figma, Banner success à 5,0:1 en texte blanc) ;
  - contrastes des boutons survolés et pressés en sombre : assumés, pas de correction.
- **Contexte** : audit de contraste du 2026-12-02 (TODO, section « Audit Figma ↔ 0.54.0 et contrastes »). Figma modifié en même temps.

## 2026-12-02 — Échelle de breakpoints watch → tv (0.56.0, CASSANT)

> Décidé le 2026-11-30 (PR #11), publié en 0.56.0 : 0.52.0 à 0.55.0 ont été prises entre-temps.

- **Décision** (Axel) : six breakpoints aux noms explicites, préfixés `breakpoint` :
  `--breakpoint-watch` 0, `--breakpoint-mobile` 280, `--breakpoint-tablet` 600,
  `--breakpoint-laptop` 1200, `--breakpoint-desktop` 1536, `--breakpoint-tv` 1920. Remplace
  `--breakpoint-sm/md/lg` de la 0.49.0. Rattrapage : la PR #10 a été mergée avant ce commit.
- **Valeurs** : reprises du tableau Breakpoints de Figma (issu de comete_webapp) en ne gardant
  que les noms explicites. `mobile` à 280 pour couvrir l'écran externe des pliants ; `desktop`
  à 1536, début du petit desktop ; `watch` et `tv` ajoutés (montres ; démos et présentations,
  vidéoprojecteurs et TV en 1920 — les moniteurs 1920 correspondent aussi). L'ancien palier
  900 disparaît : le DS bascule sur `tablet`.
- **Miroir** : `BREAKPOINTS` du DS (mêmes clés, mêmes valeurs) et la collection Figma
  `base/breakpoints` (code syntax `var(--breakpoint-*)`). Sortie Omnis : `breakpointWatch`…
- **Limite** : un `@media` / `@container` ne lit pas `var()` ; les CSS du DS recopient les
  valeurs sous la garde de `breakpoints.test.ts`.

## 2026-12-02 — Surfaces surélevées, Banner et Avatar calés sur Figma (0.55.0)

- **Surfaces** (Axel, ajustées dans Figma) : `surface.raise.default` passe à `grey.solid.50` en clair et `dark-grey.solid.300` en sombre (était `white.100` / `dark-grey.solid.100`). Nouveaux `surface.raise.hovered` (`grey.solid.100` / `dark-grey.solid.400`) et `surface.raise.pressed` (`grey.solid.200` / `dark-grey.solid.500`). `surface.overlay.default` sombre passe à `dark-grey.solid.300`. En sombre, raise et overlay se détachent enfin de `surface.default`.
- **Figma** : la syntaxe de code de `surface/raise/hovered` et `pressed` pointait sur `surface-raise-default`, corrigée.
- **Banner** (Axel, Figma) : textes et icônes des variantes announcement, success et information en `text.on-dark-surface.neutral.boldest.default` et `icon.on-dark-surface` (blanc fixe), comme critical. Success en sombre reste sous AA (3,6:1, voir TODO).
- **Avatar** (Axel) : « passe les textes en boldest ». `avatar.color.{comete,accent-*}.text` passent du niveau `bold` à `boldest`, dans Figma et dans le code. neutral l'était déjà, selected reste sur `text.selected`.

## 2026-12-02 — Audit code ↔ Figma, gris sombres, blanket en composant (0.54.0)

- **Gris sombres** (Axel) : « met à jour les trois gris sombres dans le code ». `dark-grey.solid.50/100/200` passent à `#18181a`, `#1d1d1f`, `#202124` comme dans Figma (étaient `#1f1f21`, `#242528`, `#2b2c2f`). Les surfaces sombres (`default`, `raise`, `overlay`, `sunken`) foncent.
- **Bottom nav** (Axel) : `bottom-nav.spacing.padding-x` passe de `Space050` (4 px) à `Space150` (12 px), changé dans Figma.
- **QuickActionsMenu** (Axel) : `quick-actions-menu.item.color.background.default` aliase `background.neutral.subtlest.default` (était `surface.default`), comme hovered et pressed. L'élévation de l'item reste `elevation.medium` : Figma l'applique par le style d'effet `elevation/elevation-3`, identique, pas par une variable.
- **Palette `yellow` supprimée** (Axel) : 11 primitives absentes de Figma depuis le 2026-11-20, plus aliasées par aucun token ni lues par le DS, les icônes ou Comète SQL. Cassant pour un éventuel lecteur direct de `--yellow-*`.
- **Blanket aligné sur Figma** (Axel) : `blanket.default/hovered/pressed` quittent `theme/{light,dark}.json` pour `tokens/component/blanket/`, comme la variable Figma `component/blanket/*`. Mêmes noms CSS et Omnis, mêmes valeurs (alias de `surface.mask.*`, déclarés en `var()` dans le bloc composants).
- **Tokens disabled dépréciés** : gardés tels quels (Comète SQL lit encore `textDisabled` et `backgroundDisabledDefault`). Le DS passe à l'opacité, leur remplacement documenté.

## 2026-12-02 — Bordures on-surface, texte blanc des boutons pleins (0.53.0)

- **Bordures on-surface** (Axel) : « il nous faut les tokens border on-dark-surface et on-light-surface, recréé-les comme pour icon ». Créés dans Figma puis dans le code : `border.on-dark-surface` (blanc) et `border.on-light-surface` (cool-grey.950), plus une variante par couleur (comete, brand, statuts, 5 accents). La variante on-dark prend la valeur sombre de `border.<couleur>.bold`, on-light sa valeur claire, fixes dans les deux thèmes. `border.on-dark-surface` n'est plus déprécié.
- **Boutons contained colorés** : le texte passe de `text.inverted.boldest` à `text.on-dark-surface.neutral.boldest` (blanc fixe), comme dans la collection Figma `component` (comete, brand, success, information, 5 accents). warning garde `on-light-surface`, critical était déjà en blanc.
- **Bottom nav** : `bottom-nav.color.action.cradle` aliase `bottom-nav.color.background`, comme dans Figma (était `background.field.default`).
- **Figma** : l'alias cassé de `quick-actions-menu/color/blanket` pointe sur `blanket/default`.
- **Vérification** : la collection Figma `component` (couleurs) a été comparée aux tokens de composant du code, plus aucun écart.

## 2026-12-01 — Textes, icônes et bordures calés sur la collection Figma `semantics` (0.52.0)

- **Décision** (Axel) : « recheck bien tous les tokens figma et reporte dans le code ». Figma fait foi, sauf pour ce qu'il ne gère pas (élévation). Les 708 variables non dépréciées de `semantics` sont reprises à l'identique, noms et valeurs (vérifié par empreintes contre Figma : 0 écart).
- **Textes** : grille `text.<famille>.<subtlest|subtle|bold|boldest>.<default|hovered|pressed>` pour `default`, `inverted` et les 11 couleurs (comete, brand, success, warning, critical, information, 5 accents). `on-dark-surface` et `on-light-surface` reprennent la grille pour `neutral` et chaque couleur, avec une valeur fixe dans les deux thèmes. Paliers des couleurs : 500/600/700/800 en clair, 600/500/400/300 en sombre. Neutre clair 500/700/900/950, sombre 500/300/100/50. Les anciens textes deviennent `bold` (couleurs) ou `boldest` (`text.default`, `text.inverted`, `on-*-surface`). `text.selected` passe en `text.selected.default` (700 en clair). `text.link` reste déprécié dans le code.
- **Icônes** : pas de niveau `default` (`icon.comete`, `icon.success`…). Le neutre passe en `icon.neutral.<subtlest|subtle|bold|boldest>`, cool-grey (`icon.default` était en blue-grey). Nouvelles icônes `icon.on-dark-surface.<couleur>` et `icon.on-light-surface.<couleur>`.
- **Bordures** : `border.neutral.<subtlest|subtle|bold|boldest>` (ex `border.subtle`, `border.default`, `border.bold`, `border.neutral`), `border.focused.<default|inverted>`, `border.selected.<default|inverted>`. `neutral.bold` sombre à 500.
- **Fonds et surfaces** : 152 valeurs alignées (bold sombres à 600 ou 500, boldest clairs en 800/900/950, subtlest sombres en 900/800/700, surfaces sombres en `dark-grey.solid`, `surface.mask` sombre en `grey.alpha`).
- **Dépréciés** (alias gardés, 92 au total) : 64 renommages pointent sur le nouveau nom. `background.cycle.*`, `icon.comete.boldest` et `icon.brand.boldest` sont dépréciés dans Figma. `border.on-dark-surface`, `border.day.*`, `border.night.*`, `icon.day` et `icon.night` ont été retirés de Figma, sans remplaçant.
- **Blanket** : `blanket.default` aliase `surface.mask.default` comme la variable Figma `component/blanket/default` (le sombre passe de `dark-grey.alpha.500A` à `grey.alpha.500A`). Ajout de `blanket.hovered` et `blanket.pressed`, alias de `surface.mask.hovered` et `pressed`, présents dans Figma.
- **Figma** : code syntax WEB de toutes les variables `semantics` alignée sur leur nom (bordures, textes on-surface neutres, icônes) et des trois variables `component/blanket/*`.
- **Build** : un token qui est aussi un groupe (`icon.comete` et `icon.comete.boldest`) s'écrit `"$root"` (convention DTCG). Transform `name/root` pour la CSS et Omnis. Les références `{x.$root}` des tokens de composant sont réécrites en `var(--x)`, garde d'échec si une référence reste brute.
- **Non cassant** pour les noms : chaque ancien nom CSS et chaque clé Omnis existent encore. Les valeurs changent, y compris derrière les alias (`--text-comete-default` passe de 900 à 700 en clair). Les tokens de composant pointent sur les nouveaux noms (178 références).

## 2026-11-27 — `accent.turquoise.subtle` en clair calé sur Figma (0.51.1)

- **Décision** (Axel) : turquoise corrigé dans Figma, `background.accent.turquoise.subtle` en clair passe de 100/200/300 à 200/300/400. Il ne duplique plus `accent.turquoise.subtlest` (100/200/300). Le sombre ne change pas.

## 2026-11-27 — Fonds calés sur les variables Figma (0.51.0)

- **Décision** (Axel) : « cale le code sur Figma pour les écarts ». Axel a corrigé la collection `semantics` (neutral, brand, accents, cycle, neutral subtlest sombre), le code reprend ses valeurs. 60 valeurs changent, aucun nom.
- **Sombre** : `bold` en 500/400/300 pour neutral, comete, brand, information ; en 400/300/200 pour success, warning, les cinq accents et `cycle.day` ; en 200/100/50 pour selected ; critical reste en 600/500/400. `neutral.subtle` en 800/700/600, `neutral.subtlest` en 600/500/400, `success.subtlest` et `warning.subtlest` en 950/900/800. Les `boldest` restent en 200/100/50, brand compris.
- **Clair** : `pressed` des bold magenta, teal et blue-grey à 800 ; `accent.turquoise.bold` en 600/700/800 ; `accent.turquoise.subtlest` en 100/200/300.
- **Contrastes** : `text.inverted` (encre en sombre) passe AA texte sur tous les bold sombres (4,6:1 à 11,4:1) sauf neutral.bold (3,7:1). Le blanc reste sur critical.bold (4,7:1). Voir TODO.
- **Figma** : descriptions de `semantics` vidées en attendant la validation des descriptions du code (elles disent l'usage, jamais la valeur). Code syntax WEB de `background/inverted/subtlest/default` corrigée (pointait sur `--background-inverted-subtle-default`).
- **Non cassant** : valeurs seules. Impact DS au bump : `generateBrandTheme.ts`, carte sombre brand bold à passer de 600/500/400 à 500/400/300.

## 2026-11-27 — `subtler` devient `subtle`, ordre des niveaux imposé (0.50.0, CASSANT)

- **Décision** (Axel) : l'échelle d'emphase des fonds est `subtlest` / `subtle` / `bold` / `boldest`. `background.*.subtler` devient `background.*.subtle` pour treize familles (neutral, inverted, brand, comete, success, warning, critical, information, cinq accents). `background.selected.subtlest`, `background.cycle.day.subtlest` et `background.cycle.night.subtlest` deviennent `subtle`, en miroir de leur `bold`.
- **Raison** : cohérence avec `bold` (il n'existe pas de `bolder`) et avec `text`, `border` et `icon` qui disent déjà `subtle`. Les familles à deux niveaux portent le couple `subtle` / `bold`.
- **Valeurs inchangées** : seuls les noms bougent. `selected.subtle` reste au palier 100 (décision d'Axel), alors que le `subtle` des autres familles est au palier 200.
- **Ordre** (règle permanente d'Axel) : dans les JSON comme dans les variables Figma, les niveaux sont toujours rangés `subtlest`, `subtle`, `bold`, `boldest`, et les états `default`, `hovered`, `pressed`. Les deux fichiers de thème sont retriés.
- **Ajout** : `background.inverted.subtlest.default` (`white.6` en clair, valeur d'Axel). En sombre, `grey.alpha.100A` par analogie avec l'échelle existante, choix de la session à confirmer (voir TODO).
- **Cassant, sans alias** : les variables CSS `--background-*-subtler-*`, `--background-selected-subtlest-*` et `--background-cycle-*-subtlest-*` disparaissent, ainsi que les clés Omnis correspondantes (`backgroundNeutralSubtlerDefault` devient `backgroundNeutralSubtleDefault`). Impact Omnis accepté par Axel. `consumers/omnis.json` suit les nouveaux noms.

## 2026-11-27 — Breakpoints préfixés et alignés sur le DS (0.49.0, CASSANT)

- **Décision** (Axel) : les tokens de breakpoint prennent le préfixe `breakpoint` et les valeurs du code du DS (`BREAKPOINTS` de `src/tokens/breakpoints.ts`) : `--breakpoint-sm` 600 px, `--breakpoint-md` 900 px, `--breakpoint-lg` 1200 px. `--mobile` (0), `--tablet` (600), `--laptop` (1200) et `--desktop` (1920) sont retirés.
- **Raison** : noms sans préfixe exposés à des collisions avec les variables des applications, et échelle différente de celle que le DS utilise réellement (pas de 900, un 0 et un 1920 inutilisés). Aucun usage relevé dans le DS ni dans les applications.
- **Limite** : un `@media` / `@container` ne lit pas `var()`. Ces tokens documentent l'échelle et alimentent la sortie Omnis (`breakpointSm/Md/Lg`) ; les CSS du DS recopient les valeurs, sous la garde de `breakpoints.test.ts`.

## 2026-11-26 — `quick-actions` → `quick-actions-menu` (0.48.0, CASSANT)

- **Décision** (Axel) : le composant `QuickActions` devient `QuickActionsMenu` et sa rangée `QuickActionsRow` devient `QuickActionsItem`, en code, dans Figma et dans les tokens.
- **Tokens** : la famille `quick-actions.*` devient `quick-actions-menu.*` et l'enfant `row` devient `item`. La règle de nommage du 26/11 est appliquée au passage (enfant avant la catégorie, `overlay` → `color.blanket`, `label` → `color.text`). Les 15 alias et valeurs ne changent pas.
- **Non tranché** : `item.color.background.default` pointe toujours vers `surface.default`, et les états survolé et pressé vers `background.neutral.subtlest.*`. On attend l'arbitrage d'Axel sur la doctrine surface / background.
- **Figma** : les 14 variables `quick-actions/*` ont été renommées sur place (les liaisons sont conservées), avec leur code syntax WEB mis à jour.

## 2026-11-26 — Règle de nommage des tokens de composant

- **Décision** (Axel) : `composant . [enfant…] . [variante…] . catégorie . propriété . état`. Enfants et variantes (apparence, couleur, taille, densité, breakpoint) passent avant la catégorie, l'état est toujours en feuille (convention A, celle de SLDS 2 et de notre couche sémantique). Un morceau visuel à forme propre devient un élément nommé (convention C, Material 3) : `bottom-nav.item.indicator`. Les tokens de la racine restent sous le nom du composant.
- **Propriété de couleur** : la famille sémantique de l'alias (`background`, `text`, `icon`, `border`, `surface`, `blanket`, `logo`). Un token se lit comme l'alias qu'il pointe : `button.contained.critical.color.background.hovered` → `{background.critical.bold.hovered}`. Les états d'un même rôle pointent vers la même famille.
- **Portée** : toutes les familles existantes (492 tokens, 474 renommés), cassant pour les apps. Table complète dans `docs/renommage-tokens-composant.md`, règle dans le README. Le test `tests/component-naming.test.ts` sera ajouté avec le renommage.
- **Contexte** : `quick-actions` 0.47.0 rangeait l'enfant après la catégorie (`quick-actions.color.row.*`) et mélangeait `surface.default` et `background.neutral.subtlest.*` sur les états de la rangée. Ce mélange attend l'arbitrage de la doctrine surface / background.

## 2026-11-26 — Tokens de composant `quick-actions` (0.47.0)

- **Décision** (Axel) : « migre les 2 vers la couche composant avec des tokens dédiés ». `QuickActions` et sa rangée passent de tokens sémantiques et de base directs à une famille `quick-actions.*` : voile, fond de rangée default/hovered/pressed, libellé, hauteur minimale, espacements de la liste et de la rangée, rayon et élévation de la rangée.
- **Hors famille** : la pastille d'icône reste un `IconTile` (ses couleurs par ton lui appartiennent), la typographie reste sur `base/typography` comme pour la BottomNav, et le focus passe par `FocusRing` (anneau `border.focused` commun), sans token dédié.
- **`spacing.list.padding-bottom`** (`Space1600`, 128 px) remplace le `calc(size800 * 2)` du DS. La variable locale `--quick-actions-offset` reste surchargeable côté DS.
- **Build** : `quick-actions` ajouté à la liste `COMPONENTS` de `build.ts`, sans quoi la famille n'est pas émise.

## 2026-11-25 — Catalogue (`type`, `tier`) dans la sortie Omnis (0.46.0)

- **Contexte** : la sortie Omnis 0.44.0 livre 1150 tokens à plat, sans leur type. Comète (fenêtre W_DESIGN_TOKENS) devinait couleurs et niveaux d'après le nom : avec les dimensions, polices et tokens de composants, cette heuristique classait `space100` en couleur et `buttonPrimaryBackgroundDefault` en sémantique.
- **Décision** (Axel) : le type vient du dist, pas d'une heuristique Omnis. Chaque JSON Omnis ajoute `catalog`, liste ordonnée `{ name, type, tier }` : `type` = `$type` DTCG du token, `tier` = dossier source (`base`, `theme`, `component`). La clé `$schema` devient `schema` : aucune clé ne commence par `$`, pour rester un nom de colonne Omnis.
- **Côté Comète** : le cache `#THEME#` stocke le JSON complet (tokens + catalogue + version) et W_DESIGN_TOKENS affiche les couleurs sur trois pages (thème, base, composants) d'après le catalogue. `ivBackdropHex` et l'aplatissement de l'alpha côté Omnis disparaissent, le fond de référence étant `surfaceDefault`.

## 2026-11-25 — `bold` et `boldest` en sombre : 600/500/400 et 200/100/50 (0.45.0)

- **Décision** (Axel) : « passe les background boldest dark en 200/100/50 et les bold dark en 600/500/400 ». En thème sombre, `background.{famille}.boldest.{default,hovered,pressed}` vaut le palier 200/100/50 de sa palette et `background.{famille}.bold.{default,hovered,pressed}` le palier 600/500/400. Appliqué aux treize familles (neutral, brand, comete, selected pour bold, success, warning, critical, information, cinq accents). Le thème clair ne change pas.
- **Conséquence de doctrine** : `boldest` n'est plus un navy fixe « identique en clair et en sombre », il suit le thème comme `bold`. La seule surface navy fixe reste `surface.comete`. Les descriptions de `*.boldest.default`, `surface.comete`, `text/border/icon.on-dark-surface` et le README sont réécrits en conséquence : texte sur `boldest` en `text.inverted` (encre 950 sur 200 en sombre, 9,9:1 à 12:1), `text.on-dark-surface` réservé à `surface.comete` et `critical.bold`.
- **Figma** : au moment de la décision, seule la famille `comete` portait déjà ces valeurs dans la collection `semantics` (bold 600/500/400, boldest 200/100/50 en sombre). Les douze autres familles sont encore aux anciennes valeurs côté Figma, à aligner.
- **Contrastes non résolus** (voir TODO) : en sombre, `text.inverted` (encre 950) sur un `bold` 600 tombe sous AA texte (neutral 2,6:1, critical 3,1:1, information 3,2:1, comete 3,6:1, success 4,1:1) et le blanc n'y est AA que pour neutral, critical et information (comete 4,0:1, success 3,6:1). Le choix du texte sur `bold` en sombre est à arbitrer.
- **Non cassant** : aucun nom ne change, seules les valeurs sombres. Le DS (alpha.202, tokens 0.43.0) n'est pas affecté avant son bump.

## 2026-11-25 — Sortie Omnis et contrat consommateur Comète SQL (0.44.0)

- **Contexte** : Comète SQL (Omnis 6.1.3) lisait les JSON sources sur `main` (`tokens/base/color`, `tokens/base/brand`, `tokens/theme/*`) et résolvait elle-même références, noms et alpha. Le renommage `brand` → `comete` (0.25.0) et la restructuration de `text.*` (0.20.0) l'ont cassée sans que rien ne le détecte.
- **Décision** (Axel) : le dépôt publie une sortie dédiée, `build/omnis/comete-tokens.{light,dark}.omnis.json`, plate et résolue : clés camelCase, couleurs en **entier Omnis** (alpha aplati sur `surface.default` du thème), dimensions en px, nombres et textes tels quels ; **tout sauf ombres, animation et z-index**. Comète lit un tag (`vX.Y.Z`), jamais `main`.
- **Contrat** : `consumers/omnis.json` liste les clés lues par Comète ; `tests/consumers.test.ts` échoue si l'une manque dans la sortie Omnis. Un token déprécié reste servi tant qu'il est consommé (`textDisabled`).
- **Correspondances retenues pour Comète** : `text.<x>` → `text.<x>.default`, `borderBrand` → `border.comete.bold`, `borderCritical` → `border.critical.bold`, `backgroundDefaultDefault` → `background.neutral.subtlest.default`, `backgroundTealSubtlestDefault` → `background.accent.teal.subtlest.default`, Tag `accent` → `background.accent.purple.*`. Les clés héritées d'avant les tokens (`primary`, `lNav*`, `porcelain*`...) sont hors périmètre.


## 2026-11-25 — `button.color.focus.border-inverted` (0.43.0)

- **Décision** (Axel) : le Button inverted a son propre anneau de focus, `button.color.focus.border-inverted` = `{border.focus-inverted}`. Le bleu de focus standard se lit mal sur `surface.inverted`.

## 2026-11-25 — Button `inverted`, `text.inverted` à états, `background.inverted.*` (0.42.0)

- **Décision** (Axel) : le Button reçoit une couleur `inverted` dans chaque apparence (contained, outlined, subtle, link, link-subtle). Elle **suit le thème**, comme `surface.inverted` : bouton pour une surface inversée (encre en clair, blanc en sombre).
- **Tokens sémantiques** (proposition B validée) :
  - `text.inverted` devient `text.inverted.default` (**CASSANT**), avec `hovered` (white.80 / cool-grey.800) et `pressed` (white.70 / cool-grey.700) pour les liens inversés.
  - `background.inverted.subtler.{default,hovered,pressed}` (white.10/20/30, en sombre grey.alpha.200A/300A/400A) : fond du contained inverted, miroir de `background.neutral.subtler`.
  - `background.inverted.subtlest.{hovered,pressed}` (white.10/20, en sombre grey.alpha.200A/300A) : survol et appui des outlined et subtle inverted.
  - Translucides pour rester justes sur tout fond inversé.
- **Tokens de composant** : `button.color.<apparence>.inverted.*`, même structure que `neutral`. Bordure de l'outlined en `border.inverted`.

## 2026-11-25 — `warning` aligné sur Figma : `orange` partout (0.41.0)

- **Décision** (Axel) : « aligne le code sur Figma ». Les fonds (`bold`, `boldest`, `subtler`, `subtlest`), `border.warning.*`, `icon.warning` et `surface.overlay.warning` passent de `yellow` à `orange`, aux mêmes paliers. `text.warning.*` l'était depuis le 19/11.
- **Raison** : Figma n'a pas de palette `yellow` (supprimée le 2026-11-20) et le warning y était orange. Le code restait en jaune sauf pour le texte.
- **Contrastes** : `text.on-light-surface` sur `warning.bold` 8,4:1 en clair et 7,0:1 en sombre. Les autres couples sont équivalents ou meilleurs.
- **Non cassant** : aucun nom ne change, seule la teinte. La palette primitive `yellow` reste publiée.

## 2026-11-25 — `background.*.boldest` sur toutes les familles (0.40.0)

- **Décision** (Axel) : palier `boldest` ajouté au fond de neutral, success, warning, critical, information et des cinq accents (`background.{famille}.boldest.{default,hovered,pressed}`), miroir de `comete.boldest` : palier 950 (survol 900, pressé 800), identique en clair et en sombre. Texte posé dessus en `text.on-dark-surface` (contraste de 13:1 à 16,8:1).
- **Fond seul** : pas de `text`, `border` ni `icon` `boldest` pour ces familles. `icon.success`, `icon.accent.*` et `border.neutral` sont des feuilles : les transformer en groupes serait cassant (option écartée par Axel).
- **Non cassant** : ajouts uniquement.

## 2026-11-24 — `border.on-dark-surface` (0.39.0)

- **Décision** (Axel) : nouveau token `border.on-dark-surface` (`white.100`, identique en clair et en sombre), pendant de `text.on-dark-surface` et `icon.on-dark-surface`.
- **Raison** : sur le navy fixe (`surface.comete`, `comete.boldest`, `brand.boldest`), `border.inverted` devient foncée en sombre et les filets disparaissent (hero de la Welcome du DS).
- **Manquent encore** : `border.on-light-surface` (pendant sur le jaune warning bold) et toute la famille `background` en `on-*-surface` (fond d'un élément posé sur une surface fixe : avatar, tag, champ). À créer au premier besoin.
- **Figma** : variable `border/on-dark-surface` créée (collection `semantics`, alias `white/100` en light et dark, portée bordures, syntaxe web `var(--border-on-dark-surface)`).

## 2026-11-24 — `text.link.*` déprécié (0.38.0)

- **Décision** (Axel) : `text.link.default`, `hovered` et `pressed` sont dépréciés (`$deprecated` dans les deux thèmes, mention DEPRECATED dans la description des variables Figma, laissées publiées).
- **Raison** : un lien est un Button link (`<Button appearance="link">`, `isInline` dans un paragraphe), en texte courant souligné via `button.color.link.*`. Plus aucun composant du DS ne lit `text.link.*` depuis alpha.197 (couleur `link` de `Text` retirée).
- **Suite** : suppression quand les apps consommatrices auront migré. Figma : seules des variables `-DEPRECATED-button` et `-DEPRECATED-badge` les aliasent encore.

## 2026-11-24 — `easing.emphasized`, ease-out franc pour les indicateurs de sélection (0.37.0)

- **Décision** : ajout de `easing.emphasized` = `cubic-bezier(0.23, 1, 0.32, 1)` (`--easing-emphasized`), validé par Axel.
- **Raison** : `easing.default` démarre lentement. Un indicateur de sélection (pastille de SideNav, pastille de BottomNav) doit réagir dès l'appui puis se poser en douceur, comme les barres de navigation iOS et Material 3. Cette courbe part vite et atterrit longuement.
- **Portée** : réservé aux changements d'état qui doivent paraître instantanés. Les entrées et sorties d'écran gardent `entrance` / `exit`.

## 2026-11-20 — Button link neutral, subtle et subtlest alignés sur Figma, Banner announcement violet (0.35.0)

**Décision** (Axel) :

- **`button.color.link.neutral.text.*`** passe de `text.link.*` (bleu) à `text.default.{default,hovered,pressed}`, comme la chaîne modifiée par Axel dans Figma. Le lien neutre est désormais de la couleur du texte courant. Le soulignement au repos (Figma) le distingue du texte.
- **`button.color.link.subtle.text`** : `hovered` = `text.subtle.hovered` (au lieu de `text.subtlest.default`), nouveau `pressed` = `text.subtle.pressed`. **`button.color.link.subtlest.text`** : `hovered` = `text.subtlest.hovered` (au lieu de `text.subtle.default`), nouveau `pressed` = `text.subtlest.pressed`. Variables créées par Axel dans Figma. Leur code syntax WEB copiait celle de `hovered`, corrigé.
- **Banner** : `announcement` et `discovery` avaient le même rôle. `discovery` est fusionné dans `announcement`, qui prend son fond violet (`background.accent.purple.bold.default`). L'ancien announcement noir (`background.neutral.bold.default`) est supprimé, ainsi que `banner.color.discovery.*`. Figma : variante discovery renommée announcement, ancienne variante noire supprimée, variables discovery supprimées.

**Contexte / raison** : report des corrections Figma d'Axel. Ferme la lacune notée le 19/11 (link subtle et subtlest sans `pressed`, `hovered` croisés).

## 2026-11-20 — `background.default` devient `background.field`, `inverted` rangé sous `surface` (0.36.0)

**Décision** (Axel) : `background.default.default` est renommé `background.field.default` (cassant). Depuis la doctrine surface vs background, « fond par défaut » prêtait à confusion avec `surface.default` : ce token est le remplissage des champs et contrôles (entrée de saisie, Checkbox non cochée, pouce du Switch, Badge, cradle du BottomNav), plus sombre que la surface en thème sombre (cool-grey 950 contre 900). `background.default.inverted` devient `surface.inverted` : c'est une surface opposée au thème sur laquelle on pose du contenu (démonstration d'un logo inversé, encart contrasté), sans sens de statut. Figma : `background/field/default` et `surface/inverted`, liaisons conservées. Propagation : DS alpha.195 (Badge, Checkbox, InputContainer, Switch, stories).

## 2026-11-20 — `surface.*` sort de `background`, doctrine surface vs background, voile du MediaPicker (0.34.0)

**Décision** (Axel) :

- **Renommage cassant** : la famille `background.surface.*` devient `surface.*`, hors de `background`, comme `elevation.surface` chez Atlassian. La hiérarchie est aplatie en même temps : le niveau `elevation` disparaît (`surface.{default, sunken, raise, overlay, mask, comete}`), parce que `--elevation-*` désigne déjà les ombres. CSS : `--background-surface-elevation-sunken-default` → `--surface-sunken-default`, `--background-surface-default` → `--surface-default`, etc. Figma : mêmes renommages dans `semantics` (liaisons conservées, code syntax mis à jour).
- **`background.surface.critical` supprimé** : doublon de `surface.overlay.critical` (mêmes valeurs), sans consommateur. Figma : renommée `DEPRECATED-surface/critical`.
- **Doctrine écrite** (README) : surface = ce sur quoi on pose du contenu, profondeur sans sens ; background = ce qu'un composant peint pour porter un sens ou une emphase. Test : la couleur dit-elle quelque chose ? background. Sinon, surface. Le cadre « Dark background » du Spinner dans Figma est relié à `surface/default` en mode sombre (Axel), conforme à la règle, et `DEPRECATED-background/alpha/default` est supprimée.
- **`surface.mask`** : hovered et pressed inversés pour suivre la correction d'Axel dans Figma. Le voile s'allège à mesure que l'on interagit : `default` 500A, `hovered` 400A, `pressed` 300A (grey-alpha en clair, dark-grey-alpha en sombre).
- **`background.default.*`** reste : c'est le remplissage des champs et contrôles (Figma : entrée de saisie, Checkbox, pouce du Switch), distinct de `surface.default` en thème sombre (cool-grey 950 contre 900). Le DS y rebranche Checkbox et Switch.

**Contexte / raison** : la question du cadre Spinner (neutral.bold ou surface.comete ?) a montré qu'aucune règle n'écrivait la frontière entre les deux familles, qui cohabitaient sous la même racine. Les DS de référence (Atlassian, Material 3, Carbon, Polaris) séparent tous couches et remplissages. Sortir la famille rend la séparation lisible dans le nom. Propagation : DS alpha.194 (28 usages), comete-icons inchangé.

## 2026-11-20 — on-light-surface / on-dark-surface, critical bold sombre, suite des tokens de composant (0.33.0)

**Décision** (Axel) :

- **Renommage cassant** : `text.on-warning` et `icon.on-warning` deviennent `text.on-light-surface` et `icon.on-light-surface`. `text.on-comete` et `icon.on-comete` deviennent `text.on-dark-surface` et `icon.on-dark-surface`. Le nom décrit la surface (claire ou sombre fixe) et non plus une famille de couleur, car les deux servent désormais à plusieurs familles. Mêmes renommages dans Figma (liaisons conservées).
- **`icon.on-light-surface` passe de cool-grey.900 à 950**, aligné sur Figma et sur `text.on-light-surface`.
- **`background.critical.bold` en sombre** aligné sur la modification d'Axel dans Figma : red 600 / 500 / 400 (au lieu de 400 / 300 / 200), pour mieux ressortir. Le repos vaut red 600 dans les deux thèmes : les textes et icônes posés dessus passent en `on-dark-surface` (blanc fixe) au lieu de `inverted` (encre en sombre). Côté tokens : `button.color.contained.critical.text`, `banner.color.critical.{text,icon}`.
- **Banner** : apparence `discovery` (nouveautés, mises à jour majeures) sur `background.accent.purple.bold`, `banner.size.icon` (Size300, largeur et hauteur de l'icône).
- **SideNav** : `side-nav.spacing.item.padding-y` à Space050 (item de 32 px sans description). `side-nav.size.width` (240 px) et `side-nav.size.header.min-height` (72 px) en valeurs brutes, `side-nav.opacity.disabled` (standard disabled par opacité), `side-nav.opacity.footer-brand` (0,5 au lieu de 0,55).
- **BottomNav** : `bottom-nav.color.item.{label,icon}.disabled` supprimés : ils aliasaient des tokens dépréciés. Le disabled passe par l'opacité seule.
- **PageToolbar** : `page-toolbar.size.search.{min-width,max-width}` (160 et 240 px) en valeurs brutes.
- **Valeurs brutes au niveau composant** : quand aucun token d'échelle ne correspond (240, 72, 160 px), la valeur est portée par le token de composant plutôt que par un nouveau token d'échelle, comme `avatar-group.spacing.overlap`. Une échelle globale ne gagne une valeur que si plusieurs composants la partagent.
- **Règle** : aucun nouvel usage d'un élément déprécié, y compris via un alias de token de composant. En cas de besoin, arbitrage d'Axel.

## 2026-11-20 — `icon.on-comete`, voiles ramenés à deux rôles (0.32.0)

**Décisions** (Axel, sur rapport d'analyse des usages Figma et code) :

- **`icon.on-comete`** créé, pendant de `text.on-comete` : `{white.100}` dans les deux thèmes, modèle de `icon.on-warning`. Les icônes de `Card bold comete / brand` passent dessus dans le DS (elles restaient en `icon.inverted`, sombres sur navy en thème sombre). Figma : `icon/on-comete` (scope SHAPE_FILL, code syntax).
- **Deux voiles, deux rôles** : `blanket.default` reste le seul voile plein écran (couche modale). `background.surface.mask` devient le voile local avec ses états `default` (chargement, zone inactive), `hovered` et `pressed` (média cliquable). Valeurs en primitives grey-alpha, jamais `black.*` / `white.*` (choix d'Axel) : clair `grey.alpha.500A / 300A / 400A`, sombre `dark-grey.alpha.500A / 300A / 400A`. Le `default` sombre passe de `grey.alpha.400A` (voile sombre) à `dark-grey.alpha.500A`, aligné sur `blanket` sombre : en thème sombre les voiles éclaircissent.
- **Supprimés** : `interaction.{hovered,pressed,hovered-MEDIAPICKER,pressed-MEDIAPICKER}` (hex bruts, zéro nœud Figma, zéro usage code) et `background.alpha.default` (même valeur que `blanket` en clair, opaque en sombre, un seul cadre de doc). Changement cassant : `--background-surface-mask` devient `--background-surface-mask-default` (aucun consommateur dans le DS).
- **Figma** : variantes hovered / pressed du MediaPicker et alias `DEPRECATED-media-picker/background/*` reliés aux nouveaux états ; `interaction/*` supprimées ; `background/alpha/default` renommée `DEPRECATED-…` tant que le cadre « Dark background » du Spinner n'a pas de surface cible (voir TODO, question background vs surface).

**Raison** : trois tokens pour un même voile sans règle d'usage ; `surface.mask` était déjà le choix de fait du MediaPicker, `interaction.*` n'a jamais été branché.

## 2026-11-20 — Tokens de composant Banner, Page, PageBar, PageToolbar, SideNav et BottomNav (0.31.0)

**Décision** (demande d'Axel, création des tokens de composant approuvée par la demande) :

- 6 nouveaux fichiers sous `tokens/component/` : `banner` (17 tokens), `page` (5), `page-bar` (10), `page-toolbar` (3), `side-nav` (46), `bottom-nav` (28). Nommage `<composant>.<catégorie>.…` (`color`, `size`, `spacing`, `radius`, `opacity`, `border-width`), tous en alias vers les tokens sémantiques ou base. `build.ts` les émet.
- Valeurs reprises du code DS : rendu inchangé. Les propriétés locales du DS (`--bar-compact-*`, `--sidenav-*`) et les valeurs en dur du bouton d'action du BottomNav (56, 68, -14, -20 px) deviennent des tokens. `--page-gutter` reste un relais CSS local (bascule responsive), alimenté par `page.spacing.gutter.{mobile,laptop}`.
- Typographie laissée hors des tokens de composant : elle suit les styles de texte et les tokens typographiques de base.
- Figma : variables miroir dans la collection `component` (code syntax WEB, alias `semantics` et `base`), liées aux composants seulement là où la valeur Figma était déjà celle du code. Les écarts sont listés dans TODO.md, à trancher par Axel avant de les lier. Les liaisons `DEPRECATED-select/option/padding/*` des items du SideNav sont remplacées.
- BottomNav : `bottom-nav.color.item.{label,icon}.disabled` aliasent `text.disabled` et `icon.disabled` (dépréciés) pour garder le rendu. À supprimer si le disabled passe à l'opacité seule.

## 2026-11-20 — Suppression de text.subtlest-inverted et logo.comete.subtlest (0.30.1)

**Décision** (Axel) :

- `text.subtlest-inverted` et `logo.comete.subtlest` supprimés : aucun consommateur (DS, comete-logos, comete-icons, applications du poste) et absents de Figma.
- Les sources JSON ont été embarquées par le commit 0.30.0 d'une session parallèle, mais le CSS publié en 0.30.0 contenait encore les deux variables. 0.30.1 régénère le CSS et l'inventaire. Patch et non mineure : rien ne les consommait.
- **Conservés, réservés au code** : `text.subtle-inverted`, `logo.comete.inverted` et `logo.comete.subtle-inverted`. L'apparence `inverted` de comete-logos (logo sur une surface opposée au thème) les consomme. Dans Figma, on pose le composant `❖ Logo / Dark` sur une surface sombre au lieu de dupliquer chaque logo en version inversée. Les variables existent dans Figma pour les parts internes du logo, documentées « code uniquement ».
- Figma (même jour) : `yellow-DEPRECATED/*` supprimé (non consommé dans le fichier). Les 3 variables ci-dessus créées dans `semantics`, masquées à la publication, et les liaisons orphelines vers l'ancienne `logo/comete/inverted` rebranchées.

## 2026-11-19 — Polices limitées à Noto Sans et Noto Sans Mono, publication Figma (0.29.0)

**Décision** (Axel) :

- `font-family.{outfit,poppins,satoshi,space-grotesk,urbanist}` supprimés (cassant, d'où 0.29.0). Seules restent `noto-sans` et `noto-sans-mono` (nouveau, déjà présent dans Figma). `font-family.code` aliase `noto-sans-mono` au lieu de la pile monospace système, comme dans Figma. Les styles de texte Figma n'utilisent déjà que ces deux familles.
- Figma : collection `DEPRECATED-components` et variables `DEPRECATED-*` du thème masquées à la publication. Elles seront remplacées par des tokens de composant au cas par cas. `comete/blue/*` et `logo/comete/*`, consommées, sont de nouveau publiées.
- Exceptions de scope notées dans TODO.md, non corrigées.

## 2026-11-19 — Button link accent sur les états d'accent, scopes Figma harmonisés (0.27.1)

**Décision** (demande d'Axel) :

- `button.color.{link,link-subtle}.accent-<famille>.text.{hovered,pressed}` pointent sur `text.accent.<famille>.{hovered,pressed}` (ils pointaient tous sur `default`). Même chose dans Figma.
- `outlined` et `subtle` inchangés : aucune couleur n'y a d'état de texte, le survol passe par le fond. En ajouter seulement pour l'accent créerait une incohérence.
- Scopes Figma harmonisés sur la règle majoritaire de chaque groupe, code syntax WEB posée partout où le nom CSS existe, orphelines renommées `DEPRECATED-` (détail dans TODO.md). Les scopes ne changent aucun rendu, seulement les propriétés proposées dans les sélecteurs.

## 2026-11-19 — Text accent : hovered/pressed ajoutés, inverted supprimés, link en blue dans Figma (0.25.0)

**Décision** (demande d'Axel) :

- `text.accent.<famille>.{hovered,pressed}` ajoutés pour les 5 familles (purple, teal, turquoise, magenta, blue-grey), sur le modèle des autres familles de texte : en clair, deux crans plus foncés que `default` (purple 800/900, les autres 900/950), en sombre, deux crans plus clairs (100/50).
- `text.accent.<famille>.inverted` supprimés : aucun usage dans le code du DS ni dans Figma (0 nœud lié, 0 alias). Les autres familles de texte n'ont pas d'inverted, l'accent était la seule exception sans raison d'être. Cassant pour un lecteur éventuel de `--text-accent-*-inverted`, d'où la version mineure.
- `text.link.*` : le dépôt pointait déjà sur `blue.600/700/800` (sombre `blue.300/200/100`). Figma pointait sur `comete/blue/*`, réaligné sur `blue/*`.

**Contexte / raison** : les accents servent de couleur de texte à des éléments interactifs (Tag, Badge, Avatar) sans états. Les inverted étaient des tokens morts.

## 2026-11-20 — text.on-comete, icon.bold aligné sur Figma (0.30.0)

**Décisions** (Axel, à partir des faiblesses du lot A) :

- **`text.on-comete`** : blanc fixe (`white.100`) dans les deux thèmes, sur le modèle de
  `text.on-warning`, pour les surfaces navy fixes (`surface.comete`, `*.boldest`).
  `text.inverted` suit le thème et tombait à 1,2:1 sur navy en sombre.
- **`icon.bold`** : le code s'aligne sur Figma, `cool-grey.950` en clair et `cool-grey.50`
  en sombre (était `cool-grey.900` dans les deux thèmes, invisible en sombre).
- `text.subtlest.inverted` : laissé tel quel, traité par ailleurs.

## 2026-11-19 — Button contained subtle / subtlest : fond au repos tokenisé (0.28.0)

**Décision** (Axel, sur capture Storybook) : `button.color.contained.{subtle,subtlest}.background.default`
créés sur `{background.neutral.subtler.default}`, comme `contained.neutral`. Les trois
couleurs neutres de `contained` partagent le même fond, seul le texte change.

**Contexte / raison** : la décision DS du 2026-11-09 (« pas de fond au repos, motif
fantôme ») n'avait jamais été effective : sans règle `background-color`, le `<button>`
héritait du gris par défaut du navigateur (`ButtonFace`). Le rendu observé avait donc un
fond, mais hors tokens. On tokenise ce rendu plutôt que de le supprimer. Figma reçoit les
deux variables dans la collection `component`.

## 2026-11-19 — Logo comète blanc en sombre, Figma réaligné sur le code (0.27.0)

**Décisions** (Axel) : `logo.comete.default` sombre passe de `comete.blue.50` à `white.100`
(Figma faisait déjà foi). Pour les valeurs `comete` et `brand`, **le code fait foi** :
Figma `background/{comete,brand}/bold` réaligné sur 700 / 800 / 900 (clair) et
50 / 100 / 200 (sombre), `subtlest` sur 100 / 200 / 300 (clair) et 950 / 900 / 800
(sombre). `border/brand` (sans suffixe, Figma seulement) renommé `DEPRECATED-border/brand`.

## 2026-11-19 — brand miroir de comete, niveau boldest, surface navy, dossier base/comete (0.26.0)

**Contexte** : chantier « descriptions des tokens ». En décrivant `brand` et `comete`,
cinq rôles divergeaient (fonds `bold` 950/900/800 contre 700/800/900, `text.default`
700 contre 900, `text.pressed`). Dérive historique : `8b9449d` a créé `comete-*` par
copie de `brand-*`, puis `25f9198` a passé `comete.bold` à 700 sans toucher `brand`.

**Décisions** (Axel) :

- **`brand` est un miroir rôle pour rôle de `comete`**, mêmes valeurs par défaut. Un
  composant rendu en `brand` doit rendre comme en `comete` sans `BrandProvider`. Pas de
  renommage (`brand-comete` / `brand-client` écartés : `brand` est le terme standard,
  `comete` ne varie jamais, `client-*` a été retiré en 0.13.0, coût cassant élevé).
- **Règle d'usage** : jamais de navy sur une surface interactive, le bleu action
  (`comete-blue-700`, `*.bold`) porte les contrôles et appels à l'action. Le navy
  (`comete-blue-950`) est l'identité et le chrome.
- **Niveau `boldest`** ajouté dans les deux familles : `background.*.boldest.{default,
  hovered,pressed}` (950/900/800, identique en clair et sombre, texte inversé),
  `text.*.boldest`, `border.*.boldest`, `icon.*.boldest` (950 en clair, 50 en sombre).
- **`icon.comete` et `icon.brand` deviennent des groupes** (`default`, `boldest`), donc
  `--icon-comete` → `--icon-comete-default` et `--icon-brand` → `--icon-brand-default`
  (cassant, même précédent que `text.<couleur>` en 0.20.0). L'alias
  `avatar.color.comete.icon` suit.
- **`background.surface.comete`** (950 en clair et en sombre) : surface navy non
  interactive, reprise de la variable Figma `background/surface/comete`.
- **Dossier `tokens/base/brand` renommé `tokens/base/comete`** (demande d'Axel, la
  collection Figma `base/brand` est devenue `base/comete`) : ce sont les primitives
  Comète. Les noms CSS `--comete-blue-*` ne changent pas, seul le chemin JSON exporté
  `tokens/base/comete/tokens.json` change.
- **Descriptions** : les nouveaux tokens inaugurent le gabarit validé (rôle, quand
  l'utiliser, quand ne pas l'utiliser, couple de contraste, nom marque).

## 2026-11-19 — Tokens disabled sémantiques dépréciés (0.24.1)

**Décision** (demande d'Axel) : `background.disabled.default`, `text.disabled`, `border.disabled` et `icon.disabled` sont marqués `$deprecated` (clair et sombre), avec une `$description` « DEPRECATED » reprise en commentaire dans le CSS. Valeurs et noms inchangés, donc version corrective. Dans Figma, les variables passent en `DEPRECATED-…` (code syntax conservée).

**Contexte / raison** : le disabled passe désormais par l'opacité (`<composant>/opacity/disabled`). Ces tokens restent lus par 24 composants du DS (73 usages) : on les garde jusqu'à leur migration, puis on les supprime. Le DS bloque tout nouvel usage par un test.

## 2026-11-19 — Tokens de composant nommés par catégorie, opacité disabled, avatar-group

**Décision** (demandes d'Axel) :

- Nommage `<composant>.<catégorie>.…` aligné sur Figma (`color`, `size`, `spacing`, `radius`, `opacity`, `border-width`). `button.json` restructuré : `button.<apparence>.<couleur>` devient `button.color.<apparence>.<couleur>` (`default` devient `neutral`), `selected` et `focus` passent sous `button.color`, `button.size.<densité>` ne garde que `height` et `icon`, `padding-x`, `padding-y` et `gap` passent sous `button.spacing.<densité>`, `radius` devient `button.radius.<densité>`. Cassant pour les lecteurs de `--button-*`.
- `button.color.link-subtle.neutral.text` aligné sur Figma : `{text.default.default}`, `{text.subtle.hovered}`, `{text.default.pressed}`.
- Disabled en opacité (option A) : `button.opacity.disabled` et `avatar.opacity.disabled` aliasent `{opacity.disabled}`. Dans Figma, `base/opacity/*` passe en pourcentage (0-100, Figma lit l'opacité ainsi), le code reste en fraction.
- `avatar` : `avatar.color.<couleur>.{background,text,icon}`, `avatar.size.<taille>.{container,icon}`, `avatar.radius`, `avatar.opacity.disabled`.
- Nouveau `tokens/component/avatar-group/tokens.json` : `avatar-group.border-width.*` (anneau de séparation, déplacé depuis `avatar`) et `avatar-group.spacing.overlap.*` (création approuvée par Axel). Le chevauchement est une marge négative (-4, -6, -8, -10, -16, -24, -32 px, 25 % du diamètre) : valeur brute négative et non alias de `Space*`, car ni le DTCG ni Figma ne savent négativer un alias. Le même nombre est lié à l'`itemSpacing` Figma et lu tel quel en `margin-left` dans le code.
- Couleur de l'anneau : pas de token. Il prend la couleur du fond du conteneur (prop `borderColor` dans le code), blanc brut #FFFFFF dans Figma sur demande d'Axel (un token de fond posé sur une bordure était incohérent).
- `autosave-indicator` : `autosave-indicator.color.*` et `autosave-indicator.spacing.gap`.
- Figma : mêmes noms dans la collection `component`, code syntax WEB posée sur toutes les variables, `button/color/subtle/default` renommé `…/neutral`.

**Statut** : publié en 0.24.0 avec l'entrée du 2026-11-18.

## 2026-11-18 — Tokens de composant Avatar et AutosaveIndicator, retrait des DEPRECATED

**Décision** (demande d'Axel, création de tokens approuvée) :

- `tokens/component/avatar/tokens.json` (60 tokens) : `avatar.size.*`, `avatar.icon-size.*` (10 à 64 px) et `avatar.border-width.*` (anneau de séparation de l'AvatarGroup, distinct du focus ring) pour les 7 tailles (xsmall à xxxlarge, 16 / 24 / 32 / 40 / 64 / 96 / 128 px), `avatar.radius` (RadiusRound, l'avatar est toujours rond), et par couleur (`neutral`, `comete`, `accent-purple`, `accent-teal`, `accent-turquoise`, `accent-magenta`, `accent-blue-grey`) `background.{default,hovered,pressed}`, `text` et `icon`, plus `avatar.selected.{background,text,icon}`. Valeurs reprises du DS. Révisé le 2026-11-19 : rayons par taille retirés (apparence carrée supprimée du code), tokens `icon` et `icon-size` ajoutés.
- `tokens/component/autosave-indicator/tokens.json` (7 tokens) : `gap` (Space025) et `{default,success,critical}.{text,icon}`.
- `build.ts` émet `avatar` et `autosave-indicator`.
- Figma : variables miroir dans la collection `component` (59 puis 60 après la révision du 2026-11-19) (alias vers `theme` et `base`, code syntax WEB). Les ❖ Avatar (216 variantes) et ❖ AutosaveIndicator y sont branchés. Variable `base/radius/radius125` ajoutée en miroir du token `Radius125` existant (elle manquait côté Figma).
- Supprimées de Figma, après vérification qu'aucun calque ne les utilisait : `DEPRECATED-spinner/*` (12), `-DEPRECATED-avatar/*` (27), `-DEPRECATED-autosave-indicator/*` (7). La collection `DEPRECATED-components` passe à 819 variables.

**Contexte / raison** : poursuite de la couche composant après Button et Spinner.

Le 2026-11-19, les 4 variables Figma `button/color/contained/{background,text}/*` (accent-purple sorti de son groupe) sont renommées `button/color/contained/accent-purple/...`. Renommage dans Figma uniquement, liaisons conservées.

**Statut** : publié en 0.24.0.

## 2026-11-18 — Tokens de composant Spinner, icônes des contrôles 16 / 24 / 32 px

**Décision** (demandes d'Axel, création de tokens approuvée) :

- Nouveau fichier `tokens/component/spinner/tokens.json` : `spinner.size.{xsmall,small,medium,large,xlarge}` (Size100 / 200 / 300 / 600 / 1200) `spinner.color.{default,inverted}` (icon.default / icon.inverted) et `spinner.color.comete.{light,dark}` (logo.comete.gradient-light / gradient-dark, dégradé du spinner en comète, approuvé par Axel le 2026-11-18). Remplacent les variables Figma `DEPRECATED-spinner/*`, recréées dans la collection `component`. `build.ts` émet désormais les composants `button` et `spinner`.
- `control.icon.default` passe à `{Size300}` (24 px) et `control.icon.touch` à `{Size400}` (32 px). Compact reste 16 px.

**Portée** : seul le Button consomme `--control-icon-*`. Ses icônes grossissent de 4 px en default et 8 px en touch.

**Statut** : publié en 0.23.0.

## 2026-11-18 — Padding horizontal touch des contrôles à 16 px, Button aliasé

**Décision** : `control.padding-x.touch` passe de `{Space150}` (12 px) à `{Space200}` (16 px). `button.size.touch.padding-x` redevient un alias de `{Control.PaddingX.Touch}` au lieu de `{Space200}` en direct.

**Contexte / raison** : le Button touch faisait exception à l'échelle `control` (règle DS « padding X ≥ 2 × padding Y », padding Y touch à 8 px). Axel a branché la variable Figma `button/spacing/touch/padding-x` sur `control/padding-x/touch`, passé à `space200`. Report dans le code. Modification de valeur, aucun token créé.

**Portée** : rendu du Button inchangé (16 px). Les champs touch (`InputContainer`) passent de 12 à 16 px de padding horizontal.

**Statut** : publié en 0.22.0.

## 2026-11-18 — Tailles d'icône des contrôles alignées sur Figma (16 / 20 / 24 px)

**Décision** : `control.icon.compact` passe de `{size250}` (20 px) à `{size200}` (16 px) et `control.icon.default` de `{size300}` (24 px) à `{size250}` (20 px). `control.icon.touch` reste `{size300}` (24 px). Les variables Figma `control/icon/*` sont réalignées sur les mêmes primitifs.

**Contexte / raison** : le Button rebuild Figma dessine ses icônes à 16 / 20 / 24 px selon la densité, alors que les tokens donnaient 20 / 24 / 24 px. Écart relevé quand le DS a recommencé à consommer `--button-icon-size` (correctif `.icon`, DS alpha.177). Alignement demandé par Axel. Modification de valeurs, aucun token créé.

**Portée** : seul le Button consomme `--control-icon-*` (via `--button-size-*-icon`). Les autres contrôles ne sont pas touchés.

**Statut** : publié en 0.21.0.

## 2026-11-09 — Réintroduction d'une couche de tokens de composants (architecture + pilote Button)

**Contexte** : audit des variables de composants Figma taguées DEPRECATED (voir
TODO.md, section 2026-11-09). 865 variables mono-mode aliasant les primitives (donc
sans light/dark) avaient été abandonnées. Demande : recréer une couche de tokens de
composants propre pour les développeurs.

**Décisions prises (arbitrages Axel)** :

- **Repartir de zéro**, composant par composant (les deprecated servent de
  référence, pas de base).
- **Portée** : couleur + dimensions. `base/control` **conservé** comme couche de
  dimensions partagée (Button + champs) : les tokens composant la **référencent**
  plutôt que de la dupliquer.
- **Collection Figma `component` mono-mode** aliasant la couche sémantique `theme`.
  Point clé : le light/dark se propage quand même, car l'alias pointe une variable
  `theme` bi-mode. C'est le correctif du défaut d'origine (les deprecated aliasaient
  les primitives sans mode). Jamais d'alias direct vers les primitives pour la
  couleur.
- **Nommage** `component` → `button/<appearance>/<couleur>/<element>/<etat>` et
  `button/size/<densite>/<prop>`. Aligné sur l'API du code (`comete`, `default`,
  `link` en couleur), pas sur l'ancien nommage Figma (`brand`/`accent`/`neutral`).
- **États transverses** : `selected` et `focus` en tokens partagés (pas par
  combinaison) ; `disabled` via opacité globale. Évite de recréer les 41 alias
  cassés (tous des `.../border/focused`).
- **Figma d'abord** : construire et valider dans Figma, puis miroiter en JSON W3C
  dans le repo (compilation Style Dictionary → CSS `--button-...`).
- **Drift code/Figma relevé** : le composant Figma `❖ Button` datait d'avant le
  split comete/brand, la densité `touch` et la fusion `shape=square`. On ne touche
  pas à la vraie page Button (utilisée dans des maquettes) : les corrections vont
  dans une page **`Button-test`** à valider d'abord.

**Fait le 2026-11-09 (pilote, échantillon représentatif)** :
- Collection Figma `component` créée + **48 variables** `button/*` (contained /
  outlined / link × default / comete / critical × états, + selected/focus + size
  default/touch), en alias vers `theme` et `base/*`.
- Page Figma **`Button-test`** créée : spécimens liés aux variables, sections Light
  et Dark. Capture validée : theming light/dark correct, densité touch correcte.
- Aucune écriture sur les collections existantes ni sur la page `❖ Button`.

**Fait le 2026-11-09 (re-sync pilote + matrice Button complète)** :
- Re-sync du pilote sur le DS livré (1.0.0-alpha.173) : `link` sans fond (4 variables
  de fond supprimées), `button/link/default/text/*` repointées vers `text/link/*`,
  ajout de `text/pressed`.
- **Matrice Button complète** dans Figma : la collection `component` porte désormais
  **123 variables** `button/*`, dérivées de `Button.module.css` (le DS fait foi).
  Couvre `contained` / `outlined` / `subtle` × {default, subtle, subtlest, comete,
  success, critical, warning, information}, `link` (couleur link + sémantiques +
  subtle/subtlest en texte), `link-subtle` (sans couleur), `selected`, `focus`,
  `size` {compact, default, touch}. Règles DS intégrées : `subtle`/`subtlest` sans
  fond au repos, `link` sans fond.
- Garde anti-régression : dry-run de résolution des cibles (0 alias cassé) avant
  création ; après création, les 123 variables se résolvent en clair ET sombre.
- Scopes posés explicitement (TEXT_FILL / FRAME_FILL+SHAPE_FILL / STROKE_COLOR /
  WIDTH_HEIGHT / CORNER_RADIUS / GAP).
- Page `Button-test` non étendue (spécimens encore sur l'échantillon d'origine).

**Fait le 2026-11-09 (miroir repo de la couche composant Button)** :
- **`tokens/component/button/tokens.json`** créé : **154 tokens** `button/*` (W3C),
  aliasant la couche sémantique pour les couleurs (`{background.*}`, `{text.*}`,
  `{border.*}`) et `base/control` + `base/spacing` pour les dimensions. Sortie CSS
  `--button-*` via une 3e étape `build.ts` (StyleDictionary, `outputReferences` →
  `var(--…)`, donc héritage automatique du thème).
- **Restructuration (CASSANT)** des tokens texte sémantiques et neutres en groupes
  `default/hovered/pressed`, pour permettre le feedback hover/press couleur des
  boutons `link`/`link-subtle` : `text.{comete,success,critical,warning,information,
  subtle,subtlest}` passent de valeur unique à groupe. **Renomme `--text-comete` →
  `--text-comete-default`** (idem pour les 7). Les consommateurs (DS inclus) doivent
  être mis à jour.
- **`warning` passe de `yellow` à `orange`** (mirror Figma : `text.warning.default`
  = `{orange.800}` au lieu de `{yellow.800}`). **Change la couleur warning globale**
  (SectionMessage, Banner…), pas seulement le bouton. Choisi pour aligner Figma↔code.
- **`background.neutral.subtlest`** ramp dark corrigé en `cool-grey` 700/800/900
  (s'assombrit au hover/press ; corrige l'illisibilité du texte subtlest en press).
- **`text.brand` NON modifié** : Figma l'a aussi groupé, mais c'est la couleur
  cliente runtime (BrandProvider) et le bouton ne l'utilise pas. À réconcilier à part.
- Validation : `pnpm build` OK, 20 tests OK, lint + typecheck OK. Les 154 `--button-*`
  sont tous des références `var(--…)`.

**Reste à faire** : (A) propager côté DS le renommage des `--text-*` (→ `-default`)
+ bump dep tokens, puis (optionnel) faire consommer `--button-*` par `Button.module.css` ;
(B) réconcilier `warning` (yellow vs orange) et `text.brand` ; (C) 6 autres composants
(Tag, Badge, Card, TextField/Field, Checkbox, Radio). NB : le repo a aussi le
changement Noto Sans en attente de livraison (session précédente).

## 2026-11-06 — `font-family/primary` passe de Poppins à Noto Sans

**Décision** : nouveau token `font-family/noto-sans` (« Noto Sans ») et `font-family/primary` → `{font-family.noto-sans}`. `font-family/poppins` est conservé pour ne casser aucun consommateur.

**Contexte / raison** : décision C de la planche de marque, validée par Vincent le 22/10/2026. Les modèles Office sont déjà en Noto Sans : le code et Office ne doivent pas diverger.

**Statut** : build régénéré, test, typecheck et lint OK. Non commité, non publié (en attente de « livre »).

## 2026-10-21 — Ajout de `radius125` (10 px)

**Décision** : ajout de `Radius125` = `{Size125}` (10 px) dans `tokens/base/radius/tokens.json`.

**Contexte / raison** : `Avatar` `xxlarge` du DS référençait `--radius125`, inexistant (coin carré). Le token comble l'échelle entre `radius100` (8 px) et `radius150` (12 px). Pas de nouvelle valeur brute, il pointe sur le primitif `Size125` existant. Création approuvée explicitement.

**Statut** : livré en 0.19.0.

## 2026-10-21 — Ajout de `text-subtle-inverted` et `text-subtlest-inverted`

**Décision** : ajout de deux tokens sémantiques dans la famille `--text-*` :

| Token | Light (texte clair sur fond foncé) | Dark (texte foncé sur fond clair) |
|---|---|---|
| `text-subtle-inverted` | `{cool-grey.300}` (#b5c1c4) | `{cool-grey.700}` (#49585b) |
| `text-subtlest-inverted` | `{cool-grey.500}` (#6f8488) | `{cool-grey.500}` (#6f8488) |

**Contexte / raison** : il existait `text.inverted` (variante par défaut) mais pas ses déclinaisons `subtle` / `subtlest`, nécessaires pour hiérarchiser du texte secondaire sur une surface inversée (fond foncé en thème clair, fond clair en thème sombre).

**Choix des valeurs** : symétrie inter-thèmes déjà établie dans le DS. L'`inverted` d'un thème reprend l'échelle directe de l'autre thème (light `text.inverted`=white.100 ≈ dark `text.default` ; dark `text.inverted`=cool-grey.950 = light `text.default`). Donc les variantes inverted de chaque thème suivent l'échelle `subtle`/`subtlest` du thème opposé. Pas de nouveau primitif, pas de valeur devinée.

**Clés JSON** : clés plates hyphénées (`text["subtle-inverted"]`), comme `border.selected-inverted`, car `text.subtle` est déjà une feuille (impossible de la nester).

**Statut** : ajouté + build + typecheck/lint/test OK. Non commité, non publié (en attente de « livre »).

## 2026-12-04 : famille de composant `illustration` (0.70.0)

Contexte : refonte des illustrations Comète en aplats. Axel a posé dans Figma (fichier Comète-icons, cadre 2082:63) la palette de l'animation NFC en clair et en sombre, et confirmé le 04/12 qu'elle vaut pour cette animation. Elle sera enrichie quand les autres illustrations seront reprises.

- Neuf tokens : `illustration.backdrop.color.surface`, `illustration.device.color.background`, `illustration.object.color.subtlest|subtle|bold|boldest.background`, `illustration.object.color.icon`, `illustration.screen.color.surface`, `illustration.stroke.color.icon`.
- Le disque de fond suit `surface.sunken` : il s'efface sur une page elle-même en `surface.sunken`, accepté par Axel. Les illustrations se posent sur `surface.default`.
- L'objet clair (badge) garde sa teinte dans les deux thèmes : ses quatre niveaux pointent sur les primitives `comete.blue.100`, `200`, `300` et `600`, faute de fond sémantique qui ne s'inverse pas. Le symbole posé dessus suit `icon.on-light-surface.comete.primary`.
- La coque de l'appareil suit `background.comete.primary.bold`, identique dans les deux thèmes. Le marine de la première version est abandonné, il ne tenait pas en sombre.
- Les ondes suivent `icon.comete.primary` et non un token de fond (accord d'Axel).
- Pas d'ombre dans les illustrations : aucun token d'ombre à créer.
- `tests/component-naming.test.ts` accepte qu'une couleur de composant pointe sur une primitive (règle « Valeur » du README, échelle propre au composant). La propriété nomme alors le rôle peint. Assouplissement fait par Claude, à confirmer par Axel.
- Figma fait foi sur les surfaces (Axel, 04/12). L'alignement n'est pas fait, voir TODO.

## 2026-12-04 : `surface.mask` sombre calé sur Figma (0.70.0)

Contexte : Axel a mis à jour les variables `surface/mask/*` dans Figma et demandé de reporter le changement dans le code.

- En thème sombre, `surface.mask.default`, `hovered` et `pressed` pointent sur `dark-grey.alpha.500A`, `400A` et `300A` (ils pointaient sur `grey.alpha.*`, soit un voile foncé sur fond foncé, peu visible).
- Le thème clair ne change pas (`grey.alpha.500A`, `400A`, `300A`).
- Les primitives alpha sont identiques entre Figma et le code, aucune valeur nouvelle.

## 2026-12-04 : surfaces calées sur Figma (0.71.0)

Contexte : Axel a revu les variables `surface/*` dans Figma et validé leurs valeurs (« ok, à reporter dans le code »). Figma fait foi.

- Sombre : `surface.default` sur `dark-grey.solid.300`, `surface.sunken.default` sur `100`, `surface.overlay.default` sur `200`, `surface.raise` sur `grey.solid.950`, `900` et `800`.
- Clair : `surface.inverted` sur `dark-grey.solid.400`.
- `surface.sunken.hovered` et `pressed` sont retirés dans les deux thèmes (Axel, 04/12) : absents de Figma. Changement cassant, le seul usage connu (survol d’InputContainer) passe sur `surface.sunken.default`.
- Liste de référence des contrastes régénérée avec l’accord d’Axel : une paire de plus (`text.default.subtlest.default` sur `surface.sunken.default` en sombre), trois paires de moins sur `surface.raise.pressed` sombre.

## 2026-12-04 : pastilles de résultat des illustrations (0.72.0)

Contexte : les pastilles de succès et d’échec de `NfcBadgeScan` lisaient directement les sémantiques, faute de token `illustration` dédié. Axel demande d’ajouter les variables manquantes (success, critical).

- Nouvel enfant `result` : `illustration.result.color.success.background` et `illustration.result.color.critical.background`, alias de `background.success.bold.default` et `background.critical.bold.default`.
- Le symbole posé sur la pastille reste sur `icon.on-dark-surface`, sans token de composant (même règle que pour les icônes du bouton, Axel, 04/12).

## 2026-12-04 : thème posé sur un bloc (0.73.0)

Contexte : avec `data-theme` posé sur un bloc et non sur `<html>`, les tokens de composant gardaient le thème de la racine, et un bloc clair dans une page sombre restait sombre. Recommandation validée par Axel (« ok, mets ça en place point par point »).

- Les tokens de composant sont émis sous `[data-theme], :root`. Un `var()` se résout sur l’élément où il est déclaré : il faut donc le redéclarer sur chaque bloc thémé.
- Le sémantique clair est émis sous `[data-theme="light"], :root`.
- `:root` reste en dernier dans chaque liste de sélecteurs, pour que les outils qui lisent le CSS par le motif `:root {` continuent de fonctionner.
- Les primitives restent sur `:root` seul : elles ne dépendent pas du thème.
- Un test garde les sélecteurs et vérifie qu’aucun token lisant le thème ne reste sur `:root` seul.

## 2026-12-04 : sous-titre de la barre de page (0.74.0)

Contexte : l'outil terrain MCE affiche le site actif sous le titre de la barre de page (propriété `subtitle` de ❖ PageBar dans Figma). Axel demande de publier.

- Nouveau token `page-bar.color.subtitle`, alias de `text.default.subtle.default`.
- Ajouté aux paires de contraste du fond compact, à côté du titre.

## 2026-12-05 : thème de bloc robuste, color-scheme et tokens de mécanique (0.76.0)

Contexte : rapport « Thème posé sur un bloc : pratiques du marché et recommandations » (12 design systems étudiés). Axel demande de traiter tout le rapport et autorise la création de tokens.

- `color-scheme` est posé par chaque sélecteur de thème : `light` sous `[data-theme="light"], :root`, `dark` sous `[data-theme="dark"]` et dans le repli `prefers-color-scheme`. Contrôles natifs et ascenseurs non stylés suivent le thème, sur `<html>` comme sur un bloc (modèle Atlassian, Carbon, Spectrum).
- Quatre sémantiques portent une différence de thème que le design system écrivait en règles `[data-theme="dark"] .composant` (17 règles, fausses dans un bloc clair imbriqué dans une page sombre) :
  - `background.skeleton.default` : `black.8` en clair, `white.8` en sombre.
  - `background.scrollbar.default` et `hovered` : `cool-grey.500` et `600` en clair, `400` et `300` en sombre.
  - `background.scroll-shadow.default` : `cool-grey.200` en clair, `dark-grey.solid.100` en sombre.
- Ces fonds ne portent aucun contenu : ils sont dispensés de paires de contraste (`tests/contrast.rules.ts`). Le pouce est en revanche déclaré comme élément posé sur `surface.default` (seuil 3:1, WCAG 1.4.11).
- Choix de Claude, à confirmer par Axel : un seul pouce d’ascenseur. Le design system en avait deux en clair (`grey.solid.500` pour ScrollArea, `cool-grey.500` pour les zones défilantes natives). La valeur retenue est celle des zones natives, qui reste dans la rampe `cool-grey`. Le pouce de ScrollArea fonce donc d’un cran en clair. Le sombre ne change pas.
- Le README documente le contrat de sélecteurs à viser pour surcharger un token, et renvoie les outils vers `tokens.flat.json`.

## 2026-12-09 : surfaces sombres et gris sombre 200 calés sur Figma (0.82.0)

Contexte : Axel a mis à jour dans Figma des variables de surface et de gris et demande de les reporter dans le code. Figma fait foi. Relevé complet des primitives grises (`grey`, `dark-grey`, `cool-grey`, `blue-grey`) et de toute la collection `semantics` : seuls les écarts ci-dessous concernent les gris et les surfaces.

- Primitive `dark-grey.solid.200` : `#26272a` (au lieu de `#202124`). Elle porte `surface.overlay.default` en sombre, qui s’éclaircit d’autant.
- Sombre : `surface.default` sur `dark-grey.solid.100` (au lieu de `300`), `surface.sunken.default` sur `dark-grey.solid.50` (au lieu de `100`), `surface.raise.default` sur `dark-grey.solid.300` (au lieu de `grey.solid.950`).
- Le clair ne change pas. Les paires de contraste sous le seuil restent les mêmes (207, liste de référence inchangée).

## 2026-12-09 : surfaces sombres corrigées, bordures bold et double contour des calques (0.83.0)

Contexte : Axel a corrigé dans Figma la hiérarchie sombre et les états de raise relevés en 0.82.0, demande d’aligner les bordures sur Figma et de reporter ses changements sur les couleurs et le Popover. Relevé complet (empreinte par famille de toutes les variables couleur et nombre de Figma comparée à `tokens.flat.json`, puis détail des familles divergentes).

- Sombre : `surface.raise.default`, `hovered`, `pressed` sur `dark-grey.solid.200`, `300`, `400`. `surface.overlay.default` sur `dark-grey.solid.300`. Le calque redevient plus clair que la surface surélevée.
- Clair : `border.comete.primary.bold` et `border.brand.bold` sur `comete.blue.700` (au lieu de `900`). Suivent Button outlined, Card outlined, Avatar.
- Sombre : `border.surface.raise` sur `dark-grey.solid.100` (au lieu de transparent).
- `border.surface.overlay` est scindé comme dans Figma : `border.surface.overlay-outer` (contour extérieur, `border.neutral.subtlest` en clair, `black.90` en sombre) et `border.surface.overlay-inner` (filet intérieur, `border.invisible` en clair, `dark-grey.solid.400` en sombre). Création validée par Axel en les créant dans Figma. `border.surface.overlay` reste en alias déprécié de `overlay-outer`.
- `drawer.color.border` suit Figma et passe sur `border.surface.overlay-inner`.
- `bottom-nav.color.item.icon.default` sur `icon.neutral.subtle` (Figma).
- Non reporté : `page.spacing.gutter.mobile` (Figma 16, code 12), qui n’est pas une couleur.
- Contrastes : 8 paires sorties de la liste de référence (207 → 199), aucune ajoutée.

## 2026-12-09 : tokens de composant Popover, ombre de défilement sombre, gouttière mobile (0.84.0)

Contexte : Axel demande de traiter le Popover (tokens de composant, arrondis concentriques), de garder l’ombre de défilement fonctionnelle en sombre et de reporter la gouttière mobile de Figma.

- Nouvelle famille `popover` (création demandée par Axel) : `border-width`, `color.border.outer`, `color.border.inner`, `color.surface`, `elevation`, `radius` (`Radius150`), `size.min-width` (240px, comme le code). Les panneaux des sélecteurs et Spotlight en reprennent le style.
- Arrondis concentriques sans second conteneur : le filet intérieur est la bordure de la boîte, le contour extérieur une ombre pleine de même épaisseur posée au-dehors. Les deux partagent le centre de `popover.radius`, le navigateur calcule seul les arrondis (rayon plus ou moins l’épaisseur). Aucun contenu ne peut recouvrir le filet, contrairement à une ombre interne. Même géométrie dans Figma : cadre au contour extérieur (`OUTSIDE`) et enfant au filet intérieur (`INSIDE`), liés à la même variable de rayon.
- `background.scroll-shadow.default` sombre passe sur `black.100` (au lieu de `dark-grey.solid.100`). L’encre doit rester plus sombre que toute surface sombre, page comprise, depuis que la page vaut `dark-grey.solid.100`. Avec le mélange à 65 % du DS, l’écart reste de l’ordre de celui du clair.
- `page.spacing.gutter.mobile` passe sur `Space200` (16 px), comme Figma.


## 2026-12-13 : niveau `subtle` des couleurs d’icône de statut (0.85.0)

- **Décision** : les rôles de statut des icônes peuvent avoir un niveau `subtle`, réservé à l’accent d’une icône duotone. Le niveau actuel (`icon.warning`, etc.) reste celui d’une icône seule, lisible à 3:1. Premier token : `icon.warning.subtle` (même teinte que `background.warning.bold.default`, dans les deux thèmes).
- **Contexte** : l’accent jaune de l’icône Edit était lié à un token de fond. Pas de déclinaison subtlest à boldest : une quarantaine de tokens sans usage. Les autres rôles (`success`, `critical`, `information`) recevront leur `subtle` au premier besoin.
- **Conséquence** : `icon.warning` devient un groupe (`$root` + `subtle`). Le nom CSS `--icon-warning` ne change pas, les références JSON s’écrivent `{icon.warning.$root}`. Variable Figma `icon/warning/subtle` créée (VariableID:22124:11).

## 2026-12-19 : SideNav, gouttière et marge basse d'en-tête propres au rail (0.102.0)

- Décision : `side-nav.spacing.rail.gutter` (Space050) et `side-nav.spacing.rail.header-padding-bottom` (Space300).
- Contexte : la gouttière du rail passe à 4 px (ajustement d'Axel dans Figma, valeur jusque-là non liée). La marge basse de l'en-tête en rail porte l'en-tête à la hauteur du mode déployé, pour que le premier item ne remonte pas au changement de mode.

## 2026-12-19 : Figma, fin des variables dépréciées de `semantics` hors disabled

- Décision (Axel) : les 9 `DEPRECATED-surface/overlay/*` sont reliés à `surface/overlay`, `DEPRECATED-skeleton/subtle` à `background/skeleton/default`, l’alias Tag outlined brand de `DEPRECATED-border/brand` à `border/brand/bold`. Les 11 variables sont supprimées après vérification du fichier entier par l’API REST.
- Décision (Axel) : les 4 `*.disabled` restent marquées dépréciées (préfixe, description, masquées de la publication) et disparaissent au fur et à mesure de la création des tokens de composant, sans migration dédiée.
- Contexte : une surface ne porte pas de sens, d’où l’absence d’équivalent de statut. Le Skeleton du code n’a qu’une teinte.

