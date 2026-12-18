# @aexae/comete-design-tokens

Design tokens de l'écosystème Comète, compilés en **CSS custom properties** avec support natif du **light / dark mode**.

Source de vérité : des fichiers JSON au format [W3C Design Tokens](https://www.w3.org/community/design-tokens/), compilés par [Style Dictionary 5](https://styledictionary.com/) en un fichier CSS unique.

## Installation

Le package est publié sur GitHub Packages. Configurer le registry dans un `.npmrc` :

```ini
@aexae:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NPM_AUTH_TOKEN}
```

### Authentification

GitHub Packages exige un token même en lecture. L'organisation `aexae` **interdit les PAT classic dont la durée de vie dépasse 90 jours** — le plus simple est d'utiliser le token OAuth de la CLI `gh` (non soumis à cette règle) :

```bash
gh auth refresh -h github.com -s read:packages   # une fois, ajoute le scope
export NPM_AUTH_TOKEN=$(gh auth token)            # dans le shell qui lance l'install
```

> Alternative : un PAT *fine-grained* (permission **Packages: Read**) ou classic à expiration ≤ 90 jours, placé dans `NPM_AUTH_TOKEN`.

```bash
pnpm add @aexae/comete-design-tokens
```

```css
@import "@aexae/comete-design-tokens/css";
```

Les fichiers JSON sources sont également exposés : `@aexae/comete-design-tokens/tokens/theme/light.json`, etc.

## Utilisation

```css
.component {
  color: var(--text-neutral-boldest-default);
  background: var(--background-neutral-subtle-default);
  border: 1px solid var(--border-neutral-subtle);
  border-radius: var(--radius075);
  padding: var(--space100) var(--space200);
  box-shadow: var(--elevation-small);
  transition: background var(--duration-fast) var(--easing-default);
}
```

Le thème se pilote via l'attribut `data-theme` :

```html
<html data-theme="dark">
```

Trois niveaux de résolution :

1. `:root` et `[data-theme="light"]` — tokens sémantiques du thème **clair** (défaut)
2. `[data-theme="dark"]` — overrides du thème **sombre**
3. `@media (prefers-color-scheme: dark)` appliqué à `:root:not([data-theme="light"])` — bascule automatique quand aucun thème n'est explicitement choisi

L'attribut peut aussi se poser sur un bloc (`<div data-theme="dark">`, aperçus clair et sombre côte à côte) : le sémantique et les tokens de composant sont redéclarés sur tout élément `[data-theme]`, le bloc est donc thémé en entier. Les primitives restent sur `:root`.

Chaque sélecteur de thème pose aussi `color-scheme` (`light` ou `dark`) : les contrôles natifs, les ascenseurs non stylés et la fonction CSS `light-dark()` suivent le thème, sur `<html>` comme sur un bloc.

### Surcharger un token sémantique (contrat de sélecteurs)

Une application ou une marque peut redéfinir un token sémantique. La surcharge doit viser **les mêmes sélecteurs que ce fichier**, dans une feuille chargée après `comete-tokens.css` :

```css
/* Clair */
[data-theme="light"],
:root {
  --background-brand-bold-default: #7a1fa2;
}

/* Sombre */
[data-theme="dark"] {
  --background-brand-bold-default: #c58af9;
}

/* Sombre choisi par le système, sans data-theme */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --background-brand-bold-default: #c58af9;
  }
}
```

Une surcharge posée sur `:root` seul est **écrasée dans tout bloc thémé** : un élément `[data-theme]` redéclare l’ensemble du sémantique. Un token de composant se surcharge sous `[data-theme], :root`. Ne jamais écrire de règle `[data-theme="dark"] .composant` : elle suit l’ancêtre sombre le plus lointain, pas le bloc le plus proche. La différence de thème se porte par un token.

Pour lire les tokens depuis un outil, utiliser `build/tokens.flat.json` plutôt que de chercher un sélecteur dans le CSS : l’ordre et la liste des sélecteurs ne sont pas un contrat.

## Contenu

Un fichier CSS — `build/css/comete-tokens.css` — contenant **629 custom properties** : 385 primitives et 244 tokens sémantiques (déclinés light + dark).

### Primitives

| Groupe | Contenu |
|---|---|
| Couleur | 15 palettes chromatiques : `comete-blue`, `comete-yellow`, `blue`, `blue-grey`, `cool-grey`, `green`, `lime`, `magenta`, `orange`, `purple`, `red`, `teal`, `turquoise`, `grey-solid`, `dark-grey-solid` — échelle 50 → 950 ; plus `black` et `white` en échelle d'opacité (0 → 100) |
| Typographie | 2 familles (`--font-family-primary` = Noto Sans, `--font-family-code` = Noto Sans Mono), 4 graisses, 2 échelles de taille (`ui-*` et `hero-*`), line-heights, letter-spacings, paragraph spacing / indent |
| Espacement | `--space0` → `--space1600` |
| Sizing | `--size0` → `--size12800` |
| Radius | `--radius0` → `--radius300` |
| Ombres | `--shadow-key-0..6`, `--shadow-ambiant-0..6` et les composites `--elevation-none/xsmall/small/medium/large/xlarge/xxlarge` |
| Animation | `--duration-*` (instant → slower), `--easing-*` (default, entrance, exit, linear) |
| Contrôles | `--control-{height,radius,padding-x,icon}-{compact,default,touch}` — densité partagée par les composants interactifs |
| Divers | `--z-index-*` (hide → toast), `--opacity-*`, breakpoints `--breakpoint-{watch,mobile,tablet,laptop,desktop,tv}` (0 / 280 / 600 / 1200 / 1536 / 1920 px, miroir de `BREAKPOINTS` du DS) |

#### Échelle d'espacement (`--space*`)

Base : `--space100` vaut **8 px**. Chaque cran suit la formule `(numéro / 100) × 8 px` (donc `--space050` = 4 px, `--space200` = 16 px, `--space800` = 64 px). Les tokens sémantiques `--space*` aliasent les primitives `--size*` (px bruts), à utiliser pour `gap` / `padding` / `margin` dans les composants (jamais de px en dur).

| Token | px | Token | px |
|---|---|---|---|
| `--space0` | 0 | `--space300` | 24 |
| `--space025` | 2 | `--space350` | 28 |
| `--space0375` | 3 | `--space400` | 32 |
| `--space050` | 4 | `--space500` | 40 |
| `--space075` | 6 | `--space600` | 48 |
| `--space100` | **8** | `--space700` | 56 |
| `--space125` | 10 | `--space800` | 64 |
| `--space150` | 12 | `--space1000` | 80 |
| `--space200` | 16 | `--space1200` | 96 |
| `--space250` | 20 | `--space1600` | 128 |

### Sémantiques

Six familles (plus `surface`), déclinées par **intention**, puis par **niveau** (`subtlest`, `subtle`, `bold`, `boldest`), puis par **état** (`default`, `hovered`, `pressed`). Les noms suivent les variables Figma de la collection `semantics`. Les compteurs excluent les tokens dépréciés, gardés comme alias le temps de la migration :

| Famille | Intentions |
|---|---|
| `--background-*` (158) | `field`, `neutral`, `inverted`, `comete` (`primary`, `secondary`), `cycle` (`day`, `night`), `brand`, `selected`, `focused`, `success`, `warning`, `critical`, `information`, `accent` |
| `--surface-*` (22) | `default`, `sunken`, `raise`, `overlay`, `mask`, `comete`, `inverted` (voir la doctrine background vs surface) |
| `--border-*` (34) | `neutral` (`subtlest` à `boldest`), `focused` et `selected` (`default`, `inverted`), `inverted`, `invisible`, `comete` (`primary`, `secondary`), `cycle` (`day`, `night`), `brand`, `success`, `warning`, `critical`, `information`, `accent` |
| `--text-*` (445) | `default`, `inverted`, `comete` (`primary`, `secondary`), `cycle` (`day`, `night`), `brand`, `success`, `warning`, `critical`, `information`, `accent`, chacun en `subtlest` / `subtle` / `bold` / `boldest` × état. `on-dark-surface` et `on-light-surface` reprennent la même grille pour `neutral` et chaque couleur. `selected`, `link` (déprécié) |
| `--icon-*` (41) | `neutral` (`subtlest` à `boldest`), `inverted`, `selected`, `comete` (`primary`, `secondary`), `cycle` (`day`, `night`), `brand`, `success`, `warning`, `critical`, `information`, `accent`, `on-dark-surface` et `on-light-surface` (neutre et par couleur). Pas de niveau `default` |
| `--logo-*` (8) | `comete` : `default`, `neutral`, `inverted`, `subtle`, `subtle-inverted`, `gradient-light`, `gradient-dark`. `placeholder.default` : logo client neutre des bases de démo |

Hors thème, dans `tokens/base` : `--border-width-*` (3, `default`, `selected`, `focused`) et `--opacity-disabled`, `--opacity-overlay`. Les tokens de composant pointent dessus plutôt que sur une taille ou un pas d’opacité.

#### `comete-*` vs `brand-*`

- **`comete-*`** — couleurs fixes de la marque Comète, jamais surchargées par un client. `comete-primary-*` porte le bleu (actions, repères), `comete-secondary-*` le jaune de la comète, réservé aux filets, aux éléments de décoration et aux mots mis en avant. Les anciens noms sans `primary` restent en alias dépréciés.
- **`brand-*`** — charte du client, surchargeable à l'exécution. **Miroir rôle pour rôle de `comete-primary-*`**, mêmes valeurs par défaut (bleu Comète). Le design system fournit un `BrandProvider` qui génère et injecte ces valeurs.

Chaque famille porte quatre niveaux d'emphase de fond : `subtlest`, `subtle`, `bold` (bleu action, `comete-blue-700` en clair et `comete-blue-500` en sombre, pour les contrôles et appels à l'action) et `boldest` (le palier le plus contrasté, `comete-blue-950` en clair et `comete-blue-200` en sombre, cartes bold et bandeaux, jamais sur un contrôle). Les deux suivent le thème. `text`, `border` et `icon` ont aussi leur `boldest`. La surface navy non interactive est `--surface-comete` (identique en clair et en sombre).

