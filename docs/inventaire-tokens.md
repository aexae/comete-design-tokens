# Inventaire des tokens

> Généré par `pnpm inventory` le 2026-12-03. Ne pas éditer à la main : la source est `tokens/**/*.json`.

Usages = occurrences de `var(--token)` dans le design system (`src/` hors tests, puis `storybook/stories/`).
Diagnostic : **absente**, **tautologique** (répète la valeur), **trop courte**, **dépréciée**, ok.

## Synthèse

| Lot | Tokens | Décrits (ok) | À écrire ou réécrire | Non consommés par le DS |
|---|---:|---:|---:|---:|
| A | 494 | 423 (86 %) | 0 | 448 |
| B | 120 | 108 (90 %) | 0 | 84 |
| C | 300 | 239 (80 %) | 0 | 245 |
| D | 202 | 201 (100 %) | 1 | 77 |
| E | 189 | 189 (100 %) | 0 | 186 |
| F | 626 | 603 (96 %) | 23 | 15 |
| **Total** | **1931** | **1763 (91 %)** | **24** | **1055** |

## Lot A — sémantique neutre : text, background, border, icon (default, neutral, surface, selected…)

494 tokens.

| Token | Type | Clair | Sombre | Alias | Usages src / stories | Diagnostic | Description actuelle |
|---|---|---|---|---|---:|---|---|
| `--background-neutral-subtlest-default` | color | #f7f8f8 | #374043 | `cool-grey.50` | 12 / 25 | ok | Fond neutre le plus discret, pour un bloc qui se détache à peine de la surface. Exemples : Card et IconTile n… |
| `--background-neutral-subtlest-hovered` | color | #eaedee | #3f4a4d | `cool-grey.100` | 6 / 2 | ok | État survolé de background.neutral.subtlest.default. |
| `--background-neutral-subtlest-pressed` | color | #d8dedf | #49585b | `cool-grey.200` | 5 / 0 | ok | État pressé de background.neutral.subtlest.default. |
| `--background-neutral-subtle-default` | color | #eaedee | #3f4a4d | `cool-grey.100` | 9 / 9 | ok | Fond des contrôles et étiquettes neutres au repos. Exemples : Tag et Badge neutres, rail du Switch, piste de … |
| `--background-neutral-subtle-hovered` | color | #d8dedf | #49585b | `cool-grey.200` | 15 / 1 | ok | État survolé de background.neutral.subtle.default. |
| `--background-neutral-subtle-pressed` | color | #b5c1c4 | #596b70 | `cool-grey.300` | 12 / 1 | ok | État pressé de background.neutral.subtle.default. |
| `--background-neutral-bold-default` | color | #49585b | #596b70 | `cool-grey.700` | 9 / 8 | ok | Fond neutre plein pour un élément qui doit ressortir. Exemples : Badge et Tag bold, case cochée neutre, puce … |
| `--background-neutral-bold-hovered` | color | #3f4a4d | #6f8488 | `cool-grey.800` | 5 / 0 | ok | État survolé de background.neutral.bold.default. |
| `--background-neutral-bold-pressed` | color | #374043 | #8d9fa3 | `cool-grey.900` | 5 / 0 | ok | État pressé de background.neutral.bold.default. |
| `--background-neutral-boldest-default` | color | #3f4a4d | #d8dedf | `cool-grey.800` | 0 / 0 | ok | Fond neutre le plus contrasté pour un bloc d’emphase. Exemples : carte bold, bandeau. Texte en text.inverted.… |
| `--background-neutral-boldest-hovered` | color | #374043 | #eaedee | `cool-grey.900` | 0 / 0 | ok | État survolé de background.neutral.boldest.default. |
| `--background-neutral-boldest-pressed` | color | #252a2c | #f7f8f8 | `cool-grey.950` | 0 / 0 | ok | État pressé de background.neutral.boldest.default. |
| `--background-inverted-subtlest-default` | color | #ffffff0f | #17171708 | `white.6` | 0 / 0 | ok | Fond translucide le plus discret d’un contrôle posé sur surface.inverted. Pour un contrôle posé sur la page, … |
| `--background-inverted-subtlest-hovered` | color | #ffffff1a | #0515240f | `white.10` | 0 / 0 | ok | État survolé de background.inverted.subtlest.default. |
| `--background-inverted-subtlest-pressed` | color | #ffffff33 | #0b120e24 | `white.20` | 0 / 0 | ok | État pressé de background.inverted.subtlest.default. |
| `--background-inverted-subtle-default` | color | #ffffff1a | #0515240f | `white.10` | 0 / 0 | ok | Fond translucide d’un contrôle posé sur surface.inverted, qui laisse voir la surface dessous. Exemple : Butto… |
| `--background-inverted-subtle-hovered` | color | #ffffff33 | #0b120e24 | `white.20` | 0 / 0 | ok | État survolé de background.inverted.subtle.default. |
| `--background-inverted-subtle-pressed` | color | #ffffff4d | #080f214f | `white.30` | 0 / 0 | ok | État pressé de background.inverted.subtle.default. |
| `--background-selected-subtle-default` | color | #dceefd | #1e3661 | `comete.blue.100` | 4 / 6 | ok | Fond de l’élément sélectionné dans une liste, un menu, une navigation ou un tableau. Exemples : List, Menu, S… |
| `--background-selected-subtle-hovered` | color | #c1e3fc | #224986 | `comete.blue.200` | 4 / 0 | ok | État survolé de background.selected.subtle.default. |
| `--background-selected-subtle-pressed` | color | #97d2f9 | #2354aa | `comete.blue.300` | 3 / 0 | ok | État pressé de background.selected.subtle.default. |
| `--background-selected-bold-default` | color | #2354aa | #c1e3fc | `comete.blue.800` | 5 / 1 | ok | Fond plein d’un contrôle sélectionné ou activé. Exemples : option active du ToggleButtonGroup, Switch activé,… |
| `--background-selected-bold-hovered` | color | #224986 | #dceefd | `comete.blue.900` | 2 / 0 | ok | État survolé de background.selected.bold.default. |
| `--background-selected-bold-pressed` | color | #1e3661 | #f0f8fe | `comete.blue.950` | 2 / 0 | ok | État pressé de background.selected.bold.default. |
| `--background-disabled-default` | color | #09090b1a | #ffffff1a | `black.10` | 0 / 0 | dépréciée | DEPRECATED : sans remplaçant direct, le disabled passe par l’opacité du composant (opacity.disabled). |
| `--background-field-default` | color | #ffffff | #252a2c | `white.100` | 6 / 9 | ok | Remplissage des champs et contrôles de saisie posés sur une surface. Exemples : champ de l’InputContainer, ca… |
| `--background-focused-default` | color | #429aef | #66b8f4 | `comete.blue.500` | 3 / 0 | ok | Indicateur de focus clavier quand il ne peut pas être une bordure. Exemples : cellule de Table, item de List,… |
| `--surface-default` | color | #ffffff | #1d1d1f | `white.100` | 9 / 17 | ok | Surface de base de la page et des conteneurs à plat. Exemples : page, Table, List, SideNav, BottomNav, PageBa… |
| `--surface-inverted` | color | #252a2c | #ffffff | `cool-grey.950` | 0 / 7 | ok | Surface inversée par rapport au thème, pour un bloc qui s’oppose à la page. Texte en text.inverted.boldest.de… |
| `--surface-sunken-default` | color | #f4f4f4 | #18181a | `grey.solid.100` | 2 / 13 | ok | Surface en creux sous la surface de base. Exemples : fond de page derrière des cartes, zone de dépôt. Pour un… |
| `--surface-sunken-hovered` | color | #f0f1f2 | #1d1d1f | `grey.solid.200` | 1 / 0 | ok | État survolé de surface.sunken.default. |
| `--surface-sunken-pressed` | color | #dddee1 | #202124 | `grey.solid.300` | 0 / 0 | ok | État pressé de surface.sunken.default. |
| `--surface-raise-default` | color | #ffffff | #303134 | `white.100` | 0 / 2 | ok | Surface surélevée au-dessus de la page. Exemples : carte, tuile, panneau détaché. À combiner avec une élévati… |
| `--surface-raise-hovered` | color | #f8f8f8 | #3d3f43 | `grey.solid.50` | 0 / 0 | ok | État survolé de surface.raise.default. |
| `--surface-raise-pressed` | color | #f4f4f4 | #63666b | `grey.solid.100` | 0 / 0 | ok | État pressé de surface.raise.default. |
| `--surface-overlay-default` | color | #ffffff | #303134 | `white.100` | 15 / 0 | ok | Surface d’un calque flottant, niveau le plus haut, au-dessus de surface.raise.default. Exemples : Popover, me… |
| `--surface-overlay-success` | color | #ebfef4 | #0e2d24 | `green.50` | 0 / 0 | dépréciée | DEPRECATED : sans remplaçant direct, poser le contenu sur surface.overlay.default et porter le statut par un … |
| `--surface-overlay-warning` | color | #fffbed | #441f06 | `orange.50` | 0 / 0 | dépréciée | DEPRECATED : sans remplaçant direct, poser le contenu sur surface.overlay.default et porter le statut par un … |
| `--surface-overlay-critical` | color | #fef2f2 | #2e1717 | `red.50` | 0 / 0 | dépréciée | DEPRECATED : sans remplaçant direct, poser le contenu sur surface.overlay.default et porter le statut par un … |
| `--surface-overlay-information` | color | #eff8ff | #023059 | `blue.50` | 0 / 0 | dépréciée | DEPRECATED : sans remplaçant direct, poser le contenu sur surface.overlay.default et porter le statut par un … |
| `--surface-overlay-accent-purple` | color | #f3f0ff | #292442 | `purple.50` | 0 / 0 | dépréciée | DEPRECATED : sans remplaçant direct, poser le contenu sur surface.overlay.default et porter le statut par un … |
| `--surface-overlay-accent-teal` | color | #eefafd | #0f2b3d | `teal.50` | 0 / 0 | dépréciée | DEPRECATED : sans remplaçant direct, poser le contenu sur surface.overlay.default et porter le statut par un … |
| `--surface-overlay-accent-turquoise` | color | #edfffd | #00373a | `turquoise.50` | 0 / 0 | dépréciée | DEPRECATED : sans remplaçant direct, poser le contenu sur surface.overlay.default et porter le statut par un … |
| `--surface-overlay-accent-magenta` | color | #fcf3f9 | #47102d | `magenta.50` | 0 / 0 | dépréciée | DEPRECATED : sans remplaçant direct, poser le contenu sur surface.overlay.default et porter le statut par un … |
| `--surface-overlay-accent-blue-grey` | color | #f5f7fa | #1e2533 | `blue-grey.50` | 0 / 0 | dépréciée | DEPRECATED : sans remplaçant direct, poser le contenu sur surface.overlay.default et porter le statut par un … |
| `--surface-mask-default` | color | #050c1f7d | = | `grey.alpha.500A` | 0 / 1 | ok | Voile local posé sur un élément, pas sur l’écran : chargement d’une table ou d’une liste, média en cours d’en… |
| `--surface-mask-hovered` | color | #080f214f | = | `grey.alpha.400A` | 0 / 0 | ok | État survolé de surface.mask.default (média cliquable). |
| `--surface-mask-pressed` | color | #0b120e24 | = | `grey.alpha.300A` | 0 / 0 | ok | État pressé de surface.mask.default (média cliquable). |
| `--text-default-default` | color | #252a2c | #f7f8f8 | `text.default.boldest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.default.boldest.default. |
| `--text-default-subtlest-default` | color | #6f8488 | = | `cool-grey.500` | 23 / 58 | ok | Texte tertiaire. Exemples : placeholder, horodatage, aide sous un champ, jour hors du mois. Pas pour un texte… |
| `--text-default-subtlest-hovered` | color | #596b70 | #8d9fa3 | `cool-grey.600` | 0 / 0 | ok | État survolé de text.default.subtlest.default. |
| `--text-default-subtlest-pressed` | color | #49585b | #b5c1c4 | `cool-grey.700` | 0 / 0 | ok | État pressé de text.default.subtlest.default. |
| `--text-default-subtle-default` | color | #49585b | #b5c1c4 | `cool-grey.700` | 29 / 34 | ok | Texte secondaire. Exemples : description, aide de champ, en-tête de colonne, fil d’Ariane, libellé de navigat… |
| `--text-default-subtle-hovered` | color | #3f4a4d | #d8dedf | `cool-grey.800` | 0 / 0 | ok | État survolé de text.default.subtle.default. |
| `--text-default-subtle-pressed` | color | #374043 | #eaedee | `cool-grey.900` | 0 / 0 | ok | État pressé de text.default.subtle.default. |
| `--text-default-bold-default` | color | #374043 | #eaedee | `cool-grey.900` | 0 / 0 | ok | Texte appuyé, un cran sous le texte principal, pour une hiérarchie fine. Pour le texte courant, utiliser text… |
| `--text-default-bold-hovered` | color | #3f4a4d | #d8dedf | `cool-grey.800` | 0 / 0 | ok | État survolé de text.default.bold.default. |
| `--text-default-bold-pressed` | color | #49585b | #b5c1c4 | `cool-grey.700` | 0 / 0 | ok | État pressé de text.default.bold.default. |
| `--text-default-boldest-default` | color | #252a2c | #f7f8f8 | `cool-grey.950` | 59 / 57 | ok | Texte principal : corps, titres, libellés, valeurs. Exemples : Heading, Text, libellé de champ, cellule de Ta… |
| `--text-default-boldest-hovered` | color | #374043 | #eaedee | `cool-grey.900` | 0 / 0 | ok | État survolé de text.default.boldest.default. |
| `--text-default-boldest-pressed` | color | #3f4a4d | #d8dedf | `cool-grey.800` | 0 / 0 | ok | État pressé de text.default.boldest.default. |
| `--text-default-hovered` | color | #374043 | #eaedee | `text.default.boldest.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.default.boldest.hovered. |
| `--text-default-pressed` | color | #3f4a4d | #d8dedf | `text.default.boldest.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.default.boldest.pressed. |
| `--text-subtlest-default` | color | #6f8488 | = | `text.default.subtlest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.default.subtlest.default. |
| `--text-subtlest-hovered` | color | #596b70 | #8d9fa3 | `text.default.subtlest.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.default.subtlest.hovered. |
| `--text-subtlest-pressed` | color | #49585b | #b5c1c4 | `text.default.subtlest.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.default.subtlest.pressed. |
| `--text-subtle-default` | color | #49585b | #b5c1c4 | `text.default.subtle.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.default.subtle.default. |
| `--text-subtle-hovered` | color | #3f4a4d | #d8dedf | `text.default.subtle.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.default.subtle.hovered. |
| `--text-subtle-pressed` | color | #374043 | #eaedee | `text.default.subtle.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.default.subtle.pressed. |
| `--text-inverted-default` | color | #ffffff | #252a2c | `text.inverted.boldest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.inverted.boldest.default. |
| `--text-inverted-subtlest-default` | color | #6f8488 | = | `cool-grey.500` | 0 / 0 | ok | Texte tertiaire sur surface.inverted et sur les fonds qui s’inversent avec le thème. Pas pour un texte essent… |
| `--text-inverted-subtlest-hovered` | color | #8d9fa3 | #596b70 | `cool-grey.400` | 0 / 0 | ok | État survolé de text.inverted.subtlest.default. |
| `--text-inverted-subtlest-pressed` | color | #b5c1c4 | #49585b | `cool-grey.300` | 0 / 0 | ok | État pressé de text.inverted.subtlest.default. |
| `--text-inverted-subtle-default` | color | #b5c1c4 | #49585b | `cool-grey.300` | 0 / 0 | ok | Texte secondaire sur surface.inverted et sur les fonds qui s’inversent avec le thème, aux côtés de text.inver… |
| `--text-inverted-subtle-hovered` | color | #d8dedf | #3f4a4d | `cool-grey.200` | 0 / 0 | ok | État survolé de text.inverted.subtle.default. |
| `--text-inverted-subtle-pressed` | color | #eaedee | #374043 | `cool-grey.100` | 0 / 0 | ok | État pressé de text.inverted.subtle.default. |
| `--text-inverted-bold-default` | color | #eaedee | #374043 | `cool-grey.100` | 0 / 0 | ok | Texte appuyé sur surface.inverted et sur les fonds qui s’inversent avec le thème, un cran sous text.inverted.… |
| `--text-inverted-bold-hovered` | color | #d8dedf | #3f4a4d | `cool-grey.200` | 0 / 0 | ok | État survolé de text.inverted.bold.default. |
| `--text-inverted-bold-pressed` | color | #b5c1c4 | #49585b | `cool-grey.300` | 0 / 0 | ok | État pressé de text.inverted.bold.default. |
| `--text-inverted-boldest-default` | color | #ffffff | #252a2c | `white.100` | 39 / 4 | ok | Texte principal sur surface.inverted et sur les fonds qui s’inversent avec le thème. Exemples : Snackbar, Tag… |
| `--text-inverted-boldest-hovered` | color | #ffffffcc | #3f4a4d | `white.80` | 0 / 0 | ok | État survolé de text.inverted.boldest.default. |
| `--text-inverted-boldest-pressed` | color | #ffffffb3 | #49585b | `white.70` | 0 / 0 | ok | État pressé de text.inverted.boldest.default. |
| `--text-inverted-hovered` | color | #ffffffcc | #3f4a4d | `text.inverted.boldest.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.inverted.boldest.hovered. |
| `--text-inverted-pressed` | color | #ffffffb3 | #49585b | `text.inverted.boldest.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.inverted.boldest.pressed. |
| `--text-selected` | color | #2354aa | #c1e3fc | `text.selected.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.selected.default. |
| `--text-selected-default` | color | #2354aa | #c1e3fc | `comete.blue.800` | 4 / 7 | ok | Texte de l’élément sélectionné. Exemples : item de List, Menu, Select, SideNav, BottomNav, Avatar selected. F… |
| `--text-disabled` | color | #09090b66 | #ffffff66 | `black.40` | 0 / 0 | dépréciée | DEPRECATED : sans remplaçant direct, le disabled passe par l’opacité du composant (opacity.disabled). |
| `--text-link-default` | color | #0076d8 | #71cdff | `blue.600` | 0 / 0 | dépréciée | DEPRECATED : utiliser button.color.link.* via le Button link. Supprimé après migration des apps consommatrice… |
| `--text-link-hovered` | color | #0060b0 | #b4e3ff | `blue.700` | 0 / 0 | dépréciée | DEPRECATED : utiliser button.color.link.* via le Button link. Supprimé après migration des apps consommatrice… |
| `--text-link-pressed` | color | #005391 | #ddf1ff | `blue.800` | 0 / 0 | dépréciée | DEPRECATED : utiliser button.color.link.* via le Button link. Supprimé après migration des apps consommatrice… |
| `--text-subtle-inverted` | color | #b5c1c4 | #49585b | `text.inverted.subtle.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.inverted.subtle.default. |
| `--text-on-light-surface` | color | #252a2c | = | `text.on-light-surface.neutral.boldest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-light-surface.neutral.boldest.default. |
| `--text-on-light-surface-neutral-subtlest-default` | color | #6f8488 | = | `cool-grey.500` | 0 / 0 | ok | Texte tertiaire foncé fixe sur une surface claire fixe, aux côtés de text.on-light-surface.neutral.boldest.de… |
| `--text-on-light-surface-neutral-subtlest-hovered` | color | #596b70 | = | `cool-grey.600` | 0 / 0 | ok | État survolé de text.on-light-surface.neutral.subtlest.default. |
| `--text-on-light-surface-neutral-subtlest-pressed` | color | #49585b | = | `cool-grey.700` | 0 / 0 | ok | État pressé de text.on-light-surface.neutral.subtlest.default. |
| `--text-on-light-surface-neutral-subtle-default` | color | #49585b | = | `cool-grey.700` | 0 / 0 | ok | Texte secondaire foncé fixe sur une surface claire fixe, aux côtés de text.on-light-surface.neutral.boldest.d… |
| `--text-on-light-surface-neutral-subtle-hovered` | color | #3f4a4d | = | `cool-grey.800` | 0 / 0 | ok | État survolé de text.on-light-surface.neutral.subtle.default. |
| `--text-on-light-surface-neutral-subtle-pressed` | color | #374043 | = | `cool-grey.900` | 0 / 0 | ok | État pressé de text.on-light-surface.neutral.subtle.default. |
| `--text-on-light-surface-neutral-bold-default` | color | #374043 | = | `cool-grey.900` | 0 / 0 | ok | Texte appuyé foncé fixe sur une surface claire fixe, un cran sous text.on-light-surface.neutral.boldest.defau… |
| `--text-on-light-surface-neutral-bold-hovered` | color | #3f4a4d | = | `cool-grey.800` | 0 / 0 | ok | État survolé de text.on-light-surface.neutral.bold.default. |
| `--text-on-light-surface-neutral-bold-pressed` | color | #49585b | = | `cool-grey.700` | 0 / 0 | ok | État pressé de text.on-light-surface.neutral.bold.default. |
| `--text-on-light-surface-neutral-boldest-default` | color | #252a2c | = | `cool-grey.950` | 4 / 0 | ok | Texte foncé fixe sur une surface claire fixe, identique dans les deux thèmes. Exemples : Banner, Tag, Badge e… |
| `--text-on-light-surface-neutral-boldest-hovered` | color | #374043 | = | `cool-grey.900` | 0 / 0 | ok | État survolé de text.on-light-surface.neutral.boldest.default. |
| `--text-on-light-surface-neutral-boldest-pressed` | color | #3f4a4d | = | `cool-grey.800` | 0 / 0 | ok | État pressé de text.on-light-surface.neutral.boldest.default. |
| `--text-on-light-surface-comete-primary-subtlest-default` | color | #429aef | = | `comete.blue.500` | 0 / 0 | ok | Texte Comète fixe tertiaire sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-comete-primary-subtlest-hovered` | color | #2c7ee4 | = | `comete.blue.600` | 0 / 0 | ok | État survolé de text.on-light-surface.comete.primary.subtlest.default. |
| `--text-on-light-surface-comete-primary-subtlest-pressed` | color | #2467d1 | = | `comete.blue.700` | 0 / 0 | ok | État pressé de text.on-light-surface.comete.primary.subtlest.default. |
| `--text-on-light-surface-comete-primary-subtle-default` | color | #2c7ee4 | = | `comete.blue.600` | 0 / 0 | ok | Texte Comète fixe secondaire sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-comete-primary-subtle-hovered` | color | #2467d1 | = | `comete.blue.700` | 0 / 0 | ok | État survolé de text.on-light-surface.comete.primary.subtle.default. |
| `--text-on-light-surface-comete-primary-subtle-pressed` | color | #2354aa | = | `comete.blue.800` | 0 / 0 | ok | État pressé de text.on-light-surface.comete.primary.subtle.default. |
| `--text-on-light-surface-comete-primary-bold-default` | color | #2467d1 | = | `comete.blue.700` | 0 / 0 | ok | Texte Comète fixe de référence sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-comete-primary-bold-hovered` | color | #2354aa | = | `comete.blue.800` | 0 / 0 | ok | État survolé de text.on-light-surface.comete.primary.bold.default. |
| `--text-on-light-surface-comete-primary-bold-pressed` | color | #224986 | = | `comete.blue.900` | 0 / 0 | ok | État pressé de text.on-light-surface.comete.primary.bold.default. |
| `--text-on-light-surface-comete-primary-boldest-default` | color | #2354aa | = | `comete.blue.800` | 0 / 0 | ok | Texte Comète fixe le plus contrasté sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-comete-primary-boldest-hovered` | color | #224986 | = | `comete.blue.900` | 0 / 0 | ok | État survolé de text.on-light-surface.comete.primary.boldest.default. |
| `--text-on-light-surface-comete-primary-boldest-pressed` | color | #1e3661 | = | `comete.blue.950` | 0 / 0 | ok | État pressé de text.on-light-surface.comete.primary.boldest.default. |
| `--text-on-light-surface-comete-subtlest-default` | color | #429aef | = | `text.on-light-surface.comete.primary.subtlest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-light-surface.comete.primary.subtlest.default. |
| `--text-on-light-surface-comete-subtlest-hovered` | color | #2c7ee4 | = | `text.on-light-surface.comete.primary.subtlest.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-light-surface.comete.primary.subtlest.hovered. |
| `--text-on-light-surface-comete-subtlest-pressed` | color | #2467d1 | = | `text.on-light-surface.comete.primary.subtlest.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-light-surface.comete.primary.subtlest.pressed. |
| `--text-on-light-surface-comete-subtle-default` | color | #2c7ee4 | = | `text.on-light-surface.comete.primary.subtle.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-light-surface.comete.primary.subtle.default. |
| `--text-on-light-surface-comete-subtle-hovered` | color | #2467d1 | = | `text.on-light-surface.comete.primary.subtle.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-light-surface.comete.primary.subtle.hovered. |
| `--text-on-light-surface-comete-subtle-pressed` | color | #2354aa | = | `text.on-light-surface.comete.primary.subtle.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-light-surface.comete.primary.subtle.pressed. |
| `--text-on-light-surface-comete-bold-default` | color | #2467d1 | = | `text.on-light-surface.comete.primary.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-light-surface.comete.primary.bold.default. |
| `--text-on-light-surface-comete-bold-hovered` | color | #2354aa | = | `text.on-light-surface.comete.primary.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-light-surface.comete.primary.bold.hovered. |
| `--text-on-light-surface-comete-bold-pressed` | color | #224986 | = | `text.on-light-surface.comete.primary.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-light-surface.comete.primary.bold.pressed. |
| `--text-on-light-surface-comete-boldest-default` | color | #2354aa | = | `text.on-light-surface.comete.primary.boldest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-light-surface.comete.primary.boldest.default. |
| `--text-on-light-surface-comete-boldest-hovered` | color | #224986 | = | `text.on-light-surface.comete.primary.boldest.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-light-surface.comete.primary.boldest.hovered. |
| `--text-on-light-surface-comete-boldest-pressed` | color | #1e3661 | = | `text.on-light-surface.comete.primary.boldest.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-light-surface.comete.primary.boldest.pressed. |
| `--text-on-light-surface-brand-subtlest-default` | color | #429aef | = | `comete.blue.500` | 0 / 0 | ok | Miroir de text.on-light-surface.comete.primary.subtlest.default pour la charte du client, surchargé par Brand… |
| `--text-on-light-surface-brand-subtlest-hovered` | color | #2c7ee4 | = | `comete.blue.600` | 0 / 0 | ok | État survolé de text.on-light-surface.brand.subtlest.default. |
| `--text-on-light-surface-brand-subtlest-pressed` | color | #2467d1 | = | `comete.blue.700` | 0 / 0 | ok | État pressé de text.on-light-surface.brand.subtlest.default. |
| `--text-on-light-surface-brand-subtle-default` | color | #2c7ee4 | = | `comete.blue.600` | 0 / 0 | ok | Miroir de text.on-light-surface.comete.primary.subtle.default pour la charte du client, surchargé par BrandPr… |
| `--text-on-light-surface-brand-subtle-hovered` | color | #2467d1 | = | `comete.blue.700` | 0 / 0 | ok | État survolé de text.on-light-surface.brand.subtle.default. |
| `--text-on-light-surface-brand-subtle-pressed` | color | #2354aa | = | `comete.blue.800` | 0 / 0 | ok | État pressé de text.on-light-surface.brand.subtle.default. |
| `--text-on-light-surface-brand-bold-default` | color | #2467d1 | = | `comete.blue.700` | 0 / 0 | ok | Miroir de text.on-light-surface.comete.primary.bold.default pour la charte du client, surchargé par BrandProv… |
| `--text-on-light-surface-brand-bold-hovered` | color | #2354aa | = | `comete.blue.800` | 0 / 0 | ok | État survolé de text.on-light-surface.brand.bold.default. |
| `--text-on-light-surface-brand-bold-pressed` | color | #224986 | = | `comete.blue.900` | 0 / 0 | ok | État pressé de text.on-light-surface.brand.bold.default. |
| `--text-on-light-surface-brand-boldest-default` | color | #2354aa | = | `comete.blue.800` | 0 / 0 | ok | Miroir de text.on-light-surface.comete.primary.boldest.default pour la charte du client, surchargé par BrandP… |
| `--text-on-light-surface-brand-boldest-hovered` | color | #224986 | = | `comete.blue.900` | 0 / 0 | ok | État survolé de text.on-light-surface.brand.boldest.default. |
| `--text-on-light-surface-brand-boldest-pressed` | color | #1e3661 | = | `comete.blue.950` | 0 / 0 | ok | État pressé de text.on-light-surface.brand.boldest.default. |
| `--text-on-light-surface-success-subtlest-default` | color | #0abf76 | = | `green.500` | 0 / 0 | ok | Texte succès fixe tertiaire sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-success-subtlest-hovered` | color | #009b60 | = | `green.600` | 0 / 0 | ok | État survolé de text.on-light-surface.success.subtlest.default. |
| `--text-on-light-surface-success-subtlest-pressed` | color | #00784d | = | `green.700` | 0 / 0 | ok | État pressé de text.on-light-surface.success.subtlest.default. |
| `--text-on-light-surface-success-subtle-default` | color | #009b60 | = | `green.600` | 0 / 0 | ok | Texte succès fixe secondaire sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-success-subtle-hovered` | color | #00784d | = | `green.700` | 0 / 0 | ok | État survolé de text.on-light-surface.success.subtle.default. |
| `--text-on-light-surface-success-subtle-pressed` | color | #036240 | = | `green.800` | 0 / 0 | ok | État pressé de text.on-light-surface.success.subtle.default. |
| `--text-on-light-surface-success-bold-default` | color | #00784d | = | `green.700` | 0 / 0 | ok | Texte succès fixe de référence sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-success-bold-hovered` | color | #036240 | = | `green.800` | 0 / 0 | ok | État survolé de text.on-light-surface.success.bold.default. |
| `--text-on-light-surface-success-bold-pressed` | color | #245041 | = | `green.900` | 0 / 0 | ok | État pressé de text.on-light-surface.success.bold.default. |
| `--text-on-light-surface-success-boldest-default` | color | #036240 | = | `green.800` | 0 / 0 | ok | Texte succès fixe le plus contrasté sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-success-boldest-hovered` | color | #245041 | = | `green.900` | 0 / 0 | ok | État survolé de text.on-light-surface.success.boldest.default. |
| `--text-on-light-surface-success-boldest-pressed` | color | #0e2d24 | = | `green.950` | 0 / 0 | ok | État pressé de text.on-light-surface.success.boldest.default. |
| `--text-on-light-surface-warning-subtlest-default` | color | #fca013 | = | `orange.500` | 0 / 0 | ok | Texte avertissement fixe tertiaire sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-warning-subtlest-hovered` | color | #f68909 | = | `orange.600` | 0 / 0 | ok | État survolé de text.on-light-surface.warning.subtlest.default. |
| `--text-on-light-surface-warning-subtlest-pressed` | color | #c56509 | = | `orange.700` | 0 / 0 | ok | État pressé de text.on-light-surface.warning.subtlest.default. |
| `--text-on-light-surface-warning-subtle-default` | color | #f68909 | = | `orange.600` | 0 / 0 | ok | Texte avertissement fixe secondaire sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-warning-subtle-hovered` | color | #c56509 | = | `orange.700` | 0 / 0 | ok | État survolé de text.on-light-surface.warning.subtle.default. |
| `--text-on-light-surface-warning-subtle-pressed` | color | #9c4f10 | = | `orange.800` | 0 / 0 | ok | État pressé de text.on-light-surface.warning.subtle.default. |
| `--text-on-light-surface-warning-bold-default` | color | #c56509 | = | `orange.700` | 0 / 0 | ok | Texte avertissement fixe de référence sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-warning-bold-hovered` | color | #9c4f10 | = | `orange.800` | 0 / 0 | ok | État survolé de text.on-light-surface.warning.bold.default. |
| `--text-on-light-surface-warning-bold-pressed` | color | #7e4210 | = | `orange.900` | 0 / 0 | ok | État pressé de text.on-light-surface.warning.bold.default. |
| `--text-on-light-surface-warning-boldest-default` | color | #9c4f10 | = | `orange.800` | 0 / 0 | ok | Texte avertissement fixe le plus contrasté sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-warning-boldest-hovered` | color | #7e4210 | = | `orange.900` | 0 / 0 | ok | État survolé de text.on-light-surface.warning.boldest.default. |
| `--text-on-light-surface-warning-boldest-pressed` | color | #441f06 | = | `orange.950` | 0 / 0 | ok | État pressé de text.on-light-surface.warning.boldest.default. |
| `--text-on-light-surface-critical-subtlest-default` | color | #f44040 | = | `red.500` | 0 / 0 | ok | Texte critique fixe tertiaire sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-critical-subtlest-hovered` | color | #e12121 | = | `red.600` | 0 / 0 | ok | État survolé de text.on-light-surface.critical.subtlest.default. |
| `--text-on-light-surface-critical-subtlest-pressed` | color | #be1717 | = | `red.700` | 0 / 0 | ok | État pressé de text.on-light-surface.critical.subtlest.default. |
| `--text-on-light-surface-critical-subtle-default` | color | #e12121 | = | `red.600` | 0 / 0 | ok | Texte critique fixe secondaire sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-critical-subtle-hovered` | color | #be1717 | = | `red.700` | 0 / 0 | ok | État survolé de text.on-light-surface.critical.subtle.default. |
| `--text-on-light-surface-critical-subtle-pressed` | color | #9d1717 | = | `red.800` | 0 / 0 | ok | État pressé de text.on-light-surface.critical.subtle.default. |
| `--text-on-light-surface-critical-bold-default` | color | #be1717 | = | `red.700` | 0 / 0 | ok | Texte critique fixe de référence sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-critical-bold-hovered` | color | #9d1717 | = | `red.800` | 0 / 0 | ok | État survolé de text.on-light-surface.critical.bold.default. |
| `--text-on-light-surface-critical-bold-pressed` | color | #821a1a | = | `red.900` | 0 / 0 | ok | État pressé de text.on-light-surface.critical.bold.default. |
| `--text-on-light-surface-critical-boldest-default` | color | #9d1717 | = | `red.800` | 0 / 0 | ok | Texte critique fixe le plus contrasté sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-critical-boldest-hovered` | color | #821a1a | = | `red.900` | 0 / 0 | ok | État survolé de text.on-light-surface.critical.boldest.default. |
| `--text-on-light-surface-critical-boldest-pressed` | color | #2e1717 | = | `red.950` | 0 / 0 | ok | État pressé de text.on-light-surface.critical.boldest.default. |
| `--text-on-light-surface-information-subtlest-default` | color | #009bfe | = | `blue.500` | 0 / 0 | ok | Texte information fixe tertiaire sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-information-subtlest-hovered` | color | #0076d8 | = | `blue.600` | 0 / 0 | ok | État survolé de text.on-light-surface.information.subtlest.default. |
| `--text-on-light-surface-information-subtlest-pressed` | color | #0060b0 | = | `blue.700` | 0 / 0 | ok | État pressé de text.on-light-surface.information.subtlest.default. |
| `--text-on-light-surface-information-subtle-default` | color | #0076d8 | = | `blue.600` | 0 / 0 | ok | Texte information fixe secondaire sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-information-subtle-hovered` | color | #0060b0 | = | `blue.700` | 0 / 0 | ok | État survolé de text.on-light-surface.information.subtle.default. |
| `--text-on-light-surface-information-subtle-pressed` | color | #005391 | = | `blue.800` | 0 / 0 | ok | État pressé de text.on-light-surface.information.subtle.default. |
| `--text-on-light-surface-information-bold-default` | color | #0060b0 | = | `blue.700` | 0 / 0 | ok | Texte information fixe de référence sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-information-bold-hovered` | color | #005391 | = | `blue.800` | 0 / 0 | ok | État survolé de text.on-light-surface.information.bold.default. |
| `--text-on-light-surface-information-bold-pressed` | color | #034477 | = | `blue.900` | 0 / 0 | ok | État pressé de text.on-light-surface.information.bold.default. |
| `--text-on-light-surface-information-boldest-default` | color | #005391 | = | `blue.800` | 0 / 0 | ok | Texte information fixe le plus contrasté sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-information-boldest-hovered` | color | #034477 | = | `blue.900` | 0 / 0 | ok | État survolé de text.on-light-surface.information.boldest.default. |
| `--text-on-light-surface-information-boldest-pressed` | color | #023059 | = | `blue.950` | 0 / 0 | ok | État pressé de text.on-light-surface.information.boldest.default. |
| `--text-on-light-surface-accent-purple-subtlest-default` | color | #8270db | = | `purple.500` | 0 / 0 | ok | Texte de l’accent purple tertiaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-purple-subtlest-hovered` | color | #6e5dc6 | = | `purple.600` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.purple.subtlest.default. |
| `--text-on-light-surface-accent-purple-subtlest-pressed` | color | #5e4db2 | = | `purple.700` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.purple.subtlest.default. |
| `--text-on-light-surface-accent-purple-subtle-default` | color | #6e5dc6 | = | `purple.600` | 0 / 0 | ok | Texte de l’accent purple secondaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-purple-subtle-hovered` | color | #5e4db2 | = | `purple.700` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.purple.subtle.default. |
| `--text-on-light-surface-accent-purple-subtle-pressed` | color | #51458e | = | `purple.800` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.purple.subtle.default. |
| `--text-on-light-surface-accent-purple-bold-default` | color | #5e4db2 | = | `purple.700` | 0 / 0 | ok | Texte de l’accent purple de référence fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-purple-bold-hovered` | color | #51458e | = | `purple.800` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.purple.bold.default. |
| `--text-on-light-surface-accent-purple-bold-pressed` | color | #453d72 | = | `purple.900` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.purple.bold.default. |
| `--text-on-light-surface-accent-purple-boldest-default` | color | #51458e | = | `purple.800` | 0 / 0 | ok | Texte de l’accent purple le plus contrasté fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-purple-boldest-hovered` | color | #453d72 | = | `purple.900` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.purple.boldest.default. |
| `--text-on-light-surface-accent-purple-boldest-pressed` | color | #292442 | = | `purple.950` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.purple.boldest.default. |
| `--text-on-light-surface-accent-teal-subtlest-default` | color | #1f92bb | = | `teal.500` | 0 / 0 | ok | Texte de l’accent teal tertiaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-teal-subtlest-hovered` | color | #1c759e | = | `teal.600` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.teal.subtlest.default. |
| `--text-on-light-surface-accent-teal-subtlest-pressed` | color | #1e6080 | = | `teal.700` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.teal.subtlest.default. |
| `--text-on-light-surface-accent-teal-subtle-default` | color | #1c759e | = | `teal.600` | 0 / 0 | ok | Texte de l’accent teal secondaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-teal-subtle-hovered` | color | #1e6080 | = | `teal.700` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.teal.subtle.default. |
| `--text-on-light-surface-accent-teal-subtle-pressed` | color | #215069 | = | `teal.800` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.teal.subtle.default. |
| `--text-on-light-surface-accent-teal-bold-default` | color | #1e6080 | = | `teal.700` | 0 / 0 | ok | Texte de l’accent teal de référence fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-teal-bold-hovered` | color | #215069 | = | `teal.800` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.teal.bold.default. |
| `--text-on-light-surface-accent-teal-bold-pressed` | color | #1f435a | = | `teal.900` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.teal.bold.default. |
| `--text-on-light-surface-accent-teal-boldest-default` | color | #215069 | = | `teal.800` | 0 / 0 | ok | Texte de l’accent teal le plus contrasté fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-teal-boldest-hovered` | color | #1f435a | = | `teal.900` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.teal.boldest.default. |
| `--text-on-light-surface-accent-teal-boldest-pressed` | color | #0f2b3d | = | `teal.950` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.teal.boldest.default. |
| `--text-on-light-surface-accent-turquoise-subtlest-default` | color | #00e2d5 | = | `turquoise.500` | 0 / 0 | ok | Texte de l’accent turquoise tertiaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-turquoise-subtlest-hovered` | color | #00b7b1 | = | `turquoise.600` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.turquoise.subtlest.default. |
| `--text-on-light-surface-accent-turquoise-subtlest-pressed` | color | #00918d | = | `turquoise.700` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.turquoise.subtlest.default. |
| `--text-on-light-surface-accent-turquoise-subtle-default` | color | #00b7b1 | = | `turquoise.600` | 0 / 0 | ok | Texte de l’accent turquoise secondaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-turquoise-subtle-hovered` | color | #00918d | = | `turquoise.700` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.turquoise.subtle.default. |
| `--text-on-light-surface-accent-turquoise-subtle-pressed` | color | #007271 | = | `turquoise.800` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.turquoise.subtle.default. |
| `--text-on-light-surface-accent-turquoise-bold-default` | color | #00918d | = | `turquoise.700` | 0 / 0 | ok | Texte de l’accent turquoise de référence fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-turquoise-bold-hovered` | color | #007271 | = | `turquoise.800` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.turquoise.bold.default. |
| `--text-on-light-surface-accent-turquoise-bold-pressed` | color | #045d5d | = | `turquoise.900` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.turquoise.bold.default. |
| `--text-on-light-surface-accent-turquoise-boldest-default` | color | #007271 | = | `turquoise.800` | 0 / 0 | ok | Texte de l’accent turquoise le plus contrasté fixe sur une surface claire fixe, identique dans les deux thème… |
| `--text-on-light-surface-accent-turquoise-boldest-hovered` | color | #045d5d | = | `turquoise.900` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.turquoise.boldest.default. |
| `--text-on-light-surface-accent-turquoise-boldest-pressed` | color | #00373a | = | `turquoise.950` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.turquoise.boldest.default. |
| `--text-on-light-surface-accent-magenta-subtlest-default` | color | #da62ac | = | `magenta.500` | 0 / 0 | ok | Texte de l’accent magenta tertiaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-magenta-subtlest-hovered` | color | #c63c8a | = | `magenta.600` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.magenta.subtlest.default. |
| `--text-on-light-surface-accent-magenta-subtlest-pressed` | color | #aa2c6f | = | `magenta.700` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.magenta.subtlest.default. |
| `--text-on-light-surface-accent-magenta-subtle-default` | color | #c63c8a | = | `magenta.600` | 0 / 0 | ok | Texte de l’accent magenta secondaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-magenta-subtle-hovered` | color | #aa2c6f | = | `magenta.700` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.magenta.subtle.default. |
| `--text-on-light-surface-accent-magenta-subtle-pressed` | color | #8d275d | = | `magenta.800` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.magenta.subtle.default. |
| `--text-on-light-surface-accent-magenta-bold-default` | color | #aa2c6f | = | `magenta.700` | 0 / 0 | ok | Texte de l’accent magenta de référence fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-magenta-bold-hovered` | color | #8d275d | = | `magenta.800` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.magenta.bold.default. |
| `--text-on-light-surface-accent-magenta-bold-pressed` | color | #762550 | = | `magenta.900` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.magenta.bold.default. |
| `--text-on-light-surface-accent-magenta-boldest-default` | color | #8d275d | = | `magenta.800` | 0 / 0 | ok | Texte de l’accent magenta le plus contrasté fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-magenta-boldest-hovered` | color | #762550 | = | `magenta.900` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.magenta.boldest.default. |
| `--text-on-light-surface-accent-magenta-boldest-pressed` | color | #47102d | = | `magenta.950` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.magenta.boldest.default. |
| `--text-on-light-surface-accent-blue-grey-subtlest-default` | color | #58759f | = | `blue-grey.500` | 0 / 0 | ok | Texte de l’accent blue-grey tertiaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-blue-grey-subtlest-hovered` | color | #455d84 | = | `blue-grey.600` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.blue-grey.subtlest.default. |
| `--text-on-light-surface-accent-blue-grey-subtlest-pressed` | color | #384b6c | = | `blue-grey.700` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.blue-grey.subtlest.default. |
| `--text-on-light-surface-accent-blue-grey-subtle-default` | color | #455d84 | = | `blue-grey.600` | 0 / 0 | ok | Texte de l’accent blue-grey secondaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-blue-grey-subtle-hovered` | color | #384b6c | = | `blue-grey.700` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.blue-grey.subtle.default. |
| `--text-on-light-surface-accent-blue-grey-subtle-pressed` | color | #32415a | = | `blue-grey.800` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.blue-grey.subtle.default. |
| `--text-on-light-surface-accent-blue-grey-bold-default` | color | #384b6c | = | `blue-grey.700` | 0 / 0 | ok | Texte de l’accent blue-grey de référence fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `--text-on-light-surface-accent-blue-grey-bold-hovered` | color | #32415a | = | `blue-grey.800` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.blue-grey.bold.default. |
| `--text-on-light-surface-accent-blue-grey-bold-pressed` | color | #2c374b | = | `blue-grey.900` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.blue-grey.bold.default. |
| `--text-on-light-surface-accent-blue-grey-boldest-default` | color | #32415a | = | `blue-grey.800` | 0 / 0 | ok | Texte de l’accent blue-grey le plus contrasté fixe sur une surface claire fixe, identique dans les deux thème… |
| `--text-on-light-surface-accent-blue-grey-boldest-hovered` | color | #2c374b | = | `blue-grey.900` | 0 / 0 | ok | État survolé de text.on-light-surface.accent.blue-grey.boldest.default. |
| `--text-on-light-surface-accent-blue-grey-boldest-pressed` | color | #1e2533 | = | `blue-grey.950` | 0 / 0 | ok | État pressé de text.on-light-surface.accent.blue-grey.boldest.default. |
| `--text-on-dark-surface` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-dark-surface.neutral.boldest.default. |
| `--text-on-dark-surface-neutral-subtlest-default` | color | #6f8488 | = | `cool-grey.500` | 0 / 0 | ok | Texte tertiaire clair fixe sur une surface sombre fixe, aux côtés de text.on-dark-surface.neutral.boldest.def… |
| `--text-on-dark-surface-neutral-subtlest-hovered` | color | #8d9fa3 | = | `cool-grey.400` | 0 / 0 | ok | État survolé de text.on-dark-surface.neutral.subtlest.default. |
| `--text-on-dark-surface-neutral-subtlest-pressed` | color | #b5c1c4 | = | `cool-grey.300` | 0 / 0 | ok | État pressé de text.on-dark-surface.neutral.subtlest.default. |
| `--text-on-dark-surface-neutral-subtle-default` | color | #b5c1c4 | = | `cool-grey.300` | 0 / 0 | ok | Texte secondaire clair fixe sur une surface sombre fixe, aux côtés de text.on-dark-surface.neutral.boldest.de… |
| `--text-on-dark-surface-neutral-subtle-hovered` | color | #d8dedf | = | `cool-grey.200` | 0 / 0 | ok | État survolé de text.on-dark-surface.neutral.subtle.default. |
| `--text-on-dark-surface-neutral-subtle-pressed` | color | #eaedee | = | `cool-grey.100` | 0 / 0 | ok | État pressé de text.on-dark-surface.neutral.subtle.default. |
| `--text-on-dark-surface-neutral-bold-default` | color | #eaedee | = | `cool-grey.100` | 0 / 0 | ok | Texte appuyé clair fixe sur une surface sombre fixe, un cran sous text.on-dark-surface.neutral.boldest.defaul… |
| `--text-on-dark-surface-neutral-bold-hovered` | color | #d8dedf | = | `cool-grey.200` | 0 / 0 | ok | État survolé de text.on-dark-surface.neutral.bold.default. |
| `--text-on-dark-surface-neutral-bold-pressed` | color | #b5c1c4 | = | `cool-grey.300` | 0 / 0 | ok | État pressé de text.on-dark-surface.neutral.bold.default. |
| `--text-on-dark-surface-neutral-boldest-default` | color | #ffffff | = | `white.100` | 3 / 4 | ok | Texte blanc fixe sur une surface sombre fixe, identique dans les deux thèmes. Exemples : Button contained col… |
| `--text-on-dark-surface-neutral-boldest-hovered` | color | #ffffffcc | = | `white.80` | 0 / 0 | ok | État survolé de text.on-dark-surface.neutral.boldest.default. |
| `--text-on-dark-surface-neutral-boldest-pressed` | color | #ffffffb3 | = | `white.70` | 0 / 0 | ok | État pressé de text.on-dark-surface.neutral.boldest.default. |
| `--text-on-dark-surface-comete-primary-subtlest-default` | color | #2c7ee4 | = | `comete.blue.600` | 0 / 0 | ok | Texte Comète fixe tertiaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-comete-primary-subtlest-hovered` | color | #429aef | = | `comete.blue.500` | 0 / 0 | ok | État survolé de text.on-dark-surface.comete.primary.subtlest.default. |
| `--text-on-dark-surface-comete-primary-subtlest-pressed` | color | #66b8f4 | = | `comete.blue.400` | 0 / 0 | ok | État pressé de text.on-dark-surface.comete.primary.subtlest.default. |
| `--text-on-dark-surface-comete-primary-subtle-default` | color | #429aef | = | `comete.blue.500` | 0 / 0 | ok | Texte Comète fixe secondaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-comete-primary-subtle-hovered` | color | #66b8f4 | = | `comete.blue.400` | 0 / 0 | ok | État survolé de text.on-dark-surface.comete.primary.subtle.default. |
| `--text-on-dark-surface-comete-primary-subtle-pressed` | color | #97d2f9 | = | `comete.blue.300` | 0 / 0 | ok | État pressé de text.on-dark-surface.comete.primary.subtle.default. |
| `--text-on-dark-surface-comete-primary-bold-default` | color | #66b8f4 | = | `comete.blue.400` | 0 / 0 | ok | Texte Comète fixe de référence sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-comete-primary-bold-hovered` | color | #97d2f9 | = | `comete.blue.300` | 0 / 0 | ok | État survolé de text.on-dark-surface.comete.primary.bold.default. |
| `--text-on-dark-surface-comete-primary-bold-pressed` | color | #c1e3fc | = | `comete.blue.200` | 0 / 0 | ok | État pressé de text.on-dark-surface.comete.primary.bold.default. |
| `--text-on-dark-surface-comete-primary-boldest-default` | color | #97d2f9 | = | `comete.blue.300` | 0 / 0 | ok | Texte Comète fixe le plus contrasté sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-comete-primary-boldest-hovered` | color | #c1e3fc | = | `comete.blue.200` | 0 / 0 | ok | État survolé de text.on-dark-surface.comete.primary.boldest.default. |
| `--text-on-dark-surface-comete-primary-boldest-pressed` | color | #dceefd | = | `comete.blue.100` | 0 / 0 | ok | État pressé de text.on-dark-surface.comete.primary.boldest.default. |
| `--text-on-dark-surface-comete-secondary-subtle-default` | color | #f8bf01 | = | `comete.yellow.500` | 0 / 1 | ok | Texte d’accent Comète fixe sur une surface sombre fixe, identique dans les deux thèmes. Exemple : mots mis en… |
| `--text-on-dark-surface-comete-secondary-subtle-hovered` | color | #ffe31c | = | `comete.yellow.400` | 0 / 0 | ok | État survolé de text.on-dark-surface.comete.secondary.subtle.default. |
| `--text-on-dark-surface-comete-secondary-subtle-pressed` | color | #fff146 | = | `comete.yellow.300` | 0 / 0 | ok | État pressé de text.on-dark-surface.comete.secondary.subtle.default. |
| `--text-on-dark-surface-comete-secondary-bold-default` | color | #fff146 | = | `comete.yellow.300` | 0 / 0 | ok | Texte d’accent Comète fixe le plus lumineux sur une surface sombre fixe, identique dans les deux thèmes. Pour… |
| `--text-on-dark-surface-comete-secondary-bold-hovered` | color | #fffa86 | = | `comete.yellow.200` | 0 / 0 | ok | État survolé de text.on-dark-surface.comete.secondary.bold.default. |
| `--text-on-dark-surface-comete-secondary-bold-pressed` | color | #fffcc5 | = | `comete.yellow.100` | 0 / 0 | ok | État pressé de text.on-dark-surface.comete.secondary.bold.default. |
| `--text-on-dark-surface-comete-subtlest-default` | color | #2c7ee4 | = | `text.on-dark-surface.comete.primary.subtlest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-dark-surface.comete.primary.subtlest.default. |
| `--text-on-dark-surface-comete-subtlest-hovered` | color | #429aef | = | `text.on-dark-surface.comete.primary.subtlest.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-dark-surface.comete.primary.subtlest.hovered. |
| `--text-on-dark-surface-comete-subtlest-pressed` | color | #66b8f4 | = | `text.on-dark-surface.comete.primary.subtlest.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-dark-surface.comete.primary.subtlest.pressed. |
| `--text-on-dark-surface-comete-subtle-default` | color | #429aef | = | `text.on-dark-surface.comete.primary.subtle.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-dark-surface.comete.primary.subtle.default. |
| `--text-on-dark-surface-comete-subtle-hovered` | color | #66b8f4 | = | `text.on-dark-surface.comete.primary.subtle.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-dark-surface.comete.primary.subtle.hovered. |
| `--text-on-dark-surface-comete-subtle-pressed` | color | #97d2f9 | = | `text.on-dark-surface.comete.primary.subtle.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-dark-surface.comete.primary.subtle.pressed. |
| `--text-on-dark-surface-comete-bold-default` | color | #66b8f4 | = | `text.on-dark-surface.comete.primary.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-dark-surface.comete.primary.bold.default. |
| `--text-on-dark-surface-comete-bold-hovered` | color | #97d2f9 | = | `text.on-dark-surface.comete.primary.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-dark-surface.comete.primary.bold.hovered. |
| `--text-on-dark-surface-comete-bold-pressed` | color | #c1e3fc | = | `text.on-dark-surface.comete.primary.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-dark-surface.comete.primary.bold.pressed. |
| `--text-on-dark-surface-comete-boldest-default` | color | #97d2f9 | = | `text.on-dark-surface.comete.primary.boldest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-dark-surface.comete.primary.boldest.default. |
| `--text-on-dark-surface-comete-boldest-hovered` | color | #c1e3fc | = | `text.on-dark-surface.comete.primary.boldest.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-dark-surface.comete.primary.boldest.hovered. |
| `--text-on-dark-surface-comete-boldest-pressed` | color | #dceefd | = | `text.on-dark-surface.comete.primary.boldest.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.on-dark-surface.comete.primary.boldest.pressed. |
| `--text-on-dark-surface-brand-subtlest-default` | color | #2c7ee4 | = | `comete.blue.600` | 0 / 0 | ok | Miroir de text.on-dark-surface.comete.primary.subtlest.default pour la charte du client, surchargé par BrandP… |
| `--text-on-dark-surface-brand-subtlest-hovered` | color | #429aef | = | `comete.blue.500` | 0 / 0 | ok | État survolé de text.on-dark-surface.brand.subtlest.default. |
| `--text-on-dark-surface-brand-subtlest-pressed` | color | #66b8f4 | = | `comete.blue.400` | 0 / 0 | ok | État pressé de text.on-dark-surface.brand.subtlest.default. |
| `--text-on-dark-surface-brand-subtle-default` | color | #429aef | = | `comete.blue.500` | 0 / 0 | ok | Miroir de text.on-dark-surface.comete.primary.subtle.default pour la charte du client, surchargé par BrandPro… |
| `--text-on-dark-surface-brand-subtle-hovered` | color | #66b8f4 | = | `comete.blue.400` | 0 / 0 | ok | État survolé de text.on-dark-surface.brand.subtle.default. |
| `--text-on-dark-surface-brand-subtle-pressed` | color | #97d2f9 | = | `comete.blue.300` | 0 / 0 | ok | État pressé de text.on-dark-surface.brand.subtle.default. |
| `--text-on-dark-surface-brand-bold-default` | color | #66b8f4 | = | `comete.blue.400` | 0 / 0 | ok | Miroir de text.on-dark-surface.comete.primary.bold.default pour la charte du client, surchargé par BrandProvi… |
| `--text-on-dark-surface-brand-bold-hovered` | color | #97d2f9 | = | `comete.blue.300` | 0 / 0 | ok | État survolé de text.on-dark-surface.brand.bold.default. |
| `--text-on-dark-surface-brand-bold-pressed` | color | #c1e3fc | = | `comete.blue.200` | 0 / 0 | ok | État pressé de text.on-dark-surface.brand.bold.default. |
| `--text-on-dark-surface-brand-boldest-default` | color | #97d2f9 | = | `comete.blue.300` | 0 / 0 | ok | Miroir de text.on-dark-surface.comete.primary.boldest.default pour la charte du client, surchargé par BrandPr… |
| `--text-on-dark-surface-brand-boldest-hovered` | color | #c1e3fc | = | `comete.blue.200` | 0 / 0 | ok | État survolé de text.on-dark-surface.brand.boldest.default. |
| `--text-on-dark-surface-brand-boldest-pressed` | color | #dceefd | = | `comete.blue.100` | 0 / 0 | ok | État pressé de text.on-dark-surface.brand.boldest.default. |
| `--text-on-dark-surface-success-subtlest-default` | color | #009b60 | = | `green.600` | 0 / 0 | ok | Texte succès fixe tertiaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-success-subtlest-hovered` | color | #0abf76 | = | `green.500` | 0 / 0 | ok | État survolé de text.on-dark-surface.success.subtlest.default. |
| `--text-on-dark-surface-success-subtlest-pressed` | color | #2fd88e | = | `green.400` | 0 / 0 | ok | État pressé de text.on-dark-surface.success.subtlest.default. |
| `--text-on-dark-surface-success-subtle-default` | color | #0abf76 | = | `green.500` | 0 / 0 | ok | Texte succès fixe secondaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-success-subtle-hovered` | color | #2fd88e | = | `green.400` | 0 / 0 | ok | État survolé de text.on-dark-surface.success.subtle.default. |
| `--text-on-dark-surface-success-subtle-pressed` | color | #6aebae | = | `green.300` | 0 / 0 | ok | État pressé de text.on-dark-surface.success.subtle.default. |
| `--text-on-dark-surface-success-bold-default` | color | #2fd88e | = | `green.400` | 0 / 0 | ok | Texte succès fixe de référence sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-success-bold-hovered` | color | #6aebae | = | `green.300` | 0 / 0 | ok | État survolé de text.on-dark-surface.success.bold.default. |
| `--text-on-dark-surface-success-bold-pressed` | color | #a4f6ca | = | `green.200` | 0 / 0 | ok | État pressé de text.on-dark-surface.success.bold.default. |
| `--text-on-dark-surface-success-boldest-default` | color | #6aebae | = | `green.300` | 0 / 0 | ok | Texte succès fixe le plus contrasté sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-success-boldest-hovered` | color | #a4f6ca | = | `green.200` | 0 / 0 | ok | État survolé de text.on-dark-surface.success.boldest.default. |
| `--text-on-dark-surface-success-boldest-pressed` | color | #d0fbe2 | = | `green.100` | 0 / 0 | ok | État pressé de text.on-dark-surface.success.boldest.default. |
| `--text-on-dark-surface-warning-subtlest-default` | color | #f68909 | = | `orange.600` | 0 / 0 | ok | Texte avertissement fixe tertiaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-warning-subtlest-hovered` | color | #fca013 | = | `orange.500` | 0 / 0 | ok | État survolé de text.on-dark-surface.warning.subtlest.default. |
| `--text-on-dark-surface-warning-subtlest-pressed` | color | #feb939 | = | `orange.400` | 0 / 0 | ok | État pressé de text.on-dark-surface.warning.subtlest.default. |
| `--text-on-dark-surface-warning-subtle-default` | color | #fca013 | = | `orange.500` | 0 / 0 | ok | Texte avertissement fixe secondaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-warning-subtle-hovered` | color | #feb939 | = | `orange.400` | 0 / 0 | ok | État survolé de text.on-dark-surface.warning.subtle.default. |
| `--text-on-dark-surface-warning-subtle-pressed` | color | #ffd672 | = | `orange.300` | 0 / 0 | ok | État pressé de text.on-dark-surface.warning.subtle.default. |
| `--text-on-dark-surface-warning-bold-default` | color | #feb939 | = | `orange.400` | 0 / 0 | ok | Texte avertissement fixe de référence sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-warning-bold-hovered` | color | #ffd672 | = | `orange.300` | 0 / 0 | ok | État survolé de text.on-dark-surface.warning.bold.default. |
| `--text-on-dark-surface-warning-bold-pressed` | color | #ffe8a9 | = | `orange.200` | 0 / 0 | ok | État pressé de text.on-dark-surface.warning.bold.default. |
| `--text-on-dark-surface-warning-boldest-default` | color | #ffd672 | = | `orange.300` | 0 / 0 | ok | Texte avertissement fixe le plus contrasté sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-warning-boldest-hovered` | color | #ffe8a9 | = | `orange.200` | 0 / 0 | ok | État survolé de text.on-dark-surface.warning.boldest.default. |
| `--text-on-dark-surface-warning-boldest-pressed` | color | #fff6d4 | = | `orange.100` | 0 / 0 | ok | État pressé de text.on-dark-surface.warning.boldest.default. |
| `--text-on-dark-surface-critical-subtlest-default` | color | #e12121 | = | `red.600` | 0 / 0 | ok | Texte critique fixe tertiaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-critical-subtlest-hovered` | color | #f44040 | = | `red.500` | 0 / 0 | ok | État survolé de text.on-dark-surface.critical.subtlest.default. |
| `--text-on-dark-surface-critical-subtlest-pressed` | color | #fc6d6d | = | `red.400` | 0 / 0 | ok | État pressé de text.on-dark-surface.critical.subtlest.default. |
| `--text-on-dark-surface-critical-subtle-default` | color | #f44040 | = | `red.500` | 0 / 0 | ok | Texte critique fixe secondaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-critical-subtle-hovered` | color | #fc6d6d | = | `red.400` | 0 / 0 | ok | État survolé de text.on-dark-surface.critical.subtle.default. |
| `--text-on-dark-surface-critical-subtle-pressed` | color | #ffa2a2 | = | `red.300` | 0 / 0 | ok | État pressé de text.on-dark-surface.critical.subtle.default. |
| `--text-on-dark-surface-critical-bold-default` | color | #fc6d6d | = | `red.400` | 0 / 0 | ok | Texte critique fixe de référence sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-critical-bold-hovered` | color | #ffa2a2 | = | `red.300` | 0 / 0 | ok | État survolé de text.on-dark-surface.critical.bold.default. |
| `--text-on-dark-surface-critical-bold-pressed` | color | #ffc8c8 | = | `red.200` | 0 / 0 | ok | État pressé de text.on-dark-surface.critical.bold.default. |
| `--text-on-dark-surface-critical-boldest-default` | color | #ffa2a2 | = | `red.300` | 0 / 0 | ok | Texte critique fixe le plus contrasté sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-critical-boldest-hovered` | color | #ffc8c8 | = | `red.200` | 0 / 0 | ok | État survolé de text.on-dark-surface.critical.boldest.default. |
| `--text-on-dark-surface-critical-boldest-pressed` | color | #ffe1e1 | = | `red.100` | 0 / 0 | ok | État pressé de text.on-dark-surface.critical.boldest.default. |
| `--text-on-dark-surface-information-subtlest-default` | color | #0076d8 | = | `blue.600` | 0 / 0 | ok | Texte information fixe tertiaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-information-subtlest-hovered` | color | #009bfe | = | `blue.500` | 0 / 0 | ok | État survolé de text.on-dark-surface.information.subtlest.default. |
| `--text-on-dark-surface-information-subtlest-pressed` | color | #26b5ff | = | `blue.400` | 0 / 0 | ok | État pressé de text.on-dark-surface.information.subtlest.default. |
| `--text-on-dark-surface-information-subtle-default` | color | #009bfe | = | `blue.500` | 0 / 0 | ok | Texte information fixe secondaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-information-subtle-hovered` | color | #26b5ff | = | `blue.400` | 0 / 0 | ok | État survolé de text.on-dark-surface.information.subtle.default. |
| `--text-on-dark-surface-information-subtle-pressed` | color | #71cdff | = | `blue.300` | 0 / 0 | ok | État pressé de text.on-dark-surface.information.subtle.default. |
| `--text-on-dark-surface-information-bold-default` | color | #26b5ff | = | `blue.400` | 0 / 0 | ok | Texte information fixe de référence sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-information-bold-hovered` | color | #71cdff | = | `blue.300` | 0 / 0 | ok | État survolé de text.on-dark-surface.information.bold.default. |
| `--text-on-dark-surface-information-bold-pressed` | color | #b4e3ff | = | `blue.200` | 0 / 0 | ok | État pressé de text.on-dark-surface.information.bold.default. |
| `--text-on-dark-surface-information-boldest-default` | color | #71cdff | = | `blue.300` | 0 / 0 | ok | Texte information fixe le plus contrasté sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-information-boldest-hovered` | color | #b4e3ff | = | `blue.200` | 0 / 0 | ok | État survolé de text.on-dark-surface.information.boldest.default. |
| `--text-on-dark-surface-information-boldest-pressed` | color | #ddf1ff | = | `blue.100` | 0 / 0 | ok | État pressé de text.on-dark-surface.information.boldest.default. |
| `--text-on-dark-surface-accent-purple-subtlest-default` | color | #6e5dc6 | = | `purple.600` | 0 / 0 | ok | Texte de l’accent purple tertiaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-purple-subtlest-hovered` | color | #8270db | = | `purple.500` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.purple.subtlest.default. |
| `--text-on-dark-surface-accent-purple-subtlest-pressed` | color | #9897e2 | = | `purple.400` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.purple.subtlest.default. |
| `--text-on-dark-surface-accent-purple-subtle-default` | color | #8270db | = | `purple.500` | 0 / 0 | ok | Texte de l’accent purple secondaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-purple-subtle-hovered` | color | #9897e2 | = | `purple.400` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.purple.subtle.default. |
| `--text-on-dark-surface-accent-purple-subtle-pressed` | color | #b5b8ec | = | `purple.300` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.purple.subtle.default. |
| `--text-on-dark-surface-accent-purple-bold-default` | color | #9897e2 | = | `purple.400` | 0 / 0 | ok | Texte de l’accent purple de référence fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-purple-bold-hovered` | color | #b5b8ec | = | `purple.300` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.purple.bold.default. |
| `--text-on-dark-surface-accent-purple-bold-pressed` | color | #d1d4f4 | = | `purple.200` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.purple.bold.default. |
| `--text-on-dark-surface-accent-purple-boldest-default` | color | #b5b8ec | = | `purple.300` | 0 / 0 | ok | Texte de l’accent purple le plus contrasté fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-purple-boldest-hovered` | color | #d1d4f4 | = | `purple.200` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.purple.boldest.default. |
| `--text-on-dark-surface-accent-purple-boldest-pressed` | color | #e6e8f9 | = | `purple.100` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.purple.boldest.default. |
| `--text-on-dark-surface-accent-teal-subtlest-default` | color | #1c759e | = | `teal.600` | 0 / 0 | ok | Texte de l’accent teal tertiaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-teal-subtlest-hovered` | color | #1f92bb | = | `teal.500` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.teal.subtlest.default. |
| `--text-on-dark-surface-accent-teal-subtlest-pressed` | color | #42b2d7 | = | `teal.400` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.teal.subtlest.default. |
| `--text-on-dark-surface-accent-teal-subtle-default` | color | #1f92bb | = | `teal.500` | 0 / 0 | ok | Texte de l’accent teal secondaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-teal-subtle-hovered` | color | #42b2d7 | = | `teal.400` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.teal.subtle.default. |
| `--text-on-dark-surface-accent-teal-subtle-pressed` | color | #79cee7 | = | `teal.300` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.teal.subtle.default. |
| `--text-on-dark-surface-accent-teal-bold-default` | color | #42b2d7 | = | `teal.400` | 0 / 0 | ok | Texte de l’accent teal de référence fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-teal-bold-hovered` | color | #79cee7 | = | `teal.300` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.teal.bold.default. |
| `--text-on-dark-surface-accent-teal-bold-pressed` | color | #afe3f2 | = | `teal.200` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.teal.bold.default. |
| `--text-on-dark-surface-accent-teal-boldest-default` | color | #79cee7 | = | `teal.300` | 0 / 0 | ok | Texte de l’accent teal le plus contrasté fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-teal-boldest-hovered` | color | #afe3f2 | = | `teal.200` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.teal.boldest.default. |
| `--text-on-dark-surface-accent-teal-boldest-pressed` | color | #d5f1f8 | = | `teal.100` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.teal.boldest.default. |
| `--text-on-dark-surface-accent-turquoise-subtlest-default` | color | #00b7b1 | = | `turquoise.600` | 0 / 0 | ok | Texte de l’accent turquoise tertiaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-turquoise-subtlest-hovered` | color | #00e2d5 | = | `turquoise.500` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.turquoise.subtlest.default. |
| `--text-on-dark-surface-accent-turquoise-subtlest-pressed` | color | #00ffef | = | `turquoise.400` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.turquoise.subtlest.default. |
| `--text-on-dark-surface-accent-turquoise-subtle-default` | color | #00e2d5 | = | `turquoise.500` | 0 / 0 | ok | Texte de l’accent turquoise secondaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-turquoise-subtle-hovered` | color | #00ffef | = | `turquoise.400` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.turquoise.subtle.default. |
| `--text-on-dark-surface-accent-turquoise-subtle-pressed` | color | #3afff9 | = | `turquoise.300` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.turquoise.subtle.default. |
| `--text-on-dark-surface-accent-turquoise-bold-default` | color | #00ffef | = | `turquoise.400` | 0 / 0 | ok | Texte de l’accent turquoise de référence fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-turquoise-bold-hovered` | color | #3afff9 | = | `turquoise.300` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.turquoise.bold.default. |
| `--text-on-dark-surface-accent-turquoise-bold-pressed` | color | #81fffb | = | `turquoise.200` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.turquoise.bold.default. |
| `--text-on-dark-surface-accent-turquoise-boldest-default` | color | #3afff9 | = | `turquoise.300` | 0 / 0 | ok | Texte de l’accent turquoise le plus contrasté fixe sur une surface sombre fixe, identique dans les deux thème… |
| `--text-on-dark-surface-accent-turquoise-boldest-hovered` | color | #81fffb | = | `turquoise.200` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.turquoise.boldest.default. |
| `--text-on-dark-surface-accent-turquoise-boldest-pressed` | color | #c0fffc | = | `turquoise.100` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.turquoise.boldest.default. |
| `--text-on-dark-surface-accent-magenta-subtlest-default` | color | #c63c8a | = | `magenta.600` | 0 / 0 | ok | Texte de l’accent magenta tertiaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-magenta-subtlest-hovered` | color | #da62ac | = | `magenta.500` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.magenta.subtlest.default. |
| `--text-on-dark-surface-accent-magenta-subtlest-pressed` | color | #e581c1 | = | `magenta.400` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.magenta.subtlest.default. |
| `--text-on-dark-surface-accent-magenta-subtle-default` | color | #da62ac | = | `magenta.500` | 0 / 0 | ok | Texte de l’accent magenta secondaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-magenta-subtle-hovered` | color | #e581c1 | = | `magenta.400` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.magenta.subtle.default. |
| `--text-on-dark-surface-accent-magenta-subtle-pressed` | color | #efb2da | = | `magenta.300` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.magenta.subtle.default. |
| `--text-on-dark-surface-accent-magenta-bold-default` | color | #e581c1 | = | `magenta.400` | 0 / 0 | ok | Texte de l’accent magenta de référence fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-magenta-bold-hovered` | color | #efb2da | = | `magenta.300` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.magenta.bold.default. |
| `--text-on-dark-surface-accent-magenta-bold-pressed` | color | #f6d4eb | = | `magenta.200` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.magenta.bold.default. |
| `--text-on-dark-surface-accent-magenta-boldest-default` | color | #efb2da | = | `magenta.300` | 0 / 0 | ok | Texte de l’accent magenta le plus contrasté fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-magenta-boldest-hovered` | color | #f6d4eb | = | `magenta.200` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.magenta.boldest.default. |
| `--text-on-dark-surface-accent-magenta-boldest-pressed` | color | #f9eaf5 | = | `magenta.100` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.magenta.boldest.default. |
| `--text-on-dark-surface-accent-blue-grey-subtlest-default` | color | #455d84 | = | `blue-grey.600` | 0 / 0 | ok | Texte de l’accent blue-grey tertiaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-blue-grey-subtlest-hovered` | color | #58759f | = | `blue-grey.500` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.blue-grey.subtlest.default. |
| `--text-on-dark-surface-accent-blue-grey-subtlest-pressed` | color | #7993b7 | = | `blue-grey.400` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.blue-grey.subtlest.default. |
| `--text-on-dark-surface-accent-blue-grey-subtle-default` | color | #58759f | = | `blue-grey.500` | 0 / 0 | ok | Texte de l’accent blue-grey secondaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-blue-grey-subtle-hovered` | color | #7993b7 | = | `blue-grey.400` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.blue-grey.subtle.default. |
| `--text-on-dark-surface-accent-blue-grey-subtle-pressed` | color | #a8b9d1 | = | `blue-grey.300` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.blue-grey.subtle.default. |
| `--text-on-dark-surface-accent-blue-grey-bold-default` | color | #7993b7 | = | `blue-grey.400` | 0 / 0 | ok | Texte de l’accent blue-grey de référence fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `--text-on-dark-surface-accent-blue-grey-bold-hovered` | color | #a8b9d1 | = | `blue-grey.300` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.blue-grey.bold.default. |
| `--text-on-dark-surface-accent-blue-grey-bold-pressed` | color | #d1d9e6 | = | `blue-grey.200` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.blue-grey.bold.default. |
| `--text-on-dark-surface-accent-blue-grey-boldest-default` | color | #a8b9d1 | = | `blue-grey.300` | 0 / 0 | ok | Texte de l’accent blue-grey le plus contrasté fixe sur une surface sombre fixe, identique dans les deux thème… |
| `--text-on-dark-surface-accent-blue-grey-boldest-hovered` | color | #d1d9e6 | = | `blue-grey.200` | 0 / 0 | ok | État survolé de text.on-dark-surface.accent.blue-grey.boldest.default. |
| `--text-on-dark-surface-accent-blue-grey-boldest-pressed` | color | #eaedf4 | = | `blue-grey.100` | 0 / 0 | ok | État pressé de text.on-dark-surface.accent.blue-grey.boldest.default. |
| `--border-neutral` | color | #374043 | #f4f4f4 | `border.neutral.boldest` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.neutral.boldest. |
| `--border-neutral-subtlest` | color | #eaedee | #3f4a4d | `cool-grey.100` | 7 / 26 | ok | Séparateur discret. Exemples : Divider, filet de List et de Table, Accordion, bord de PageBar et de SideNav. … |
| `--border-neutral-subtle` | color | #d8dedf | #49585b | `cool-grey.200` | 18 / 35 | ok | Bordure courante des conteneurs et des contrôles. Exemples : champ, Card outlined, Menu, Select, Table, Tabs,… |
| `--border-neutral-bold` | color | #b5c1c4 | #6f8488 | `cool-grey.300` | 4 / 3 | ok | Bordure appuyée. Exemples : Button outlined, Divider fort, champ survolé, onglet. Décorative : ne porte pas s… |
| `--border-neutral-boldest` | color | #374043 | #f4f4f4 | `cool-grey.900` | 4 / 0 | ok | Bordure neutre la plus contrastée, pour un bloc qui doit trancher. Exemple : Bleed outlined. |
| `--border-surface-raise` | color | #eaedee | #ffffff00 | `border.neutral.subtlest` | 0 / 0 | ok | Contour d’une surface surélevée. Exemples : Card raised, tuile. Invisible quand l’ombre suffit à détacher la … |
| `--border-surface-overlay` | color | #eaedee | #ffffff00 | `border.neutral.subtlest` | 9 / 0 | ok | Contour d’un calque flottant. Exemples : Popover, panneau des sélecteurs de date et d’heure, ModalDialog, Dra… |
| `--border-default` | color | #d8dedf | #49585b | `border.neutral.subtle` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.neutral.subtle. |
| `--border-subtle` | color | #eaedee | #3f4a4d | `border.neutral.subtlest` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.neutral.subtlest. |
| `--border-bold` | color | #b5c1c4 | #6f8488 | `border.neutral.bold` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.neutral.bold. |
| `--border-inverted` | color | #ffffff | #252a2c | `white.100` | 0 / 0 | ok | Bordure sur un fond qui s’inverse avec le thème. Exemples : Card bold, Button outlined inverted. Sur une surf… |
| `--border-selected` | color | #429aef | #66b8f4 | `border.selected.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.selected.default. |
| `--border-selected-default` | color | #429aef | #66b8f4 | `comete.blue.500` | 9 / 2 | ok | Bordure ou trait de l’élément sélectionné. Exemples : onglet actif, option de Menu et de Select, DropIndicato… |
| `--border-selected-inverted` | color | #c1e3fc | #2354aa | `comete.blue.200` | 0 / 0 | ok | Bordure de sélection sur un fond bold ou inversé. Sur la page, utiliser border.selected.default. |
| `--border-disabled` | color | #09090b33 | #ffffff33 | `black.20` | 0 / 0 | dépréciée | DEPRECATED : sans remplaçant direct, le disabled passe par l’opacité du composant (opacity.disabled). |
| `--border-focused` | color | #429aef | #66b8f4 | `border.focused.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.focused.default. |
| `--border-focused-default` | color | #429aef | #66b8f4 | `comete.blue.500` | 18 / 6 | ok | Anneau de focus clavier des éléments interactifs. Exemples : FocusRing, champ, Tag, cellule de Table. Pas pou… |
| `--border-focused-inverted` | color | #dceefd | #224986 | `comete.blue.100` | 0 / 0 | ok | Anneau de focus clavier sur un fond bold ou inversé. Exemple : Button contained. Sur la page, utiliser border… |
| `--border-on-dark-surface` | color | #ffffff | = | `white.100` | 0 / 3 | ok | Bordure blanche fixe sur une surface sombre fixe, identique dans les deux thèmes. Exemples : surface.comete, … |
| `--border-on-dark-surface-comete-primary` | color | #dceefd | = | `comete.blue.100` | 0 / 0 | ok | Bordure comete fixe sur une surface sombre fixe, dans les deux thèmes. |
| `--border-on-dark-surface-comete` | color | #dceefd | = | `border.on-dark-surface.comete.primary` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.on-dark-surface.comete.primary. |
| `--border-on-dark-surface-brand` | color | #dceefd | = | `comete.blue.100` | 0 / 0 | ok | Bordure brand fixe sur une surface sombre fixe, dans les deux thèmes. |
| `--border-on-dark-surface-success` | color | #0abf76 | = | `green.500` | 0 / 0 | ok | Bordure success fixe sur une surface sombre fixe, dans les deux thèmes. |
| `--border-on-dark-surface-warning` | color | #fca013 | = | `orange.500` | 0 / 0 | ok | Bordure warning fixe sur une surface sombre fixe, dans les deux thèmes. |
| `--border-on-dark-surface-critical` | color | #f44040 | = | `red.500` | 0 / 0 | ok | Bordure critical fixe sur une surface sombre fixe, dans les deux thèmes. |
| `--border-on-dark-surface-information` | color | #009bfe | = | `blue.500` | 0 / 0 | ok | Bordure information fixe sur une surface sombre fixe, dans les deux thèmes. |
| `--border-on-dark-surface-accent-purple` | color | #8270db | = | `purple.500` | 0 / 0 | ok | Bordure accent purple fixe sur une surface sombre fixe, dans les deux thèmes. |
| `--border-on-dark-surface-accent-teal` | color | #1f92bb | = | `teal.500` | 0 / 0 | ok | Bordure accent teal fixe sur une surface sombre fixe, dans les deux thèmes. |
| `--border-on-dark-surface-accent-turquoise` | color | #00e2d5 | = | `turquoise.500` | 0 / 0 | ok | Bordure accent turquoise fixe sur une surface sombre fixe, dans les deux thèmes. |
| `--border-on-dark-surface-accent-magenta` | color | #da62ac | = | `magenta.500` | 0 / 0 | ok | Bordure accent magenta fixe sur une surface sombre fixe, dans les deux thèmes. |
| `--border-on-dark-surface-accent-blue-grey` | color | #58759f | = | `blue-grey.500` | 0 / 0 | ok | Bordure accent blue-grey fixe sur une surface sombre fixe, dans les deux thèmes. |
| `--border-on-light-surface` | color | #252a2c | = | `cool-grey.950` | 0 / 0 | ok | Bordure foncée fixe sur une surface claire fixe, identique dans les deux thèmes. Exemple : fond warning bold. |
| `--border-on-light-surface-comete-primary` | color | #224986 | = | `comete.blue.900` | 0 / 0 | ok | Bordure comete fixe sur une surface claire fixe, dans les deux thèmes. |
| `--border-on-light-surface-comete` | color | #224986 | = | `border.on-light-surface.comete.primary` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.on-light-surface.comete.primary. |
| `--border-on-light-surface-brand` | color | #224986 | = | `comete.blue.900` | 0 / 0 | ok | Bordure brand fixe sur une surface claire fixe, dans les deux thèmes. |
| `--border-on-light-surface-success` | color | #009b60 | = | `green.600` | 0 / 0 | ok | Bordure success fixe sur une surface claire fixe, dans les deux thèmes. |
| `--border-on-light-surface-warning` | color | #f68909 | = | `orange.600` | 0 / 0 | ok | Bordure warning fixe sur une surface claire fixe, dans les deux thèmes. |
| `--border-on-light-surface-critical` | color | #e12121 | = | `red.600` | 0 / 0 | ok | Bordure critical fixe sur une surface claire fixe, dans les deux thèmes. |
| `--border-on-light-surface-information` | color | #0076d8 | = | `blue.600` | 0 / 0 | ok | Bordure information fixe sur une surface claire fixe, dans les deux thèmes. |
| `--border-on-light-surface-accent-purple` | color | #8270db | = | `purple.500` | 0 / 0 | ok | Bordure accent purple fixe sur une surface claire fixe, dans les deux thèmes. |
| `--border-on-light-surface-accent-teal` | color | #1f92bb | = | `teal.500` | 0 / 0 | ok | Bordure accent teal fixe sur une surface claire fixe, dans les deux thèmes. |
| `--border-on-light-surface-accent-turquoise` | color | #00e2d5 | = | `turquoise.500` | 0 / 0 | ok | Bordure accent turquoise fixe sur une surface claire fixe, dans les deux thèmes. |
| `--border-on-light-surface-accent-magenta` | color | #da62ac | = | `magenta.500` | 0 / 0 | ok | Bordure accent magenta fixe sur une surface claire fixe, dans les deux thèmes. |
| `--border-on-light-surface-accent-blue-grey` | color | #58759f | = | `blue-grey.500` | 0 / 0 | ok | Bordure accent blue-grey fixe sur une surface claire fixe, dans les deux thèmes. |
| `--border-focus-inverted` | color | #dceefd | #224986 | `border.focused.inverted` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.focused.inverted. |
| `--border-invisible` | color | #ffffff | #252a2c | `white.100` | 0 / 0 | ok | Bordure de la couleur de la surface, pour réserver l’épaisseur sans la montrer. Pas transparente : sur un aut… |
| `--icon-neutral-subtlest` | color | #6f8488 | = | `cool-grey.500` | 11 / 0 | ok | Icône tertiaire et décorative. Exemples : icône d’un champ vide, icône des sélecteurs de date, item de Bottom… |
| `--icon-neutral-subtle` | color | #596b70 | #8d9fa3 | `cool-grey.600` | 13 / 0 | ok | Icône secondaire, aux côtés de text.default.subtle.default. Exemples : chevron de Select, icône de champ et d… |
| `--icon-neutral-bold` | color | #49585b | #eaedee | `cool-grey.700` | 2 / 1 | ok | Icône principale, aux côtés de text.default.boldest.default. Exemples : chevron d’Accordion, Avatar neutre, S… |
| `--icon-neutral-boldest` | color | #252a2c | #f7f8f8 | `cool-grey.950` | 1 / 0 | ok | Icône neutre la plus contrastée, qui suit le thème. Exemple : glyphe du pouce du Switch warning ou critical a… |
| `--icon-default` | color | #49585b | #eaedee | `icon.neutral.bold` | 0 / 0 | dépréciée | DEPRECATED : utiliser icon.neutral.bold. |
| `--icon-subtlest` | color | #6f8488 | = | `icon.neutral.subtlest` | 0 / 0 | dépréciée | DEPRECATED : utiliser icon.neutral.subtlest. |
| `--icon-subtle` | color | #596b70 | #8d9fa3 | `icon.neutral.subtle` | 0 / 0 | dépréciée | DEPRECATED : utiliser icon.neutral.subtle. |
| `--icon-bold` | color | #252a2c | #f7f8f8 | `icon.neutral.boldest` | 0 / 0 | dépréciée | DEPRECATED : utiliser icon.neutral.boldest. |
| `--icon-inverted` | color | #f7f8f8 | #374043 | `cool-grey.50` | 1 / 0 | ok | Icône sur un fond qui s’inverse avec le thème, aux côtés de text.inverted.boldest.default. Exemples : Spinner… |
| `--icon-selected` | color | #2c7ee4 | #97d2f9 | `comete.blue.600` | 2 / 0 | ok | Icône de l’élément sélectionné, aux côtés de text.selected.default. Exemples : item de List, BottomNav, Avata… |
| `--icon-disabled` | color | #09090b66 | #ffffff66 | `black.40` | 0 / 0 | dépréciée | DEPRECATED : sans remplaçant direct, le disabled passe par l’opacité du composant (opacity.disabled). |
| `--icon-on-light-surface` | color | #252a2c | = | `cool-grey.950` | 0 / 0 | ok | Icône foncée fixe sur une surface claire fixe, identique dans les deux thèmes. Exemples : Banner, Tag et Butt… |
| `--icon-on-light-surface-comete-primary` | color | #2354aa | = | `comete.blue.800` | 0 / 0 | ok | Icône Comète fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-light-surfa… |
| `--icon-on-light-surface-comete` | color | #2354aa | = | `icon.on-light-surface.comete.primary` | 0 / 0 | dépréciée | DEPRECATED : utiliser icon.on-light-surface.comete.primary. |
| `--icon-on-light-surface-brand` | color | #2354aa | = | `comete.blue.800` | 0 / 0 | ok | Miroir de icon.on-light-surface.comete.primary pour la charte du client, surchargé par BrandProvider. |
| `--icon-on-light-surface-success` | color | #009b60 | = | `green.600` | 0 / 0 | ok | Icône succès fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-light-surfa… |
| `--icon-on-light-surface-warning` | color | #9c4f10 | = | `orange.800` | 0 / 0 | ok | Icône avertissement fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-ligh… |
| `--icon-on-light-surface-critical` | color | #e12121 | = | `red.600` | 0 / 0 | ok | Icône critique fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-light-sur… |
| `--icon-on-light-surface-information` | color | #0076d8 | = | `blue.600` | 0 / 0 | ok | Icône information fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-light-… |
| `--icon-on-light-surface-accent-purple` | color | #8270db | = | `purple.500` | 0 / 0 | ok | Icône de l’accent purple fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on… |
| `--icon-on-light-surface-accent-teal` | color | #1f92bb | = | `teal.500` | 0 / 0 | ok | Icône de l’accent teal fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-l… |
| `--icon-on-light-surface-accent-turquoise` | color | #00b7b1 | = | `turquoise.600` | 0 / 0 | ok | Icône de l’accent turquoise fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text… |
| `--icon-on-light-surface-accent-magenta` | color | #da62ac | = | `magenta.500` | 0 / 0 | ok | Icône de l’accent magenta fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.o… |
| `--icon-on-light-surface-accent-blue-grey` | color | #58759f | = | `blue-grey.500` | 0 / 0 | ok | Icône de l’accent blue-grey fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text… |
| `--icon-on-dark-surface` | color | #ffffff | = | `white.100` | 0 / 0 | ok | Icône blanche fixe sur une surface sombre fixe, identique dans les deux thèmes. Exemples : Banner, Button con… |
| `--icon-on-dark-surface-comete-primary` | color | #c1e3fc | = | `comete.blue.200` | 0 / 0 | ok | Icône Comète fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark-surfac… |
| `--icon-on-dark-surface-comete` | color | #c1e3fc | = | `icon.on-dark-surface.comete.primary` | 0 / 0 | dépréciée | DEPRECATED : utiliser icon.on-dark-surface.comete.primary. |
| `--icon-on-dark-surface-brand` | color | #c1e3fc | = | `comete.blue.200` | 0 / 0 | ok | Miroir de icon.on-dark-surface.comete.primary pour la charte du client, surchargé par BrandProvider. |
| `--icon-on-dark-surface-success` | color | #2fd88e | = | `green.400` | 0 / 0 | ok | Icône succès fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark-surfac… |
| `--icon-on-dark-surface-warning` | color | #ffd672 | = | `orange.300` | 0 / 0 | ok | Icône avertissement fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark… |
| `--icon-on-dark-surface-critical` | color | #ffa2a2 | = | `red.300` | 0 / 0 | ok | Icône critique fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark-surf… |
| `--icon-on-dark-surface-information` | color | #71cdff | = | `blue.300` | 0 / 0 | ok | Icône information fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark-s… |
| `--icon-on-dark-surface-accent-purple` | color | #b5b8ec | = | `purple.300` | 0 / 0 | ok | Icône de l’accent purple fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on… |
| `--icon-on-dark-surface-accent-teal` | color | #79cee7 | = | `teal.300` | 0 / 0 | ok | Icône de l’accent teal fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-d… |
| `--icon-on-dark-surface-accent-turquoise` | color | #3afff9 | = | `turquoise.300` | 0 / 0 | ok | Icône de l’accent turquoise fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text… |
| `--icon-on-dark-surface-accent-magenta` | color | #efb2da | = | `magenta.300` | 0 / 0 | ok | Icône de l’accent magenta fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.o… |
| `--icon-on-dark-surface-accent-blue-grey` | color | #a8b9d1 | = | `blue-grey.300` | 0 / 0 | ok | Icône de l’accent blue-grey fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text… |

## Lot B — sémantique de statut : success, warning, critical, information

120 tokens.

| Token | Type | Clair | Sombre | Alias | Usages src / stories | Diagnostic | Description actuelle |
|---|---|---|---|---|---:|---|---|
| `--background-success-subtlest-default` | color | #d0fbe2 | #245041 | `green.100` | 5 / 3 | ok | Fond succès le plus léger, pour signaler une réussite ou un statut validé sans s’imposer. Exemples : Tag, Ico… |
| `--background-success-subtlest-hovered` | color | #a4f6ca | #036240 | `green.200` | 2 / 0 | ok | État survolé de background.success.subtlest.default. |
| `--background-success-subtlest-pressed` | color | #6aebae | #00784d | `green.300` | 2 / 0 | ok | État pressé de background.success.subtlest.default. |
| `--background-success-subtle-default` | color | #a4f6ca | #036240 | `green.200` | 0 / 0 | ok | Fond succès léger, un cran au-dessus de background.success.subtlest.default, pour un marquage plus visible. T… |
| `--background-success-subtle-hovered` | color | #6aebae | #00784d | `green.300` | 0 / 0 | ok | État survolé de background.success.subtle.default. |
| `--background-success-subtle-pressed` | color | #2fd88e | #009b60 | `green.400` | 0 / 0 | ok | État pressé de background.success.subtle.default. |
| `--background-success-bold-default` | color | #00784d | = | `green.700` | 7 / 2 | ok | Fond succès plein, pour une réussite ou un statut validé qui doit ressortir. Exemples : Button contained succ… |
| `--background-success-bold-hovered` | color | #036240 | #009b60 | `green.800` | 1 / 0 | ok | État survolé de background.success.bold.default. |
| `--background-success-bold-pressed` | color | #245041 | #0abf76 | `green.900` | 1 / 0 | ok | État pressé de background.success.bold.default. |
| `--background-success-boldest-default` | color | #036240 | #a4f6ca | `green.800` | 0 / 0 | ok | Fond succès le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, bandeau. Tex… |
| `--background-success-boldest-hovered` | color | #245041 | #d0fbe2 | `green.900` | 0 / 0 | ok | État survolé de background.success.boldest.default. |
| `--background-success-boldest-pressed` | color | #0e2d24 | #ebfef4 | `green.950` | 0 / 0 | ok | État pressé de background.success.boldest.default. |
| `--background-warning-subtlest-default` | color | #fff6d4 | #7e4210 | `orange.100` | 6 / 1 | ok | Fond avertissement le plus léger, pour signaler un point d’attention non bloquant sans s’imposer. Exemples : … |
| `--background-warning-subtlest-hovered` | color | #ffe8a9 | #9c4f10 | `orange.200` | 2 / 0 | ok | État survolé de background.warning.subtlest.default. |
| `--background-warning-subtlest-pressed` | color | #ffd672 | #c56509 | `orange.300` | 2 / 0 | ok | État pressé de background.warning.subtlest.default. |
| `--background-warning-subtle-default` | color | #ffe8a9 | #9c4f10 | `orange.200` | 0 / 1 | ok | Fond avertissement léger, un cran au-dessus de background.warning.subtlest.default, pour un marquage plus vis… |
| `--background-warning-subtle-hovered` | color | #ffd672 | #c56509 | `orange.300` | 0 / 0 | ok | État survolé de background.warning.subtle.default. |
| `--background-warning-subtle-pressed` | color | #feb939 | #f68909 | `orange.400` | 0 / 0 | ok | État pressé de background.warning.subtle.default. |
| `--background-warning-bold-default` | color | #feb939 | = | `orange.400` | 7 / 3 | ok | Fond avertissement plein, pour un point d’attention non bloquant qui doit ressortir. Exemples : Button contai… |
| `--background-warning-bold-hovered` | color | #fca013 | #ffd672 | `orange.500` | 1 / 0 | ok | État survolé de background.warning.bold.default. |
| `--background-warning-bold-pressed` | color | #f68909 | #ffe8a9 | `orange.600` | 1 / 0 | ok | État pressé de background.warning.bold.default. |
| `--background-warning-boldest-default` | color | #9c4f10 | #ffe8a9 | `orange.800` | 0 / 0 | ok | Fond avertissement le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, bande… |
| `--background-warning-boldest-hovered` | color | #7e4210 | #fff6d4 | `orange.900` | 0 / 0 | ok | État survolé de background.warning.boldest.default. |
| `--background-warning-boldest-pressed` | color | #441f06 | #fffbed | `orange.950` | 0 / 0 | ok | État pressé de background.warning.boldest.default. |
| `--background-critical-subtlest-default` | color | #ffe1e1 | #821a1a | `red.100` | 6 / 1 | ok | Fond critique le plus léger, pour signaler une erreur, un danger ou une action destructrice sans s’imposer. E… |
| `--background-critical-subtlest-hovered` | color | #ffc8c8 | #9d1717 | `red.200` | 4 / 0 | ok | État survolé de background.critical.subtlest.default. |
| `--background-critical-subtlest-pressed` | color | #ffa2a2 | #be1717 | `red.300` | 4 / 0 | ok | État pressé de background.critical.subtlest.default. |
| `--background-critical-subtle-default` | color | #ffc8c8 | #9d1717 | `red.200` | 0 / 0 | ok | Fond critique léger, un cran au-dessus de background.critical.subtlest.default, pour un marquage plus visible… |
| `--background-critical-subtle-hovered` | color | #ffa2a2 | #be1717 | `red.300` | 0 / 0 | ok | État survolé de background.critical.subtle.default. |
| `--background-critical-subtle-pressed` | color | #fc6d6d | #e12121 | `red.400` | 0 / 0 | ok | État pressé de background.critical.subtle.default. |
| `--background-critical-bold-default` | color | #e12121 | = | `red.600` | 9 / 2 | ok | Fond critique plein, pour une erreur, un danger ou une action destructrice qui doit ressortir. Exemples : But… |
| `--background-critical-bold-hovered` | color | #be1717 | #f44040 | `red.700` | 3 / 0 | ok | État survolé de background.critical.bold.default. |
| `--background-critical-bold-pressed` | color | #9d1717 | #fc6d6d | `red.800` | 3 / 0 | ok | État pressé de background.critical.bold.default. |
| `--background-critical-boldest-default` | color | #9d1717 | #ffc8c8 | `red.800` | 0 / 0 | ok | Fond critique le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, bandeau. T… |
| `--background-critical-boldest-hovered` | color | #821a1a | #ffe1e1 | `red.900` | 0 / 0 | ok | État survolé de background.critical.boldest.default. |
| `--background-critical-boldest-pressed` | color | #2e1717 | #fef2f2 | `red.950` | 0 / 0 | ok | État pressé de background.critical.boldest.default. |
| `--background-information-subtlest-default` | color | #ddf1ff | #034477 | `blue.100` | 5 / 1 | ok | Fond information le plus léger, pour signaler une information neutre ou une aide sans s’imposer. Exemples : T… |
| `--background-information-subtlest-hovered` | color | #b4e3ff | #005391 | `blue.200` | 4 / 0 | ok | État survolé de background.information.subtlest.default. |
| `--background-information-subtlest-pressed` | color | #71cdff | #0060b0 | `blue.300` | 4 / 0 | ok | État pressé de background.information.subtlest.default. |
| `--background-information-subtle-default` | color | #b4e3ff | #005391 | `blue.200` | 0 / 0 | ok | Fond information léger, un cran au-dessus de background.information.subtlest.default, pour un marquage plus v… |
| `--background-information-subtle-hovered` | color | #71cdff | #0060b0 | `blue.300` | 0 / 0 | ok | État survolé de background.information.subtle.default. |
| `--background-information-subtle-pressed` | color | #26b5ff | #0076d8 | `blue.400` | 0 / 0 | ok | État pressé de background.information.subtle.default. |
| `--background-information-bold-default` | color | #0076d8 | = | `blue.600` | 7 / 0 | ok | Fond information plein, pour une information neutre ou une aide qui doit ressortir. Exemples : Button contain… |
| `--background-information-bold-hovered` | color | #0060b0 | #009bfe | `blue.700` | 3 / 0 | ok | État survolé de background.information.bold.default. |
| `--background-information-bold-pressed` | color | #005391 | #26b5ff | `blue.800` | 3 / 0 | ok | État pressé de background.information.bold.default. |
| `--background-information-boldest-default` | color | #005391 | #b4e3ff | `blue.800` | 0 / 0 | ok | Fond information le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, bandeau… |
| `--background-information-boldest-hovered` | color | #034477 | #ddf1ff | `blue.900` | 0 / 0 | ok | État survolé de background.information.boldest.default. |
| `--background-information-boldest-pressed` | color | #023059 | #eff8ff | `blue.950` | 0 / 0 | ok | État pressé de background.information.boldest.default. |
| `--text-success-default` | color | #00784d | #2fd88e | `text.success.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.success.bold.default. |
| `--text-success-subtlest-default` | color | #0abf76 | #009b60 | `green.500` | 0 / 0 | ok | Texte succès tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `--text-success-subtlest-hovered` | color | #009b60 | #0abf76 | `green.600` | 0 / 0 | ok | État survolé de text.success.subtlest.default. |
| `--text-success-subtlest-pressed` | color | #00784d | #2fd88e | `green.700` | 0 / 0 | ok | État pressé de text.success.subtlest.default. |
| `--text-success-subtle-default` | color | #009b60 | #0abf76 | `green.600` | 0 / 0 | ok | Texte succès secondaire, aux côtés de text.success.bold.default. |
| `--text-success-subtle-hovered` | color | #00784d | #2fd88e | `green.700` | 0 / 0 | ok | État survolé de text.success.subtle.default. |
| `--text-success-subtle-pressed` | color | #036240 | #6aebae | `green.800` | 0 / 0 | ok | État pressé de text.success.subtle.default. |
| `--text-success-bold-default` | color | #00784d | #2fd88e | `green.700` | 5 / 5 | ok | Texte de statut succès de référence, pour une réussite ou un statut validé. Exemples : texte d’un message suc… |
| `--text-success-bold-hovered` | color | #036240 | #6aebae | `green.800` | 0 / 0 | ok | État survolé de text.success.bold.default. |
| `--text-success-bold-pressed` | color | #245041 | #a4f6ca | `green.900` | 0 / 0 | ok | État pressé de text.success.bold.default. |
| `--text-success-boldest-default` | color | #036240 | #6aebae | `green.800` | 0 / 0 | ok | Texte succès le plus contrasté, pour un titre ou un texte d’emphase. Exemple : titre d’un encart success. |
| `--text-success-boldest-hovered` | color | #245041 | #a4f6ca | `green.900` | 0 / 0 | ok | État survolé de text.success.boldest.default. |
| `--text-success-boldest-pressed` | color | #0e2d24 | #d0fbe2 | `green.950` | 0 / 0 | ok | État pressé de text.success.boldest.default. |
| `--text-success-hovered` | color | #036240 | #6aebae | `text.success.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.success.bold.hovered. |
| `--text-success-pressed` | color | #245041 | #a4f6ca | `text.success.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.success.bold.pressed. |
| `--text-warning-default` | color | #c56509 | #feb939 | `text.warning.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.warning.bold.default. |
| `--text-warning-subtlest-default` | color | #fca013 | #f68909 | `orange.500` | 0 / 0 | ok | Texte avertissement tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `--text-warning-subtlest-hovered` | color | #f68909 | #fca013 | `orange.600` | 0 / 0 | ok | État survolé de text.warning.subtlest.default. |
| `--text-warning-subtlest-pressed` | color | #c56509 | #feb939 | `orange.700` | 0 / 0 | ok | État pressé de text.warning.subtlest.default. |
| `--text-warning-subtle-default` | color | #f68909 | #fca013 | `orange.600` | 0 / 0 | ok | Texte avertissement secondaire, aux côtés de text.warning.bold.default. |
| `--text-warning-subtle-hovered` | color | #c56509 | #feb939 | `orange.700` | 0 / 0 | ok | État survolé de text.warning.subtle.default. |
| `--text-warning-subtle-pressed` | color | #9c4f10 | #ffd672 | `orange.800` | 0 / 0 | ok | État pressé de text.warning.subtle.default. |
| `--text-warning-bold-default` | color | #c56509 | #feb939 | `orange.700` | 3 / 1 | ok | Texte de statut avertissement de référence, pour un point d’attention non bloquant. Exemples : texte d’un mes… |
| `--text-warning-bold-hovered` | color | #9c4f10 | #ffd672 | `orange.800` | 0 / 0 | ok | État survolé de text.warning.bold.default. |
| `--text-warning-bold-pressed` | color | #7e4210 | #ffe8a9 | `orange.900` | 0 / 0 | ok | État pressé de text.warning.bold.default. |
| `--text-warning-boldest-default` | color | #9c4f10 | #ffd672 | `orange.800` | 0 / 0 | ok | Texte avertissement le plus contrasté, pour un titre ou un texte d’emphase. Exemple : titre d’un encart warni… |
| `--text-warning-boldest-hovered` | color | #7e4210 | #ffe8a9 | `orange.900` | 0 / 0 | ok | État survolé de text.warning.boldest.default. |
| `--text-warning-boldest-pressed` | color | #441f06 | #fff6d4 | `orange.950` | 0 / 0 | ok | État pressé de text.warning.boldest.default. |
| `--text-warning-hovered` | color | #9c4f10 | #ffd672 | `text.warning.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.warning.bold.hovered. |
| `--text-warning-pressed` | color | #7e4210 | #ffe8a9 | `text.warning.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.warning.bold.pressed. |
| `--text-critical-default` | color | #be1717 | #fc6d6d | `text.critical.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.critical.bold.default. |
| `--text-critical-subtlest-default` | color | #f44040 | #e12121 | `red.500` | 0 / 0 | ok | Texte critique tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `--text-critical-subtlest-hovered` | color | #e12121 | #f44040 | `red.600` | 0 / 0 | ok | État survolé de text.critical.subtlest.default. |
| `--text-critical-subtlest-pressed` | color | #be1717 | #fc6d6d | `red.700` | 0 / 0 | ok | État pressé de text.critical.subtlest.default. |
| `--text-critical-subtle-default` | color | #e12121 | #f44040 | `red.600` | 0 / 0 | ok | Texte critique secondaire, aux côtés de text.critical.bold.default. |
| `--text-critical-subtle-hovered` | color | #be1717 | #fc6d6d | `red.700` | 0 / 0 | ok | État survolé de text.critical.subtle.default. |
| `--text-critical-subtle-pressed` | color | #9d1717 | #ffa2a2 | `red.800` | 0 / 0 | ok | État pressé de text.critical.subtle.default. |
| `--text-critical-bold-default` | color | #be1717 | #fc6d6d | `red.700` | 16 / 2 | ok | Texte de statut critique de référence, pour une erreur, un danger ou une action destructrice. Exemples : mess… |
| `--text-critical-bold-hovered` | color | #9d1717 | #ffa2a2 | `red.800` | 0 / 0 | ok | État survolé de text.critical.bold.default. |
| `--text-critical-bold-pressed` | color | #821a1a | #ffc8c8 | `red.900` | 0 / 0 | ok | État pressé de text.critical.bold.default. |
| `--text-critical-boldest-default` | color | #9d1717 | #ffa2a2 | `red.800` | 0 / 0 | ok | Texte critique le plus contrasté, pour un titre ou un texte d’emphase. Exemple : titre d’un encart critical. |
| `--text-critical-boldest-hovered` | color | #821a1a | #ffc8c8 | `red.900` | 0 / 0 | ok | État survolé de text.critical.boldest.default. |
| `--text-critical-boldest-pressed` | color | #2e1717 | #ffe1e1 | `red.950` | 0 / 0 | ok | État pressé de text.critical.boldest.default. |
| `--text-critical-hovered` | color | #9d1717 | #ffa2a2 | `text.critical.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.critical.bold.hovered. |
| `--text-critical-pressed` | color | #821a1a | #ffc8c8 | `text.critical.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.critical.bold.pressed. |
| `--text-information-default` | color | #0060b0 | #26b5ff | `text.information.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.information.bold.default. |
| `--text-information-subtlest-default` | color | #009bfe | #0076d8 | `blue.500` | 0 / 0 | ok | Texte information tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `--text-information-subtlest-hovered` | color | #0076d8 | #009bfe | `blue.600` | 0 / 0 | ok | État survolé de text.information.subtlest.default. |
| `--text-information-subtlest-pressed` | color | #0060b0 | #26b5ff | `blue.700` | 0 / 0 | ok | État pressé de text.information.subtlest.default. |
| `--text-information-subtle-default` | color | #0076d8 | #009bfe | `blue.600` | 0 / 0 | ok | Texte information secondaire, aux côtés de text.information.bold.default. |
| `--text-information-subtle-hovered` | color | #0060b0 | #26b5ff | `blue.700` | 0 / 0 | ok | État survolé de text.information.subtle.default. |
| `--text-information-subtle-pressed` | color | #005391 | #71cdff | `blue.800` | 0 / 0 | ok | État pressé de text.information.subtle.default. |
| `--text-information-bold-default` | color | #0060b0 | #26b5ff | `blue.700` | 13 / 7 | ok | Texte de statut information de référence, pour une information neutre ou une aide. Exemples : texte d’un mess… |
| `--text-information-bold-hovered` | color | #005391 | #71cdff | `blue.800` | 0 / 0 | ok | État survolé de text.information.bold.default. |
| `--text-information-bold-pressed` | color | #034477 | #b4e3ff | `blue.900` | 0 / 0 | ok | État pressé de text.information.bold.default. |
| `--text-information-boldest-default` | color | #005391 | #71cdff | `blue.800` | 0 / 0 | ok | Texte information le plus contrasté, pour un titre ou un texte d’emphase. Exemple : titre d’un encart informa… |
| `--text-information-boldest-hovered` | color | #034477 | #b4e3ff | `blue.900` | 0 / 0 | ok | État survolé de text.information.boldest.default. |
| `--text-information-boldest-pressed` | color | #023059 | #ddf1ff | `blue.950` | 0 / 0 | ok | État pressé de text.information.boldest.default. |
| `--text-information-hovered` | color | #005391 | #71cdff | `text.information.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.information.bold.hovered. |
| `--text-information-pressed` | color | #034477 | #b4e3ff | `text.information.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.information.bold.pressed. |
| `--border-success-subtle` | color | #a4f6ca | #036240 | `green.200` | 0 / 0 | ok | Bordure succès discrète, pour un conteneur teinté. Exemple : encart sur background.success.subtlest.default. … |
| `--border-success-bold` | color | #009b60 | #0abf76 | `green.600` | 2 / 2 | ok | Bordure succès appuyée, pour un contrôle ou un conteneur qui doit ressortir. Exemple : Button outlined succes… |
| `--border-warning-subtle` | color | #ffe8a9 | #9c4f10 | `orange.200` | 0 / 0 | ok | Bordure avertissement discrète, pour un conteneur teinté. Exemple : encart sur background.warning.subtlest.de… |
| `--border-warning-bold` | color | #f68909 | #fca013 | `orange.600` | 2 / 0 | ok | Bordure avertissement appuyée, pour un contrôle ou un conteneur qui doit ressortir. Exemple : Button outlined… |
| `--border-critical-subtle` | color | #ffc8c8 | #9d1717 | `red.200` | 0 / 0 | ok | Bordure critique discrète, pour un conteneur teinté. Exemple : encart sur background.critical.subtlest.defaul… |
| `--border-critical-bold` | color | #e12121 | #f44040 | `red.600` | 4 / 0 | ok | Bordure critique appuyée, pour un contrôle ou un conteneur qui doit ressortir. Exemples : Button outlined cri… |
| `--border-information-subtle` | color | #b4e3ff | #005391 | `blue.200` | 0 / 0 | ok | Bordure information discrète, pour un conteneur teinté. Exemple : encart sur background.information.subtlest.… |
| `--border-information-bold` | color | #0076d8 | #009bfe | `blue.600` | 2 / 1 | ok | Bordure information appuyée, pour un contrôle ou un conteneur qui doit ressortir. Exemple : Button outlined i… |
| `--icon-success` | color | #009b60 | #2fd88e | `green.600` | 1 / 0 | ok | Icône de statut succès, pour une réussite ou un statut validé. Exemples : Banner, SectionMessage, Tag success… |
| `--icon-warning` | color | #9c4f10 | #ffd672 | `orange.800` | 1 / 0 | ok | Icône de statut avertissement, pour un point d’attention non bloquant. Exemples : Banner, SectionMessage, Tag… |
| `--icon-critical` | color | #e12121 | #ffa2a2 | `red.600` | 2 / 0 | ok | Icône de statut critique, pour une erreur, un danger ou une action destructrice. Exemples : Banner, SectionMe… |
| `--icon-information` | color | #0076d8 | #71cdff | `blue.600` | 0 / 0 | ok | Icône de statut information, pour une information neutre ou une aide. Exemples : Banner, SectionMessage, Tag … |