#### `surface-*` vs `background-*` (doctrine)

- **Surface** : ce sur quoi on pose du contenu. Page, panneau, carte, dialogue, menu, cellule. Une surface ne porte pas de sens, elle porte une **profondeur** : `sunken` (en retrait), `default` (la page), `raise` (carte, panneau), `overlay` (menu, popover, dialogue). Un contenant a une seule surface, un contenant imbriqué monte d'un cran. Les tokens `text-*`, `border-*` et `icon-*` sont calibrés sur `--surface-default`. `mask` est le voile local posé sur un élément (chargement, média cliquable), `comete` la surface navy fixe des en-têtes et pages de présentation, `inverted` la surface opposée au thème (encre en clair, blanc en sombre) pour un encart contrasté.
- **Background** : ce qu'un composant **peint pour dire quelque chose**. Neutre, marque, statut, sélection, avec une échelle d'emphase (`subtlest` → `boldest`) et des états (`hovered`, `pressed`). Un background se pose sur une surface, jamais l'inverse. `--background-field-default` est le remplissage des champs et contrôles (entrée de saisie, case à cocher, pouce du Switch).
- **États d'une surface** : une surface ne porte pas de sens, mais elle peut porter un état d'interaction quand le contenant entier est la cible (carte ou tuile cliquable) : `surface.raise.hovered` / `pressed`. On ne mélange jamais une surface au repos et un background dans ses états. Les surfaces colorées `surface.overlay.<statut et accent>` sont dépréciées (0.58.0) : un statut passe par un background.
- **Test de décision** : la couleur dit-elle quelque chose (emphase, statut, marque) ? Background. Elle ne dit que la profondeur de ce qui est posé dessus ? Surface. Un cadre de démonstration « fond sombre » est donc `--surface-default` en thème sombre, pas un background.

#### Couleurs `disabled` (doctrine)

Les tokens `disabled` (fond, texte, icône, bordure) pointent sur les primitives **alpha** (`black-*` en thème clair, `white-*` en thème sombre), jamais sur des gris solides (`grey.solid`).

Pourquoi : un fond disabled en gris solide s'empile avec un texte disabled en gris solide et écrase le contraste (environ 1,27:1, illisible). Une couleur alpha se compose avec la surface réelle sous l'élément. Résultat : le contraste texte sur fond disabled remonte à **2,62:1** en clair et **3,42:1** en sombre, et le fond disabled s'adapte à n'importe quelle surface (Card, Menu, SideNav) au lieu de plaquer un gris fixe. WCAG 1.4.3 exempte les éléments disabled, mais on reste bien au-dessus du seuil de perceptibilité.

Correspondance (clair via `black`, sombre via `white`, même opacité) :

| Rôle | Primitive | Opacité |
|---|---|---|
| `background-disabled-default` | `black` / `white` | 10 % |
| `border-disabled` | `black` / `white` | 20 % |
| `text-disabled`, `icon-disabled` | `black` / `white` | 40 % |

Règle : pour tout nouveau token ou composant disabled, réutiliser ces primitives alpha. Ne jamais revenir à un gris solide, ce qui réintroduirait la régression de contraste et la perte d'adaptation à la surface.