## Lot C — marque : brand, comete, accent, cycle, logo

300 tokens.

| Token | Type | Clair | Sombre | Alias | Usages src / stories | Diagnostic | Description actuelle |
|---|---|---|---|---|---:|---|---|
| `--background-comete-primary-subtlest-default` | color | #dceefd | #224986 | `comete.blue.100` | 6 / 4 | ok | Fond Comète le plus léger, pour marquer discrètement un élément lié à Comète. Exemples : Tag, IconTile et Ava… |
| `--background-comete-primary-subtlest-hovered` | color | #c1e3fc | #2354aa | `comete.blue.200` | 4 / 1 | ok | État survolé de background.comete.primary.subtlest.default. |
| `--background-comete-primary-subtlest-pressed` | color | #97d2f9 | #2467d1 | `comete.blue.300` | 2 / 0 | ok | État pressé de background.comete.primary.subtlest.default. |
| `--background-comete-primary-subtle-default` | color | #c1e3fc | #2354aa | `comete.blue.200` | 0 / 0 | ok | Fond Comète léger, un cran au-dessus de background.comete.primary.subtlest.default. Pour la charte du client,… |
| `--background-comete-primary-subtle-hovered` | color | #97d2f9 | #2467d1 | `comete.blue.300` | 0 / 0 | ok | État survolé de background.comete.primary.subtle.default. |
| `--background-comete-primary-subtle-pressed` | color | #66b8f4 | #2c7ee4 | `comete.blue.400` | 0 / 0 | ok | État pressé de background.comete.primary.subtle.default. |
| `--background-comete-primary-bold-default` | color | #2467d1 | = | `comete.blue.700` | 9 / 5 | ok | Fond plein des actions principales et des repères actifs Comète. Exemples : Button contained comete, action d… |
| `--background-comete-primary-bold-hovered` | color | #2354aa | #2c7ee4 | `comete.blue.800` | 2 / 0 | ok | État survolé de background.comete.primary.bold.default. |
| `--background-comete-primary-bold-pressed` | color | #224986 | #429aef | `comete.blue.900` | 1 / 0 | ok | État pressé de background.comete.primary.bold.default. |
| `--background-comete-primary-boldest-default` | color | #2354aa | #c1e3fc | `comete.blue.800` | 0 / 0 | ok | Fond Comète le plus contrasté, qui suit le thème. Exemple : Card bold comete. Texte en text.inverted.boldest.… |
| `--background-comete-primary-boldest-hovered` | color | #224986 | #dceefd | `comete.blue.900` | 0 / 0 | ok | État survolé de background.comete.primary.boldest.default. |
| `--background-comete-primary-boldest-pressed` | color | #1e3661 | #f0f8fe | `comete.blue.950` | 0 / 0 | ok | État pressé de background.comete.primary.boldest.default. |
| `--background-comete-secondary-subtlest-default` | color | #fffeea | #482300 | `comete.yellow.50` | 0 / 0 | ok | Fond d’accent Comète le plus léger, pour un aplat décoratif discret aux couleurs secondaires de la marque. Dé… |
| `--background-comete-secondary-subtlest-hovered` | color | #fffcc5 | #7c440b | `comete.yellow.100` | 0 / 0 | ok | État survolé de background.comete.secondary.subtlest.default. |
| `--background-comete-secondary-subtlest-pressed` | color | #fffa86 | #975309 | `comete.yellow.200` | 0 / 0 | ok | État pressé de background.comete.secondary.subtlest.default. |
| `--background-comete-secondary-subtle-default` | color | #fffcc5 | #7c440b | `comete.yellow.100` | 0 / 0 | ok | Fond d’accent Comète léger, pour un aplat décoratif un peu plus présent que background.comete.secondary.subtl… |
| `--background-comete-secondary-subtle-hovered` | color | #fffa86 | #975309 | `comete.yellow.200` | 0 / 0 | ok | État survolé de background.comete.secondary.subtle.default. |
| `--background-comete-secondary-subtle-pressed` | color | #fff146 | #bb6c02 | `comete.yellow.300` | 0 / 0 | ok | État pressé de background.comete.secondary.subtle.default. |
| `--background-comete-secondary-bold-default` | color | #f8bf01 | = | `comete.yellow.500` | 0 / 0 | ok | Fond d’accent Comète plein, pour un élément de décoration qui doit ressortir. Exemples : pastille, bandeau d’… |
| `--background-comete-secondary-bold-hovered` | color | #e19800 | #ffe31c | `comete.yellow.600` | 0 / 0 | ok | État survolé de background.comete.secondary.bold.default. |
| `--background-comete-secondary-bold-pressed` | color | #bb6c02 | #fff146 | `comete.yellow.700` | 0 / 0 | ok | État pressé de background.comete.secondary.bold.default. |
| `--background-comete-subtlest-default` | color | #dceefd | #224986 | `background.comete.primary.subtlest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser background.comete.primary.subtlest.default. |
| `--background-comete-subtlest-hovered` | color | #c1e3fc | #2354aa | `background.comete.primary.subtlest.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser background.comete.primary.subtlest.hovered. |
| `--background-comete-subtlest-pressed` | color | #97d2f9 | #2467d1 | `background.comete.primary.subtlest.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser background.comete.primary.subtlest.pressed. |
| `--background-comete-subtle-default` | color | #c1e3fc | #2354aa | `background.comete.primary.subtle.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser background.comete.primary.subtle.default. |
| `--background-comete-subtle-hovered` | color | #97d2f9 | #2467d1 | `background.comete.primary.subtle.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser background.comete.primary.subtle.hovered. |
| `--background-comete-subtle-pressed` | color | #66b8f4 | #2c7ee4 | `background.comete.primary.subtle.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser background.comete.primary.subtle.pressed. |
| `--background-comete-bold-default` | color | #2467d1 | = | `background.comete.primary.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser background.comete.primary.bold.default. |
| `--background-comete-bold-hovered` | color | #2354aa | #2c7ee4 | `background.comete.primary.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser background.comete.primary.bold.hovered. |
| `--background-comete-bold-pressed` | color | #224986 | #429aef | `background.comete.primary.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser background.comete.primary.bold.pressed. |
| `--background-comete-boldest-default` | color | #2354aa | #c1e3fc | `background.comete.primary.boldest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser background.comete.primary.boldest.default. |
| `--background-comete-boldest-hovered` | color | #224986 | #dceefd | `background.comete.primary.boldest.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser background.comete.primary.boldest.hovered. |
| `--background-comete-boldest-pressed` | color | #1e3661 | #f0f8fe | `background.comete.primary.boldest.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser background.comete.primary.boldest.pressed. |
| `--background-brand-subtlest-default` | color | #dceefd | #224986 | `comete.blue.100` | 2 / 3 | ok | Miroir de background.comete.primary.subtlest.default pour la charte du client, surchargé par BrandProvider. E… |
| `--background-brand-subtlest-hovered` | color | #c1e3fc | #2354aa | `comete.blue.200` | 0 / 0 | ok | État survolé de background.brand.subtlest.default. |
| `--background-brand-subtlest-pressed` | color | #97d2f9 | #2467d1 | `comete.blue.300` | 0 / 0 | ok | État pressé de background.brand.subtlest.default. |
| `--background-brand-subtle-default` | color | #c1e3fc | #2354aa | `comete.blue.200` | 0 / 0 | ok | Miroir de background.comete.primary.subtle.default pour la charte du client, surchargé par BrandProvider. |
| `--background-brand-subtle-hovered` | color | #97d2f9 | #2467d1 | `comete.blue.300` | 0 / 0 | ok | État survolé de background.brand.subtle.default. |
| `--background-brand-subtle-pressed` | color | #66b8f4 | #2c7ee4 | `comete.blue.400` | 0 / 0 | ok | État pressé de background.brand.subtle.default. |
| `--background-brand-bold-default` | color | #2467d1 | #2c7ee4 | `comete.blue.700` | 0 / 2 | ok | Miroir de background.comete.primary.bold.default pour la charte du client, surchargé par BrandProvider. Exemp… |
| `--background-brand-bold-hovered` | color | #2354aa | #429aef | `comete.blue.800` | 0 / 0 | ok | État survolé de background.brand.bold.default. |
| `--background-brand-bold-pressed` | color | #224986 | #66b8f4 | `comete.blue.900` | 0 / 0 | ok | État pressé de background.brand.bold.default. |
| `--background-brand-boldest-default` | color | #2354aa | #c1e3fc | `comete.blue.800` | 0 / 0 | ok | Miroir de background.comete.primary.boldest.default pour la charte du client, surchargé par BrandProvider. Ex… |
| `--background-brand-boldest-hovered` | color | #224986 | #dceefd | `comete.blue.900` | 0 / 0 | ok | État survolé de background.brand.boldest.default. |
| `--background-brand-boldest-pressed` | color | #1e3661 | #f0f8fe | `comete.blue.950` | 0 / 0 | ok | État pressé de background.brand.boldest.default. |
| `--background-accent-purple-subtlest-default` | color | #e6e8f9 | #453d72 | `purple.100` | 5 / 0 | ok | Fond de l’accent purple le plus léger, pour marquer une catégorie sans s’imposer, sans sens de statut. Exempl… |
| `--background-accent-purple-subtlest-hovered` | color | #d1d4f4 | #51458e | `purple.200` | 2 / 0 | ok | État survolé de background.accent.purple.subtlest.default. |
| `--background-accent-purple-subtlest-pressed` | color | #b5b8ec | #5e4db2 | `purple.300` | 2 / 0 | ok | État pressé de background.accent.purple.subtlest.default. |
| `--background-accent-purple-subtle-default` | color | #d1d4f4 | #51458e | `purple.200` | 0 / 0 | ok | Fond de l’accent purple léger, un cran au-dessus de background.accent.purple.subtlest.default, pour un marqua… |
| `--background-accent-purple-subtle-hovered` | color | #b5b8ec | #5e4db2 | `purple.300` | 0 / 0 | ok | État survolé de background.accent.purple.subtle.default. |
| `--background-accent-purple-subtle-pressed` | color | #9897e2 | #6e5dc6 | `purple.400` | 0 / 0 | ok | État pressé de background.accent.purple.subtle.default. |
| `--background-accent-purple-bold-default` | color | #6e5dc6 | = | `purple.600` | 5 / 1 | ok | Fond de l’accent purple plein, pour une catégorie qui doit ressortir, sans sens de statut. Exemples : Banner … |
| `--background-accent-purple-bold-hovered` | color | #5e4db2 | #8270db | `purple.700` | 1 / 0 | ok | État survolé de background.accent.purple.bold.default. |
| `--background-accent-purple-bold-pressed` | color | #453d72 | #9897e2 | `purple.900` | 1 / 0 | ok | État pressé de background.accent.purple.bold.default. |
| `--background-accent-purple-boldest-default` | color | #51458e | #d1d4f4 | `purple.800` | 0 / 0 | ok | Fond de l’accent purple le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, … |
| `--background-accent-purple-boldest-hovered` | color | #453d72 | #e6e8f9 | `purple.900` | 0 / 0 | ok | État survolé de background.accent.purple.boldest.default. |
| `--background-accent-purple-boldest-pressed` | color | #292442 | #f3f0ff | `purple.950` | 0 / 0 | ok | État pressé de background.accent.purple.boldest.default. |
| `--background-accent-teal-subtlest-default` | color | #d5f1f8 | #1f435a | `teal.100` | 5 / 0 | ok | Fond de l’accent teal le plus léger, pour marquer une catégorie sans s’imposer, sans sens de statut. Exemples… |
| `--background-accent-teal-subtlest-hovered` | color | #afe3f2 | #215069 | `teal.200` | 2 / 0 | ok | État survolé de background.accent.teal.subtlest.default. |
| `--background-accent-teal-subtlest-pressed` | color | #79cee7 | #1e6080 | `teal.300` | 2 / 0 | ok | État pressé de background.accent.teal.subtlest.default. |
| `--background-accent-teal-subtle-default` | color | #afe3f2 | #215069 | `teal.200` | 0 / 0 | ok | Fond de l’accent teal léger, un cran au-dessus de background.accent.teal.subtlest.default, pour un marquage p… |
| `--background-accent-teal-subtle-hovered` | color | #79cee7 | #1e6080 | `teal.300` | 0 / 0 | ok | État survolé de background.accent.teal.subtle.default. |
| `--background-accent-teal-subtle-pressed` | color | #42b2d7 | #1c759e | `teal.400` | 0 / 0 | ok | État pressé de background.accent.teal.subtle.default. |
| `--background-accent-teal-bold-default` | color | #1c759e | #1f92bb | `teal.600` | 3 / 0 | ok | Fond de l’accent teal plein, pour une catégorie qui doit ressortir, sans sens de statut. Exemples : Badge et … |
| `--background-accent-teal-bold-hovered` | color | #1e6080 | #42b2d7 | `teal.700` | 1 / 0 | ok | État survolé de background.accent.teal.bold.default. |
| `--background-accent-teal-bold-pressed` | color | #215069 | #79cee7 | `teal.800` | 1 / 0 | ok | État pressé de background.accent.teal.bold.default. |
| `--background-accent-teal-boldest-default` | color | #215069 | #afe3f2 | `teal.800` | 0 / 0 | ok | Fond de l’accent teal le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, ba… |
| `--background-accent-teal-boldest-hovered` | color | #1f435a | #d5f1f8 | `teal.900` | 0 / 0 | ok | État survolé de background.accent.teal.boldest.default. |
| `--background-accent-teal-boldest-pressed` | color | #0f2b3d | #eefafd | `teal.950` | 0 / 0 | ok | État pressé de background.accent.teal.boldest.default. |
| `--background-accent-turquoise-subtlest-default` | color | #c0fffc | #045d5d | `turquoise.100` | 5 / 0 | ok | Fond de l’accent turquoise le plus léger, pour marquer une catégorie sans s’imposer, sans sens de statut. Exe… |
| `--background-accent-turquoise-subtlest-hovered` | color | #81fffb | #007271 | `turquoise.200` | 2 / 0 | ok | État survolé de background.accent.turquoise.subtlest.default. |
| `--background-accent-turquoise-subtlest-pressed` | color | #3afff9 | #00918d | `turquoise.300` | 2 / 0 | ok | État pressé de background.accent.turquoise.subtlest.default. |
| `--background-accent-turquoise-subtle-default` | color | #81fffb | #007271 | `turquoise.200` | 0 / 0 | ok | Fond de l’accent turquoise léger, un cran au-dessus de background.accent.turquoise.subtlest.default, pour un … |
| `--background-accent-turquoise-subtle-hovered` | color | #3afff9 | #00918d | `turquoise.300` | 0 / 0 | ok | État survolé de background.accent.turquoise.subtle.default. |
| `--background-accent-turquoise-subtle-pressed` | color | #00ffef | #00b7b1 | `turquoise.400` | 0 / 0 | ok | État pressé de background.accent.turquoise.subtle.default. |
| `--background-accent-turquoise-bold-default` | color | #00b7b1 | = | `turquoise.600` | 3 / 0 | ok | Fond de l’accent turquoise plein, pour une catégorie qui doit ressortir, sans sens de statut. Exemples : Badg… |
| `--background-accent-turquoise-bold-hovered` | color | #00918d | #00e2d5 | `turquoise.700` | 1 / 0 | ok | État survolé de background.accent.turquoise.bold.default. |
| `--background-accent-turquoise-bold-pressed` | color | #007271 | #00ffef | `turquoise.800` | 1 / 0 | ok | État pressé de background.accent.turquoise.bold.default. |
| `--background-accent-turquoise-boldest-default` | color | #007271 | #81fffb | `turquoise.800` | 0 / 0 | ok | Fond de l’accent turquoise le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bol… |
| `--background-accent-turquoise-boldest-hovered` | color | #045d5d | #c0fffc | `turquoise.900` | 0 / 0 | ok | État survolé de background.accent.turquoise.boldest.default. |
| `--background-accent-turquoise-boldest-pressed` | color | #00373a | #edfffd | `turquoise.950` | 0 / 0 | ok | État pressé de background.accent.turquoise.boldest.default. |
| `--background-accent-magenta-subtlest-default` | color | #f9eaf5 | #762550 | `magenta.100` | 5 / 0 | ok | Fond de l’accent magenta le plus léger, pour marquer une catégorie sans s’imposer, sans sens de statut. Exemp… |
| `--background-accent-magenta-subtlest-hovered` | color | #f6d4eb | #8d275d | `magenta.200` | 2 / 0 | ok | État survolé de background.accent.magenta.subtlest.default. |
| `--background-accent-magenta-subtlest-pressed` | color | #efb2da | #aa2c6f | `magenta.300` | 2 / 0 | ok | État pressé de background.accent.magenta.subtlest.default. |
| `--background-accent-magenta-subtle-default` | color | #f6d4eb | #8d275d | `magenta.200` | 0 / 0 | ok | Fond de l’accent magenta léger, un cran au-dessus de background.accent.magenta.subtlest.default, pour un marq… |
| `--background-accent-magenta-subtle-hovered` | color | #efb2da | #aa2c6f | `magenta.300` | 0 / 0 | ok | État survolé de background.accent.magenta.subtle.default. |
| `--background-accent-magenta-subtle-pressed` | color | #e581c1 | #c63c8a | `magenta.400` | 0 / 0 | ok | État pressé de background.accent.magenta.subtle.default. |
| `--background-accent-magenta-bold-default` | color | #c63c8a | = | `magenta.600` | 3 / 0 | ok | Fond de l’accent magenta plein, pour une catégorie qui doit ressortir, sans sens de statut. Exemples : Badge … |
| `--background-accent-magenta-bold-hovered` | color | #aa2c6f | #da62ac | `magenta.700` | 1 / 0 | ok | État survolé de background.accent.magenta.bold.default. |
| `--background-accent-magenta-bold-pressed` | color | #8d275d | #e581c1 | `magenta.800` | 1 / 0 | ok | État pressé de background.accent.magenta.bold.default. |
| `--background-accent-magenta-boldest-default` | color | #8d275d | #f6d4eb | `magenta.800` | 0 / 0 | ok | Fond de l’accent magenta le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold,… |
| `--background-accent-magenta-boldest-hovered` | color | #762550 | #f9eaf5 | `magenta.900` | 0 / 0 | ok | État survolé de background.accent.magenta.boldest.default. |
| `--background-accent-magenta-boldest-pressed` | color | #47102d | #fcf3f9 | `magenta.950` | 0 / 0 | ok | État pressé de background.accent.magenta.boldest.default. |
| `--background-accent-blue-grey-subtlest-default` | color | #eaedf4 | #2c374b | `blue-grey.100` | 5 / 0 | ok | Fond de l’accent blue-grey le plus léger, pour marquer une catégorie sans s’imposer, sans sens de statut. Exe… |
| `--background-accent-blue-grey-subtlest-hovered` | color | #d1d9e6 | #32415a | `blue-grey.200` | 2 / 0 | ok | État survolé de background.accent.blue-grey.subtlest.default. |
| `--background-accent-blue-grey-subtlest-pressed` | color | #a8b9d1 | #384b6c | `blue-grey.300` | 2 / 0 | ok | État pressé de background.accent.blue-grey.subtlest.default. |
| `--background-accent-blue-grey-subtle-default` | color | #d1d9e6 | #32415a | `blue-grey.200` | 0 / 0 | ok | Fond de l’accent blue-grey léger, un cran au-dessus de background.accent.blue-grey.subtlest.default, pour un … |
| `--background-accent-blue-grey-subtle-hovered` | color | #a8b9d1 | #384b6c | `blue-grey.300` | 0 / 0 | ok | État survolé de background.accent.blue-grey.subtle.default. |
| `--background-accent-blue-grey-subtle-pressed` | color | #7993b7 | #455d84 | `blue-grey.400` | 0 / 0 | ok | État pressé de background.accent.blue-grey.subtle.default. |
| `--background-accent-blue-grey-bold-default` | color | #455d84 | = | `blue-grey.600` | 3 / 0 | ok | Fond de l’accent blue-grey plein, pour une catégorie qui doit ressortir, sans sens de statut. Exemples : Badg… |
| `--background-accent-blue-grey-bold-hovered` | color | #384b6c | #58759f | `blue-grey.700` | 1 / 0 | ok | État survolé de background.accent.blue-grey.bold.default. |
| `--background-accent-blue-grey-bold-pressed` | color | #32415a | #7993b7 | `blue-grey.800` | 1 / 0 | ok | État pressé de background.accent.blue-grey.bold.default. |
| `--background-accent-blue-grey-boldest-default` | color | #32415a | #d1d9e6 | `blue-grey.800` | 0 / 0 | ok | Fond de l’accent blue-grey le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bol… |
| `--background-accent-blue-grey-boldest-hovered` | color | #2c374b | #eaedf4 | `blue-grey.900` | 0 / 0 | ok | État survolé de background.accent.blue-grey.boldest.default. |
| `--background-accent-blue-grey-boldest-pressed` | color | #1e2533 | #f5f7fa | `blue-grey.950` | 0 / 0 | ok | État pressé de background.accent.blue-grey.boldest.default. |
| `--background-cycle-night-subtle-default` | color | #eff8ff | #023059 | `blue.50` | 0 / 0 | ok | Fond léger d’une vacation de nuit dans un planning. Exemples : cellule et légende de vacation de nuit. Texte … |
| `--background-cycle-night-subtle-hovered` | color | #ddf1ff | #034477 | `blue.100` | 0 / 0 | ok | État survolé de background.cycle.night.subtle.default. |
| `--background-cycle-night-subtle-pressed` | color | #b4e3ff | #005391 | `blue.200` | 0 / 0 | ok | État pressé de background.cycle.night.subtle.default. |
| `--background-cycle-night-bold-default` | color | #0060b0 | #26b5ff | `blue.700` | 0 / 0 | ok | Fond plein d’une vacation de nuit, pour un repère qui doit ressortir du planning. Exemple : pastille de vacat… |
| `--background-cycle-night-bold-hovered` | color | #005391 | #71cdff | `blue.800` | 0 / 0 | ok | État survolé de background.cycle.night.bold.default. |
| `--background-cycle-night-bold-pressed` | color | #034477 | #b4e3ff | `blue.900` | 0 / 0 | ok | État pressé de background.cycle.night.bold.default. |
| `--background-cycle-day-subtle-default` | color | #fffbed | #7e4210 | `orange.50` | 0 / 0 | ok | Fond léger d’une vacation de jour dans un planning. Exemples : cellule et légende de vacation de jour. Texte … |
| `--background-cycle-day-subtle-hovered` | color | #fff6d4 | #9c4f10 | `orange.100` | 0 / 0 | ok | État survolé de background.cycle.day.subtle.default. |
| `--background-cycle-day-subtle-pressed` | color | #ffe8a9 | #c56509 | `orange.200` | 0 / 0 | ok | État pressé de background.cycle.day.subtle.default. |
| `--background-cycle-day-bold-default` | color | #feb939 | = | `orange.400` | 0 / 0 | ok | Fond plein d’une vacation de jour, pour un repère qui doit ressortir du planning. Exemple : pastille de vacat… |
| `--background-cycle-day-bold-hovered` | color | #fca013 | #ffd672 | `orange.500` | 0 / 0 | ok | État survolé de background.cycle.day.bold.default. |
| `--background-cycle-day-bold-pressed` | color | #f68909 | #ffe8a9 | `orange.600` | 0 / 0 | ok | État pressé de background.cycle.day.bold.default. |
| `--surface-comete` | color | #1e3661 | = | `comete.blue.950` | 0 / 3 | ok | Surface de marque Comète, identique dans les deux thèmes. Exemples : en-tête, barre, bandeau. Sans état. Text… |
| `--text-comete-primary-subtlest-default` | color | #429aef | #2c7ee4 | `comete.blue.500` | 0 / 0 | ok | Texte Comète tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `--text-comete-primary-subtlest-hovered` | color | #2c7ee4 | #429aef | `comete.blue.600` | 0 / 0 | ok | État survolé de text.comete.primary.subtlest.default. |
| `--text-comete-primary-subtlest-pressed` | color | #2467d1 | #66b8f4 | `comete.blue.700` | 0 / 0 | ok | État pressé de text.comete.primary.subtlest.default. |
| `--text-comete-primary-subtle-default` | color | #2c7ee4 | #429aef | `comete.blue.600` | 0 / 0 | ok | Texte Comète secondaire, aux côtés de text.comete.primary.bold.default. |
| `--text-comete-primary-subtle-hovered` | color | #2467d1 | #66b8f4 | `comete.blue.700` | 0 / 0 | ok | État survolé de text.comete.primary.subtle.default. |
| `--text-comete-primary-subtle-pressed` | color | #2354aa | #97d2f9 | `comete.blue.800` | 0 / 0 | ok | État pressé de text.comete.primary.subtle.default. |
| `--text-comete-primary-bold-default` | color | #2467d1 | #66b8f4 | `comete.blue.700` | 3 / 0 | ok | Texte interactif Comète : lien, action textuelle. Exemple : Button link comete. Pour la charte du client, uti… |
| `--text-comete-primary-bold-hovered` | color | #2354aa | #97d2f9 | `comete.blue.800` | 0 / 0 | ok | État survolé de text.comete.primary.bold.default. |
| `--text-comete-primary-bold-pressed` | color | #224986 | #c1e3fc | `comete.blue.900` | 0 / 0 | ok | État pressé de text.comete.primary.bold.default. |
| `--text-comete-primary-boldest-default` | color | #2354aa | #97d2f9 | `comete.blue.800` | 0 / 0 | ok | Texte Comète le plus contrasté, pour un titre ou un repère d’identité. Pas pour un lien ni un contrôle (utili… |
| `--text-comete-primary-boldest-hovered` | color | #224986 | #c1e3fc | `comete.blue.900` | 0 / 0 | ok | État survolé de text.comete.primary.boldest.default. |
| `--text-comete-primary-boldest-pressed` | color | #1e3661 | #dceefd | `comete.blue.950` | 0 / 0 | ok | État pressé de text.comete.primary.boldest.default. |
| `--text-comete-secondary-bold-default` | color | #975309 | #fff146 | `comete.yellow.800` | 0 / 0 | ok | Texte d’accent Comète aux couleurs secondaires de la marque, pour un mot mis en avant sur la surface du thème… |
| `--text-comete-secondary-bold-hovered` | color | #7c440b | #fffa86 | `comete.yellow.900` | 0 / 0 | ok | État survolé de text.comete.secondary.bold.default. |
| `--text-comete-secondary-bold-pressed` | color | #482300 | #fffcc5 | `comete.yellow.950` | 0 / 0 | ok | État pressé de text.comete.secondary.bold.default. |
| `--text-comete-default` | color | #2467d1 | #66b8f4 | `text.comete.primary.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.bold.default. |
| `--text-comete-subtlest-default` | color | #429aef | #2c7ee4 | `text.comete.primary.subtlest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.subtlest.default. |
| `--text-comete-subtlest-hovered` | color | #2c7ee4 | #429aef | `text.comete.primary.subtlest.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.subtlest.hovered. |
| `--text-comete-subtlest-pressed` | color | #2467d1 | #66b8f4 | `text.comete.primary.subtlest.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.subtlest.pressed. |
| `--text-comete-subtle-default` | color | #2c7ee4 | #429aef | `text.comete.primary.subtle.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.subtle.default. |
| `--text-comete-subtle-hovered` | color | #2467d1 | #66b8f4 | `text.comete.primary.subtle.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.subtle.hovered. |
| `--text-comete-subtle-pressed` | color | #2354aa | #97d2f9 | `text.comete.primary.subtle.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.subtle.pressed. |
| `--text-comete-bold-default` | color | #2467d1 | #66b8f4 | `text.comete.primary.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.bold.default. |
| `--text-comete-bold-hovered` | color | #2354aa | #97d2f9 | `text.comete.primary.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.bold.hovered. |
| `--text-comete-bold-pressed` | color | #224986 | #c1e3fc | `text.comete.primary.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.bold.pressed. |
| `--text-comete-boldest` | color | #2354aa | #97d2f9 | `text.comete.primary.boldest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.boldest.default. |
| `--text-comete-boldest-default` | color | #2354aa | #97d2f9 | `text.comete.primary.boldest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.boldest.default. |
| `--text-comete-boldest-hovered` | color | #224986 | #c1e3fc | `text.comete.primary.boldest.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.boldest.hovered. |
| `--text-comete-boldest-pressed` | color | #1e3661 | #dceefd | `text.comete.primary.boldest.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.boldest.pressed. |
| `--text-comete-hovered` | color | #2354aa | #97d2f9 | `text.comete.primary.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.bold.hovered. |
| `--text-comete-pressed` | color | #224986 | #c1e3fc | `text.comete.primary.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.comete.primary.bold.pressed. |
| `--text-brand-default` | color | #2467d1 | #66b8f4 | `text.brand.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.brand.bold.default. |
| `--text-brand-subtlest-default` | color | #429aef | #2c7ee4 | `comete.blue.500` | 0 / 0 | ok | Miroir de text.comete.primary.subtlest.default pour la charte du client, surchargé par BrandProvider. |
| `--text-brand-subtlest-hovered` | color | #2c7ee4 | #429aef | `comete.blue.600` | 0 / 0 | ok | État survolé de text.brand.subtlest.default. |
| `--text-brand-subtlest-pressed` | color | #2467d1 | #66b8f4 | `comete.blue.700` | 0 / 0 | ok | État pressé de text.brand.subtlest.default. |
| `--text-brand-subtle-default` | color | #2c7ee4 | #429aef | `comete.blue.600` | 0 / 0 | ok | Miroir de text.comete.primary.subtle.default pour la charte du client, surchargé par BrandProvider. |
| `--text-brand-subtle-hovered` | color | #2467d1 | #66b8f4 | `comete.blue.700` | 0 / 0 | ok | État survolé de text.brand.subtle.default. |
| `--text-brand-subtle-pressed` | color | #2354aa | #97d2f9 | `comete.blue.800` | 0 / 0 | ok | État pressé de text.brand.subtle.default. |
| `--text-brand-bold-default` | color | #2467d1 | #66b8f4 | `comete.blue.700` | 1 / 5 | ok | Miroir de text.comete.primary.bold.default pour la charte du client, surchargé par BrandProvider. |
| `--text-brand-bold-hovered` | color | #2354aa | #97d2f9 | `comete.blue.800` | 0 / 0 | ok | État survolé de text.brand.bold.default. |
| `--text-brand-bold-pressed` | color | #224986 | #c1e3fc | `comete.blue.900` | 0 / 0 | ok | État pressé de text.brand.bold.default. |
| `--text-brand-boldest` | color | #2354aa | #97d2f9 | `text.brand.boldest.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.brand.boldest.default. |
| `--text-brand-boldest-default` | color | #2354aa | #97d2f9 | `comete.blue.800` | 0 / 0 | ok | Miroir de text.comete.primary.boldest.default pour la charte du client, surchargé par BrandProvider. |
| `--text-brand-boldest-hovered` | color | #224986 | #c1e3fc | `comete.blue.900` | 0 / 0 | ok | État survolé de text.brand.boldest.default. |
| `--text-brand-boldest-pressed` | color | #1e3661 | #dceefd | `comete.blue.950` | 0 / 0 | ok | État pressé de text.brand.boldest.default. |
| `--text-brand-hovered` | color | #2354aa | #97d2f9 | `text.brand.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.brand.bold.hovered. |
| `--text-brand-pressed` | color | #224986 | #c1e3fc | `text.brand.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.brand.bold.pressed. |
| `--text-accent-purple-default` | color | #5e4db2 | #9897e2 | `text.accent.purple.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.purple.bold.default. |
| `--text-accent-purple-subtlest-default` | color | #8270db | #6e5dc6 | `purple.500` | 0 / 0 | ok | Texte de l’accent purple tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `--text-accent-purple-subtlest-hovered` | color | #6e5dc6 | #8270db | `purple.600` | 0 / 0 | ok | État survolé de text.accent.purple.subtlest.default. |
| `--text-accent-purple-subtlest-pressed` | color | #5e4db2 | #9897e2 | `purple.700` | 0 / 0 | ok | État pressé de text.accent.purple.subtlest.default. |
| `--text-accent-purple-subtle-default` | color | #6e5dc6 | #8270db | `purple.600` | 0 / 0 | ok | Texte de l’accent purple secondaire, aux côtés de text.accent.purple.bold.default. |
| `--text-accent-purple-subtle-hovered` | color | #5e4db2 | #9897e2 | `purple.700` | 0 / 0 | ok | État survolé de text.accent.purple.subtle.default. |
| `--text-accent-purple-subtle-pressed` | color | #51458e | #b5b8ec | `purple.800` | 0 / 0 | ok | État pressé de text.accent.purple.subtle.default. |
| `--text-accent-purple-bold-default` | color | #5e4db2 | #9897e2 | `purple.700` | 4 / 0 | ok | Texte de l’accent purple, catégoriel, sans sens de statut. Exemples : Tag purple, libellé d’une catégorie. |
| `--text-accent-purple-bold-hovered` | color | #51458e | #b5b8ec | `purple.800` | 0 / 0 | ok | État survolé de text.accent.purple.bold.default. |
| `--text-accent-purple-bold-pressed` | color | #453d72 | #d1d4f4 | `purple.900` | 0 / 0 | ok | État pressé de text.accent.purple.bold.default. |
| `--text-accent-purple-boldest-default` | color | #51458e | #b5b8ec | `purple.800` | 0 / 0 | ok | Texte de l’accent purple le plus contrasté. Exemples : initiales de l’Avatar purple, titre d’un encart purple. |
| `--text-accent-purple-boldest-hovered` | color | #453d72 | #d1d4f4 | `purple.900` | 0 / 0 | ok | État survolé de text.accent.purple.boldest.default. |
| `--text-accent-purple-boldest-pressed` | color | #292442 | #e6e8f9 | `purple.950` | 0 / 0 | ok | État pressé de text.accent.purple.boldest.default. |
| `--text-accent-purple-hovered` | color | #51458e | #b5b8ec | `text.accent.purple.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.purple.bold.hovered. |
| `--text-accent-purple-pressed` | color | #453d72 | #d1d4f4 | `text.accent.purple.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.purple.bold.pressed. |
| `--text-accent-teal-default` | color | #1e6080 | #42b2d7 | `text.accent.teal.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.teal.bold.default. |
| `--text-accent-teal-subtlest-default` | color | #1f92bb | #1c759e | `teal.500` | 0 / 0 | ok | Texte de l’accent teal tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `--text-accent-teal-subtlest-hovered` | color | #1c759e | #1f92bb | `teal.600` | 0 / 0 | ok | État survolé de text.accent.teal.subtlest.default. |
| `--text-accent-teal-subtlest-pressed` | color | #1e6080 | #42b2d7 | `teal.700` | 0 / 0 | ok | État pressé de text.accent.teal.subtlest.default. |
| `--text-accent-teal-subtle-default` | color | #1c759e | #1f92bb | `teal.600` | 0 / 0 | ok | Texte de l’accent teal secondaire, aux côtés de text.accent.teal.bold.default. |
| `--text-accent-teal-subtle-hovered` | color | #1e6080 | #42b2d7 | `teal.700` | 0 / 0 | ok | État survolé de text.accent.teal.subtle.default. |
| `--text-accent-teal-subtle-pressed` | color | #215069 | #79cee7 | `teal.800` | 0 / 0 | ok | État pressé de text.accent.teal.subtle.default. |
| `--text-accent-teal-bold-default` | color | #1e6080 | #42b2d7 | `teal.700` | 4 / 0 | ok | Texte de l’accent teal, catégoriel, sans sens de statut. Exemples : Tag teal, libellé d’une catégorie. |
| `--text-accent-teal-bold-hovered` | color | #215069 | #79cee7 | `teal.800` | 0 / 0 | ok | État survolé de text.accent.teal.bold.default. |
| `--text-accent-teal-bold-pressed` | color | #1f435a | #afe3f2 | `teal.900` | 0 / 0 | ok | État pressé de text.accent.teal.bold.default. |
| `--text-accent-teal-boldest-default` | color | #215069 | #79cee7 | `teal.800` | 0 / 0 | ok | Texte de l’accent teal le plus contrasté. Exemples : initiales de l’Avatar teal, titre d’un encart teal. |
| `--text-accent-teal-boldest-hovered` | color | #1f435a | #afe3f2 | `teal.900` | 0 / 0 | ok | État survolé de text.accent.teal.boldest.default. |
| `--text-accent-teal-boldest-pressed` | color | #0f2b3d | #d5f1f8 | `teal.950` | 0 / 0 | ok | État pressé de text.accent.teal.boldest.default. |
| `--text-accent-teal-hovered` | color | #215069 | #79cee7 | `text.accent.teal.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.teal.bold.hovered. |
| `--text-accent-teal-pressed` | color | #1f435a | #afe3f2 | `text.accent.teal.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.teal.bold.pressed. |
| `--text-accent-turquoise-default` | color | #00918d | #00ffef | `text.accent.turquoise.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.turquoise.bold.default. |
| `--text-accent-turquoise-subtlest-default` | color | #00e2d5 | #00b7b1 | `turquoise.500` | 0 / 0 | ok | Texte de l’accent turquoise tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `--text-accent-turquoise-subtlest-hovered` | color | #00b7b1 | #00e2d5 | `turquoise.600` | 0 / 0 | ok | État survolé de text.accent.turquoise.subtlest.default. |
| `--text-accent-turquoise-subtlest-pressed` | color | #00918d | #00ffef | `turquoise.700` | 0 / 0 | ok | État pressé de text.accent.turquoise.subtlest.default. |
| `--text-accent-turquoise-subtle-default` | color | #00b7b1 | #00e2d5 | `turquoise.600` | 0 / 0 | ok | Texte de l’accent turquoise secondaire, aux côtés de text.accent.turquoise.bold.default. |
| `--text-accent-turquoise-subtle-hovered` | color | #00918d | #00ffef | `turquoise.700` | 0 / 0 | ok | État survolé de text.accent.turquoise.subtle.default. |
| `--text-accent-turquoise-subtle-pressed` | color | #007271 | #3afff9 | `turquoise.800` | 0 / 0 | ok | État pressé de text.accent.turquoise.subtle.default. |
| `--text-accent-turquoise-bold-default` | color | #00918d | #00ffef | `turquoise.700` | 4 / 0 | ok | Texte de l’accent turquoise, catégoriel, sans sens de statut. Exemples : Tag turquoise, libellé d’une catégor… |
| `--text-accent-turquoise-bold-hovered` | color | #007271 | #3afff9 | `turquoise.800` | 0 / 0 | ok | État survolé de text.accent.turquoise.bold.default. |
| `--text-accent-turquoise-bold-pressed` | color | #045d5d | #81fffb | `turquoise.900` | 0 / 0 | ok | État pressé de text.accent.turquoise.bold.default. |
| `--text-accent-turquoise-boldest-default` | color | #007271 | #3afff9 | `turquoise.800` | 0 / 0 | ok | Texte de l’accent turquoise le plus contrasté. Exemples : initiales de l’Avatar turquoise, titre d’un encart … |
| `--text-accent-turquoise-boldest-hovered` | color | #045d5d | #81fffb | `turquoise.900` | 0 / 0 | ok | État survolé de text.accent.turquoise.boldest.default. |
| `--text-accent-turquoise-boldest-pressed` | color | #00373a | #c0fffc | `turquoise.950` | 0 / 0 | ok | État pressé de text.accent.turquoise.boldest.default. |
| `--text-accent-turquoise-hovered` | color | #007271 | #3afff9 | `text.accent.turquoise.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.turquoise.bold.hovered. |
| `--text-accent-turquoise-pressed` | color | #045d5d | #81fffb | `text.accent.turquoise.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.turquoise.bold.pressed. |
| `--text-accent-magenta-default` | color | #aa2c6f | #e581c1 | `text.accent.magenta.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.magenta.bold.default. |
| `--text-accent-magenta-subtlest-default` | color | #da62ac | #c63c8a | `magenta.500` | 0 / 0 | ok | Texte de l’accent magenta tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `--text-accent-magenta-subtlest-hovered` | color | #c63c8a | #da62ac | `magenta.600` | 0 / 0 | ok | État survolé de text.accent.magenta.subtlest.default. |
| `--text-accent-magenta-subtlest-pressed` | color | #aa2c6f | #e581c1 | `magenta.700` | 0 / 0 | ok | État pressé de text.accent.magenta.subtlest.default. |
| `--text-accent-magenta-subtle-default` | color | #c63c8a | #da62ac | `magenta.600` | 0 / 0 | ok | Texte de l’accent magenta secondaire, aux côtés de text.accent.magenta.bold.default. |
| `--text-accent-magenta-subtle-hovered` | color | #aa2c6f | #e581c1 | `magenta.700` | 0 / 0 | ok | État survolé de text.accent.magenta.subtle.default. |
| `--text-accent-magenta-subtle-pressed` | color | #8d275d | #efb2da | `magenta.800` | 0 / 0 | ok | État pressé de text.accent.magenta.subtle.default. |
| `--text-accent-magenta-bold-default` | color | #aa2c6f | #e581c1 | `magenta.700` | 4 / 0 | ok | Texte de l’accent magenta, catégoriel, sans sens de statut. Exemples : Tag magenta, libellé d’une catégorie. |
| `--text-accent-magenta-bold-hovered` | color | #8d275d | #efb2da | `magenta.800` | 0 / 0 | ok | État survolé de text.accent.magenta.bold.default. |
| `--text-accent-magenta-bold-pressed` | color | #762550 | #f6d4eb | `magenta.900` | 0 / 0 | ok | État pressé de text.accent.magenta.bold.default. |
| `--text-accent-magenta-boldest-default` | color | #8d275d | #efb2da | `magenta.800` | 0 / 0 | ok | Texte de l’accent magenta le plus contrasté. Exemples : initiales de l’Avatar magenta, titre d’un encart mage… |
| `--text-accent-magenta-boldest-hovered` | color | #762550 | #f6d4eb | `magenta.900` | 0 / 0 | ok | État survolé de text.accent.magenta.boldest.default. |
| `--text-accent-magenta-boldest-pressed` | color | #47102d | #f9eaf5 | `magenta.950` | 0 / 0 | ok | État pressé de text.accent.magenta.boldest.default. |
| `--text-accent-magenta-hovered` | color | #8d275d | #efb2da | `text.accent.magenta.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.magenta.bold.hovered. |
| `--text-accent-magenta-pressed` | color | #762550 | #f6d4eb | `text.accent.magenta.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.magenta.bold.pressed. |
| `--text-accent-blue-grey-default` | color | #384b6c | #7993b7 | `text.accent.blue-grey.bold.default` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.blue-grey.bold.default. |
| `--text-accent-blue-grey-subtlest-default` | color | #58759f | #455d84 | `blue-grey.500` | 0 / 0 | ok | Texte de l’accent blue-grey tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `--text-accent-blue-grey-subtlest-hovered` | color | #455d84 | #58759f | `blue-grey.600` | 0 / 0 | ok | État survolé de text.accent.blue-grey.subtlest.default. |
| `--text-accent-blue-grey-subtlest-pressed` | color | #384b6c | #7993b7 | `blue-grey.700` | 0 / 0 | ok | État pressé de text.accent.blue-grey.subtlest.default. |
| `--text-accent-blue-grey-subtle-default` | color | #455d84 | #58759f | `blue-grey.600` | 0 / 0 | ok | Texte de l’accent blue-grey secondaire, aux côtés de text.accent.blue-grey.bold.default. |
| `--text-accent-blue-grey-subtle-hovered` | color | #384b6c | #7993b7 | `blue-grey.700` | 0 / 0 | ok | État survolé de text.accent.blue-grey.subtle.default. |
| `--text-accent-blue-grey-subtle-pressed` | color | #32415a | #a8b9d1 | `blue-grey.800` | 0 / 0 | ok | État pressé de text.accent.blue-grey.subtle.default. |
| `--text-accent-blue-grey-bold-default` | color | #384b6c | #7993b7 | `blue-grey.700` | 4 / 0 | ok | Texte de l’accent blue-grey, catégoriel, sans sens de statut. Exemples : Tag blue-grey, libellé d’une catégor… |
| `--text-accent-blue-grey-bold-hovered` | color | #32415a | #a8b9d1 | `blue-grey.800` | 0 / 0 | ok | État survolé de text.accent.blue-grey.bold.default. |
| `--text-accent-blue-grey-bold-pressed` | color | #2c374b | #d1d9e6 | `blue-grey.900` | 0 / 0 | ok | État pressé de text.accent.blue-grey.bold.default. |
| `--text-accent-blue-grey-boldest-default` | color | #32415a | #a8b9d1 | `blue-grey.800` | 0 / 0 | ok | Texte de l’accent blue-grey le plus contrasté. Exemples : initiales de l’Avatar blue-grey, titre d’un encart … |
| `--text-accent-blue-grey-boldest-hovered` | color | #2c374b | #d1d9e6 | `blue-grey.900` | 0 / 0 | ok | État survolé de text.accent.blue-grey.boldest.default. |
| `--text-accent-blue-grey-boldest-pressed` | color | #1e2533 | #eaedf4 | `blue-grey.950` | 0 / 0 | ok | État pressé de text.accent.blue-grey.boldest.default. |
| `--text-accent-blue-grey-hovered` | color | #32415a | #a8b9d1 | `text.accent.blue-grey.bold.hovered` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.blue-grey.bold.hovered. |
| `--text-accent-blue-grey-pressed` | color | #2c374b | #d1d9e6 | `text.accent.blue-grey.bold.pressed` | 0 / 0 | dépréciée | DEPRECATED : utiliser text.accent.blue-grey.bold.pressed. |
| `--text-cycle-day-bold-default` | color | #c56509 | #feb939 | `orange.700` | 0 / 0 | ok | Texte d’une vacation de jour dans un planning, sur la surface du thème ou sur background.cycle.day.subtle.def… |
| `--text-cycle-day-bold-hovered` | color | #9c4f10 | #ffd672 | `orange.800` | 0 / 0 | ok | État survolé de text.cycle.day.bold.default. |
| `--text-cycle-day-bold-pressed` | color | #7e4210 | #ffe8a9 | `orange.900` | 0 / 0 | ok | État pressé de text.cycle.day.bold.default. |
| `--text-cycle-night-bold-default` | color | #0060b0 | #26b5ff | `blue.700` | 0 / 0 | ok | Texte d’une vacation de nuit dans un planning, sur la surface du thème ou sur background.cycle.night.subtle.d… |
| `--text-cycle-night-bold-hovered` | color | #005391 | #71cdff | `blue.800` | 0 / 0 | ok | État survolé de text.cycle.night.bold.default. |
| `--text-cycle-night-bold-pressed` | color | #034477 | #b4e3ff | `blue.900` | 0 / 0 | ok | État pressé de text.cycle.night.bold.default. |
| `--border-comete-primary-subtle` | color | #c1e3fc | #2354aa | `comete.blue.200` | 0 / 0 | ok | Bordure Comète discrète, pour un conteneur teinté. Exemple : encart sur background.comete.primary.subtlest.de… |
| `--border-comete-primary-bold` | color | #224986 | #dceefd | `comete.blue.900` | 7 / 7 | ok | Bordure Comète appuyée, pour un contrôle ou un conteneur qui doit ressortir. Exemple : Button outlined comete… |
| `--border-comete-primary-boldest` | color | #1e3661 | #f0f8fe | `comete.blue.950` | 0 / 0 | ok | Bordure Comète la plus appuyée, pour un accent d’identité. Pas pour un contrôle (utiliser border.comete.prima… |
| `--border-comete-secondary-subtle` | color | #fffa86 | #975309 | `comete.yellow.200` | 0 / 0 | ok | Filet d’accent Comète discret, pour un élément de décoration. Exemple : encart sur background.comete.secondar… |
| `--border-comete-secondary-bold` | color | #f8bf01 | = | `comete.yellow.500` | 0 / 0 | ok | Filet d’accent Comète appuyé, pour un élément de décoration qui doit ressortir. Exemple : soulignement d’iden… |
| `--border-comete-subtle` | color | #c1e3fc | #2354aa | `border.comete.primary.subtle` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.comete.primary.subtle. |
| `--border-comete-bold` | color | #224986 | #dceefd | `border.comete.primary.bold` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.comete.primary.bold. |
| `--border-comete-boldest` | color | #1e3661 | #f0f8fe | `border.comete.primary.boldest` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.comete.primary.boldest. |
| `--border-brand-subtle` | color | #c1e3fc | #2354aa | `comete.blue.200` | 0 / 0 | ok | Miroir de border.comete.primary.subtle pour la charte du client, surchargé par BrandProvider. |
| `--border-brand-bold` | color | #224986 | #dceefd | `comete.blue.900` | 1 / 0 | ok | Miroir de border.comete.primary.bold pour la charte du client, surchargé par BrandProvider. |
| `--border-brand-boldest` | color | #1e3661 | #f0f8fe | `comete.blue.950` | 0 / 0 | ok | Miroir de border.comete.primary.boldest pour la charte du client (BrandProvider). |
| `--border-accent-purple-subtle` | color | #d1d4f4 | #51458e | `purple.200` | 0 / 0 | ok | Bordure de l’accent purple discrète, pour un conteneur teinté. Exemple : encart sur background.accent.purple.… |
| `--border-accent-purple-bold` | color | #8270db | = | `purple.500` | 2 / 0 | ok | Bordure de l’accent purple appuyée, pour un contrôle ou un conteneur qui doit ressortir. Pas pour l’anneau de… |
| `--border-accent-teal-subtle` | color | #afe3f2 | #215069 | `teal.200` | 0 / 0 | ok | Bordure de l’accent teal discrète, pour un conteneur teinté. Exemple : encart sur background.accent.teal.subt… |
| `--border-accent-teal-bold` | color | #1f92bb | = | `teal.500` | 2 / 0 | ok | Bordure de l’accent teal appuyée, pour un contrôle ou un conteneur qui doit ressortir. Pas pour l’anneau de f… |
| `--border-accent-turquoise-subtle` | color | #81fffb | #007271 | `turquoise.200` | 0 / 0 | ok | Bordure de l’accent turquoise discrète, pour un conteneur teinté. Exemple : encart sur background.accent.turq… |
| `--border-accent-turquoise-bold` | color | #00e2d5 | = | `turquoise.500` | 2 / 0 | ok | Bordure de l’accent turquoise appuyée, pour un contrôle ou un conteneur qui doit ressortir. Pas pour l’anneau… |
| `--border-accent-magenta-subtle` | color | #f6d4eb | #8d275d | `magenta.200` | 0 / 0 | ok | Bordure de l’accent magenta discrète, pour un conteneur teinté. Exemple : encart sur background.accent.magent… |
| `--border-accent-magenta-bold` | color | #da62ac | = | `magenta.500` | 2 / 0 | ok | Bordure de l’accent magenta appuyée, pour un contrôle ou un conteneur qui doit ressortir. Pas pour l’anneau d… |
| `--border-accent-blue-grey-subtle` | color | #d1d9e6 | #32415a | `blue-grey.200` | 0 / 0 | ok | Bordure de l’accent blue-grey discrète, pour un conteneur teinté. Exemple : encart sur background.accent.blue… |
| `--border-accent-blue-grey-bold` | color | #58759f | = | `blue-grey.500` | 2 / 0 | ok | Bordure de l’accent blue-grey appuyée, pour un contrôle ou un conteneur qui doit ressortir. Pas pour l’anneau… |
| `--border-night-subtle` | color | #71cdff | #0060b0 | `border.cycle.night.subtle` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.cycle.night.subtle. |
| `--border-night-bold` | color | #0076d8 | #009bfe | `border.cycle.night.bold` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.cycle.night.bold. |
| `--border-day-subtle` | color | #fff6d4 | #7e4210 | `border.cycle.day.subtle` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.cycle.day.subtle. |
| `--border-day-bold` | color | #f68909 | #fca013 | `border.cycle.day.bold` | 0 / 0 | dépréciée | DEPRECATED : utiliser border.cycle.day.bold. |
| `--border-cycle-day-subtle` | color | #fff6d4 | #7e4210 | `orange.100` | 0 / 0 | ok | Bordure discrète d’une vacation de jour dans un planning. Exemple : cellule sur background.cycle.day.subtle.d… |
| `--border-cycle-day-bold` | color | #f68909 | #fca013 | `orange.600` | 0 / 0 | ok | Bordure appuyée d’une vacation de jour, pour une cellule ou un repère qui doit ressortir du planning. |
| `--border-cycle-night-subtle` | color | #71cdff | #0060b0 | `blue.300` | 0 / 0 | ok | Bordure discrète d’une vacation de nuit dans un planning. Exemple : cellule sur background.cycle.night.subtle… |
| `--border-cycle-night-bold` | color | #0076d8 | #009bfe | `blue.600` | 0 / 0 | ok | Bordure appuyée d’une vacation de nuit, pour une cellule ou un repère qui doit ressortir du planning. |
| `--icon-comete-primary` | color | #2354aa | #c1e3fc | `comete.blue.800` | 0 / 1 | ok | Icône aux couleurs Comète, pour une iconographie d’identité. Exemples : IconTile et Avatar comete. Pour la ch… |
| `--icon-comete-secondary` | color | #f8bf01 | = | `comete.yellow.500` | 0 / 0 | ok | Icône d’accent Comète aux couleurs secondaires de la marque, pour un pictogramme de décoration. Ne porte pas … |
| `--icon-comete` | color | #2354aa | #c1e3fc | `icon.comete.primary` | 0 / 0 | dépréciée | DEPRECATED : utiliser icon.comete.primary. |
| `--icon-comete-default` | color | #2354aa | #c1e3fc | `icon.comete.primary` | 0 / 0 | dépréciée | DEPRECATED : utiliser icon.comete.primary. |
| `--icon-comete-boldest` | color | #1e3661 | #f0f8fe | `comete.blue.950` | 0 / 0 | dépréciée | DEPRECATED : déprécié dans Figma, sans remplaçant direct. |
| `--icon-brand` | color | #2354aa | #c1e3fc | `comete.blue.800` | 0 / 1 | ok | Miroir de icon.comete.primary pour la charte du client (BrandProvider). |
| `--icon-brand-default` | color | #2354aa | #c1e3fc | `icon.brand.$root` | 0 / 0 | dépréciée | DEPRECATED : utiliser icon.brand. |
| `--icon-brand-boldest` | color | #1e3661 | #f0f8fe | `comete.blue.950` | 0 / 0 | dépréciée | DEPRECATED : déprécié dans Figma, sans remplaçant direct. |
| `--icon-accent-purple` | color | #8270db | #b5b8ec | `purple.500` | 0 / 0 | ok | Icône de l’accent purple, catégorielle, sans sens de statut. Exemples : Avatar et IconTile purple. |
| `--icon-accent-teal` | color | #1f92bb | #79cee7 | `teal.500` | 0 / 0 | ok | Icône de l’accent teal, catégorielle, sans sens de statut. Exemples : Avatar et IconTile teal. |
| `--icon-accent-turquoise` | color | #00b7b1 | #3afff9 | `turquoise.600` | 0 / 0 | ok | Icône de l’accent turquoise, catégorielle, sans sens de statut. Exemples : Avatar et IconTile turquoise. |
| `--icon-accent-magenta` | color | #da62ac | #efb2da | `magenta.500` | 0 / 0 | ok | Icône de l’accent magenta, catégorielle, sans sens de statut. Exemples : Avatar et IconTile magenta. |
| `--icon-accent-blue-grey` | color | #58759f | #a8b9d1 | `blue-grey.500` | 0 / 0 | ok | Icône de l’accent blue-grey, catégorielle, sans sens de statut. Exemples : Avatar et IconTile blue-grey. |
| `--icon-night` | color | #0076d8 | #26b5ff | `icon.cycle.night` | 0 / 0 | dépréciée | DEPRECATED : utiliser icon.cycle.night. |
| `--icon-day` | color | #f68909 | #feb939 | `icon.cycle.day` | 0 / 0 | dépréciée | DEPRECATED : utiliser icon.cycle.day. |
| `--icon-cycle-day` | color | #f68909 | #feb939 | `orange.600` | 0 / 0 | ok | Icône d’une vacation de jour dans un planning. Exemples : pictogramme de cellule, légende. Ne porte pas seule… |
| `--icon-cycle-night` | color | #0076d8 | #26b5ff | `blue.600` | 0 / 0 | ok | Icône d’une vacation de nuit dans un planning. Exemples : pictogramme de cellule, légende. Ne porte pas seule… |
| `--logo-comete-neutral` | color | #224986 | #f0f8fe | `comete.blue.900` | 0 / 0 | ok | Couleur du logo Comète en apparence neutral, monochrome, qui suit le thème. |
| `--logo-comete-default` | color | #1e3661 | #ffffff | `comete.blue.950` | 0 / 0 | ok | Couleur principale du logo Comète, qui suit le thème. Pas pour du texte ni des fonds (utiliser text.comete.pr… |
| `--logo-comete-subtle` | color | #596b70 | #d8dedf | `cool-grey.600` | 0 / 0 | ok | Couleur du logo Comète en apparence subtle, effacée, pour une signature discrète. |
| `--logo-comete-inverted` | color | #f0f8fe | #1e3661 | `comete.blue.50` | 0 / 0 | ok | Couleur du logo Comète en apparence inverted, sur surface.inverted ou un fond qui s’inverse avec le thème. |
| `--logo-comete-subtle-inverted` | color | #b5c1c4 | #596b70 | `cool-grey.300` | 0 / 0 | ok | Couleur du logo Comète en apparence subtle-inverted, effacée, sur un fond qui s’inverse avec le thème. |
| `--logo-comete-gradient-dark` | color | #f8bf01 | = | `comete.yellow.500` | 0 / 0 | ok | Teinte foncée du dégradé du logo Comète (apparence gradient). |
| `--logo-comete-gradient-light` | color | #fff146 | = | `comete.yellow.300` | 0 / 0 | ok | Teinte claire du dégradé du logo Comète (apparence gradient). |
| `--logo-placeholder-default` | color | #596b70 | #d8dedf | `cool-grey.600` | 0 / 0 | ok | Couleur du logo placeholder, logo client neutre des bases de démo. Exemple : Logo placeholder. Pas pour une m… |