### Tokens de composant : nommage (règle)

Règle décidée par Axel le 2026-11-26, ordre catégorie d’abord le 2026-12-03 (modèle du Button). Tout token de `tokens/component/**` la respecte. Le test `tests/component-naming.test.ts` la vérifie sur les familles déjà conformes (`card`). Les autres la rejoignent au fil de leur mise en conformité (TODO.md).

```
composant . [enfant…] . catégorie . [variante…] . propriété . état
```

- **Composant** : nom kebab-case du composant (`button`, `side-nav`, `quick-actions-menu`).
- **Enfant** : sous-élément du composant, du plus englobant au plus fin (`card.drag-handle`, `quick-actions-menu.item`). Il passe **avant** la catégorie : chaque enfant a ses propres dossiers `color`, `size`… Les tokens de la racine du composant (la barre, le panneau, le voile) n’ont pas d’enfant. Les enfants d’une famille conforme sont déclarés dans `CHILDREN` du test.
- **Élément nommé** : un morceau visuel qui a sa propre forme (pastille, anneau, pastille d’icône) est un enfant nommé, à la Material 3 : `bottom-nav.item.indicator`, `bottom-nav.action.cradle`. On ne le traduit pas en état artificiel (`radius.item-selected`).
- **Catégorie** : `border-width`, `color`, `duration`, `easing`, `elevation`, `opacity`, `radius`, `size`, `spacing`. Une seule par token, juste après le composant ou l’enfant. Toutes les couleurs d’un composant sont donc sous `composant.color`, toutes ses tailles sous `composant.size`, et de même dans Figma (`card/color/…`).
- **Variante** : apparence, couleur, taille, densité, breakpoint, **après** la catégorie : `button.color.contained.critical…`, `card.color.subtle.success…`, `card.elevation.raised`, `button.size.compact.height`. Plusieurs variantes s’écrivent de la plus large à la plus fine (apparence puis couleur).
- **Propriété** : pour `color`, la **famille sémantique** de l’alias, premier segment de sa référence : `background`, `text`, `icon`, `border`, `surface`, `blanket`, `logo` (jamais `label`, `title`, `fill`, ni la propriété CSS). Un séparateur peint en `background` CSS mais aliasé sur `border.subtle` s’appelle `color…border`. Pour les autres catégories, la propriété nomme la mesure (`height`, `icon`, `gap`, `padding-x`, `transition`), ou disparaît quand la catégorie suffit (`card.radius`).
- **État** : toujours en **feuille**, après la propriété, avec le vocabulaire des sémantiques : `default`, `hovered`, `pressed`, `selected`, `disabled`, `focus`, `dragged`. Les états combinés sont composés : `selected-hovered`, `focus-inverted`. Un état commun à toutes les variantes se place directement après la catégorie : `card.color.border.selected`, `card.elevation.dragged`.
- **Valeur** : un token de composant pointe vers le sémantique **du même rôle** quand il existe : un contour vers `border-width.default`, une sélection vers `border-width.selected`, un focus vers `border-width.focused`, pas vers `Size0125` ou `Size025`. Une **échelle propre au composant** (valeur indexée sur sa taille, sans rôle partagé) pointe sur les primitives : l’anneau de l’AvatarGroup (`avatar-group.border-width.*`, de `xsmall` à `xxxlarge`), le filet épais de la SideNav. Ne jamais emprunter un sémantique pour sa seule valeur : il bougerait avec un rôle qui n’est pas le sien.

Un token de composant se lit comme l’alias qu’il pointe : `card.color.bold.critical.background.hovered` → `{background.critical.bold.hovered}`.

**Cohérence des alias** : les états d’un même rôle pointent vers la même famille sémantique (jamais une `surface` au repos et des `background` au survol). Une incohérence relevée dans le code existant se signale et s’arbitre avant de créer le token, elle ne se recopie pas.

Exemples :

| Token | Lecture |
|---|---|
| `card.border-width.selected` | catégorie, état |
| `card.color.border.selected` | catégorie, propriété, état commun à toutes les variantes |
| `card.color.outlined.success.border` | catégorie, variantes (apparence, couleur), propriété |
| `card.color.raised.surface.hovered` | catégorie, variante, propriété (famille de l’alias), état |
| `card.drag-handle.color.icon` | enfant, catégorie, propriété |
| `card.elevation.outlined.hovered` | catégorie, variante, état |
| `button.size.compact.height` | catégorie, variante (densité), propriété |
| `bottom-nav.item.indicator.color.background` | élément nommé sous l’enfant |

### Ordre des tokens (règle)

Règle décidée par Axel le 2026-12-03. Dans les sources JSON comme dans Figma, des tokens frères sont triés **par ordre alphabétique**, sauf quand ils appartiennent tous à une même **suite logique**, qui prévaut :

| Suite | Ordre |
|---|---|
| États | `default`, `hovered`, `pressed`, `selected`, `selected-hovered`, `selected-pressed`, `focus`, `focused`, `focus-inverted`, `disabled`, `dragged` |
| Densités | `compact`, `default`, `touch` |
| Tailles | `xxsmall` à `xxxlarge` |
| Breakpoints | `watch`, `mobile`, `tablet`, `laptop`, `desktop`, `tv` |
| Niveaux | `subtlest`, `subtle`, `bold`, `boldest` |
| Rôles de couleur | `neutral`, `inverted`, `comete`, `brand`, `success`, `warning`, `critical`, `information`, `accent` |
| Accents | `purple`, `teal`, `turquoise`, `magenta`, `blue-grey` |

Un groupe qui mêle une suite et d’autres clés est alphabétique : `card.color` contient `bold`, `border`, `outlined`, `raised`, `subtle`. `pnpm tokens:sort <fichier.json>` trie un fichier (`scripts/token-order.ts`), le test vérifie les familles conformes. Dans Figma, l’ordre du panneau des variables est celui de création : une famille réordonnée y est recréée dans l’ordre, liaisons reportées.

### Descriptions des tokens (règle)

Règle validée par Axel le 2026-12-02, après un audit de 11 design systems (Atlassian, Primer, Polaris, Carbon, SLDS 2, Spectrum, Material 3, Fluent 2, DSFR, Codex, spécification DTCG). Elle vaut pour le `$description` des fichiers `tokens/**` et pour la description des variables Figma, qui doivent rester identiques. Le test `tests/descriptions.test.ts` la vérifie.

**Pour tous les tokens**