## Lot D — primitives hors couleur : spacing, sizing, radius, typographie, control, ombres, animation, z-index, breakpoints, opacité

202 tokens.

| Token | Type | Clair | Sombre | Alias | Usages src / stories | Diagnostic | Description actuelle |
|---|---|---|---|---|---:|---|---|
| `--duration-instant` | duration | 0ms | = |  | 2 / 0 | ok | Aucune animation, changement immédiat. |
| `--duration-fast` | duration | 100ms | = |  | 36 / 0 | ok | Micro-interactions. Exemples : survol, focus. |
| `--duration-normal` | duration | 200ms | = |  | 17 / 2 | ok | Transitions courantes d’un composant. |
| `--duration-slow` | duration | 300ms | = |  | 1 / 2 | ok | Transitions plus amples. Exemples : ouverture d’une couche modale, d’un panneau. |
| `--duration-slower` | duration | 500ms | = |  | 0 / 1 | ok | Animations complexes ou en plusieurs temps. |
| `--easing-default` | other | cubic-bezier(0.2, 0, 0.38, 0.9) | = |  | 48 / 4 | ok | Courbe par défaut de la plupart des transitions. |
| `--easing-entrance` | other | cubic-bezier(0, 0, 0.38, 0.9) | = |  | 5 / 1 | ok | Courbe des éléments qui entrent à l’écran. |
| `--easing-exit` | other | cubic-bezier(0.2, 0, 1, 0.9) | = |  | 5 / 0 | ok | Courbe des éléments qui quittent l’écran. |
| `--easing-emphasized` | other | cubic-bezier(0.23, 1, 0.32, 1) | = |  | 3 / 0 | ok | Décélération marquée : départ rapide, arrivée longue et douce. Pour un indicateur de sélection ou un changeme… |
| `--easing-linear` | other | linear | = |  | 1 / 0 | ok | Vitesse constante. Exemples : Spinner, ProgressBar. |
| `--border-width-default` | dimension | 1px | = | `Size0125` | 0 / 0 | ok | Épaisseur des contours et des filets. Exemples : Card outlined, panneau latéral, barre de page. Pour une séle… |
| `--border-width-selected` | dimension | 2px | = | `Size025` | 0 / 0 | ok | Épaisseur de la bordure d’un élément sélectionné. Exemples : Card sélectionnée, tuile choisie. À combiner ave… |
| `--border-width-focused` | dimension | 2px | = | `Size025` | 0 / 0 | ok | Épaisseur de l’anneau de focus clavier. Exemples : Button, Card, champ. À combiner avec border.focused.defaul… |
| `--breakpoint-watch` | dimension | 0px | = |  | 0 / 0 | ok | Montres connectées, à partir de ce seuil. Miroir de BREAKPOINTS.watch. |
| `--breakpoint-mobile` | dimension | 280px | = |  | 0 / 0 | ok | Smartphones, écran externe des pliants compris, à partir de ce seuil. Miroir de BREAKPOINTS.mobile. |
| `--breakpoint-tablet` | dimension | 600px | = |  | 0 / 0 | ok | Tablette et smartphone en paysage, à partir de ce seuil. Miroir de BREAKPOINTS.tablet : Grid tablet, Table hi… |
| `--breakpoint-laptop` | dimension | 1200px | = |  | 0 / 0 | ok | Ordinateur portable, à partir de ce seuil. Miroir de BREAKPOINTS.laptop : Grid laptop, Table hideBelow laptop… |
| `--breakpoint-desktop` | dimension | 1536px | = |  | 0 / 0 | ok | Ordinateur fixe, à partir du petit desktop. Miroir de BREAKPOINTS.desktop. |
| `--breakpoint-tv` | dimension | 1920px | = |  | 0 / 0 | ok | TV et vidéoprojecteurs, démos et présentations, à partir de ce seuil. Les moniteurs de bureau en pleine HD l’… |
| `--dark-grey-alpha-500-a` | color | #9bb4ca80 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--dark-grey-alpha-400-a` | color | #bfdbf847 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--dark-grey-alpha-300-a` | color | #a6c5e229 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--dark-grey-alpha-200-a` | color | #a1bdd914 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--dark-grey-alpha-100-a` | color | #bcd6f00a | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--dark-grey-solid-50` | color | #18181a | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--dark-grey-solid-100` | color | #1d1d1f | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--dark-grey-solid-200` | color | #202124 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--dark-grey-solid-300` | color | #303134 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--dark-grey-solid-400` | color | #3d3f43 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--dark-grey-solid-500` | color | #63666b | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--dark-grey-solid-600` | color | #7e8188 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--dark-grey-solid-700` | color | #96999e | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--dark-grey-solid-800` | color | #a9abaf | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--dark-grey-solid-900` | color | #bfc1c4 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--dark-grey-solid-950` | color | #cecfd2 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--control-height-compact` | dimension | 24px | = | `Size300` | 1 / 0 | ok | Hauteur des contrôles en densité compact. Exemples : Button, champ, Select. |
| `--control-height-default` | dimension | 32px | = | `Size400` | 1 / 0 | ok | Hauteur des contrôles en densité default. Exemples : Button, champ, Select. |
| `--control-height-touch` | dimension | 48px | = | `Size600` | 3 / 0 | ok | Hauteur des contrôles en densité touch. Exemples : Button, champ, Select. |
| `--control-radius-compact` | dimension | 4px | = | `Radius050` | 1 / 0 | ok | Rayon des contrôles en densité compact. Exemples : Button, champ, Select. |
| `--control-radius-default` | dimension | 6px | = | `Radius075` | 1 / 0 | ok | Rayon des contrôles en densité default. Exemples : Button, champ, Select. |
| `--control-radius-touch` | dimension | 8px | = | `Radius100` | 1 / 0 | ok | Rayon des contrôles en densité touch. Exemples : Button, champ, Select. |
| `--control-padding-x-compact` | dimension | 4px | = | `Space050` | 2 / 0 | ok | Marge intérieure horizontale des contrôles en densité compact. Exemples : Button, champ, Select. |
| `--control-padding-x-default` | dimension | 8px | = | `Space100` | 2 / 0 | ok | Marge intérieure horizontale des contrôles en densité default. Exemples : Button, champ, Select. |
| `--control-padding-x-touch` | dimension | 16px | = | `Space200` | 2 / 0 | ok | Marge intérieure horizontale des contrôles en densité touch. Exemples : Button, champ, Select. |
| `--control-icon-compact` | dimension | 16px | = | `Size200` | 0 / 0 | ok | Taille d’icône des contrôles en densité compact. Exemples : Button, champ, Select. |
| `--control-icon-default` | dimension | 24px | = | `Size300` | 0 / 0 | ok | Taille d’icône des contrôles en densité default. Exemples : Button, champ, Select. |
| `--control-icon-touch` | dimension | 32px | = | `Size400` | 0 / 0 | ok | Taille d’icône des contrôles en densité touch. Exemples : Button, champ, Select. |
| `--opacity-0` | number | 0 | = |  | 0 / 0 | ok | Pas de l’échelle d’opacité. Primitive : préférer opacity.disabled, opacity.overlay ou un token de composant. |
| `--opacity-25` | number | 0.25 | = |  | 0 / 1 | ok | Pas de l’échelle d’opacité. Primitive : préférer opacity.disabled, opacity.overlay ou un token de composant. |
| `--opacity-50` | number | 0.5 | = |  | 0 / 3 | ok | Pas de l’échelle d’opacité. Primitive : préférer opacity.disabled, opacity.overlay ou un token de composant. |
| `--opacity-75` | number | 0.75 | = |  | 0 / 1 | ok | Pas de l’échelle d’opacité. Primitive : préférer opacity.disabled, opacity.overlay ou un token de composant. |
| `--opacity-100` | number | 1 | = |  | 1 / 0 | ok | Pas de l’échelle d’opacité. Primitive : préférer opacity.disabled, opacity.overlay ou un token de composant. |
| `--opacity-disabled` | number | 0.38 | = |  | 21 / 1 | ok | Opacité d’un élément désactivé, qui garde ses couleurs. Préférer le token opacity.disabled du composant s’il … |
| `--opacity-overlay` | number | 0.5 | = |  | 0 / 0 | ok | Opacité d’un calque de recouvrement. |
| `--radius0` | dimension | 0px | = | `Size0` | 0 / 0 | ok | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |
| `--radius0125` | dimension | 1px | = | `Size0125` | 1 / 0 | ok | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |
| `--radius025` | dimension | 2px | = | `Size025` | 4 / 8 | ok | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |
| `--radius0375` | dimension | 3px | = | `Size0375` | 28 / 7 | ok | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |
| `--radius050` | dimension | 4px | = | `Size050` | 25 / 11 | ok | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |
| `--radius0625` | dimension | 5px | = | `Size0625` | 1 / 0 | ok | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |
| `--radius075` | dimension | 6px | = | `Size075` | 3 / 5 | ok | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |
| `--radius100` | dimension | 8px | = | `Size100` | 4 / 9 | ok | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |
| `--radius125` | dimension | 10px | = | `Size125` | 0 / 0 | ok | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |
| `--radius150` | dimension | 12px | = | `Size150` | 1 / 3 | ok | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |
| `--radius200` | dimension | 16px | = | `Size200` | 1 / 11 | ok | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |
| `--radius300` | dimension | 24px | = | `Size300` | 2 / 0 | ok | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |
| `--radius-round` | dimension | 1024px | = | `Size12800` | 24 / 5 | ok | Arrondi complet, pour une forme de pilule ou de cercle. Exemples : Avatar, Badge, item du QuickActionsMenu. |
| `--shadow-key-0` | shadow | {"offsetX":"0px","offsetY":"0px","blur":"0px","spread":"0px","color":"#00000000"} | = |  | 0 / 0 | ok | Ombre portée nette d’une élévation, combinée à l’ombre ambiante de même rang. Primitive : utiliser elevation.… |
| `--shadow-key-1` | shadow | {"offsetX":"0px","offsetY":"1px","blur":"2px","spread":"0px","color":"#1e36610d"} | = |  | 0 / 0 | ok | Ombre portée nette d’une élévation, combinée à l’ombre ambiante de même rang. Primitive : utiliser elevation.… |
| `--shadow-key-2` | shadow | {"offsetX":"0px","offsetY":"1px","blur":"2px","spread":"0px","color":"#1e366114"} | = |  | 0 / 0 | ok | Ombre portée nette d’une élévation, combinée à l’ombre ambiante de même rang. Primitive : utiliser elevation.… |
| `--shadow-key-3` | shadow | {"offsetX":"0px","offsetY":"1px","blur":"3px","spread":"0px","color":"#1e36611c"} | = |  | 0 / 0 | ok | Ombre portée nette d’une élévation, combinée à l’ombre ambiante de même rang. Primitive : utiliser elevation.… |
| `--shadow-key-4` | shadow | {"offsetX":"0px","offsetY":"2px","blur":"3px","spread":"0px","color":"#1e36611f"} | = |  | 0 / 0 | ok | Ombre portée nette d’une élévation, combinée à l’ombre ambiante de même rang. Primitive : utiliser elevation.… |
| `--shadow-key-5` | shadow | {"offsetX":"0px","offsetY":"2px","blur":"3px","spread":"0px","color":"#1e36611f"} | = |  | 0 / 0 | ok | Ombre portée nette d’une élévation, combinée à l’ombre ambiante de même rang. Primitive : utiliser elevation.… |
| `--shadow-key-6` | shadow | {"offsetX":"0px","offsetY":"4px","blur":"4px","spread":"0px","color":"#1e366124"} | = |  | 0 / 0 | ok | Ombre portée nette d’une élévation, combinée à l’ombre ambiante de même rang. Primitive : utiliser elevation.… |
| `--shadow-ambiant-0` | shadow | {"offsetX":"0px","offsetY":"0px","blur":"0px","spread":"0px","color":"#00000000"} | = |  | 0 / 0 | ok | Ombre ambiante diffuse d’une élévation, combinée à l’ombre portée de même rang. Primitive : utiliser elevatio… |
| `--shadow-ambiant-1` | shadow | {"offsetX":"0px","offsetY":"1px","blur":"3px","spread":"0px","color":"#1e36610d"} | = |  | 0 / 0 | ok | Ombre ambiante diffuse d’une élévation, combinée à l’ombre portée de même rang. Primitive : utiliser elevatio… |
| `--shadow-ambiant-2` | shadow | {"offsetX":"0px","offsetY":"2px","blur":"6px","spread":"2px","color":"#1e366114"} | = |  | 0 / 0 | ok | Ombre ambiante diffuse d’une élévation, combinée à l’ombre portée de même rang. Primitive : utiliser elevatio… |
| `--shadow-ambiant-3` | shadow | {"offsetX":"0px","offsetY":"4px","blur":"8px","spread":"3px","color":"#1e36611c"} | = |  | 0 / 0 | ok | Ombre ambiante diffuse d’une élévation, combinée à l’ombre portée de même rang. Primitive : utiliser elevatio… |
| `--shadow-ambiant-4` | shadow | {"offsetX":"0px","offsetY":"6px","blur":"10px","spread":"4px","color":"#1e36611f"} | = |  | 0 / 0 | ok | Ombre ambiante diffuse d’une élévation, combinée à l’ombre portée de même rang. Primitive : utiliser elevatio… |
| `--shadow-ambiant-5` | shadow | {"offsetX":"0px","offsetY":"6px","blur":"10px","spread":"4px","color":"#1e36611f"} | = |  | 0 / 0 | ok | Ombre ambiante diffuse d’une élévation, combinée à l’ombre portée de même rang. Primitive : utiliser elevatio… |
| `--shadow-ambiant-6` | shadow | {"offsetX":"0px","offsetY":"8px","blur":"12px","spread":"6px","color":"#1e366124"} | = |  | 0 / 0 | ok | Ombre ambiante diffuse d’une élévation, combinée à l’ombre portée de même rang. Primitive : utiliser elevatio… |
| `--elevation-none` | shadow | ["{shadow.key.0}","{shadow.ambiant.0}"] | = |  | 1 / 0 | ok | Aucune élévation, élément posé à plat sur la surface. |
| `--elevation-xsmall` | shadow | ["{shadow.key.1}","{shadow.ambiant.1}"] | = |  | 0 / 2 | ok | Élévation la plus légère, pour un élément à peine détaché. |
| `--elevation-small` | shadow | ["{shadow.key.2}","{shadow.ambiant.2}"] | = |  | 0 / 1 | ok | Élévation légère. Exemple : Card au repos. |
| `--elevation-medium` | shadow | ["{shadow.key.3}","{shadow.ambiant.3}"] | = |  | 0 / 1 | ok | Élévation moyenne. Exemples : Card actionable survolée, item du QuickActionsMenu. |
| `--elevation-large` | shadow | ["{shadow.key.4}","{shadow.ambiant.4}"] | = |  | 7 / 0 | ok | Élévation forte. Exemples : Popover, panneau de sélecteur. |
| `--elevation-xlarge` | shadow | ["{shadow.key.5}","{shadow.ambiant.5}"] | = |  | 2 / 1 | ok | Élévation très forte, pour un calque flottant. |
| `--elevation-xxlarge` | shadow | ["{shadow.key.6}","{shadow.ambiant.6}"] | = |  | 0 / 0 | ok | Élévation maximale. Exemples : ModalDialog, Drawer. |
| `--size0` | dimension | 0px | = |  | 1 / 0 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size0125` | dimension | 1px | = |  | 14 / 2 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size025` | dimension | 2px | = |  | 21 / 0 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size0375` | dimension | 3px | = |  | 2 / 0 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size050` | dimension | 4px | = |  | 12 / 1 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size0625` | dimension | 5px | = |  | 2 / 0 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size075` | dimension | 6px | = |  | 3 / 0 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size100` | dimension | 8px | = |  | 9 / 0 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size125` | dimension | 10px | = |  | 2 / 0 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size150` | dimension | 12px | = |  | 3 / 3 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size175` | dimension | 14px | = |  | 2 / 0 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size200` | dimension | 16px | = |  | 6 / 5 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size225` | dimension | 18px | = |  | 0 / 0 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size250` | dimension | 20px | = |  | 2 / 0 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size300` | dimension | 24px | = |  | 29 / 6 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size350` | dimension | 28px | = |  | 5 / 0 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size400` | dimension | 32px | = |  | 22 / 8 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size500` | dimension | 40px | = |  | 9 / 5 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size600` | dimension | 48px | = |  | 5 / 0 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size700` | dimension | 56px | = |  | 0 / 0 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size800` | dimension | 64px | = |  | 1 / 6 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size1000` | dimension | 80px | = |  | 0 / 5 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size1200` | dimension | 96px | = |  | 1 / 1 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size1600` | dimension | 128px | = |  | 1 / 6 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size3200` | dimension | 256px | = |  | 2 / 14 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size6400` | dimension | 512px | = |  | 1 / 4 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--size12800` | dimension | 1024px | = |  | 0 / 0 | ok | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou… |
| `--space0` | dimension | 0px | = | `Size0` | 0 / 0 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space025` | dimension | 2px | = | `Size025` | 16 / 6 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space0375` | dimension | 3px | = | `Size0375` | 0 / 0 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space050` | dimension | 4px | = | `Size050` | 50 / 21 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space075` | dimension | 6px | = | `Size075` | 34 / 11 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space100` | dimension | 8px | = | `Size100` | 59 / 56 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space150` | dimension | 12px | = | `Size150` | 22 / 42 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space200` | dimension | 16px | = | `Size200` | 40 / 84 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space125` | dimension | 10px | = | `Size125` | 3 / 7 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space250` | dimension | 20px | = | `Size250` | 2 / 3 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space300` | dimension | 24px | = | `Size300` | 20 / 45 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space350` | dimension | 28px | = | `Size350` | 0 / 0 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space400` | dimension | 32px | = | `Size400` | 2 / 16 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space500` | dimension | 40px | = | `Size500` | 0 / 1 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space600` | dimension | 48px | = | `Size600` | 4 / 8 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space700` | dimension | 56px | = | `Size700` | 0 / 0 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space800` | dimension | 64px | = | `Size800` | 1 / 1 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space1000` | dimension | 80px | = | `Size1000` | 0 / 1 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space1200` | dimension | 96px | = | `Size1200` | 0 / 0 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--space1600` | dimension | 128px | = | `Size1600` | 0 / 0 | ok | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de… |
| `--font-family-code` | text | Noto Sans Mono | = | `font-family.noto-sans-mono` | 1 / 21 | ok | Police à chasse fixe du code et des valeurs techniques. Exemple : Code. |
| `--font-family-primary` | text | Noto Sans | = | `font-family.noto-sans` | 107 / 56 | ok | Police de l’interface et du texte courant. Exemples : Text, Heading, Button. |
| `--font-family-noto-sans` | text | Noto Sans | = |  | 0 / 1 | ok | Famille Noto Sans. Primitive : utiliser font-family.primary. |
| `--font-family-noto-sans-mono` | text | Noto Sans Mono | = |  | 0 / 1 | ok | Famille Noto Sans Mono. Primitive : utiliser font-family.code. |
| `--font-style-italic` | text | Italic | = |  | 0 / 0 | ok | Style italique, pour une citation ou un terme mis à part. |
| `--font-style-normal` | text | normal | = |  | 0 / 0 | trop courte | Style droit, par défaut. |
| `--font-weight-regular` | number | 400 | = |  | 29 / 4 | ok | Graisse du texte courant : paragraphes et textes des composants, qui contrastent ainsi avec les titres. |
| `--font-weight-medium` | number | 500 | = |  | 36 / 2 | ok | Pour l’alignement avec l’iconographie. Utilisez cette épaisseur dans la plupart des composants et chaque fois… |
| `--font-weight-semibold` | number | 600 | = |  | 23 / 15 | ok | Pour les titres ou pour souligner certains chiffres (widgets de métriques) |
| `--font-weight-bold` | number | 700 | = |  | 9 / 3 | ok | Graisse d’emphase, pour un texte à différencier ou à mettre en valeur. À utiliser avec parcimonie. |
| `--line-height-ui-xxl` | dimension | 40px | = |  | 3 / 1 | ok | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `--line-height-ui-xl` | dimension | 32px | = |  | 1 / 1 | ok | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `--line-height-ui-l` | dimension | 32px | = |  | 1 / 0 | ok | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `--line-height-ui-m` | dimension | 24px | = |  | 8 / 12 | ok | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `--line-height-ui-s` | dimension | 20px | = |  | 20 / 9 | ok | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `--line-height-ui-xs` | dimension | 18px | = |  | 46 / 9 | ok | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `--line-height-ui-xxs` | dimension | 16px | = |  | 22 / 11 | ok | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `--line-height-ui-xxxs` | dimension | 14px | = |  | 5 / 1 | ok | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `--line-height-hero-xxl` | dimension | 120px | = |  | 1 / 0 | ok | Hauteur de ligne de l’échelle d’affichage, à associer à la taille font-size.hero de même rang. |
| `--line-height-hero-xl` | dimension | 96px | = |  | 1 / 0 | ok | Hauteur de ligne de l’échelle d’affichage, à associer à la taille font-size.hero de même rang. |
| `--line-height-hero-l` | dimension | 80px | = |  | 1 / 0 | ok | Hauteur de ligne de l’échelle d’affichage, à associer à la taille font-size.hero de même rang. |
| `--line-height-hero-m` | dimension | 72px | = |  | 1 / 0 | ok | Hauteur de ligne de l’échelle d’affichage, à associer à la taille font-size.hero de même rang. |
| `--line-height-hero-s` | dimension | 64px | = |  | 1 / 0 | ok | Hauteur de ligne de l’échelle d’affichage, à associer à la taille font-size.hero de même rang. |
| `--line-height-hero-xs` | dimension | 56px | = |  | 1 / 1 | ok | Hauteur de ligne de l’échelle d’affichage, à associer à la taille font-size.hero de même rang. |
| `--line-height-hero-xxs` | dimension | 48px | = |  | 1 / 0 | ok | Hauteur de ligne de l’échelle d’affichage, à associer à la taille font-size.hero de même rang. |
| `--font-size-ui-xxl` | dimension | 32px | = |  | 4 / 1 | ok | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `--font-size-ui-xl` | dimension | 28px | = |  | 2 / 1 | ok | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `--font-size-ui-l` | dimension | 24px | = |  | 1 / 0 | ok | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `--font-size-ui-m` | dimension | 20px | = |  | 7 / 4 | ok | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `--font-size-ui-s` | dimension | 16px | = |  | 15 / 11 | ok | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `--font-size-ui-xs` | dimension | 14px | = |  | 54 / 43 | ok | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `--font-size-ui-xxs` | dimension | 12px | = |  | 25 / 12 | ok | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `--font-size-ui-xxxs` | dimension | 10px | = |  | 8 / 2 | ok | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `--font-size-hero-xxl` | dimension | 96px | = |  | 1 / 0 | ok | Taille de texte d’affichage, pour les titres héros (composant Hero). Pour l’interface, utiliser font-size.ui.… |
| `--font-size-hero-xl` | dimension | 80px | = |  | 1 / 0 | ok | Taille de texte d’affichage, pour les titres héros (composant Hero). Pour l’interface, utiliser font-size.ui.… |
| `--font-size-hero-l` | dimension | 72px | = |  | 1 / 0 | ok | Taille de texte d’affichage, pour les titres héros (composant Hero). Pour l’interface, utiliser font-size.ui.… |
| `--font-size-hero-m` | dimension | 64px | = |  | 1 / 1 | ok | Taille de texte d’affichage, pour les titres héros (composant Hero). Pour l’interface, utiliser font-size.ui.… |
| `--font-size-hero-s` | dimension | 56px | = |  | 1 / 0 | ok | Taille de texte d’affichage, pour les titres héros (composant Hero). Pour l’interface, utiliser font-size.ui.… |
| `--font-size-hero-xs` | dimension | 48px | = |  | 1 / 1 | ok | Taille de texte d’affichage, pour les titres héros (composant Hero). Pour l’interface, utiliser font-size.ui.… |
| `--font-size-hero-xxs` | dimension | 40px | = |  | 1 / 0 | ok | Taille de texte d’affichage, pour les titres héros (composant Hero). Pour l’interface, utiliser font-size.ui.… |
| `--letter-spacing-negative-tight` | dimension | -0.5px | = |  | 40 / 2 | ok | Interlettrage resserré, pour le texte d’interface et les titres moyens. |
| `--letter-spacing-negative-extra-tight` | dimension | -1px | = |  | 4 / 2 | ok | Interlettrage très resserré, pour les grands titres. |
| `--letter-spacing-normal` | dimension | 0px | = |  | 8 / 0 | ok | Interlettrage par défaut du texte courant. |
| `--letter-spacing-positive-extra-wide` | dimension | 0.5px | = |  | 0 / 1 | ok | Interlettrage très élargi, pour une surtitre ou un libellé en capitales. |
| `--letter-spacing-positive-wide` | dimension | 0.2px | = |  | 0 / 0 | ok | Interlettrage élargi, pour un petit texte en capitales. |
| `--paragraph-spacing-xxl` | dimension | 40px | = |  | 0 / 0 | ok | Espace entre deux paragraphes, de l’échelle d’espacement des paragraphes. |
| `--paragraph-spacing-xl` | dimension | 32px | = |  | 0 / 0 | ok | Espace entre deux paragraphes, de l’échelle d’espacement des paragraphes. |
| `--paragraph-spacing-l` | dimension | 24px | = |  | 0 / 0 | ok | Espace entre deux paragraphes, de l’échelle d’espacement des paragraphes. |
| `--paragraph-spacing-m` | dimension | 16px | = |  | 0 / 0 | ok | Espace entre deux paragraphes, de l’échelle d’espacement des paragraphes. |
| `--paragraph-spacing-s` | dimension | 12px | = |  | 0 / 0 | ok | Espace entre deux paragraphes, de l’échelle d’espacement des paragraphes. |
| `--paragraph-spacing-xs` | dimension | 8px | = |  | 0 / 0 | ok | Espace entre deux paragraphes, de l’échelle d’espacement des paragraphes. |
| `--paragraph-spacing-xxs` | dimension | 4px | = |  | 0 / 0 | ok | Espace entre deux paragraphes, de l’échelle d’espacement des paragraphes. |
| `--paragraph-spacing-none` | dimension | 0px | = |  | 0 / 0 | ok | Aucun espace entre les paragraphes. |
| `--paragraph-indent-l` | dimension | 32px | = |  | 0 / 0 | ok | Retrait de la première ligne d’un paragraphe. |
| `--paragraph-indent-m` | dimension | 24px | = |  | 0 / 0 | ok | Retrait de la première ligne d’un paragraphe. |
| `--paragraph-indent-s` | dimension | 16px | = |  | 0 / 0 | ok | Retrait de la première ligne d’un paragraphe. |
| `--paragraph-indent-none` | dimension | 0px | = |  | 0 / 0 | ok | Aucun retrait de première ligne. |
| `--z-index-hide` | number | -1 | = |  | 0 / 0 | ok | Sous le flux, pour masquer un élément derrière la page. |
| `--z-index-base` | number | 0 | = |  | 0 / 0 | ok | Niveau de la page, sans superposition. |
| `--z-index-raised` | number | 1 | = |  | 1 / 0 | ok | Juste au-dessus de la page, pour un élément en relief. |
| `--z-index-dropdown` | number | 100 | = |  | 0 / 0 | ok | Menus et listes déroulantes. Exemples : Menu, Select. |
| `--z-index-sticky` | number | 200 | = |  | 2 / 1 | ok | Éléments collants au défilement. Exemples : en-tête de Table, PageBar. |
| `--z-index-overlay` | number | 300 | = |  | 6 / 0 | ok | Voile plein écran. Exemple : Blanket. |
| `--z-index-modal` | number | 400 | = |  | 5 / 0 | ok | Couches modales. Exemples : ModalDialog, Drawer. |
| `--z-index-popover` | number | 500 | = |  | 0 / 0 | ok | Popover posé au-dessus d’une couche modale. |
| `--z-index-toast` | number | 600 | = |  | 0 / 0 | ok | Notifications éphémères. Exemple : Snackbar. |
| `--z-index-tooltip` | number | 700 | = |  | 0 / 0 | ok | Infobulles, au-dessus de tout. |

## Lot E — primitives couleur : palettes et comete

189 tokens.

| Token | Type | Clair | Sombre | Alias | Usages src / stories | Diagnostic | Description actuelle |
|---|---|---|---|---|---:|---|---|
| `--red-50` | color | #fef2f2 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--red-100` | color | #ffe1e1 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--red-200` | color | #ffc8c8 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--red-300` | color | #ffa2a2 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--red-400` | color | #fc6d6d | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--red-500` | color | #f44040 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--red-600` | color | #e12121 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--red-700` | color | #be1717 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--red-800` | color | #9d1717 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--red-900` | color | #821a1a | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--red-950` | color | #2e1717 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--green-50` | color | #ebfef4 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--green-100` | color | #d0fbe2 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--green-200` | color | #a4f6ca | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--green-300` | color | #6aebae | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--green-400` | color | #2fd88e | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--green-500` | color | #0abf76 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--green-600` | color | #009b60 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--green-700` | color | #00784d | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--green-800` | color | #036240 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--green-900` | color | #245041 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--green-950` | color | #0e2d24 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--grey-alpha-500-a` | color | #050c1f7d | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--grey-alpha-400-a` | color | #080f214f | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--grey-alpha-300-a` | color | #0b120e24 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--grey-alpha-200-a` | color | #0515240f | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--grey-alpha-100-a` | color | #17171708 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--grey-solid-50` | color | #f8f8f8 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--grey-solid-100` | color | #f4f4f4 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--grey-solid-200` | color | #f0f1f2 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--grey-solid-300` | color | #dddee1 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--grey-solid-400` | color | #b7b9be | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--grey-solid-500` | color | #8c8f97 | = |  | 1 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--grey-solid-600` | color | #7d818a | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--grey-solid-700` | color | #6b6e76 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--grey-solid-800` | color | #505258 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--grey-solid-900` | color | #3b3d42 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--grey-solid-950` | color | #292a2e | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--white-0` | color | #ffffff00 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--white-2` | color | #ffffff05 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--white-4` | color | #ffffff0a | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--white-6` | color | #ffffff0f | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--white-8` | color | #ffffff14 | = |  | 2 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--white-10` | color | #ffffff1a | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--white-20` | color | #ffffff33 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--white-30` | color | #ffffff4d | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--white-40` | color | #ffffff66 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--white-50` | color | #ffffff80 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--white-60` | color | #ffffff99 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--white-70` | color | #ffffffb3 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--white-80` | color | #ffffffcc | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--white-90` | color | #ffffffe6 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--white-100` | color | #ffffff | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-0` | color | #09090b00 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-2` | color | #09090b05 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-4` | color | #09090b0a | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-6` | color | #09090b0f | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-8` | color | #09090b14 | = |  | 1 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-10` | color | #09090b1a | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-20` | color | #09090b33 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-30` | color | #09090b4d | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-40` | color | #09090b66 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-50` | color | #09090b80 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-60` | color | #09090b99 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-70` | color | #09090bb3 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-80` | color | #09090bcc | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-90` | color | #09090be6 | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--black-100` | color | #09090b | = |  | 0 / 0 | ok | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (… |
| `--purple-50` | color | #f3f0ff | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--purple-100` | color | #e6e8f9 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--purple-200` | color | #d1d4f4 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--purple-300` | color | #b5b8ec | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--purple-400` | color | #9897e2 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--purple-500` | color | #8270db | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--purple-600` | color | #6e5dc6 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--purple-700` | color | #5e4db2 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--purple-800` | color | #51458e | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--purple-900` | color | #453d72 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--purple-950` | color | #292442 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--cool-grey-50` | color | #f7f8f8 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--cool-grey-100` | color | #eaedee | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--cool-grey-200` | color | #d8dedf | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--cool-grey-300` | color | #b5c1c4 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--cool-grey-400` | color | #8d9fa3 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--cool-grey-500` | color | #6f8488 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--cool-grey-600` | color | #596b70 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--cool-grey-700` | color | #49585b | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--cool-grey-800` | color | #3f4a4d | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--cool-grey-900` | color | #374043 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--cool-grey-950` | color | #252a2c | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-50` | color | #eff8ff | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-100` | color | #ddf1ff | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-200` | color | #b4e3ff | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-300` | color | #71cdff | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-400` | color | #26b5ff | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-500` | color | #009bfe | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-600` | color | #0076d8 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-700` | color | #0060b0 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-800` | color | #005391 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-900` | color | #034477 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-950` | color | #023059 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--orange-50` | color | #fffbed | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--orange-100` | color | #fff6d4 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--orange-200` | color | #ffe8a9 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--orange-300` | color | #ffd672 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--orange-400` | color | #feb939 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--orange-500` | color | #fca013 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--orange-600` | color | #f68909 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--orange-700` | color | #c56509 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--orange-800` | color | #9c4f10 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--orange-900` | color | #7e4210 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--orange-950` | color | #441f06 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--lime-50` | color | #f6faeb | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--lime-100` | color | #e9f4d3 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--lime-200` | color | #d4eaac | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--lime-300` | color | #b7db7b | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--lime-400` | color | #9bc952 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--lime-500` | color | #82b536 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--lime-600` | color | #608a26 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--lime-700` | color | #4b6a21 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--lime-800` | color | #3d551f | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--lime-900` | color | #35491e | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--lime-950` | color | #1a270c | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--magenta-50` | color | #fcf3f9 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--magenta-100` | color | #f9eaf5 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--magenta-200` | color | #f6d4eb | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--magenta-300` | color | #efb2da | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--magenta-400` | color | #e581c1 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--magenta-500` | color | #da62ac | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--magenta-600` | color | #c63c8a | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--magenta-700` | color | #aa2c6f | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--magenta-800` | color | #8d275d | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--magenta-900` | color | #762550 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--magenta-950` | color | #47102d | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--teal-50` | color | #eefafd | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--teal-100` | color | #d5f1f8 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--teal-200` | color | #afe3f2 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--teal-300` | color | #79cee7 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--teal-400` | color | #42b2d7 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--teal-500` | color | #1f92bb | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--teal-600` | color | #1c759e | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--teal-700` | color | #1e6080 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--teal-800` | color | #215069 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--teal-900` | color | #1f435a | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--teal-950` | color | #0f2b3d | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--turquoise-50` | color | #edfffd | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--turquoise-100` | color | #c0fffc | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--turquoise-200` | color | #81fffb | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--turquoise-300` | color | #3afff9 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--turquoise-400` | color | #00ffef | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--turquoise-500` | color | #00e2d5 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--turquoise-600` | color | #00b7b1 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--turquoise-700` | color | #00918d | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--turquoise-800` | color | #007271 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--turquoise-900` | color | #045d5d | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--turquoise-950` | color | #00373a | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-grey-50` | color | #f5f7fa | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-grey-100` | color | #eaedf4 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-grey-200` | color | #d1d9e6 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-grey-300` | color | #a8b9d1 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-grey-400` | color | #7993b7 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-grey-500` | color | #58759f | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-grey-600` | color | #455d84 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-grey-700` | color | #384b6c | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-grey-800` | color | #32415a | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-grey-900` | color | #2c374b | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--blue-grey-950` | color | #1e2533 | = |  | 0 / 0 | ok | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de text… |
| `--comete-blue-50` | color | #f0f8fe | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-blue-100` | color | #dceefd | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-blue-200` | color | #c1e3fc | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-blue-300` | color | #97d2f9 | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-blue-400` | color | #66b8f4 | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-blue-500` | color | #429aef | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-blue-600` | color | #2c7ee4 | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-blue-700` | color | #2467d1 | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-blue-800` | color | #2354aa | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-blue-900` | color | #224986 | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-blue-950` | color | #1e3661 | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-yellow-50` | color | #fffeea | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-yellow-100` | color | #fffcc5 | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-yellow-200` | color | #fffa86 | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-yellow-300` | color | #fff146 | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-yellow-400` | color | #ffe31c | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-yellow-500` | color | #f8bf01 | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-yellow-600` | color | #e19800 | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-yellow-700` | color | #bb6c02 | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-yellow-800` | color | #975309 | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-yellow-900` | color | #7c440b | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |
| `--comete-yellow-950` | color | #482300 | = |  | 0 / 0 | ok | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete … |

## Lot F — tokens de composants

626 tokens.

| Token | Type | Clair | Sombre | Alias | Usages src / stories | Diagnostic | Description actuelle |
|---|---|---|---|---|---:|---|---|
| `--autosave-indicator-color-default-text` | color | #252a2c | #f7f8f8 | `text.default.boldest.default` | 0 / 0 | ok | Libellé de l’état default |
| `--autosave-indicator-color-default-icon` | color | #49585b | #eaedee | `icon.neutral.bold` | 0 / 0 | ok | Icône ou spinner de l’état default |
| `--autosave-indicator-color-success-text` | color | #00784d | #2fd88e | `text.success.bold.default` | 0 / 0 | ok | Libellé de l’état success |
| `--autosave-indicator-color-success-icon` | color | #009b60 | #2fd88e | `icon.success` | 0 / 0 | ok | Icône ou spinner de l’état success |
| `--autosave-indicator-color-critical-text` | color | #be1717 | #fc6d6d | `text.critical.bold.default` | 0 / 0 | ok | Libellé de l’état critical |
| `--autosave-indicator-color-critical-icon` | color | #e12121 | #ffa2a2 | `icon.critical` | 0 / 0 | ok | Icône ou spinner de l’état critical |
| `--autosave-indicator-spacing-gap` | dimension | 2px | = | `Space025` | 0 / 0 | ok | Espace entre l’icône et le libellé |
| `--avatar-color-neutral-background-default` | color | #eaedee | #3f4a4d | `background.neutral.subtle.default` | 2 / 0 | ok | Fond de l’avatar neutral. Texte en avatar.color.neutral.text, icône en avatar.color.neutral.icon. |
| `--avatar-color-neutral-background-hovered` | color | #d8dedf | #49585b | `background.neutral.subtle.hovered` | 2 / 0 | ok | État survolé de avatar.color.neutral.background.default. |
| `--avatar-color-neutral-background-pressed` | color | #b5c1c4 | #596b70 | `background.neutral.subtle.pressed` | 2 / 0 | ok | État pressé de avatar.color.neutral.background.default. |
| `--avatar-color-neutral-text` | color | #252a2c | #f7f8f8 | `text.default.boldest.default` | 2 / 0 | ok | Initiales de l’avatar neutral |
| `--avatar-color-neutral-icon` | color | #49585b | #eaedee | `icon.neutral.bold` | 1 / 0 | ok | Icône de l’avatar neutral |
| `--avatar-color-comete-background-default` | color | #dceefd | #224986 | `background.comete.primary.subtlest.default` | 1 / 0 | ok | Fond de l’avatar comete. Texte en avatar.color.comete.text, icône en avatar.color.comete.icon. |
| `--avatar-color-comete-background-hovered` | color | #c1e3fc | #2354aa | `background.comete.primary.subtlest.hovered` | 1 / 0 | ok | État survolé de avatar.color.comete.background.default. |
| `--avatar-color-comete-background-pressed` | color | #97d2f9 | #2467d1 | `background.comete.primary.subtlest.pressed` | 1 / 0 | ok | État pressé de avatar.color.comete.background.default. |
| `--avatar-color-comete-text` | color | #2354aa | #97d2f9 | `text.comete.primary.boldest.default` | 1 / 0 | ok | Initiales de l’avatar comete |
| `--avatar-color-comete-icon` | color | #2354aa | #c1e3fc | `icon.comete.primary` | 1 / 0 | trop courte | Icône de l’avatar comete |
| `--avatar-color-accent-purple-background-default` | color | #e6e8f9 | #453d72 | `background.accent.purple.subtlest.default` | 1 / 0 | ok | Fond de l’avatar accent-purple. Texte en avatar.color.accent-purple.text, icône en avatar.color.accent-purple… |
| `--avatar-color-accent-purple-background-hovered` | color | #d1d4f4 | #51458e | `background.accent.purple.subtlest.hovered` | 1 / 0 | ok | État survolé de avatar.color.accent-purple.background.default. |
| `--avatar-color-accent-purple-background-pressed` | color | #b5b8ec | #5e4db2 | `background.accent.purple.subtlest.pressed` | 1 / 0 | ok | État pressé de avatar.color.accent-purple.background.default. |
| `--avatar-color-accent-purple-text` | color | #51458e | #b5b8ec | `text.accent.purple.boldest.default` | 1 / 0 | ok | Initiales de l’avatar accent-purple |
| `--avatar-color-accent-purple-icon` | color | #8270db | #b5b8ec | `icon.accent.purple` | 1 / 0 | ok | Icône de l’avatar accent-purple |
| `--avatar-color-accent-teal-background-default` | color | #d5f1f8 | #1f435a | `background.accent.teal.subtlest.default` | 1 / 0 | ok | Fond de l’avatar accent-teal. Texte en avatar.color.accent-teal.text, icône en avatar.color.accent-teal.icon. |
| `--avatar-color-accent-teal-background-hovered` | color | #afe3f2 | #215069 | `background.accent.teal.subtlest.hovered` | 1 / 0 | ok | État survolé de avatar.color.accent-teal.background.default. |
| `--avatar-color-accent-teal-background-pressed` | color | #79cee7 | #1e6080 | `background.accent.teal.subtlest.pressed` | 1 / 0 | ok | État pressé de avatar.color.accent-teal.background.default. |
| `--avatar-color-accent-teal-text` | color | #215069 | #79cee7 | `text.accent.teal.boldest.default` | 1 / 0 | ok | Initiales de l’avatar accent-teal |
| `--avatar-color-accent-teal-icon` | color | #1f92bb | #79cee7 | `icon.accent.teal` | 1 / 0 | ok | Icône de l’avatar accent-teal |
| `--avatar-color-accent-turquoise-background-default` | color | #c0fffc | #045d5d | `background.accent.turquoise.subtlest.default` | 1 / 0 | ok | Fond de l’avatar accent-turquoise. Texte en avatar.color.accent-turquoise.text, icône en avatar.color.accent-… |
| `--avatar-color-accent-turquoise-background-hovered` | color | #81fffb | #007271 | `background.accent.turquoise.subtlest.hovered` | 1 / 0 | ok | État survolé de avatar.color.accent-turquoise.background.default. |
| `--avatar-color-accent-turquoise-background-pressed` | color | #3afff9 | #00918d | `background.accent.turquoise.subtlest.pressed` | 1 / 0 | ok | État pressé de avatar.color.accent-turquoise.background.default. |
| `--avatar-color-accent-turquoise-text` | color | #007271 | #3afff9 | `text.accent.turquoise.boldest.default` | 1 / 0 | ok | Initiales de l’avatar accent-turquoise |
| `--avatar-color-accent-turquoise-icon` | color | #00b7b1 | #3afff9 | `icon.accent.turquoise` | 1 / 0 | ok | Icône de l’avatar accent-turquoise |
| `--avatar-color-accent-magenta-background-default` | color | #f9eaf5 | #762550 | `background.accent.magenta.subtlest.default` | 1 / 0 | ok | Fond de l’avatar accent-magenta. Texte en avatar.color.accent-magenta.text, icône en avatar.color.accent-mage… |
| `--avatar-color-accent-magenta-background-hovered` | color | #f6d4eb | #8d275d | `background.accent.magenta.subtlest.hovered` | 1 / 0 | ok | État survolé de avatar.color.accent-magenta.background.default. |
| `--avatar-color-accent-magenta-background-pressed` | color | #efb2da | #aa2c6f | `background.accent.magenta.subtlest.pressed` | 1 / 0 | ok | État pressé de avatar.color.accent-magenta.background.default. |
| `--avatar-color-accent-magenta-text` | color | #8d275d | #efb2da | `text.accent.magenta.boldest.default` | 1 / 0 | ok | Initiales de l’avatar accent-magenta |
| `--avatar-color-accent-magenta-icon` | color | #da62ac | #efb2da | `icon.accent.magenta` | 1 / 0 | ok | Icône de l’avatar accent-magenta |
| `--avatar-color-accent-blue-grey-background-default` | color | #eaedf4 | #2c374b | `background.accent.blue-grey.subtlest.default` | 1 / 0 | ok | Fond de l’avatar accent-blue-grey. Texte en avatar.color.accent-blue-grey.text, icône en avatar.color.accent-… |
| `--avatar-color-accent-blue-grey-background-hovered` | color | #d1d9e6 | #32415a | `background.accent.blue-grey.subtlest.hovered` | 1 / 0 | ok | État survolé de avatar.color.accent-blue-grey.background.default. |
| `--avatar-color-accent-blue-grey-background-pressed` | color | #a8b9d1 | #384b6c | `background.accent.blue-grey.subtlest.pressed` | 1 / 0 | ok | État pressé de avatar.color.accent-blue-grey.background.default. |
| `--avatar-color-accent-blue-grey-text` | color | #32415a | #a8b9d1 | `text.accent.blue-grey.boldest.default` | 1 / 0 | ok | Initiales de l’avatar accent-blue-grey |
| `--avatar-color-accent-blue-grey-icon` | color | #58759f | #a8b9d1 | `icon.accent.blue-grey` | 1 / 0 | ok | Icône de l’avatar accent-blue-grey |
| `--avatar-color-selected-background` | color | #dceefd | #1e3661 | `background.selected.subtle.default` | 2 / 0 | ok | Fond de l’avatar sélectionné, prime sur la couleur et les états |
| `--avatar-color-selected-text` | color | #2354aa | #c1e3fc | `text.selected.default` | 2 / 0 | ok | Initiales de l’avatar sélectionné |
| `--avatar-color-selected-icon` | color | #2c7ee4 | #97d2f9 | `icon.selected` | 1 / 0 | ok | Icône de l’avatar sélectionné |
| `--avatar-size-xsmall-container` | dimension | 16px | = | `Size200` | 2 / 0 | ok | Diamètre de l’avatar xsmall. |
| `--avatar-size-xsmall-icon` | dimension | 10px | = | `Size125` | 1 / 0 | trop courte | Icône de l’avatar xsmall |
| `--avatar-size-small-container` | dimension | 24px | = | `Size300` | 2 / 0 | ok | Diamètre de l’avatar small. |
| `--avatar-size-small-icon` | dimension | 14px | = | `Size175` | 1 / 0 | trop courte | Icône de l’avatar small |
| `--avatar-size-medium-container` | dimension | 32px | = | `Size400` | 2 / 0 | ok | Diamètre de l’avatar medium. |
| `--avatar-size-medium-icon` | dimension | 16px | = | `Size200` | 1 / 0 | trop courte | Icône de l’avatar medium |
| `--avatar-size-large-container` | dimension | 40px | = | `Size500` | 2 / 0 | ok | Diamètre de l’avatar large. |
| `--avatar-size-large-icon` | dimension | 20px | = | `Size250` | 1 / 0 | trop courte | Icône de l’avatar large |
| `--avatar-size-xlarge-container` | dimension | 64px | = | `Size800` | 2 / 0 | ok | Diamètre de l’avatar xlarge. |
| `--avatar-size-xlarge-icon` | dimension | 32px | = | `Size400` | 1 / 0 | trop courte | Icône de l’avatar xlarge |
| `--avatar-size-xxlarge-container` | dimension | 96px | = | `Size1200` | 2 / 0 | ok | Diamètre de l’avatar xxlarge. |
| `--avatar-size-xxlarge-icon` | dimension | 48px | = | `Size600` | 1 / 0 | ok | Icône de l’avatar xxlarge |
| `--avatar-size-xxxlarge-container` | dimension | 128px | = | `Size1600` | 2 / 0 | ok | Diamètre de l’avatar xxxlarge. |
| `--avatar-size-xxxlarge-icon` | dimension | 64px | = | `Size800` | 1 / 0 | ok | Icône de l’avatar xxxlarge |
| `--avatar-radius` | dimension | 1024px | = | `RadiusRound` | 1 / 0 | ok | Coin de l’avatar, toujours rond |
| `--avatar-opacity-disabled` | number | 0.38 | = | `opacity.disabled` | 1 / 0 | ok | Opacité de l’avatar désactivé |
| `--avatar-group-border-width-xsmall` | dimension | 1px | = | `Size0125` | 1 / 0 | ok | Anneau de séparation des avatars xsmall empilés (couleur du conteneur, prop borderColor) |
| `--avatar-group-border-width-small` | dimension | 1px | = | `Size0125` | 1 / 0 | ok | Anneau de séparation des avatars small empilés (couleur du conteneur, prop borderColor) |
| `--avatar-group-border-width-medium` | dimension | 2px | = | `Size025` | 1 / 0 | ok | Anneau de séparation des avatars medium empilés (couleur du conteneur, prop borderColor) |
| `--avatar-group-border-width-large` | dimension | 2px | = | `Size025` | 1 / 0 | ok | Anneau de séparation des avatars large empilés (couleur du conteneur, prop borderColor) |
| `--avatar-group-border-width-xlarge` | dimension | 2px | = | `Size025` | 1 / 0 | ok | Anneau de séparation des avatars xlarge empilés (couleur du conteneur, prop borderColor) |
| `--avatar-group-border-width-xxlarge` | dimension | 3px | = | `Size0375` | 1 / 0 | ok | Anneau de séparation des avatars xxlarge empilés (couleur du conteneur, prop borderColor) |
| `--avatar-group-border-width-xxxlarge` | dimension | 4px | = | `Size050` | 1 / 0 | ok | Anneau de séparation des avatars xxxlarge empilés (couleur du conteneur, prop borderColor) |
| `--avatar-group-spacing-overlap-xsmall` | dimension | -4px | = |  | 1 / 0 | ok | Chevauchement des avatars xsmall empilés, en marge négative proportionnelle au diamètre. |
| `--avatar-group-spacing-overlap-small` | dimension | -6px | = |  | 1 / 0 | ok | Chevauchement des avatars small empilés, en marge négative proportionnelle au diamètre. |
| `--avatar-group-spacing-overlap-medium` | dimension | -8px | = |  | 1 / 0 | ok | Chevauchement des avatars medium empilés, en marge négative proportionnelle au diamètre. |
| `--avatar-group-spacing-overlap-large` | dimension | -10px | = |  | 1 / 0 | ok | Chevauchement des avatars large empilés, en marge négative proportionnelle au diamètre. |
| `--avatar-group-spacing-overlap-xlarge` | dimension | -16px | = |  | 1 / 0 | ok | Chevauchement des avatars xlarge empilés, en marge négative proportionnelle au diamètre. |
| `--avatar-group-spacing-overlap-xxlarge` | dimension | -24px | = |  | 1 / 0 | ok | Chevauchement des avatars xxlarge empilés, en marge négative proportionnelle au diamètre. |
| `--avatar-group-spacing-overlap-xxxlarge` | dimension | -32px | = |  | 1 / 0 | ok | Chevauchement des avatars xxxlarge empilés, en marge négative proportionnelle au diamètre. |
| `--banner-color-warning-background` | color | #feb939 | = | `background.warning.bold.default` | 1 / 0 | ok | Fond du bandeau warning. Texte en banner.color.warning.text. |
| `--banner-color-warning-text` | color | #252a2c | = | `text.on-light-surface.neutral.boldest.default` | 1 / 0 | ok | Message du bandeau warning, foncé fixe pour rester lisible sur le fond warning. |
| `--banner-color-warning-icon` | color | #252a2c | = | `icon.on-light-surface.$root` | 1 / 0 | ok | Icône contextuelle du bandeau warning |
| `--banner-color-critical-background` | color | #e12121 | = | `background.critical.bold.default` | 1 / 0 | ok | Fond du bandeau critical. Texte en banner.color.critical.text. |
| `--banner-color-critical-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Message du bandeau critical (texte inversé) |
| `--banner-color-critical-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icône contextuelle du bandeau critical |
| `--banner-color-announcement-background` | color | #6e5dc6 | = | `background.accent.purple.bold.default` | 1 / 0 | ok | Fond du bandeau announcement, aux couleurs Comète. Texte en banner.color.announcement.text. |
| `--banner-color-announcement-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Message du bandeau announcement (texte inversé) |
| `--banner-color-announcement-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icône contextuelle du bandeau announcement |
| `--banner-color-success-background` | color | #00784d | = | `background.success.bold.default` | 1 / 0 | ok | Fond du bandeau success. Texte en banner.color.success.text. |
| `--banner-color-success-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Message du bandeau success (texte inversé) |
| `--banner-color-success-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icône contextuelle du bandeau success |
| `--banner-color-information-background` | color | #0076d8 | = | `background.information.bold.default` | 1 / 0 | ok | Fond du bandeau information. Texte en banner.color.information.text. |
| `--banner-color-information-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Message du bandeau information (texte inversé) |
| `--banner-color-information-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icône contextuelle du bandeau information |
| `--banner-spacing-gap` | dimension | 12px | = | `Space150` | 1 / 0 | ok | Espace entre l’icône et le message |
| `--banner-spacing-padding` | dimension | 12px | = | `Space150` | 1 / 0 | ok | Marge intérieure du bandeau sur les quatre côtés |
| `--banner-size-icon` | dimension | 24px | = | `Size300` | 2 / 0 | ok | Largeur et hauteur de l’icône du bandeau |
| `--blanket-default` | color | #050c1f7d | = | `surface.mask.default` | 4 / 0 | ok | Voile plein écran sous une couche modale (Drawer, ModalDialog, QuickActionsMenu, Spotlight) : un seul à la fo… |
| `--blanket-hovered` | color | #080f214f | = | `surface.mask.hovered` | 0 / 0 | ok | État survolé de blanket.default, quand le voile est cliquable (fermeture de la couche). |
| `--blanket-pressed` | color | #0b120e24 | = | `surface.mask.pressed` | 0 / 0 | ok | État pressé de blanket.default, quand le voile est cliquable (fermeture de la couche). |
| `--bottom-nav-color-background` | color | #ffffff | #1d1d1f | `surface.default` | 2 / 0 | trop courte | Fond de la barre |
| `--bottom-nav-color-item-label-default` | color | #49585b | #b5c1c4 | `text.default.subtle.default` | 1 / 0 | ok | Libellé d’un item au repos |
| `--bottom-nav-color-item-label-selected` | color | #2354aa | #c1e3fc | `text.selected.default` | 1 / 0 | ok | Libellé d’un item sélectionné ou ouvert |
| `--bottom-nav-color-item-icon-default` | color | #6f8488 | = | `icon.neutral.subtlest` | 1 / 0 | trop courte | Icône d’un item au repos |
| `--bottom-nav-color-item-icon-selected` | color | #2c7ee4 | #97d2f9 | `icon.selected` | 1 / 0 | ok | Icône d’un item sélectionné, et croix de fermeture d’un item ouvert |
| `--bottom-nav-color-item-background-selected` | color | #dceefd | #1e3661 | `background.selected.subtle.default` | 0 / 0 | ok | Pastille derrière l’icône et le libellé d’un item sélectionné ou ouvert. Sert aussi de découpe au badge posé … |
| `--bottom-nav-color-action-background` | color | #2467d1 | = | `background.comete.primary.bold.default` | 1 / 0 | ok | Fond du bouton d’action central (FAB), aux couleurs Comète. Jamais la charte du client. |
| `--bottom-nav-color-action-icon` | color | #f7f8f8 | #374043 | `icon.inverted` | 1 / 0 | ok | Icône du bouton d’action central |
| `--bottom-nav-color-action-cradle` | color | #ffffff | #1d1d1f | `bottom-nav.color.background` | 1 / 0 | ok | Anneau (cradle) autour de la moitié haute du bouton d’action |
| `--bottom-nav-size-item-icon` | dimension | 24px | = | `Size300` | 2 / 0 | trop courte | Icône d’un item |
| `--bottom-nav-size-action-container` | dimension | 56px | = | `Size700` | 4 / 0 | ok | Diamètre du bouton d’action central |
| `--bottom-nav-size-action-icon` | dimension | 28px | = | `Size350` | 2 / 0 | ok | Icône du bouton d’action central |
| `--bottom-nav-size-action-offset` | dimension | 14px | = | `Size175` | 2 / 0 | ok | Dépassement du bouton d’action au-dessus du bord haut de la barre |
| `--bottom-nav-size-action-cradle-ring` | dimension | 6px | = | `Size075` | 3 / 0 | ok | Épaisseur de l’anneau autour du bouton d’action. Le cradle mesure container + 2 × cradle-ring |
| `--bottom-nav-spacing-padding-top` | dimension | 4px | = | `Space050` | 1 / 0 | ok | Marge intérieure haute de la barre |
| `--bottom-nav-spacing-padding-x` | dimension | 12px | = | `Space150` | 1 / 0 | ok | Marges intérieures gauche et droite de la barre |
| `--bottom-nav-spacing-padding-bottom` | dimension | 24px | = | `Space300` | 1 / 0 | ok | Marge intérieure basse de la barre, réserve la zone du home indicator iOS |
| `--bottom-nav-spacing-item-padding-y` | dimension | 8px | = | `Space100` | 1 / 0 | ok | Marge verticale de la cellule d’un item |
| `--bottom-nav-spacing-item-content-padding-y` | dimension | 8px | = | `Space100` | 1 / 0 | ok | Marge verticale de la pastille (icône et libellé) d’un item |
| `--bottom-nav-spacing-item-gap` | dimension | 2px | = | `Space025` | 1 / 0 | ok | Espace entre l’icône et le libellé |
| `--bottom-nav-spacing-item-badge-offset-top` | dimension | 6px | = | `Space075` | 1 / 0 | ok | Remontée du badge au-dessus de l’icône (appliqué en négatif) |
| `--bottom-nav-spacing-item-badge-offset-start` | dimension | 12px | = | `Space150` | 1 / 0 | ok | Décalage du badge depuis le bord gauche de l’icône |
| `--bottom-nav-radius-item` | dimension | 12px | = | `Radius150` | 1 / 0 | ok | Coins de la cellule d’un item (visibles au focus) |
| `--bottom-nav-radius-item-selected` | dimension | 1024px | = | `RadiusRound` | 0 / 0 | ok | Pastille d’un item sélectionné ou ouvert |
| `--bottom-nav-radius-action` | dimension | 1024px | = | `RadiusRound` | 2 / 0 | ok | Bouton d’action central et son anneau |
| `--bottom-nav-opacity-disabled` | number | 0.38 | = | `opacity.disabled` | 1 / 0 | ok | Opacité d’un item désactivé |
| `--button-color-contained-neutral-text-default` | color | #252a2c | #f7f8f8 | `text.default.boldest.default` | 1 / 0 | ok | Texte au repos du bouton contained neutral. |
| `--button-color-contained-neutral-background-default` | color | #eaedee | #3f4a4d | `background.neutral.subtle.default` | 1 / 0 | ok | Fond au repos du bouton contained neutral. Texte en button.color.contained.neutral.text.default. |
| `--button-color-contained-neutral-background-hovered` | color | #d8dedf | #49585b | `background.neutral.subtle.hovered` | 1 / 0 | ok | État survolé de button.color.contained.neutral.background.default. |
| `--button-color-contained-neutral-background-pressed` | color | #b5c1c4 | #596b70 | `background.neutral.subtle.pressed` | 1 / 0 | ok | État pressé de button.color.contained.neutral.background.default. |
| `--button-color-contained-inverted-text-default` | color | #ffffff | #252a2c | `text.inverted.boldest.default` | 1 / 0 | ok | Texte au repos du bouton contained inverted. |
| `--button-color-contained-inverted-background-default` | color | #ffffff1a | #0515240f | `background.inverted.subtle.default` | 1 / 0 | ok | Fond au repos du bouton contained inverted. Texte en button.color.contained.inverted.text.default. |
| `--button-color-contained-inverted-background-hovered` | color | #ffffff33 | #0b120e24 | `background.inverted.subtle.hovered` | 1 / 0 | ok | État survolé de button.color.contained.inverted.background.default. |
| `--button-color-contained-inverted-background-pressed` | color | #ffffff4d | #080f214f | `background.inverted.subtle.pressed` | 1 / 0 | ok | État pressé de button.color.contained.inverted.background.default. |
| `--button-color-contained-subtle-text-default` | color | #49585b | #b5c1c4 | `text.default.subtle.default` | 1 / 0 | ok | Texte au repos du bouton contained subtle. |
| `--button-color-contained-subtle-background-default` | color | #eaedee | #3f4a4d | `background.neutral.subtle.default` | 1 / 0 | ok | Fond au repos du bouton contained subtle. Même fond que contained neutral, seul le texte diffère. |
| `--button-color-contained-subtle-background-hovered` | color | #d8dedf | #49585b | `background.neutral.subtle.hovered` | 1 / 0 | ok | État survolé de button.color.contained.subtle.background.default. |
| `--button-color-contained-subtle-background-pressed` | color | #b5c1c4 | #596b70 | `background.neutral.subtle.pressed` | 1 / 0 | ok | État pressé de button.color.contained.subtle.background.default. |
| `--button-color-contained-subtlest-text-default` | color | #6f8488 | = | `text.default.subtlest.default` | 1 / 0 | ok | Texte au repos du bouton contained subtlest. |
| `--button-color-contained-subtlest-background-default` | color | #eaedee | #3f4a4d | `background.neutral.subtle.default` | 1 / 0 | ok | Fond au repos du bouton contained subtlest. Même fond que contained neutral, seul le texte diffère. |
| `--button-color-contained-subtlest-background-hovered` | color | #d8dedf | #49585b | `background.neutral.subtle.hovered` | 1 / 0 | ok | État survolé de button.color.contained.subtlest.background.default. |
| `--button-color-contained-subtlest-background-pressed` | color | #b5c1c4 | #596b70 | `background.neutral.subtle.pressed` | 1 / 0 | ok | État pressé de button.color.contained.subtlest.background.default. |
| `--button-color-contained-comete-text-default` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte au repos du bouton contained comete. |
| `--button-color-contained-comete-background-default` | color | #2467d1 | = | `background.comete.primary.bold.default` | 1 / 0 | ok | Fond au repos du bouton contained comete. Texte en button.color.contained.comete.text.default. |
| `--button-color-contained-comete-background-hovered` | color | #2354aa | #2c7ee4 | `background.comete.primary.bold.hovered` | 1 / 0 | ok | État survolé de button.color.contained.comete.background.default. |
| `--button-color-contained-comete-background-pressed` | color | #224986 | #429aef | `background.comete.primary.bold.pressed` | 1 / 0 | ok | État pressé de button.color.contained.comete.background.default. |
| `--button-color-contained-success-text-default` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte au repos du bouton contained success. |
| `--button-color-contained-success-background-default` | color | #00784d | = | `background.success.bold.default` | 1 / 0 | ok | Fond au repos du bouton contained success. Texte en button.color.contained.success.text.default. |
| `--button-color-contained-success-background-hovered` | color | #036240 | #009b60 | `background.success.bold.hovered` | 1 / 0 | ok | État survolé de button.color.contained.success.background.default. |
| `--button-color-contained-success-background-pressed` | color | #245041 | #0abf76 | `background.success.bold.pressed` | 1 / 0 | ok | État pressé de button.color.contained.success.background.default. |
| `--button-color-contained-critical-text-default` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte du bouton contained critical, blanc fixe sur le fond critique dans les deux thèmes. |
| `--button-color-contained-critical-background-default` | color | #e12121 | = | `background.critical.bold.default` | 1 / 0 | ok | Fond au repos du bouton contained critical. Texte en button.color.contained.critical.text.default. |
| `--button-color-contained-critical-background-hovered` | color | #be1717 | #f44040 | `background.critical.bold.hovered` | 1 / 0 | ok | État survolé de button.color.contained.critical.background.default. |
| `--button-color-contained-critical-background-pressed` | color | #9d1717 | #fc6d6d | `background.critical.bold.pressed` | 1 / 0 | ok | État pressé de button.color.contained.critical.background.default. |
| `--button-color-contained-warning-text-default` | color | #252a2c | = | `text.on-light-surface.neutral.boldest.default` | 1 / 0 | ok | Texte au repos du bouton contained warning. |
| `--button-color-contained-warning-background-default` | color | #feb939 | = | `background.warning.bold.default` | 1 / 0 | ok | Fond au repos du bouton contained warning. Texte en button.color.contained.warning.text.default. |
| `--button-color-contained-warning-background-hovered` | color | #fca013 | #ffd672 | `background.warning.bold.hovered` | 1 / 0 | ok | État survolé de button.color.contained.warning.background.default. |
| `--button-color-contained-warning-background-pressed` | color | #f68909 | #ffe8a9 | `background.warning.bold.pressed` | 1 / 0 | ok | État pressé de button.color.contained.warning.background.default. |
| `--button-color-contained-information-text-default` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte au repos du bouton contained information. |
| `--button-color-contained-information-background-default` | color | #0076d8 | = | `background.information.bold.default` | 1 / 0 | ok | Fond au repos du bouton contained information. Texte en button.color.contained.information.text.default. |
| `--button-color-contained-information-background-hovered` | color | #0060b0 | #009bfe | `background.information.bold.hovered` | 1 / 0 | ok | État survolé de button.color.contained.information.background.default. |
| `--button-color-contained-information-background-pressed` | color | #005391 | #26b5ff | `background.information.bold.pressed` | 1 / 0 | ok | État pressé de button.color.contained.information.background.default. |
| `--button-color-contained-brand-background-default` | color | #2467d1 | #2c7ee4 | `background.brand.bold.default` | 1 / 0 | ok | Fond au repos du bouton contained brand. Texte en button.color.contained.brand.text.default. |
| `--button-color-contained-brand-background-hovered` | color | #2354aa | #429aef | `background.brand.bold.hovered` | 1 / 0 | ok | État survolé de button.color.contained.brand.background.default. |
| `--button-color-contained-brand-background-pressed` | color | #224986 | #66b8f4 | `background.brand.bold.pressed` | 1 / 0 | ok | État pressé de button.color.contained.brand.background.default. |
| `--button-color-contained-brand-text-default` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte au repos du bouton contained brand. |
| `--button-color-contained-accent-purple-background-default` | color | #6e5dc6 | = | `background.accent.purple.bold.default` | 1 / 0 | ok | Fond au repos du bouton contained accent-purple. Texte en button.color.contained.accent-purple.text.default. |
| `--button-color-contained-accent-purple-background-hovered` | color | #5e4db2 | #8270db | `background.accent.purple.bold.hovered` | 1 / 0 | ok | État survolé de button.color.contained.accent-purple.background.default. |
| `--button-color-contained-accent-purple-background-pressed` | color | #453d72 | #9897e2 | `background.accent.purple.bold.pressed` | 1 / 0 | ok | État pressé de button.color.contained.accent-purple.background.default. |
| `--button-color-contained-accent-purple-text-default` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte au repos du bouton contained accent-purple. |
| `--button-color-contained-accent-teal-background-default` | color | #1c759e | #1f92bb | `background.accent.teal.bold.default` | 1 / 0 | ok | Fond au repos du bouton contained accent-teal. Texte en button.color.contained.accent-teal.text.default. |
| `--button-color-contained-accent-teal-background-hovered` | color | #1e6080 | #42b2d7 | `background.accent.teal.bold.hovered` | 1 / 0 | ok | État survolé de button.color.contained.accent-teal.background.default. |
| `--button-color-contained-accent-teal-background-pressed` | color | #215069 | #79cee7 | `background.accent.teal.bold.pressed` | 1 / 0 | ok | État pressé de button.color.contained.accent-teal.background.default. |
| `--button-color-contained-accent-teal-text-default` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte au repos du bouton contained accent-teal. |
| `--button-color-contained-accent-turquoise-background-default` | color | #00b7b1 | = | `background.accent.turquoise.bold.default` | 1 / 0 | ok | Fond au repos du bouton contained accent-turquoise. Texte en button.color.contained.accent-turquoise.text.def… |
| `--button-color-contained-accent-turquoise-background-hovered` | color | #00918d | #00e2d5 | `background.accent.turquoise.bold.hovered` | 1 / 0 | ok | État survolé de button.color.contained.accent-turquoise.background.default. |
| `--button-color-contained-accent-turquoise-background-pressed` | color | #007271 | #00ffef | `background.accent.turquoise.bold.pressed` | 1 / 0 | ok | État pressé de button.color.contained.accent-turquoise.background.default. |
| `--button-color-contained-accent-turquoise-text-default` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte au repos du bouton contained accent-turquoise. |
| `--button-color-contained-accent-magenta-background-default` | color | #c63c8a | = | `background.accent.magenta.bold.default` | 1 / 0 | ok | Fond au repos du bouton contained accent-magenta. Texte en button.color.contained.accent-magenta.text.default. |
| `--button-color-contained-accent-magenta-background-hovered` | color | #aa2c6f | #da62ac | `background.accent.magenta.bold.hovered` | 1 / 0 | ok | État survolé de button.color.contained.accent-magenta.background.default. |
| `--button-color-contained-accent-magenta-background-pressed` | color | #8d275d | #e581c1 | `background.accent.magenta.bold.pressed` | 1 / 0 | ok | État pressé de button.color.contained.accent-magenta.background.default. |
| `--button-color-contained-accent-magenta-text-default` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte au repos du bouton contained accent-magenta. |
| `--button-color-contained-accent-blue-grey-background-default` | color | #455d84 | = | `background.accent.blue-grey.bold.default` | 1 / 0 | ok | Fond au repos du bouton contained accent-blue-grey. Texte en button.color.contained.accent-blue-grey.text.def… |
| `--button-color-contained-accent-blue-grey-background-hovered` | color | #384b6c | #58759f | `background.accent.blue-grey.bold.hovered` | 1 / 0 | ok | État survolé de button.color.contained.accent-blue-grey.background.default. |
| `--button-color-contained-accent-blue-grey-background-pressed` | color | #32415a | #7993b7 | `background.accent.blue-grey.bold.pressed` | 1 / 0 | ok | État pressé de button.color.contained.accent-blue-grey.background.default. |
| `--button-color-contained-accent-blue-grey-text-default` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte au repos du bouton contained accent-blue-grey. |
| `--button-color-outlined-neutral-text-default` | color | #252a2c | #f7f8f8 | `text.default.boldest.default` | 1 / 0 | ok | Texte au repos du bouton outlined neutral. |
| `--button-color-outlined-neutral-border-default` | color | #b5c1c4 | #6f8488 | `border.neutral.bold` | 1 / 0 | ok | Bordure au repos du bouton outlined neutral. |
| `--button-color-outlined-neutral-background-hovered` | color | #eaedee | #3f4a4d | `background.neutral.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined neutral au survol. Transparent au repos. |
| `--button-color-outlined-neutral-background-pressed` | color | #d8dedf | #49585b | `background.neutral.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined neutral à l’appui. Transparent au repos. |
| `--button-color-outlined-inverted-text-default` | color | #ffffff | #252a2c | `text.inverted.boldest.default` | 1 / 0 | ok | Texte au repos du bouton outlined inverted. |
| `--button-color-outlined-inverted-border-default` | color | #ffffff | #252a2c | `border.inverted` | 1 / 0 | ok | Bordure au repos du bouton outlined inverted. |
| `--button-color-outlined-inverted-background-hovered` | color | #ffffff1a | #0515240f | `background.inverted.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined inverted au survol. Transparent au repos. |
| `--button-color-outlined-inverted-background-pressed` | color | #ffffff33 | #0b120e24 | `background.inverted.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined inverted à l’appui. Transparent au repos. |
| `--button-color-outlined-subtle-text-default` | color | #49585b | #b5c1c4 | `text.default.subtle.default` | 1 / 0 | ok | Texte au repos du bouton outlined subtle. |
| `--button-color-outlined-subtle-border-default` | color | #b5c1c4 | #6f8488 | `border.neutral.bold` | 1 / 0 | ok | Bordure au repos du bouton outlined subtle. |
| `--button-color-outlined-subtle-background-hovered` | color | #eaedee | #3f4a4d | `background.neutral.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined subtle au survol. Transparent au repos. |
| `--button-color-outlined-subtle-background-pressed` | color | #d8dedf | #49585b | `background.neutral.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined subtle à l’appui. Transparent au repos. |
| `--button-color-outlined-subtlest-text-default` | color | #6f8488 | = | `text.default.subtlest.default` | 1 / 0 | ok | Texte au repos du bouton outlined subtlest. |
| `--button-color-outlined-subtlest-border-default` | color | #eaedee | #3f4a4d | `border.neutral.subtlest` | 1 / 0 | ok | Bordure au repos du bouton outlined subtlest. |
| `--button-color-outlined-subtlest-background-hovered` | color | #eaedee | #3f4a4d | `background.neutral.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined subtlest au survol. Transparent au repos. |
| `--button-color-outlined-subtlest-background-pressed` | color | #d8dedf | #49585b | `background.neutral.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined subtlest à l’appui. Transparent au repos. |
| `--button-color-outlined-comete-text-default` | color | #2467d1 | #66b8f4 | `text.comete.primary.bold.default` | 1 / 0 | ok | Texte au repos du bouton outlined comete. |
| `--button-color-outlined-comete-border-default` | color | #224986 | #dceefd | `border.comete.primary.bold` | 1 / 0 | ok | Bordure au repos du bouton outlined comete. |
| `--button-color-outlined-comete-background-hovered` | color | #c1e3fc | #2354aa | `background.comete.primary.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined comete au survol. Transparent au repos. |
| `--button-color-outlined-comete-background-pressed` | color | #97d2f9 | #2467d1 | `background.comete.primary.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined comete à l’appui. Transparent au repos. |
| `--button-color-outlined-success-text-default` | color | #00784d | #2fd88e | `text.success.bold.default` | 1 / 0 | ok | Texte au repos du bouton outlined success. |
| `--button-color-outlined-success-border-default` | color | #009b60 | #0abf76 | `border.success.bold` | 1 / 0 | ok | Bordure au repos du bouton outlined success. |
| `--button-color-outlined-success-background-hovered` | color | #a4f6ca | #036240 | `background.success.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined success au survol. Transparent au repos. |
| `--button-color-outlined-success-background-pressed` | color | #6aebae | #00784d | `background.success.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined success à l’appui. Transparent au repos. |
| `--button-color-outlined-critical-text-default` | color | #be1717 | #fc6d6d | `text.critical.bold.default` | 1 / 0 | ok | Texte au repos du bouton outlined critical. |
| `--button-color-outlined-critical-border-default` | color | #e12121 | #f44040 | `border.critical.bold` | 1 / 0 | ok | Bordure au repos du bouton outlined critical. |
| `--button-color-outlined-critical-background-hovered` | color | #ffc8c8 | #9d1717 | `background.critical.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined critical au survol. Transparent au repos. |
| `--button-color-outlined-critical-background-pressed` | color | #ffa2a2 | #be1717 | `background.critical.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined critical à l’appui. Transparent au repos. |
| `--button-color-outlined-warning-text-default` | color | #c56509 | #feb939 | `text.warning.bold.default` | 1 / 0 | ok | Texte au repos du bouton outlined warning. |
| `--button-color-outlined-warning-border-default` | color | #f68909 | #fca013 | `border.warning.bold` | 1 / 0 | ok | Bordure au repos du bouton outlined warning. |
| `--button-color-outlined-warning-background-hovered` | color | #ffe8a9 | #9c4f10 | `background.warning.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined warning au survol. Transparent au repos. |
| `--button-color-outlined-warning-background-pressed` | color | #ffd672 | #c56509 | `background.warning.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined warning à l’appui. Transparent au repos. |
| `--button-color-outlined-information-text-default` | color | #0060b0 | #26b5ff | `text.information.bold.default` | 1 / 0 | ok | Texte au repos du bouton outlined information. |
| `--button-color-outlined-information-border-default` | color | #0076d8 | #009bfe | `border.information.bold` | 1 / 0 | ok | Bordure au repos du bouton outlined information. |
| `--button-color-outlined-information-background-hovered` | color | #b4e3ff | #005391 | `background.information.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined information au survol. Transparent au repos. |
| `--button-color-outlined-information-background-pressed` | color | #71cdff | #0060b0 | `background.information.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined information à l’appui. Transparent au repos. |
| `--button-color-outlined-brand-border-default` | color | #224986 | #dceefd | `border.brand.bold` | 1 / 0 | ok | Bordure au repos du bouton outlined brand. |
| `--button-color-outlined-brand-text-default` | color | #2467d1 | #66b8f4 | `text.brand.bold.default` | 1 / 0 | ok | Texte au repos du bouton outlined brand. |
| `--button-color-outlined-brand-background-hovered` | color | #c1e3fc | #2354aa | `background.brand.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined brand au survol. Transparent au repos. |
| `--button-color-outlined-brand-background-pressed` | color | #97d2f9 | #2467d1 | `background.brand.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined brand à l’appui. Transparent au repos. |
| `--button-color-outlined-accent-purple-border-default` | color | #8270db | = | `border.accent.purple.bold` | 1 / 0 | ok | Bordure au repos du bouton outlined accent-purple. |
| `--button-color-outlined-accent-purple-text-default` | color | #5e4db2 | #9897e2 | `text.accent.purple.bold.default` | 1 / 0 | ok | Texte au repos du bouton outlined accent-purple. |
| `--button-color-outlined-accent-purple-background-hovered` | color | #d1d4f4 | #51458e | `background.accent.purple.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined accent-purple au survol. Transparent au repos. |
| `--button-color-outlined-accent-purple-background-pressed` | color | #b5b8ec | #5e4db2 | `background.accent.purple.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined accent-purple à l’appui. Transparent au repos. |
| `--button-color-outlined-accent-teal-border-default` | color | #1f92bb | = | `border.accent.teal.bold` | 1 / 0 | ok | Bordure au repos du bouton outlined accent-teal. |
| `--button-color-outlined-accent-teal-text-default` | color | #1e6080 | #42b2d7 | `text.accent.teal.bold.default` | 1 / 0 | ok | Texte au repos du bouton outlined accent-teal. |
| `--button-color-outlined-accent-teal-background-hovered` | color | #afe3f2 | #215069 | `background.accent.teal.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined accent-teal au survol. Transparent au repos. |
| `--button-color-outlined-accent-teal-background-pressed` | color | #79cee7 | #1e6080 | `background.accent.teal.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined accent-teal à l’appui. Transparent au repos. |
| `--button-color-outlined-accent-turquoise-border-default` | color | #00e2d5 | = | `border.accent.turquoise.bold` | 1 / 0 | ok | Bordure au repos du bouton outlined accent-turquoise. |
| `--button-color-outlined-accent-turquoise-text-default` | color | #00918d | #00ffef | `text.accent.turquoise.bold.default` | 1 / 0 | ok | Texte au repos du bouton outlined accent-turquoise. |
| `--button-color-outlined-accent-turquoise-background-hovered` | color | #81fffb | #007271 | `background.accent.turquoise.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined accent-turquoise au survol. Transparent au repos. |
| `--button-color-outlined-accent-turquoise-background-pressed` | color | #3afff9 | #00918d | `background.accent.turquoise.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined accent-turquoise à l’appui. Transparent au repos. |
| `--button-color-outlined-accent-magenta-border-default` | color | #da62ac | = | `border.accent.magenta.bold` | 1 / 0 | ok | Bordure au repos du bouton outlined accent-magenta. |
| `--button-color-outlined-accent-magenta-text-default` | color | #aa2c6f | #e581c1 | `text.accent.magenta.bold.default` | 1 / 0 | ok | Texte au repos du bouton outlined accent-magenta. |
| `--button-color-outlined-accent-magenta-background-hovered` | color | #f6d4eb | #8d275d | `background.accent.magenta.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined accent-magenta au survol. Transparent au repos. |
| `--button-color-outlined-accent-magenta-background-pressed` | color | #efb2da | #aa2c6f | `background.accent.magenta.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined accent-magenta à l’appui. Transparent au repos. |
| `--button-color-outlined-accent-blue-grey-border-default` | color | #58759f | = | `border.accent.blue-grey.bold` | 1 / 0 | ok | Bordure au repos du bouton outlined accent-blue-grey. |
| `--button-color-outlined-accent-blue-grey-text-default` | color | #384b6c | #7993b7 | `text.accent.blue-grey.bold.default` | 1 / 0 | ok | Texte au repos du bouton outlined accent-blue-grey. |
| `--button-color-outlined-accent-blue-grey-background-hovered` | color | #d1d9e6 | #32415a | `background.accent.blue-grey.subtlest.hovered` | 1 / 0 | ok | Fond du bouton outlined accent-blue-grey au survol. Transparent au repos. |
| `--button-color-outlined-accent-blue-grey-background-pressed` | color | #a8b9d1 | #384b6c | `background.accent.blue-grey.subtlest.pressed` | 1 / 0 | ok | Fond du bouton outlined accent-blue-grey à l’appui. Transparent au repos. |
| `--button-color-subtle-neutral-text-default` | color | #252a2c | #f7f8f8 | `text.default.boldest.default` | 1 / 0 | ok | Texte au repos du bouton subtle neutral. |
| `--button-color-subtle-neutral-background-hovered` | color | #eaedee | #3f4a4d | `background.neutral.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle neutral au survol. Transparent au repos. |
| `--button-color-subtle-neutral-background-pressed` | color | #d8dedf | #49585b | `background.neutral.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle neutral à l’appui. Transparent au repos. |
| `--button-color-subtle-inverted-text-default` | color | #ffffff | #252a2c | `text.inverted.boldest.default` | 1 / 0 | ok | Texte au repos du bouton subtle inverted. |
| `--button-color-subtle-inverted-background-hovered` | color | #ffffff1a | #0515240f | `background.inverted.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle inverted au survol. Transparent au repos. |
| `--button-color-subtle-inverted-background-pressed` | color | #ffffff33 | #0b120e24 | `background.inverted.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle inverted à l’appui. Transparent au repos. |
| `--button-color-subtle-subtle-text-default` | color | #49585b | #b5c1c4 | `text.default.subtle.default` | 1 / 0 | ok | Texte au repos du bouton subtle subtle. |
| `--button-color-subtle-subtle-background-hovered` | color | #eaedee | #3f4a4d | `background.neutral.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle subtle au survol. Transparent au repos. |
| `--button-color-subtle-subtle-background-pressed` | color | #d8dedf | #49585b | `background.neutral.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle subtle à l’appui. Transparent au repos. |
| `--button-color-subtle-subtlest-text-default` | color | #6f8488 | = | `text.default.subtlest.default` | 1 / 0 | ok | Texte au repos du bouton subtle subtlest. |
| `--button-color-subtle-subtlest-background-hovered` | color | #eaedee | #3f4a4d | `background.neutral.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle subtlest au survol. Transparent au repos. |
| `--button-color-subtle-subtlest-background-pressed` | color | #d8dedf | #49585b | `background.neutral.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle subtlest à l’appui. Transparent au repos. |
| `--button-color-subtle-comete-text-default` | color | #2467d1 | #66b8f4 | `text.comete.primary.bold.default` | 1 / 0 | ok | Texte au repos du bouton subtle comete. |
| `--button-color-subtle-comete-background-hovered` | color | #c1e3fc | #2354aa | `background.comete.primary.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle comete au survol. Transparent au repos. |
| `--button-color-subtle-comete-background-pressed` | color | #97d2f9 | #2467d1 | `background.comete.primary.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle comete à l’appui. Transparent au repos. |
| `--button-color-subtle-success-text-default` | color | #00784d | #2fd88e | `text.success.bold.default` | 1 / 0 | ok | Texte au repos du bouton subtle success. |
| `--button-color-subtle-success-background-hovered` | color | #a4f6ca | #036240 | `background.success.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle success au survol. Transparent au repos. |
| `--button-color-subtle-success-background-pressed` | color | #6aebae | #00784d | `background.success.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle success à l’appui. Transparent au repos. |
| `--button-color-subtle-critical-text-default` | color | #be1717 | #fc6d6d | `text.critical.bold.default` | 1 / 0 | ok | Texte au repos du bouton subtle critical. |
| `--button-color-subtle-critical-background-hovered` | color | #ffc8c8 | #9d1717 | `background.critical.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle critical au survol. Transparent au repos. |
| `--button-color-subtle-critical-background-pressed` | color | #ffa2a2 | #be1717 | `background.critical.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle critical à l’appui. Transparent au repos. |
| `--button-color-subtle-warning-text-default` | color | #c56509 | #feb939 | `text.warning.bold.default` | 1 / 0 | ok | Texte au repos du bouton subtle warning. |
| `--button-color-subtle-warning-background-hovered` | color | #ffe8a9 | #9c4f10 | `background.warning.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle warning au survol. Transparent au repos. |
| `--button-color-subtle-warning-background-pressed` | color | #ffd672 | #c56509 | `background.warning.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle warning à l’appui. Transparent au repos. |
| `--button-color-subtle-information-text-default` | color | #0060b0 | #26b5ff | `text.information.bold.default` | 1 / 0 | ok | Texte au repos du bouton subtle information. |
| `--button-color-subtle-information-background-hovered` | color | #b4e3ff | #005391 | `background.information.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle information au survol. Transparent au repos. |
| `--button-color-subtle-information-background-pressed` | color | #71cdff | #0060b0 | `background.information.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle information à l’appui. Transparent au repos. |
| `--button-color-subtle-brand-text-default` | color | #2467d1 | #66b8f4 | `text.brand.bold.default` | 1 / 0 | ok | Texte au repos du bouton subtle brand. |
| `--button-color-subtle-brand-background-hovered` | color | #c1e3fc | #2354aa | `background.brand.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle brand au survol. Transparent au repos. |
| `--button-color-subtle-brand-background-pressed` | color | #97d2f9 | #2467d1 | `background.brand.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle brand à l’appui. Transparent au repos. |
| `--button-color-subtle-accent-purple-text-default` | color | #5e4db2 | #9897e2 | `text.accent.purple.bold.default` | 1 / 0 | ok | Texte au repos du bouton subtle accent-purple. |
| `--button-color-subtle-accent-purple-background-hovered` | color | #d1d4f4 | #51458e | `background.accent.purple.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle accent-purple au survol. Transparent au repos. |
| `--button-color-subtle-accent-purple-background-pressed` | color | #b5b8ec | #5e4db2 | `background.accent.purple.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle accent-purple à l’appui. Transparent au repos. |
| `--button-color-subtle-accent-teal-text-default` | color | #1e6080 | #42b2d7 | `text.accent.teal.bold.default` | 1 / 0 | ok | Texte au repos du bouton subtle accent-teal. |
| `--button-color-subtle-accent-teal-background-hovered` | color | #afe3f2 | #215069 | `background.accent.teal.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle accent-teal au survol. Transparent au repos. |
| `--button-color-subtle-accent-teal-background-pressed` | color | #79cee7 | #1e6080 | `background.accent.teal.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle accent-teal à l’appui. Transparent au repos. |
| `--button-color-subtle-accent-turquoise-text-default` | color | #00918d | #00ffef | `text.accent.turquoise.bold.default` | 1 / 0 | ok | Texte au repos du bouton subtle accent-turquoise. |
| `--button-color-subtle-accent-turquoise-background-hovered` | color | #81fffb | #007271 | `background.accent.turquoise.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle accent-turquoise au survol. Transparent au repos. |
| `--button-color-subtle-accent-turquoise-background-pressed` | color | #3afff9 | #00918d | `background.accent.turquoise.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle accent-turquoise à l’appui. Transparent au repos. |
| `--button-color-subtle-accent-magenta-text-default` | color | #aa2c6f | #e581c1 | `text.accent.magenta.bold.default` | 1 / 0 | ok | Texte au repos du bouton subtle accent-magenta. |
| `--button-color-subtle-accent-magenta-background-hovered` | color | #f6d4eb | #8d275d | `background.accent.magenta.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle accent-magenta au survol. Transparent au repos. |
| `--button-color-subtle-accent-magenta-background-pressed` | color | #efb2da | #aa2c6f | `background.accent.magenta.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle accent-magenta à l’appui. Transparent au repos. |
| `--button-color-subtle-accent-blue-grey-text-default` | color | #384b6c | #7993b7 | `text.accent.blue-grey.bold.default` | 1 / 0 | ok | Texte au repos du bouton subtle accent-blue-grey. |
| `--button-color-subtle-accent-blue-grey-background-hovered` | color | #d1d9e6 | #32415a | `background.accent.blue-grey.subtlest.hovered` | 1 / 0 | ok | Fond du bouton subtle accent-blue-grey au survol. Transparent au repos. |
| `--button-color-subtle-accent-blue-grey-background-pressed` | color | #a8b9d1 | #384b6c | `background.accent.blue-grey.subtlest.pressed` | 1 / 0 | ok | Fond du bouton subtle accent-blue-grey à l’appui. Transparent au repos. |
| `--button-color-link-neutral-text-default` | color | #252a2c | #f7f8f8 | `text.default.boldest.default` | 1 / 0 | ok | Texte au repos du bouton link neutral. |
| `--button-color-link-neutral-text-hovered` | color | #374043 | #eaedee | `text.default.boldest.hovered` | 1 / 0 | ok | État survolé de button.color.link.neutral.text.default. |
| `--button-color-link-neutral-text-pressed` | color | #3f4a4d | #d8dedf | `text.default.boldest.pressed` | 1 / 0 | ok | État pressé de button.color.link.neutral.text.default. |
| `--button-color-link-inverted-text-default` | color | #ffffff | #252a2c | `text.inverted.boldest.default` | 1 / 0 | ok | Texte au repos du bouton link inverted. |
| `--button-color-link-inverted-text-hovered` | color | #ffffffcc | #3f4a4d | `text.inverted.boldest.hovered` | 1 / 0 | ok | État survolé de button.color.link.inverted.text.default. |
| `--button-color-link-inverted-text-pressed` | color | #ffffffb3 | #49585b | `text.inverted.boldest.pressed` | 1 / 0 | ok | État pressé de button.color.link.inverted.text.default. |
| `--button-color-link-comete-text-default` | color | #2467d1 | #66b8f4 | `text.comete.primary.bold.default` | 1 / 0 | ok | Texte au repos du bouton link comete. |
| `--button-color-link-comete-text-hovered` | color | #2354aa | #97d2f9 | `text.comete.primary.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link.comete.text.default. |
| `--button-color-link-comete-text-pressed` | color | #224986 | #c1e3fc | `text.comete.primary.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link.comete.text.default. |
| `--button-color-link-success-text-default` | color | #00784d | #2fd88e | `text.success.bold.default` | 1 / 0 | ok | Texte au repos du bouton link success. |
| `--button-color-link-success-text-hovered` | color | #036240 | #6aebae | `text.success.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link.success.text.default. |
| `--button-color-link-success-text-pressed` | color | #245041 | #a4f6ca | `text.success.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link.success.text.default. |
| `--button-color-link-critical-text-default` | color | #be1717 | #fc6d6d | `text.critical.bold.default` | 1 / 0 | ok | Texte au repos du bouton link critical. |
| `--button-color-link-critical-text-hovered` | color | #9d1717 | #ffa2a2 | `text.critical.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link.critical.text.default. |
| `--button-color-link-critical-text-pressed` | color | #821a1a | #ffc8c8 | `text.critical.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link.critical.text.default. |
| `--button-color-link-warning-text-default` | color | #c56509 | #feb939 | `text.warning.bold.default` | 1 / 0 | ok | Texte au repos du bouton link warning. |
| `--button-color-link-warning-text-hovered` | color | #9c4f10 | #ffd672 | `text.warning.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link.warning.text.default. |
| `--button-color-link-warning-text-pressed` | color | #7e4210 | #ffe8a9 | `text.warning.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link.warning.text.default. |
| `--button-color-link-information-text-default` | color | #0060b0 | #26b5ff | `text.information.bold.default` | 1 / 0 | ok | Texte au repos du bouton link information. |
| `--button-color-link-information-text-hovered` | color | #005391 | #71cdff | `text.information.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link.information.text.default. |
| `--button-color-link-information-text-pressed` | color | #034477 | #b4e3ff | `text.information.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link.information.text.default. |
| `--button-color-link-subtle-text-default` | color | #49585b | #b5c1c4 | `text.default.subtle.default` | 1 / 0 | ok | Texte au repos du bouton link subtle. |
| `--button-color-link-subtle-text-hovered` | color | #3f4a4d | #d8dedf | `text.default.subtle.hovered` | 1 / 0 | ok | État survolé de button.color.link.subtle.text.default. |
| `--button-color-link-subtle-text-pressed` | color | #374043 | #eaedee | `text.default.subtle.pressed` | 1 / 0 | ok | État pressé de button.color.link.subtle.text.default. |
| `--button-color-link-subtlest-text-default` | color | #6f8488 | = | `text.default.subtlest.default` | 1 / 0 | ok | Texte au repos du bouton link subtlest. |
| `--button-color-link-subtlest-text-hovered` | color | #596b70 | #8d9fa3 | `text.default.subtlest.hovered` | 1 / 0 | ok | État survolé de button.color.link.subtlest.text.default. |
| `--button-color-link-subtlest-text-pressed` | color | #49585b | #b5c1c4 | `text.default.subtlest.pressed` | 1 / 0 | ok | État pressé de button.color.link.subtlest.text.default. |
| `--button-color-link-brand-text-default` | color | #2467d1 | #66b8f4 | `text.brand.bold.default` | 1 / 0 | ok | Texte au repos du bouton link brand. |
| `--button-color-link-brand-text-hovered` | color | #2354aa | #97d2f9 | `text.brand.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link.brand.text.default. |
| `--button-color-link-brand-text-pressed` | color | #224986 | #c1e3fc | `text.brand.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link.brand.text.default. |
| `--button-color-link-accent-purple-text-default` | color | #5e4db2 | #9897e2 | `text.accent.purple.bold.default` | 1 / 0 | ok | Texte au repos du bouton link accent-purple. |
| `--button-color-link-accent-purple-text-hovered` | color | #51458e | #b5b8ec | `text.accent.purple.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link.accent-purple.text.default. |
| `--button-color-link-accent-purple-text-pressed` | color | #453d72 | #d1d4f4 | `text.accent.purple.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link.accent-purple.text.default. |
| `--button-color-link-accent-teal-text-default` | color | #1e6080 | #42b2d7 | `text.accent.teal.bold.default` | 1 / 0 | ok | Texte au repos du bouton link accent-teal. |
| `--button-color-link-accent-teal-text-hovered` | color | #215069 | #79cee7 | `text.accent.teal.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link.accent-teal.text.default. |
| `--button-color-link-accent-teal-text-pressed` | color | #1f435a | #afe3f2 | `text.accent.teal.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link.accent-teal.text.default. |
| `--button-color-link-accent-turquoise-text-default` | color | #00918d | #00ffef | `text.accent.turquoise.bold.default` | 1 / 0 | ok | Texte au repos du bouton link accent-turquoise. |
| `--button-color-link-accent-turquoise-text-hovered` | color | #007271 | #3afff9 | `text.accent.turquoise.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link.accent-turquoise.text.default. |
| `--button-color-link-accent-turquoise-text-pressed` | color | #045d5d | #81fffb | `text.accent.turquoise.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link.accent-turquoise.text.default. |
| `--button-color-link-accent-magenta-text-default` | color | #aa2c6f | #e581c1 | `text.accent.magenta.bold.default` | 1 / 0 | ok | Texte au repos du bouton link accent-magenta. |
| `--button-color-link-accent-magenta-text-hovered` | color | #8d275d | #efb2da | `text.accent.magenta.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link.accent-magenta.text.default. |
| `--button-color-link-accent-magenta-text-pressed` | color | #762550 | #f6d4eb | `text.accent.magenta.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link.accent-magenta.text.default. |
| `--button-color-link-accent-blue-grey-text-default` | color | #384b6c | #7993b7 | `text.accent.blue-grey.bold.default` | 1 / 0 | ok | Texte au repos du bouton link accent-blue-grey. |
| `--button-color-link-accent-blue-grey-text-hovered` | color | #32415a | #a8b9d1 | `text.accent.blue-grey.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link.accent-blue-grey.text.default. |
| `--button-color-link-accent-blue-grey-text-pressed` | color | #2c374b | #d1d9e6 | `text.accent.blue-grey.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link.accent-blue-grey.text.default. |
| `--button-color-link-subtle-neutral-text-default` | color | #252a2c | #f7f8f8 | `text.default.boldest.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle neutral. |
| `--button-color-link-subtle-neutral-text-hovered` | color | #3f4a4d | #d8dedf | `text.default.subtle.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.neutral.text.default. |
| `--button-color-link-subtle-neutral-text-pressed` | color | #3f4a4d | #d8dedf | `text.default.boldest.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.neutral.text.default. |
| `--button-color-link-subtle-inverted-text-default` | color | #ffffff | #252a2c | `text.inverted.boldest.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle inverted. |
| `--button-color-link-subtle-inverted-text-hovered` | color | #ffffffcc | #3f4a4d | `text.inverted.boldest.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.inverted.text.default. |
| `--button-color-link-subtle-inverted-text-pressed` | color | #ffffffb3 | #49585b | `text.inverted.boldest.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.inverted.text.default. |
| `--button-color-link-subtle-comete-text-default` | color | #2467d1 | #66b8f4 | `text.comete.primary.bold.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle comete. |
| `--button-color-link-subtle-comete-text-hovered` | color | #2354aa | #97d2f9 | `text.comete.primary.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.comete.text.default. |
| `--button-color-link-subtle-comete-text-pressed` | color | #224986 | #c1e3fc | `text.comete.primary.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.comete.text.default. |
| `--button-color-link-subtle-success-text-default` | color | #00784d | #2fd88e | `text.success.bold.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle success. |
| `--button-color-link-subtle-success-text-hovered` | color | #036240 | #6aebae | `text.success.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.success.text.default. |
| `--button-color-link-subtle-success-text-pressed` | color | #245041 | #a4f6ca | `text.success.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.success.text.default. |
| `--button-color-link-subtle-critical-text-default` | color | #be1717 | #fc6d6d | `text.critical.bold.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle critical. |
| `--button-color-link-subtle-critical-text-hovered` | color | #9d1717 | #ffa2a2 | `text.critical.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.critical.text.default. |
| `--button-color-link-subtle-critical-text-pressed` | color | #821a1a | #ffc8c8 | `text.critical.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.critical.text.default. |
| `--button-color-link-subtle-warning-text-default` | color | #c56509 | #feb939 | `text.warning.bold.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle warning. |
| `--button-color-link-subtle-warning-text-hovered` | color | #9c4f10 | #ffd672 | `text.warning.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.warning.text.default. |
| `--button-color-link-subtle-warning-text-pressed` | color | #7e4210 | #ffe8a9 | `text.warning.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.warning.text.default. |
| `--button-color-link-subtle-information-text-default` | color | #0060b0 | #26b5ff | `text.information.bold.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle information. |
| `--button-color-link-subtle-information-text-hovered` | color | #005391 | #71cdff | `text.information.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.information.text.default. |
| `--button-color-link-subtle-information-text-pressed` | color | #034477 | #b4e3ff | `text.information.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.information.text.default. |
| `--button-color-link-subtle-subtle-text-default` | color | #49585b | #b5c1c4 | `text.default.subtle.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle subtle. |
| `--button-color-link-subtle-subtle-text-hovered` | color | #3f4a4d | #d8dedf | `text.default.subtle.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.subtle.text.default. |
| `--button-color-link-subtle-subtle-text-pressed` | color | #374043 | #eaedee | `text.default.subtle.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.subtle.text.default. |
| `--button-color-link-subtle-subtlest-text-default` | color | #6f8488 | = | `text.default.subtlest.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle subtlest. |
| `--button-color-link-subtle-subtlest-text-hovered` | color | #596b70 | #8d9fa3 | `text.default.subtlest.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.subtlest.text.default. |
| `--button-color-link-subtle-subtlest-text-pressed` | color | #49585b | #b5c1c4 | `text.default.subtlest.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.subtlest.text.default. |
| `--button-color-link-subtle-brand-text-default` | color | #2467d1 | #66b8f4 | `text.brand.bold.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle brand. |
| `--button-color-link-subtle-brand-text-hovered` | color | #2354aa | #97d2f9 | `text.brand.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.brand.text.default. |
| `--button-color-link-subtle-brand-text-pressed` | color | #224986 | #c1e3fc | `text.brand.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.brand.text.default. |
| `--button-color-link-subtle-accent-purple-text-default` | color | #5e4db2 | #9897e2 | `text.accent.purple.bold.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle accent-purple. |
| `--button-color-link-subtle-accent-purple-text-hovered` | color | #51458e | #b5b8ec | `text.accent.purple.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.accent-purple.text.default. |
| `--button-color-link-subtle-accent-purple-text-pressed` | color | #453d72 | #d1d4f4 | `text.accent.purple.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.accent-purple.text.default. |
| `--button-color-link-subtle-accent-teal-text-default` | color | #1e6080 | #42b2d7 | `text.accent.teal.bold.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle accent-teal. |
| `--button-color-link-subtle-accent-teal-text-hovered` | color | #215069 | #79cee7 | `text.accent.teal.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.accent-teal.text.default. |
| `--button-color-link-subtle-accent-teal-text-pressed` | color | #1f435a | #afe3f2 | `text.accent.teal.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.accent-teal.text.default. |
| `--button-color-link-subtle-accent-turquoise-text-default` | color | #00918d | #00ffef | `text.accent.turquoise.bold.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle accent-turquoise. |
| `--button-color-link-subtle-accent-turquoise-text-hovered` | color | #007271 | #3afff9 | `text.accent.turquoise.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.accent-turquoise.text.default. |
| `--button-color-link-subtle-accent-turquoise-text-pressed` | color | #045d5d | #81fffb | `text.accent.turquoise.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.accent-turquoise.text.default. |
| `--button-color-link-subtle-accent-magenta-text-default` | color | #aa2c6f | #e581c1 | `text.accent.magenta.bold.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle accent-magenta. |
| `--button-color-link-subtle-accent-magenta-text-hovered` | color | #8d275d | #efb2da | `text.accent.magenta.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.accent-magenta.text.default. |
| `--button-color-link-subtle-accent-magenta-text-pressed` | color | #762550 | #f6d4eb | `text.accent.magenta.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.accent-magenta.text.default. |
| `--button-color-link-subtle-accent-blue-grey-text-default` | color | #384b6c | #7993b7 | `text.accent.blue-grey.bold.default` | 1 / 0 | ok | Texte au repos du bouton link-subtle accent-blue-grey. |
| `--button-color-link-subtle-accent-blue-grey-text-hovered` | color | #32415a | #a8b9d1 | `text.accent.blue-grey.bold.hovered` | 1 / 0 | ok | État survolé de button.color.link-subtle.accent-blue-grey.text.default. |
| `--button-color-link-subtle-accent-blue-grey-text-pressed` | color | #2c374b | #d1d9e6 | `text.accent.blue-grey.bold.pressed` | 1 / 0 | ok | État pressé de button.color.link-subtle.accent-blue-grey.text.default. |
| `--button-color-selected-background-default` | color | #dceefd | #1e3661 | `background.selected.subtle.default` | 1 / 0 | ok | Fond d’un bouton sélectionné (toggle). Texte en button.color.selected.text.default. |
| `--button-color-selected-background-hovered` | color | #c1e3fc | #224986 | `background.selected.subtle.hovered` | 1 / 0 | ok | État survolé de button.color.selected.background.default. |
| `--button-color-selected-background-pressed` | color | #97d2f9 | #2354aa | `background.selected.subtle.pressed` | 1 / 0 | ok | État pressé de button.color.selected.background.default. |
| `--button-color-selected-text-default` | color | #2354aa | #c1e3fc | `text.selected.default` | 3 / 0 | ok | Texte d’un bouton sélectionné (toggle), sur button.color.selected.background.default. |
| `--button-color-focus-border` | color | #429aef | #66b8f4 | `border.focused.default` | 1 / 0 | ok | Anneau de focus clavier du bouton. Sur fond bold ou inversé, utiliser button.color.focus.border-inverted. |
| `--button-color-focus-border-inverted` | color | #dceefd | #224986 | `border.focused.inverted` | 1 / 0 | ok | Anneau de focus du Button inverted, lisible sur surface.inverted. |
| `--button-size-compact-height` | dimension | 24px | = | `Control.Height.Compact` | 2 / 0 | ok | Hauteur du bouton en densité compact. |
| `--button-size-compact-icon` | dimension | 16px | = | `Control.Icon.Compact` | 1 / 0 | ok | Taille de l’icône du bouton en densité compact. |
| `--button-size-default-height` | dimension | 32px | = | `Control.Height.Default` | 4 / 0 | ok | Hauteur du bouton en densité default. |
| `--button-size-default-icon` | dimension | 24px | = | `Control.Icon.Default` | 1 / 0 | ok | Taille de l’icône du bouton en densité default. |
| `--button-size-touch-height` | dimension | 48px | = | `Control.Height.Touch` | 2 / 0 | ok | Hauteur du bouton en densité touch. |
| `--button-size-touch-icon` | dimension | 32px | = | `Control.Icon.Touch` | 1 / 0 | ok | Taille de l’icône du bouton en densité touch. |
| `--button-spacing-compact-gap` | dimension | 4px | = | `Space050` | 1 / 0 | ok | Espace entre l’icône et le libellé du bouton en densité compact. |
| `--button-spacing-compact-padding-x` | dimension | 4px | = | `Control.PaddingX.Compact` | 1 / 0 | ok | Marge intérieure horizontale du bouton en densité compact. |
| `--button-spacing-default-gap` | dimension | 4px | = | `Space050` | 2 / 0 | ok | Espace entre l’icône et le libellé du bouton en densité default. |
| `--button-spacing-default-padding-x` | dimension | 8px | = | `Control.PaddingX.Default` | 1 / 0 | ok | Marge intérieure horizontale du bouton en densité default. |
| `--button-spacing-default-padding-y` | dimension | 4px | = | `Space050` | 1 / 0 | ok | Marge intérieure verticale du bouton en densité default. |
| `--button-spacing-touch-gap` | dimension | 4px | = | `Space050` | 1 / 0 | ok | Espace entre l’icône et le libellé du bouton en densité touch. |
| `--button-spacing-touch-padding-x` | dimension | 16px | = | `Control.PaddingX.Touch` | 1 / 0 | ok | Marge intérieure horizontale du bouton en densité touch. |
| `--button-spacing-touch-padding-y` | dimension | 8px | = | `Space100` | 1 / 0 | ok | Marge intérieure verticale du bouton en densité touch. |
| `--button-radius-compact` | dimension | 4px | = | `Control.Radius.Compact` | 2 / 0 | ok | Rayon des coins du bouton en densité compact. |
| `--button-radius-default` | dimension | 6px | = | `Control.Radius.Default` | 3 / 0 | ok | Rayon des coins du bouton en densité default. |
| `--button-radius-touch` | dimension | 8px | = | `Control.Radius.Touch` | 2 / 0 | ok | Rayon des coins du bouton en densité touch. |
| `--button-opacity-disabled` | number | 0.38 | = | `opacity.disabled` | 1 / 0 | ok | Opacité du bouton désactivé (couleur conservée, estompée) |
| `--card-border-width-default` | dimension | 1px | = | `border-width.default` | 2 / 0 | ok | Épaisseur de la bordure de la carte outlined. |
| `--card-border-width-selected` | dimension | 2px | = | `border-width.selected` | 1 / 0 | ok | Épaisseur de la bordure d’une carte sélectionnée. À combiner avec card.color.border.selected. |
| `--card-color-bold-neutral-background-default` | color | #49585b | #596b70 | `background.neutral.bold.default` | 1 / 0 | ok | Fond de la carte bold neutral au repos. Texte en card.color.bold.neutral.text. |
| `--card-color-bold-neutral-background-hovered` | color | #3f4a4d | #6f8488 | `background.neutral.bold.hovered` | 1 / 0 | ok | État survolé de card.color.bold.neutral.background.default. |
| `--card-color-bold-neutral-background-pressed` | color | #374043 | #8d9fa3 | `background.neutral.bold.pressed` | 1 / 0 | ok | État pressé de card.color.bold.neutral.background.default. |
| `--card-color-bold-neutral-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icônes posées sur la carte bold neutral, dans les deux thèmes. |
| `--card-color-bold-neutral-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte posé sur la carte bold neutral, dans les deux thèmes. |
| `--card-color-bold-comete-background-default` | color | #2467d1 | = | `background.comete.primary.bold.default` | 1 / 0 | ok | Fond de la carte bold comete au repos. Texte en card.color.bold.comete.text. |
| `--card-color-bold-comete-background-hovered` | color | #2354aa | #2c7ee4 | `background.comete.primary.bold.hovered` | 1 / 0 | ok | État survolé de card.color.bold.comete.background.default. |
| `--card-color-bold-comete-background-pressed` | color | #224986 | #429aef | `background.comete.primary.bold.pressed` | 1 / 0 | ok | État pressé de card.color.bold.comete.background.default. |
| `--card-color-bold-comete-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icônes posées sur la carte bold comete, dans les deux thèmes. |
| `--card-color-bold-comete-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte posé sur la carte bold comete, dans les deux thèmes. |
| `--card-color-bold-brand-background-default` | color | #2467d1 | #2c7ee4 | `background.brand.bold.default` | 1 / 0 | ok | Fond de la carte bold brand au repos. Texte en card.color.bold.brand.text. |
| `--card-color-bold-brand-background-hovered` | color | #2354aa | #429aef | `background.brand.bold.hovered` | 1 / 0 | ok | État survolé de card.color.bold.brand.background.default. |
| `--card-color-bold-brand-background-pressed` | color | #224986 | #66b8f4 | `background.brand.bold.pressed` | 1 / 0 | ok | État pressé de card.color.bold.brand.background.default. |
| `--card-color-bold-brand-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icônes posées sur la carte bold brand, dans les deux thèmes. |
| `--card-color-bold-brand-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte posé sur la carte bold brand, dans les deux thèmes. |
| `--card-color-bold-success-background-default` | color | #00784d | = | `background.success.bold.default` | 1 / 0 | ok | Fond de la carte bold success au repos. Texte en card.color.bold.success.text. |
| `--card-color-bold-success-background-hovered` | color | #036240 | #009b60 | `background.success.bold.hovered` | 1 / 0 | ok | État survolé de card.color.bold.success.background.default. |
| `--card-color-bold-success-background-pressed` | color | #245041 | #0abf76 | `background.success.bold.pressed` | 1 / 0 | ok | État pressé de card.color.bold.success.background.default. |
| `--card-color-bold-success-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icônes posées sur la carte bold success, dans les deux thèmes. |
| `--card-color-bold-success-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte posé sur la carte bold success, dans les deux thèmes. |
| `--card-color-bold-warning-background-default` | color | #feb939 | = | `background.warning.bold.default` | 1 / 0 | ok | Fond de la carte bold warning au repos. Texte en card.color.bold.warning.text. |
| `--card-color-bold-warning-background-hovered` | color | #fca013 | #ffd672 | `background.warning.bold.hovered` | 1 / 0 | ok | État survolé de card.color.bold.warning.background.default. |
| `--card-color-bold-warning-background-pressed` | color | #f68909 | #ffe8a9 | `background.warning.bold.pressed` | 1 / 0 | ok | État pressé de card.color.bold.warning.background.default. |
| `--card-color-bold-warning-icon` | color | #252a2c | = | `icon.on-light-surface.$root` | 1 / 0 | ok | Icônes posées sur la carte bold warning, dans les deux thèmes. |
| `--card-color-bold-warning-text` | color | #252a2c | = | `text.on-light-surface.neutral.boldest.default` | 1 / 0 | ok | Texte posé sur la carte bold warning, dans les deux thèmes. |
| `--card-color-bold-critical-background-default` | color | #e12121 | = | `background.critical.bold.default` | 1 / 0 | ok | Fond de la carte bold critical au repos. Texte en card.color.bold.critical.text. |
| `--card-color-bold-critical-background-hovered` | color | #be1717 | #f44040 | `background.critical.bold.hovered` | 1 / 0 | ok | État survolé de card.color.bold.critical.background.default. |
| `--card-color-bold-critical-background-pressed` | color | #9d1717 | #fc6d6d | `background.critical.bold.pressed` | 1 / 0 | ok | État pressé de card.color.bold.critical.background.default. |
| `--card-color-bold-critical-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icônes posées sur la carte bold critical, dans les deux thèmes. |
| `--card-color-bold-critical-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte posé sur la carte bold critical, dans les deux thèmes. |
| `--card-color-bold-information-background-default` | color | #0076d8 | = | `background.information.bold.default` | 1 / 0 | ok | Fond de la carte bold information au repos. Texte en card.color.bold.information.text. |
| `--card-color-bold-information-background-hovered` | color | #0060b0 | #009bfe | `background.information.bold.hovered` | 1 / 0 | ok | État survolé de card.color.bold.information.background.default. |
| `--card-color-bold-information-background-pressed` | color | #005391 | #26b5ff | `background.information.bold.pressed` | 1 / 0 | ok | État pressé de card.color.bold.information.background.default. |
| `--card-color-bold-information-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icônes posées sur la carte bold information, dans les deux thèmes. |
| `--card-color-bold-information-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte posé sur la carte bold information, dans les deux thèmes. |
| `--card-color-bold-accent-purple-background-default` | color | #6e5dc6 | = | `background.accent.purple.bold.default` | 1 / 0 | ok | Fond de la carte bold accent purple au repos. Texte en card.color.bold.accent.purple.text. |
| `--card-color-bold-accent-purple-background-hovered` | color | #5e4db2 | #8270db | `background.accent.purple.bold.hovered` | 1 / 0 | ok | État survolé de card.color.bold.accent.purple.background.default. |
| `--card-color-bold-accent-purple-background-pressed` | color | #453d72 | #9897e2 | `background.accent.purple.bold.pressed` | 1 / 0 | ok | État pressé de card.color.bold.accent.purple.background.default. |
| `--card-color-bold-accent-purple-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icônes posées sur la carte bold accent purple, dans les deux thèmes. |
| `--card-color-bold-accent-purple-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte posé sur la carte bold accent purple, dans les deux thèmes. |
| `--card-color-bold-accent-teal-background-default` | color | #1c759e | #1f92bb | `background.accent.teal.bold.default` | 1 / 0 | ok | Fond de la carte bold accent teal au repos. Texte en card.color.bold.accent.teal.text. |
| `--card-color-bold-accent-teal-background-hovered` | color | #1e6080 | #42b2d7 | `background.accent.teal.bold.hovered` | 1 / 0 | ok | État survolé de card.color.bold.accent.teal.background.default. |
| `--card-color-bold-accent-teal-background-pressed` | color | #215069 | #79cee7 | `background.accent.teal.bold.pressed` | 1 / 0 | ok | État pressé de card.color.bold.accent.teal.background.default. |
| `--card-color-bold-accent-teal-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icônes posées sur la carte bold accent teal, dans les deux thèmes. |
| `--card-color-bold-accent-teal-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte posé sur la carte bold accent teal, dans les deux thèmes. |
| `--card-color-bold-accent-turquoise-background-default` | color | #00b7b1 | = | `background.accent.turquoise.bold.default` | 1 / 0 | ok | Fond de la carte bold accent turquoise au repos. Texte en card.color.bold.accent.turquoise.text. |
| `--card-color-bold-accent-turquoise-background-hovered` | color | #00918d | #00e2d5 | `background.accent.turquoise.bold.hovered` | 1 / 0 | ok | État survolé de card.color.bold.accent.turquoise.background.default. |
| `--card-color-bold-accent-turquoise-background-pressed` | color | #007271 | #00ffef | `background.accent.turquoise.bold.pressed` | 1 / 0 | ok | État pressé de card.color.bold.accent.turquoise.background.default. |
| `--card-color-bold-accent-turquoise-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icônes posées sur la carte bold accent turquoise, dans les deux thèmes. |
| `--card-color-bold-accent-turquoise-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte posé sur la carte bold accent turquoise, dans les deux thèmes. |
| `--card-color-bold-accent-magenta-background-default` | color | #c63c8a | = | `background.accent.magenta.bold.default` | 1 / 0 | ok | Fond de la carte bold accent magenta au repos. Texte en card.color.bold.accent.magenta.text. |
| `--card-color-bold-accent-magenta-background-hovered` | color | #aa2c6f | #da62ac | `background.accent.magenta.bold.hovered` | 1 / 0 | ok | État survolé de card.color.bold.accent.magenta.background.default. |
| `--card-color-bold-accent-magenta-background-pressed` | color | #8d275d | #e581c1 | `background.accent.magenta.bold.pressed` | 1 / 0 | ok | État pressé de card.color.bold.accent.magenta.background.default. |
| `--card-color-bold-accent-magenta-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icônes posées sur la carte bold accent magenta, dans les deux thèmes. |
| `--card-color-bold-accent-magenta-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte posé sur la carte bold accent magenta, dans les deux thèmes. |
| `--card-color-bold-accent-blue-grey-background-default` | color | #455d84 | = | `background.accent.blue-grey.bold.default` | 1 / 0 | ok | Fond de la carte bold accent blue-grey au repos. Texte en card.color.bold.accent.blue-grey.text. |
| `--card-color-bold-accent-blue-grey-background-hovered` | color | #384b6c | #58759f | `background.accent.blue-grey.bold.hovered` | 1 / 0 | ok | État survolé de card.color.bold.accent.blue-grey.background.default. |
| `--card-color-bold-accent-blue-grey-background-pressed` | color | #32415a | #7993b7 | `background.accent.blue-grey.bold.pressed` | 1 / 0 | ok | État pressé de card.color.bold.accent.blue-grey.background.default. |
| `--card-color-bold-accent-blue-grey-icon` | color | #ffffff | = | `icon.on-dark-surface.$root` | 1 / 0 | ok | Icônes posées sur la carte bold accent blue-grey, dans les deux thèmes. |
| `--card-color-bold-accent-blue-grey-text` | color | #ffffff | = | `text.on-dark-surface.neutral.boldest.default` | 1 / 0 | ok | Texte posé sur la carte bold accent blue-grey, dans les deux thèmes. |
| `--card-color-border-selected` | color | #429aef | #66b8f4 | `border.selected.default` | 1 / 0 | ok | Bordure d’une carte sélectionnée, toutes apparences. Distincte de l’anneau de focus. |
| `--card-color-outlined-neutral-border` | color | #d8dedf | #49585b | `border.neutral.subtle` | 1 / 0 | ok | Bordure de la carte outlined neutral. |
| `--card-color-outlined-comete-border` | color | #224986 | #dceefd | `border.comete.primary.bold` | 1 / 0 | ok | Bordure de la carte outlined comete. |
| `--card-color-outlined-brand-border` | color | #224986 | #dceefd | `border.brand.bold` | 1 / 0 | ok | Bordure de la carte outlined brand. |
| `--card-color-outlined-success-border` | color | #009b60 | #0abf76 | `border.success.bold` | 1 / 0 | ok | Bordure de la carte outlined success. |
| `--card-color-outlined-warning-border` | color | #f68909 | #fca013 | `border.warning.bold` | 1 / 0 | ok | Bordure de la carte outlined warning. |
| `--card-color-outlined-critical-border` | color | #e12121 | #f44040 | `border.critical.bold` | 1 / 0 | ok | Bordure de la carte outlined critical. |
| `--card-color-outlined-information-border` | color | #0076d8 | #009bfe | `border.information.bold` | 1 / 0 | ok | Bordure de la carte outlined information. |
| `--card-color-outlined-accent-purple-border` | color | #8270db | = | `border.accent.purple.bold` | 1 / 0 | ok | Bordure de la carte outlined accent purple. |
| `--card-color-outlined-accent-teal-border` | color | #1f92bb | = | `border.accent.teal.bold` | 1 / 0 | ok | Bordure de la carte outlined accent teal. |
| `--card-color-outlined-accent-turquoise-border` | color | #00e2d5 | = | `border.accent.turquoise.bold` | 1 / 0 | ok | Bordure de la carte outlined accent turquoise. |
| `--card-color-outlined-accent-magenta-border` | color | #da62ac | = | `border.accent.magenta.bold` | 1 / 0 | ok | Bordure de la carte outlined accent magenta. |
| `--card-color-outlined-accent-blue-grey-border` | color | #58759f | = | `border.accent.blue-grey.bold` | 1 / 0 | ok | Bordure de la carte outlined accent blue-grey. |
| `--card-color-raised-border` | color | #eaedee | #ffffff00 | `border.surface.raise` | 1 / 0 | ok | Contour de la carte raised. |
| `--card-color-raised-surface-default` | color | #ffffff | #303134 | `surface.raise.default` | 1 / 0 | ok | Surface de la carte raised au repos. Exemples : tuile, carte cliquable neutre. |
| `--card-color-raised-surface-hovered` | color | #f8f8f8 | #3d3f43 | `surface.raise.hovered` | 1 / 0 | ok | État survolé de card.color.raised.surface.default. |
| `--card-color-raised-surface-pressed` | color | #f4f4f4 | #63666b | `surface.raise.pressed` | 1 / 0 | ok | État pressé de card.color.raised.surface.default. |
| `--card-color-subtle-neutral-background-default` | color | #f7f8f8 | #374043 | `background.neutral.subtlest.default` | 1 / 0 | ok | Fond de la carte subtle neutral au repos. |
| `--card-color-subtle-neutral-background-hovered` | color | #eaedee | #3f4a4d | `background.neutral.subtlest.hovered` | 1 / 0 | ok | État survolé de card.color.subtle.neutral.background.default. |
| `--card-color-subtle-neutral-background-pressed` | color | #d8dedf | #49585b | `background.neutral.subtlest.pressed` | 1 / 0 | ok | État pressé de card.color.subtle.neutral.background.default. |
| `--card-color-subtle-comete-background-default` | color | #dceefd | #224986 | `background.comete.primary.subtlest.default` | 1 / 0 | ok | Fond de la carte subtle comete au repos. |
| `--card-color-subtle-comete-background-hovered` | color | #c1e3fc | #2354aa | `background.comete.primary.subtlest.hovered` | 1 / 0 | ok | État survolé de card.color.subtle.comete.background.default. |
| `--card-color-subtle-comete-background-pressed` | color | #97d2f9 | #2467d1 | `background.comete.primary.subtlest.pressed` | 1 / 0 | ok | État pressé de card.color.subtle.comete.background.default. |
| `--card-color-subtle-brand-background-default` | color | #dceefd | #224986 | `background.brand.subtlest.default` | 1 / 0 | ok | Fond de la carte subtle brand au repos. |
| `--card-color-subtle-brand-background-hovered` | color | #c1e3fc | #2354aa | `background.brand.subtlest.hovered` | 1 / 0 | ok | État survolé de card.color.subtle.brand.background.default. |
| `--card-color-subtle-brand-background-pressed` | color | #97d2f9 | #2467d1 | `background.brand.subtlest.pressed` | 1 / 0 | ok | État pressé de card.color.subtle.brand.background.default. |
| `--card-color-subtle-success-background-default` | color | #d0fbe2 | #245041 | `background.success.subtlest.default` | 1 / 0 | ok | Fond de la carte subtle success au repos. |
| `--card-color-subtle-success-background-hovered` | color | #a4f6ca | #036240 | `background.success.subtlest.hovered` | 1 / 0 | ok | État survolé de card.color.subtle.success.background.default. |
| `--card-color-subtle-success-background-pressed` | color | #6aebae | #00784d | `background.success.subtlest.pressed` | 1 / 0 | ok | État pressé de card.color.subtle.success.background.default. |
| `--card-color-subtle-warning-background-default` | color | #fff6d4 | #7e4210 | `background.warning.subtlest.default` | 1 / 0 | ok | Fond de la carte subtle warning au repos. |
| `--card-color-subtle-warning-background-hovered` | color | #ffe8a9 | #9c4f10 | `background.warning.subtlest.hovered` | 1 / 0 | ok | État survolé de card.color.subtle.warning.background.default. |
| `--card-color-subtle-warning-background-pressed` | color | #ffd672 | #c56509 | `background.warning.subtlest.pressed` | 1 / 0 | ok | État pressé de card.color.subtle.warning.background.default. |
| `--card-color-subtle-critical-background-default` | color | #ffe1e1 | #821a1a | `background.critical.subtlest.default` | 1 / 0 | ok | Fond de la carte subtle critical au repos. |
| `--card-color-subtle-critical-background-hovered` | color | #ffc8c8 | #9d1717 | `background.critical.subtlest.hovered` | 1 / 0 | ok | État survolé de card.color.subtle.critical.background.default. |
| `--card-color-subtle-critical-background-pressed` | color | #ffa2a2 | #be1717 | `background.critical.subtlest.pressed` | 1 / 0 | ok | État pressé de card.color.subtle.critical.background.default. |
| `--card-color-subtle-information-background-default` | color | #ddf1ff | #034477 | `background.information.subtlest.default` | 1 / 0 | ok | Fond de la carte subtle information au repos. |
| `--card-color-subtle-information-background-hovered` | color | #b4e3ff | #005391 | `background.information.subtlest.hovered` | 1 / 0 | ok | État survolé de card.color.subtle.information.background.default. |
| `--card-color-subtle-information-background-pressed` | color | #71cdff | #0060b0 | `background.information.subtlest.pressed` | 1 / 0 | ok | État pressé de card.color.subtle.information.background.default. |
| `--card-color-subtle-accent-purple-background-default` | color | #e6e8f9 | #453d72 | `background.accent.purple.subtlest.default` | 1 / 0 | ok | Fond de la carte subtle accent purple au repos. |
| `--card-color-subtle-accent-purple-background-hovered` | color | #d1d4f4 | #51458e | `background.accent.purple.subtlest.hovered` | 1 / 0 | ok | État survolé de card.color.subtle.accent.purple.background.default. |
| `--card-color-subtle-accent-purple-background-pressed` | color | #b5b8ec | #5e4db2 | `background.accent.purple.subtlest.pressed` | 1 / 0 | ok | État pressé de card.color.subtle.accent.purple.background.default. |
| `--card-color-subtle-accent-teal-background-default` | color | #d5f1f8 | #1f435a | `background.accent.teal.subtlest.default` | 1 / 0 | ok | Fond de la carte subtle accent teal au repos. |
| `--card-color-subtle-accent-teal-background-hovered` | color | #afe3f2 | #215069 | `background.accent.teal.subtlest.hovered` | 1 / 0 | ok | État survolé de card.color.subtle.accent.teal.background.default. |
| `--card-color-subtle-accent-teal-background-pressed` | color | #79cee7 | #1e6080 | `background.accent.teal.subtlest.pressed` | 1 / 0 | ok | État pressé de card.color.subtle.accent.teal.background.default. |
| `--card-color-subtle-accent-turquoise-background-default` | color | #c0fffc | #045d5d | `background.accent.turquoise.subtlest.default` | 1 / 0 | ok | Fond de la carte subtle accent turquoise au repos. |
| `--card-color-subtle-accent-turquoise-background-hovered` | color | #81fffb | #007271 | `background.accent.turquoise.subtlest.hovered` | 1 / 0 | ok | État survolé de card.color.subtle.accent.turquoise.background.default. |
| `--card-color-subtle-accent-turquoise-background-pressed` | color | #3afff9 | #00918d | `background.accent.turquoise.subtlest.pressed` | 1 / 0 | ok | État pressé de card.color.subtle.accent.turquoise.background.default. |
| `--card-color-subtle-accent-magenta-background-default` | color | #f9eaf5 | #762550 | `background.accent.magenta.subtlest.default` | 1 / 0 | ok | Fond de la carte subtle accent magenta au repos. |
| `--card-color-subtle-accent-magenta-background-hovered` | color | #f6d4eb | #8d275d | `background.accent.magenta.subtlest.hovered` | 1 / 0 | ok | État survolé de card.color.subtle.accent.magenta.background.default. |
| `--card-color-subtle-accent-magenta-background-pressed` | color | #efb2da | #aa2c6f | `background.accent.magenta.subtlest.pressed` | 1 / 0 | ok | État pressé de card.color.subtle.accent.magenta.background.default. |
| `--card-color-subtle-accent-blue-grey-background-default` | color | #eaedf4 | #2c374b | `background.accent.blue-grey.subtlest.default` | 1 / 0 | ok | Fond de la carte subtle accent blue-grey au repos. |
| `--card-color-subtle-accent-blue-grey-background-hovered` | color | #d1d9e6 | #32415a | `background.accent.blue-grey.subtlest.hovered` | 1 / 0 | ok | État survolé de card.color.subtle.accent.blue-grey.background.default. |
| `--card-color-subtle-accent-blue-grey-background-pressed` | color | #a8b9d1 | #384b6c | `background.accent.blue-grey.subtlest.pressed` | 1 / 0 | ok | État pressé de card.color.subtle.accent.blue-grey.background.default. |
| `--card-drag-handle-color-icon` | color | #6f8488 | = | `icon.neutral.subtlest` | 1 / 0 | ok | Icône de la poignée de glissement d’une carte. |
| `--card-drag-handle-size-icon` | dimension | 16px | = | `Size200` | 2 / 0 | ok | Taille de l’icône de la poignée de glissement d’une carte. |
| `--card-duration-transition` | duration | 100ms | = | `duration.fast` | 1 / 0 | ok | Durée des transitions de couleur et d’ombre d’une carte actionnable. |
| `--card-easing-transition` | other | cubic-bezier(0.2, 0, 0.38, 0.9) | = | `easing.default` | 1 / 0 | ok | Courbe des transitions de couleur et d’ombre d’une carte actionnable. |
| `--card-elevation-bold` | shadow | ["{shadow.key.1}","{shadow.ambiant.1}"] | = | `elevation.xsmall` | 1 / 0 | ok | Ombre de la carte bold, constante dans tous ses états. |
| `--card-elevation-dragged` | shadow | ["{shadow.key.4}","{shadow.ambiant.4}"] | = | `elevation.large` | 1 / 0 | ok | Ombre d’une carte en cours de glissement, toutes apparences. |
| `--card-elevation-outlined-hovered` | shadow | ["{shadow.key.2}","{shadow.ambiant.2}"] | = | `elevation.small` | 1 / 0 | ok | Ombre au survol d’une carte outlined actionnable. Seul signal de survol de cette apparence. |
| `--card-elevation-outlined-pressed` | shadow | ["{shadow.key.0}","{shadow.ambiant.0}"] | = | `elevation.none` | 1 / 0 | ok | Ombre à l’appui d’une carte outlined actionnable. |
| `--card-elevation-raised` | shadow | ["{shadow.key.1}","{shadow.ambiant.1}"] | = | `elevation.xsmall` | 1 / 0 | ok | Ombre de la carte raised, constante dans tous ses états. |
| `--card-opacity-disabled` | number | 0.38 | = | `opacity.disabled` | 1 / 0 | ok | Opacité d’une carte désactivée, posée sur la carte entière. |
| `--card-radius` | dimension | 8px | = | `Radius100` | 2 / 0 | ok | Coins de la carte, toutes apparences. Exemples : Card, aperçu de glissement. |
| `--card-skeleton-spacing-gap` | dimension | 8px | = | `Space100` | 1 / 0 | ok | Écart entre les squelettes d’une carte en chargement. |
| `--card-skeleton-spacing-padding` | dimension | 16px | = | `Space200` | 1 / 0 | ok | Marge intérieure d’une carte en chargement. |
| `--page-size-content-max-width-medium` | dimension | 960px | = |  | 0 / 0 | ok | Largeur maximale du contenu de la Page en contentWidth medium. Exemples : page de détail, assistant en plusie… |
| `--page-size-content-max-width-narrow` | dimension | 720px | = |  | 0 / 0 | ok | Largeur maximale du contenu de la Page en contentWidth narrow. Exemples : formulaire, réglages, fiche de lect… |
| `--page-size-content-max-width-wide` | dimension | 1200px | = | `breakpoint.laptop` | 0 / 0 | ok | Largeur maximale du contenu de la Page en contentWidth wide, alignée sur le breakpoint laptop. Exemples : pag… |
| `--page-spacing-body-padding-top` | dimension | 8px | = | `Space100` | 1 / 1 | ok | Retrait haut du Body, sous la toolbar. Pas de retrait bas |
| `--page-spacing-gutter-mobile` | dimension | 12px | = | `Space150` | 1 / 1 | ok | Gouttière horizontale de la page sous le breakpoint laptop (mobile et tablette), partagée par Bar, Toolbar et… |
| `--page-spacing-gutter-laptop` | dimension | 24px | = | `Space300` | 1 / 1 | ok | Gouttière horizontale de la page à partir du breakpoint laptop, partagée par Bar, Toolbar et Body |
| `--page-spacing-skeleton-gap` | dimension | 24px | = | `Space300` | 1 / 0 | ok | Espace entre les blocs du squelette de chargement du Body |
| `--page-spacing-state-padding-y` | dimension | 48px | = | `Space600` | 1 / 0 | ok | Marge verticale de l’état vide ou erreur centré dans le Body |
| `--page-bar-color-title` | color | #252a2c | #f7f8f8 | `text.default.boldest.default` | 1 / 0 | ok | Titre de la barre de page |
| `--page-bar-color-compact-background` | color | #ffffff | #1d1d1f | `surface.default` | 2 / 0 | ok | Fond de la barre compacte, épinglée en haut au défilement |
| `--page-bar-color-compact-border` | color | #eaedee | #3f4a4d | `border.neutral.subtlest` | 2 / 0 | ok | Filet bas de la barre compacte |
| `--page-bar-size-compact-min-height` | dimension | 56px | = | `Size700` | 1 / 0 | ok | Hauteur minimale de la barre compacte, hors zone de sécurité iOS |
| `--page-bar-spacing-gap` | dimension | 8px | = | `Space100` | 1 / 0 | ok | Espace entre les zones leading, titre et trailing |
| `--page-bar-spacing-trailing-gap` | dimension | 8px | = | `Space100` | 1 / 0 | ok | Espace entre les actions de la zone trailing |
| `--page-bar-spacing-large-padding-y` | dimension | 16px | = | `Space200` | 3 / 0 | ok | Retrait vertical de la barre large |
| `--page-bar-spacing-compact-padding-y` | dimension | 8px | = | `Space100` | 2 / 0 | ok | Retrait vertical de la barre compacte, plus la zone de sécurité iOS en haut |
| `--page-bar-spacing-title-padding-y` | dimension | 2px | = | `Space025` | 1 / 0 | ok | Retrait vertical du titre pour ne pas rogner les jambages tronqués |
| `--page-bar-border-width-compact` | dimension | 1px | = | `border-width.default` | 2 / 0 | ok | Épaisseur du filet bas de la barre compacte |
| `--page-toolbar-spacing-gap` | dimension | 8px | = | `Space100` | 1 / 0 | ok | Espace entre recherche, filtres, start et end |
| `--page-toolbar-spacing-padding-y` | dimension | 8px | = | `Space100` | 1 / 0 | ok | Retrait vertical de la toolbar |
| `--page-toolbar-spacing-group-gap` | dimension | 8px | = | `Space100` | 3 / 0 | ok | Espace entre les éléments des zones filters, start et end |
| `--page-toolbar-size-search-min-width` | dimension | 160px | = |  | 1 / 0 | ok | Largeur minimale du champ de recherche (placeholder lisible). |
| `--page-toolbar-size-search-max-width` | dimension | 240px | = |  | 1 / 0 | ok | Largeur maximale du champ de recherche. |
| `--quick-actions-menu-color-blanket` | color | #050c1f7d | = | `blanket.default` | 1 / 0 | ok | Voile plein écran sous les items |
| `--quick-actions-menu-list-spacing-padding` | dimension | 16px | = | `Space200` | 2 / 0 | ok | Marge intérieure de la liste, en haut et sur les côtés |
| `--quick-actions-menu-list-spacing-padding-bottom` | dimension | 128px | = | `Space1600` | 1 / 0 | ok | Place réservée en bas de la liste au bouton d’action et à la barre, hors zone de sécurité |
| `--quick-actions-menu-list-spacing-gap` | dimension | 12px | = | `Space150` | 1 / 0 | trop courte | Écart entre deux items |
| `--quick-actions-menu-item-color-background-default` | color | #f7f8f8 | #374043 | `background.neutral.subtlest.default` | 1 / 0 | ok | Fond d’un item. Toujours neutre : le ton de l’action ne va que sur la pastille d’icône (IconTile) |
| `--quick-actions-menu-item-color-background-hovered` | color | #eaedee | #3f4a4d | `background.neutral.subtlest.hovered` | 1 / 0 | trop courte | Fond d’un item survolé |
| `--quick-actions-menu-item-color-background-pressed` | color | #d8dedf | #49585b | `background.neutral.subtlest.pressed` | 1 / 0 | trop courte | Fond d’un item pressé |
| `--quick-actions-menu-item-color-text` | color | #252a2c | #f7f8f8 | `text.default.boldest.default` | 1 / 0 | trop courte | Libellé d’un item |
| `--quick-actions-menu-item-size-min-height` | dimension | 56px | = | `Size700` | 1 / 0 | ok | Hauteur minimale d’un item, qui contient la pastille d’icône et son padding vertical. |
| `--quick-actions-menu-item-spacing-gap` | dimension | 16px | = | `Space200` | 1 / 0 | ok | Écart entre la pastille d’icône et le libellé |
| `--quick-actions-menu-item-spacing-padding-y` | dimension | 8px | = | `Space100` | 2 / 0 | ok | Marge intérieure verticale d’un item |
| `--quick-actions-menu-item-spacing-padding-start` | dimension | 8px | = | `Space100` | 1 / 0 | ok | Marge intérieure côté pastille, égale au vertical pour centrer la pastille dans l’arrondi |
| `--quick-actions-menu-item-spacing-padding-end` | dimension | 24px | = | `Space300` | 1 / 0 | ok | Marge intérieure côté libellé |
| `--quick-actions-menu-item-radius` | dimension | 1024px | = | `RadiusRound` | 1 / 0 | trop courte | Coins d’un item (pilule) |
| `--quick-actions-menu-item-elevation` | shadow | ["{shadow.key.3}","{shadow.ambiant.3}"] | = | `elevation.medium` | 1 / 0 | ok | Ombre d’un item, qui flotte au-dessus du voile |
| `--side-nav-color-surface-background` | color | #ffffff | #1d1d1f | `surface.default` | 2 / 0 | ok | Fond du panneau de navigation (aussi le fond au survol d’un item désactivé) |
| `--side-nav-color-surface-border` | color | #eaedee | #3f4a4d | `border.neutral.subtlest` | 1 / 0 | ok | Bordure droite du panneau, séparation avec le contenu |
| `--side-nav-color-header-title` | color | #252a2c | #f7f8f8 | `text.default.boldest.default` | 1 / 0 | ok | Nom de l’application dans l’en-tête |
| `--side-nav-color-header-subtitle` | color | #49585b | #b5c1c4 | `text.default.subtle.default` | 1 / 0 | ok | Sous-titre de l’en-tête (module, client) |
| `--side-nav-color-item-background-hovered` | color | #eaedee | #3f4a4d | `background.neutral.subtlest.hovered` | 1 / 0 | trop courte | Fond d’un item au survol |
| `--side-nav-color-item-background-pressed` | color | #d8dedf | #49585b | `background.neutral.subtlest.pressed` | 1 / 0 | trop courte | Fond d’un item à l’appui |
| `--side-nav-color-item-text` | color | #49585b | #b5c1c4 | `text.default.subtle.default` | 1 / 0 | ok | Libellé d’un item non sélectionné |
| `--side-nav-color-item-selected-background-default` | color | #dceefd | #1e3661 | `background.selected.subtle.default` | 2 / 0 | ok | Fond de l’item de la page courante |
| `--side-nav-color-item-selected-background-hovered` | color | #c1e3fc | #224986 | `background.selected.subtle.hovered` | 2 / 0 | ok | Fond de l’item de la page courante au survol |
| `--side-nav-color-item-selected-background-pressed` | color | #97d2f9 | #2354aa | `background.selected.subtle.pressed` | 2 / 0 | ok | Fond de l’item de la page courante à l’appui |
| `--side-nav-color-item-selected-text` | color | #2354aa | #c1e3fc | `text.selected.default` | 1 / 0 | ok | Libellé de l’item de la page courante |
| `--side-nav-color-section-title` | color | #49585b | #b5c1c4 | `text.default.subtle.default` | 1 / 0 | ok | Titre de section (capitales) |
| `--side-nav-color-divider` | color | #eaedee | #3f4a4d | `border.neutral.subtlest` | 1 / 0 | ok | Séparateur entre groupes d’items |
| `--side-nav-color-empty-icon-background` | color | #f7f8f8 | #374043 | `background.neutral.subtlest.default` | 1 / 0 | ok | Pastille de l’icône de l’état vide |
| `--side-nav-color-empty-title` | color | #252a2c | #f7f8f8 | `text.default.boldest.default` | 1 / 0 | trop courte | Titre de l’état vide |
| `--side-nav-color-empty-description` | color | #49585b | #b5c1c4 | `text.default.subtle.default` | 1 / 0 | ok | Description de l’état vide |
| `--side-nav-size-rail-width` | dimension | 80px | = | `Size1000` | 1 / 0 | ok | Largeur du panneau en mode rail |
| `--side-nav-size-item-icon` | dimension | 24px | = | `Size300` | 7 / 0 | ok | Icône d’un item. Fixe aussi la hauteur de ligne : hauteur d’item = icône + 2 × spacing.item.padding-y. |
| `--side-nav-size-rail-item-min-height` | dimension | 32px | = | `Size400` | 1 / 0 | ok | Hauteur minimale d’un item en rail |
| `--side-nav-size-header-logo` | dimension | 40px | = | `Size500` | 2 / 0 | ok | Hauteur maximale du logo de l’en-tête |
| `--side-nav-size-header-min-height` | dimension | 72px | = |  | 2 / 0 | ok | Hauteur minimale de l’en-tête. |
| `--side-nav-size-footer-brand` | dimension | 24px | = | `Size300` | 1 / 0 | ok | Hauteur maximale de la marque du pied |
| `--side-nav-size-empty-icon` | dimension | 40px | = | `Size500` | 2 / 0 | ok | Pastille de l’icône de l’état vide |
| `--side-nav-size-width` | dimension | 240px | = |  | 1 / 0 | ok | Largeur du panneau déployé. |
| `--side-nav-spacing-gutter` | dimension | 8px | = | `Space100` | 3 / 0 | ok | Gouttière horizontale du panneau, reprise à droite par la zone défilante |
| `--side-nav-spacing-inset` | dimension | 12px | = | `Space150` | 13 / 0 | ok | Retrait horizontal commun de l’en-tête, des items, titres de section, séparateurs et pied |
| `--side-nav-spacing-header-gap` | dimension | 12px | = | `Space150` | 2 / 0 | ok | Espace entre le logo, le nom et le bouton de bascule |
| `--side-nav-spacing-header-padding-top` | dimension | 24px | = | `Space300` | 2 / 0 | trop courte | Marge haute de l’en-tête |
| `--side-nav-spacing-header-padding-bottom` | dimension | 8px | = | `Space100` | 2 / 0 | trop courte | Marge basse de l’en-tête |
| `--side-nav-spacing-item-gap` | dimension | 12px | = | `Space150` | 3 / 0 | ok | Espace entre l’icône et le libellé |
| `--side-nav-spacing-item-padding-y` | dimension | 4px | = | `Space050` | 6 / 0 | ok | Padding vertical d’un item. Avec l’icône, il fixe la hauteur de l’item. |
| `--side-nav-spacing-rail-padding-x` | dimension | 4px | = | `Space050` | 2 / 0 | ok | Retrait horizontal des items et titres de section en rail |
| `--side-nav-spacing-rail-item-gap` | dimension | 2px | = | `Space025` | 2 / 0 | ok | Espace entre l’icône et le libellé court en rail |
| `--side-nav-spacing-section-title-padding-top` | dimension | 16px | = | `Space200` | 2 / 0 | ok | Marge au-dessus d’un titre de section |
| `--side-nav-spacing-section-title-padding-bottom` | dimension | 2px | = | `Space025` | 2 / 0 | ok | Marge sous un titre de section |
| `--side-nav-spacing-divider-margin-y` | dimension | 6px | = | `Space075` | 1 / 0 | ok | Marge verticale du séparateur |
| `--side-nav-spacing-footer-padding-y` | dimension | 16px | = | `Space200` | 1 / 0 | trop courte | Marge verticale du pied |
| `--side-nav-spacing-empty-gap` | dimension | 12px | = | `Space150` | 1 / 0 | ok | Espace entre l’icône, le texte et l’action de l’état vide |
| `--side-nav-spacing-empty-padding-y` | dimension | 32px | = | `Space400` | 1 / 0 | ok | Marge verticale de l’état vide |
| `--side-nav-spacing-empty-padding-x` | dimension | 16px | = | `Space200` | 1 / 0 | ok | Marge horizontale de l’état vide |
| `--side-nav-spacing-empty-text-gap` | dimension | 4px | = | `Space050` | 1 / 0 | ok | Espace entre le titre et la description de l’état vide |
| `--side-nav-spacing-empty-action` | dimension | 8px | = | `Space100` | 1 / 0 | ok | Marge au-dessus de l’action de l’état vide |
| `--side-nav-spacing-skeleton-gap` | dimension | 6px | = | `Space075` | 2 / 0 | ok | Espace entre les lignes d’un placeholder de chargement |
| `--side-nav-radius-item` | dimension | 3px | = | `Radius0375` | 2 / 0 | trop courte | Coins d’un item |
| `--side-nav-radius-divider` | dimension | 1px | = | `Radius0125` | 1 / 0 | trop courte | Coins du séparateur |
| `--side-nav-radius-empty-icon` | dimension | 1024px | = | `RadiusRound` | 1 / 0 | ok | Pastille ronde de l’état vide |
| `--side-nav-border-width-surface` | dimension | 1px | = | `border-width.default` | 1 / 0 | ok | Bordure droite du panneau |
| `--side-nav-border-width-divider` | dimension | 2px | = | `Size025` | 1 / 0 | trop courte | Épaisseur du séparateur |
| `--side-nav-opacity-disabled` | number | 0.38 | = | `opacity.disabled` | 1 / 0 | ok | Opacité d’un item désactivé (standard disabled par opacité) |
| `--side-nav-opacity-footer-brand` | number | 0.5 | = | `opacity.50` | 1 / 0 | ok | Opacité de la marque du pied, pour l’estomper. |
| `--spinner-size-xsmall` | dimension | 8px | = | `Size100` | 2 / 0 | ok | Diamètre du spinner xsmall. |
| `--spinner-size-small` | dimension | 16px | = | `Size200` | 2 / 0 | ok | Diamètre du spinner small. |
| `--spinner-size-medium` | dimension | 24px | = | `Size300` | 2 / 0 | ok | Diamètre du spinner medium. |
| `--spinner-size-large` | dimension | 48px | = | `Size600` | 2 / 0 | ok | Diamètre du spinner large. |
| `--spinner-size-xlarge` | dimension | 96px | = | `Size1200` | 2 / 0 | ok | Diamètre du spinner xlarge. |
| `--spinner-color-default` | color | #49585b | #eaedee | `icon.neutral.bold` | 0 / 0 | ok | Couleur du spinner posé sur la page, quand l’apparence inherit n’a pas de couleur à hériter. |
| `--spinner-color-inverted` | color | #f7f8f8 | #374043 | `icon.inverted` | 1 / 0 | ok | Spinner sur fond foncé (appearance inverted) |
| `--spinner-color-comete-light` | color | #fff146 | = | `logo.comete.gradient-light` | 1 / 0 | ok | Dégradé comète, pointe de la queue (repris du logo) |
| `--spinner-color-comete-dark` | color | #f8bf01 | = | `logo.comete.gradient-dark` | 1 / 0 | ok | Dégradé comète, tête (repris du logo) |