- En français, au présent. 1 à 3 phrases courtes, **240 caractères au plus** (lisible dans l'Inspect de Figma). Sans tiret cadratin ni point-virgule.
- Les autres tokens sont cités en notation à points : `text.inverted.boldest.default`.
- Ordre fixe, une phrase par partie :
  1. **Rôle et usage** : où et pour quoi employer le token, jamais à quoi il ressemble.
  2. **Exemples** : « Exemples : carte, tuile. » avec de vrais composants du DS.
  3. **Appariement**, s'il existe : « Texte en text.on-dark-surface.neutral.boldest.default. », « À combiner avec une élévation. »
  4. **Exclusion**, seulement si une confusion est probable : « Pas pour … (utiliser …). »
- **Ne jamais écrire** :
  - la valeur : hex, px, palier de primitive, « X en clair, Y en sombre ». La valeur change, la description resterait fausse ;
  - l'historique ou la justification d'un choix (« aligné sur… », « était… », numéro de version) : c'est le rôle du CHANGELOG et de `DECISIONS.md` ;
  - une simple reprise du nom (« Texte subtlest »).

**Par niveau**

| Niveau | Contenu | Exemple |
|---|---|---|
| Primitive (`base/*`) | Une phrase commune à la famille, qui renvoie vers les sémantiques. Le contexte va dans la `$description` du groupe. | `cool-grey.500` : « Gris froid de la palette Comète. Primitive à ne pas appliquer directement : passer par un token de texte, de fond ou de bordure. » |
| Sémantique, état `default` | Les quatre parties dans l'ordre. | `surface.raise.default` : « Surface surélevée au-dessus de la page. Exemples : carte, tuile, panneau détaché. À combiner avec une élévation. Pas pour un calque flottant (utiliser surface.overlay.default). » |
| Sémantique, états `hovered` et `pressed` | Une phrase type. | « État survolé de background.comete.bold.default. » |
| Composant | Composant, variante et état, puis seulement ce qui s'ajoute à l'alias. Ne pas recopier la description de l'alias. | `button.color.contained.comete.background.default` : « Fond au repos du bouton contained comete. Texte en button.color.contained.comete.text.default. » |
| Déprécié | `$description` commence par `DEPRECATED : ` (marqueur lu par les gardes du DS dans le commentaire CSS), puis l'action : « utiliser X. » ou « sans remplaçant direct, … ». `$deprecated` nomme le remplaçant : « Remplacé par `X` (raison, version). » ou « Sans remplaçant direct : raison. ». Accents graves et pas d'accolades : Style Dictionary résoudrait `{X}` en valeur. | `$description` : « DEPRECATED : utiliser text.default.subtle.default. » `$deprecated` : « Remplacé par `text.default.subtle.default` (renommage, tokens 0.52.0). » |

Autres exemples :

- `text.neutral.subtlest.default` : « Texte tertiaire. Exemples : métadonnées, horodatage, aide sous un champ, placeholder. Pas pour un texte essentiel ni pour un texte désactivé. »
- `border.focused.default` : « Anneau de focus clavier des éléments interactifs. Pas pour indiquer une sélection ou un survol seul. Sur fond sombre ou inversé, utiliser border.focused.inverted. »

**Ce que le test vérifie** : une description sur tout token non déprécié, primitives comprises, pas de hex, pas de valeur (px, rem, %, nombre seul), pas de nom de couleur (jaune, rouge, vert, bleu, navy…), pas de tiret cadratin ni de point-virgule, apostrophe typographique (’) et pas de chevrons (Figma réencode `'`, `<` et `>` en entités HTML), des tokens cités qui existent et ne sont pas dépréciés, pas de « en clair » ni « en sombre », pas de numéro de version, 240 caractères au plus, pas de texte identique au nom, préfixe `DEPRECATED : ` exactement sur les tokens dépréciés, un remplaçant cité qui existe et n'est pas lui-même déprécié, et un `$deprecated` qui nomme le même remplaçant (ou « Sans remplaçant direct »). Les écarts antérieurs à la règle sont figés dans `tests/descriptions.baseline.json` : la liste ne peut que diminuer. Une description corrigée doit être retirée de la liste, sinon le test échoue aussi.

## Architecture

```
comete-design-tokens/
├── tokens/
│   ├── base/                 # Primitives (color, comete, typography, spacing,
│   │   └── */tokens.json     #   sizing, radius, shadow, animation, control,
│   │                         #   opacity, z-index, breakpoints)
│   └── theme/
│       ├── light.json        # Tokens sémantiques — thème clair
│       └── dark.json         # Tokens sémantiques — thème sombre
├── build.ts                  # Pipeline Style Dictionary + assemblage du CSS
├── src/css-utils.ts          # Extraction des déclarations depuis le CSS généré
├── build/css/                # Sortie committée dans le repo
│   └── comete-tokens.css
├── illustrations/            # Assets illustratifs (SVG + PNG)
└── tests/                    # Tests Vitest (build + cohérence des tokens)
```

Le build se déroule en quatre passes :

1. **Primitives** — `tokens/base/**` → `_primitives.css` (avec `outputReferences`)
2. **Sémantiques** — `tokens/base/**` + `tokens/theme/{light,dark}.json`, filtrés sur les préfixes sémantiques → `_semantic.{light,dark}.css`
3. **Assemblage** — fusion en `comete-tokens.css` (`[data-theme="light"], :root` = clair, `[data-theme="dark"]` = sombre, composants sous `[data-theme], :root`, plus le fallback `prefers-color-scheme`), puis suppression des fichiers intermédiaires
4. **Omnis** — `tokens/base/**` + `tokens/theme/{light,dark}.json` + `tokens/component/**` → `build/omnis/comete-tokens.{light,dark}.omnis.json` (voir ci-dessous)

### Export plat et TOKENS.md (descriptions hors CSS)

Le build produit aussi deux fichiers pour les consommateurs qui ne lisent pas le CSS (autres langages, outils, assistants IA). Les commentaires `/** … */` du CSS disparaissent à la minification : ces fichiers sont le canal durable des descriptions.

- `build/tokens.flat.json` (export `@aexae/comete-design-tokens/flat`) : un enregistrement par token, `path` (notation à points), `css` (nom de la variable), `tier` (`base`, `theme`, `component`), `type`, `light` et `dark` (valeurs résolues), `alias` (token aliasé directement), `description`, `deprecated` (raison et remplaçant, ou `null`), `since` (version qui a introduit le token sous ce nom). Chaque groupe porte aussi `since`, la version de son plus ancien token.
- **Version d’introduction (`since`)** : le build lit les tags git (`build/css` de chaque version publiée) et retient la première version qui contient la variable CSS. Un token absent de tous les tags reçoit la version en cours. Le résultat est committé dans `data/since.json`, relu tel quel sans tags (clone superficiel), et vérifié par la CI (historique complet). Un renommage compte comme une introduction. Les tokens déjà présents dans le premier CSS committé (0.14.0) portent cette version, même s’ils sont plus anciens.
- `build/TOKENS.md` (export `@aexae/comete-design-tokens/TOKENS.md`) : les mêmes tokens en tables Markdown par niveau et par famille, dépréciés à part. Lisible par un humain ou une IA sans outillage.

### Contrastes : paires déclarées et calculées

Chaque fond déclare ce qui se pose dessus dans `$extensions["fr.aexae.comete"].pairs` (sur le token par défaut) :

```json
"$extensions": { "fr.aexae.comete": { "pairs": { "text": ["text.on-dark-surface.neutral.boldest.default"], "icon": ["icon.on-dark-surface"] } } }
```

Le build calcule le ratio WCAG en clair et en sombre pour le fond par défaut et ses états `hovered` et `pressed` (fond translucide composé sur `surface.default`). Seuils : 4,5:1 pour un texte, 3:1 pour une icône ou une bordure. Résultats dans `build/tokens.flat.json` (champ `contrast`) et dans la section « Contrastes » de `build/TOKENS.md`.

`tests/contrast.test.ts` échoue si une paire passe sous son seuil, ou si un fond sémantique ne déclare aucune paire. Les écarts connus et assumés sont figés dans `tests/contrast.baseline.json` : la liste ne peut que diminuer (`pnpm contrast:baseline` après une correction). Un nouvel écart assumé s'arbitre et se consigne dans `DECISIONS.md` avant d'entrer dans la liste.

### Descriptions de groupes

Une famille de tokens porte sa propre `$description` (groupe DTCG) : `background`, `background.success`, `text.on-dark-surface`, chaque palette, chaque composant. Elle donne la doctrine de la famille, les tokens détaillent. Style Dictionary ne les émet pas : le build les publie en tête de chaque famille dans `TOKENS.md` et dans le champ `groups` de `tokens.flat.json`. Même règle de rédaction que les tokens, vérifiée par le même test. Figma n'affiche pas de description de groupe.

### Sortie Omnis (Comète SQL)

Comète SQL (Omnis Studio 6.1.3) ne consomme ni le CSS ni le package npm : elle lit un fichier JSON **plat et résolu** par thème, committé dans `build/omnis/` et servi par URL épinglée sur un tag (`https://raw.githubusercontent.com/aexae/comete-design-tokens/vX.Y.Z/build/omnis/comete-tokens.light.omnis.json`).

```json
{
  "schema": "https://github.com/aexae/comete-design-tokens/tree/main/build/omnis#v1",
  "version": "0.46.0",
  "theme": "light",
  "backdrop": "#ffffff",
  "tokens": { "red50": 15921918, "textDefaultDefault": 2894373, "space100": 8, "fontFamilyPrimary": "Noto Sans" },
  "deprecated": ["textDisabled"],
  "catalog": [{ "name": "red50", "type": "color", "tier": "base" }, { "name": "textDefaultDefault", "type": "color", "tier": "theme" }]
}
```

- **Clés** : chemin du token en camelCase (`cool-grey.100` → `coolGrey100`, `text.default.default` → `textDefaultDefault`, `Control.Height.Compact` → `controlHeightCompact`), noms de colonnes Omnis.
- **Couleurs** : entier Omnis `rgb()` (`r + g × 256 + b × 65536`). Les couleurs avec canal alpha sont **aplaties sur `surface.default` du thème** (`backdrop`), Omnis 6 n'ayant pas de transparence.
- **Dimensions** : nombre de px. **Nombres** (opacité, graisse) et **textes** (familles de police) tels quels.
- **Exclus** : ombres, animation (`duration`, `easing`), `z-index`.
- **Dépréciés** : conservés dans `tokens` tant qu'ils existent dans les sources, listés dans `deprecated`.
- **Catalogue** : `catalog` donne, dans l'ordre de `tokens`, le `$type` DTCG de chaque token (`color`, `dimension`, `number`, `fontFamily`…) et son niveau `tier` (`base` = primitives, `theme` = sémantiques, `component`). Comète s'en sert pour distinguer couleurs et dimensions sans deviner d'après le nom ; aucune clé du fichier ne commence par `$`, pour rester un nom de colonne Omnis.
- **Contrat consommateur** : `consumers/omnis.json` liste les clés lues par Comète ; `tests/consumers.test.ts` fait échouer la CI si l'une d'elles disparaît de la sortie Omnis. Renommer un token consommé impose un alias ou une coordination avec Comète avant la release.

## Commandes

```bash
pnpm build        # Compile les tokens → build/css/comete-tokens.css
pnpm test         # Tests Vitest (lancer `pnpm build` au préalable)
pnpm typecheck    # Vérification TypeScript
pnpm lint         # ESLint
pnpm clean        # Supprime build/
```

Le CSS compilé et les JSON Omnis sont **committés** dans le repo. La CI échoue si `build/` est obsolète par rapport aux sources — toujours lancer `pnpm build` et committer le résultat avec la modification des tokens.

## Publication

La publication sur GitHub Packages est **automatisée par la CI** (`.github/workflows/publish.yml`) : elle se déclenche au push d'un tag de version et s'authentifie via le `GITHUB_TOKEN` intégré à Actions (`packages: write`) — **aucun PAT requis**.

```bash
# 1. bump la version dans package.json (ex. 0.14.0), pnpm build, committer
# 2. tagger et pousser :
git tag v0.14.0
git push origin main v0.14.0   # le tag déclenche le workflow Publish
```

Le tag doit correspondre à la version de `package.json`, préfixée par `v` (format `vX.Y.Z`), aligné sur les autres dépôts de l'écosystème.

Le même workflow crée la **GitHub Release** du tag et y attache `comete-tokens.css` et les deux JSON Omnis : `https://github.com/aexae/comete-design-tokens/releases/download/vX.Y.Z/comete-tokens.light.omnis.json` est une URL stable, indépendante de l'arborescence du dépôt (alternative à l'URL `raw` par tag).

## Ajout ou modification d'un token

1. Éditer le JSON concerné dans `tokens/base/**` (primitive) ou `tokens/theme/{light,dark}.json` (sémantique)
2. Un token sémantique doit référencer une primitive (`"$value": "{Comete.blue.500}"`), jamais une valeur littérale
3. Toute modification sémantique doit être faite **dans les deux thèmes**
4. Un token de composant (`tokens/component/<composant>/tokens.json`) suit la règle de nommage ci-dessus, et le composant est ajouté à `COMPONENTS` dans `build.ts`
5. Toute `$description` créée ou modifiée suit la règle « Descriptions des tokens » ci-dessus, et la description de la variable Figma reçoit le même texte
   (synchronisation : `pnpm figma:descriptions check`, exécuter `build/figma-sync/check.js` dans Figma par le plugin, enregistrer son résultat dans `build/figma-sync/check-result.json`, puis `pnpm figma:descriptions report` pour contrôler la code syntax WEB des variables (sortie en erreur si une variable n'en a pas, si elle est mal formée ou vise un token inconnu, ou si un token actif n'a pas de variable), puis `pnpm figma:descriptions apply` et exécuter les `apply-N.js` produits. Un second `check` doit trouver 0 écart)
6. `pnpm build && pnpm test`
7. Committer les sources **et** `build/css/comete-tokens.css`

## Stack

Style Dictionary 5 · TypeScript · tsx · ESLint · Vitest · Node ≥ 22

## Écosystème

Peer dependency des packages suivants :

| Package | Tokens consommés |
|---|---|
| [`@aexae/comete-design-system`](https://github.com/aexae/comete-design-system) | l'ensemble |
| [`@aexae/comete-icons`](https://github.com/aexae/comete-icons) | `--icon-*` |
| [`@aexae/comete-logos`](https://github.com/aexae/comete-logos) | `--logo-comete-*` |
| Comète SQL (Omnis, hors npm) | `build/omnis/*.omnis.json`, clés listées dans `consumers/omnis.json` |

## Licence

AGPL-3.0-only
