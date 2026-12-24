# Tokens Comète 0.106.0

> Fichier généré par `pnpm build` à partir de `tokens/**`. Ne pas éditer.
> Une ligne par token : chemin, variable CSS, valeur claire et sombre, description. Les tokens dépréciés sont listés à part, avec leur remplaçant.
> Pour un usage programmatique, lire `build/tokens.flat.json` (même contenu, plus l'alias direct).

## Sémantiques (774)

### background

Fonds d’éléments qui portent un sens : rôle, statut, sélection, accent. Niveaux subtlest, subtle, bold et boldest, états hovered et pressed. Pour un conteneur sans sens (page, panneau, carte), utiliser surface.

- `background.neutral` : Fonds neutres, sans couleur de rôle. Exemples : Tag et Badge neutres, Button contained neutral, Card neutre.
- `background.inverted` : Fonds translucides des contrôles posés sur surface.inverted. Pas pour un contrôle posé sur la page.
- `background.comete` : Fonds Comète, jamais surchargés par la charte du client. primary pour les actions et repères interactifs, secondary pour l’identité Comète. Pour la charte du client, utiliser background.brand.
- `background.brand` : Fonds de la charte du client, miroir des fonds Comète, surchargés à l’exécution par BrandProvider.
- `background.selected` : Fonds de l’élément sélectionné : item de liste, de menu, de navigation, option active.
- `background.success` : Fonds de statut succès, pour une réussite ou un statut validé. Le texte reste lisible sans la couleur : ne jamais porter l’information par la couleur seule.
- `background.warning` : Fonds de statut avertissement, pour un point d’attention non bloquant.
- `background.critical` : Fonds de statut critique, pour une erreur, un danger ou une action destructrice.
- `background.information` : Fonds de statut information, pour une information neutre ou une aide.
- `background.accent` : Fonds d’accent catégoriels (purple, teal, turquoise, magenta, blue-grey), sans sens de statut. Exemples : catégories, Avatar, Tag.
- `background.field` : Remplissage des champs et contrôles de saisie.
- `background.cycle` : Fonds du cycle jour et nuit, pour les plannings et les créneaux horaires.
- `background.focused` : Indicateur de focus quand il ne peut pas être une bordure.
- `background.scroll-shadow` : Ombre qui signale un contenu défilant masqué.
- `background.scrollbar` : Pouce des ascenseurs stylés, avec son état survolé.
- `background.skeleton` : Remplissage des emplacements en cours de chargement.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `background.neutral.subtlest.default` | `--background-neutral-subtlest-default` | `#f7f8f8` | `#374043` | Fond neutre le plus discret, pour un bloc qui se détache à peine de la surface. Exemples : Card et IconTile neutres, Bleed, ligne de Table. Pour un contrôle au repos, utiliser background.neutral.subtle.default. |
| `background.neutral.subtlest.hovered` | `--background-neutral-subtlest-hovered` | `#eaedee` | `#3f4a4d` | État survolé de background.neutral.subtlest.default. |
| `background.neutral.subtlest.pressed` | `--background-neutral-subtlest-pressed` | `#d8dedf` | `#49585b` | État pressé de background.neutral.subtlest.default. |
| `background.neutral.subtle.default` | `--background-neutral-subtle-default` | `#eaedee` | `#3f4a4d` | Fond des contrôles et étiquettes neutres au repos. Exemples : Tag et Badge neutres, rail du Switch, piste de ProgressBar, Button contained neutral. Texte en text.neutral.boldest.default. |
| `background.neutral.subtle.hovered` | `--background-neutral-subtle-hovered` | `#d8dedf` | `#49585b` | État survolé de background.neutral.subtle.default. |
| `background.neutral.subtle.pressed` | `--background-neutral-subtle-pressed` | `#b5c1c4` | `#596b70` | État pressé de background.neutral.subtle.default. |
| `background.neutral.bold.default` | `--background-neutral-bold-default` | `#49585b` | `#596b70` | Fond neutre plein pour un élément qui doit ressortir. Exemples : Badge et Tag bold, case cochée neutre, puce de Radio. Texte en text.on-dark-surface.neutral.boldest.default, icône en icon.on-dark-surface. |
| `background.neutral.bold.hovered` | `--background-neutral-bold-hovered` | `#3f4a4d` | `#6f8488` | État survolé de background.neutral.bold.default. |
| `background.neutral.bold.pressed` | `--background-neutral-bold-pressed` | `#374043` | `#8d9fa3` | État pressé de background.neutral.bold.default. |
| `background.neutral.boldest.default` | `--background-neutral-boldest-default` | `#3f4a4d` | `#d8dedf` | Fond neutre le plus contrasté pour un bloc d’emphase. Exemples : carte bold, bandeau. Texte en text.inverted.boldest.default. Pour un contrôle, utiliser background.neutral.bold.default. |
| `background.neutral.boldest.hovered` | `--background-neutral-boldest-hovered` | `#374043` | `#eaedee` | État survolé de background.neutral.boldest.default. |
| `background.neutral.boldest.pressed` | `--background-neutral-boldest-pressed` | `#252a2c` | `#f7f8f8` | État pressé de background.neutral.boldest.default. |
| `background.inverted.subtlest.default` | `--background-inverted-subtlest-default` | `rgba(255, 255, 255, 0.06)` | `rgba(23, 23, 23, 0.03)` | Fond translucide le plus discret d’un contrôle posé sur surface.inverted. Pour un contrôle posé sur la page, utiliser background.neutral.subtlest.default. |
| `background.inverted.subtlest.hovered` | `--background-inverted-subtlest-hovered` | `rgba(255, 255, 255, 0.1)` | `rgba(5, 21, 36, 0.06)` | État survolé de background.inverted.subtlest.default. |
| `background.inverted.subtlest.pressed` | `--background-inverted-subtlest-pressed` | `rgba(255, 255, 255, 0.2)` | `rgba(11, 18, 14, 0.14)` | État pressé de background.inverted.subtlest.default. |
| `background.inverted.subtle.default` | `--background-inverted-subtle-default` | `rgba(255, 255, 255, 0.1)` | `rgba(5, 21, 36, 0.06)` | Fond translucide d’un contrôle posé sur surface.inverted, qui laisse voir la surface dessous. Exemple : Button contained inverted. Pour un contrôle posé sur la page, utiliser background.neutral.subtle.default. |
| `background.inverted.subtle.hovered` | `--background-inverted-subtle-hovered` | `rgba(255, 255, 255, 0.2)` | `rgba(11, 18, 14, 0.14)` | État survolé de background.inverted.subtle.default. |
| `background.inverted.subtle.pressed` | `--background-inverted-subtle-pressed` | `rgba(255, 255, 255, 0.3)` | `rgba(8, 15, 33, 0.31)` | État pressé de background.inverted.subtle.default. |
| `background.comete.primary.subtlest.default` | `--background-comete-primary-subtlest-default` | `#dceefd` | `#224986` | Fond Comète le plus léger, pour marquer discrètement un élément lié à Comète. Exemples : Tag, IconTile et Avatar comete, Card subtle comete. Pour la charte du client, utiliser background.brand.subtlest.default. |
| `background.comete.primary.subtlest.hovered` | `--background-comete-primary-subtlest-hovered` | `#c1e3fc` | `#2354aa` | État survolé de background.comete.primary.subtlest.default. |
| `background.comete.primary.subtlest.pressed` | `--background-comete-primary-subtlest-pressed` | `#97d2f9` | `#2467d1` | État pressé de background.comete.primary.subtlest.default. |
| `background.comete.primary.subtle.default` | `--background-comete-primary-subtle-default` | `#c1e3fc` | `#2354aa` | Fond Comète léger, un cran au-dessus de background.comete.primary.subtlest.default. Pour la charte du client, utiliser background.brand.subtle.default. |
| `background.comete.primary.subtle.hovered` | `--background-comete-primary-subtle-hovered` | `#97d2f9` | `#2467d1` | État survolé de background.comete.primary.subtle.default. |
| `background.comete.primary.subtle.pressed` | `--background-comete-primary-subtle-pressed` | `#66b8f4` | `#2c7ee4` | État pressé de background.comete.primary.subtle.default. |
| `background.comete.primary.bold.default` | `--background-comete-primary-bold-default` | `#2467d1` | = | Fond plein des actions principales et des repères actifs Comète. Exemples : Button contained comete, action de la BottomNav, étape du Stepper. Texte en text.on-dark-surface.neutral.boldest.default. |
| `background.comete.primary.bold.hovered` | `--background-comete-primary-bold-hovered` | `#2354aa` | `#2c7ee4` | État survolé de background.comete.primary.bold.default. |
| `background.comete.primary.bold.pressed` | `--background-comete-primary-bold-pressed` | `#224986` | `#429aef` | État pressé de background.comete.primary.bold.default. |
| `background.comete.primary.boldest.default` | `--background-comete-primary-boldest-default` | `#2354aa` | `#c1e3fc` | Fond Comète le plus contrasté, qui suit le thème. Exemple : Card bold comete. Texte en text.inverted.boldest.default. Pour un fond Comète identique dans les deux thèmes, utiliser surface.comete. |
| `background.comete.primary.boldest.hovered` | `--background-comete-primary-boldest-hovered` | `#224986` | `#dceefd` | État survolé de background.comete.primary.boldest.default. |
| `background.comete.primary.boldest.pressed` | `--background-comete-primary-boldest-pressed` | `#1e3661` | `#f0f8fe` | État pressé de background.comete.primary.boldest.default. |
| `background.comete.secondary.subtlest.default` | `--background-comete-secondary-subtlest-default` | `#fffeea` | `#482300` | Fond d’accent Comète le plus léger, pour un aplat décoratif discret aux couleurs secondaires de la marque. Décoratif : ne porte pas seul une information. |
| `background.comete.secondary.subtlest.hovered` | `--background-comete-secondary-subtlest-hovered` | `#fffcc5` | `#7c440b` | État survolé de background.comete.secondary.subtlest.default. |
| `background.comete.secondary.subtlest.pressed` | `--background-comete-secondary-subtlest-pressed` | `#fffa86` | `#975309` | État pressé de background.comete.secondary.subtlest.default. |
| `background.comete.secondary.subtle.default` | `--background-comete-secondary-subtle-default` | `#fffcc5` | `#7c440b` | Fond d’accent Comète léger, pour un aplat décoratif un peu plus présent que background.comete.secondary.subtlest.default. Décoratif : ne porte pas seul une information. |
| `background.comete.secondary.subtle.hovered` | `--background-comete-secondary-subtle-hovered` | `#fffa86` | `#975309` | État survolé de background.comete.secondary.subtle.default. |
| `background.comete.secondary.subtle.pressed` | `--background-comete-secondary-subtle-pressed` | `#fff146` | `#bb6c02` | État pressé de background.comete.secondary.subtle.default. |
| `background.comete.secondary.bold.default` | `--background-comete-secondary-bold-default` | `#f8bf01` | = | Fond d’accent Comète plein, pour un élément de décoration qui doit ressortir. Exemples : pastille, bandeau d’identité. Texte en text.on-light-surface.neutral.boldest.default. |
| `background.comete.secondary.bold.hovered` | `--background-comete-secondary-bold-hovered` | `#e19800` | `#ffe31c` | État survolé de background.comete.secondary.bold.default. |
| `background.comete.secondary.bold.pressed` | `--background-comete-secondary-bold-pressed` | `#bb6c02` | `#fff146` | État pressé de background.comete.secondary.bold.default. |
| `background.brand.subtlest.default` | `--background-brand-subtlest-default` | `#dceefd` | `#224986` | Miroir de background.comete.primary.subtlest.default pour la charte du client, surchargé par BrandProvider. Exemples : Card, Bleed et IconTile brand. |
| `background.brand.subtlest.hovered` | `--background-brand-subtlest-hovered` | `#c1e3fc` | `#2354aa` | État survolé de background.brand.subtlest.default. |
| `background.brand.subtlest.pressed` | `--background-brand-subtlest-pressed` | `#97d2f9` | `#2467d1` | État pressé de background.brand.subtlest.default. |
| `background.brand.subtle.default` | `--background-brand-subtle-default` | `#c1e3fc` | `#2354aa` | Miroir de background.comete.primary.subtle.default pour la charte du client, surchargé par BrandProvider. |
| `background.brand.subtle.hovered` | `--background-brand-subtle-hovered` | `#97d2f9` | `#2467d1` | État survolé de background.brand.subtle.default. |
| `background.brand.subtle.pressed` | `--background-brand-subtle-pressed` | `#66b8f4` | `#2c7ee4` | État pressé de background.brand.subtle.default. |
| `background.brand.bold.default` | `--background-brand-bold-default` | `#2467d1` | = | Miroir de background.comete.primary.bold.default pour la charte du client, surchargé par BrandProvider. Exemple : Button contained brand. Texte en text.on-dark-surface.neutral.boldest.default. |
| `background.brand.bold.hovered` | `--background-brand-bold-hovered` | `#2354aa` | `#2c7ee4` | État survolé de background.brand.bold.default. |
| `background.brand.bold.pressed` | `--background-brand-bold-pressed` | `#224986` | `#429aef` | État pressé de background.brand.bold.default. |
| `background.brand.boldest.default` | `--background-brand-boldest-default` | `#2354aa` | `#c1e3fc` | Miroir de background.comete.primary.boldest.default pour la charte du client, surchargé par BrandProvider. Exemple : Card bold brand. Texte en text.inverted.boldest.default. |
| `background.brand.boldest.hovered` | `--background-brand-boldest-hovered` | `#224986` | `#dceefd` | État survolé de background.brand.boldest.default. |
| `background.brand.boldest.pressed` | `--background-brand-boldest-pressed` | `#1e3661` | `#f0f8fe` | État pressé de background.brand.boldest.default. |
| `background.selected.subtle.default` | `--background-selected-subtle-default` | `#dceefd` | `#1e3661` | Fond de l’élément sélectionné dans une liste, un menu, une navigation ou un tableau. Exemples : List, Menu, Select, SideNav, BottomNav. Texte en text.selected.default, icône en icon.selected. |
| `background.selected.subtle.hovered` | `--background-selected-subtle-hovered` | `#c1e3fc` | `#224986` | État survolé de background.selected.subtle.default. |
| `background.selected.subtle.pressed` | `--background-selected-subtle-pressed` | `#97d2f9` | `#2354aa` | État pressé de background.selected.subtle.default. |
| `background.selected.bold.default` | `--background-selected-bold-default` | `#2354aa` | `#c1e3fc` | Fond plein d’un contrôle sélectionné ou activé. Exemples : option active du ToggleButtonGroup, Switch activé, étape courante du ProgressIndicator. Texte en text.inverted.boldest.default. |
| `background.selected.bold.hovered` | `--background-selected-bold-hovered` | `#224986` | `#dceefd` | État survolé de background.selected.bold.default. |
| `background.selected.bold.pressed` | `--background-selected-bold-pressed` | `#1e3661` | `#f0f8fe` | État pressé de background.selected.bold.default. |
| `background.success.subtlest.default` | `--background-success-subtlest-default` | `#d0fbe2` | `#0e2d24` | Fond succès le plus léger, pour signaler une réussite ou un statut validé sans s’imposer. Exemples : Tag, IconTile et Card subtle success. Texte en text.success.bold.default ou text.neutral.boldest.default. |
| `background.success.subtlest.hovered` | `--background-success-subtlest-hovered` | `#a4f6ca` | `#245041` | État survolé de background.success.subtlest.default. |
| `background.success.subtlest.pressed` | `--background-success-subtlest-pressed` | `#6aebae` | `#036240` | État pressé de background.success.subtlest.default. |
| `background.success.subtle.default` | `--background-success-subtle-default` | `#a4f6ca` | `#036240` | Fond succès léger, un cran au-dessus de background.success.subtlest.default, pour un marquage plus visible. Texte en text.success.boldest.default. |
| `background.success.subtle.hovered` | `--background-success-subtle-hovered` | `#6aebae` | `#00784d` | État survolé de background.success.subtle.default. |
| `background.success.subtle.pressed` | `--background-success-subtle-pressed` | `#2fd88e` | `#009b60` | État pressé de background.success.subtle.default. |
| `background.success.bold.default` | `--background-success-bold-default` | `#00784d` | = | Fond succès plein, pour une réussite ou un statut validé qui doit ressortir. Exemples : Button contained success, Banner, Badge et Tag bold. Texte en text.on-dark-surface.neutral.boldest.default. |
| `background.success.bold.hovered` | `--background-success-bold-hovered` | `#036240` | `#009b60` | État survolé de background.success.bold.default. |
| `background.success.bold.pressed` | `--background-success-bold-pressed` | `#245041` | `#0abf76` | État pressé de background.success.bold.default. |
| `background.success.boldest.default` | `--background-success-boldest-default` | `#036240` | `#a4f6ca` | Fond succès le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, bandeau. Texte en text.inverted.boldest.default. Pour un contrôle, utiliser background.success.bold.default. |
| `background.success.boldest.hovered` | `--background-success-boldest-hovered` | `#245041` | `#d0fbe2` | État survolé de background.success.boldest.default. |
| `background.success.boldest.pressed` | `--background-success-boldest-pressed` | `#0e2d24` | `#ebfef4` | État pressé de background.success.boldest.default. |
| `background.warning.subtlest.default` | `--background-warning-subtlest-default` | `#fff6d4` | `#441f06` | Fond avertissement le plus léger, pour signaler un point d’attention non bloquant sans s’imposer. Exemples : Tag, IconTile et Card subtle warning. Texte en text.warning.bold.default ou text.neutral.boldest.default. |
| `background.warning.subtlest.hovered` | `--background-warning-subtlest-hovered` | `#ffe8a9` | `#7e4210` | État survolé de background.warning.subtlest.default. |
| `background.warning.subtlest.pressed` | `--background-warning-subtlest-pressed` | `#ffd672` | `#9c4f10` | État pressé de background.warning.subtlest.default. |
| `background.warning.subtle.default` | `--background-warning-subtle-default` | `#ffe8a9` | `#9c4f10` | Fond avertissement léger, un cran au-dessus de background.warning.subtlest.default, pour un marquage plus visible. Texte en text.warning.boldest.default. |
| `background.warning.subtle.hovered` | `--background-warning-subtle-hovered` | `#ffd672` | `#c56509` | État survolé de background.warning.subtle.default. |
| `background.warning.subtle.pressed` | `--background-warning-subtle-pressed` | `#feb939` | `#f68909` | État pressé de background.warning.subtle.default. |
| `background.warning.bold.default` | `--background-warning-bold-default` | `#feb939` | = | Fond avertissement plein, pour un point d’attention non bloquant qui doit ressortir. Exemples : Button contained warning, Banner, Badge et Tag bold. Texte en text.on-light-surface.neutral.boldest.default. |
| `background.warning.bold.hovered` | `--background-warning-bold-hovered` | `#fca013` | `#ffd672` | État survolé de background.warning.bold.default. |
| `background.warning.bold.pressed` | `--background-warning-bold-pressed` | `#f68909` | `#ffe8a9` | État pressé de background.warning.bold.default. |
| `background.warning.boldest.default` | `--background-warning-boldest-default` | `#9c4f10` | `#ffe8a9` | Fond avertissement le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, bandeau. Texte en text.inverted.boldest.default. Pour un contrôle, utiliser background.warning.bold.default. |
| `background.warning.boldest.hovered` | `--background-warning-boldest-hovered` | `#7e4210` | `#fff6d4` | État survolé de background.warning.boldest.default. |
| `background.warning.boldest.pressed` | `--background-warning-boldest-pressed` | `#441f06` | `#fffbed` | État pressé de background.warning.boldest.default. |
| `background.critical.subtlest.default` | `--background-critical-subtlest-default` | `#ffe1e1` | `#2e1717` | Fond critique le plus léger, pour signaler une erreur, un danger ou une action destructrice sans s’imposer. Exemples : Tag, IconTile et Card subtle critical. Texte en text.critical.bold.default ou text.neutral.boldest.default. |
| `background.critical.subtlest.hovered` | `--background-critical-subtlest-hovered` | `#ffc8c8` | `#821a1a` | État survolé de background.critical.subtlest.default. |
| `background.critical.subtlest.pressed` | `--background-critical-subtlest-pressed` | `#ffa2a2` | `#9d1717` | État pressé de background.critical.subtlest.default. |
| `background.critical.subtle.default` | `--background-critical-subtle-default` | `#ffc8c8` | `#9d1717` | Fond critique léger, un cran au-dessus de background.critical.subtlest.default, pour un marquage plus visible. Texte en text.critical.boldest.default. |
| `background.critical.subtle.hovered` | `--background-critical-subtle-hovered` | `#ffa2a2` | `#be1717` | État survolé de background.critical.subtle.default. |
| `background.critical.subtle.pressed` | `--background-critical-subtle-pressed` | `#fc6d6d` | `#e12121` | État pressé de background.critical.subtle.default. |
| `background.critical.bold.default` | `--background-critical-bold-default` | `#e12121` | = | Fond critique plein, pour une erreur, un danger ou une action destructrice qui doit ressortir. Exemples : Button contained critical, Banner, Badge et Tag bold. Texte en text.on-dark-surface.neutral.boldest.default. |
| `background.critical.bold.hovered` | `--background-critical-bold-hovered` | `#be1717` | `#f44040` | État survolé de background.critical.bold.default. |
| `background.critical.bold.pressed` | `--background-critical-bold-pressed` | `#9d1717` | `#fc6d6d` | État pressé de background.critical.bold.default. |
| `background.critical.boldest.default` | `--background-critical-boldest-default` | `#9d1717` | `#ffc8c8` | Fond critique le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, bandeau. Texte en text.inverted.boldest.default. Pour un contrôle, utiliser background.critical.bold.default. |
| `background.critical.boldest.hovered` | `--background-critical-boldest-hovered` | `#821a1a` | `#ffe1e1` | État survolé de background.critical.boldest.default. |
| `background.critical.boldest.pressed` | `--background-critical-boldest-pressed` | `#2e1717` | `#fef2f2` | État pressé de background.critical.boldest.default. |
| `background.information.subtlest.default` | `--background-information-subtlest-default` | `#ddf1ff` | `#023059` | Fond information le plus léger, pour signaler une information neutre ou une aide sans s’imposer. Exemples : Tag, IconTile et Card subtle information. Texte en text.information.bold.default ou text.neutral.boldest.default. |
| `background.information.subtlest.hovered` | `--background-information-subtlest-hovered` | `#b4e3ff` | `#034477` | État survolé de background.information.subtlest.default. |
| `background.information.subtlest.pressed` | `--background-information-subtlest-pressed` | `#71cdff` | `#005391` | État pressé de background.information.subtlest.default. |
| `background.information.subtle.default` | `--background-information-subtle-default` | `#b4e3ff` | `#005391` | Fond information léger, un cran au-dessus de background.information.subtlest.default, pour un marquage plus visible. Texte en text.information.boldest.default. |
| `background.information.subtle.hovered` | `--background-information-subtle-hovered` | `#71cdff` | `#0060b0` | État survolé de background.information.subtle.default. |
| `background.information.subtle.pressed` | `--background-information-subtle-pressed` | `#26b5ff` | `#0076d8` | État pressé de background.information.subtle.default. |
| `background.information.bold.default` | `--background-information-bold-default` | `#0076d8` | = | Fond information plein, pour une information neutre ou une aide qui doit ressortir. Exemples : Button contained information, Banner, Badge et Tag bold. Texte en text.on-dark-surface.neutral.boldest.default. |
| `background.information.bold.hovered` | `--background-information-bold-hovered` | `#0060b0` | `#009bfe` | État survolé de background.information.bold.default. |
| `background.information.bold.pressed` | `--background-information-bold-pressed` | `#005391` | `#26b5ff` | État pressé de background.information.bold.default. |
| `background.information.boldest.default` | `--background-information-boldest-default` | `#005391` | `#b4e3ff` | Fond information le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, bandeau. Texte en text.inverted.boldest.default. Pour un contrôle, utiliser background.information.bold.default. |
| `background.information.boldest.hovered` | `--background-information-boldest-hovered` | `#034477` | `#ddf1ff` | État survolé de background.information.boldest.default. |
| `background.information.boldest.pressed` | `--background-information-boldest-pressed` | `#023059` | `#eff8ff` | État pressé de background.information.boldest.default. |
| `background.accent.purple.subtlest.default` | `--background-accent-purple-subtlest-default` | `#e6e8f9` | `#292442` | Fond de l’accent purple le plus léger, pour marquer une catégorie sans s’imposer, sans sens de statut. Exemples : Tag, IconTile et Avatar purple. Texte en text.accent.purple.bold.default ou text.neutral.boldest.default. |
| `background.accent.purple.subtlest.hovered` | `--background-accent-purple-subtlest-hovered` | `#d1d4f4` | `#453d72` | État survolé de background.accent.purple.subtlest.default. |
| `background.accent.purple.subtlest.pressed` | `--background-accent-purple-subtlest-pressed` | `#b5b8ec` | `#51458e` | État pressé de background.accent.purple.subtlest.default. |
| `background.accent.purple.subtle.default` | `--background-accent-purple-subtle-default` | `#d1d4f4` | `#51458e` | Fond de l’accent purple léger, un cran au-dessus de background.accent.purple.subtlest.default, pour un marquage plus visible. Texte en text.accent.purple.boldest.default. |
| `background.accent.purple.subtle.hovered` | `--background-accent-purple-subtle-hovered` | `#b5b8ec` | `#5e4db2` | État survolé de background.accent.purple.subtle.default. |
| `background.accent.purple.subtle.pressed` | `--background-accent-purple-subtle-pressed` | `#9897e2` | `#6e5dc6` | État pressé de background.accent.purple.subtle.default. |
| `background.accent.purple.bold.default` | `--background-accent-purple-bold-default` | `#6e5dc6` | = | Fond de l’accent purple plein, pour une catégorie qui doit ressortir, sans sens de statut. Exemples : Banner announcement, Badge et Tag bold. Texte en text.on-dark-surface.neutral.boldest.default. |
| `background.accent.purple.bold.hovered` | `--background-accent-purple-bold-hovered` | `#5e4db2` | `#8270db` | État survolé de background.accent.purple.bold.default. |
| `background.accent.purple.bold.pressed` | `--background-accent-purple-bold-pressed` | `#453d72` | `#9897e2` | État pressé de background.accent.purple.bold.default. |
| `background.accent.purple.boldest.default` | `--background-accent-purple-boldest-default` | `#51458e` | `#d1d4f4` | Fond de l’accent purple le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, bandeau. Texte en text.inverted.boldest.default. Pour un contrôle, utiliser background.accent.purple.bold.default. |
| `background.accent.purple.boldest.hovered` | `--background-accent-purple-boldest-hovered` | `#453d72` | `#e6e8f9` | État survolé de background.accent.purple.boldest.default. |
| `background.accent.purple.boldest.pressed` | `--background-accent-purple-boldest-pressed` | `#292442` | `#f3f0ff` | État pressé de background.accent.purple.boldest.default. |
| `background.accent.teal.subtlest.default` | `--background-accent-teal-subtlest-default` | `#d5f1f8` | `#0f2b3d` | Fond de l’accent teal le plus léger, pour marquer une catégorie sans s’imposer, sans sens de statut. Exemples : Tag, IconTile et Avatar teal. Texte en text.accent.teal.bold.default ou text.neutral.boldest.default. |
| `background.accent.teal.subtlest.hovered` | `--background-accent-teal-subtlest-hovered` | `#afe3f2` | `#1f435a` | État survolé de background.accent.teal.subtlest.default. |
| `background.accent.teal.subtlest.pressed` | `--background-accent-teal-subtlest-pressed` | `#79cee7` | `#215069` | État pressé de background.accent.teal.subtlest.default. |
| `background.accent.teal.subtle.default` | `--background-accent-teal-subtle-default` | `#afe3f2` | `#215069` | Fond de l’accent teal léger, un cran au-dessus de background.accent.teal.subtlest.default, pour un marquage plus visible. Texte en text.accent.teal.boldest.default. |
| `background.accent.teal.subtle.hovered` | `--background-accent-teal-subtle-hovered` | `#79cee7` | `#1e6080` | État survolé de background.accent.teal.subtle.default. |
| `background.accent.teal.subtle.pressed` | `--background-accent-teal-subtle-pressed` | `#42b2d7` | `#1c759e` | État pressé de background.accent.teal.subtle.default. |
| `background.accent.teal.bold.default` | `--background-accent-teal-bold-default` | `#1c759e` | = | Fond de l’accent teal plein, pour une catégorie qui doit ressortir, sans sens de statut. Exemples : Badge et Tag bold. Texte en text.on-dark-surface.neutral.boldest.default. |
| `background.accent.teal.bold.hovered` | `--background-accent-teal-bold-hovered` | `#1e6080` | `#1f92bb` | État survolé de background.accent.teal.bold.default. |
| `background.accent.teal.bold.pressed` | `--background-accent-teal-bold-pressed` | `#215069` | `#42b2d7` | État pressé de background.accent.teal.bold.default. |
| `background.accent.teal.boldest.default` | `--background-accent-teal-boldest-default` | `#215069` | `#afe3f2` | Fond de l’accent teal le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, bandeau. Texte en text.inverted.boldest.default. Pour un contrôle, utiliser background.accent.teal.bold.default. |
| `background.accent.teal.boldest.hovered` | `--background-accent-teal-boldest-hovered` | `#1f435a` | `#d5f1f8` | État survolé de background.accent.teal.boldest.default. |
| `background.accent.teal.boldest.pressed` | `--background-accent-teal-boldest-pressed` | `#0f2b3d` | `#eefafd` | État pressé de background.accent.teal.boldest.default. |
| `background.accent.turquoise.subtlest.default` | `--background-accent-turquoise-subtlest-default` | `#c0fffc` | `#00373a` | Fond de l’accent turquoise le plus léger, pour marquer une catégorie sans s’imposer, sans sens de statut. Exemples : Tag, IconTile et Avatar turquoise. Texte en text.accent.turquoise.bold.default ou text.neutral.boldest.default. |
| `background.accent.turquoise.subtlest.hovered` | `--background-accent-turquoise-subtlest-hovered` | `#81fffb` | `#045d5d` | État survolé de background.accent.turquoise.subtlest.default. |
| `background.accent.turquoise.subtlest.pressed` | `--background-accent-turquoise-subtlest-pressed` | `#3afff9` | `#007271` | État pressé de background.accent.turquoise.subtlest.default. |
| `background.accent.turquoise.subtle.default` | `--background-accent-turquoise-subtle-default` | `#81fffb` | `#007271` | Fond de l’accent turquoise léger, un cran au-dessus de background.accent.turquoise.subtlest.default, pour un marquage plus visible. Texte en text.accent.turquoise.boldest.default. |
| `background.accent.turquoise.subtle.hovered` | `--background-accent-turquoise-subtle-hovered` | `#3afff9` | `#00918d` | État survolé de background.accent.turquoise.subtle.default. |
| `background.accent.turquoise.subtle.pressed` | `--background-accent-turquoise-subtle-pressed` | `#00ffef` | `#00b7b1` | État pressé de background.accent.turquoise.subtle.default. |
| `background.accent.turquoise.bold.default` | `--background-accent-turquoise-bold-default` | `#00b7b1` | = | Fond de l’accent turquoise plein, pour une catégorie qui doit ressortir, sans sens de statut. Exemples : Badge et Tag bold. Texte en text.on-light-surface.neutral.boldest.default. |
| `background.accent.turquoise.bold.hovered` | `--background-accent-turquoise-bold-hovered` | `#00e2d5` | = | État survolé de background.accent.turquoise.bold.default. |
| `background.accent.turquoise.bold.pressed` | `--background-accent-turquoise-bold-pressed` | `#00ffef` | = | État pressé de background.accent.turquoise.bold.default. |
| `background.accent.turquoise.boldest.default` | `--background-accent-turquoise-boldest-default` | `#007271` | `#81fffb` | Fond de l’accent turquoise le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, bandeau. Texte en text.inverted.boldest.default. Pour un contrôle, utiliser background.accent.turquoise.bold.default. |
| `background.accent.turquoise.boldest.hovered` | `--background-accent-turquoise-boldest-hovered` | `#045d5d` | `#c0fffc` | État survolé de background.accent.turquoise.boldest.default. |
| `background.accent.turquoise.boldest.pressed` | `--background-accent-turquoise-boldest-pressed` | `#00373a` | `#edfffd` | État pressé de background.accent.turquoise.boldest.default. |
| `background.accent.magenta.subtlest.default` | `--background-accent-magenta-subtlest-default` | `#f9eaf5` | `#47102d` | Fond de l’accent magenta le plus léger, pour marquer une catégorie sans s’imposer, sans sens de statut. Exemples : Tag, IconTile et Avatar magenta. Texte en text.accent.magenta.bold.default ou text.neutral.boldest.default. |
| `background.accent.magenta.subtlest.hovered` | `--background-accent-magenta-subtlest-hovered` | `#f6d4eb` | `#762550` | État survolé de background.accent.magenta.subtlest.default. |
| `background.accent.magenta.subtlest.pressed` | `--background-accent-magenta-subtlest-pressed` | `#efb2da` | `#8d275d` | État pressé de background.accent.magenta.subtlest.default. |
| `background.accent.magenta.subtle.default` | `--background-accent-magenta-subtle-default` | `#f6d4eb` | `#8d275d` | Fond de l’accent magenta léger, un cran au-dessus de background.accent.magenta.subtlest.default, pour un marquage plus visible. Texte en text.accent.magenta.boldest.default. |
| `background.accent.magenta.subtle.hovered` | `--background-accent-magenta-subtle-hovered` | `#efb2da` | `#aa2c6f` | État survolé de background.accent.magenta.subtle.default. |
| `background.accent.magenta.subtle.pressed` | `--background-accent-magenta-subtle-pressed` | `#e581c1` | `#c63c8a` | État pressé de background.accent.magenta.subtle.default. |
| `background.accent.magenta.bold.default` | `--background-accent-magenta-bold-default` | `#c63c8a` | = | Fond de l’accent magenta plein, pour une catégorie qui doit ressortir, sans sens de statut. Exemples : Badge et Tag bold. Texte en text.on-dark-surface.neutral.boldest.default. |
| `background.accent.magenta.bold.hovered` | `--background-accent-magenta-bold-hovered` | `#aa2c6f` | `#da62ac` | État survolé de background.accent.magenta.bold.default. |
| `background.accent.magenta.bold.pressed` | `--background-accent-magenta-bold-pressed` | `#8d275d` | `#e581c1` | État pressé de background.accent.magenta.bold.default. |
| `background.accent.magenta.boldest.default` | `--background-accent-magenta-boldest-default` | `#8d275d` | `#f6d4eb` | Fond de l’accent magenta le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, bandeau. Texte en text.inverted.boldest.default. Pour un contrôle, utiliser background.accent.magenta.bold.default. |
| `background.accent.magenta.boldest.hovered` | `--background-accent-magenta-boldest-hovered` | `#762550` | `#f9eaf5` | État survolé de background.accent.magenta.boldest.default. |
| `background.accent.magenta.boldest.pressed` | `--background-accent-magenta-boldest-pressed` | `#47102d` | `#fcf3f9` | État pressé de background.accent.magenta.boldest.default. |
| `background.accent.blue-grey.subtlest.default` | `--background-accent-blue-grey-subtlest-default` | `#eaedf4` | `#1e2533` | Fond de l’accent blue-grey le plus léger, pour marquer une catégorie sans s’imposer, sans sens de statut. Exemples : Tag, IconTile et Avatar blue-grey. Texte en text.accent.blue-grey.bold.default ou text.neutral.boldest.default. |
| `background.accent.blue-grey.subtlest.hovered` | `--background-accent-blue-grey-subtlest-hovered` | `#d1d9e6` | `#2c374b` | État survolé de background.accent.blue-grey.subtlest.default. |
| `background.accent.blue-grey.subtlest.pressed` | `--background-accent-blue-grey-subtlest-pressed` | `#a8b9d1` | `#32415a` | État pressé de background.accent.blue-grey.subtlest.default. |
| `background.accent.blue-grey.subtle.default` | `--background-accent-blue-grey-subtle-default` | `#d1d9e6` | `#32415a` | Fond de l’accent blue-grey léger, un cran au-dessus de background.accent.blue-grey.subtlest.default, pour un marquage plus visible. Texte en text.accent.blue-grey.boldest.default. |
| `background.accent.blue-grey.subtle.hovered` | `--background-accent-blue-grey-subtle-hovered` | `#a8b9d1` | `#384b6c` | État survolé de background.accent.blue-grey.subtle.default. |
| `background.accent.blue-grey.subtle.pressed` | `--background-accent-blue-grey-subtle-pressed` | `#7993b7` | `#455d84` | État pressé de background.accent.blue-grey.subtle.default. |
| `background.accent.blue-grey.bold.default` | `--background-accent-blue-grey-bold-default` | `#455d84` | = | Fond de l’accent blue-grey plein, pour une catégorie qui doit ressortir, sans sens de statut. Exemples : Badge et Tag bold. Texte en text.on-dark-surface.neutral.boldest.default. |
| `background.accent.blue-grey.bold.hovered` | `--background-accent-blue-grey-bold-hovered` | `#384b6c` | `#58759f` | État survolé de background.accent.blue-grey.bold.default. |
| `background.accent.blue-grey.bold.pressed` | `--background-accent-blue-grey-bold-pressed` | `#32415a` | `#7993b7` | État pressé de background.accent.blue-grey.bold.default. |
| `background.accent.blue-grey.boldest.default` | `--background-accent-blue-grey-boldest-default` | `#32415a` | `#d1d9e6` | Fond de l’accent blue-grey le plus contrasté, qui suit le thème, pour un bloc d’emphase. Exemples : carte bold, bandeau. Texte en text.inverted.boldest.default. Pour un contrôle, utiliser background.accent.blue-grey.bold.default. |
| `background.accent.blue-grey.boldest.hovered` | `--background-accent-blue-grey-boldest-hovered` | `#2c374b` | `#eaedf4` | État survolé de background.accent.blue-grey.boldest.default. |
| `background.accent.blue-grey.boldest.pressed` | `--background-accent-blue-grey-boldest-pressed` | `#1e2533` | `#f5f7fa` | État pressé de background.accent.blue-grey.boldest.default. |
| `background.field.default` | `--background-field-default` | `#ffffff` | `#252a2c` | Remplissage des champs et contrôles de saisie posés sur une surface. Exemples : champ de l’InputContainer, case non cochée, pouce du Switch. Texte en text.neutral.boldest.default. |
| `background.cycle.night.subtle.default` | `--background-cycle-night-subtle-default` | `#eff8ff` | `#023059` | Fond léger d’une vacation de nuit dans un planning. Exemples : cellule et légende de vacation de nuit. Texte en text.neutral.boldest.default. |
| `background.cycle.night.subtle.hovered` | `--background-cycle-night-subtle-hovered` | `#ddf1ff` | `#034477` | État survolé de background.cycle.night.subtle.default. |
| `background.cycle.night.subtle.pressed` | `--background-cycle-night-subtle-pressed` | `#b4e3ff` | `#005391` | État pressé de background.cycle.night.subtle.default. |
| `background.cycle.night.bold.default` | `--background-cycle-night-bold-default` | `#0060b0` | `#26b5ff` | Fond plein d’une vacation de nuit, pour un repère qui doit ressortir du planning. Exemple : pastille de vacation de nuit. Texte en text.inverted.boldest.default, icône en icon.inverted. |
| `background.cycle.night.bold.hovered` | `--background-cycle-night-bold-hovered` | `#005391` | `#71cdff` | État survolé de background.cycle.night.bold.default. |
| `background.cycle.night.bold.pressed` | `--background-cycle-night-bold-pressed` | `#034477` | `#b4e3ff` | État pressé de background.cycle.night.bold.default. |
| `background.cycle.day.subtle.default` | `--background-cycle-day-subtle-default` | `#fffbed` | `#7e4210` | Fond léger d’une vacation de jour dans un planning. Exemples : cellule et légende de vacation de jour. Texte en text.neutral.boldest.default. |
| `background.cycle.day.subtle.hovered` | `--background-cycle-day-subtle-hovered` | `#fff6d4` | `#9c4f10` | État survolé de background.cycle.day.subtle.default. |
| `background.cycle.day.subtle.pressed` | `--background-cycle-day-subtle-pressed` | `#ffe8a9` | `#c56509` | État pressé de background.cycle.day.subtle.default. |
| `background.cycle.day.bold.default` | `--background-cycle-day-bold-default` | `#feb939` | = | Fond plein d’une vacation de jour, pour un repère qui doit ressortir du planning. Exemple : pastille de vacation de jour. Texte en text.on-light-surface.neutral.boldest.default, icône en icon.on-light-surface. |
| `background.cycle.day.bold.hovered` | `--background-cycle-day-bold-hovered` | `#fca013` | `#ffd672` | État survolé de background.cycle.day.bold.default. |
| `background.cycle.day.bold.pressed` | `--background-cycle-day-bold-pressed` | `#f68909` | `#ffe8a9` | État pressé de background.cycle.day.bold.default. |
| `background.focused.default` | `--background-focused-default` | `#429aef` | `#66b8f4` | Indicateur de focus clavier quand il ne peut pas être une bordure. Exemples : cellule de Table, item de List, puce de Radio. Pour un anneau de focus, utiliser border.focused.default. |
| `background.scroll-shadow.default` | `--background-scroll-shadow-default` | `#d8dedf` | `#09090b` | Encre de l’ombre qui signale un contenu masqué au bord d’une zone défilante. Exemples : ombres de défilement de ScrollArea, corps de ModalDialog. |
| `background.scrollbar.default` | `--background-scrollbar-default` | `#6f8488` | `#8d9fa3` | Pouce d’un ascenseur stylé, lisible sur les surfaces du thème. Exemples : pouce de ScrollArea, ascenseur d’une zone défilante de Table ou de Menu. |
| `background.scrollbar.hovered` | `--background-scrollbar-hovered` | `#596b70` | `#b5c1c4` | État survolé de background.scrollbar.default. |
| `background.skeleton.default` | `--background-skeleton-default` | `rgba(9, 9, 11, 0.08)` | `rgba(255, 255, 255, 0.08)` | Remplissage d’un emplacement en cours de chargement, posé sur une surface. Exemples : Skeleton, carte et ligne de Table en chargement. |

### surface

Conteneurs empilés par profondeur, sans sens : page, creux, surélevé, couche modale, voile. Pour un fond qui signifie quelque chose, utiliser background.

- `surface.sunken` : Surface en creux sous la surface de base, avec ses états.
- `surface.raise` : Surface surélevée au-dessus de la page, avec ses états. À combiner avec une élévation.
- `surface.overlay` : Surface de la couche modale, au plus haut niveau.
- `surface.mask` : Voiles locaux posés sur un élément. Pour la couche modale plein écran, utiliser blanket.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `surface.default` | `--surface-default` | `#ffffff` | `#1d1d1f` | Surface de base de la page et des conteneurs à plat. Exemples : page, Table, List, SideNav, BottomNav, PageBar. Porte une profondeur, pas un sens : pour un fond qui signifie, utiliser background.*. |
| `surface.inverted` | `--surface-inverted` | `#3d3f43` | `#ffffff` | Surface inversée par rapport au thème, pour un bloc qui s’oppose à la page. Texte en text.inverted.boldest.default. Pour une surface Comète identique dans les deux thèmes, utiliser surface.comete. |
| `surface.comete` | `--surface-comete` | `#1e3661` | = | Surface de marque Comète, identique dans les deux thèmes. Exemples : en-tête, barre, bandeau. Sans état. Texte en text.on-dark-surface.neutral.boldest.default. |
| `surface.sunken.default` | `--surface-sunken-default` | `#f4f4f4` | `#18181a` | Surface en creux sous la surface de base. Exemples : fond de page derrière des cartes, zone de dépôt. Pour un champ de saisie, utiliser background.field.default. |
| `surface.raise.default` | `--surface-raise-default` | `#ffffff` | `#26272a` | Surface surélevée au-dessus de la page. Exemples : carte, tuile, panneau détaché. À combiner avec une élévation. Pas pour un calque flottant (utiliser surface.overlay.default). |
| `surface.raise.hovered` | `--surface-raise-hovered` | `#f8f8f8` | `#303134` | État survolé de surface.raise.default. |
| `surface.raise.pressed` | `--surface-raise-pressed` | `#f4f4f4` | `#3d3f43` | État pressé de surface.raise.default. |
| `surface.overlay.default` | `--surface-overlay-default` | `#ffffff` | `#303134` | Surface d’un calque flottant, niveau le plus haut, au-dessus de surface.raise.default. Exemples : Popover, menu, panneau des sélecteurs de date et d’heure, ModalDialog, Drawer, Spotlight. Une couche modale se pose sur blanket.default. |
| `surface.mask.default` | `--surface-mask-default` | `rgba(5, 12, 31, 0.49)` | `rgba(155, 180, 202, 0.5)` | Voile local posé sur un élément, pas sur l’écran : chargement d’une table ou d’une liste, média en cours d’envoi, zone inactive. Pour la couche modale plein écran, utiliser blanket.default. |
| `surface.mask.hovered` | `--surface-mask-hovered` | `rgba(8, 15, 33, 0.31)` | `rgba(191, 219, 248, 0.28)` | État survolé de surface.mask.default (média cliquable). |
| `surface.mask.pressed` | `--surface-mask-pressed` | `rgba(11, 18, 14, 0.14)` | `rgba(166, 197, 226, 0.16)` | État pressé de surface.mask.default (média cliquable). |

### text

Couleurs de texte. Pour chaque famille, quatre niveaux (subtlest, subtle, bold, boldest) et des états. Les familles on-dark-surface et on-light-surface restent fixes quel que soit le thème.

- `text.neutral` : Textes neutres de l’interface, du tertiaire (subtlest) au principal (boldest).
- `text.default` : Alias de text.neutral gardés le temps de la migration. Utiliser text.neutral.
- `text.inverted` : Textes sur surface.inverted et sur les fonds qui s’inversent avec le thème.
- `text.comete` : Textes Comète. primary pour les liens et actions textuelles, secondary pour l’identité Comète.
- `text.brand` : Textes de la charte du client, miroir des textes Comète, surchargés par BrandProvider.
- `text.selected` : Texte de l’élément sélectionné.
- `text.success` : Textes de statut succès.
- `text.warning` : Textes de statut avertissement.
- `text.critical` : Textes de statut critique : erreur, danger, action destructrice.
- `text.information` : Textes de statut information.
- `text.accent` : Textes d’accent catégoriels, sans sens de statut.
- `text.on-light-surface` : Textes fixes sur une surface claire fixe, identiques dans les deux thèmes. Exemple : fond warning bold.
- `text.on-dark-surface` : Textes fixes sur une surface sombre fixe, identiques dans les deux thèmes. Exemples : surface.comete, fonds bold colorés, Button contained.
- `text.cycle` : Textes du cycle jour et nuit.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `text.neutral.subtlest.default` | `--text-neutral-subtlest-default` | `#596b70` | `#8d9fa3` | Texte tertiaire. Exemples : placeholder, horodatage, aide sous un champ, jour hors du mois. Pas pour un texte essentiel ni pour un texte désactivé. |
| `text.neutral.subtlest.hovered` | `--text-neutral-subtlest-hovered` | `#49585b` | `#b5c1c4` | État survolé de text.neutral.subtlest.default. |
| `text.neutral.subtlest.pressed` | `--text-neutral-subtlest-pressed` | `#3f4a4d` | `#d8dedf` | État pressé de text.neutral.subtlest.default. |
| `text.neutral.subtle.default` | `--text-neutral-subtle-default` | `#49585b` | `#b5c1c4` | Texte secondaire. Exemples : description, aide de champ, en-tête de colonne, fil d’Ariane, libellé de navigation au repos. Pas pour l’information essentielle (utiliser text.neutral.boldest.default). |
| `text.neutral.subtle.hovered` | `--text-neutral-subtle-hovered` | `#3f4a4d` | `#d8dedf` | État survolé de text.neutral.subtle.default. |
| `text.neutral.subtle.pressed` | `--text-neutral-subtle-pressed` | `#374043` | `#eaedee` | État pressé de text.neutral.subtle.default. |
| `text.neutral.bold.default` | `--text-neutral-bold-default` | `#374043` | `#eaedee` | Texte appuyé, un cran sous le texte principal, pour une hiérarchie fine. Pour le texte courant, utiliser text.neutral.boldest.default. |
| `text.neutral.bold.hovered` | `--text-neutral-bold-hovered` | `#3f4a4d` | `#d8dedf` | État survolé de text.neutral.bold.default. |
| `text.neutral.bold.pressed` | `--text-neutral-bold-pressed` | `#49585b` | `#b5c1c4` | État pressé de text.neutral.bold.default. |
| `text.neutral.boldest.default` | `--text-neutral-boldest-default` | `#252a2c` | `#f7f8f8` | Texte principal : corps, titres, libellés, valeurs. Exemples : Heading, Text, libellé de champ, cellule de Table. Sur un fond bold, utiliser text.inverted.boldest.default. |
| `text.neutral.boldest.hovered` | `--text-neutral-boldest-hovered` | `#374043` | `#eaedee` | État survolé de text.neutral.boldest.default. |
| `text.neutral.boldest.pressed` | `--text-neutral-boldest-pressed` | `#3f4a4d` | `#d8dedf` | État pressé de text.neutral.boldest.default. |
| `text.inverted.subtlest.default` | `--text-inverted-subtlest-default` | `#6f8488` | = | Texte tertiaire sur surface.inverted et sur les fonds qui s’inversent avec le thème. Pas pour un texte essentiel. |
| `text.inverted.subtlest.hovered` | `--text-inverted-subtlest-hovered` | `#8d9fa3` | `#596b70` | État survolé de text.inverted.subtlest.default. |
| `text.inverted.subtlest.pressed` | `--text-inverted-subtlest-pressed` | `#b5c1c4` | `#49585b` | État pressé de text.inverted.subtlest.default. |
| `text.inverted.subtle.default` | `--text-inverted-subtle-default` | `#b5c1c4` | `#49585b` | Texte secondaire sur surface.inverted et sur les fonds qui s’inversent avec le thème, aux côtés de text.inverted.boldest.default. |
| `text.inverted.subtle.hovered` | `--text-inverted-subtle-hovered` | `#d8dedf` | `#3f4a4d` | État survolé de text.inverted.subtle.default. |
| `text.inverted.subtle.pressed` | `--text-inverted-subtle-pressed` | `#eaedee` | `#374043` | État pressé de text.inverted.subtle.default. |
| `text.inverted.bold.default` | `--text-inverted-bold-default` | `#eaedee` | `#374043` | Texte appuyé sur surface.inverted et sur les fonds qui s’inversent avec le thème, un cran sous text.inverted.boldest.default. |
| `text.inverted.bold.hovered` | `--text-inverted-bold-hovered` | `#d8dedf` | `#3f4a4d` | État survolé de text.inverted.bold.default. |
| `text.inverted.bold.pressed` | `--text-inverted-bold-pressed` | `#b5c1c4` | `#49585b` | État pressé de text.inverted.bold.default. |
| `text.inverted.boldest.default` | `--text-inverted-boldest-default` | `#ffffff` | `#252a2c` | Texte principal sur surface.inverted et sur les fonds qui s’inversent avec le thème. Exemples : Snackbar, Tag et Badge bold. Sur une surface sombre fixe, utiliser text.on-dark-surface.neutral.boldest.default. |
| `text.inverted.boldest.hovered` | `--text-inverted-boldest-hovered` | `rgba(255, 255, 255, 0.8)` | `#3f4a4d` | État survolé de text.inverted.boldest.default. |
| `text.inverted.boldest.pressed` | `--text-inverted-boldest-pressed` | `rgba(255, 255, 255, 0.7)` | `#49585b` | État pressé de text.inverted.boldest.default. |
| `text.comete.primary.subtlest.default` | `--text-comete-primary-subtlest-default` | `#429aef` | `#2c7ee4` | Texte Comète tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `text.comete.primary.subtlest.hovered` | `--text-comete-primary-subtlest-hovered` | `#2c7ee4` | `#429aef` | État survolé de text.comete.primary.subtlest.default. |
| `text.comete.primary.subtlest.pressed` | `--text-comete-primary-subtlest-pressed` | `#2467d1` | `#66b8f4` | État pressé de text.comete.primary.subtlest.default. |
| `text.comete.primary.subtle.default` | `--text-comete-primary-subtle-default` | `#2c7ee4` | `#429aef` | Texte Comète secondaire, aux côtés de text.comete.primary.bold.default. |
| `text.comete.primary.subtle.hovered` | `--text-comete-primary-subtle-hovered` | `#2467d1` | `#66b8f4` | État survolé de text.comete.primary.subtle.default. |
| `text.comete.primary.subtle.pressed` | `--text-comete-primary-subtle-pressed` | `#2354aa` | `#97d2f9` | État pressé de text.comete.primary.subtle.default. |
| `text.comete.primary.bold.default` | `--text-comete-primary-bold-default` | `#2467d1` | `#66b8f4` | Texte interactif Comète : lien, action textuelle. Exemple : Button link comete. Pour la charte du client, utiliser text.brand.bold.default. |
| `text.comete.primary.bold.hovered` | `--text-comete-primary-bold-hovered` | `#2354aa` | `#97d2f9` | État survolé de text.comete.primary.bold.default. |
| `text.comete.primary.bold.pressed` | `--text-comete-primary-bold-pressed` | `#224986` | `#c1e3fc` | État pressé de text.comete.primary.bold.default. |
| `text.comete.primary.boldest.default` | `--text-comete-primary-boldest-default` | `#2354aa` | `#97d2f9` | Texte Comète le plus contrasté, pour un titre ou un repère d’identité. Pas pour un lien ni un contrôle (utiliser text.comete.primary.bold.default). |
| `text.comete.primary.boldest.hovered` | `--text-comete-primary-boldest-hovered` | `#224986` | `#c1e3fc` | État survolé de text.comete.primary.boldest.default. |
| `text.comete.primary.boldest.pressed` | `--text-comete-primary-boldest-pressed` | `#1e3661` | `#dceefd` | État pressé de text.comete.primary.boldest.default. |
| `text.comete.secondary.bold.default` | `--text-comete-secondary-bold-default` | `#975309` | `#fff146` | Texte d’accent Comète aux couleurs secondaires de la marque, pour un mot mis en avant sur la surface du thème. Sur une surface sombre fixe, utiliser text.on-dark-surface.comete.secondary.bold.default. |
| `text.comete.secondary.bold.hovered` | `--text-comete-secondary-bold-hovered` | `#7c440b` | `#fffa86` | État survolé de text.comete.secondary.bold.default. |
| `text.comete.secondary.bold.pressed` | `--text-comete-secondary-bold-pressed` | `#482300` | `#fffcc5` | État pressé de text.comete.secondary.bold.default. |
| `text.brand.subtlest.default` | `--text-brand-subtlest-default` | `#429aef` | `#2c7ee4` | Miroir de text.comete.primary.subtlest.default pour la charte du client, surchargé par BrandProvider. |
| `text.brand.subtlest.hovered` | `--text-brand-subtlest-hovered` | `#2c7ee4` | `#429aef` | État survolé de text.brand.subtlest.default. |
| `text.brand.subtlest.pressed` | `--text-brand-subtlest-pressed` | `#2467d1` | `#66b8f4` | État pressé de text.brand.subtlest.default. |
| `text.brand.subtle.default` | `--text-brand-subtle-default` | `#2c7ee4` | `#429aef` | Miroir de text.comete.primary.subtle.default pour la charte du client, surchargé par BrandProvider. |
| `text.brand.subtle.hovered` | `--text-brand-subtle-hovered` | `#2467d1` | `#66b8f4` | État survolé de text.brand.subtle.default. |
| `text.brand.subtle.pressed` | `--text-brand-subtle-pressed` | `#2354aa` | `#97d2f9` | État pressé de text.brand.subtle.default. |
| `text.brand.bold.default` | `--text-brand-bold-default` | `#2467d1` | `#66b8f4` | Miroir de text.comete.primary.bold.default pour la charte du client, surchargé par BrandProvider. |
| `text.brand.bold.hovered` | `--text-brand-bold-hovered` | `#2354aa` | `#97d2f9` | État survolé de text.brand.bold.default. |
| `text.brand.bold.pressed` | `--text-brand-bold-pressed` | `#224986` | `#c1e3fc` | État pressé de text.brand.bold.default. |
| `text.brand.boldest.default` | `--text-brand-boldest-default` | `#2354aa` | `#c1e3fc` | Miroir de text.comete.primary.boldest.default pour la charte du client, surchargé par BrandProvider. |
| `text.brand.boldest.hovered` | `--text-brand-boldest-hovered` | `#224986` | `#dceefd` | État survolé de text.brand.boldest.default. |
| `text.brand.boldest.pressed` | `--text-brand-boldest-pressed` | `#1e3661` | `#f0f8fe` | État pressé de text.brand.boldest.default. |
| `text.selected.default` | `--text-selected-default` | `#2354aa` | `#c1e3fc` | Texte de l’élément sélectionné. Exemples : item de List, Menu, Select, SideNav, BottomNav, Avatar selected. Fond en background.selected.subtle.default, icône en icon.selected. |
| `text.success.subtlest.default` | `--text-success-subtlest-default` | `#0abf76` | `#009b60` | Texte succès tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `text.success.subtlest.hovered` | `--text-success-subtlest-hovered` | `#009b60` | `#0abf76` | État survolé de text.success.subtlest.default. |
| `text.success.subtlest.pressed` | `--text-success-subtlest-pressed` | `#00784d` | `#2fd88e` | État pressé de text.success.subtlest.default. |
| `text.success.subtle.default` | `--text-success-subtle-default` | `#009b60` | `#0abf76` | Texte succès secondaire, aux côtés de text.success.bold.default. |
| `text.success.subtle.hovered` | `--text-success-subtle-hovered` | `#00784d` | `#2fd88e` | État survolé de text.success.subtle.default. |
| `text.success.subtle.pressed` | `--text-success-subtle-pressed` | `#036240` | `#6aebae` | État pressé de text.success.subtle.default. |
| `text.success.bold.default` | `--text-success-bold-default` | `#00784d` | `#2fd88e` | Texte de statut succès de référence, pour une réussite ou un statut validé. Exemples : texte d’un message succès, Tag success. Sur un fond success plein, utiliser text.on-dark-surface.neutral.boldest.default. |
| `text.success.bold.hovered` | `--text-success-bold-hovered` | `#036240` | `#6aebae` | État survolé de text.success.bold.default. |
| `text.success.bold.pressed` | `--text-success-bold-pressed` | `#245041` | `#a4f6ca` | État pressé de text.success.bold.default. |
| `text.success.boldest.default` | `--text-success-boldest-default` | `#036240` | `#6aebae` | Texte succès le plus contrasté, pour un titre ou un texte d’emphase. Exemple : titre d’un encart success. |
| `text.success.boldest.hovered` | `--text-success-boldest-hovered` | `#245041` | `#a4f6ca` | État survolé de text.success.boldest.default. |
| `text.success.boldest.pressed` | `--text-success-boldest-pressed` | `#0e2d24` | `#d0fbe2` | État pressé de text.success.boldest.default. |
| `text.warning.subtlest.default` | `--text-warning-subtlest-default` | `#fca013` | `#f68909` | Texte avertissement tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `text.warning.subtlest.hovered` | `--text-warning-subtlest-hovered` | `#f68909` | `#fca013` | État survolé de text.warning.subtlest.default. |
| `text.warning.subtlest.pressed` | `--text-warning-subtlest-pressed` | `#c56509` | `#feb939` | État pressé de text.warning.subtlest.default. |
| `text.warning.subtle.default` | `--text-warning-subtle-default` | `#f68909` | `#fca013` | Texte avertissement secondaire, aux côtés de text.warning.bold.default. |
| `text.warning.subtle.hovered` | `--text-warning-subtle-hovered` | `#c56509` | `#feb939` | État survolé de text.warning.subtle.default. |
| `text.warning.subtle.pressed` | `--text-warning-subtle-pressed` | `#9c4f10` | `#ffd672` | État pressé de text.warning.subtle.default. |
| `text.warning.bold.default` | `--text-warning-bold-default` | `#c56509` | `#feb939` | Texte de statut avertissement de référence, pour un point d’attention non bloquant. Exemples : texte d’un message avertissement, Tag warning. Sur un fond warning plein, utiliser text.on-light-surface.neutral.boldest.default. |
| `text.warning.bold.hovered` | `--text-warning-bold-hovered` | `#9c4f10` | `#ffd672` | État survolé de text.warning.bold.default. |
| `text.warning.bold.pressed` | `--text-warning-bold-pressed` | `#7e4210` | `#ffe8a9` | État pressé de text.warning.bold.default. |
| `text.warning.boldest.default` | `--text-warning-boldest-default` | `#9c4f10` | `#ffd672` | Texte avertissement le plus contrasté, pour un titre ou un texte d’emphase. Exemple : titre d’un encart warning. |
| `text.warning.boldest.hovered` | `--text-warning-boldest-hovered` | `#7e4210` | `#ffe8a9` | État survolé de text.warning.boldest.default. |
| `text.warning.boldest.pressed` | `--text-warning-boldest-pressed` | `#441f06` | `#fff6d4` | État pressé de text.warning.boldest.default. |
| `text.critical.subtlest.default` | `--text-critical-subtlest-default` | `#f44040` | `#e12121` | Texte critique tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `text.critical.subtlest.hovered` | `--text-critical-subtlest-hovered` | `#e12121` | `#f44040` | État survolé de text.critical.subtlest.default. |
| `text.critical.subtlest.pressed` | `--text-critical-subtlest-pressed` | `#be1717` | `#fc6d6d` | État pressé de text.critical.subtlest.default. |
| `text.critical.subtle.default` | `--text-critical-subtle-default` | `#e12121` | `#f44040` | Texte critique secondaire, aux côtés de text.critical.bold.default. |
| `text.critical.subtle.hovered` | `--text-critical-subtle-hovered` | `#be1717` | `#fc6d6d` | État survolé de text.critical.subtle.default. |
| `text.critical.subtle.pressed` | `--text-critical-subtle-pressed` | `#9d1717` | `#ffa2a2` | État pressé de text.critical.subtle.default. |
| `text.critical.bold.default` | `--text-critical-bold-default` | `#be1717` | `#fc6d6d` | Texte de statut critique de référence, pour une erreur, un danger ou une action destructrice. Exemples : message d’erreur d’un champ, Tag critical. Sur un fond critical plein, utiliser text.on-dark-surface.neutral.boldest.default. |
| `text.critical.bold.hovered` | `--text-critical-bold-hovered` | `#9d1717` | `#ffa2a2` | État survolé de text.critical.bold.default. |
| `text.critical.bold.pressed` | `--text-critical-bold-pressed` | `#821a1a` | `#ffc8c8` | État pressé de text.critical.bold.default. |
| `text.critical.boldest.default` | `--text-critical-boldest-default` | `#9d1717` | `#ffc8c8` | Texte critique le plus contrasté, pour un titre ou un texte d’emphase. Exemple : titre d’un encart critical. |
| `text.critical.boldest.hovered` | `--text-critical-boldest-hovered` | `#821a1a` | `#ffe1e1` | État survolé de text.critical.boldest.default. |
| `text.critical.boldest.pressed` | `--text-critical-boldest-pressed` | `#2e1717` | `#fef2f2` | État pressé de text.critical.boldest.default. |
| `text.information.subtlest.default` | `--text-information-subtlest-default` | `#009bfe` | `#0076d8` | Texte information tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `text.information.subtlest.hovered` | `--text-information-subtlest-hovered` | `#0076d8` | `#009bfe` | État survolé de text.information.subtlest.default. |
| `text.information.subtlest.pressed` | `--text-information-subtlest-pressed` | `#0060b0` | `#26b5ff` | État pressé de text.information.subtlest.default. |
| `text.information.subtle.default` | `--text-information-subtle-default` | `#0076d8` | `#009bfe` | Texte information secondaire, aux côtés de text.information.bold.default. |
| `text.information.subtle.hovered` | `--text-information-subtle-hovered` | `#0060b0` | `#26b5ff` | État survolé de text.information.subtle.default. |
| `text.information.subtle.pressed` | `--text-information-subtle-pressed` | `#005391` | `#71cdff` | État pressé de text.information.subtle.default. |
| `text.information.bold.default` | `--text-information-bold-default` | `#0060b0` | `#26b5ff` | Texte de statut information de référence, pour une information neutre ou une aide. Exemples : texte d’un message information, Tag information. Sur un fond information plein, utiliser text.on-dark-surface.neutral.boldest.default. |
| `text.information.bold.hovered` | `--text-information-bold-hovered` | `#005391` | `#71cdff` | État survolé de text.information.bold.default. |
| `text.information.bold.pressed` | `--text-information-bold-pressed` | `#034477` | `#b4e3ff` | État pressé de text.information.bold.default. |
| `text.information.boldest.default` | `--text-information-boldest-default` | `#005391` | `#71cdff` | Texte information le plus contrasté, pour un titre ou un texte d’emphase. Exemple : titre d’un encart information. |
| `text.information.boldest.hovered` | `--text-information-boldest-hovered` | `#034477` | `#b4e3ff` | État survolé de text.information.boldest.default. |
| `text.information.boldest.pressed` | `--text-information-boldest-pressed` | `#023059` | `#ddf1ff` | État pressé de text.information.boldest.default. |
| `text.accent.purple.subtlest.default` | `--text-accent-purple-subtlest-default` | `#8270db` | `#6e5dc6` | Texte de l’accent purple tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `text.accent.purple.subtlest.hovered` | `--text-accent-purple-subtlest-hovered` | `#6e5dc6` | `#8270db` | État survolé de text.accent.purple.subtlest.default. |
| `text.accent.purple.subtlest.pressed` | `--text-accent-purple-subtlest-pressed` | `#5e4db2` | `#9897e2` | État pressé de text.accent.purple.subtlest.default. |
| `text.accent.purple.subtle.default` | `--text-accent-purple-subtle-default` | `#6e5dc6` | `#8270db` | Texte de l’accent purple secondaire, aux côtés de text.accent.purple.bold.default. |
| `text.accent.purple.subtle.hovered` | `--text-accent-purple-subtle-hovered` | `#5e4db2` | `#9897e2` | État survolé de text.accent.purple.subtle.default. |
| `text.accent.purple.subtle.pressed` | `--text-accent-purple-subtle-pressed` | `#51458e` | `#b5b8ec` | État pressé de text.accent.purple.subtle.default. |
| `text.accent.purple.bold.default` | `--text-accent-purple-bold-default` | `#5e4db2` | `#9897e2` | Texte de l’accent purple, catégoriel, sans sens de statut. Exemples : Tag purple, libellé d’une catégorie. |
| `text.accent.purple.bold.hovered` | `--text-accent-purple-bold-hovered` | `#51458e` | `#b5b8ec` | État survolé de text.accent.purple.bold.default. |
| `text.accent.purple.bold.pressed` | `--text-accent-purple-bold-pressed` | `#453d72` | `#d1d4f4` | État pressé de text.accent.purple.bold.default. |
| `text.accent.purple.boldest.default` | `--text-accent-purple-boldest-default` | `#51458e` | `#b5b8ec` | Texte de l’accent purple le plus contrasté. Exemples : initiales de l’Avatar purple, titre d’un encart purple. |
| `text.accent.purple.boldest.hovered` | `--text-accent-purple-boldest-hovered` | `#453d72` | `#d1d4f4` | État survolé de text.accent.purple.boldest.default. |
| `text.accent.purple.boldest.pressed` | `--text-accent-purple-boldest-pressed` | `#292442` | `#e6e8f9` | État pressé de text.accent.purple.boldest.default. |
| `text.accent.teal.subtlest.default` | `--text-accent-teal-subtlest-default` | `#1f92bb` | `#1c759e` | Texte de l’accent teal tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `text.accent.teal.subtlest.hovered` | `--text-accent-teal-subtlest-hovered` | `#1c759e` | `#1f92bb` | État survolé de text.accent.teal.subtlest.default. |
| `text.accent.teal.subtlest.pressed` | `--text-accent-teal-subtlest-pressed` | `#1e6080` | `#42b2d7` | État pressé de text.accent.teal.subtlest.default. |
| `text.accent.teal.subtle.default` | `--text-accent-teal-subtle-default` | `#1c759e` | `#1f92bb` | Texte de l’accent teal secondaire, aux côtés de text.accent.teal.bold.default. |
| `text.accent.teal.subtle.hovered` | `--text-accent-teal-subtle-hovered` | `#1e6080` | `#42b2d7` | État survolé de text.accent.teal.subtle.default. |
| `text.accent.teal.subtle.pressed` | `--text-accent-teal-subtle-pressed` | `#215069` | `#79cee7` | État pressé de text.accent.teal.subtle.default. |
| `text.accent.teal.bold.default` | `--text-accent-teal-bold-default` | `#1e6080` | `#42b2d7` | Texte de l’accent teal, catégoriel, sans sens de statut. Exemples : Tag teal, libellé d’une catégorie. |
| `text.accent.teal.bold.hovered` | `--text-accent-teal-bold-hovered` | `#215069` | `#79cee7` | État survolé de text.accent.teal.bold.default. |
| `text.accent.teal.bold.pressed` | `--text-accent-teal-bold-pressed` | `#1f435a` | `#afe3f2` | État pressé de text.accent.teal.bold.default. |
| `text.accent.teal.boldest.default` | `--text-accent-teal-boldest-default` | `#215069` | `#79cee7` | Texte de l’accent teal le plus contrasté. Exemples : initiales de l’Avatar teal, titre d’un encart teal. |
| `text.accent.teal.boldest.hovered` | `--text-accent-teal-boldest-hovered` | `#1f435a` | `#afe3f2` | État survolé de text.accent.teal.boldest.default. |
| `text.accent.teal.boldest.pressed` | `--text-accent-teal-boldest-pressed` | `#0f2b3d` | `#d5f1f8` | État pressé de text.accent.teal.boldest.default. |
| `text.accent.turquoise.subtlest.default` | `--text-accent-turquoise-subtlest-default` | `#00e2d5` | `#00b7b1` | Texte de l’accent turquoise tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `text.accent.turquoise.subtlest.hovered` | `--text-accent-turquoise-subtlest-hovered` | `#00b7b1` | `#00e2d5` | État survolé de text.accent.turquoise.subtlest.default. |
| `text.accent.turquoise.subtlest.pressed` | `--text-accent-turquoise-subtlest-pressed` | `#00918d` | `#00ffef` | État pressé de text.accent.turquoise.subtlest.default. |
| `text.accent.turquoise.subtle.default` | `--text-accent-turquoise-subtle-default` | `#00b7b1` | `#00e2d5` | Texte de l’accent turquoise secondaire, aux côtés de text.accent.turquoise.bold.default. |
| `text.accent.turquoise.subtle.hovered` | `--text-accent-turquoise-subtle-hovered` | `#00918d` | `#00ffef` | État survolé de text.accent.turquoise.subtle.default. |
| `text.accent.turquoise.subtle.pressed` | `--text-accent-turquoise-subtle-pressed` | `#007271` | `#3afff9` | État pressé de text.accent.turquoise.subtle.default. |
| `text.accent.turquoise.bold.default` | `--text-accent-turquoise-bold-default` | `#007271` | `#00ffef` | Texte de l’accent turquoise, catégoriel, sans sens de statut. Exemples : Tag turquoise, libellé d’une catégorie. |
| `text.accent.turquoise.bold.hovered` | `--text-accent-turquoise-bold-hovered` | `#045d5d` | `#3afff9` | État survolé de text.accent.turquoise.bold.default. |
| `text.accent.turquoise.bold.pressed` | `--text-accent-turquoise-bold-pressed` | `#00373a` | `#81fffb` | État pressé de text.accent.turquoise.bold.default. |
| `text.accent.turquoise.boldest.default` | `--text-accent-turquoise-boldest-default` | `#045d5d` | `#3afff9` | Texte de l’accent turquoise le plus contrasté. Exemples : initiales de l’Avatar turquoise, titre d’un encart turquoise. |
| `text.accent.turquoise.boldest.hovered` | `--text-accent-turquoise-boldest-hovered` | `#00373a` | `#81fffb` | État survolé de text.accent.turquoise.boldest.default. |
| `text.accent.turquoise.boldest.pressed` | `--text-accent-turquoise-boldest-pressed` | `#00373a` | `#c0fffc` | État pressé de text.accent.turquoise.boldest.default. |
| `text.accent.magenta.subtlest.default` | `--text-accent-magenta-subtlest-default` | `#da62ac` | `#c63c8a` | Texte de l’accent magenta tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `text.accent.magenta.subtlest.hovered` | `--text-accent-magenta-subtlest-hovered` | `#c63c8a` | `#da62ac` | État survolé de text.accent.magenta.subtlest.default. |
| `text.accent.magenta.subtlest.pressed` | `--text-accent-magenta-subtlest-pressed` | `#aa2c6f` | `#e581c1` | État pressé de text.accent.magenta.subtlest.default. |
| `text.accent.magenta.subtle.default` | `--text-accent-magenta-subtle-default` | `#c63c8a` | `#da62ac` | Texte de l’accent magenta secondaire, aux côtés de text.accent.magenta.bold.default. |
| `text.accent.magenta.subtle.hovered` | `--text-accent-magenta-subtle-hovered` | `#aa2c6f` | `#e581c1` | État survolé de text.accent.magenta.subtle.default. |
| `text.accent.magenta.subtle.pressed` | `--text-accent-magenta-subtle-pressed` | `#8d275d` | `#efb2da` | État pressé de text.accent.magenta.subtle.default. |
| `text.accent.magenta.bold.default` | `--text-accent-magenta-bold-default` | `#aa2c6f` | `#e581c1` | Texte de l’accent magenta, catégoriel, sans sens de statut. Exemples : Tag magenta, libellé d’une catégorie. |
| `text.accent.magenta.bold.hovered` | `--text-accent-magenta-bold-hovered` | `#8d275d` | `#efb2da` | État survolé de text.accent.magenta.bold.default. |
| `text.accent.magenta.bold.pressed` | `--text-accent-magenta-bold-pressed` | `#762550` | `#f6d4eb` | État pressé de text.accent.magenta.bold.default. |
| `text.accent.magenta.boldest.default` | `--text-accent-magenta-boldest-default` | `#8d275d` | `#efb2da` | Texte de l’accent magenta le plus contrasté. Exemples : initiales de l’Avatar magenta, titre d’un encart magenta. |
| `text.accent.magenta.boldest.hovered` | `--text-accent-magenta-boldest-hovered` | `#762550` | `#f6d4eb` | État survolé de text.accent.magenta.boldest.default. |
| `text.accent.magenta.boldest.pressed` | `--text-accent-magenta-boldest-pressed` | `#47102d` | `#f9eaf5` | État pressé de text.accent.magenta.boldest.default. |
| `text.accent.blue-grey.subtlest.default` | `--text-accent-blue-grey-subtlest-default` | `#58759f` | `#455d84` | Texte de l’accent blue-grey tertiaire, pour une mention discrète. Pas pour un texte essentiel. |
| `text.accent.blue-grey.subtlest.hovered` | `--text-accent-blue-grey-subtlest-hovered` | `#455d84` | `#58759f` | État survolé de text.accent.blue-grey.subtlest.default. |
| `text.accent.blue-grey.subtlest.pressed` | `--text-accent-blue-grey-subtlest-pressed` | `#384b6c` | `#7993b7` | État pressé de text.accent.blue-grey.subtlest.default. |
| `text.accent.blue-grey.subtle.default` | `--text-accent-blue-grey-subtle-default` | `#455d84` | `#58759f` | Texte de l’accent blue-grey secondaire, aux côtés de text.accent.blue-grey.bold.default. |
| `text.accent.blue-grey.subtle.hovered` | `--text-accent-blue-grey-subtle-hovered` | `#384b6c` | `#7993b7` | État survolé de text.accent.blue-grey.subtle.default. |
| `text.accent.blue-grey.subtle.pressed` | `--text-accent-blue-grey-subtle-pressed` | `#32415a` | `#a8b9d1` | État pressé de text.accent.blue-grey.subtle.default. |
| `text.accent.blue-grey.bold.default` | `--text-accent-blue-grey-bold-default` | `#384b6c` | `#7993b7` | Texte de l’accent blue-grey, catégoriel, sans sens de statut. Exemples : Tag blue-grey, libellé d’une catégorie. |
| `text.accent.blue-grey.bold.hovered` | `--text-accent-blue-grey-bold-hovered` | `#32415a` | `#a8b9d1` | État survolé de text.accent.blue-grey.bold.default. |
| `text.accent.blue-grey.bold.pressed` | `--text-accent-blue-grey-bold-pressed` | `#2c374b` | `#d1d9e6` | État pressé de text.accent.blue-grey.bold.default. |
| `text.accent.blue-grey.boldest.default` | `--text-accent-blue-grey-boldest-default` | `#32415a` | `#a8b9d1` | Texte de l’accent blue-grey le plus contrasté. Exemples : initiales de l’Avatar blue-grey, titre d’un encart blue-grey. |
| `text.accent.blue-grey.boldest.hovered` | `--text-accent-blue-grey-boldest-hovered` | `#2c374b` | `#d1d9e6` | État survolé de text.accent.blue-grey.boldest.default. |
| `text.accent.blue-grey.boldest.pressed` | `--text-accent-blue-grey-boldest-pressed` | `#1e2533` | `#eaedf4` | État pressé de text.accent.blue-grey.boldest.default. |
| `text.on-light-surface.neutral.subtlest.default` | `--text-on-light-surface-neutral-subtlest-default` | `#6f8488` | = | Texte tertiaire foncé fixe sur une surface claire fixe, aux côtés de text.on-light-surface.neutral.boldest.default. |
| `text.on-light-surface.neutral.subtlest.hovered` | `--text-on-light-surface-neutral-subtlest-hovered` | `#596b70` | = | État survolé de text.on-light-surface.neutral.subtlest.default. |
| `text.on-light-surface.neutral.subtlest.pressed` | `--text-on-light-surface-neutral-subtlest-pressed` | `#49585b` | = | État pressé de text.on-light-surface.neutral.subtlest.default. |
| `text.on-light-surface.neutral.subtle.default` | `--text-on-light-surface-neutral-subtle-default` | `#49585b` | = | Texte secondaire foncé fixe sur une surface claire fixe, aux côtés de text.on-light-surface.neutral.boldest.default. |
| `text.on-light-surface.neutral.subtle.hovered` | `--text-on-light-surface-neutral-subtle-hovered` | `#3f4a4d` | = | État survolé de text.on-light-surface.neutral.subtle.default. |
| `text.on-light-surface.neutral.subtle.pressed` | `--text-on-light-surface-neutral-subtle-pressed` | `#374043` | = | État pressé de text.on-light-surface.neutral.subtle.default. |
| `text.on-light-surface.neutral.bold.default` | `--text-on-light-surface-neutral-bold-default` | `#374043` | = | Texte appuyé foncé fixe sur une surface claire fixe, un cran sous text.on-light-surface.neutral.boldest.default. |
| `text.on-light-surface.neutral.bold.hovered` | `--text-on-light-surface-neutral-bold-hovered` | `#3f4a4d` | = | État survolé de text.on-light-surface.neutral.bold.default. |
| `text.on-light-surface.neutral.bold.pressed` | `--text-on-light-surface-neutral-bold-pressed` | `#49585b` | = | État pressé de text.on-light-surface.neutral.bold.default. |
| `text.on-light-surface.neutral.boldest.default` | `--text-on-light-surface-neutral-boldest-default` | `#252a2c` | = | Texte foncé fixe sur une surface claire fixe, identique dans les deux thèmes. Exemples : Banner, Tag, Badge et Button warning. Pour un fond qui suit le thème, utiliser text.neutral.boldest.default. |
| `text.on-light-surface.neutral.boldest.hovered` | `--text-on-light-surface-neutral-boldest-hovered` | `#374043` | = | État survolé de text.on-light-surface.neutral.boldest.default. |
| `text.on-light-surface.neutral.boldest.pressed` | `--text-on-light-surface-neutral-boldest-pressed` | `#3f4a4d` | = | État pressé de text.on-light-surface.neutral.boldest.default. |
| `text.on-light-surface.comete.primary.subtlest.default` | `--text-on-light-surface-comete-primary-subtlest-default` | `#429aef` | = | Texte Comète fixe tertiaire sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.comete.primary.subtlest.hovered` | `--text-on-light-surface-comete-primary-subtlest-hovered` | `#2c7ee4` | = | État survolé de text.on-light-surface.comete.primary.subtlest.default. |
| `text.on-light-surface.comete.primary.subtlest.pressed` | `--text-on-light-surface-comete-primary-subtlest-pressed` | `#2467d1` | = | État pressé de text.on-light-surface.comete.primary.subtlest.default. |
| `text.on-light-surface.comete.primary.subtle.default` | `--text-on-light-surface-comete-primary-subtle-default` | `#2c7ee4` | = | Texte Comète fixe secondaire sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.comete.primary.subtle.hovered` | `--text-on-light-surface-comete-primary-subtle-hovered` | `#2467d1` | = | État survolé de text.on-light-surface.comete.primary.subtle.default. |
| `text.on-light-surface.comete.primary.subtle.pressed` | `--text-on-light-surface-comete-primary-subtle-pressed` | `#2354aa` | = | État pressé de text.on-light-surface.comete.primary.subtle.default. |
| `text.on-light-surface.comete.primary.bold.default` | `--text-on-light-surface-comete-primary-bold-default` | `#2467d1` | = | Texte Comète fixe de référence sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.comete.primary.bold.hovered` | `--text-on-light-surface-comete-primary-bold-hovered` | `#2354aa` | = | État survolé de text.on-light-surface.comete.primary.bold.default. |
| `text.on-light-surface.comete.primary.bold.pressed` | `--text-on-light-surface-comete-primary-bold-pressed` | `#224986` | = | État pressé de text.on-light-surface.comete.primary.bold.default. |
| `text.on-light-surface.comete.primary.boldest.default` | `--text-on-light-surface-comete-primary-boldest-default` | `#2354aa` | = | Texte Comète fixe le plus contrasté sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.comete.primary.boldest.hovered` | `--text-on-light-surface-comete-primary-boldest-hovered` | `#224986` | = | État survolé de text.on-light-surface.comete.primary.boldest.default. |
| `text.on-light-surface.comete.primary.boldest.pressed` | `--text-on-light-surface-comete-primary-boldest-pressed` | `#1e3661` | = | État pressé de text.on-light-surface.comete.primary.boldest.default. |
| `text.on-light-surface.brand.subtlest.default` | `--text-on-light-surface-brand-subtlest-default` | `#429aef` | = | Miroir de text.on-light-surface.comete.primary.subtlest.default pour la charte du client, surchargé par BrandProvider. |
| `text.on-light-surface.brand.subtlest.hovered` | `--text-on-light-surface-brand-subtlest-hovered` | `#2c7ee4` | = | État survolé de text.on-light-surface.brand.subtlest.default. |
| `text.on-light-surface.brand.subtlest.pressed` | `--text-on-light-surface-brand-subtlest-pressed` | `#2467d1` | = | État pressé de text.on-light-surface.brand.subtlest.default. |
| `text.on-light-surface.brand.subtle.default` | `--text-on-light-surface-brand-subtle-default` | `#2c7ee4` | = | Miroir de text.on-light-surface.comete.primary.subtle.default pour la charte du client, surchargé par BrandProvider. |
| `text.on-light-surface.brand.subtle.hovered` | `--text-on-light-surface-brand-subtle-hovered` | `#2467d1` | = | État survolé de text.on-light-surface.brand.subtle.default. |
| `text.on-light-surface.brand.subtle.pressed` | `--text-on-light-surface-brand-subtle-pressed` | `#2354aa` | = | État pressé de text.on-light-surface.brand.subtle.default. |
| `text.on-light-surface.brand.bold.default` | `--text-on-light-surface-brand-bold-default` | `#2467d1` | = | Miroir de text.on-light-surface.comete.primary.bold.default pour la charte du client, surchargé par BrandProvider. |
| `text.on-light-surface.brand.bold.hovered` | `--text-on-light-surface-brand-bold-hovered` | `#2354aa` | = | État survolé de text.on-light-surface.brand.bold.default. |
| `text.on-light-surface.brand.bold.pressed` | `--text-on-light-surface-brand-bold-pressed` | `#224986` | = | État pressé de text.on-light-surface.brand.bold.default. |
| `text.on-light-surface.brand.boldest.default` | `--text-on-light-surface-brand-boldest-default` | `#2354aa` | = | Miroir de text.on-light-surface.comete.primary.boldest.default pour la charte du client, surchargé par BrandProvider. |
| `text.on-light-surface.brand.boldest.hovered` | `--text-on-light-surface-brand-boldest-hovered` | `#224986` | = | État survolé de text.on-light-surface.brand.boldest.default. |
| `text.on-light-surface.brand.boldest.pressed` | `--text-on-light-surface-brand-boldest-pressed` | `#1e3661` | = | État pressé de text.on-light-surface.brand.boldest.default. |
| `text.on-light-surface.success.subtlest.default` | `--text-on-light-surface-success-subtlest-default` | `#0abf76` | = | Texte succès fixe tertiaire sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.success.subtlest.hovered` | `--text-on-light-surface-success-subtlest-hovered` | `#009b60` | = | État survolé de text.on-light-surface.success.subtlest.default. |
| `text.on-light-surface.success.subtlest.pressed` | `--text-on-light-surface-success-subtlest-pressed` | `#00784d` | = | État pressé de text.on-light-surface.success.subtlest.default. |
| `text.on-light-surface.success.subtle.default` | `--text-on-light-surface-success-subtle-default` | `#009b60` | = | Texte succès fixe secondaire sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.success.subtle.hovered` | `--text-on-light-surface-success-subtle-hovered` | `#00784d` | = | État survolé de text.on-light-surface.success.subtle.default. |
| `text.on-light-surface.success.subtle.pressed` | `--text-on-light-surface-success-subtle-pressed` | `#036240` | = | État pressé de text.on-light-surface.success.subtle.default. |
| `text.on-light-surface.success.bold.default` | `--text-on-light-surface-success-bold-default` | `#00784d` | = | Texte succès fixe de référence sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.success.bold.hovered` | `--text-on-light-surface-success-bold-hovered` | `#036240` | = | État survolé de text.on-light-surface.success.bold.default. |
| `text.on-light-surface.success.bold.pressed` | `--text-on-light-surface-success-bold-pressed` | `#245041` | = | État pressé de text.on-light-surface.success.bold.default. |
| `text.on-light-surface.success.boldest.default` | `--text-on-light-surface-success-boldest-default` | `#036240` | = | Texte succès fixe le plus contrasté sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.success.boldest.hovered` | `--text-on-light-surface-success-boldest-hovered` | `#245041` | = | État survolé de text.on-light-surface.success.boldest.default. |
| `text.on-light-surface.success.boldest.pressed` | `--text-on-light-surface-success-boldest-pressed` | `#0e2d24` | = | État pressé de text.on-light-surface.success.boldest.default. |
| `text.on-light-surface.warning.subtlest.default` | `--text-on-light-surface-warning-subtlest-default` | `#fca013` | = | Texte avertissement fixe tertiaire sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.warning.subtlest.hovered` | `--text-on-light-surface-warning-subtlest-hovered` | `#f68909` | = | État survolé de text.on-light-surface.warning.subtlest.default. |
| `text.on-light-surface.warning.subtlest.pressed` | `--text-on-light-surface-warning-subtlest-pressed` | `#c56509` | = | État pressé de text.on-light-surface.warning.subtlest.default. |
| `text.on-light-surface.warning.subtle.default` | `--text-on-light-surface-warning-subtle-default` | `#f68909` | = | Texte avertissement fixe secondaire sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.warning.subtle.hovered` | `--text-on-light-surface-warning-subtle-hovered` | `#c56509` | = | État survolé de text.on-light-surface.warning.subtle.default. |
| `text.on-light-surface.warning.subtle.pressed` | `--text-on-light-surface-warning-subtle-pressed` | `#9c4f10` | = | État pressé de text.on-light-surface.warning.subtle.default. |
| `text.on-light-surface.warning.bold.default` | `--text-on-light-surface-warning-bold-default` | `#c56509` | = | Texte avertissement fixe de référence sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.warning.bold.hovered` | `--text-on-light-surface-warning-bold-hovered` | `#9c4f10` | = | État survolé de text.on-light-surface.warning.bold.default. |
| `text.on-light-surface.warning.bold.pressed` | `--text-on-light-surface-warning-bold-pressed` | `#7e4210` | = | État pressé de text.on-light-surface.warning.bold.default. |
| `text.on-light-surface.warning.boldest.default` | `--text-on-light-surface-warning-boldest-default` | `#9c4f10` | = | Texte avertissement fixe le plus contrasté sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.warning.boldest.hovered` | `--text-on-light-surface-warning-boldest-hovered` | `#7e4210` | = | État survolé de text.on-light-surface.warning.boldest.default. |
| `text.on-light-surface.warning.boldest.pressed` | `--text-on-light-surface-warning-boldest-pressed` | `#441f06` | = | État pressé de text.on-light-surface.warning.boldest.default. |
| `text.on-light-surface.critical.subtlest.default` | `--text-on-light-surface-critical-subtlest-default` | `#f44040` | = | Texte critique fixe tertiaire sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.critical.subtlest.hovered` | `--text-on-light-surface-critical-subtlest-hovered` | `#e12121` | = | État survolé de text.on-light-surface.critical.subtlest.default. |
| `text.on-light-surface.critical.subtlest.pressed` | `--text-on-light-surface-critical-subtlest-pressed` | `#be1717` | = | État pressé de text.on-light-surface.critical.subtlest.default. |
| `text.on-light-surface.critical.subtle.default` | `--text-on-light-surface-critical-subtle-default` | `#e12121` | = | Texte critique fixe secondaire sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.critical.subtle.hovered` | `--text-on-light-surface-critical-subtle-hovered` | `#be1717` | = | État survolé de text.on-light-surface.critical.subtle.default. |
| `text.on-light-surface.critical.subtle.pressed` | `--text-on-light-surface-critical-subtle-pressed` | `#9d1717` | = | État pressé de text.on-light-surface.critical.subtle.default. |
| `text.on-light-surface.critical.bold.default` | `--text-on-light-surface-critical-bold-default` | `#be1717` | = | Texte critique fixe de référence sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.critical.bold.hovered` | `--text-on-light-surface-critical-bold-hovered` | `#9d1717` | = | État survolé de text.on-light-surface.critical.bold.default. |
| `text.on-light-surface.critical.bold.pressed` | `--text-on-light-surface-critical-bold-pressed` | `#821a1a` | = | État pressé de text.on-light-surface.critical.bold.default. |
| `text.on-light-surface.critical.boldest.default` | `--text-on-light-surface-critical-boldest-default` | `#9d1717` | = | Texte critique fixe le plus contrasté sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.critical.boldest.hovered` | `--text-on-light-surface-critical-boldest-hovered` | `#821a1a` | = | État survolé de text.on-light-surface.critical.boldest.default. |
| `text.on-light-surface.critical.boldest.pressed` | `--text-on-light-surface-critical-boldest-pressed` | `#2e1717` | = | État pressé de text.on-light-surface.critical.boldest.default. |
| `text.on-light-surface.information.subtlest.default` | `--text-on-light-surface-information-subtlest-default` | `#009bfe` | = | Texte information fixe tertiaire sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.information.subtlest.hovered` | `--text-on-light-surface-information-subtlest-hovered` | `#0076d8` | = | État survolé de text.on-light-surface.information.subtlest.default. |
| `text.on-light-surface.information.subtlest.pressed` | `--text-on-light-surface-information-subtlest-pressed` | `#0060b0` | = | État pressé de text.on-light-surface.information.subtlest.default. |
| `text.on-light-surface.information.subtle.default` | `--text-on-light-surface-information-subtle-default` | `#0076d8` | = | Texte information fixe secondaire sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.information.subtle.hovered` | `--text-on-light-surface-information-subtle-hovered` | `#0060b0` | = | État survolé de text.on-light-surface.information.subtle.default. |
| `text.on-light-surface.information.subtle.pressed` | `--text-on-light-surface-information-subtle-pressed` | `#005391` | = | État pressé de text.on-light-surface.information.subtle.default. |
| `text.on-light-surface.information.bold.default` | `--text-on-light-surface-information-bold-default` | `#0060b0` | = | Texte information fixe de référence sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.information.bold.hovered` | `--text-on-light-surface-information-bold-hovered` | `#005391` | = | État survolé de text.on-light-surface.information.bold.default. |
| `text.on-light-surface.information.bold.pressed` | `--text-on-light-surface-information-bold-pressed` | `#034477` | = | État pressé de text.on-light-surface.information.bold.default. |
| `text.on-light-surface.information.boldest.default` | `--text-on-light-surface-information-boldest-default` | `#005391` | = | Texte information fixe le plus contrasté sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.information.boldest.hovered` | `--text-on-light-surface-information-boldest-hovered` | `#034477` | = | État survolé de text.on-light-surface.information.boldest.default. |
| `text.on-light-surface.information.boldest.pressed` | `--text-on-light-surface-information-boldest-pressed` | `#023059` | = | État pressé de text.on-light-surface.information.boldest.default. |
| `text.on-light-surface.accent.purple.subtlest.default` | `--text-on-light-surface-accent-purple-subtlest-default` | `#8270db` | = | Texte de l’accent purple tertiaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.purple.subtlest.hovered` | `--text-on-light-surface-accent-purple-subtlest-hovered` | `#6e5dc6` | = | État survolé de text.on-light-surface.accent.purple.subtlest.default. |
| `text.on-light-surface.accent.purple.subtlest.pressed` | `--text-on-light-surface-accent-purple-subtlest-pressed` | `#5e4db2` | = | État pressé de text.on-light-surface.accent.purple.subtlest.default. |
| `text.on-light-surface.accent.purple.subtle.default` | `--text-on-light-surface-accent-purple-subtle-default` | `#6e5dc6` | = | Texte de l’accent purple secondaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.purple.subtle.hovered` | `--text-on-light-surface-accent-purple-subtle-hovered` | `#5e4db2` | = | État survolé de text.on-light-surface.accent.purple.subtle.default. |
| `text.on-light-surface.accent.purple.subtle.pressed` | `--text-on-light-surface-accent-purple-subtle-pressed` | `#51458e` | = | État pressé de text.on-light-surface.accent.purple.subtle.default. |
| `text.on-light-surface.accent.purple.bold.default` | `--text-on-light-surface-accent-purple-bold-default` | `#5e4db2` | = | Texte de l’accent purple de référence fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.purple.bold.hovered` | `--text-on-light-surface-accent-purple-bold-hovered` | `#51458e` | = | État survolé de text.on-light-surface.accent.purple.bold.default. |
| `text.on-light-surface.accent.purple.bold.pressed` | `--text-on-light-surface-accent-purple-bold-pressed` | `#453d72` | = | État pressé de text.on-light-surface.accent.purple.bold.default. |
| `text.on-light-surface.accent.purple.boldest.default` | `--text-on-light-surface-accent-purple-boldest-default` | `#51458e` | = | Texte de l’accent purple le plus contrasté fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.purple.boldest.hovered` | `--text-on-light-surface-accent-purple-boldest-hovered` | `#453d72` | = | État survolé de text.on-light-surface.accent.purple.boldest.default. |
| `text.on-light-surface.accent.purple.boldest.pressed` | `--text-on-light-surface-accent-purple-boldest-pressed` | `#292442` | = | État pressé de text.on-light-surface.accent.purple.boldest.default. |
| `text.on-light-surface.accent.teal.subtlest.default` | `--text-on-light-surface-accent-teal-subtlest-default` | `#1f92bb` | = | Texte de l’accent teal tertiaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.teal.subtlest.hovered` | `--text-on-light-surface-accent-teal-subtlest-hovered` | `#1c759e` | = | État survolé de text.on-light-surface.accent.teal.subtlest.default. |
| `text.on-light-surface.accent.teal.subtlest.pressed` | `--text-on-light-surface-accent-teal-subtlest-pressed` | `#1e6080` | = | État pressé de text.on-light-surface.accent.teal.subtlest.default. |
| `text.on-light-surface.accent.teal.subtle.default` | `--text-on-light-surface-accent-teal-subtle-default` | `#1c759e` | = | Texte de l’accent teal secondaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.teal.subtle.hovered` | `--text-on-light-surface-accent-teal-subtle-hovered` | `#1e6080` | = | État survolé de text.on-light-surface.accent.teal.subtle.default. |
| `text.on-light-surface.accent.teal.subtle.pressed` | `--text-on-light-surface-accent-teal-subtle-pressed` | `#215069` | = | État pressé de text.on-light-surface.accent.teal.subtle.default. |
| `text.on-light-surface.accent.teal.bold.default` | `--text-on-light-surface-accent-teal-bold-default` | `#1e6080` | = | Texte de l’accent teal de référence fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.teal.bold.hovered` | `--text-on-light-surface-accent-teal-bold-hovered` | `#215069` | = | État survolé de text.on-light-surface.accent.teal.bold.default. |
| `text.on-light-surface.accent.teal.bold.pressed` | `--text-on-light-surface-accent-teal-bold-pressed` | `#1f435a` | = | État pressé de text.on-light-surface.accent.teal.bold.default. |
| `text.on-light-surface.accent.teal.boldest.default` | `--text-on-light-surface-accent-teal-boldest-default` | `#215069` | = | Texte de l’accent teal le plus contrasté fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.teal.boldest.hovered` | `--text-on-light-surface-accent-teal-boldest-hovered` | `#1f435a` | = | État survolé de text.on-light-surface.accent.teal.boldest.default. |
| `text.on-light-surface.accent.teal.boldest.pressed` | `--text-on-light-surface-accent-teal-boldest-pressed` | `#0f2b3d` | = | État pressé de text.on-light-surface.accent.teal.boldest.default. |
| `text.on-light-surface.accent.turquoise.subtlest.default` | `--text-on-light-surface-accent-turquoise-subtlest-default` | `#00e2d5` | = | Texte de l’accent turquoise tertiaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.turquoise.subtlest.hovered` | `--text-on-light-surface-accent-turquoise-subtlest-hovered` | `#00b7b1` | = | État survolé de text.on-light-surface.accent.turquoise.subtlest.default. |
| `text.on-light-surface.accent.turquoise.subtlest.pressed` | `--text-on-light-surface-accent-turquoise-subtlest-pressed` | `#00918d` | = | État pressé de text.on-light-surface.accent.turquoise.subtlest.default. |
| `text.on-light-surface.accent.turquoise.subtle.default` | `--text-on-light-surface-accent-turquoise-subtle-default` | `#00b7b1` | = | Texte de l’accent turquoise secondaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.turquoise.subtle.hovered` | `--text-on-light-surface-accent-turquoise-subtle-hovered` | `#00918d` | = | État survolé de text.on-light-surface.accent.turquoise.subtle.default. |
| `text.on-light-surface.accent.turquoise.subtle.pressed` | `--text-on-light-surface-accent-turquoise-subtle-pressed` | `#007271` | = | État pressé de text.on-light-surface.accent.turquoise.subtle.default. |
| `text.on-light-surface.accent.turquoise.bold.default` | `--text-on-light-surface-accent-turquoise-bold-default` | `#00918d` | = | Texte de l’accent turquoise de référence fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.turquoise.bold.hovered` | `--text-on-light-surface-accent-turquoise-bold-hovered` | `#007271` | = | État survolé de text.on-light-surface.accent.turquoise.bold.default. |
| `text.on-light-surface.accent.turquoise.bold.pressed` | `--text-on-light-surface-accent-turquoise-bold-pressed` | `#045d5d` | = | État pressé de text.on-light-surface.accent.turquoise.bold.default. |
| `text.on-light-surface.accent.turquoise.boldest.default` | `--text-on-light-surface-accent-turquoise-boldest-default` | `#007271` | = | Texte de l’accent turquoise le plus contrasté fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.turquoise.boldest.hovered` | `--text-on-light-surface-accent-turquoise-boldest-hovered` | `#045d5d` | = | État survolé de text.on-light-surface.accent.turquoise.boldest.default. |
| `text.on-light-surface.accent.turquoise.boldest.pressed` | `--text-on-light-surface-accent-turquoise-boldest-pressed` | `#00373a` | = | État pressé de text.on-light-surface.accent.turquoise.boldest.default. |
| `text.on-light-surface.accent.magenta.subtlest.default` | `--text-on-light-surface-accent-magenta-subtlest-default` | `#da62ac` | = | Texte de l’accent magenta tertiaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.magenta.subtlest.hovered` | `--text-on-light-surface-accent-magenta-subtlest-hovered` | `#c63c8a` | = | État survolé de text.on-light-surface.accent.magenta.subtlest.default. |
| `text.on-light-surface.accent.magenta.subtlest.pressed` | `--text-on-light-surface-accent-magenta-subtlest-pressed` | `#aa2c6f` | = | État pressé de text.on-light-surface.accent.magenta.subtlest.default. |
| `text.on-light-surface.accent.magenta.subtle.default` | `--text-on-light-surface-accent-magenta-subtle-default` | `#c63c8a` | = | Texte de l’accent magenta secondaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.magenta.subtle.hovered` | `--text-on-light-surface-accent-magenta-subtle-hovered` | `#aa2c6f` | = | État survolé de text.on-light-surface.accent.magenta.subtle.default. |
| `text.on-light-surface.accent.magenta.subtle.pressed` | `--text-on-light-surface-accent-magenta-subtle-pressed` | `#8d275d` | = | État pressé de text.on-light-surface.accent.magenta.subtle.default. |
| `text.on-light-surface.accent.magenta.bold.default` | `--text-on-light-surface-accent-magenta-bold-default` | `#aa2c6f` | = | Texte de l’accent magenta de référence fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.magenta.bold.hovered` | `--text-on-light-surface-accent-magenta-bold-hovered` | `#8d275d` | = | État survolé de text.on-light-surface.accent.magenta.bold.default. |
| `text.on-light-surface.accent.magenta.bold.pressed` | `--text-on-light-surface-accent-magenta-bold-pressed` | `#762550` | = | État pressé de text.on-light-surface.accent.magenta.bold.default. |
| `text.on-light-surface.accent.magenta.boldest.default` | `--text-on-light-surface-accent-magenta-boldest-default` | `#8d275d` | = | Texte de l’accent magenta le plus contrasté fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.magenta.boldest.hovered` | `--text-on-light-surface-accent-magenta-boldest-hovered` | `#762550` | = | État survolé de text.on-light-surface.accent.magenta.boldest.default. |
| `text.on-light-surface.accent.magenta.boldest.pressed` | `--text-on-light-surface-accent-magenta-boldest-pressed` | `#47102d` | = | État pressé de text.on-light-surface.accent.magenta.boldest.default. |
| `text.on-light-surface.accent.blue-grey.subtlest.default` | `--text-on-light-surface-accent-blue-grey-subtlest-default` | `#58759f` | = | Texte de l’accent blue-grey tertiaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.blue-grey.subtlest.hovered` | `--text-on-light-surface-accent-blue-grey-subtlest-hovered` | `#455d84` | = | État survolé de text.on-light-surface.accent.blue-grey.subtlest.default. |
| `text.on-light-surface.accent.blue-grey.subtlest.pressed` | `--text-on-light-surface-accent-blue-grey-subtlest-pressed` | `#384b6c` | = | État pressé de text.on-light-surface.accent.blue-grey.subtlest.default. |
| `text.on-light-surface.accent.blue-grey.subtle.default` | `--text-on-light-surface-accent-blue-grey-subtle-default` | `#455d84` | = | Texte de l’accent blue-grey secondaire fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.blue-grey.subtle.hovered` | `--text-on-light-surface-accent-blue-grey-subtle-hovered` | `#384b6c` | = | État survolé de text.on-light-surface.accent.blue-grey.subtle.default. |
| `text.on-light-surface.accent.blue-grey.subtle.pressed` | `--text-on-light-surface-accent-blue-grey-subtle-pressed` | `#32415a` | = | État pressé de text.on-light-surface.accent.blue-grey.subtle.default. |
| `text.on-light-surface.accent.blue-grey.bold.default` | `--text-on-light-surface-accent-blue-grey-bold-default` | `#384b6c` | = | Texte de l’accent blue-grey de référence fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.blue-grey.bold.hovered` | `--text-on-light-surface-accent-blue-grey-bold-hovered` | `#32415a` | = | État survolé de text.on-light-surface.accent.blue-grey.bold.default. |
| `text.on-light-surface.accent.blue-grey.bold.pressed` | `--text-on-light-surface-accent-blue-grey-bold-pressed` | `#2c374b` | = | État pressé de text.on-light-surface.accent.blue-grey.bold.default. |
| `text.on-light-surface.accent.blue-grey.boldest.default` | `--text-on-light-surface-accent-blue-grey-boldest-default` | `#32415a` | = | Texte de l’accent blue-grey le plus contrasté fixe sur une surface claire fixe, identique dans les deux thèmes. |
| `text.on-light-surface.accent.blue-grey.boldest.hovered` | `--text-on-light-surface-accent-blue-grey-boldest-hovered` | `#2c374b` | = | État survolé de text.on-light-surface.accent.blue-grey.boldest.default. |
| `text.on-light-surface.accent.blue-grey.boldest.pressed` | `--text-on-light-surface-accent-blue-grey-boldest-pressed` | `#1e2533` | = | État pressé de text.on-light-surface.accent.blue-grey.boldest.default. |
| `text.on-dark-surface.neutral.subtlest.default` | `--text-on-dark-surface-neutral-subtlest-default` | `#6f8488` | = | Texte tertiaire clair fixe sur une surface sombre fixe, aux côtés de text.on-dark-surface.neutral.boldest.default. |
| `text.on-dark-surface.neutral.subtlest.hovered` | `--text-on-dark-surface-neutral-subtlest-hovered` | `#8d9fa3` | = | État survolé de text.on-dark-surface.neutral.subtlest.default. |
| `text.on-dark-surface.neutral.subtlest.pressed` | `--text-on-dark-surface-neutral-subtlest-pressed` | `#b5c1c4` | = | État pressé de text.on-dark-surface.neutral.subtlest.default. |
| `text.on-dark-surface.neutral.subtle.default` | `--text-on-dark-surface-neutral-subtle-default` | `#b5c1c4` | = | Texte secondaire clair fixe sur une surface sombre fixe, aux côtés de text.on-dark-surface.neutral.boldest.default. |
| `text.on-dark-surface.neutral.subtle.hovered` | `--text-on-dark-surface-neutral-subtle-hovered` | `#d8dedf` | = | État survolé de text.on-dark-surface.neutral.subtle.default. |
| `text.on-dark-surface.neutral.subtle.pressed` | `--text-on-dark-surface-neutral-subtle-pressed` | `#eaedee` | = | État pressé de text.on-dark-surface.neutral.subtle.default. |
| `text.on-dark-surface.neutral.bold.default` | `--text-on-dark-surface-neutral-bold-default` | `#eaedee` | = | Texte appuyé clair fixe sur une surface sombre fixe, un cran sous text.on-dark-surface.neutral.boldest.default. |
| `text.on-dark-surface.neutral.bold.hovered` | `--text-on-dark-surface-neutral-bold-hovered` | `#d8dedf` | = | État survolé de text.on-dark-surface.neutral.bold.default. |
| `text.on-dark-surface.neutral.bold.pressed` | `--text-on-dark-surface-neutral-bold-pressed` | `#b5c1c4` | = | État pressé de text.on-dark-surface.neutral.bold.default. |
| `text.on-dark-surface.neutral.boldest.default` | `--text-on-dark-surface-neutral-boldest-default` | `#ffffff` | = | Texte blanc fixe sur une surface sombre fixe, identique dans les deux thèmes. Exemples : Button contained coloré, Banner, surface.comete. Pour un fond qui suit le thème, utiliser text.inverted.boldest.default. |
| `text.on-dark-surface.neutral.boldest.hovered` | `--text-on-dark-surface-neutral-boldest-hovered` | `rgba(255, 255, 255, 0.8)` | = | État survolé de text.on-dark-surface.neutral.boldest.default. |
| `text.on-dark-surface.neutral.boldest.pressed` | `--text-on-dark-surface-neutral-boldest-pressed` | `rgba(255, 255, 255, 0.7)` | = | État pressé de text.on-dark-surface.neutral.boldest.default. |
| `text.on-dark-surface.comete.primary.subtlest.default` | `--text-on-dark-surface-comete-primary-subtlest-default` | `#2c7ee4` | = | Texte Comète fixe tertiaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.comete.primary.subtlest.hovered` | `--text-on-dark-surface-comete-primary-subtlest-hovered` | `#429aef` | = | État survolé de text.on-dark-surface.comete.primary.subtlest.default. |
| `text.on-dark-surface.comete.primary.subtlest.pressed` | `--text-on-dark-surface-comete-primary-subtlest-pressed` | `#66b8f4` | = | État pressé de text.on-dark-surface.comete.primary.subtlest.default. |
| `text.on-dark-surface.comete.primary.subtle.default` | `--text-on-dark-surface-comete-primary-subtle-default` | `#429aef` | = | Texte Comète fixe secondaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.comete.primary.subtle.hovered` | `--text-on-dark-surface-comete-primary-subtle-hovered` | `#66b8f4` | = | État survolé de text.on-dark-surface.comete.primary.subtle.default. |
| `text.on-dark-surface.comete.primary.subtle.pressed` | `--text-on-dark-surface-comete-primary-subtle-pressed` | `#97d2f9` | = | État pressé de text.on-dark-surface.comete.primary.subtle.default. |
| `text.on-dark-surface.comete.primary.bold.default` | `--text-on-dark-surface-comete-primary-bold-default` | `#66b8f4` | = | Texte Comète fixe de référence sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.comete.primary.bold.hovered` | `--text-on-dark-surface-comete-primary-bold-hovered` | `#97d2f9` | = | État survolé de text.on-dark-surface.comete.primary.bold.default. |
| `text.on-dark-surface.comete.primary.bold.pressed` | `--text-on-dark-surface-comete-primary-bold-pressed` | `#c1e3fc` | = | État pressé de text.on-dark-surface.comete.primary.bold.default. |
| `text.on-dark-surface.comete.primary.boldest.default` | `--text-on-dark-surface-comete-primary-boldest-default` | `#97d2f9` | = | Texte Comète fixe le plus contrasté sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.comete.primary.boldest.hovered` | `--text-on-dark-surface-comete-primary-boldest-hovered` | `#c1e3fc` | = | État survolé de text.on-dark-surface.comete.primary.boldest.default. |
| `text.on-dark-surface.comete.primary.boldest.pressed` | `--text-on-dark-surface-comete-primary-boldest-pressed` | `#dceefd` | = | État pressé de text.on-dark-surface.comete.primary.boldest.default. |
| `text.on-dark-surface.comete.secondary.subtle.default` | `--text-on-dark-surface-comete-secondary-subtle-default` | `#f8bf01` | = | Texte d’accent Comète fixe sur une surface sombre fixe, identique dans les deux thèmes. Exemple : mots mis en avant d’un titre sur surface.comete. |
| `text.on-dark-surface.comete.secondary.subtle.hovered` | `--text-on-dark-surface-comete-secondary-subtle-hovered` | `#ffe31c` | = | État survolé de text.on-dark-surface.comete.secondary.subtle.default. |
| `text.on-dark-surface.comete.secondary.subtle.pressed` | `--text-on-dark-surface-comete-secondary-subtle-pressed` | `#fff146` | = | État pressé de text.on-dark-surface.comete.secondary.subtle.default. |
| `text.on-dark-surface.comete.secondary.bold.default` | `--text-on-dark-surface-comete-secondary-bold-default` | `#fff146` | = | Texte d’accent Comète fixe le plus lumineux sur une surface sombre fixe, identique dans les deux thèmes. Pour un accent plus soutenu que text.on-dark-surface.comete.secondary.subtle.default. |
| `text.on-dark-surface.comete.secondary.bold.hovered` | `--text-on-dark-surface-comete-secondary-bold-hovered` | `#fffa86` | = | État survolé de text.on-dark-surface.comete.secondary.bold.default. |
| `text.on-dark-surface.comete.secondary.bold.pressed` | `--text-on-dark-surface-comete-secondary-bold-pressed` | `#fffcc5` | = | État pressé de text.on-dark-surface.comete.secondary.bold.default. |
| `text.on-dark-surface.brand.subtlest.default` | `--text-on-dark-surface-brand-subtlest-default` | `#2c7ee4` | = | Miroir de text.on-dark-surface.comete.primary.subtlest.default pour la charte du client, surchargé par BrandProvider. |
| `text.on-dark-surface.brand.subtlest.hovered` | `--text-on-dark-surface-brand-subtlest-hovered` | `#429aef` | = | État survolé de text.on-dark-surface.brand.subtlest.default. |
| `text.on-dark-surface.brand.subtlest.pressed` | `--text-on-dark-surface-brand-subtlest-pressed` | `#66b8f4` | = | État pressé de text.on-dark-surface.brand.subtlest.default. |
| `text.on-dark-surface.brand.subtle.default` | `--text-on-dark-surface-brand-subtle-default` | `#429aef` | = | Miroir de text.on-dark-surface.comete.primary.subtle.default pour la charte du client, surchargé par BrandProvider. |
| `text.on-dark-surface.brand.subtle.hovered` | `--text-on-dark-surface-brand-subtle-hovered` | `#66b8f4` | = | État survolé de text.on-dark-surface.brand.subtle.default. |
| `text.on-dark-surface.brand.subtle.pressed` | `--text-on-dark-surface-brand-subtle-pressed` | `#97d2f9` | = | État pressé de text.on-dark-surface.brand.subtle.default. |
| `text.on-dark-surface.brand.bold.default` | `--text-on-dark-surface-brand-bold-default` | `#66b8f4` | = | Miroir de text.on-dark-surface.comete.primary.bold.default pour la charte du client, surchargé par BrandProvider. |
| `text.on-dark-surface.brand.bold.hovered` | `--text-on-dark-surface-brand-bold-hovered` | `#97d2f9` | = | État survolé de text.on-dark-surface.brand.bold.default. |
| `text.on-dark-surface.brand.bold.pressed` | `--text-on-dark-surface-brand-bold-pressed` | `#c1e3fc` | = | État pressé de text.on-dark-surface.brand.bold.default. |
| `text.on-dark-surface.brand.boldest.default` | `--text-on-dark-surface-brand-boldest-default` | `#97d2f9` | = | Miroir de text.on-dark-surface.comete.primary.boldest.default pour la charte du client, surchargé par BrandProvider. |
| `text.on-dark-surface.brand.boldest.hovered` | `--text-on-dark-surface-brand-boldest-hovered` | `#c1e3fc` | = | État survolé de text.on-dark-surface.brand.boldest.default. |
| `text.on-dark-surface.brand.boldest.pressed` | `--text-on-dark-surface-brand-boldest-pressed` | `#dceefd` | = | État pressé de text.on-dark-surface.brand.boldest.default. |
| `text.on-dark-surface.success.subtlest.default` | `--text-on-dark-surface-success-subtlest-default` | `#009b60` | = | Texte succès fixe tertiaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.success.subtlest.hovered` | `--text-on-dark-surface-success-subtlest-hovered` | `#0abf76` | = | État survolé de text.on-dark-surface.success.subtlest.default. |
| `text.on-dark-surface.success.subtlest.pressed` | `--text-on-dark-surface-success-subtlest-pressed` | `#2fd88e` | = | État pressé de text.on-dark-surface.success.subtlest.default. |
| `text.on-dark-surface.success.subtle.default` | `--text-on-dark-surface-success-subtle-default` | `#0abf76` | = | Texte succès fixe secondaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.success.subtle.hovered` | `--text-on-dark-surface-success-subtle-hovered` | `#2fd88e` | = | État survolé de text.on-dark-surface.success.subtle.default. |
| `text.on-dark-surface.success.subtle.pressed` | `--text-on-dark-surface-success-subtle-pressed` | `#6aebae` | = | État pressé de text.on-dark-surface.success.subtle.default. |
| `text.on-dark-surface.success.bold.default` | `--text-on-dark-surface-success-bold-default` | `#2fd88e` | = | Texte succès fixe de référence sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.success.bold.hovered` | `--text-on-dark-surface-success-bold-hovered` | `#6aebae` | = | État survolé de text.on-dark-surface.success.bold.default. |
| `text.on-dark-surface.success.bold.pressed` | `--text-on-dark-surface-success-bold-pressed` | `#a4f6ca` | = | État pressé de text.on-dark-surface.success.bold.default. |
| `text.on-dark-surface.success.boldest.default` | `--text-on-dark-surface-success-boldest-default` | `#6aebae` | = | Texte succès fixe le plus contrasté sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.success.boldest.hovered` | `--text-on-dark-surface-success-boldest-hovered` | `#a4f6ca` | = | État survolé de text.on-dark-surface.success.boldest.default. |
| `text.on-dark-surface.success.boldest.pressed` | `--text-on-dark-surface-success-boldest-pressed` | `#d0fbe2` | = | État pressé de text.on-dark-surface.success.boldest.default. |
| `text.on-dark-surface.warning.subtlest.default` | `--text-on-dark-surface-warning-subtlest-default` | `#f68909` | = | Texte avertissement fixe tertiaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.warning.subtlest.hovered` | `--text-on-dark-surface-warning-subtlest-hovered` | `#fca013` | = | État survolé de text.on-dark-surface.warning.subtlest.default. |
| `text.on-dark-surface.warning.subtlest.pressed` | `--text-on-dark-surface-warning-subtlest-pressed` | `#feb939` | = | État pressé de text.on-dark-surface.warning.subtlest.default. |
| `text.on-dark-surface.warning.subtle.default` | `--text-on-dark-surface-warning-subtle-default` | `#fca013` | = | Texte avertissement fixe secondaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.warning.subtle.hovered` | `--text-on-dark-surface-warning-subtle-hovered` | `#feb939` | = | État survolé de text.on-dark-surface.warning.subtle.default. |
| `text.on-dark-surface.warning.subtle.pressed` | `--text-on-dark-surface-warning-subtle-pressed` | `#ffd672` | = | État pressé de text.on-dark-surface.warning.subtle.default. |
| `text.on-dark-surface.warning.bold.default` | `--text-on-dark-surface-warning-bold-default` | `#feb939` | = | Texte avertissement fixe de référence sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.warning.bold.hovered` | `--text-on-dark-surface-warning-bold-hovered` | `#ffd672` | = | État survolé de text.on-dark-surface.warning.bold.default. |
| `text.on-dark-surface.warning.bold.pressed` | `--text-on-dark-surface-warning-bold-pressed` | `#ffe8a9` | = | État pressé de text.on-dark-surface.warning.bold.default. |
| `text.on-dark-surface.warning.boldest.default` | `--text-on-dark-surface-warning-boldest-default` | `#ffd672` | = | Texte avertissement fixe le plus contrasté sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.warning.boldest.hovered` | `--text-on-dark-surface-warning-boldest-hovered` | `#ffe8a9` | = | État survolé de text.on-dark-surface.warning.boldest.default. |
| `text.on-dark-surface.warning.boldest.pressed` | `--text-on-dark-surface-warning-boldest-pressed` | `#fff6d4` | = | État pressé de text.on-dark-surface.warning.boldest.default. |
| `text.on-dark-surface.critical.subtlest.default` | `--text-on-dark-surface-critical-subtlest-default` | `#e12121` | = | Texte critique fixe tertiaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.critical.subtlest.hovered` | `--text-on-dark-surface-critical-subtlest-hovered` | `#f44040` | = | État survolé de text.on-dark-surface.critical.subtlest.default. |
| `text.on-dark-surface.critical.subtlest.pressed` | `--text-on-dark-surface-critical-subtlest-pressed` | `#fc6d6d` | = | État pressé de text.on-dark-surface.critical.subtlest.default. |
| `text.on-dark-surface.critical.subtle.default` | `--text-on-dark-surface-critical-subtle-default` | `#f44040` | = | Texte critique fixe secondaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.critical.subtle.hovered` | `--text-on-dark-surface-critical-subtle-hovered` | `#fc6d6d` | = | État survolé de text.on-dark-surface.critical.subtle.default. |
| `text.on-dark-surface.critical.subtle.pressed` | `--text-on-dark-surface-critical-subtle-pressed` | `#ffa2a2` | = | État pressé de text.on-dark-surface.critical.subtle.default. |
| `text.on-dark-surface.critical.bold.default` | `--text-on-dark-surface-critical-bold-default` | `#fc6d6d` | = | Texte critique fixe de référence sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.critical.bold.hovered` | `--text-on-dark-surface-critical-bold-hovered` | `#ffa2a2` | = | État survolé de text.on-dark-surface.critical.bold.default. |
| `text.on-dark-surface.critical.bold.pressed` | `--text-on-dark-surface-critical-bold-pressed` | `#ffc8c8` | = | État pressé de text.on-dark-surface.critical.bold.default. |
| `text.on-dark-surface.critical.boldest.default` | `--text-on-dark-surface-critical-boldest-default` | `#ffa2a2` | = | Texte critique fixe le plus contrasté sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.critical.boldest.hovered` | `--text-on-dark-surface-critical-boldest-hovered` | `#ffc8c8` | = | État survolé de text.on-dark-surface.critical.boldest.default. |
| `text.on-dark-surface.critical.boldest.pressed` | `--text-on-dark-surface-critical-boldest-pressed` | `#ffe1e1` | = | État pressé de text.on-dark-surface.critical.boldest.default. |
| `text.on-dark-surface.information.subtlest.default` | `--text-on-dark-surface-information-subtlest-default` | `#0076d8` | = | Texte information fixe tertiaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.information.subtlest.hovered` | `--text-on-dark-surface-information-subtlest-hovered` | `#009bfe` | = | État survolé de text.on-dark-surface.information.subtlest.default. |
| `text.on-dark-surface.information.subtlest.pressed` | `--text-on-dark-surface-information-subtlest-pressed` | `#26b5ff` | = | État pressé de text.on-dark-surface.information.subtlest.default. |
| `text.on-dark-surface.information.subtle.default` | `--text-on-dark-surface-information-subtle-default` | `#009bfe` | = | Texte information fixe secondaire sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.information.subtle.hovered` | `--text-on-dark-surface-information-subtle-hovered` | `#26b5ff` | = | État survolé de text.on-dark-surface.information.subtle.default. |
| `text.on-dark-surface.information.subtle.pressed` | `--text-on-dark-surface-information-subtle-pressed` | `#71cdff` | = | État pressé de text.on-dark-surface.information.subtle.default. |
| `text.on-dark-surface.information.bold.default` | `--text-on-dark-surface-information-bold-default` | `#26b5ff` | = | Texte information fixe de référence sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.information.bold.hovered` | `--text-on-dark-surface-information-bold-hovered` | `#71cdff` | = | État survolé de text.on-dark-surface.information.bold.default. |
| `text.on-dark-surface.information.bold.pressed` | `--text-on-dark-surface-information-bold-pressed` | `#b4e3ff` | = | État pressé de text.on-dark-surface.information.bold.default. |
| `text.on-dark-surface.information.boldest.default` | `--text-on-dark-surface-information-boldest-default` | `#71cdff` | = | Texte information fixe le plus contrasté sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.information.boldest.hovered` | `--text-on-dark-surface-information-boldest-hovered` | `#b4e3ff` | = | État survolé de text.on-dark-surface.information.boldest.default. |
| `text.on-dark-surface.information.boldest.pressed` | `--text-on-dark-surface-information-boldest-pressed` | `#ddf1ff` | = | État pressé de text.on-dark-surface.information.boldest.default. |
| `text.on-dark-surface.accent.purple.subtlest.default` | `--text-on-dark-surface-accent-purple-subtlest-default` | `#6e5dc6` | = | Texte de l’accent purple tertiaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.purple.subtlest.hovered` | `--text-on-dark-surface-accent-purple-subtlest-hovered` | `#8270db` | = | État survolé de text.on-dark-surface.accent.purple.subtlest.default. |
| `text.on-dark-surface.accent.purple.subtlest.pressed` | `--text-on-dark-surface-accent-purple-subtlest-pressed` | `#9897e2` | = | État pressé de text.on-dark-surface.accent.purple.subtlest.default. |
| `text.on-dark-surface.accent.purple.subtle.default` | `--text-on-dark-surface-accent-purple-subtle-default` | `#8270db` | = | Texte de l’accent purple secondaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.purple.subtle.hovered` | `--text-on-dark-surface-accent-purple-subtle-hovered` | `#9897e2` | = | État survolé de text.on-dark-surface.accent.purple.subtle.default. |
| `text.on-dark-surface.accent.purple.subtle.pressed` | `--text-on-dark-surface-accent-purple-subtle-pressed` | `#b5b8ec` | = | État pressé de text.on-dark-surface.accent.purple.subtle.default. |
| `text.on-dark-surface.accent.purple.bold.default` | `--text-on-dark-surface-accent-purple-bold-default` | `#9897e2` | = | Texte de l’accent purple de référence fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.purple.bold.hovered` | `--text-on-dark-surface-accent-purple-bold-hovered` | `#b5b8ec` | = | État survolé de text.on-dark-surface.accent.purple.bold.default. |
| `text.on-dark-surface.accent.purple.bold.pressed` | `--text-on-dark-surface-accent-purple-bold-pressed` | `#d1d4f4` | = | État pressé de text.on-dark-surface.accent.purple.bold.default. |
| `text.on-dark-surface.accent.purple.boldest.default` | `--text-on-dark-surface-accent-purple-boldest-default` | `#b5b8ec` | = | Texte de l’accent purple le plus contrasté fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.purple.boldest.hovered` | `--text-on-dark-surface-accent-purple-boldest-hovered` | `#d1d4f4` | = | État survolé de text.on-dark-surface.accent.purple.boldest.default. |
| `text.on-dark-surface.accent.purple.boldest.pressed` | `--text-on-dark-surface-accent-purple-boldest-pressed` | `#e6e8f9` | = | État pressé de text.on-dark-surface.accent.purple.boldest.default. |
| `text.on-dark-surface.accent.teal.subtlest.default` | `--text-on-dark-surface-accent-teal-subtlest-default` | `#1c759e` | = | Texte de l’accent teal tertiaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.teal.subtlest.hovered` | `--text-on-dark-surface-accent-teal-subtlest-hovered` | `#1f92bb` | = | État survolé de text.on-dark-surface.accent.teal.subtlest.default. |
| `text.on-dark-surface.accent.teal.subtlest.pressed` | `--text-on-dark-surface-accent-teal-subtlest-pressed` | `#42b2d7` | = | État pressé de text.on-dark-surface.accent.teal.subtlest.default. |
| `text.on-dark-surface.accent.teal.subtle.default` | `--text-on-dark-surface-accent-teal-subtle-default` | `#1f92bb` | = | Texte de l’accent teal secondaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.teal.subtle.hovered` | `--text-on-dark-surface-accent-teal-subtle-hovered` | `#42b2d7` | = | État survolé de text.on-dark-surface.accent.teal.subtle.default. |
| `text.on-dark-surface.accent.teal.subtle.pressed` | `--text-on-dark-surface-accent-teal-subtle-pressed` | `#79cee7` | = | État pressé de text.on-dark-surface.accent.teal.subtle.default. |
| `text.on-dark-surface.accent.teal.bold.default` | `--text-on-dark-surface-accent-teal-bold-default` | `#42b2d7` | = | Texte de l’accent teal de référence fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.teal.bold.hovered` | `--text-on-dark-surface-accent-teal-bold-hovered` | `#79cee7` | = | État survolé de text.on-dark-surface.accent.teal.bold.default. |
| `text.on-dark-surface.accent.teal.bold.pressed` | `--text-on-dark-surface-accent-teal-bold-pressed` | `#afe3f2` | = | État pressé de text.on-dark-surface.accent.teal.bold.default. |
| `text.on-dark-surface.accent.teal.boldest.default` | `--text-on-dark-surface-accent-teal-boldest-default` | `#79cee7` | = | Texte de l’accent teal le plus contrasté fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.teal.boldest.hovered` | `--text-on-dark-surface-accent-teal-boldest-hovered` | `#afe3f2` | = | État survolé de text.on-dark-surface.accent.teal.boldest.default. |
| `text.on-dark-surface.accent.teal.boldest.pressed` | `--text-on-dark-surface-accent-teal-boldest-pressed` | `#d5f1f8` | = | État pressé de text.on-dark-surface.accent.teal.boldest.default. |
| `text.on-dark-surface.accent.turquoise.subtlest.default` | `--text-on-dark-surface-accent-turquoise-subtlest-default` | `#00b7b1` | = | Texte de l’accent turquoise tertiaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.turquoise.subtlest.hovered` | `--text-on-dark-surface-accent-turquoise-subtlest-hovered` | `#00e2d5` | = | État survolé de text.on-dark-surface.accent.turquoise.subtlest.default. |
| `text.on-dark-surface.accent.turquoise.subtlest.pressed` | `--text-on-dark-surface-accent-turquoise-subtlest-pressed` | `#00ffef` | = | État pressé de text.on-dark-surface.accent.turquoise.subtlest.default. |
| `text.on-dark-surface.accent.turquoise.subtle.default` | `--text-on-dark-surface-accent-turquoise-subtle-default` | `#00e2d5` | = | Texte de l’accent turquoise secondaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.turquoise.subtle.hovered` | `--text-on-dark-surface-accent-turquoise-subtle-hovered` | `#00ffef` | = | État survolé de text.on-dark-surface.accent.turquoise.subtle.default. |
| `text.on-dark-surface.accent.turquoise.subtle.pressed` | `--text-on-dark-surface-accent-turquoise-subtle-pressed` | `#3afff9` | = | État pressé de text.on-dark-surface.accent.turquoise.subtle.default. |
| `text.on-dark-surface.accent.turquoise.bold.default` | `--text-on-dark-surface-accent-turquoise-bold-default` | `#00ffef` | = | Texte de l’accent turquoise de référence fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.turquoise.bold.hovered` | `--text-on-dark-surface-accent-turquoise-bold-hovered` | `#3afff9` | = | État survolé de text.on-dark-surface.accent.turquoise.bold.default. |
| `text.on-dark-surface.accent.turquoise.bold.pressed` | `--text-on-dark-surface-accent-turquoise-bold-pressed` | `#81fffb` | = | État pressé de text.on-dark-surface.accent.turquoise.bold.default. |
| `text.on-dark-surface.accent.turquoise.boldest.default` | `--text-on-dark-surface-accent-turquoise-boldest-default` | `#3afff9` | = | Texte de l’accent turquoise le plus contrasté fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.turquoise.boldest.hovered` | `--text-on-dark-surface-accent-turquoise-boldest-hovered` | `#81fffb` | = | État survolé de text.on-dark-surface.accent.turquoise.boldest.default. |
| `text.on-dark-surface.accent.turquoise.boldest.pressed` | `--text-on-dark-surface-accent-turquoise-boldest-pressed` | `#c0fffc` | = | État pressé de text.on-dark-surface.accent.turquoise.boldest.default. |
| `text.on-dark-surface.accent.magenta.subtlest.default` | `--text-on-dark-surface-accent-magenta-subtlest-default` | `#c63c8a` | = | Texte de l’accent magenta tertiaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.magenta.subtlest.hovered` | `--text-on-dark-surface-accent-magenta-subtlest-hovered` | `#da62ac` | = | État survolé de text.on-dark-surface.accent.magenta.subtlest.default. |
| `text.on-dark-surface.accent.magenta.subtlest.pressed` | `--text-on-dark-surface-accent-magenta-subtlest-pressed` | `#e581c1` | = | État pressé de text.on-dark-surface.accent.magenta.subtlest.default. |
| `text.on-dark-surface.accent.magenta.subtle.default` | `--text-on-dark-surface-accent-magenta-subtle-default` | `#da62ac` | = | Texte de l’accent magenta secondaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.magenta.subtle.hovered` | `--text-on-dark-surface-accent-magenta-subtle-hovered` | `#e581c1` | = | État survolé de text.on-dark-surface.accent.magenta.subtle.default. |
| `text.on-dark-surface.accent.magenta.subtle.pressed` | `--text-on-dark-surface-accent-magenta-subtle-pressed` | `#efb2da` | = | État pressé de text.on-dark-surface.accent.magenta.subtle.default. |
| `text.on-dark-surface.accent.magenta.bold.default` | `--text-on-dark-surface-accent-magenta-bold-default` | `#e581c1` | = | Texte de l’accent magenta de référence fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.magenta.bold.hovered` | `--text-on-dark-surface-accent-magenta-bold-hovered` | `#efb2da` | = | État survolé de text.on-dark-surface.accent.magenta.bold.default. |
| `text.on-dark-surface.accent.magenta.bold.pressed` | `--text-on-dark-surface-accent-magenta-bold-pressed` | `#f6d4eb` | = | État pressé de text.on-dark-surface.accent.magenta.bold.default. |
| `text.on-dark-surface.accent.magenta.boldest.default` | `--text-on-dark-surface-accent-magenta-boldest-default` | `#efb2da` | = | Texte de l’accent magenta le plus contrasté fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.magenta.boldest.hovered` | `--text-on-dark-surface-accent-magenta-boldest-hovered` | `#f6d4eb` | = | État survolé de text.on-dark-surface.accent.magenta.boldest.default. |
| `text.on-dark-surface.accent.magenta.boldest.pressed` | `--text-on-dark-surface-accent-magenta-boldest-pressed` | `#f9eaf5` | = | État pressé de text.on-dark-surface.accent.magenta.boldest.default. |
| `text.on-dark-surface.accent.blue-grey.subtlest.default` | `--text-on-dark-surface-accent-blue-grey-subtlest-default` | `#455d84` | = | Texte de l’accent blue-grey tertiaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.blue-grey.subtlest.hovered` | `--text-on-dark-surface-accent-blue-grey-subtlest-hovered` | `#58759f` | = | État survolé de text.on-dark-surface.accent.blue-grey.subtlest.default. |
| `text.on-dark-surface.accent.blue-grey.subtlest.pressed` | `--text-on-dark-surface-accent-blue-grey-subtlest-pressed` | `#7993b7` | = | État pressé de text.on-dark-surface.accent.blue-grey.subtlest.default. |
| `text.on-dark-surface.accent.blue-grey.subtle.default` | `--text-on-dark-surface-accent-blue-grey-subtle-default` | `#58759f` | = | Texte de l’accent blue-grey secondaire fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.blue-grey.subtle.hovered` | `--text-on-dark-surface-accent-blue-grey-subtle-hovered` | `#7993b7` | = | État survolé de text.on-dark-surface.accent.blue-grey.subtle.default. |
| `text.on-dark-surface.accent.blue-grey.subtle.pressed` | `--text-on-dark-surface-accent-blue-grey-subtle-pressed` | `#a8b9d1` | = | État pressé de text.on-dark-surface.accent.blue-grey.subtle.default. |
| `text.on-dark-surface.accent.blue-grey.bold.default` | `--text-on-dark-surface-accent-blue-grey-bold-default` | `#7993b7` | = | Texte de l’accent blue-grey de référence fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.blue-grey.bold.hovered` | `--text-on-dark-surface-accent-blue-grey-bold-hovered` | `#a8b9d1` | = | État survolé de text.on-dark-surface.accent.blue-grey.bold.default. |
| `text.on-dark-surface.accent.blue-grey.bold.pressed` | `--text-on-dark-surface-accent-blue-grey-bold-pressed` | `#d1d9e6` | = | État pressé de text.on-dark-surface.accent.blue-grey.bold.default. |
| `text.on-dark-surface.accent.blue-grey.boldest.default` | `--text-on-dark-surface-accent-blue-grey-boldest-default` | `#a8b9d1` | = | Texte de l’accent blue-grey le plus contrasté fixe sur une surface sombre fixe, identique dans les deux thèmes. |
| `text.on-dark-surface.accent.blue-grey.boldest.hovered` | `--text-on-dark-surface-accent-blue-grey-boldest-hovered` | `#d1d9e6` | = | État survolé de text.on-dark-surface.accent.blue-grey.boldest.default. |
| `text.on-dark-surface.accent.blue-grey.boldest.pressed` | `--text-on-dark-surface-accent-blue-grey-boldest-pressed` | `#eaedf4` | = | État pressé de text.on-dark-surface.accent.blue-grey.boldest.default. |
| `text.cycle.day.bold.default` | `--text-cycle-day-bold-default` | `#c56509` | `#feb939` | Texte d’une vacation de jour dans un planning, sur la surface du thème ou sur background.cycle.day.subtle.default. Exemples : libellé de cellule, légende. |
| `text.cycle.day.bold.hovered` | `--text-cycle-day-bold-hovered` | `#9c4f10` | `#ffd672` | État survolé de text.cycle.day.bold.default. |
| `text.cycle.day.bold.pressed` | `--text-cycle-day-bold-pressed` | `#7e4210` | `#ffe8a9` | État pressé de text.cycle.day.bold.default. |
| `text.cycle.night.bold.default` | `--text-cycle-night-bold-default` | `#0060b0` | `#26b5ff` | Texte d’une vacation de nuit dans un planning, sur la surface du thème ou sur background.cycle.night.subtle.default. Exemples : libellé de cellule, légende. |
| `text.cycle.night.bold.hovered` | `--text-cycle-night-bold-hovered` | `#005391` | `#71cdff` | État survolé de text.cycle.night.bold.default. |
| `text.cycle.night.bold.pressed` | `--text-cycle-night-bold-pressed` | `#034477` | `#b4e3ff` | État pressé de text.cycle.night.bold.default. |

### border

Couleurs de bordure : séparateurs, contours de contrôles, focus, sélection et statuts. Une bordure décorative ne porte jamais seule une information.

- `border.neutral` : Bordures neutres, du séparateur discret (subtlest) au contour le plus marqué (boldest).
- `border.surface` : Contour d’une surface surélevée ou d’une couche modale, pour la détacher de la page quand l’ombre ne suffit pas.
- `border.comete` : Bordures Comète.
- `border.brand` : Bordures de la charte du client, miroir des bordures Comète.
- `border.selected` : Bordure ou trait de l’élément sélectionné.
- `border.success` : Bordures de statut succès.
- `border.warning` : Bordures de statut avertissement.
- `border.critical` : Bordures de statut critique. Exemple : champ en erreur.
- `border.information` : Bordures de statut information.
- `border.accent` : Bordures d’accent catégoriels.
- `border.focused` : Anneau de focus clavier. Pas pour une sélection ou un survol seul.
- `border.on-dark-surface` : Bordures fixes sur une surface sombre fixe, identiques dans les deux thèmes.
- `border.on-light-surface` : Bordures fixes sur une surface claire fixe, identiques dans les deux thèmes.
- `border.cycle` : Bordures du cycle jour et nuit.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `border.neutral.subtlest` | `--border-neutral-subtlest` | `#eaedee` | `#3f4a4d` | Séparateur discret. Exemples : Divider, filet de List et de Table, Accordion, bord de PageBar et de SideNav. Pour la bordure d’un contrôle, utiliser border.neutral.subtle. |
| `border.neutral.subtle` | `--border-neutral-subtle` | `#d8dedf` | `#49585b` | Bordure courante des conteneurs et des contrôles. Exemples : champ, Card outlined, Menu, Select, Table, Tabs, Tag. Décorative : ne porte pas seule une information. |
| `border.neutral.bold` | `--border-neutral-bold` | `#b5c1c4` | `#6f8488` | Bordure appuyée. Exemples : Button outlined, Divider fort, champ survolé, onglet. Décorative : ne porte pas seule une information. |
| `border.neutral.boldest` | `--border-neutral-boldest` | `#374043` | `#f4f4f4` | Bordure neutre la plus contrastée, pour un bloc qui doit trancher. Exemple : Bleed outlined. |
| `border.surface.raise` | `--border-surface-raise` | `#eaedee` | `#1d1d1f` | Contour d’une surface surélevée. Exemples : Card raised, tuile. Invisible quand l’ombre suffit à détacher la surface. |
| `border.surface.overlay-outer` | `--border-surface-overlay-outer` | `#eaedee` | `rgba(9, 9, 11, 0.9)` | Contour extérieur d’un calque flottant, qui le détache de la page. Exemples : Popover, menu, panneau des sélecteurs de date et d’heure, Spotlight. Se double de border.surface.overlay-inner, posé juste à l’intérieur. |
| `border.surface.overlay-inner` | `--border-surface-overlay-inner` | `#ffffff` | `#3d3f43` | Filet intérieur d’un calque flottant, posé juste sous border.surface.overlay-outer pour éclairer son bord sur un fond sombre. Exemples : Popover, ModalDialog, Drawer. Invisible quand le calque se détache assez de la page. |
| `border.inverted` | `--border-inverted` | `#ffffff` | `#252a2c` | Bordure sur un fond qui s’inverse avec le thème. Exemples : Card bold, Button outlined inverted. Sur une surface sombre fixe, utiliser border.on-dark-surface. |
| `border.comete.primary.subtle` | `--border-comete-primary-subtle` | `#c1e3fc` | `#2354aa` | Bordure Comète discrète, pour un conteneur teinté. Exemple : encart sur background.comete.primary.subtlest.default. Décorative : ne porte pas seule une information. |
| `border.comete.primary.bold` | `--border-comete-primary-bold` | `#2467d1` | `#dceefd` | Bordure Comète appuyée, pour un contrôle ou un conteneur qui doit ressortir. Exemple : Button outlined comete. Pas pour l’anneau de focus (utiliser border.focused.default). |
| `border.comete.primary.boldest` | `--border-comete-primary-boldest` | `#1e3661` | `#f0f8fe` | Bordure Comète la plus appuyée, pour un accent d’identité. Pas pour un contrôle (utiliser border.comete.primary.bold). |
| `border.comete.secondary.subtle` | `--border-comete-secondary-subtle` | `#fffa86` | `#975309` | Filet d’accent Comète discret, pour un élément de décoration. Exemple : encart sur background.comete.secondary.subtlest.default. Décoratif : ne porte pas seul une information. |
| `border.comete.secondary.bold` | `--border-comete-secondary-bold` | `#f8bf01` | = | Filet d’accent Comète appuyé, pour un élément de décoration qui doit ressortir. Exemple : soulignement d’identité. Pas pour un contrôle (utiliser border.comete.primary.bold). |
| `border.brand.subtle` | `--border-brand-subtle` | `#c1e3fc` | `#2354aa` | Miroir de border.comete.primary.subtle pour la charte du client, surchargé par BrandProvider. |
| `border.brand.bold` | `--border-brand-bold` | `#2467d1` | `#dceefd` | Miroir de border.comete.primary.bold pour la charte du client, surchargé par BrandProvider. |
| `border.brand.boldest` | `--border-brand-boldest` | `#1e3661` | `#f0f8fe` | Miroir de border.comete.primary.boldest pour la charte du client (BrandProvider). |
| `border.selected.default` | `--border-selected-default` | `#429aef` | `#66b8f4` | Bordure ou trait de l’élément sélectionné. Exemples : onglet actif, option de Menu et de Select, DropIndicator. Ne pas cumuler avec border.focused.default sur un même bord. |
| `border.selected.inverted` | `--border-selected-inverted` | `#c1e3fc` | `#2354aa` | Bordure de sélection sur un fond bold ou inversé. Sur la page, utiliser border.selected.default. |
| `border.success.subtle` | `--border-success-subtle` | `#a4f6ca` | `#036240` | Bordure succès discrète, pour un conteneur teinté. Exemple : encart sur background.success.subtlest.default. Décorative : ne porte pas seule une information. |
| `border.success.bold` | `--border-success-bold` | `#009b60` | `#0abf76` | Bordure succès appuyée, pour un contrôle ou un conteneur qui doit ressortir. Exemple : Button outlined success. Pas pour l’anneau de focus (utiliser border.focused.default). |
| `border.warning.subtle` | `--border-warning-subtle` | `#ffe8a9` | `#9c4f10` | Bordure avertissement discrète, pour un conteneur teinté. Exemple : encart sur background.warning.subtlest.default. Décorative : ne porte pas seule une information. |
| `border.warning.bold` | `--border-warning-bold` | `#f68909` | `#fca013` | Bordure avertissement appuyée, pour un contrôle ou un conteneur qui doit ressortir. Exemple : Button outlined warning. Pas pour l’anneau de focus (utiliser border.focused.default). |
| `border.critical.subtle` | `--border-critical-subtle` | `#ffc8c8` | `#9d1717` | Bordure critique discrète, pour un conteneur teinté. Exemple : encart sur background.critical.subtlest.default. Décorative : ne porte pas seule une information. |
| `border.critical.bold` | `--border-critical-bold` | `#e12121` | `#f44040` | Bordure critique appuyée, pour un contrôle ou un conteneur qui doit ressortir. Exemples : Button outlined critical, champ en erreur. Pas pour l’anneau de focus (utiliser border.focused.default). |
| `border.information.subtle` | `--border-information-subtle` | `#b4e3ff` | `#005391` | Bordure information discrète, pour un conteneur teinté. Exemple : encart sur background.information.subtlest.default. Décorative : ne porte pas seule une information. |
| `border.information.bold` | `--border-information-bold` | `#0076d8` | `#009bfe` | Bordure information appuyée, pour un contrôle ou un conteneur qui doit ressortir. Exemple : Button outlined information. Pas pour l’anneau de focus (utiliser border.focused.default). |
| `border.accent.purple.subtle` | `--border-accent-purple-subtle` | `#d1d4f4` | `#51458e` | Bordure de l’accent purple discrète, pour un conteneur teinté. Exemple : encart sur background.accent.purple.subtlest.default. Décorative : ne porte pas seule une information. |
| `border.accent.purple.bold` | `--border-accent-purple-bold` | `#8270db` | = | Bordure de l’accent purple appuyée, pour un contrôle ou un conteneur qui doit ressortir. Pas pour l’anneau de focus (utiliser border.focused.default). |
| `border.accent.teal.subtle` | `--border-accent-teal-subtle` | `#afe3f2` | `#215069` | Bordure de l’accent teal discrète, pour un conteneur teinté. Exemple : encart sur background.accent.teal.subtlest.default. Décorative : ne porte pas seule une information. |
| `border.accent.teal.bold` | `--border-accent-teal-bold` | `#1f92bb` | = | Bordure de l’accent teal appuyée, pour un contrôle ou un conteneur qui doit ressortir. Pas pour l’anneau de focus (utiliser border.focused.default). |
| `border.accent.turquoise.subtle` | `--border-accent-turquoise-subtle` | `#81fffb` | `#007271` | Bordure de l’accent turquoise discrète, pour un conteneur teinté. Exemple : encart sur background.accent.turquoise.subtlest.default. Décorative : ne porte pas seule une information. |
| `border.accent.turquoise.bold` | `--border-accent-turquoise-bold` | `#00e2d5` | = | Bordure de l’accent turquoise appuyée, pour un contrôle ou un conteneur qui doit ressortir. Pas pour l’anneau de focus (utiliser border.focused.default). |
| `border.accent.magenta.subtle` | `--border-accent-magenta-subtle` | `#f6d4eb` | `#8d275d` | Bordure de l’accent magenta discrète, pour un conteneur teinté. Exemple : encart sur background.accent.magenta.subtlest.default. Décorative : ne porte pas seule une information. |
| `border.accent.magenta.bold` | `--border-accent-magenta-bold` | `#da62ac` | = | Bordure de l’accent magenta appuyée, pour un contrôle ou un conteneur qui doit ressortir. Pas pour l’anneau de focus (utiliser border.focused.default). |
| `border.accent.blue-grey.subtle` | `--border-accent-blue-grey-subtle` | `#d1d9e6` | `#32415a` | Bordure de l’accent blue-grey discrète, pour un conteneur teinté. Exemple : encart sur background.accent.blue-grey.subtlest.default. Décorative : ne porte pas seule une information. |
| `border.accent.blue-grey.bold` | `--border-accent-blue-grey-bold` | `#58759f` | = | Bordure de l’accent blue-grey appuyée, pour un contrôle ou un conteneur qui doit ressortir. Pas pour l’anneau de focus (utiliser border.focused.default). |
| `border.focused.default` | `--border-focused-default` | `#2c7ee4` | `#66b8f4` | Anneau de focus clavier des éléments interactifs. Exemples : FocusRing, champ, Tag, cellule de Table. Pas pour une sélection ou un survol seul. Sur fond bold ou inversé, utiliser border.focused.inverted. |
| `border.focused.inverted` | `--border-focused-inverted` | `#dceefd` | `#224986` | Anneau de focus clavier sur un fond bold ou inversé. Exemple : Button contained. Sur la page, utiliser border.focused.default. |
| `border.on-dark-surface` | `--border-on-dark-surface` | `#ffffff` | = | Bordure blanche fixe sur une surface sombre fixe, identique dans les deux thèmes. Exemples : surface.comete, fond bold coloré. |
| `border.on-dark-surface.comete.primary` | `--border-on-dark-surface-comete-primary` | `#dceefd` | = | Bordure comete fixe sur une surface sombre fixe, dans les deux thèmes. |
| `border.on-dark-surface.brand` | `--border-on-dark-surface-brand` | `#dceefd` | = | Bordure brand fixe sur une surface sombre fixe, dans les deux thèmes. |
| `border.on-dark-surface.success` | `--border-on-dark-surface-success` | `#0abf76` | = | Bordure success fixe sur une surface sombre fixe, dans les deux thèmes. |
| `border.on-dark-surface.warning` | `--border-on-dark-surface-warning` | `#fca013` | = | Bordure warning fixe sur une surface sombre fixe, dans les deux thèmes. |
| `border.on-dark-surface.critical` | `--border-on-dark-surface-critical` | `#f44040` | = | Bordure critical fixe sur une surface sombre fixe, dans les deux thèmes. |
| `border.on-dark-surface.information` | `--border-on-dark-surface-information` | `#009bfe` | = | Bordure information fixe sur une surface sombre fixe, dans les deux thèmes. |
| `border.on-dark-surface.accent.purple` | `--border-on-dark-surface-accent-purple` | `#8270db` | = | Bordure accent purple fixe sur une surface sombre fixe, dans les deux thèmes. |
| `border.on-dark-surface.accent.teal` | `--border-on-dark-surface-accent-teal` | `#1f92bb` | = | Bordure accent teal fixe sur une surface sombre fixe, dans les deux thèmes. |
| `border.on-dark-surface.accent.turquoise` | `--border-on-dark-surface-accent-turquoise` | `#00e2d5` | = | Bordure accent turquoise fixe sur une surface sombre fixe, dans les deux thèmes. |
| `border.on-dark-surface.accent.magenta` | `--border-on-dark-surface-accent-magenta` | `#da62ac` | = | Bordure accent magenta fixe sur une surface sombre fixe, dans les deux thèmes. |
| `border.on-dark-surface.accent.blue-grey` | `--border-on-dark-surface-accent-blue-grey` | `#58759f` | = | Bordure accent blue-grey fixe sur une surface sombre fixe, dans les deux thèmes. |
| `border.on-light-surface` | `--border-on-light-surface` | `#252a2c` | = | Bordure foncée fixe sur une surface claire fixe, identique dans les deux thèmes. Exemple : fond warning bold. |
| `border.on-light-surface.comete.primary` | `--border-on-light-surface-comete-primary` | `#224986` | = | Bordure comete fixe sur une surface claire fixe, dans les deux thèmes. |
| `border.on-light-surface.brand` | `--border-on-light-surface-brand` | `#224986` | = | Bordure brand fixe sur une surface claire fixe, dans les deux thèmes. |
| `border.on-light-surface.success` | `--border-on-light-surface-success` | `#009b60` | = | Bordure success fixe sur une surface claire fixe, dans les deux thèmes. |
| `border.on-light-surface.warning` | `--border-on-light-surface-warning` | `#f68909` | = | Bordure warning fixe sur une surface claire fixe, dans les deux thèmes. |
| `border.on-light-surface.critical` | `--border-on-light-surface-critical` | `#e12121` | = | Bordure critical fixe sur une surface claire fixe, dans les deux thèmes. |
| `border.on-light-surface.information` | `--border-on-light-surface-information` | `#0076d8` | = | Bordure information fixe sur une surface claire fixe, dans les deux thèmes. |
| `border.on-light-surface.accent.purple` | `--border-on-light-surface-accent-purple` | `#8270db` | = | Bordure accent purple fixe sur une surface claire fixe, dans les deux thèmes. |
| `border.on-light-surface.accent.teal` | `--border-on-light-surface-accent-teal` | `#1f92bb` | = | Bordure accent teal fixe sur une surface claire fixe, dans les deux thèmes. |
| `border.on-light-surface.accent.turquoise` | `--border-on-light-surface-accent-turquoise` | `#00e2d5` | = | Bordure accent turquoise fixe sur une surface claire fixe, dans les deux thèmes. |
| `border.on-light-surface.accent.magenta` | `--border-on-light-surface-accent-magenta` | `#da62ac` | = | Bordure accent magenta fixe sur une surface claire fixe, dans les deux thèmes. |
| `border.on-light-surface.accent.blue-grey` | `--border-on-light-surface-accent-blue-grey` | `#58759f` | = | Bordure accent blue-grey fixe sur une surface claire fixe, dans les deux thèmes. |
| `border.invisible` | `--border-invisible` | `#ffffff` | `#252a2c` | Bordure de la couleur de la surface, pour réserver l’épaisseur sans la montrer. Pas transparente : sur un autre fond que surface.default, elle se voit. |
| `border.cycle.day.subtle` | `--border-cycle-day-subtle` | `#ffd672` | `#c56509` | Bordure discrète d’une vacation de jour dans un planning. Exemple : cellule sur background.cycle.day.subtle.default. Décorative : ne porte pas seule une information. |
| `border.cycle.day.bold` | `--border-cycle-day-bold` | `#f68909` | `#fca013` | Bordure appuyée d’une vacation de jour, pour une cellule ou un repère qui doit ressortir du planning. |
| `border.cycle.night.subtle` | `--border-cycle-night-subtle` | `#71cdff` | `#0060b0` | Bordure discrète d’une vacation de nuit dans un planning. Exemple : cellule sur background.cycle.night.subtle.default. Décorative : ne porte pas seule une information. |
| `border.cycle.night.bold` | `--border-cycle-night-bold` | `#0076d8` | `#009bfe` | Bordure appuyée d’une vacation de nuit, pour une cellule ou un repère qui doit ressortir du planning. |

### icon

Couleurs d’icône, pendants des familles de texte. Une icône de statut s’accompagne d’un libellé.

- `icon.neutral` : Icônes neutres, de la décorative (subtlest) à la plus contrastée (boldest).
- `icon.comete` : Icônes Comète.
- `icon.brand` : Icônes de la charte du client, miroir des icônes Comète.
- `icon.accent` : Icônes d’accent catégoriels, sans sens de statut.
- `icon.on-light-surface` : Icônes fixes sur une surface claire fixe, identiques dans les deux thèmes.
- `icon.on-dark-surface` : Icônes fixes sur une surface sombre fixe, identiques dans les deux thèmes.
- `icon.cycle` : Icônes du cycle jour et nuit.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `icon.neutral.subtlest` | `--icon-neutral-subtlest` | `#6f8488` | = | Icône tertiaire et décorative. Exemples : icône d’un champ vide, icône des sélecteurs de date, item de BottomNav au repos. Ne porte pas seule une information. |
| `icon.neutral.subtle` | `--icon-neutral-subtle` | `#596b70` | `#8d9fa3` | Icône secondaire, aux côtés de text.neutral.subtle.default. Exemples : chevron de Select, icône de champ et de List, poignée de ScrollArea. |
| `icon.neutral.bold` | `--icon-neutral-bold` | `#49585b` | `#eaedee` | Icône principale, aux côtés de text.neutral.boldest.default. Exemples : chevron d’Accordion, Avatar neutre, Spinner, AutosaveIndicator. |
| `icon.neutral.boldest` | `--icon-neutral-boldest` | `#252a2c` | `#f7f8f8` | Icône neutre la plus contrastée, qui suit le thème. Exemple : glyphe du pouce du Switch warning ou critical au repos. |
| `icon.inverted` | `--icon-inverted` | `#f7f8f8` | `#374043` | Icône sur un fond qui s’inverse avec le thème, aux côtés de text.inverted.boldest.default. Exemples : Spinner inverted, Card bold. Sur une surface sombre fixe, utiliser icon.on-dark-surface. |
| `icon.comete.primary` | `--icon-comete-primary` | `#2354aa` | `#c1e3fc` | Icône aux couleurs Comète, pour une iconographie d’identité. Exemples : IconTile et Avatar comete. Pour la charte du client, utiliser icon.brand. |
| `icon.comete.secondary` | `--icon-comete-secondary` | `#f8bf01` | = | Icône d’accent Comète aux couleurs secondaires de la marque, pour un pictogramme de décoration. Ne porte pas seule une information. |
| `icon.brand` | `--icon-brand` | `#2354aa` | `#c1e3fc` | Miroir de icon.comete.primary pour la charte du client (BrandProvider). |
| `icon.selected` | `--icon-selected` | `#2c7ee4` | `#97d2f9` | Icône de l’élément sélectionné, aux côtés de text.selected.default. Exemples : item de List, BottomNav, Avatar selected. |
| `icon.success` | `--icon-success` | `#00784d` | `#2fd88e` | Icône de statut succès, pour une réussite ou un statut validé. Exemples : Banner, SectionMessage, Tag success. Ne porte pas seule l’information : l’accompagner d’un libellé. |
| `icon.warning` | `--icon-warning` | `#9c4f10` | `#ffd672` | Icône de statut avertissement, pour un point d’attention non bloquant. Exemples : Banner, SectionMessage, Tag warning. Ne porte pas seule l’information : l’accompagner d’un libellé. |
| `icon.warning.subtle` | `--icon-warning-subtle` | `#feb939` | = | Accent d’une icône duotone avertissement, posé à côté d’un tracé neutre qui porte la forme. Exemple : accent de l’icône Edit en duotone. Pas pour une icône seule, prendre icon.warning. |
| `icon.critical` | `--icon-critical` | `#e12121` | `#ffa2a2` | Icône de statut critique, pour une erreur, un danger ou une action destructrice. Exemples : Banner, SectionMessage, Tag critical. Ne porte pas seule l’information : l’accompagner d’un libellé. |
| `icon.information` | `--icon-information` | `#0076d8` | `#71cdff` | Icône de statut information, pour une information neutre ou une aide. Exemples : Banner, SectionMessage, Tag information. Ne porte pas seule l’information : l’accompagner d’un libellé. |
| `icon.accent.purple` | `--icon-accent-purple` | `#6e5dc6` | `#b5b8ec` | Icône de l’accent purple, catégorielle, sans sens de statut. Exemples : Avatar et IconTile purple. |
| `icon.accent.teal` | `--icon-accent-teal` | `#1c759e` | `#79cee7` | Icône de l’accent teal, catégorielle, sans sens de statut. Exemples : Avatar et IconTile teal. |
| `icon.accent.turquoise` | `--icon-accent-turquoise` | `#00918d` | `#3afff9` | Icône de l’accent turquoise, catégorielle, sans sens de statut. Exemples : Avatar et IconTile turquoise. |
| `icon.accent.magenta` | `--icon-accent-magenta` | `#c63c8a` | `#efb2da` | Icône de l’accent magenta, catégorielle, sans sens de statut. Exemples : Avatar et IconTile magenta. |
| `icon.accent.blue-grey` | `--icon-accent-blue-grey` | `#58759f` | `#a8b9d1` | Icône de l’accent blue-grey, catégorielle, sans sens de statut. Exemples : Avatar et IconTile blue-grey. |
| `icon.on-light-surface` | `--icon-on-light-surface` | `#252a2c` | = | Icône foncée fixe sur une surface claire fixe, identique dans les deux thèmes. Exemples : Banner, Tag et Button warning. Pendant de text.on-light-surface.neutral.boldest.default. |
| `icon.on-light-surface.comete.primary` | `--icon-on-light-surface-comete-primary` | `#2354aa` | = | Icône Comète fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-light-surface.comete.primary.bold.default. |
| `icon.on-light-surface.brand` | `--icon-on-light-surface-brand` | `#2354aa` | = | Miroir de icon.on-light-surface.comete.primary pour la charte du client, surchargé par BrandProvider. |
| `icon.on-light-surface.success` | `--icon-on-light-surface-success` | `#009b60` | = | Icône succès fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-light-surface.success.bold.default. |
| `icon.on-light-surface.warning` | `--icon-on-light-surface-warning` | `#9c4f10` | = | Icône avertissement fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-light-surface.warning.bold.default. |
| `icon.on-light-surface.critical` | `--icon-on-light-surface-critical` | `#e12121` | = | Icône critique fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-light-surface.critical.bold.default. |
| `icon.on-light-surface.information` | `--icon-on-light-surface-information` | `#0076d8` | = | Icône information fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-light-surface.information.bold.default. |
| `icon.on-light-surface.accent.purple` | `--icon-on-light-surface-accent-purple` | `#8270db` | = | Icône de l’accent purple fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-light-surface.accent.purple.bold.default. |
| `icon.on-light-surface.accent.teal` | `--icon-on-light-surface-accent-teal` | `#1f92bb` | = | Icône de l’accent teal fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-light-surface.accent.teal.bold.default. |
| `icon.on-light-surface.accent.turquoise` | `--icon-on-light-surface-accent-turquoise` | `#00b7b1` | = | Icône de l’accent turquoise fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-light-surface.accent.turquoise.bold.default. |
| `icon.on-light-surface.accent.magenta` | `--icon-on-light-surface-accent-magenta` | `#da62ac` | = | Icône de l’accent magenta fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-light-surface.accent.magenta.bold.default. |
| `icon.on-light-surface.accent.blue-grey` | `--icon-on-light-surface-accent-blue-grey` | `#58759f` | = | Icône de l’accent blue-grey fixe sur une surface claire fixe, identique dans les deux thèmes. Pendant de text.on-light-surface.accent.blue-grey.bold.default. |
| `icon.on-dark-surface` | `--icon-on-dark-surface` | `#ffffff` | = | Icône blanche fixe sur une surface sombre fixe, identique dans les deux thèmes. Exemples : Banner, Button contained coloré. Pendant de text.on-dark-surface.neutral.boldest.default. |
| `icon.on-dark-surface.comete.primary` | `--icon-on-dark-surface-comete-primary` | `#c1e3fc` | = | Icône Comète fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark-surface.comete.primary.bold.default. |
| `icon.on-dark-surface.brand` | `--icon-on-dark-surface-brand` | `#c1e3fc` | = | Miroir de icon.on-dark-surface.comete.primary pour la charte du client, surchargé par BrandProvider. |
| `icon.on-dark-surface.success` | `--icon-on-dark-surface-success` | `#2fd88e` | = | Icône succès fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark-surface.success.bold.default. |
| `icon.on-dark-surface.warning` | `--icon-on-dark-surface-warning` | `#ffd672` | = | Icône avertissement fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark-surface.warning.bold.default. |
| `icon.on-dark-surface.critical` | `--icon-on-dark-surface-critical` | `#ffa2a2` | = | Icône critique fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark-surface.critical.bold.default. |
| `icon.on-dark-surface.information` | `--icon-on-dark-surface-information` | `#71cdff` | = | Icône information fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark-surface.information.bold.default. |
| `icon.on-dark-surface.accent.purple` | `--icon-on-dark-surface-accent-purple` | `#b5b8ec` | = | Icône de l’accent purple fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark-surface.accent.purple.bold.default. |
| `icon.on-dark-surface.accent.teal` | `--icon-on-dark-surface-accent-teal` | `#79cee7` | = | Icône de l’accent teal fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark-surface.accent.teal.bold.default. |
| `icon.on-dark-surface.accent.turquoise` | `--icon-on-dark-surface-accent-turquoise` | `#3afff9` | = | Icône de l’accent turquoise fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark-surface.accent.turquoise.bold.default. |
| `icon.on-dark-surface.accent.magenta` | `--icon-on-dark-surface-accent-magenta` | `#efb2da` | = | Icône de l’accent magenta fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark-surface.accent.magenta.bold.default. |
| `icon.on-dark-surface.accent.blue-grey` | `--icon-on-dark-surface-accent-blue-grey` | `#a8b9d1` | = | Icône de l’accent blue-grey fixe sur une surface sombre fixe, identique dans les deux thèmes. Pendant de text.on-dark-surface.accent.blue-grey.bold.default. |
| `icon.cycle.day` | `--icon-cycle-day` | `#c56509` | `#feb939` | Icône d’une vacation de jour dans un planning. Exemples : pictogramme de cellule, légende. Ne porte pas seule l’information : l’accompagner d’un libellé. |
| `icon.cycle.night` | `--icon-cycle-night` | `#0076d8` | `#26b5ff` | Icône d’une vacation de nuit dans un planning. Exemples : pictogramme de cellule, légende. Ne porte pas seule l’information : l’accompagner d’un libellé. |

### logo

Couleurs des logos, par apparence du composant Logo.

- `logo.comete` : Couleurs du logo Comète selon l’apparence : default, neutral, subtle, inverted, gradient.
- `logo.placeholder` : Couleur du logo client neutre des bases de démo.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `logo.comete.neutral` | `--logo-comete-neutral` | `#224986` | `#f0f8fe` | Couleur du logo Comète en apparence neutral, monochrome, qui suit le thème. |
| `logo.comete.default` | `--logo-comete-default` | `#1e3661` | `#ffffff` | Couleur principale du logo Comète, qui suit le thème. Pas pour du texte ni des fonds (utiliser text.comete.primary.boldest.default ou surface.comete). |
| `logo.comete.subtle` | `--logo-comete-subtle` | `#596b70` | `#d8dedf` | Couleur du logo Comète en apparence subtle, effacée, pour une signature discrète. |
| `logo.comete.inverted` | `--logo-comete-inverted` | `#f0f8fe` | `#1e3661` | Couleur du logo Comète en apparence inverted, sur surface.inverted ou un fond qui s’inverse avec le thème. |
| `logo.comete.subtle-inverted` | `--logo-comete-subtle-inverted` | `#b5c1c4` | `#596b70` | Couleur du logo Comète en apparence subtle-inverted, effacée, sur un fond qui s’inverse avec le thème. |
| `logo.comete.gradient-dark` | `--logo-comete-gradient-dark` | `#f8bf01` | = | Teinte foncée du dégradé du logo Comète (apparence gradient). |
| `logo.comete.gradient-light` | `--logo-comete-gradient-light` | `#fff146` | = | Teinte claire du dégradé du logo Comète (apparence gradient). |
| `logo.placeholder.default` | `--logo-placeholder-default` | `#596b70` | `#d8dedf` | Couleur du logo placeholder, logo client neutre des bases de démo. Exemple : Logo placeholder. Pas pour une marque réelle (utiliser logo.comete.default). |

## Composants (936)

### autosave-indicator

Tokens de l’AutosaveIndicator : libellé et icône par état d’enregistrement.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `autosave-indicator.color.default.text` | `--autosave-indicator-color-default-text` | `#252a2c` | `#f7f8f8` | Libellé de l’état default |
| `autosave-indicator.color.default.icon` | `--autosave-indicator-color-default-icon` | `#49585b` | `#eaedee` | Icône ou spinner de l’état default |
| `autosave-indicator.color.success.text` | `--autosave-indicator-color-success-text` | `#00784d` | `#2fd88e` | Libellé de l’état success |
| `autosave-indicator.color.success.icon` | `--autosave-indicator-color-success-icon` | `#00784d` | `#2fd88e` | Icône ou spinner de l’état success |
| `autosave-indicator.color.critical.text` | `--autosave-indicator-color-critical-text` | `#be1717` | `#fc6d6d` | Libellé de l’état critical |
| `autosave-indicator.color.critical.icon` | `--autosave-indicator-color-critical-icon` | `#e12121` | `#ffa2a2` | Icône ou spinner de l’état critical |
| `autosave-indicator.spacing.gap` | `--autosave-indicator-spacing-gap` | `2px` | = | Espace entre l’icône et le libellé |

### avatar-group

Tokens de l’AvatarGroup : anneau de séparation et chevauchement des avatars empilés.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `avatar-group.border-width.xsmall` | `--avatar-group-border-width-xsmall` | `1px` | = | Anneau de séparation des avatars xsmall empilés (couleur du conteneur, prop borderColor) |
| `avatar-group.border-width.small` | `--avatar-group-border-width-small` | `1px` | = | Anneau de séparation des avatars small empilés (couleur du conteneur, prop borderColor) |
| `avatar-group.border-width.medium` | `--avatar-group-border-width-medium` | `2px` | = | Anneau de séparation des avatars medium empilés (couleur du conteneur, prop borderColor) |
| `avatar-group.border-width.large` | `--avatar-group-border-width-large` | `2px` | = | Anneau de séparation des avatars large empilés (couleur du conteneur, prop borderColor) |
| `avatar-group.border-width.xlarge` | `--avatar-group-border-width-xlarge` | `2px` | = | Anneau de séparation des avatars xlarge empilés (couleur du conteneur, prop borderColor) |
| `avatar-group.border-width.xxlarge` | `--avatar-group-border-width-xxlarge` | `3px` | = | Anneau de séparation des avatars xxlarge empilés (couleur du conteneur, prop borderColor) |
| `avatar-group.border-width.xxxlarge` | `--avatar-group-border-width-xxxlarge` | `4px` | = | Anneau de séparation des avatars xxxlarge empilés (couleur du conteneur, prop borderColor) |
| `avatar-group.spacing.overlap.xsmall` | `--avatar-group-spacing-overlap-xsmall` | `-4px` | = | Chevauchement des avatars xsmall empilés, en marge négative proportionnelle au diamètre. |
| `avatar-group.spacing.overlap.small` | `--avatar-group-spacing-overlap-small` | `-6px` | = | Chevauchement des avatars small empilés, en marge négative proportionnelle au diamètre. |
| `avatar-group.spacing.overlap.medium` | `--avatar-group-spacing-overlap-medium` | `-8px` | = | Chevauchement des avatars medium empilés, en marge négative proportionnelle au diamètre. |
| `avatar-group.spacing.overlap.large` | `--avatar-group-spacing-overlap-large` | `-10px` | = | Chevauchement des avatars large empilés, en marge négative proportionnelle au diamètre. |
| `avatar-group.spacing.overlap.xlarge` | `--avatar-group-spacing-overlap-xlarge` | `-16px` | = | Chevauchement des avatars xlarge empilés, en marge négative proportionnelle au diamètre. |
| `avatar-group.spacing.overlap.xxlarge` | `--avatar-group-spacing-overlap-xxlarge` | `-24px` | = | Chevauchement des avatars xxlarge empilés, en marge négative proportionnelle au diamètre. |
| `avatar-group.spacing.overlap.xxxlarge` | `--avatar-group-spacing-overlap-xxxlarge` | `-32px` | = | Chevauchement des avatars xxxlarge empilés, en marge négative proportionnelle au diamètre. |

### avatar

Tokens de l’Avatar : tailles, couleurs par variante, sélection, opacité désactivée.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `avatar.color.neutral.background.default` | `--avatar-color-neutral-background-default` | `#eaedee` | `#3f4a4d` | Fond de l’avatar neutral. Texte en avatar.color.neutral.text, icône en avatar.color.neutral.icon. |
| `avatar.color.neutral.background.hovered` | `--avatar-color-neutral-background-hovered` | `#d8dedf` | `#49585b` | État survolé de avatar.color.neutral.background.default. |
| `avatar.color.neutral.background.pressed` | `--avatar-color-neutral-background-pressed` | `#b5c1c4` | `#596b70` | État pressé de avatar.color.neutral.background.default. |
| `avatar.color.neutral.text` | `--avatar-color-neutral-text` | `#252a2c` | `#f7f8f8` | Initiales de l’avatar neutral |
| `avatar.color.neutral.icon` | `--avatar-color-neutral-icon` | `#49585b` | `#eaedee` | Icône de l’avatar neutral |
| `avatar.color.comete.background.default` | `--avatar-color-comete-background-default` | `#dceefd` | `#224986` | Fond de l’avatar comete. Texte en avatar.color.comete.text, icône en avatar.color.comete.icon. |
| `avatar.color.comete.background.hovered` | `--avatar-color-comete-background-hovered` | `#c1e3fc` | `#2354aa` | État survolé de avatar.color.comete.background.default. |
| `avatar.color.comete.background.pressed` | `--avatar-color-comete-background-pressed` | `#97d2f9` | `#2467d1` | État pressé de avatar.color.comete.background.default. |
| `avatar.color.comete.text` | `--avatar-color-comete-text` | `#2354aa` | `#97d2f9` | Initiales de l’avatar comete |
| `avatar.color.comete.icon` | `--avatar-color-comete-icon` | `#2354aa` | `#c1e3fc` | Icône de l’avatar comete |
| `avatar.color.accent-purple.background.default` | `--avatar-color-accent-purple-background-default` | `#e6e8f9` | `#292442` | Fond de l’avatar accent-purple. Texte en avatar.color.accent-purple.text, icône en avatar.color.accent-purple.icon. |
| `avatar.color.accent-purple.background.hovered` | `--avatar-color-accent-purple-background-hovered` | `#d1d4f4` | `#453d72` | État survolé de avatar.color.accent-purple.background.default. |
| `avatar.color.accent-purple.background.pressed` | `--avatar-color-accent-purple-background-pressed` | `#b5b8ec` | `#51458e` | État pressé de avatar.color.accent-purple.background.default. |
| `avatar.color.accent-purple.text` | `--avatar-color-accent-purple-text` | `#51458e` | `#b5b8ec` | Initiales de l’avatar accent-purple |
| `avatar.color.accent-purple.icon` | `--avatar-color-accent-purple-icon` | `#6e5dc6` | `#b5b8ec` | Icône de l’avatar accent-purple |
| `avatar.color.accent-teal.background.default` | `--avatar-color-accent-teal-background-default` | `#d5f1f8` | `#0f2b3d` | Fond de l’avatar accent-teal. Texte en avatar.color.accent-teal.text, icône en avatar.color.accent-teal.icon. |
| `avatar.color.accent-teal.background.hovered` | `--avatar-color-accent-teal-background-hovered` | `#afe3f2` | `#1f435a` | État survolé de avatar.color.accent-teal.background.default. |
| `avatar.color.accent-teal.background.pressed` | `--avatar-color-accent-teal-background-pressed` | `#79cee7` | `#215069` | État pressé de avatar.color.accent-teal.background.default. |
| `avatar.color.accent-teal.text` | `--avatar-color-accent-teal-text` | `#215069` | `#79cee7` | Initiales de l’avatar accent-teal |
| `avatar.color.accent-teal.icon` | `--avatar-color-accent-teal-icon` | `#1c759e` | `#79cee7` | Icône de l’avatar accent-teal |
| `avatar.color.accent-turquoise.background.default` | `--avatar-color-accent-turquoise-background-default` | `#c0fffc` | `#00373a` | Fond de l’avatar accent-turquoise. Texte en avatar.color.accent-turquoise.text, icône en avatar.color.accent-turquoise.icon. |
| `avatar.color.accent-turquoise.background.hovered` | `--avatar-color-accent-turquoise-background-hovered` | `#81fffb` | `#045d5d` | État survolé de avatar.color.accent-turquoise.background.default. |
| `avatar.color.accent-turquoise.background.pressed` | `--avatar-color-accent-turquoise-background-pressed` | `#3afff9` | `#007271` | État pressé de avatar.color.accent-turquoise.background.default. |
| `avatar.color.accent-turquoise.text` | `--avatar-color-accent-turquoise-text` | `#045d5d` | `#3afff9` | Initiales de l’avatar accent-turquoise |
| `avatar.color.accent-turquoise.icon` | `--avatar-color-accent-turquoise-icon` | `#00918d` | `#3afff9` | Icône de l’avatar accent-turquoise |
| `avatar.color.accent-magenta.background.default` | `--avatar-color-accent-magenta-background-default` | `#f9eaf5` | `#47102d` | Fond de l’avatar accent-magenta. Texte en avatar.color.accent-magenta.text, icône en avatar.color.accent-magenta.icon. |
| `avatar.color.accent-magenta.background.hovered` | `--avatar-color-accent-magenta-background-hovered` | `#f6d4eb` | `#762550` | État survolé de avatar.color.accent-magenta.background.default. |
| `avatar.color.accent-magenta.background.pressed` | `--avatar-color-accent-magenta-background-pressed` | `#efb2da` | `#8d275d` | État pressé de avatar.color.accent-magenta.background.default. |
| `avatar.color.accent-magenta.text` | `--avatar-color-accent-magenta-text` | `#8d275d` | `#efb2da` | Initiales de l’avatar accent-magenta |
| `avatar.color.accent-magenta.icon` | `--avatar-color-accent-magenta-icon` | `#c63c8a` | `#efb2da` | Icône de l’avatar accent-magenta |
| `avatar.color.accent-blue-grey.background.default` | `--avatar-color-accent-blue-grey-background-default` | `#eaedf4` | `#1e2533` | Fond de l’avatar accent-blue-grey. Texte en avatar.color.accent-blue-grey.text, icône en avatar.color.accent-blue-grey.icon. |
| `avatar.color.accent-blue-grey.background.hovered` | `--avatar-color-accent-blue-grey-background-hovered` | `#d1d9e6` | `#2c374b` | État survolé de avatar.color.accent-blue-grey.background.default. |
| `avatar.color.accent-blue-grey.background.pressed` | `--avatar-color-accent-blue-grey-background-pressed` | `#a8b9d1` | `#32415a` | État pressé de avatar.color.accent-blue-grey.background.default. |
| `avatar.color.accent-blue-grey.text` | `--avatar-color-accent-blue-grey-text` | `#32415a` | `#a8b9d1` | Initiales de l’avatar accent-blue-grey |
| `avatar.color.accent-blue-grey.icon` | `--avatar-color-accent-blue-grey-icon` | `#58759f` | `#a8b9d1` | Icône de l’avatar accent-blue-grey |
| `avatar.color.selected.background` | `--avatar-color-selected-background` | `#dceefd` | `#1e3661` | Fond de l’avatar sélectionné, prime sur la couleur et les états |
| `avatar.color.selected.text` | `--avatar-color-selected-text` | `#2354aa` | `#c1e3fc` | Initiales de l’avatar sélectionné |
| `avatar.color.selected.icon` | `--avatar-color-selected-icon` | `#2c7ee4` | `#97d2f9` | Icône de l’avatar sélectionné |
| `avatar.size.xsmall.container` | `--avatar-size-xsmall-container` | `16px` | = | Diamètre de l’avatar xsmall. |
| `avatar.size.xsmall.icon` | `--avatar-size-xsmall-icon` | `10px` | = | Icône de l’avatar xsmall |
| `avatar.size.small.container` | `--avatar-size-small-container` | `24px` | = | Diamètre de l’avatar small. |
| `avatar.size.small.icon` | `--avatar-size-small-icon` | `14px` | = | Icône de l’avatar small |
| `avatar.size.medium.container` | `--avatar-size-medium-container` | `32px` | = | Diamètre de l’avatar medium. |
| `avatar.size.medium.icon` | `--avatar-size-medium-icon` | `16px` | = | Icône de l’avatar medium |
| `avatar.size.large.container` | `--avatar-size-large-container` | `40px` | = | Diamètre de l’avatar large. |
| `avatar.size.large.icon` | `--avatar-size-large-icon` | `20px` | = | Icône de l’avatar large |
| `avatar.size.xlarge.container` | `--avatar-size-xlarge-container` | `64px` | = | Diamètre de l’avatar xlarge. |
| `avatar.size.xlarge.icon` | `--avatar-size-xlarge-icon` | `32px` | = | Icône de l’avatar xlarge |
| `avatar.size.xxlarge.container` | `--avatar-size-xxlarge-container` | `96px` | = | Diamètre de l’avatar xxlarge. |
| `avatar.size.xxlarge.icon` | `--avatar-size-xxlarge-icon` | `48px` | = | Icône de l’avatar xxlarge |
| `avatar.size.xxxlarge.container` | `--avatar-size-xxxlarge-container` | `128px` | = | Diamètre de l’avatar xxxlarge. |
| `avatar.size.xxxlarge.icon` | `--avatar-size-xxxlarge-icon` | `64px` | = | Icône de l’avatar xxxlarge |
| `avatar.radius` | `--avatar-radius` | `1024px` | = | Coin de l’avatar, toujours rond |
| `avatar.opacity.disabled` | `--avatar-opacity-disabled` | `0.38` | = | Opacité de l’avatar désactivé |

### badge

Tokens du Badge : niveaux high, medium et low par couleur, découpe, dimensions et état désactivé.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `badge.color.high.accent.purple.background` | `--badge-color-high-accent-purple-background` | `#6e5dc6` | = | Fond du badge high accent purple, compteur qui doit ressortir. Exemples : notification d’un Avatar, d’un BottomNavItem. Texte en badge.color.high.accent.purple.text. |
| `badge.color.high.accent.purple.text` | `--badge-color-high-accent-purple-text` | `#ffffff` | = | Libellé posé sur le badge high accent purple, dans les deux thèmes. |
| `badge.color.high.accent.teal.background` | `--badge-color-high-accent-teal-background` | `#1c759e` | = | Fond du badge high accent teal, compteur qui doit ressortir. Exemples : notification d’un Avatar, d’un BottomNavItem. Texte en badge.color.high.accent.teal.text. |
| `badge.color.high.accent.teal.text` | `--badge-color-high-accent-teal-text` | `#ffffff` | = | Libellé posé sur le badge high accent teal, dans les deux thèmes. |
| `badge.color.high.accent.turquoise.background` | `--badge-color-high-accent-turquoise-background` | `#00b7b1` | = | Fond du badge high accent turquoise, compteur qui doit ressortir. Exemples : notification d’un Avatar, d’un BottomNavItem. Texte en badge.color.high.accent.turquoise.text. |
| `badge.color.high.accent.turquoise.text` | `--badge-color-high-accent-turquoise-text` | `#252a2c` | = | Libellé posé sur le badge high accent turquoise, dans les deux thèmes. |
| `badge.color.high.accent.magenta.background` | `--badge-color-high-accent-magenta-background` | `#c63c8a` | = | Fond du badge high accent magenta, compteur qui doit ressortir. Exemples : notification d’un Avatar, d’un BottomNavItem. Texte en badge.color.high.accent.magenta.text. |
| `badge.color.high.accent.magenta.text` | `--badge-color-high-accent-magenta-text` | `#ffffff` | = | Libellé posé sur le badge high accent magenta, dans les deux thèmes. |
| `badge.color.high.accent.blue-grey.background` | `--badge-color-high-accent-blue-grey-background` | `#455d84` | = | Fond du badge high accent blue-grey, compteur qui doit ressortir. Exemples : notification d’un Avatar, d’un BottomNavItem. Texte en badge.color.high.accent.blue-grey.text. |
| `badge.color.high.accent.blue-grey.text` | `--badge-color-high-accent-blue-grey-text` | `#ffffff` | = | Libellé posé sur le badge high accent blue-grey, dans les deux thèmes. |
| `badge.color.high.critical.background` | `--badge-color-high-critical-background` | `#e12121` | = | Fond du badge high critical, compteur qui doit ressortir. Exemples : notification d’un Avatar, d’un BottomNavItem. Texte en badge.color.high.critical.text. |
| `badge.color.high.critical.text` | `--badge-color-high-critical-text` | `#ffffff` | = | Libellé posé sur le badge high critical, dans les deux thèmes. |
| `badge.color.high.information.background` | `--badge-color-high-information-background` | `#0076d8` | = | Fond du badge high information, compteur qui doit ressortir. Exemples : notification d’un Avatar, d’un BottomNavItem. Texte en badge.color.high.information.text. |
| `badge.color.high.information.text` | `--badge-color-high-information-text` | `#ffffff` | = | Libellé posé sur le badge high information, dans les deux thèmes. |
| `badge.color.high.information-inverted.background` | `--badge-color-high-information-inverted-background` | `#ffffff` | `#252a2c` | Fond du badge high information-inverted, compteur qui doit ressortir. Exemples : notification d’un Avatar, d’un BottomNavItem. Texte en badge.color.high.information-inverted.text. |
| `badge.color.high.information-inverted.text` | `--badge-color-high-information-inverted-text` | `#0060b0` | `#26b5ff` | Libellé posé sur le badge high information-inverted, dans les deux thèmes. |
| `badge.color.high.neutral.background` | `--badge-color-high-neutral-background` | `#49585b` | `#596b70` | Fond du badge high neutral, compteur qui doit ressortir. Exemples : notification d’un Avatar, d’un BottomNavItem. Texte en badge.color.high.neutral.text. |
| `badge.color.high.neutral.text` | `--badge-color-high-neutral-text` | `#ffffff` | = | Libellé posé sur le badge high neutral, dans les deux thèmes. |
| `badge.color.high.success.background` | `--badge-color-high-success-background` | `#00784d` | = | Fond du badge high success, compteur qui doit ressortir. Exemples : notification d’un Avatar, d’un BottomNavItem. Texte en badge.color.high.success.text. |
| `badge.color.high.success.text` | `--badge-color-high-success-text` | `#ffffff` | = | Libellé posé sur le badge high success, dans les deux thèmes. |
| `badge.color.high.warning.background` | `--badge-color-high-warning-background` | `#feb939` | = | Fond du badge high warning, compteur qui doit ressortir. Exemples : notification d’un Avatar, d’un BottomNavItem. Texte en badge.color.high.warning.text. |
| `badge.color.high.warning.text` | `--badge-color-high-warning-text` | `#252a2c` | = | Libellé posé sur le badge high warning, dans les deux thèmes. |
| `badge.color.low.accent.purple.icon` | `--badge-color-low-accent-purple-icon` | `#6e5dc6` | `#b5b8ec` | Pastille du badge low accent purple, signal sans chiffre lisible sur la surface. Exemples : présence d’un Avatar, élément non lu d’une List. |
| `badge.color.low.accent.teal.icon` | `--badge-color-low-accent-teal-icon` | `#1c759e` | `#79cee7` | Pastille du badge low accent teal, signal sans chiffre lisible sur la surface. Exemples : présence d’un Avatar, élément non lu d’une List. |
| `badge.color.low.accent.turquoise.icon` | `--badge-color-low-accent-turquoise-icon` | `#00918d` | `#3afff9` | Pastille du badge low accent turquoise, signal sans chiffre lisible sur la surface. Exemples : présence d’un Avatar, élément non lu d’une List. |
| `badge.color.low.accent.magenta.icon` | `--badge-color-low-accent-magenta-icon` | `#c63c8a` | `#efb2da` | Pastille du badge low accent magenta, signal sans chiffre lisible sur la surface. Exemples : présence d’un Avatar, élément non lu d’une List. |
| `badge.color.low.accent.blue-grey.icon` | `--badge-color-low-accent-blue-grey-icon` | `#58759f` | `#a8b9d1` | Pastille du badge low accent blue-grey, signal sans chiffre lisible sur la surface. Exemples : présence d’un Avatar, élément non lu d’une List. |
| `badge.color.low.critical.icon` | `--badge-color-low-critical-icon` | `#e12121` | `#ffa2a2` | Pastille du badge low critical, signal sans chiffre lisible sur la surface. Exemples : présence d’un Avatar, élément non lu d’une List. |
| `badge.color.low.information.icon` | `--badge-color-low-information-icon` | `#0076d8` | `#71cdff` | Pastille du badge low information, signal sans chiffre lisible sur la surface. Exemples : présence d’un Avatar, élément non lu d’une List. |
| `badge.color.low.information-inverted.background` | `--badge-color-low-information-inverted-background` | `#ffffff` | `#252a2c` | Pastille du badge low information-inverted, signal sans chiffre lisible sur la surface. Exemples : présence d’un Avatar, élément non lu d’une List. |
| `badge.color.low.neutral.icon` | `--badge-color-low-neutral-icon` | `#49585b` | `#eaedee` | Pastille du badge low neutral, signal sans chiffre lisible sur la surface. Exemples : présence d’un Avatar, élément non lu d’une List. |
| `badge.color.low.success.icon` | `--badge-color-low-success-icon` | `#00784d` | `#2fd88e` | Pastille du badge low success, signal sans chiffre lisible sur la surface. Exemples : présence d’un Avatar, élément non lu d’une List. |
| `badge.color.low.warning.icon` | `--badge-color-low-warning-icon` | `#9c4f10` | `#ffd672` | Pastille du badge low warning, signal sans chiffre lisible sur la surface. Exemples : présence d’un Avatar, élément non lu d’une List. |
| `badge.color.medium.accent.purple.background` | `--badge-color-medium-accent-purple-background` | `#e6e8f9` | `#292442` | Fond du badge medium accent purple, compteur plus discret que high. Exemple : compteur discret dans une liste. Texte en badge.color.medium.accent.purple.text. |
| `badge.color.medium.accent.purple.text` | `--badge-color-medium-accent-purple-text` | `#5e4db2` | `#9897e2` | Libellé posé sur le badge medium accent purple. |
| `badge.color.medium.accent.teal.background` | `--badge-color-medium-accent-teal-background` | `#d5f1f8` | `#0f2b3d` | Fond du badge medium accent teal, compteur plus discret que high. Exemple : compteur discret dans une liste. Texte en badge.color.medium.accent.teal.text. |
| `badge.color.medium.accent.teal.text` | `--badge-color-medium-accent-teal-text` | `#1e6080` | `#42b2d7` | Libellé posé sur le badge medium accent teal. |
| `badge.color.medium.accent.turquoise.background` | `--badge-color-medium-accent-turquoise-background` | `#c0fffc` | `#00373a` | Fond du badge medium accent turquoise, compteur plus discret que high. Exemple : compteur discret dans une liste. Texte en badge.color.medium.accent.turquoise.text. |
| `badge.color.medium.accent.turquoise.text` | `--badge-color-medium-accent-turquoise-text` | `#007271` | `#00ffef` | Libellé posé sur le badge medium accent turquoise. |
| `badge.color.medium.accent.magenta.background` | `--badge-color-medium-accent-magenta-background` | `#f9eaf5` | `#47102d` | Fond du badge medium accent magenta, compteur plus discret que high. Exemple : compteur discret dans une liste. Texte en badge.color.medium.accent.magenta.text. |
| `badge.color.medium.accent.magenta.text` | `--badge-color-medium-accent-magenta-text` | `#aa2c6f` | `#e581c1` | Libellé posé sur le badge medium accent magenta. |
| `badge.color.medium.accent.blue-grey.background` | `--badge-color-medium-accent-blue-grey-background` | `#eaedf4` | `#1e2533` | Fond du badge medium accent blue-grey, compteur plus discret que high. Exemple : compteur discret dans une liste. Texte en badge.color.medium.accent.blue-grey.text. |
| `badge.color.medium.accent.blue-grey.text` | `--badge-color-medium-accent-blue-grey-text` | `#384b6c` | `#7993b7` | Libellé posé sur le badge medium accent blue-grey. |
| `badge.color.medium.critical.background` | `--badge-color-medium-critical-background` | `#ffe1e1` | `#2e1717` | Fond du badge medium critical, compteur plus discret que high. Exemple : compteur discret dans une liste. Texte en badge.color.medium.critical.text. |
| `badge.color.medium.critical.text` | `--badge-color-medium-critical-text` | `#be1717` | `#fc6d6d` | Libellé posé sur le badge medium critical. |
| `badge.color.medium.information.background` | `--badge-color-medium-information-background` | `#ddf1ff` | `#023059` | Fond du badge medium information, compteur plus discret que high. Exemple : compteur discret dans une liste. Texte en badge.color.medium.information.text. |
| `badge.color.medium.information.text` | `--badge-color-medium-information-text` | `#0060b0` | `#26b5ff` | Libellé posé sur le badge medium information. |
| `badge.color.medium.information-inverted.background` | `--badge-color-medium-information-inverted-background` | `#ffffff` | `#252a2c` | Fond du badge medium information-inverted, compteur plus discret que high. Exemple : compteur d’un ToggleButton sélectionné. Texte en badge.color.medium.information-inverted.text. |
| `badge.color.medium.information-inverted.text` | `--badge-color-medium-information-inverted-text` | `#2354aa` | `#c1e3fc` | Libellé posé sur le badge medium information-inverted. |
| `badge.color.medium.neutral.background` | `--badge-color-medium-neutral-background` | `#eaedee` | `#3f4a4d` | Fond du badge medium neutral, compteur plus discret que high. Exemple : compteur discret dans une liste. Texte en badge.color.medium.neutral.text. |
| `badge.color.medium.neutral.text` | `--badge-color-medium-neutral-text` | `#252a2c` | `#f7f8f8` | Libellé posé sur le badge medium neutral. |
| `badge.color.medium.success.background` | `--badge-color-medium-success-background` | `#d0fbe2` | `#0e2d24` | Fond du badge medium success, compteur plus discret que high. Exemple : compteur discret dans une liste. Texte en badge.color.medium.success.text. |
| `badge.color.medium.success.text` | `--badge-color-medium-success-text` | `#00784d` | `#2fd88e` | Libellé posé sur le badge medium success. |
| `badge.color.medium.warning.background` | `--badge-color-medium-warning-background` | `#fff6d4` | `#441f06` | Fond du badge medium warning, compteur plus discret que high. Exemple : compteur discret dans une liste. Texte en badge.color.medium.warning.text. |
| `badge.color.medium.warning.text` | `--badge-color-medium-warning-text` | `#252a2c` | `#f7f8f8` | Libellé posé sur le badge medium warning. |
| `badge.cutout.border-width` | `--badge-cutout-border-width` | `2px` | = | Épaisseur de l’anneau de découpe qui sépare le badge de l’élément qu’il chevauche. Exemples : Avatar, icône d’un BottomNavItem. |
| `badge.cutout.color.surface` | `--badge-cutout-color-surface` | `#ffffff` | `#1d1d1f` | Couleur de l’anneau de découpe, celle de la surface sous le badge. Un conteneur sur une autre surface la redéfinit. Exemples : Popover, Drawer, ModalDialog. |
| `badge.opacity.disabled` | `--badge-opacity-disabled` | `0.38` | = | Opacité d’un badge désactivé, posée sur le badge seul. Pas quand son conteneur est déjà estompé. |
| `badge.radius` | `--badge-radius` | `1024px` | = | Coins du badge, pilule pour high et medium, cercle pour low. |
| `badge.size.dot` | `--badge-size-dot` | `8px` | = | Diamètre de la pastille du badge low. |
| `badge.size.height` | `--badge-size-height` | `16px` | = | Hauteur du badge high et medium. |
| `badge.size.min-width` | `--badge-size-min-width` | `16px` | = | Largeur minimale du badge high et medium, pour qu’un seul caractère donne un cercle. |
| `badge.spacing.padding-x` | `--badge-spacing-padding-x` | `6px` | = | Marge horizontale du libellé dans le badge high et medium. |

### banner

Tokens du Banner, bandeau de message en haut de page, par statut.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `banner.color.warning.background` | `--banner-color-warning-background` | `#feb939` | = | Fond du bandeau warning. Texte en banner.color.warning.text. |
| `banner.color.warning.text` | `--banner-color-warning-text` | `#252a2c` | = | Message du bandeau warning, foncé fixe pour rester lisible sur le fond warning. |
| `banner.color.warning.icon` | `--banner-color-warning-icon` | `#252a2c` | = | Icône contextuelle du bandeau warning |
| `banner.color.critical.background` | `--banner-color-critical-background` | `#e12121` | = | Fond du bandeau critical. Texte en banner.color.critical.text. |
| `banner.color.critical.text` | `--banner-color-critical-text` | `#ffffff` | = | Message du bandeau critical (texte inversé) |
| `banner.color.critical.icon` | `--banner-color-critical-icon` | `#ffffff` | = | Icône contextuelle du bandeau critical |
| `banner.color.announcement.background` | `--banner-color-announcement-background` | `#6e5dc6` | = | Fond du bandeau announcement, aux couleurs Comète. Texte en banner.color.announcement.text. |
| `banner.color.announcement.text` | `--banner-color-announcement-text` | `#ffffff` | = | Message du bandeau announcement (texte inversé) |
| `banner.color.announcement.icon` | `--banner-color-announcement-icon` | `#ffffff` | = | Icône contextuelle du bandeau announcement |
| `banner.color.success.background` | `--banner-color-success-background` | `#00784d` | = | Fond du bandeau success. Texte en banner.color.success.text. |
| `banner.color.success.text` | `--banner-color-success-text` | `#ffffff` | = | Message du bandeau success (texte inversé) |
| `banner.color.success.icon` | `--banner-color-success-icon` | `#ffffff` | = | Icône contextuelle du bandeau success |
| `banner.color.information.background` | `--banner-color-information-background` | `#0076d8` | = | Fond du bandeau information. Texte en banner.color.information.text. |
| `banner.color.information.text` | `--banner-color-information-text` | `#ffffff` | = | Message du bandeau information (texte inversé) |
| `banner.color.information.icon` | `--banner-color-information-icon` | `#ffffff` | = | Icône contextuelle du bandeau information |
| `banner.spacing.gap` | `--banner-spacing-gap` | `8px` | = | Espace entre l’icône et le message |
| `banner.spacing.padding` | `--banner-spacing-padding` | `12px` | = | Marge intérieure du bandeau sur les quatre côtés |
| `banner.size.icon` | `--banner-size-icon` | `24px` | = | Largeur et hauteur de l’icône du bandeau |

### blanket

Voile plein écran sous une couche modale. Un seul à la fois.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `blanket.default` | `--blanket-default` | `rgba(5, 12, 31, 0.49)` | `rgba(155, 180, 202, 0.5)` | Voile plein écran sous une couche modale (Drawer, ModalDialog, QuickActionsMenu, Spotlight) : un seul à la fois, couvre et bloque la page. Pour un voile local posé sur un élément, utiliser surface.mask. |
| `blanket.hovered` | `--blanket-hovered` | `rgba(8, 15, 33, 0.31)` | `rgba(191, 219, 248, 0.28)` | État survolé de blanket.default, quand le voile est cliquable (fermeture de la couche). |
| `blanket.pressed` | `--blanket-pressed` | `rgba(11, 18, 14, 0.14)` | `rgba(166, 197, 226, 0.16)` | État pressé de blanket.default, quand le voile est cliquable (fermeture de la couche). |

### bottom-nav

Tokens de la BottomNav, barre de navigation mobile, et de son bouton d’action central.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `bottom-nav.color.action.background` | `--bottom-nav-color-action-background` | `#2467d1` | = | Fond du bouton d’action central (FAB), aux couleurs Comète. Jamais la charte du client. |
| `bottom-nav.color.action.cradle` | `--bottom-nav-color-action-cradle` | `#ffffff` | `#1d1d1f` | Anneau (cradle) autour de la moitié haute du bouton d’action |
| `bottom-nav.color.action.icon` | `--bottom-nav-color-action-icon` | `#ffffff` | = | Icône du bouton d’action central |
| `bottom-nav.color.background` | `--bottom-nav-color-background` | `#ffffff` | `#1d1d1f` | Fond de la barre |
| `bottom-nav.color.item.background.selected` | `--bottom-nav-color-item-background-selected` | `#dceefd` | `#1e3661` | Pastille derrière l’icône et le libellé d’un item sélectionné ou ouvert. Sert aussi de découpe au badge posé dessus |
| `bottom-nav.color.item.icon.default` | `--bottom-nav-color-item-icon-default` | `#596b70` | `#8d9fa3` | Icône d’un item au repos |
| `bottom-nav.color.item.icon.selected` | `--bottom-nav-color-item-icon-selected` | `#2c7ee4` | `#97d2f9` | Icône d’un item sélectionné, et croix de fermeture d’un item ouvert |
| `bottom-nav.color.item.label.default` | `--bottom-nav-color-item-label-default` | `#49585b` | `#b5c1c4` | Libellé d’un item au repos |
| `bottom-nav.color.item.label.selected` | `--bottom-nav-color-item-label-selected` | `#2354aa` | `#c1e3fc` | Libellé d’un item sélectionné ou ouvert |
| `bottom-nav.opacity.disabled` | `--bottom-nav-opacity-disabled` | `0.38` | = | Opacité d’un item désactivé |
| `bottom-nav.radius.action` | `--bottom-nav-radius-action` | `1024px` | = | Bouton d’action central et son anneau |
| `bottom-nav.radius.item` | `--bottom-nav-radius-item` | `12px` | = | Coins de la cellule d’un item (visibles au focus) |
| `bottom-nav.radius.item-selected` | `--bottom-nav-radius-item-selected` | `1024px` | = | Pastille d’un item sélectionné ou ouvert |
| `bottom-nav.size.action.container` | `--bottom-nav-size-action-container` | `56px` | = | Diamètre du bouton d’action central |
| `bottom-nav.size.action.cradle-ring` | `--bottom-nav-size-action-cradle-ring` | `6px` | = | Épaisseur de l’anneau autour du bouton d’action. Le cradle mesure container + 2 × cradle-ring |
| `bottom-nav.size.action.icon` | `--bottom-nav-size-action-icon` | `28px` | = | Icône du bouton d’action central |
| `bottom-nav.size.action.offset` | `--bottom-nav-size-action-offset` | `14px` | = | Dépassement du bouton d’action au-dessus du bord haut de la barre |
| `bottom-nav.size.item.icon` | `--bottom-nav-size-item-icon` | `24px` | = | Icône d’un item |
| `bottom-nav.spacing.item.badge-offset-start` | `--bottom-nav-spacing-item-badge-offset-start` | `12px` | = | Décalage du badge depuis le bord gauche de l’icône |
| `bottom-nav.spacing.item.badge-offset-top` | `--bottom-nav-spacing-item-badge-offset-top` | `6px` | = | Remontée du badge au-dessus de l’icône (appliqué en négatif) |
| `bottom-nav.spacing.item.content-padding-y` | `--bottom-nav-spacing-item-content-padding-y` | `8px` | = | Marge verticale de la pastille (icône et libellé) d’un item |
| `bottom-nav.spacing.item.gap` | `--bottom-nav-spacing-item-gap` | `2px` | = | Espace entre l’icône et le libellé |
| `bottom-nav.spacing.item.padding-y` | `--bottom-nav-spacing-item-padding-y` | `8px` | = | Marge verticale de la cellule d’un item |
| `bottom-nav.spacing.padding-bottom` | `--bottom-nav-spacing-padding-bottom` | `24px` | = | Marge intérieure basse de la barre, réserve la zone du home indicator iOS |
| `bottom-nav.spacing.padding-top` | `--bottom-nav-spacing-padding-top` | `4px` | = | Marge intérieure haute de la barre |
| `bottom-nav.spacing.padding-x` | `--bottom-nav-spacing-padding-x` | `12px` | = | Marges intérieures gauche et droite de la barre |

### button-group

Aligne de 2 à 4 boutons liés, comme les actions d’un pied de formulaire, de dialogue ou de drawer.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `button-group.spacing.gap` | `--button-group-spacing-gap` | `8px` | = | Écart entre les boutons d’un groupe, en rangée comme en pile. Exemples : Annuler et Enregistrer dans un pied de drawer, de dialogue ou de formulaire. Toute rangée de boutons passe par ButtonGroup plutôt que par un écart posé à la main. |

### button

Tokens du Button : couleurs par apparence et couleur, tailles, marges et rayons par densité, focus, sélection, opacité désactivée.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `button.color.contained.neutral.text.default` | `--button-color-contained-neutral-text-default` | `#252a2c` | `#f7f8f8` | Texte au repos du bouton contained neutral. |
| `button.color.contained.neutral.background.default` | `--button-color-contained-neutral-background-default` | `#eaedee` | `#3f4a4d` | Fond au repos du bouton contained neutral. Texte en button.color.contained.neutral.text.default. |
| `button.color.contained.neutral.background.hovered` | `--button-color-contained-neutral-background-hovered` | `#d8dedf` | `#49585b` | État survolé de button.color.contained.neutral.background.default. |
| `button.color.contained.neutral.background.pressed` | `--button-color-contained-neutral-background-pressed` | `#b5c1c4` | `#596b70` | État pressé de button.color.contained.neutral.background.default. |
| `button.color.contained.inverted.text.default` | `--button-color-contained-inverted-text-default` | `#ffffff` | `#252a2c` | Texte au repos du bouton contained inverted. |
| `button.color.contained.inverted.background.default` | `--button-color-contained-inverted-background-default` | `rgba(255, 255, 255, 0.1)` | `rgba(5, 21, 36, 0.06)` | Fond au repos du bouton contained inverted. Texte en button.color.contained.inverted.text.default. |
| `button.color.contained.inverted.background.hovered` | `--button-color-contained-inverted-background-hovered` | `rgba(255, 255, 255, 0.2)` | `rgba(11, 18, 14, 0.14)` | État survolé de button.color.contained.inverted.background.default. |
| `button.color.contained.inverted.background.pressed` | `--button-color-contained-inverted-background-pressed` | `rgba(255, 255, 255, 0.3)` | `rgba(8, 15, 33, 0.31)` | État pressé de button.color.contained.inverted.background.default. |
| `button.color.contained.subtle.text.default` | `--button-color-contained-subtle-text-default` | `#49585b` | `#b5c1c4` | Texte au repos du bouton contained subtle. |
| `button.color.contained.subtle.background.default` | `--button-color-contained-subtle-background-default` | `#eaedee` | `#3f4a4d` | Fond au repos du bouton contained subtle. Même fond que contained neutral, seul le texte diffère. |
| `button.color.contained.subtle.background.hovered` | `--button-color-contained-subtle-background-hovered` | `#d8dedf` | `#49585b` | État survolé de button.color.contained.subtle.background.default. |
| `button.color.contained.subtle.background.pressed` | `--button-color-contained-subtle-background-pressed` | `#b5c1c4` | `#596b70` | État pressé de button.color.contained.subtle.background.default. |
| `button.color.contained.subtlest.text.default` | `--button-color-contained-subtlest-text-default` | `#596b70` | `#8d9fa3` | Texte au repos du bouton contained subtlest. |
| `button.color.contained.subtlest.background.default` | `--button-color-contained-subtlest-background-default` | `#eaedee` | `#3f4a4d` | Fond au repos du bouton contained subtlest. Même fond que contained neutral, seul le texte diffère. |
| `button.color.contained.subtlest.background.hovered` | `--button-color-contained-subtlest-background-hovered` | `#d8dedf` | `#49585b` | État survolé de button.color.contained.subtlest.background.default. |
| `button.color.contained.subtlest.background.pressed` | `--button-color-contained-subtlest-background-pressed` | `#b5c1c4` | `#596b70` | État pressé de button.color.contained.subtlest.background.default. |
| `button.color.contained.comete.text.default` | `--button-color-contained-comete-text-default` | `#ffffff` | = | Texte au repos du bouton contained comete. |
| `button.color.contained.comete.background.default` | `--button-color-contained-comete-background-default` | `#2467d1` | = | Fond au repos du bouton contained comete. Texte en button.color.contained.comete.text.default. |
| `button.color.contained.comete.background.hovered` | `--button-color-contained-comete-background-hovered` | `#2354aa` | `#2c7ee4` | État survolé de button.color.contained.comete.background.default. |
| `button.color.contained.comete.background.pressed` | `--button-color-contained-comete-background-pressed` | `#224986` | `#429aef` | État pressé de button.color.contained.comete.background.default. |
| `button.color.contained.success.text.default` | `--button-color-contained-success-text-default` | `#ffffff` | = | Texte au repos du bouton contained success. |
| `button.color.contained.success.background.default` | `--button-color-contained-success-background-default` | `#00784d` | = | Fond au repos du bouton contained success. Texte en button.color.contained.success.text.default. |
| `button.color.contained.success.background.hovered` | `--button-color-contained-success-background-hovered` | `#036240` | `#009b60` | État survolé de button.color.contained.success.background.default. |
| `button.color.contained.success.background.pressed` | `--button-color-contained-success-background-pressed` | `#245041` | `#0abf76` | État pressé de button.color.contained.success.background.default. |
| `button.color.contained.critical.text.default` | `--button-color-contained-critical-text-default` | `#ffffff` | = | Texte du bouton contained critical, blanc fixe sur le fond critique dans les deux thèmes. |
| `button.color.contained.critical.background.default` | `--button-color-contained-critical-background-default` | `#e12121` | = | Fond au repos du bouton contained critical. Texte en button.color.contained.critical.text.default. |
| `button.color.contained.critical.background.hovered` | `--button-color-contained-critical-background-hovered` | `#be1717` | `#f44040` | État survolé de button.color.contained.critical.background.default. |
| `button.color.contained.critical.background.pressed` | `--button-color-contained-critical-background-pressed` | `#9d1717` | `#fc6d6d` | État pressé de button.color.contained.critical.background.default. |
| `button.color.contained.warning.text.default` | `--button-color-contained-warning-text-default` | `#252a2c` | = | Texte au repos du bouton contained warning. |
| `button.color.contained.warning.background.default` | `--button-color-contained-warning-background-default` | `#feb939` | = | Fond au repos du bouton contained warning. Texte en button.color.contained.warning.text.default. |
| `button.color.contained.warning.background.hovered` | `--button-color-contained-warning-background-hovered` | `#fca013` | `#ffd672` | État survolé de button.color.contained.warning.background.default. |
| `button.color.contained.warning.background.pressed` | `--button-color-contained-warning-background-pressed` | `#f68909` | `#ffe8a9` | État pressé de button.color.contained.warning.background.default. |
| `button.color.contained.information.text.default` | `--button-color-contained-information-text-default` | `#ffffff` | = | Texte au repos du bouton contained information. |
| `button.color.contained.information.background.default` | `--button-color-contained-information-background-default` | `#0076d8` | = | Fond au repos du bouton contained information. Texte en button.color.contained.information.text.default. |
| `button.color.contained.information.background.hovered` | `--button-color-contained-information-background-hovered` | `#0060b0` | `#009bfe` | État survolé de button.color.contained.information.background.default. |
| `button.color.contained.information.background.pressed` | `--button-color-contained-information-background-pressed` | `#005391` | `#26b5ff` | État pressé de button.color.contained.information.background.default. |
| `button.color.contained.brand.background.default` | `--button-color-contained-brand-background-default` | `#2467d1` | = | Fond au repos du bouton contained brand. Texte en button.color.contained.brand.text.default. |
| `button.color.contained.brand.background.hovered` | `--button-color-contained-brand-background-hovered` | `#2354aa` | `#2c7ee4` | État survolé de button.color.contained.brand.background.default. |
| `button.color.contained.brand.background.pressed` | `--button-color-contained-brand-background-pressed` | `#224986` | `#429aef` | État pressé de button.color.contained.brand.background.default. |
| `button.color.contained.brand.text.default` | `--button-color-contained-brand-text-default` | `#ffffff` | = | Texte au repos du bouton contained brand. |
| `button.color.contained.accent-purple.background.default` | `--button-color-contained-accent-purple-background-default` | `#6e5dc6` | = | Fond au repos du bouton contained accent-purple. Texte en button.color.contained.accent-purple.text.default. |
| `button.color.contained.accent-purple.background.hovered` | `--button-color-contained-accent-purple-background-hovered` | `#5e4db2` | `#8270db` | État survolé de button.color.contained.accent-purple.background.default. |
| `button.color.contained.accent-purple.background.pressed` | `--button-color-contained-accent-purple-background-pressed` | `#453d72` | `#9897e2` | État pressé de button.color.contained.accent-purple.background.default. |
| `button.color.contained.accent-purple.text.default` | `--button-color-contained-accent-purple-text-default` | `#ffffff` | = | Texte au repos du bouton contained accent-purple. |
| `button.color.contained.accent-teal.background.default` | `--button-color-contained-accent-teal-background-default` | `#1c759e` | = | Fond au repos du bouton contained accent-teal. Texte en button.color.contained.accent-teal.text.default. |
| `button.color.contained.accent-teal.background.hovered` | `--button-color-contained-accent-teal-background-hovered` | `#1e6080` | `#1f92bb` | État survolé de button.color.contained.accent-teal.background.default. |
| `button.color.contained.accent-teal.background.pressed` | `--button-color-contained-accent-teal-background-pressed` | `#215069` | `#42b2d7` | État pressé de button.color.contained.accent-teal.background.default. |
| `button.color.contained.accent-teal.text.default` | `--button-color-contained-accent-teal-text-default` | `#ffffff` | = | Texte au repos du bouton contained accent-teal. |
| `button.color.contained.accent-turquoise.background.default` | `--button-color-contained-accent-turquoise-background-default` | `#00b7b1` | = | Fond au repos du bouton contained accent-turquoise. Texte en button.color.contained.accent-turquoise.text.default. |
| `button.color.contained.accent-turquoise.background.hovered` | `--button-color-contained-accent-turquoise-background-hovered` | `#00e2d5` | = | État survolé de button.color.contained.accent-turquoise.background.default. |
| `button.color.contained.accent-turquoise.background.pressed` | `--button-color-contained-accent-turquoise-background-pressed` | `#00ffef` | = | État pressé de button.color.contained.accent-turquoise.background.default. |
| `button.color.contained.accent-turquoise.text.default` | `--button-color-contained-accent-turquoise-text-default` | `#252a2c` | = | Texte au repos du bouton contained accent-turquoise. |
| `button.color.contained.accent-magenta.background.default` | `--button-color-contained-accent-magenta-background-default` | `#c63c8a` | = | Fond au repos du bouton contained accent-magenta. Texte en button.color.contained.accent-magenta.text.default. |
| `button.color.contained.accent-magenta.background.hovered` | `--button-color-contained-accent-magenta-background-hovered` | `#aa2c6f` | `#da62ac` | État survolé de button.color.contained.accent-magenta.background.default. |
| `button.color.contained.accent-magenta.background.pressed` | `--button-color-contained-accent-magenta-background-pressed` | `#8d275d` | `#e581c1` | État pressé de button.color.contained.accent-magenta.background.default. |
| `button.color.contained.accent-magenta.text.default` | `--button-color-contained-accent-magenta-text-default` | `#ffffff` | = | Texte au repos du bouton contained accent-magenta. |
| `button.color.contained.accent-blue-grey.background.default` | `--button-color-contained-accent-blue-grey-background-default` | `#455d84` | = | Fond au repos du bouton contained accent-blue-grey. Texte en button.color.contained.accent-blue-grey.text.default. |
| `button.color.contained.accent-blue-grey.background.hovered` | `--button-color-contained-accent-blue-grey-background-hovered` | `#384b6c` | `#58759f` | État survolé de button.color.contained.accent-blue-grey.background.default. |
| `button.color.contained.accent-blue-grey.background.pressed` | `--button-color-contained-accent-blue-grey-background-pressed` | `#32415a` | `#7993b7` | État pressé de button.color.contained.accent-blue-grey.background.default. |
| `button.color.contained.accent-blue-grey.text.default` | `--button-color-contained-accent-blue-grey-text-default` | `#ffffff` | = | Texte au repos du bouton contained accent-blue-grey. |
| `button.color.outlined.neutral.text.default` | `--button-color-outlined-neutral-text-default` | `#252a2c` | `#f7f8f8` | Texte au repos du bouton outlined neutral. |
| `button.color.outlined.neutral.border.default` | `--button-color-outlined-neutral-border-default` | `#b5c1c4` | `#6f8488` | Bordure au repos du bouton outlined neutral. |
| `button.color.outlined.neutral.background.hovered` | `--button-color-outlined-neutral-background-hovered` | `#eaedee` | `#3f4a4d` | Fond du bouton outlined neutral au survol. Transparent au repos. |
| `button.color.outlined.neutral.background.pressed` | `--button-color-outlined-neutral-background-pressed` | `#d8dedf` | `#49585b` | Fond du bouton outlined neutral à l’appui. Transparent au repos. |
| `button.color.outlined.inverted.text.default` | `--button-color-outlined-inverted-text-default` | `#ffffff` | `#252a2c` | Texte au repos du bouton outlined inverted. |
| `button.color.outlined.inverted.border.default` | `--button-color-outlined-inverted-border-default` | `#ffffff` | `#252a2c` | Bordure au repos du bouton outlined inverted. |
| `button.color.outlined.inverted.background.hovered` | `--button-color-outlined-inverted-background-hovered` | `rgba(255, 255, 255, 0.1)` | `rgba(5, 21, 36, 0.06)` | Fond du bouton outlined inverted au survol. Transparent au repos. |
| `button.color.outlined.inverted.background.pressed` | `--button-color-outlined-inverted-background-pressed` | `rgba(255, 255, 255, 0.2)` | `rgba(11, 18, 14, 0.14)` | Fond du bouton outlined inverted à l’appui. Transparent au repos. |
| `button.color.outlined.subtle.text.default` | `--button-color-outlined-subtle-text-default` | `#49585b` | `#b5c1c4` | Texte au repos du bouton outlined subtle. |
| `button.color.outlined.subtle.border.default` | `--button-color-outlined-subtle-border-default` | `#b5c1c4` | `#6f8488` | Bordure au repos du bouton outlined subtle. |
| `button.color.outlined.subtle.background.hovered` | `--button-color-outlined-subtle-background-hovered` | `#eaedee` | `#3f4a4d` | Fond du bouton outlined subtle au survol. Transparent au repos. |
| `button.color.outlined.subtle.background.pressed` | `--button-color-outlined-subtle-background-pressed` | `#d8dedf` | `#49585b` | Fond du bouton outlined subtle à l’appui. Transparent au repos. |
| `button.color.outlined.subtlest.text.default` | `--button-color-outlined-subtlest-text-default` | `#596b70` | `#8d9fa3` | Texte au repos du bouton outlined subtlest. |
| `button.color.outlined.subtlest.border.default` | `--button-color-outlined-subtlest-border-default` | `#eaedee` | `#3f4a4d` | Bordure au repos du bouton outlined subtlest. |
| `button.color.outlined.subtlest.background.hovered` | `--button-color-outlined-subtlest-background-hovered` | `#eaedee` | `#3f4a4d` | Fond du bouton outlined subtlest au survol. Transparent au repos. |
| `button.color.outlined.subtlest.background.pressed` | `--button-color-outlined-subtlest-background-pressed` | `#d8dedf` | `#49585b` | Fond du bouton outlined subtlest à l’appui. Transparent au repos. |
| `button.color.outlined.comete.text.default` | `--button-color-outlined-comete-text-default` | `#2467d1` | `#66b8f4` | Texte au repos du bouton outlined comete. |
| `button.color.outlined.comete.border.default` | `--button-color-outlined-comete-border-default` | `#2467d1` | `#dceefd` | Bordure au repos du bouton outlined comete. |
| `button.color.outlined.comete.background.hovered` | `--button-color-outlined-comete-background-hovered` | `#c1e3fc` | `#2354aa` | Fond du bouton outlined comete au survol. Transparent au repos. |
| `button.color.outlined.comete.background.pressed` | `--button-color-outlined-comete-background-pressed` | `#97d2f9` | `#2467d1` | Fond du bouton outlined comete à l’appui. Transparent au repos. |
| `button.color.outlined.success.text.default` | `--button-color-outlined-success-text-default` | `#00784d` | `#2fd88e` | Texte au repos du bouton outlined success. |
| `button.color.outlined.success.border.default` | `--button-color-outlined-success-border-default` | `#009b60` | `#0abf76` | Bordure au repos du bouton outlined success. |
| `button.color.outlined.success.background.hovered` | `--button-color-outlined-success-background-hovered` | `#a4f6ca` | `#245041` | Fond du bouton outlined success au survol. Transparent au repos. |
| `button.color.outlined.success.background.pressed` | `--button-color-outlined-success-background-pressed` | `#6aebae` | `#036240` | Fond du bouton outlined success à l’appui. Transparent au repos. |
| `button.color.outlined.critical.text.default` | `--button-color-outlined-critical-text-default` | `#be1717` | `#fc6d6d` | Texte au repos du bouton outlined critical. |
| `button.color.outlined.critical.border.default` | `--button-color-outlined-critical-border-default` | `#e12121` | `#f44040` | Bordure au repos du bouton outlined critical. |
| `button.color.outlined.critical.background.hovered` | `--button-color-outlined-critical-background-hovered` | `#ffc8c8` | `#821a1a` | Fond du bouton outlined critical au survol. Transparent au repos. |
| `button.color.outlined.critical.background.pressed` | `--button-color-outlined-critical-background-pressed` | `#ffa2a2` | `#9d1717` | Fond du bouton outlined critical à l’appui. Transparent au repos. |
| `button.color.outlined.warning.text.default` | `--button-color-outlined-warning-text-default` | `#c56509` | `#feb939` | Texte au repos du bouton outlined warning. |
| `button.color.outlined.warning.border.default` | `--button-color-outlined-warning-border-default` | `#f68909` | `#fca013` | Bordure au repos du bouton outlined warning. |
| `button.color.outlined.warning.background.hovered` | `--button-color-outlined-warning-background-hovered` | `#ffe8a9` | `#7e4210` | Fond du bouton outlined warning au survol. Transparent au repos. |
| `button.color.outlined.warning.background.pressed` | `--button-color-outlined-warning-background-pressed` | `#ffd672` | `#9c4f10` | Fond du bouton outlined warning à l’appui. Transparent au repos. |
| `button.color.outlined.information.text.default` | `--button-color-outlined-information-text-default` | `#0060b0` | `#26b5ff` | Texte au repos du bouton outlined information. |
| `button.color.outlined.information.border.default` | `--button-color-outlined-information-border-default` | `#0076d8` | `#009bfe` | Bordure au repos du bouton outlined information. |
| `button.color.outlined.information.background.hovered` | `--button-color-outlined-information-background-hovered` | `#b4e3ff` | `#034477` | Fond du bouton outlined information au survol. Transparent au repos. |
| `button.color.outlined.information.background.pressed` | `--button-color-outlined-information-background-pressed` | `#71cdff` | `#005391` | Fond du bouton outlined information à l’appui. Transparent au repos. |
| `button.color.outlined.brand.border.default` | `--button-color-outlined-brand-border-default` | `#2467d1` | `#dceefd` | Bordure au repos du bouton outlined brand. |
| `button.color.outlined.brand.text.default` | `--button-color-outlined-brand-text-default` | `#2467d1` | `#66b8f4` | Texte au repos du bouton outlined brand. |
| `button.color.outlined.brand.background.hovered` | `--button-color-outlined-brand-background-hovered` | `#c1e3fc` | `#2354aa` | Fond du bouton outlined brand au survol. Transparent au repos. |
| `button.color.outlined.brand.background.pressed` | `--button-color-outlined-brand-background-pressed` | `#97d2f9` | `#2467d1` | Fond du bouton outlined brand à l’appui. Transparent au repos. |
| `button.color.outlined.accent-purple.border.default` | `--button-color-outlined-accent-purple-border-default` | `#8270db` | = | Bordure au repos du bouton outlined accent-purple. |
| `button.color.outlined.accent-purple.text.default` | `--button-color-outlined-accent-purple-text-default` | `#5e4db2` | `#9897e2` | Texte au repos du bouton outlined accent-purple. |
| `button.color.outlined.accent-purple.background.hovered` | `--button-color-outlined-accent-purple-background-hovered` | `#d1d4f4` | `#453d72` | Fond du bouton outlined accent-purple au survol. Transparent au repos. |
| `button.color.outlined.accent-purple.background.pressed` | `--button-color-outlined-accent-purple-background-pressed` | `#b5b8ec` | `#51458e` | Fond du bouton outlined accent-purple à l’appui. Transparent au repos. |
| `button.color.outlined.accent-teal.border.default` | `--button-color-outlined-accent-teal-border-default` | `#1f92bb` | = | Bordure au repos du bouton outlined accent-teal. |
| `button.color.outlined.accent-teal.text.default` | `--button-color-outlined-accent-teal-text-default` | `#1e6080` | `#42b2d7` | Texte au repos du bouton outlined accent-teal. |
| `button.color.outlined.accent-teal.background.hovered` | `--button-color-outlined-accent-teal-background-hovered` | `#afe3f2` | `#1f435a` | Fond du bouton outlined accent-teal au survol. Transparent au repos. |
| `button.color.outlined.accent-teal.background.pressed` | `--button-color-outlined-accent-teal-background-pressed` | `#79cee7` | `#215069` | Fond du bouton outlined accent-teal à l’appui. Transparent au repos. |
| `button.color.outlined.accent-turquoise.border.default` | `--button-color-outlined-accent-turquoise-border-default` | `#00e2d5` | = | Bordure au repos du bouton outlined accent-turquoise. |
| `button.color.outlined.accent-turquoise.text.default` | `--button-color-outlined-accent-turquoise-text-default` | `#007271` | `#00ffef` | Texte au repos du bouton outlined accent-turquoise. |
| `button.color.outlined.accent-turquoise.background.hovered` | `--button-color-outlined-accent-turquoise-background-hovered` | `#81fffb` | `#045d5d` | Fond du bouton outlined accent-turquoise au survol. Transparent au repos. |
| `button.color.outlined.accent-turquoise.background.pressed` | `--button-color-outlined-accent-turquoise-background-pressed` | `#3afff9` | `#007271` | Fond du bouton outlined accent-turquoise à l’appui. Transparent au repos. |
| `button.color.outlined.accent-magenta.border.default` | `--button-color-outlined-accent-magenta-border-default` | `#da62ac` | = | Bordure au repos du bouton outlined accent-magenta. |
| `button.color.outlined.accent-magenta.text.default` | `--button-color-outlined-accent-magenta-text-default` | `#aa2c6f` | `#e581c1` | Texte au repos du bouton outlined accent-magenta. |
| `button.color.outlined.accent-magenta.background.hovered` | `--button-color-outlined-accent-magenta-background-hovered` | `#f6d4eb` | `#762550` | Fond du bouton outlined accent-magenta au survol. Transparent au repos. |
| `button.color.outlined.accent-magenta.background.pressed` | `--button-color-outlined-accent-magenta-background-pressed` | `#efb2da` | `#8d275d` | Fond du bouton outlined accent-magenta à l’appui. Transparent au repos. |
| `button.color.outlined.accent-blue-grey.border.default` | `--button-color-outlined-accent-blue-grey-border-default` | `#58759f` | = | Bordure au repos du bouton outlined accent-blue-grey. |
| `button.color.outlined.accent-blue-grey.text.default` | `--button-color-outlined-accent-blue-grey-text-default` | `#384b6c` | `#7993b7` | Texte au repos du bouton outlined accent-blue-grey. |
| `button.color.outlined.accent-blue-grey.background.hovered` | `--button-color-outlined-accent-blue-grey-background-hovered` | `#d1d9e6` | `#2c374b` | Fond du bouton outlined accent-blue-grey au survol. Transparent au repos. |
| `button.color.outlined.accent-blue-grey.background.pressed` | `--button-color-outlined-accent-blue-grey-background-pressed` | `#a8b9d1` | `#32415a` | Fond du bouton outlined accent-blue-grey à l’appui. Transparent au repos. |
| `button.color.subtle.neutral.text.default` | `--button-color-subtle-neutral-text-default` | `#252a2c` | `#f7f8f8` | Texte au repos du bouton subtle neutral. |
| `button.color.subtle.neutral.background.hovered` | `--button-color-subtle-neutral-background-hovered` | `#eaedee` | `#3f4a4d` | Fond du bouton subtle neutral au survol. Transparent au repos. |
| `button.color.subtle.neutral.background.pressed` | `--button-color-subtle-neutral-background-pressed` | `#d8dedf` | `#49585b` | Fond du bouton subtle neutral à l’appui. Transparent au repos. |
| `button.color.subtle.inverted.text.default` | `--button-color-subtle-inverted-text-default` | `#ffffff` | `#252a2c` | Texte au repos du bouton subtle inverted. |
| `button.color.subtle.inverted.background.hovered` | `--button-color-subtle-inverted-background-hovered` | `rgba(255, 255, 255, 0.1)` | `rgba(5, 21, 36, 0.06)` | Fond du bouton subtle inverted au survol. Transparent au repos. |
| `button.color.subtle.inverted.background.pressed` | `--button-color-subtle-inverted-background-pressed` | `rgba(255, 255, 255, 0.2)` | `rgba(11, 18, 14, 0.14)` | Fond du bouton subtle inverted à l’appui. Transparent au repos. |
| `button.color.subtle.subtle.text.default` | `--button-color-subtle-subtle-text-default` | `#49585b` | `#b5c1c4` | Texte au repos du bouton subtle subtle. |
| `button.color.subtle.subtle.background.hovered` | `--button-color-subtle-subtle-background-hovered` | `#eaedee` | `#3f4a4d` | Fond du bouton subtle subtle au survol. Transparent au repos. |
| `button.color.subtle.subtle.background.pressed` | `--button-color-subtle-subtle-background-pressed` | `#d8dedf` | `#49585b` | Fond du bouton subtle subtle à l’appui. Transparent au repos. |
| `button.color.subtle.subtlest.text.default` | `--button-color-subtle-subtlest-text-default` | `#596b70` | `#8d9fa3` | Texte au repos du bouton subtle subtlest. |
| `button.color.subtle.subtlest.background.hovered` | `--button-color-subtle-subtlest-background-hovered` | `#eaedee` | `#3f4a4d` | Fond du bouton subtle subtlest au survol. Transparent au repos. |
| `button.color.subtle.subtlest.background.pressed` | `--button-color-subtle-subtlest-background-pressed` | `#d8dedf` | `#49585b` | Fond du bouton subtle subtlest à l’appui. Transparent au repos. |
| `button.color.subtle.comete.text.default` | `--button-color-subtle-comete-text-default` | `#2467d1` | `#66b8f4` | Texte au repos du bouton subtle comete. |
| `button.color.subtle.comete.background.hovered` | `--button-color-subtle-comete-background-hovered` | `#c1e3fc` | `#2354aa` | Fond du bouton subtle comete au survol. Transparent au repos. |
| `button.color.subtle.comete.background.pressed` | `--button-color-subtle-comete-background-pressed` | `#97d2f9` | `#2467d1` | Fond du bouton subtle comete à l’appui. Transparent au repos. |
| `button.color.subtle.success.text.default` | `--button-color-subtle-success-text-default` | `#00784d` | `#2fd88e` | Texte au repos du bouton subtle success. |
| `button.color.subtle.success.background.hovered` | `--button-color-subtle-success-background-hovered` | `#a4f6ca` | `#245041` | Fond du bouton subtle success au survol. Transparent au repos. |
| `button.color.subtle.success.background.pressed` | `--button-color-subtle-success-background-pressed` | `#6aebae` | `#036240` | Fond du bouton subtle success à l’appui. Transparent au repos. |
| `button.color.subtle.critical.text.default` | `--button-color-subtle-critical-text-default` | `#be1717` | `#fc6d6d` | Texte au repos du bouton subtle critical. |
| `button.color.subtle.critical.background.hovered` | `--button-color-subtle-critical-background-hovered` | `#ffc8c8` | `#821a1a` | Fond du bouton subtle critical au survol. Transparent au repos. |
| `button.color.subtle.critical.background.pressed` | `--button-color-subtle-critical-background-pressed` | `#ffa2a2` | `#9d1717` | Fond du bouton subtle critical à l’appui. Transparent au repos. |
| `button.color.subtle.warning.text.default` | `--button-color-subtle-warning-text-default` | `#c56509` | `#feb939` | Texte au repos du bouton subtle warning. |
| `button.color.subtle.warning.background.hovered` | `--button-color-subtle-warning-background-hovered` | `#ffe8a9` | `#7e4210` | Fond du bouton subtle warning au survol. Transparent au repos. |
| `button.color.subtle.warning.background.pressed` | `--button-color-subtle-warning-background-pressed` | `#ffd672` | `#9c4f10` | Fond du bouton subtle warning à l’appui. Transparent au repos. |
| `button.color.subtle.information.text.default` | `--button-color-subtle-information-text-default` | `#0060b0` | `#26b5ff` | Texte au repos du bouton subtle information. |
| `button.color.subtle.information.background.hovered` | `--button-color-subtle-information-background-hovered` | `#b4e3ff` | `#034477` | Fond du bouton subtle information au survol. Transparent au repos. |
| `button.color.subtle.information.background.pressed` | `--button-color-subtle-information-background-pressed` | `#71cdff` | `#005391` | Fond du bouton subtle information à l’appui. Transparent au repos. |
| `button.color.subtle.brand.text.default` | `--button-color-subtle-brand-text-default` | `#2467d1` | `#66b8f4` | Texte au repos du bouton subtle brand. |
| `button.color.subtle.brand.background.hovered` | `--button-color-subtle-brand-background-hovered` | `#c1e3fc` | `#2354aa` | Fond du bouton subtle brand au survol. Transparent au repos. |
| `button.color.subtle.brand.background.pressed` | `--button-color-subtle-brand-background-pressed` | `#97d2f9` | `#2467d1` | Fond du bouton subtle brand à l’appui. Transparent au repos. |
| `button.color.subtle.accent-purple.text.default` | `--button-color-subtle-accent-purple-text-default` | `#5e4db2` | `#9897e2` | Texte au repos du bouton subtle accent-purple. |
| `button.color.subtle.accent-purple.background.hovered` | `--button-color-subtle-accent-purple-background-hovered` | `#d1d4f4` | `#453d72` | Fond du bouton subtle accent-purple au survol. Transparent au repos. |
| `button.color.subtle.accent-purple.background.pressed` | `--button-color-subtle-accent-purple-background-pressed` | `#b5b8ec` | `#51458e` | Fond du bouton subtle accent-purple à l’appui. Transparent au repos. |
| `button.color.subtle.accent-teal.text.default` | `--button-color-subtle-accent-teal-text-default` | `#1e6080` | `#42b2d7` | Texte au repos du bouton subtle accent-teal. |
| `button.color.subtle.accent-teal.background.hovered` | `--button-color-subtle-accent-teal-background-hovered` | `#afe3f2` | `#1f435a` | Fond du bouton subtle accent-teal au survol. Transparent au repos. |
| `button.color.subtle.accent-teal.background.pressed` | `--button-color-subtle-accent-teal-background-pressed` | `#79cee7` | `#215069` | Fond du bouton subtle accent-teal à l’appui. Transparent au repos. |
| `button.color.subtle.accent-turquoise.text.default` | `--button-color-subtle-accent-turquoise-text-default` | `#007271` | `#00ffef` | Texte au repos du bouton subtle accent-turquoise. |
| `button.color.subtle.accent-turquoise.background.hovered` | `--button-color-subtle-accent-turquoise-background-hovered` | `#81fffb` | `#045d5d` | Fond du bouton subtle accent-turquoise au survol. Transparent au repos. |
| `button.color.subtle.accent-turquoise.background.pressed` | `--button-color-subtle-accent-turquoise-background-pressed` | `#3afff9` | `#007271` | Fond du bouton subtle accent-turquoise à l’appui. Transparent au repos. |
| `button.color.subtle.accent-magenta.text.default` | `--button-color-subtle-accent-magenta-text-default` | `#aa2c6f` | `#e581c1` | Texte au repos du bouton subtle accent-magenta. |
| `button.color.subtle.accent-magenta.background.hovered` | `--button-color-subtle-accent-magenta-background-hovered` | `#f6d4eb` | `#762550` | Fond du bouton subtle accent-magenta au survol. Transparent au repos. |
| `button.color.subtle.accent-magenta.background.pressed` | `--button-color-subtle-accent-magenta-background-pressed` | `#efb2da` | `#8d275d` | Fond du bouton subtle accent-magenta à l’appui. Transparent au repos. |
| `button.color.subtle.accent-blue-grey.text.default` | `--button-color-subtle-accent-blue-grey-text-default` | `#384b6c` | `#7993b7` | Texte au repos du bouton subtle accent-blue-grey. |
| `button.color.subtle.accent-blue-grey.background.hovered` | `--button-color-subtle-accent-blue-grey-background-hovered` | `#d1d9e6` | `#2c374b` | Fond du bouton subtle accent-blue-grey au survol. Transparent au repos. |
| `button.color.subtle.accent-blue-grey.background.pressed` | `--button-color-subtle-accent-blue-grey-background-pressed` | `#a8b9d1` | `#32415a` | Fond du bouton subtle accent-blue-grey à l’appui. Transparent au repos. |
| `button.color.link.neutral.text.default` | `--button-color-link-neutral-text-default` | `#252a2c` | `#f7f8f8` | Texte au repos du bouton link neutral. |
| `button.color.link.neutral.text.hovered` | `--button-color-link-neutral-text-hovered` | `#374043` | `#eaedee` | État survolé de button.color.link.neutral.text.default. |
| `button.color.link.neutral.text.pressed` | `--button-color-link-neutral-text-pressed` | `#3f4a4d` | `#d8dedf` | État pressé de button.color.link.neutral.text.default. |
| `button.color.link.inverted.text.default` | `--button-color-link-inverted-text-default` | `#ffffff` | `#252a2c` | Texte au repos du bouton link inverted. |
| `button.color.link.inverted.text.hovered` | `--button-color-link-inverted-text-hovered` | `rgba(255, 255, 255, 0.8)` | `#3f4a4d` | État survolé de button.color.link.inverted.text.default. |
| `button.color.link.inverted.text.pressed` | `--button-color-link-inverted-text-pressed` | `rgba(255, 255, 255, 0.7)` | `#49585b` | État pressé de button.color.link.inverted.text.default. |
| `button.color.link.on-dark-surface.text.default` | `--button-color-link-on-dark-surface-text-default` | `#ffffff` | = | Texte au repos du bouton link posé sur un fond foncé qui ne change pas avec le thème. Exemples : action d’un Banner critical, success, information ou announcement. |
| `button.color.link.on-dark-surface.text.hovered` | `--button-color-link-on-dark-surface-text-hovered` | `rgba(255, 255, 255, 0.8)` | = | État survolé de button.color.link.on-dark-surface.text.default. |
| `button.color.link.on-dark-surface.text.pressed` | `--button-color-link-on-dark-surface-text-pressed` | `rgba(255, 255, 255, 0.7)` | = | État pressé de button.color.link.on-dark-surface.text.default. |
| `button.color.link.on-light-surface.text.default` | `--button-color-link-on-light-surface-text-default` | `#252a2c` | = | Texte au repos du bouton link posé sur un fond clair qui ne change pas avec le thème. Exemples : action d’un Banner warning. |
| `button.color.link.on-light-surface.text.hovered` | `--button-color-link-on-light-surface-text-hovered` | `#374043` | = | État survolé de button.color.link.on-light-surface.text.default. |
| `button.color.link.on-light-surface.text.pressed` | `--button-color-link-on-light-surface-text-pressed` | `#3f4a4d` | = | État pressé de button.color.link.on-light-surface.text.default. |
| `button.color.link.comete.text.default` | `--button-color-link-comete-text-default` | `#2467d1` | `#66b8f4` | Texte au repos du bouton link comete. |
| `button.color.link.comete.text.hovered` | `--button-color-link-comete-text-hovered` | `#2354aa` | `#97d2f9` | État survolé de button.color.link.comete.text.default. |
| `button.color.link.comete.text.pressed` | `--button-color-link-comete-text-pressed` | `#224986` | `#c1e3fc` | État pressé de button.color.link.comete.text.default. |
| `button.color.link.success.text.default` | `--button-color-link-success-text-default` | `#00784d` | `#2fd88e` | Texte au repos du bouton link success. |
| `button.color.link.success.text.hovered` | `--button-color-link-success-text-hovered` | `#036240` | `#6aebae` | État survolé de button.color.link.success.text.default. |
| `button.color.link.success.text.pressed` | `--button-color-link-success-text-pressed` | `#245041` | `#a4f6ca` | État pressé de button.color.link.success.text.default. |
| `button.color.link.critical.text.default` | `--button-color-link-critical-text-default` | `#be1717` | `#fc6d6d` | Texte au repos du bouton link critical. |
| `button.color.link.critical.text.hovered` | `--button-color-link-critical-text-hovered` | `#9d1717` | `#ffa2a2` | État survolé de button.color.link.critical.text.default. |
| `button.color.link.critical.text.pressed` | `--button-color-link-critical-text-pressed` | `#821a1a` | `#ffc8c8` | État pressé de button.color.link.critical.text.default. |
| `button.color.link.warning.text.default` | `--button-color-link-warning-text-default` | `#c56509` | `#feb939` | Texte au repos du bouton link warning. |
| `button.color.link.warning.text.hovered` | `--button-color-link-warning-text-hovered` | `#9c4f10` | `#ffd672` | État survolé de button.color.link.warning.text.default. |
| `button.color.link.warning.text.pressed` | `--button-color-link-warning-text-pressed` | `#7e4210` | `#ffe8a9` | État pressé de button.color.link.warning.text.default. |
| `button.color.link.information.text.default` | `--button-color-link-information-text-default` | `#0060b0` | `#26b5ff` | Texte au repos du bouton link information. |
| `button.color.link.information.text.hovered` | `--button-color-link-information-text-hovered` | `#005391` | `#71cdff` | État survolé de button.color.link.information.text.default. |
| `button.color.link.information.text.pressed` | `--button-color-link-information-text-pressed` | `#034477` | `#b4e3ff` | État pressé de button.color.link.information.text.default. |
| `button.color.link.subtle.text.default` | `--button-color-link-subtle-text-default` | `#49585b` | `#b5c1c4` | Texte au repos du bouton link subtle. |
| `button.color.link.subtle.text.hovered` | `--button-color-link-subtle-text-hovered` | `#3f4a4d` | `#d8dedf` | État survolé de button.color.link.subtle.text.default. |
| `button.color.link.subtle.text.pressed` | `--button-color-link-subtle-text-pressed` | `#374043` | `#eaedee` | État pressé de button.color.link.subtle.text.default. |
| `button.color.link.subtlest.text.default` | `--button-color-link-subtlest-text-default` | `#596b70` | `#8d9fa3` | Texte au repos du bouton link subtlest. |
| `button.color.link.subtlest.text.hovered` | `--button-color-link-subtlest-text-hovered` | `#49585b` | `#b5c1c4` | État survolé de button.color.link.subtlest.text.default. |
| `button.color.link.subtlest.text.pressed` | `--button-color-link-subtlest-text-pressed` | `#3f4a4d` | `#d8dedf` | État pressé de button.color.link.subtlest.text.default. |
| `button.color.link.brand.text.default` | `--button-color-link-brand-text-default` | `#2467d1` | `#66b8f4` | Texte au repos du bouton link brand. |
| `button.color.link.brand.text.hovered` | `--button-color-link-brand-text-hovered` | `#2354aa` | `#97d2f9` | État survolé de button.color.link.brand.text.default. |
| `button.color.link.brand.text.pressed` | `--button-color-link-brand-text-pressed` | `#224986` | `#c1e3fc` | État pressé de button.color.link.brand.text.default. |
| `button.color.link.accent-purple.text.default` | `--button-color-link-accent-purple-text-default` | `#5e4db2` | `#9897e2` | Texte au repos du bouton link accent-purple. |
| `button.color.link.accent-purple.text.hovered` | `--button-color-link-accent-purple-text-hovered` | `#51458e` | `#b5b8ec` | État survolé de button.color.link.accent-purple.text.default. |
| `button.color.link.accent-purple.text.pressed` | `--button-color-link-accent-purple-text-pressed` | `#453d72` | `#d1d4f4` | État pressé de button.color.link.accent-purple.text.default. |
| `button.color.link.accent-teal.text.default` | `--button-color-link-accent-teal-text-default` | `#1e6080` | `#42b2d7` | Texte au repos du bouton link accent-teal. |
| `button.color.link.accent-teal.text.hovered` | `--button-color-link-accent-teal-text-hovered` | `#215069` | `#79cee7` | État survolé de button.color.link.accent-teal.text.default. |
| `button.color.link.accent-teal.text.pressed` | `--button-color-link-accent-teal-text-pressed` | `#1f435a` | `#afe3f2` | État pressé de button.color.link.accent-teal.text.default. |
| `button.color.link.accent-turquoise.text.default` | `--button-color-link-accent-turquoise-text-default` | `#007271` | `#00ffef` | Texte au repos du bouton link accent-turquoise. |
| `button.color.link.accent-turquoise.text.hovered` | `--button-color-link-accent-turquoise-text-hovered` | `#045d5d` | `#3afff9` | État survolé de button.color.link.accent-turquoise.text.default. |
| `button.color.link.accent-turquoise.text.pressed` | `--button-color-link-accent-turquoise-text-pressed` | `#00373a` | `#81fffb` | État pressé de button.color.link.accent-turquoise.text.default. |
| `button.color.link.accent-magenta.text.default` | `--button-color-link-accent-magenta-text-default` | `#aa2c6f` | `#e581c1` | Texte au repos du bouton link accent-magenta. |
| `button.color.link.accent-magenta.text.hovered` | `--button-color-link-accent-magenta-text-hovered` | `#8d275d` | `#efb2da` | État survolé de button.color.link.accent-magenta.text.default. |
| `button.color.link.accent-magenta.text.pressed` | `--button-color-link-accent-magenta-text-pressed` | `#762550` | `#f6d4eb` | État pressé de button.color.link.accent-magenta.text.default. |
| `button.color.link.accent-blue-grey.text.default` | `--button-color-link-accent-blue-grey-text-default` | `#384b6c` | `#7993b7` | Texte au repos du bouton link accent-blue-grey. |
| `button.color.link.accent-blue-grey.text.hovered` | `--button-color-link-accent-blue-grey-text-hovered` | `#32415a` | `#a8b9d1` | État survolé de button.color.link.accent-blue-grey.text.default. |
| `button.color.link.accent-blue-grey.text.pressed` | `--button-color-link-accent-blue-grey-text-pressed` | `#2c374b` | `#d1d9e6` | État pressé de button.color.link.accent-blue-grey.text.default. |
| `button.color.link-subtle.neutral.text.default` | `--button-color-link-subtle-neutral-text-default` | `#252a2c` | `#f7f8f8` | Texte au repos du bouton link-subtle neutral. |
| `button.color.link-subtle.neutral.text.hovered` | `--button-color-link-subtle-neutral-text-hovered` | `#3f4a4d` | `#d8dedf` | État survolé de button.color.link-subtle.neutral.text.default. |
| `button.color.link-subtle.neutral.text.pressed` | `--button-color-link-subtle-neutral-text-pressed` | `#3f4a4d` | `#d8dedf` | État pressé de button.color.link-subtle.neutral.text.default. |
| `button.color.link-subtle.inverted.text.default` | `--button-color-link-subtle-inverted-text-default` | `#ffffff` | `#252a2c` | Texte au repos du bouton link-subtle inverted. |
| `button.color.link-subtle.inverted.text.hovered` | `--button-color-link-subtle-inverted-text-hovered` | `rgba(255, 255, 255, 0.8)` | `#3f4a4d` | État survolé de button.color.link-subtle.inverted.text.default. |
| `button.color.link-subtle.inverted.text.pressed` | `--button-color-link-subtle-inverted-text-pressed` | `rgba(255, 255, 255, 0.7)` | `#49585b` | État pressé de button.color.link-subtle.inverted.text.default. |
| `button.color.link-subtle.comete.text.default` | `--button-color-link-subtle-comete-text-default` | `#2467d1` | `#66b8f4` | Texte au repos du bouton link-subtle comete. |
| `button.color.link-subtle.comete.text.hovered` | `--button-color-link-subtle-comete-text-hovered` | `#2354aa` | `#97d2f9` | État survolé de button.color.link-subtle.comete.text.default. |
| `button.color.link-subtle.comete.text.pressed` | `--button-color-link-subtle-comete-text-pressed` | `#224986` | `#c1e3fc` | État pressé de button.color.link-subtle.comete.text.default. |
| `button.color.link-subtle.success.text.default` | `--button-color-link-subtle-success-text-default` | `#00784d` | `#2fd88e` | Texte au repos du bouton link-subtle success. |
| `button.color.link-subtle.success.text.hovered` | `--button-color-link-subtle-success-text-hovered` | `#036240` | `#6aebae` | État survolé de button.color.link-subtle.success.text.default. |
| `button.color.link-subtle.success.text.pressed` | `--button-color-link-subtle-success-text-pressed` | `#245041` | `#a4f6ca` | État pressé de button.color.link-subtle.success.text.default. |
| `button.color.link-subtle.critical.text.default` | `--button-color-link-subtle-critical-text-default` | `#be1717` | `#fc6d6d` | Texte au repos du bouton link-subtle critical. |
| `button.color.link-subtle.critical.text.hovered` | `--button-color-link-subtle-critical-text-hovered` | `#9d1717` | `#ffa2a2` | État survolé de button.color.link-subtle.critical.text.default. |
| `button.color.link-subtle.critical.text.pressed` | `--button-color-link-subtle-critical-text-pressed` | `#821a1a` | `#ffc8c8` | État pressé de button.color.link-subtle.critical.text.default. |
| `button.color.link-subtle.warning.text.default` | `--button-color-link-subtle-warning-text-default` | `#c56509` | `#feb939` | Texte au repos du bouton link-subtle warning. |
| `button.color.link-subtle.warning.text.hovered` | `--button-color-link-subtle-warning-text-hovered` | `#9c4f10` | `#ffd672` | État survolé de button.color.link-subtle.warning.text.default. |
| `button.color.link-subtle.warning.text.pressed` | `--button-color-link-subtle-warning-text-pressed` | `#7e4210` | `#ffe8a9` | État pressé de button.color.link-subtle.warning.text.default. |
| `button.color.link-subtle.information.text.default` | `--button-color-link-subtle-information-text-default` | `#0060b0` | `#26b5ff` | Texte au repos du bouton link-subtle information. |
| `button.color.link-subtle.information.text.hovered` | `--button-color-link-subtle-information-text-hovered` | `#005391` | `#71cdff` | État survolé de button.color.link-subtle.information.text.default. |
| `button.color.link-subtle.information.text.pressed` | `--button-color-link-subtle-information-text-pressed` | `#034477` | `#b4e3ff` | État pressé de button.color.link-subtle.information.text.default. |
| `button.color.link-subtle.subtle.text.default` | `--button-color-link-subtle-subtle-text-default` | `#49585b` | `#b5c1c4` | Texte au repos du bouton link-subtle subtle. |
| `button.color.link-subtle.subtle.text.hovered` | `--button-color-link-subtle-subtle-text-hovered` | `#3f4a4d` | `#d8dedf` | État survolé de button.color.link-subtle.subtle.text.default. |
| `button.color.link-subtle.subtle.text.pressed` | `--button-color-link-subtle-subtle-text-pressed` | `#374043` | `#eaedee` | État pressé de button.color.link-subtle.subtle.text.default. |
| `button.color.link-subtle.subtlest.text.default` | `--button-color-link-subtle-subtlest-text-default` | `#596b70` | `#8d9fa3` | Texte au repos du bouton link-subtle subtlest. |
| `button.color.link-subtle.subtlest.text.hovered` | `--button-color-link-subtle-subtlest-text-hovered` | `#49585b` | `#b5c1c4` | État survolé de button.color.link-subtle.subtlest.text.default. |
| `button.color.link-subtle.subtlest.text.pressed` | `--button-color-link-subtle-subtlest-text-pressed` | `#3f4a4d` | `#d8dedf` | État pressé de button.color.link-subtle.subtlest.text.default. |
| `button.color.link-subtle.brand.text.default` | `--button-color-link-subtle-brand-text-default` | `#2467d1` | `#66b8f4` | Texte au repos du bouton link-subtle brand. |
| `button.color.link-subtle.brand.text.hovered` | `--button-color-link-subtle-brand-text-hovered` | `#2354aa` | `#97d2f9` | État survolé de button.color.link-subtle.brand.text.default. |
| `button.color.link-subtle.brand.text.pressed` | `--button-color-link-subtle-brand-text-pressed` | `#224986` | `#c1e3fc` | État pressé de button.color.link-subtle.brand.text.default. |
| `button.color.link-subtle.accent-purple.text.default` | `--button-color-link-subtle-accent-purple-text-default` | `#5e4db2` | `#9897e2` | Texte au repos du bouton link-subtle accent-purple. |
| `button.color.link-subtle.accent-purple.text.hovered` | `--button-color-link-subtle-accent-purple-text-hovered` | `#51458e` | `#b5b8ec` | État survolé de button.color.link-subtle.accent-purple.text.default. |
| `button.color.link-subtle.accent-purple.text.pressed` | `--button-color-link-subtle-accent-purple-text-pressed` | `#453d72` | `#d1d4f4` | État pressé de button.color.link-subtle.accent-purple.text.default. |
| `button.color.link-subtle.accent-teal.text.default` | `--button-color-link-subtle-accent-teal-text-default` | `#1e6080` | `#42b2d7` | Texte au repos du bouton link-subtle accent-teal. |
| `button.color.link-subtle.accent-teal.text.hovered` | `--button-color-link-subtle-accent-teal-text-hovered` | `#215069` | `#79cee7` | État survolé de button.color.link-subtle.accent-teal.text.default. |
| `button.color.link-subtle.accent-teal.text.pressed` | `--button-color-link-subtle-accent-teal-text-pressed` | `#1f435a` | `#afe3f2` | État pressé de button.color.link-subtle.accent-teal.text.default. |
| `button.color.link-subtle.accent-turquoise.text.default` | `--button-color-link-subtle-accent-turquoise-text-default` | `#007271` | `#00ffef` | Texte au repos du bouton link-subtle accent-turquoise. |
| `button.color.link-subtle.accent-turquoise.text.hovered` | `--button-color-link-subtle-accent-turquoise-text-hovered` | `#045d5d` | `#3afff9` | État survolé de button.color.link-subtle.accent-turquoise.text.default. |
| `button.color.link-subtle.accent-turquoise.text.pressed` | `--button-color-link-subtle-accent-turquoise-text-pressed` | `#00373a` | `#81fffb` | État pressé de button.color.link-subtle.accent-turquoise.text.default. |
| `button.color.link-subtle.accent-magenta.text.default` | `--button-color-link-subtle-accent-magenta-text-default` | `#aa2c6f` | `#e581c1` | Texte au repos du bouton link-subtle accent-magenta. |
| `button.color.link-subtle.accent-magenta.text.hovered` | `--button-color-link-subtle-accent-magenta-text-hovered` | `#8d275d` | `#efb2da` | État survolé de button.color.link-subtle.accent-magenta.text.default. |
| `button.color.link-subtle.accent-magenta.text.pressed` | `--button-color-link-subtle-accent-magenta-text-pressed` | `#762550` | `#f6d4eb` | État pressé de button.color.link-subtle.accent-magenta.text.default. |
| `button.color.link-subtle.accent-blue-grey.text.default` | `--button-color-link-subtle-accent-blue-grey-text-default` | `#384b6c` | `#7993b7` | Texte au repos du bouton link-subtle accent-blue-grey. |
| `button.color.link-subtle.accent-blue-grey.text.hovered` | `--button-color-link-subtle-accent-blue-grey-text-hovered` | `#32415a` | `#a8b9d1` | État survolé de button.color.link-subtle.accent-blue-grey.text.default. |
| `button.color.link-subtle.accent-blue-grey.text.pressed` | `--button-color-link-subtle-accent-blue-grey-text-pressed` | `#2c374b` | `#d1d9e6` | État pressé de button.color.link-subtle.accent-blue-grey.text.default. |
| `button.color.selected.background.default` | `--button-color-selected-background-default` | `#dceefd` | `#1e3661` | Fond d’un bouton sélectionné (toggle). Texte en button.color.selected.text.default. |
| `button.color.selected.background.hovered` | `--button-color-selected-background-hovered` | `#c1e3fc` | `#224986` | État survolé de button.color.selected.background.default. |
| `button.color.selected.background.pressed` | `--button-color-selected-background-pressed` | `#97d2f9` | `#2354aa` | État pressé de button.color.selected.background.default. |
| `button.color.selected.text.default` | `--button-color-selected-text-default` | `#2354aa` | `#c1e3fc` | Texte d’un bouton sélectionné (toggle), sur button.color.selected.background.default. |
| `button.color.focus.border` | `--button-color-focus-border` | `#2c7ee4` | `#66b8f4` | Anneau de focus clavier du bouton. Sur fond bold ou inversé, utiliser button.color.focus.border-inverted. |
| `button.color.focus.border-inverted` | `--button-color-focus-border-inverted` | `#dceefd` | `#224986` | Anneau de focus du Button inverted, lisible sur surface.inverted. |
| `button.size.compact.height` | `--button-size-compact-height` | `24px` | = | Hauteur du bouton en densité compact. |
| `button.size.compact.icon` | `--button-size-compact-icon` | `16px` | = | Taille de l’icône du bouton en densité compact. |
| `button.size.default.height` | `--button-size-default-height` | `32px` | = | Hauteur du bouton en densité default. |
| `button.size.default.icon` | `--button-size-default-icon` | `24px` | = | Taille de l’icône du bouton en densité default. |
| `button.size.touch.height` | `--button-size-touch-height` | `48px` | = | Hauteur du bouton en densité touch. |
| `button.size.touch.icon` | `--button-size-touch-icon` | `32px` | = | Taille de l’icône du bouton en densité touch. |
| `button.spacing.compact.gap` | `--button-spacing-compact-gap` | `4px` | = | Espace entre l’icône et le libellé du bouton en densité compact. |
| `button.spacing.compact.padding-x` | `--button-spacing-compact-padding-x` | `4px` | = | Marge intérieure horizontale du bouton en densité compact. |
| `button.spacing.default.gap` | `--button-spacing-default-gap` | `4px` | = | Espace entre l’icône et le libellé du bouton en densité default. |
| `button.spacing.default.padding-x` | `--button-spacing-default-padding-x` | `8px` | = | Marge intérieure horizontale du bouton en densité default. |
| `button.spacing.default.padding-y` | `--button-spacing-default-padding-y` | `4px` | = | Marge intérieure verticale du bouton en densité default. |
| `button.spacing.touch.gap` | `--button-spacing-touch-gap` | `4px` | = | Espace entre l’icône et le libellé du bouton en densité touch. |
| `button.spacing.touch.padding-x` | `--button-spacing-touch-padding-x` | `16px` | = | Marge intérieure horizontale du bouton en densité touch. |
| `button.spacing.touch.padding-y` | `--button-spacing-touch-padding-y` | `8px` | = | Marge intérieure verticale du bouton en densité touch. |
| `button.radius.compact` | `--button-radius-compact` | `4px` | = | Rayon des coins du bouton en densité compact. |
| `button.radius.default` | `--button-radius-default` | `6px` | = | Rayon des coins du bouton en densité default. |
| `button.radius.touch` | `--button-radius-touch` | `8px` | = | Rayon des coins du bouton en densité touch. |
| `button.opacity.disabled` | `--button-opacity-disabled` | `0.38` | = | Opacité du bouton désactivé (couleur conservée, estompée) |

### calendar

Grille de dates, de semaines, de mois, d’années ou de créneaux horaires, seule ou dans le calque d’un sélecteur comme DatePicker.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `calendar.cell.color.background.hovered` | `--calendar-cell-color-background-hovered` | `#d8dedf` | `#49585b` | Fond d’une cellule ou d’une ligne de semaine survolée, non sélectionnée. |
| `calendar.cell.color.background.pressed` | `--calendar-cell-color-background-pressed` | `#b5c1c4` | `#596b70` | Fond d’une cellule ou d’une ligne de semaine pendant le clic. |
| `calendar.cell.color.background.range-edge` | `--calendar-cell-color-background-range-edge` | `#2354aa` | `#c1e3fc` | Fond plein du début et de la fin d’une plage sélectionnée, qui marque ses bornes. À combiner avec calendar.cell.color.text.range-edge. |
| `calendar.cell.color.background.range-middle` | `--calendar-cell-color-background-range-middle` | `#dceefd` | `#1e3661` | Fond des cellules comprises entre le début et la fin d’une plage, en bande continue. |
| `calendar.cell.color.background.selected` | `--calendar-cell-color-background-selected` | `#2354aa` | `#c1e3fc` | Fond plein de la date, du mois, de l’année ou de la semaine choisie, hors plage. À combiner avec calendar.cell.color.text.selected. |
| `calendar.cell.color.text.default` | `--calendar-cell-color-text-default` | `#252a2c` | `#f7f8f8` | Numéro d’une date du mois affiché, nom d’un mois ou année, au repos. Contraste net avec calendar.cell.color.text.muted. |
| `calendar.cell.color.text.muted` | `--calendar-cell-color-text-muted` | `#596b70` | `#8d9fa3` | Date hors du mois affiché ou indisponible, lisible mais en retrait. Une date indisponible est aussi barrée. |
| `calendar.cell.color.text.range-edge` | `--calendar-cell-color-text-range-edge` | `#ffffff` | `#252a2c` | Texte du début et de la fin d’une plage, posé sur calendar.cell.color.background.range-edge. |
| `calendar.cell.color.text.range-middle` | `--calendar-cell-color-text-range-middle` | `#252a2c` | `#f7f8f8` | Texte des cellules comprises dans une plage, posé sur calendar.cell.color.background.range-middle. |
| `calendar.cell.color.text.selected` | `--calendar-cell-color-text-selected` | `#ffffff` | `#252a2c` | Texte de la cellule choisie, hors plage, posé sur calendar.cell.color.background.selected. |
| `calendar.cell.radius` | `--calendar-cell-radius` | `3px` | = | Coins d’une cellule de date, de mois ou d’année, et des extrémités d’une plage sélectionnée. |
| `calendar.cell.size.default` | `--calendar-cell-size-default` | `32px` | = | Hauteur d’une cellule de date et d’une ligne de semaine. |
| `calendar.cell.size.large` | `--calendar-cell-size-large` | `48px` | = | Hauteur d’une cellule de mois ou d’année, plus haute que celle d’une date car la grille a moins de lignes. |
| `calendar.cell.size.touch` | `--calendar-cell-size-touch` | `48px` | = | Hauteur d’une cellule de date et d’une ligne de semaine en densité touch, pour une cible tactile confortable sur mobile et tablette. |
| `calendar.dual.spacing.gap` | `--calendar-dual-spacing-gap` | `16px` | = | Écart entre deux calendriers côte à côte. Exemples : plage de dates sur deux mois, plage de mois sur deux années. |
| `calendar.heading.color.text` | `--calendar-heading-color-text` | `#252a2c` | `#f7f8f8` | Titre de l’en-tête du calendrier, qui nomme la période affichée. Exemples : mois et année, plage d’années. |
| `calendar.size.min-height` | `--calendar-size-min-height` | `256px` | = | Hauteur minimale d’un calendrier, pour qu’il ne saute pas en passant d’un mois de quatre semaines à un mois de six. |
| `calendar.size.min-width` | `--calendar-size-min-width` | `280px` | = | Largeur minimale d’un calendrier, pour que la grille des jours garde des cellules confortables quel que soit le mois affiché. |
| `calendar.spacing.gap` | `--calendar-spacing-gap` | `4px` | = | Écart entre l’en-tête de navigation et la grille du calendrier. |
| `calendar.spacing.padding` | `--calendar-spacing-padding` | `8px` | = | Marge intérieure du calendrier, autour de l’en-tête et de la grille. |
| `calendar.time.size.max-height` | `--calendar-time-size-max-height` | `240px` | = | Hauteur visible de la liste des créneaux horaires, au-delà de laquelle elle défile. Exemple : TimeList posée à côté d’un Calendar. |
| `calendar.time.spacing.padding-x` | `--calendar-time-spacing-padding-x` | `12px` | = | Marge horizontale autour des créneaux de la liste horaire, entre le bord de la zone défilante et les lignes. |
| `calendar.time.spacing.padding-y` | `--calendar-time-spacing-padding-y` | `6px` | = | Marge verticale autour des créneaux de la liste horaire, pour que le premier et le dernier ne collent pas au bord en défilant. |
| `calendar.today.color.indicator` | `--calendar-today-color-indicator` | `#eaedee` | `#3f4a4d` | Pastille ronde derrière le numéro du jour courant et le numéro de la semaine en cours, au repos ou au survol. Neutre pour ne pas se confondre avec la sélection, qui remplit la cellule. |
| `calendar.today.color.text` | `--calendar-today-color-text` | `#252a2c` | `#f7f8f8` | Numéro du jour courant et de la semaine en cours, en graisse normale. La pastille calendar.today.color.indicator les distingue, pas la couleur, pour ne pas les confondre avec la sélection. |
| `calendar.today.color.indicator-selected` | `--calendar-today-color-indicator-selected` | `#2467d1` | = | Pastille du jour courant quand il est choisi ou borne d’une plage, posée sur calendar.cell.color.background.selected. Exemples : date du jour choisie, semaine en cours choisie. |
| `calendar.today.color.indicator-range` | `--calendar-today-color-indicator-range` | `#b4e3ff` | `#005391` | Pastille du jour courant compris dans une plage, posée sur calendar.cell.color.background.range-middle. |
| `calendar.today.color.text-selected` | `--calendar-today-color-text-selected` | `#ffffff` | = | Numéro du jour courant choisi ou borne d’une plage, posé sur calendar.today.color.indicator-selected. Reste clair dans les deux thèmes, comme la pastille qu’il recouvre. |
| `calendar.week.color.divider` | `--calendar-week-color-divider` | `#d8dedf` | `#49585b` | Trait qui sépare le numéro de semaine des jours, dans le sélecteur de semaine. |
| `calendar.weekday.color.text` | `--calendar-weekday-color-text` | `#596b70` | `#8d9fa3` | Noms abrégés des jours et numéro de semaine en tête de colonne, plus discrets que les dates. |

### card

Tokens de la Card : variantes outlined, raised, subtle et bold, états, sélection, déplacement.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `card.border-width.default` | `--card-border-width-default` | `1px` | = | Épaisseur de la bordure de la carte outlined. |
| `card.border-width.selected` | `--card-border-width-selected` | `2px` | = | Épaisseur de la bordure d’une carte sélectionnée. À combiner avec card.color.border.selected. |
| `card.color.bold.neutral.background.default` | `--card-color-bold-neutral-background-default` | `#49585b` | `#596b70` | Fond de la carte bold neutral au repos. Texte en card.color.bold.neutral.text. |
| `card.color.bold.neutral.background.hovered` | `--card-color-bold-neutral-background-hovered` | `#3f4a4d` | = | État survolé de card.color.bold.neutral.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.neutral.background.pressed` | `--card-color-bold-neutral-background-pressed` | `#374043` | = | État pressé de card.color.bold.neutral.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.neutral.icon` | `--card-color-bold-neutral-icon` | `#ffffff` | = | Icônes posées sur la carte bold neutral, dans les deux thèmes. |
| `card.color.bold.neutral.text` | `--card-color-bold-neutral-text` | `#ffffff` | = | Texte posé sur la carte bold neutral, dans les deux thèmes. |
| `card.color.bold.comete.background.default` | `--card-color-bold-comete-background-default` | `#2467d1` | = | Fond de la carte bold comete au repos. Texte en card.color.bold.comete.text. |
| `card.color.bold.comete.background.hovered` | `--card-color-bold-comete-background-hovered` | `#2354aa` | = | État survolé de card.color.bold.comete.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.comete.background.pressed` | `--card-color-bold-comete-background-pressed` | `#224986` | = | État pressé de card.color.bold.comete.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.comete.icon` | `--card-color-bold-comete-icon` | `#ffffff` | = | Icônes posées sur la carte bold comete, dans les deux thèmes. |
| `card.color.bold.comete.text` | `--card-color-bold-comete-text` | `#ffffff` | = | Texte posé sur la carte bold comete, dans les deux thèmes. |
| `card.color.bold.brand.background.default` | `--card-color-bold-brand-background-default` | `#2467d1` | = | Fond de la carte bold brand au repos. Texte en card.color.bold.brand.text. |
| `card.color.bold.brand.background.hovered` | `--card-color-bold-brand-background-hovered` | `#2354aa` | `#2c7ee4` | État survolé de card.color.bold.brand.background.default. |
| `card.color.bold.brand.background.pressed` | `--card-color-bold-brand-background-pressed` | `#224986` | `#429aef` | État pressé de card.color.bold.brand.background.default. |
| `card.color.bold.brand.icon` | `--card-color-bold-brand-icon` | `#ffffff` | = | Icônes posées sur la carte bold brand, dans les deux thèmes. |
| `card.color.bold.brand.text` | `--card-color-bold-brand-text` | `#ffffff` | = | Texte posé sur la carte bold brand, dans les deux thèmes. |
| `card.color.bold.success.background.default` | `--card-color-bold-success-background-default` | `#00784d` | = | Fond de la carte bold success au repos. Texte en card.color.bold.success.text. |
| `card.color.bold.success.background.hovered` | `--card-color-bold-success-background-hovered` | `#036240` | = | État survolé de card.color.bold.success.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.success.background.pressed` | `--card-color-bold-success-background-pressed` | `#245041` | = | État pressé de card.color.bold.success.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.success.icon` | `--card-color-bold-success-icon` | `#ffffff` | = | Icônes posées sur la carte bold success, dans les deux thèmes. |
| `card.color.bold.success.text` | `--card-color-bold-success-text` | `#ffffff` | = | Texte posé sur la carte bold success, dans les deux thèmes. |
| `card.color.bold.warning.background.default` | `--card-color-bold-warning-background-default` | `#feb939` | = | Fond de la carte bold warning au repos. Texte en card.color.bold.warning.text. |
| `card.color.bold.warning.background.hovered` | `--card-color-bold-warning-background-hovered` | `#fca013` | `#ffd672` | État survolé de card.color.bold.warning.background.default. |
| `card.color.bold.warning.background.pressed` | `--card-color-bold-warning-background-pressed` | `#f68909` | `#ffe8a9` | État pressé de card.color.bold.warning.background.default. |
| `card.color.bold.warning.icon` | `--card-color-bold-warning-icon` | `#252a2c` | = | Icônes posées sur la carte bold warning, dans les deux thèmes. |
| `card.color.bold.warning.text` | `--card-color-bold-warning-text` | `#252a2c` | = | Texte posé sur la carte bold warning, dans les deux thèmes. |
| `card.color.bold.critical.background.default` | `--card-color-bold-critical-background-default` | `#e12121` | = | Fond de la carte bold critical au repos. Texte en card.color.bold.critical.text. |
| `card.color.bold.critical.background.hovered` | `--card-color-bold-critical-background-hovered` | `#be1717` | = | État survolé de card.color.bold.critical.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.critical.background.pressed` | `--card-color-bold-critical-background-pressed` | `#9d1717` | = | État pressé de card.color.bold.critical.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.critical.icon` | `--card-color-bold-critical-icon` | `#ffffff` | = | Icônes posées sur la carte bold critical, dans les deux thèmes. |
| `card.color.bold.critical.text` | `--card-color-bold-critical-text` | `#ffffff` | = | Texte posé sur la carte bold critical, dans les deux thèmes. |
| `card.color.bold.information.background.default` | `--card-color-bold-information-background-default` | `#0076d8` | = | Fond de la carte bold information au repos. Texte en card.color.bold.information.text. |
| `card.color.bold.information.background.hovered` | `--card-color-bold-information-background-hovered` | `#0060b0` | = | État survolé de card.color.bold.information.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.information.background.pressed` | `--card-color-bold-information-background-pressed` | `#005391` | = | État pressé de card.color.bold.information.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.information.icon` | `--card-color-bold-information-icon` | `#ffffff` | = | Icônes posées sur la carte bold information, dans les deux thèmes. |
| `card.color.bold.information.text` | `--card-color-bold-information-text` | `#ffffff` | = | Texte posé sur la carte bold information, dans les deux thèmes. |
| `card.color.bold.accent.purple.background.default` | `--card-color-bold-accent-purple-background-default` | `#6e5dc6` | = | Fond de la carte bold accent purple au repos. Texte en card.color.bold.accent.purple.text. |
| `card.color.bold.accent.purple.background.hovered` | `--card-color-bold-accent-purple-background-hovered` | `#5e4db2` | = | État survolé de card.color.bold.accent.purple.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.accent.purple.background.pressed` | `--card-color-bold-accent-purple-background-pressed` | `#453d72` | = | État pressé de card.color.bold.accent.purple.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.accent.purple.icon` | `--card-color-bold-accent-purple-icon` | `#ffffff` | = | Icônes posées sur la carte bold accent purple, dans les deux thèmes. |
| `card.color.bold.accent.purple.text` | `--card-color-bold-accent-purple-text` | `#ffffff` | = | Texte posé sur la carte bold accent purple, dans les deux thèmes. |
| `card.color.bold.accent.teal.background.default` | `--card-color-bold-accent-teal-background-default` | `#1c759e` | = | Fond de la carte bold accent teal au repos. Texte en card.color.bold.accent.teal.text. |
| `card.color.bold.accent.teal.background.hovered` | `--card-color-bold-accent-teal-background-hovered` | `#1e6080` | = | État survolé de card.color.bold.accent.teal.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.accent.teal.background.pressed` | `--card-color-bold-accent-teal-background-pressed` | `#215069` | = | État pressé de card.color.bold.accent.teal.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.accent.teal.icon` | `--card-color-bold-accent-teal-icon` | `#ffffff` | = | Icônes posées sur la carte bold accent teal, dans les deux thèmes. |
| `card.color.bold.accent.teal.text` | `--card-color-bold-accent-teal-text` | `#ffffff` | = | Texte posé sur la carte bold accent teal, dans les deux thèmes. |
| `card.color.bold.accent.turquoise.background.default` | `--card-color-bold-accent-turquoise-background-default` | `#00b7b1` | = | Fond de la carte bold accent turquoise au repos. Texte en card.color.bold.accent.turquoise.text. |
| `card.color.bold.accent.turquoise.background.hovered` | `--card-color-bold-accent-turquoise-background-hovered` | `#00e2d5` | = | État survolé de card.color.bold.accent.turquoise.background.default. |
| `card.color.bold.accent.turquoise.background.pressed` | `--card-color-bold-accent-turquoise-background-pressed` | `#00ffef` | = | État pressé de card.color.bold.accent.turquoise.background.default. |
| `card.color.bold.accent.turquoise.icon` | `--card-color-bold-accent-turquoise-icon` | `#252a2c` | = | Icônes posées sur la carte bold accent turquoise, dans les deux thèmes. |
| `card.color.bold.accent.turquoise.text` | `--card-color-bold-accent-turquoise-text` | `#252a2c` | = | Texte posé sur la carte bold accent turquoise, dans les deux thèmes. |
| `card.color.bold.accent.magenta.background.default` | `--card-color-bold-accent-magenta-background-default` | `#c63c8a` | = | Fond de la carte bold accent magenta au repos. Texte en card.color.bold.accent.magenta.text. |
| `card.color.bold.accent.magenta.background.hovered` | `--card-color-bold-accent-magenta-background-hovered` | `#aa2c6f` | = | État survolé de card.color.bold.accent.magenta.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.accent.magenta.background.pressed` | `--card-color-bold-accent-magenta-background-pressed` | `#8d275d` | = | État pressé de card.color.bold.accent.magenta.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.accent.magenta.icon` | `--card-color-bold-accent-magenta-icon` | `#ffffff` | = | Icônes posées sur la carte bold accent magenta, dans les deux thèmes. |
| `card.color.bold.accent.magenta.text` | `--card-color-bold-accent-magenta-text` | `#ffffff` | = | Texte posé sur la carte bold accent magenta, dans les deux thèmes. |
| `card.color.bold.accent.blue-grey.background.default` | `--card-color-bold-accent-blue-grey-background-default` | `#455d84` | = | Fond de la carte bold accent blue-grey au repos. Texte en card.color.bold.accent.blue-grey.text. |
| `card.color.bold.accent.blue-grey.background.hovered` | `--card-color-bold-accent-blue-grey-background-hovered` | `#384b6c` | = | État survolé de card.color.bold.accent.blue-grey.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.accent.blue-grey.background.pressed` | `--card-color-bold-accent-blue-grey-background-pressed` | `#32415a` | = | État pressé de card.color.bold.accent.blue-grey.background.default. Fonce dans les deux thèmes, pour garder lisible le texte posé dessus. |
| `card.color.bold.accent.blue-grey.icon` | `--card-color-bold-accent-blue-grey-icon` | `#ffffff` | = | Icônes posées sur la carte bold accent blue-grey, dans les deux thèmes. |
| `card.color.bold.accent.blue-grey.text` | `--card-color-bold-accent-blue-grey-text` | `#ffffff` | = | Texte posé sur la carte bold accent blue-grey, dans les deux thèmes. |
| `card.color.border.selected` | `--card-color-border-selected` | `#2467d1` | `#dceefd` | Contour de la carte sélectionnée dans un CardGroup, par-dessus son contour de repos. À combiner avec card.border-width.selected. Pas pour l’anneau de focus (utiliser border.focused.default). |
| `card.color.outlined.accent.purple.border` | `--card-color-outlined-accent-purple-border` | `#8270db` | = | Bordure de la carte outlined accent purple. |
| `card.color.outlined.accent.teal.border` | `--card-color-outlined-accent-teal-border` | `#1f92bb` | = | Bordure de la carte outlined accent teal. |
| `card.color.outlined.accent.turquoise.border` | `--card-color-outlined-accent-turquoise-border` | `#00918d` | = | Contour de la carte outlined de l’accent turquoise, lisible sur la surface de la carte dans les deux thèmes. |
| `card.color.outlined.accent.magenta.border` | `--card-color-outlined-accent-magenta-border` | `#da62ac` | = | Bordure de la carte outlined accent magenta. |
| `card.color.outlined.accent.blue-grey.border` | `--card-color-outlined-accent-blue-grey-border` | `#58759f` | = | Bordure de la carte outlined accent blue-grey. |
| `card.color.outlined.brand.border` | `--card-color-outlined-brand-border` | `#2467d1` | `#dceefd` | Bordure de la carte outlined brand. |
| `card.color.outlined.comete.border` | `--card-color-outlined-comete-border` | `#2467d1` | `#dceefd` | Bordure de la carte outlined comete. |
| `card.color.outlined.critical.border` | `--card-color-outlined-critical-border` | `#e12121` | `#f44040` | Bordure de la carte outlined critical. |
| `card.color.outlined.information.border` | `--card-color-outlined-information-border` | `#0076d8` | `#009bfe` | Bordure de la carte outlined information. |
| `card.color.outlined.neutral.border` | `--card-color-outlined-neutral-border` | `#d8dedf` | `#49585b` | Bordure de la carte outlined neutral. |
| `card.color.outlined.success.border` | `--card-color-outlined-success-border` | `#009b60` | `#0abf76` | Bordure de la carte outlined success. |
| `card.color.outlined.surface.default` | `--card-color-outlined-surface-default` | `#ffffff` | `#1d1d1f` | Surface de la carte outlined au repos, opaque sous son contour. Exemples : carte de profil, carte de document. |
| `card.color.outlined.surface.hovered` | `--card-color-outlined-surface-hovered` | `#f8f8f8` | `#303134` | État survolé de card.color.outlined.surface.default. |
| `card.color.outlined.surface.pressed` | `--card-color-outlined-surface-pressed` | `#f4f4f4` | `#3d3f43` | État pressé de card.color.outlined.surface.default. |
| `card.color.outlined.warning.border` | `--card-color-outlined-warning-border` | `#c56509` | = | Contour de la carte outlined warning, lisible sur la surface de la carte dans les deux thèmes. |
| `card.color.raised.border` | `--card-color-raised-border` | `#eaedee` | `#3f4a4d` | Contour de la carte raised, qui la détache de la page quand l’ombre ne suffit pas. |
| `card.color.raised.surface.default` | `--card-color-raised-surface-default` | `#ffffff` | `#26272a` | Surface de la carte raised au repos. Exemples : tuile, carte cliquable neutre. |
| `card.color.raised.surface.hovered` | `--card-color-raised-surface-hovered` | `#f8f8f8` | `#303134` | État survolé de card.color.raised.surface.default. |
| `card.color.raised.surface.pressed` | `--card-color-raised-surface-pressed` | `#f4f4f4` | `#3d3f43` | État pressé de card.color.raised.surface.default. |
| `card.color.subtle.neutral.background.default` | `--card-color-subtle-neutral-background-default` | `#f7f8f8` | `#374043` | Fond de la carte subtle neutral au repos. |
| `card.color.subtle.neutral.background.hovered` | `--card-color-subtle-neutral-background-hovered` | `#eaedee` | `#3f4a4d` | État survolé de card.color.subtle.neutral.background.default. |
| `card.color.subtle.neutral.background.pressed` | `--card-color-subtle-neutral-background-pressed` | `#d8dedf` | `#49585b` | État pressé de card.color.subtle.neutral.background.default. |
| `card.color.subtle.neutral.border` | `--card-color-subtle-neutral-border` | `#d8dedf` | `#49585b` | Contour discret de la carte subtle neutral, qui détache son fond teinté de la page. |
| `card.color.subtle.comete.background.default` | `--card-color-subtle-comete-background-default` | `#dceefd` | `#224986` | Fond de la carte subtle comete au repos. |
| `card.color.subtle.comete.background.hovered` | `--card-color-subtle-comete-background-hovered` | `#c1e3fc` | `#2354aa` | État survolé de card.color.subtle.comete.background.default. |
| `card.color.subtle.comete.background.pressed` | `--card-color-subtle-comete-background-pressed` | `#97d2f9` | `#2467d1` | État pressé de card.color.subtle.comete.background.default. |
| `card.color.subtle.comete.border` | `--card-color-subtle-comete-border` | `#c1e3fc` | `#2354aa` | Contour discret de la carte subtle comete, qui détache son fond teinté de la page. |
| `card.color.subtle.brand.background.default` | `--card-color-subtle-brand-background-default` | `#dceefd` | `#224986` | Fond de la carte subtle brand au repos. |
| `card.color.subtle.brand.background.hovered` | `--card-color-subtle-brand-background-hovered` | `#c1e3fc` | `#2354aa` | État survolé de card.color.subtle.brand.background.default. |
| `card.color.subtle.brand.background.pressed` | `--card-color-subtle-brand-background-pressed` | `#97d2f9` | `#2467d1` | État pressé de card.color.subtle.brand.background.default. |
| `card.color.subtle.brand.border` | `--card-color-subtle-brand-border` | `#c1e3fc` | `#2354aa` | Contour discret de la carte subtle brand, qui détache son fond teinté de la page. |
| `card.color.subtle.success.background.default` | `--card-color-subtle-success-background-default` | `#d0fbe2` | `#0e2d24` | Fond de la carte subtle success au repos. |
| `card.color.subtle.success.background.hovered` | `--card-color-subtle-success-background-hovered` | `#a4f6ca` | `#245041` | État survolé de card.color.subtle.success.background.default. |
| `card.color.subtle.success.background.pressed` | `--card-color-subtle-success-background-pressed` | `#6aebae` | `#036240` | État pressé de card.color.subtle.success.background.default. |
| `card.color.subtle.success.border` | `--card-color-subtle-success-border` | `#a4f6ca` | `#036240` | Contour discret de la carte subtle success, qui détache son fond teinté de la page. |
| `card.color.subtle.warning.background.default` | `--card-color-subtle-warning-background-default` | `#fff6d4` | `#441f06` | Fond de la carte subtle warning au repos. |
| `card.color.subtle.warning.background.hovered` | `--card-color-subtle-warning-background-hovered` | `#ffe8a9` | `#7e4210` | État survolé de card.color.subtle.warning.background.default. |
| `card.color.subtle.warning.background.pressed` | `--card-color-subtle-warning-background-pressed` | `#ffd672` | `#9c4f10` | État pressé de card.color.subtle.warning.background.default. |
| `card.color.subtle.warning.border` | `--card-color-subtle-warning-border` | `#ffe8a9` | `#9c4f10` | Contour discret de la carte subtle warning, qui détache son fond teinté de la page. |
| `card.color.subtle.critical.background.default` | `--card-color-subtle-critical-background-default` | `#ffe1e1` | `#2e1717` | Fond de la carte subtle critical au repos. |
| `card.color.subtle.critical.background.hovered` | `--card-color-subtle-critical-background-hovered` | `#ffc8c8` | `#821a1a` | État survolé de card.color.subtle.critical.background.default. |
| `card.color.subtle.critical.background.pressed` | `--card-color-subtle-critical-background-pressed` | `#ffa2a2` | `#9d1717` | État pressé de card.color.subtle.critical.background.default. |
| `card.color.subtle.critical.border` | `--card-color-subtle-critical-border` | `#ffc8c8` | `#9d1717` | Contour discret de la carte subtle critical, qui détache son fond teinté de la page. |
| `card.color.subtle.information.background.default` | `--card-color-subtle-information-background-default` | `#ddf1ff` | `#023059` | Fond de la carte subtle information au repos. |
| `card.color.subtle.information.background.hovered` | `--card-color-subtle-information-background-hovered` | `#b4e3ff` | `#034477` | État survolé de card.color.subtle.information.background.default. |
| `card.color.subtle.information.background.pressed` | `--card-color-subtle-information-background-pressed` | `#71cdff` | `#005391` | État pressé de card.color.subtle.information.background.default. |
| `card.color.subtle.information.border` | `--card-color-subtle-information-border` | `#b4e3ff` | `#005391` | Contour discret de la carte subtle information, qui détache son fond teinté de la page. |
| `card.color.subtle.accent.purple.background.default` | `--card-color-subtle-accent-purple-background-default` | `#e6e8f9` | `#292442` | Fond de la carte subtle accent purple au repos. |
| `card.color.subtle.accent.purple.background.hovered` | `--card-color-subtle-accent-purple-background-hovered` | `#d1d4f4` | `#453d72` | État survolé de card.color.subtle.accent.purple.background.default. |
| `card.color.subtle.accent.purple.background.pressed` | `--card-color-subtle-accent-purple-background-pressed` | `#b5b8ec` | `#51458e` | État pressé de card.color.subtle.accent.purple.background.default. |
| `card.color.subtle.accent.purple.border` | `--card-color-subtle-accent-purple-border` | `#d1d4f4` | `#51458e` | Contour discret de la carte subtle de l’accent purple, qui détache son fond teinté de la page. |
| `card.color.subtle.accent.teal.background.default` | `--card-color-subtle-accent-teal-background-default` | `#d5f1f8` | `#0f2b3d` | Fond de la carte subtle accent teal au repos. |
| `card.color.subtle.accent.teal.background.hovered` | `--card-color-subtle-accent-teal-background-hovered` | `#afe3f2` | `#1f435a` | État survolé de card.color.subtle.accent.teal.background.default. |
| `card.color.subtle.accent.teal.background.pressed` | `--card-color-subtle-accent-teal-background-pressed` | `#79cee7` | `#215069` | État pressé de card.color.subtle.accent.teal.background.default. |
| `card.color.subtle.accent.teal.border` | `--card-color-subtle-accent-teal-border` | `#afe3f2` | `#215069` | Contour discret de la carte subtle de l’accent teal, qui détache son fond teinté de la page. |
| `card.color.subtle.accent.turquoise.background.default` | `--card-color-subtle-accent-turquoise-background-default` | `#c0fffc` | `#00373a` | Fond de la carte subtle accent turquoise au repos. |
| `card.color.subtle.accent.turquoise.background.hovered` | `--card-color-subtle-accent-turquoise-background-hovered` | `#81fffb` | `#045d5d` | État survolé de card.color.subtle.accent.turquoise.background.default. |
| `card.color.subtle.accent.turquoise.background.pressed` | `--card-color-subtle-accent-turquoise-background-pressed` | `#3afff9` | `#007271` | État pressé de card.color.subtle.accent.turquoise.background.default. |
| `card.color.subtle.accent.turquoise.border` | `--card-color-subtle-accent-turquoise-border` | `#81fffb` | `#007271` | Contour discret de la carte subtle de l’accent turquoise, qui détache son fond teinté de la page. |
| `card.color.subtle.accent.magenta.background.default` | `--card-color-subtle-accent-magenta-background-default` | `#f9eaf5` | `#47102d` | Fond de la carte subtle accent magenta au repos. |
| `card.color.subtle.accent.magenta.background.hovered` | `--card-color-subtle-accent-magenta-background-hovered` | `#f6d4eb` | `#762550` | État survolé de card.color.subtle.accent.magenta.background.default. |
| `card.color.subtle.accent.magenta.background.pressed` | `--card-color-subtle-accent-magenta-background-pressed` | `#efb2da` | `#8d275d` | État pressé de card.color.subtle.accent.magenta.background.default. |
| `card.color.subtle.accent.magenta.border` | `--card-color-subtle-accent-magenta-border` | `#f6d4eb` | `#8d275d` | Contour discret de la carte subtle de l’accent magenta, qui détache son fond teinté de la page. |
| `card.color.subtle.accent.blue-grey.background.default` | `--card-color-subtle-accent-blue-grey-background-default` | `#eaedf4` | `#1e2533` | Fond de la carte subtle accent blue-grey au repos. |
| `card.color.subtle.accent.blue-grey.background.hovered` | `--card-color-subtle-accent-blue-grey-background-hovered` | `#d1d9e6` | `#2c374b` | État survolé de card.color.subtle.accent.blue-grey.background.default. |
| `card.color.subtle.accent.blue-grey.background.pressed` | `--card-color-subtle-accent-blue-grey-background-pressed` | `#a8b9d1` | `#32415a` | État pressé de card.color.subtle.accent.blue-grey.background.default. |
| `card.color.subtle.accent.blue-grey.border` | `--card-color-subtle-accent-blue-grey-border` | `#d1d9e6` | `#32415a` | Contour discret de la carte subtle de l’accent blue-grey, qui détache son fond teinté de la page. |
| `card.drag-handle.color.icon` | `--card-drag-handle-color-icon` | `#6f8488` | = | Icône de la poignée de glissement d’une carte. |
| `card.drag-handle.size.icon` | `--card-drag-handle-size-icon` | `16px` | = | Taille de l’icône de la poignée de glissement d’une carte. |
| `card.drag-handle.size.target` | `--card-drag-handle-size-target` | `24px` | = | Côté minimal de la zone cliquable de la poignée de déplacement, autour de son icône. |
| `card.duration.transition` | `--card-duration-transition` | `100ms` | = | Durée des transitions de couleur et d’ombre d’une carte actionnable. |
| `card.easing.transition` | `--card-easing-transition` | `cubic-bezier(0.2, 0, 0.38, 0.9)` | = | Courbe des transitions de couleur et d’ombre d’une carte actionnable. |
| `card.elevation.bold` | `--card-elevation-bold` | `0px 1px 2px 0px #1e36610d, 0px 1px 3px 0px #1e36610d` | = | Ombre de la carte bold, constante dans tous ses états. |
| `card.elevation.dragged` | `--card-elevation-dragged` | `0px 2px 3px 0px #1e36611f, 0px 6px 10px 4px #1e36611f` | = | Ombre d’une carte en cours de glissement, toutes apparences. |
| `card.elevation.raised` | `--card-elevation-raised` | `0px 1px 2px 0px #1e36610d, 0px 1px 3px 0px #1e36610d` | = | Ombre de la carte raised, constante dans tous ses états. |
| `card.opacity.disabled` | `--card-opacity-disabled` | `0.38` | = | Opacité d’une carte désactivée, posée sur la carte entière. |
| `card.radius` | `--card-radius` | `8px` | = | Coins de la carte, toutes apparences. Exemples : Card, aperçu de glissement. |
| `card.selection-indicator.spacing.offset` | `--card-selection-indicator-spacing-offset` | `12px` | = | Écart entre le coin de la carte sélectionnable et sa case ou son bouton radio. |
| `card.skeleton.spacing.gap` | `--card-skeleton-spacing-gap` | `8px` | = | Écart entre les squelettes d’une carte en chargement. |
| `card.skeleton.spacing.padding` | `--card-skeleton-spacing-padding` | `16px` | = | Marge intérieure d’une carte en chargement. |

### checkbox

Case à cocher et son groupe : case, coche, halo de survol, zone cliquable par densité. Exemples : Checkbox, CheckboxGroup, sélection du Table, option multiple du Menu.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `checkbox.box.border-width` | `--checkbox-box-border-width` | `2px` | = | Épaisseur du contour de la case non cochée. |
| `checkbox.box.color.background.invalid.default` | `--checkbox-box-color-background-invalid-default` | `#e12121` | = | Fond de la case cochée ou en partie cochée d’un champ en erreur. Coche ou tiret en checkbox.mark.color.invalid. |
| `checkbox.box.color.background.invalid.hovered` | `--checkbox-box-color-background-invalid-hovered` | `#be1717` | `#f44040` | État survolé de checkbox.box.color.background.invalid.default. |
| `checkbox.box.color.background.invalid.pressed` | `--checkbox-box-color-background-invalid-pressed` | `#9d1717` | `#fc6d6d` | État pressé de checkbox.box.color.background.invalid.default. |
| `checkbox.box.color.background.readonly` | `--checkbox-box-color-background-readonly` | `#596b70` | `#8d9fa3` | Fond de la case cochée en lecture seule : la valeur se lit mais ne se change pas. Coche ou tiret en checkbox.mark.color.default. |
| `checkbox.box.color.background.selected.default` | `--checkbox-box-color-background-selected-default` | `#2354aa` | `#c1e3fc` | Fond de la case cochée ou en partie cochée. Coche ou tiret en checkbox.mark.color.default. |
| `checkbox.box.color.background.selected.hovered` | `--checkbox-box-color-background-selected-hovered` | `#224986` | `#dceefd` | État survolé de checkbox.box.color.background.selected.default. |
| `checkbox.box.color.background.selected.pressed` | `--checkbox-box-color-background-selected-pressed` | `#1e3661` | `#f0f8fe` | État pressé de checkbox.box.color.background.selected.default. |
| `checkbox.box.color.border.default` | `--checkbox-box-color-border-default` | `#596b70` | `#8d9fa3` | Contour de la case non cochée, au repos. Exemples : Checkbox, case de sélection du Table, option multiple du Menu. |
| `checkbox.box.color.border.hovered` | `--checkbox-box-color-border-hovered` | `#49585b` | `#eaedee` | État survolé de checkbox.box.color.border.default. |
| `checkbox.box.color.border.invalid` | `--checkbox-box-color-border-invalid` | `#e12121` | `#f44040` | Contour de la case non cochée d’un champ en erreur, dans tous les états. À accompagner d’un message d’erreur. |
| `checkbox.box.color.border.pressed` | `--checkbox-box-color-border-pressed` | `#252a2c` | `#f7f8f8` | État pressé de checkbox.box.color.border.default. |
| `checkbox.box.radius` | `--checkbox-box-radius` | `2px` | = | Arrondi des angles de la case. |
| `checkbox.box.size.compact` | `--checkbox-box-size-compact` | `16px` | = | Côté de la case en densité compact, dans un tableau dense par exemple. |
| `checkbox.box.size.default` | `--checkbox-box-size-default` | `16px` | = | Côté de la case en densité default. |
| `checkbox.box.size.touch` | `--checkbox-box-size-touch` | `20px` | = | Côté de la case en densité touch, pour un écran tactile. |
| `checkbox.group.spacing.column-gap` | `--checkbox-group-spacing-column-gap` | `24px` | = | Espace horizontal entre deux cases d’un CheckboxGroup en ligne. |
| `checkbox.group.spacing.row-gap` | `--checkbox-group-spacing-row-gap` | `8px` | = | Espace vertical entre deux cases d’un CheckboxGroup, en colonne ou quand la ligne passe à la ligne. |
| `checkbox.halo.color.hovered` | `--checkbox-halo-color-hovered` | `#d8dedf` | `#49585b` | Halo rond derrière la case non cochée survolée. Signale la zone cliquable. |
| `checkbox.halo.color.invalid-hovered` | `--checkbox-halo-color-invalid-hovered` | `#ffc8c8` | `#821a1a` | Halo rond derrière la case en erreur survolée. |
| `checkbox.halo.color.invalid-pressed` | `--checkbox-halo-color-invalid-pressed` | `#ffa2a2` | `#9d1717` | Halo rond derrière la case en erreur pendant le clic. |
| `checkbox.halo.color.pressed` | `--checkbox-halo-color-pressed` | `#b5c1c4` | `#596b70` | Halo rond derrière la case non cochée pendant le clic. |
| `checkbox.halo.color.selected-hovered` | `--checkbox-halo-color-selected-hovered` | `#c1e3fc` | `#224986` | Halo rond derrière la case cochée survolée. |
| `checkbox.halo.color.selected-pressed` | `--checkbox-halo-color-selected-pressed` | `#97d2f9` | `#2354aa` | Halo rond derrière la case cochée pendant le clic. |
| `checkbox.halo.size.compact` | `--checkbox-halo-size-compact` | `24px` | = | Diamètre du halo de survol en densité compact. |
| `checkbox.halo.size.default` | `--checkbox-halo-size-default` | `32px` | = | Diamètre du halo de survol en densité default. |
| `checkbox.halo.size.touch` | `--checkbox-halo-size-touch` | `40px` | = | Diamètre du halo de survol en densité touch. |
| `checkbox.mark.color.default` | `--checkbox-mark-color-default` | `#f7f8f8` | `#374043` | Coche et tiret dessinés sur le fond plein de la case cochée ou en lecture seule. |
| `checkbox.mark.color.invalid` | `--checkbox-mark-color-invalid` | `#ffffff` | = | Coche et tiret dessinés sur le fond plein de la case cochée d’un champ en erreur. |
| `checkbox.mark.size.compact` | `--checkbox-mark-size-compact` | `12px` | = | Taille de la coche et du tiret en densité compact. |
| `checkbox.mark.size.default` | `--checkbox-mark-size-default` | `12px` | = | Taille de la coche et du tiret en densité default. |
| `checkbox.mark.size.touch` | `--checkbox-mark-size-touch` | `16px` | = | Taille de la coche et du tiret en densité touch. |
| `checkbox.spacing.gap` | `--checkbox-spacing-gap` | `4px` | = | Espace entre l’indicateur et le libellé. |
| `checkbox.target.size.compact` | `--checkbox-target-size-compact` | `20px` | = | Zone de l’indicateur en densité compact. Le libellé élargit la zone cliquable. |
| `checkbox.target.size.default` | `--checkbox-target-size-default` | `24px` | = | Zone de l’indicateur en densité default. Le libellé élargit la zone cliquable. |
| `checkbox.target.size.touch` | `--checkbox-target-size-touch` | `48px` | = | Zone de l’indicateur en densité touch, cible tactile recommandée. |

### code

Fragment technique dans une phrase, statique ou cliquable. Exemples : Code dans un texte d’aide, rubrique de paie à insérer dans une formule.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `code.color.background.default` | `--code-color-background-default` | `#eaedee` | `#3f4a4d` | Fond du fragment de Code au repos. Texte en code.color.text.default. |
| `code.color.background.hovered` | `--code-color-background-hovered` | `#d8dedf` | `#49585b` | État survolé de code.color.background.default. |
| `code.color.background.pressed` | `--code-color-background-pressed` | `#b5c1c4` | `#596b70` | État pressé de code.color.background.default. |
| `code.color.background.selected.default` | `--code-color-background-selected-default` | `#dceefd` | `#1e3661` | Fond du fragment de Code cliquable marqué actif, comme la rubrique en cours dans une formule. Texte en code.color.text.selected. |
| `code.color.background.selected.hovered` | `--code-color-background-selected-hovered` | `#c1e3fc` | `#224986` | État survolé de code.color.background.selected.default. |
| `code.color.background.selected.pressed` | `--code-color-background-selected-pressed` | `#97d2f9` | `#2354aa` | État pressé de code.color.background.selected.default. |
| `code.color.text.default` | `--code-color-text-default` | `#252a2c` | `#f7f8f8` | Texte du fragment de Code, sur code.color.background.default. |
| `code.color.text.selected` | `--code-color-text-selected` | `#2354aa` | `#c1e3fc` | Texte du fragment de Code marqué actif, sur code.color.background.selected.default. |
| `code.radius` | `--code-radius` | `3px` | = | Arrondi du fond du fragment de Code. |
| `code.spacing.padding-x` | `--code-spacing-padding-x` | `4px` | = | Retrait du texte de chaque côté du fragment de Code. |

### divider

Trait qui sépare deux groupes de contenu. Exemples : sections d’une liste, blocs d’un formulaire, actions d’une barre d’outils.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `divider.color.subtle` | `--divider-color-subtle` | `#d8dedf` | `#49585b` | Trait du Divider subtle, apparence par défaut. Exemples : entre les éléments d’une liste, d’un menu ou d’un panneau. |
| `divider.color.bold` | `--divider-color-bold` | `#b5c1c4` | `#6f8488` | Trait du Divider bold, pour une séparation plus marquée. Exemple : entre deux grandes sections d’une page. |
| `divider.size.thickness` | `--divider-size-thickness` | `1px` | = | Épaisseur du trait du Divider, horizontal ou vertical. |
| `divider.spacing.margin` | `--divider-spacing-margin` | `4px` | = | Marge de part et d’autre du trait du Divider, au-dessus et au-dessous en horizontal, à gauche et à droite en vertical. |

### drawer

Panneau qui glisse depuis un bord de l’écran, pour une tâche secondaire sans quitter la page : détails, filtres, édition courte, navigation sous tablet.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `drawer.body.spacing.padding-bottom` | `--drawer-body-spacing-padding-bottom` | `24px` | = | Marge sous le contenu défilant du drawer, qui le décolle du bord bas en fin de défilement. |
| `drawer.border-width` | `--drawer-border-width` | `1px` | = | Épaisseur du contour du drawer. |
| `drawer.color.blanket` | `--drawer-color-blanket` | `rgba(5, 12, 31, 0.49)` | `rgba(155, 180, 202, 0.5)` | Voile plein écran sous un drawer modal (mode overlay). Un seul voile pour toute une pile de drawers. |
| `drawer.color.border` | `--drawer-color-border` | `#ffffff` | `#3d3f43` | Contour du drawer, qui le détache de la page quand son ombre se voit peu. |
| `drawer.color.surface` | `--drawer-color-surface` | `#ffffff` | `#303134` | Surface du drawer, en mode overlay comme en mode inline. |
| `drawer.duration.enter` | `--drawer-duration-enter` | `300ms` | = | Durée du glissement d’entrée du drawer et du fondu de son voile. À combiner avec drawer.easing.enter. |
| `drawer.duration.exit` | `--drawer-duration-exit` | `200ms` | = | Durée du glissement de sortie du drawer, plus courte que l’entrée. À combiner avec drawer.easing.exit. |
| `drawer.easing.enter` | `--drawer-easing-enter` | `cubic-bezier(0, 0, 0.38, 0.9)` | = | Courbe du glissement d’entrée du drawer, qui décélère en arrivant. |
| `drawer.easing.exit` | `--drawer-easing-exit` | `cubic-bezier(0.2, 0, 1, 0.9)` | = | Courbe du glissement de sortie du drawer, qui accélère en partant. |
| `drawer.elevation` | `--drawer-elevation` | `0px 2px 3px 0px #1e36611f, 0px 6px 10px 4px #1e36611f` | = | Ombre du drawer en mode overlay. En mode inline, le drawer n’a pas d’ombre. |
| `drawer.footer.spacing.padding-bottom` | `--drawer-footer-spacing-padding-bottom` | `24px` | = | Marge sous les actions du pied du drawer. |
| `drawer.footer.spacing.padding-top` | `--drawer-footer-spacing-padding-top` | `16px` | = | Marge au-dessus des actions du pied du drawer, entre le contenu et les boutons. |
| `drawer.handle.color.background` | `--drawer-handle-color-background` | `#49585b` | `#596b70` | Poignée de glissement d’un drawer bottom, qui se tire vers le bas pour le fermer. |
| `drawer.handle.size.length` | `--drawer-handle-size-length` | `32px` | = | Longueur de la poignée de glissement d’un drawer bottom. |
| `drawer.handle.size.thickness` | `--drawer-handle-size-thickness` | `4px` | = | Épaisseur de la poignée de glissement d’un drawer bottom. |
| `drawer.header.spacing.padding-y` | `--drawer-header-spacing-padding-y` | `16px` | = | Marge verticale de l’en-tête du drawer, autour du titre, du bouton retour et du bouton fermer. |
| `drawer.radius.bottom` | `--drawer-radius-bottom` | `16px` | = | Coins hauts d’un drawer bottom, les coins collés au bas de l’écran restant droits. Les drawers left et right n’ont aucun coin. Aucun coin en taille full ni sous tablet. |
| `drawer.size.medium` | `--drawer-size-medium` | `480px` | = | Largeur par défaut du drawer. Exemples : filtres, fiche de détail, formulaire court. |
| `drawer.size.narrow` | `--drawer-size-narrow` | `320px` | = | Largeur d’un drawer narrow, ou hauteur d’un drawer bottom. Exemples : détail court, liste de notifications. |
| `drawer.size.wide` | `--drawer-size-wide` | `640px` | = | Largeur d’un drawer wide, pour un contenu en deux colonnes ou un tableau étroit. |
| `drawer.spacing.gap` | `--drawer-spacing-gap` | `8px` | = | Écart entre les éléments de l’en-tête et du pied du drawer. Les boutons du pied se regroupent dans un ButtonGroup, qui porte leur écart. |
| `drawer.spacing.padding-x` | `--drawer-spacing-padding-x` | `24px` | = | Marge horizontale de l’en-tête, du contenu et du pied du drawer. |
| `drawer.stack.color.blanket` | `--drawer-stack-color-blanket` | `rgba(5, 12, 31, 0.49)` | `rgba(155, 180, 202, 0.5)` | Voile qui assombrit un drawer recouvert par un autre drawer empilé, plus dense à chaque niveau. |
| `drawer.stack.opacity.shade` | `--drawer-stack-opacity-shade` | `0.25` | = | Part du voile posée sur un drawer recouvert, par niveau d’empilement. Exemple : fiche d’agent ouverte depuis une liste dans un drawer. |
| `drawer.stack.spacing.inset` | `--drawer-stack-spacing-inset` | `10px` | = | Retrait d’un drawer recouvert sur ses bords libres, par niveau d’empilement, pour qu’il dépasse derrière le drawer du dessus. |
| `drawer.subtitle.color.text` | `--drawer-subtitle-color-text` | `#49585b` | `#b5c1c4` | Sous-titre de l’en-tête du drawer, sous le titre. Exemples : site d’un agent, nombre de résultats filtrés. |
| `drawer.title.color.text` | `--drawer-title-color-text` | `#252a2c` | `#f7f8f8` | Titre de l’en-tête du drawer, qui donne son nom accessible au panneau. |

### drop-indicator

Trait qui montre où l’élément sera déposé pendant un glisser-déposer. Exemples : réordonner une liste, les colonnes d’une Table, des cartes.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `drop-indicator.color.default` | `--drop-indicator-color-default` | `#429aef` | `#66b8f4` | Trait et extrémités du DropIndicator, pastilles rondes comme triangles. Exemple : position d’insertion entre deux lignes d’une Table. |
| `drop-indicator.size.angle` | `--drop-indicator-size-angle` | `4px` | = | Demi-hauteur du triangle rentrant aux extrémités du DropIndicator en apparence angle. |
| `drop-indicator.size.cap` | `--drop-indicator-size-cap` | `6px` | = | Diamètre de la pastille ronde aux extrémités du DropIndicator en apparence round. |
| `drop-indicator.size.thickness` | `--drop-indicator-size-thickness` | `2px` | = | Épaisseur du trait du DropIndicator, horizontal ou vertical. |

### icon-tile

Icône sur une tuile colorée. Exemples : IconTile dans un en-tête de carte, pastille d’action de QuickActionsMenu.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `icon-tile.color.accent-blue-grey.background` | `--icon-tile-color-accent-blue-grey-background` | `#eaedf4` | `#1e2533` | Fond de la tuile IconTile accent-blue-grey. Icône en icon-tile.color.accent-blue-grey.icon. |
| `icon-tile.color.accent-blue-grey.icon` | `--icon-tile-color-accent-blue-grey-icon` | `#58759f` | `#a8b9d1` | Icône de la tuile IconTile accent-blue-grey, sur icon-tile.color.accent-blue-grey.background. |
| `icon-tile.color.accent-magenta.background` | `--icon-tile-color-accent-magenta-background` | `#f9eaf5` | `#47102d` | Fond de la tuile IconTile accent-magenta. Icône en icon-tile.color.accent-magenta.icon. |
| `icon-tile.color.accent-magenta.icon` | `--icon-tile-color-accent-magenta-icon` | `#c63c8a` | `#efb2da` | Icône de la tuile IconTile accent-magenta, sur icon-tile.color.accent-magenta.background. |
| `icon-tile.color.accent-purple.background` | `--icon-tile-color-accent-purple-background` | `#e6e8f9` | `#292442` | Fond de la tuile IconTile accent-purple. Icône en icon-tile.color.accent-purple.icon. |
| `icon-tile.color.accent-purple.icon` | `--icon-tile-color-accent-purple-icon` | `#6e5dc6` | `#b5b8ec` | Icône de la tuile IconTile accent-purple, sur icon-tile.color.accent-purple.background. |
| `icon-tile.color.accent-teal.background` | `--icon-tile-color-accent-teal-background` | `#d5f1f8` | `#0f2b3d` | Fond de la tuile IconTile accent-teal. Icône en icon-tile.color.accent-teal.icon. |
| `icon-tile.color.accent-teal.icon` | `--icon-tile-color-accent-teal-icon` | `#1c759e` | `#79cee7` | Icône de la tuile IconTile accent-teal, sur icon-tile.color.accent-teal.background. |
| `icon-tile.color.accent-turquoise.background` | `--icon-tile-color-accent-turquoise-background` | `#c0fffc` | `#00373a` | Fond de la tuile IconTile accent-turquoise. Icône en icon-tile.color.accent-turquoise.icon. |
| `icon-tile.color.accent-turquoise.icon` | `--icon-tile-color-accent-turquoise-icon` | `#00918d` | `#3afff9` | Icône de la tuile IconTile accent-turquoise, sur icon-tile.color.accent-turquoise.background. |
| `icon-tile.color.brand.background` | `--icon-tile-color-brand-background` | `#dceefd` | `#224986` | Fond de la tuile IconTile brand. Icône en icon-tile.color.brand.icon. |
| `icon-tile.color.brand.icon` | `--icon-tile-color-brand-icon` | `#2354aa` | `#c1e3fc` | Icône de la tuile IconTile brand, sur icon-tile.color.brand.background. |
| `icon-tile.color.comete.background` | `--icon-tile-color-comete-background` | `#dceefd` | `#224986` | Fond de la tuile IconTile comete. Icône en icon-tile.color.comete.icon. |
| `icon-tile.color.comete.icon` | `--icon-tile-color-comete-icon` | `#2354aa` | `#c1e3fc` | Icône de la tuile IconTile comete, sur icon-tile.color.comete.background. |
| `icon-tile.color.critical.background` | `--icon-tile-color-critical-background` | `#ffe1e1` | `#2e1717` | Fond de la tuile IconTile critical. Icône en icon-tile.color.critical.icon. |
| `icon-tile.color.critical.icon` | `--icon-tile-color-critical-icon` | `#e12121` | `#ffa2a2` | Icône de la tuile IconTile critical, sur icon-tile.color.critical.background. |
| `icon-tile.color.information.background` | `--icon-tile-color-information-background` | `#ddf1ff` | `#023059` | Fond de la tuile IconTile information. Icône en icon-tile.color.information.icon. |
| `icon-tile.color.information.icon` | `--icon-tile-color-information-icon` | `#0076d8` | `#71cdff` | Icône de la tuile IconTile information, sur icon-tile.color.information.background. |
| `icon-tile.color.neutral.background` | `--icon-tile-color-neutral-background` | `#f7f8f8` | `#374043` | Fond de la tuile IconTile neutral. Icône en icon-tile.color.neutral.icon. |
| `icon-tile.color.neutral.icon` | `--icon-tile-color-neutral-icon` | `#49585b` | `#eaedee` | Icône de la tuile IconTile neutral, sur icon-tile.color.neutral.background. |
| `icon-tile.color.success.background` | `--icon-tile-color-success-background` | `#d0fbe2` | `#0e2d24` | Fond de la tuile IconTile success. Icône en icon-tile.color.success.icon. |
| `icon-tile.color.success.icon` | `--icon-tile-color-success-icon` | `#00784d` | `#2fd88e` | Icône de la tuile IconTile success, sur icon-tile.color.success.background. |
| `icon-tile.color.warning.background` | `--icon-tile-color-warning-background` | `#fff6d4` | `#441f06` | Fond de la tuile IconTile warning. Icône en icon-tile.color.warning.icon. |
| `icon-tile.color.warning.icon` | `--icon-tile-color-warning-icon` | `#9c4f10` | `#ffd672` | Icône de la tuile IconTile warning, sur icon-tile.color.warning.background. |
| `icon-tile.radius.circle` | `--icon-tile-radius-circle` | `1024px` | = | Arrondi de la tuile IconTile ronde. |
| `icon-tile.radius.square` | `--icon-tile-radius-square` | `6px` | = | Arrondi de la tuile IconTile carrée. |
| `icon-tile.size.xsmall.container` | `--icon-tile-size-xsmall-container` | `24px` | = | Côté de la tuile IconTile xsmall. |
| `icon-tile.size.xsmall.icon` | `--icon-tile-size-xsmall-icon` | `16px` | = | Icône de la tuile IconTile xsmall. |
| `icon-tile.size.small.container` | `--icon-tile-size-small-container` | `32px` | = | Côté de la tuile IconTile small. |
| `icon-tile.size.small.icon` | `--icon-tile-size-small-icon` | `20px` | = | Icône de la tuile IconTile small. |
| `icon-tile.size.medium.container` | `--icon-tile-size-medium-container` | `40px` | = | Côté de la tuile IconTile medium. |
| `icon-tile.size.medium.icon` | `--icon-tile-size-medium-icon` | `24px` | = | Icône de la tuile IconTile medium. |
| `icon-tile.size.large.container` | `--icon-tile-size-large-container` | `48px` | = | Côté de la tuile IconTile large. |
| `icon-tile.size.large.icon` | `--icon-tile-size-large-icon` | `28px` | = | Icône de la tuile IconTile large. |

### illustration

Tokens des illustrations Comète : disque de fond, appareil, écran, objet clair, traits et pastille de résultat d’un dessin.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `illustration.backdrop.color.surface` | `--illustration-backdrop-color-surface` | `#f4f4f4` | `#18181a` | Disque de fond d’une illustration, posé derrière la scène sur une page en surface par défaut. Exemples : NfcBadgeScan, illustrations d’état vide. |
| `illustration.device.color.background` | `--illustration-device-color-background` | `#2467d1` | = | Coque d’un appareil dessiné, identique dans les deux thèmes. Exemples : téléphone et ses boutons dans NfcBadgeScan. |
| `illustration.object.color.bold.background` | `--illustration-object-color-bold-background` | `#97d2f9` | = | Détail figuré sur un objet clair dessiné. Exemples : lignes de texte d’un badge. |
| `illustration.object.color.boldest.background` | `--illustration-object-color-boldest-background` | `#2c7ee4` | = | Aplat d’accent d’un objet clair dessiné. Exemples : bandeau d’un badge. |
| `illustration.object.color.icon` | `--illustration-object-color-icon` | `#2354aa` | = | Symbole posé sur un objet clair dessiné, lisible dans les deux thèmes. Exemples : silhouette d’utilisateur d’un badge. |
| `illustration.object.color.subtle.background` | `--illustration-object-color-subtle-background` | `#c1e3fc` | = | Pavé en retrait sur un objet clair dessiné. Exemples : vignette de la photo d’un badge. |
| `illustration.object.color.subtlest.background` | `--illustration-object-color-subtlest-background` | `#dceefd` | = | Corps d’un objet clair dessiné, de teinte fixe quel que soit le thème. Exemples : carte d’un badge. |
| `illustration.result.color.success.background` | `--illustration-result-color-success-background` | `#00784d` | = | Pastille de résultat réussi d’une illustration, posée sur l’écran ou la scène. Exemples : badge lu dans NfcBadgeScan. Symbole en icon.on-dark-surface. |
| `illustration.result.color.critical.background` | `--illustration-result-color-critical-background` | `#e12121` | = | Pastille de résultat en échec d’une illustration, posée sur l’écran ou la scène. Exemples : échec de lecture dans NfcBadgeScan. Symbole en icon.on-dark-surface. |
| `illustration.screen.color.surface` | `--illustration-screen-color-surface` | `#ffffff` | `#1d1d1f` | Écran d’un appareil dessiné, qui suit le thème de la page. Exemples : écran du téléphone dans NfcBadgeScan. |
| `illustration.stroke.color.icon` | `--illustration-stroke-color-icon` | `#2354aa` | `#c1e3fc` | Trait ou symbole dessiné sur l’écran d’une illustration. Exemples : ondes de lecture NFC. |

### kbd

Touche ou raccourci clavier dans une phrase. Exemples : Kbd dans un texte d’aide, Ctrl + S dans une infobulle ou un menu.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `kbd.border-width.bottom` | `--kbd-border-width-bottom` | `2px` | = | Épaisseur du contour du bas de la touche Kbd, qui lui donne son relief. |
| `kbd.border-width.default` | `--kbd-border-width-default` | `1px` | = | Épaisseur du contour de la touche Kbd, en haut et sur les côtés. |
| `kbd.color.background` | `--kbd-color-background` | `#ffffff` | `#26272a` | Fond de la touche Kbd. Texte en kbd.color.text, contour en kbd.color.border. |
| `kbd.color.border` | `--kbd-color-border` | `#b5c1c4` | `#6f8488` | Contour de la touche Kbd, plus épais en bas. |
| `kbd.color.text` | `--kbd-color-text` | `#252a2c` | `#f7f8f8` | Texte de la touche Kbd, sur kbd.color.background. |
| `kbd.radius` | `--kbd-radius` | `4px` | = | Arrondi de la touche Kbd. |
| `kbd.size.min-width.l` | `--kbd-size-min-width-l` | `24px` | = | Largeur minimale de la touche Kbd en taille l, pour qu’une touche d’un seul caractère ne soit pas plus étroite que haute. |
| `kbd.size.min-width.m` | `--kbd-size-min-width-m` | `20px` | = | Largeur minimale de la touche Kbd en taille m, pour qu’une touche d’un seul caractère ne soit pas plus étroite que haute. |
| `kbd.size.min-width.s` | `--kbd-size-min-width-s` | `16px` | = | Largeur minimale de la touche Kbd en taille s, pour qu’une touche d’un seul caractère ne soit pas plus étroite que haute. |
| `kbd.spacing.padding-x` | `--kbd-spacing-padding-x` | `4px` | = | Retrait du texte de chaque côté de la touche Kbd. |

### list

Liste verticale d’éléments homogènes et ses lignes, statiques ou interactives. Exemples : List, ListView, page « Plus » de la BottomNav.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `list.box.border-width` | `--list-box-border-width` | `1px` | = | Épaisseur de la bordure d’une liste encadrée. Exemple : List isBordered autonome. |
| `list.box.color.border` | `--list-box-color-border` | `#eaedee` | `#3f4a4d` | Bordure d’une liste encadrée. Exemple : List isBordered autonome, hors d’une Card. |
| `list.box.color.surface` | `--list-box-color-surface` | `#ffffff` | `#1d1d1f` | Fond d’une liste encadrée. Exemple : List isBordered autonome, hors d’une Card. |
| `list.box.radius` | `--list-box-radius` | `4px` | = | Arrondi des coins d’une liste encadrée. |
| `list.divider.border-width` | `--list-divider-border-width` | `1px` | = | Épaisseur du filet entre deux lignes d’une List ou d’une ListView avec séparateurs. |
| `list.divider.color.border` | `--list-divider-color-border` | `#eaedee` | `#3f4a4d` | Filet entre deux lignes d’une List ou d’une ListView avec séparateurs, et filet de fin de section. |
| `list.head.color.sticky.surface` | `--list-head-color-sticky-surface` | `#ffffff` | `#1d1d1f` | Fond opaque du titre de section collant, pour que les lignes ne transparaissent pas dessous. Exemple : ListSection collante dans une liste qui défile. |
| `list.head.color.text` | `--list-head-color-text` | `#49585b` | `#b5c1c4` | Texte du titre de section d’une liste. Exemples : ListHead, titre de ListSection. |
| `list.head.spacing.padding-bottom.default` | `--list-head-spacing-padding-bottom-default` | `4px` | = | Marge basse du titre de section d’une liste en densité par défaut. |
| `list.head.spacing.padding-bottom.dense` | `--list-head-spacing-padding-bottom-dense` | `2px` | = | Marge basse du titre de section d’une liste dense. |
| `list.head.spacing.padding-top.default` | `--list-head-spacing-padding-top-default` | `12px` | = | Marge haute du titre de section d’une liste en densité par défaut. |
| `list.head.spacing.padding-top.dense` | `--list-head-spacing-padding-top-dense` | `8px` | = | Marge haute du titre de section d’une liste dense. |
| `list.head.spacing.padding-x` | `--list-head-spacing-padding-x` | `16px` | = | Marge latérale du titre de section d’une liste, alignée sur celle des lignes. |
| `list.icon.color.icon.default` | `--list-icon-color-icon-default` | `#596b70` | `#8d9fa3` | Icône de tête d’une ligne de liste. Exemple : ListItemIcon d’une ligne de réglages. |
| `list.icon.color.icon.selected` | `--list-icon-color-icon-selected` | `#2c7ee4` | `#97d2f9` | Icône de tête d’une ligne de liste courante ou sélectionnée. Pendant de list.icon.color.icon.default. |
| `list.icon.size.min-width` | `--list-icon-size-min-width` | `24px` | = | Largeur minimale de l’emplacement d’icône en tête de ligne, qui aligne les textes d’une ligne à l’autre. Exemple : ListItemIcon. |
| `list.item.border-width.focus` | `--list-item-border-width-focus` | `2px` | = | Épaisseur de l’anneau de focus clavier d’une ligne cliquable de liste. |
| `list.item.color.background.hovered` | `--list-item-color-background-hovered` | `#d8dedf` | `#49585b` | État survolé du fond d’une ligne cliquable de liste. Exemples : ListItemButton, ligne de ListView. |
| `list.item.color.background.pressed` | `--list-item-color-background-pressed` | `#b5c1c4` | `#596b70` | État pressé du fond d’une ligne cliquable de liste. Exemples : ListItemButton, ligne de ListView. |
| `list.item.color.background.selected` | `--list-item-color-background-selected` | `#dceefd` | `#1e3661` | Fond d’une ligne de liste courante ou sélectionnée. Exemples : rubrique courante d’une liste de navigation, ligne choisie d’une ListView. |
| `list.item.color.background.selected-hovered` | `--list-item-color-background-selected-hovered` | `#c1e3fc` | `#224986` | État survolé de list.item.color.background.selected. |
| `list.item.color.background.selected-pressed` | `--list-item-color-background-selected-pressed` | `#97d2f9` | `#2354aa` | État pressé de list.item.color.background.selected. |
| `list.item.color.background.focus` | `--list-item-color-background-focus` | `#429aef` | `#66b8f4` | Anneau de focus clavier tracé à l’intérieur d’une ligne cliquable de liste. Exemples : ListItemButton, ligne de ListView. |
| `list.item.color.text.default` | `--list-item-color-text-default` | `#252a2c` | `#f7f8f8` | Texte principal d’une ligne de liste. Exemple : nom d’un agent dans une ListView. |
| `list.item.color.text.selected` | `--list-item-color-text-selected` | `#2354aa` | `#c1e3fc` | Texte d’une ligne de liste courante ou sélectionnée. Pendant de list.item.color.text.default. |
| `list.item.opacity.disabled` | `--list-item-opacity-disabled` | `0.38` | = | Estompe une ligne de liste désactivée, couleurs conservées. Exemples : ListItem désactivé, ligne désactivée d’une ListView. |
| `list.item.size.min-height.default` | `--list-item-size-min-height-default` | `40px` | = | Hauteur minimale d’une ligne de liste en densité par défaut. |
| `list.item.size.min-height.dense` | `--list-item-size-min-height-dense` | `32px` | = | Hauteur minimale d’une ligne de liste dense. Exemple : liste de résultats de recherche. |
| `list.item.spacing.gap` | `--list-item-spacing-gap` | `12px` | = | Espace entre la tête, le texte et la fin d’une ligne de liste. |
| `list.item.spacing.padding-x` | `--list-item-spacing-padding-x` | `16px` | = | Marge latérale d’une ligne de liste. Exemples : ListItem, ListItemButton, ligne de ListView. |
| `list.item.spacing.padding-y.default` | `--list-item-spacing-padding-y-default` | `10px` | = | Marge verticale d’une ligne de liste en densité par défaut. |
| `list.item.spacing.padding-y.dense` | `--list-item-spacing-padding-y-dense` | `6px` | = | Marge verticale d’une ligne de liste dense. |
| `list.overline.color.text` | `--list-overline-color-text` | `#49585b` | `#b5c1c4` | Surtitre en capitales au-dessus du texte principal d’une ligne de liste. Exemple : type d’évènement dans la main courante. |
| `list.secondary.color.text` | `--list-secondary-color-text` | `#49585b` | `#b5c1c4` | Texte secondaire sous le texte principal d’une ligne de liste. Exemple : matricule sous le nom d’un agent. |
| `list.secondary-action.spacing.gap` | `--list-secondary-action-spacing-gap` | `8px` | = | Espace entre plusieurs actions en fin de ligne de liste. Exemple : ListItemSecondaryAction avec deux boutons. |
| `list.secondary-action.spacing.inset` | `--list-secondary-action-spacing-inset` | `16px` | = | Retrait de l’action de fin de ligne par rapport au bord droit de la liste. Exemple : Switch d’une ligne de réglages. |
| `list.secondary-action.spacing.reserve` | `--list-secondary-action-spacing-reserve` | `48px` | = | Place réservée à droite du texte pour qu’il ne passe pas sous l’action de fin de ligne. Exemple : ligne avec ListItemSecondaryAction. |
| `list.skeleton.spacing.gap` | `--list-skeleton-spacing-gap` | `16px` | = | Espace entre le cercle et les traits d’une ligne squelette pendant le chargement d’une liste. |
| `list.skeleton.spacing.text-gap` | `--list-skeleton-spacing-text-gap` | `6px` | = | Espace entre les deux traits d’une ligne squelette pendant le chargement d’une liste. |
| `list.state.spacing.padding-x` | `--list-state-spacing-padding-x` | `16px` | = | Marge latérale du message d’état vide ou d’erreur affiché à la place des lignes d’une liste. |
| `list.state.spacing.padding-y` | `--list-state-spacing-padding-y` | `32px` | = | Marge verticale du message d’état vide ou d’erreur affiché à la place des lignes d’une liste. |
| `list.text.spacing.gap` | `--list-text-spacing-gap` | `2px` | = | Espace entre le surtitre, le texte principal et le texte secondaire d’une ligne de liste. |
| `list.trailing.size.min-height` | `--list-trailing-size-min-height` | `48px` | = | Hauteur minimale du bloc de fin de ligne, qui réserve deux niveaux d’information. Exemple : heure au-dessus d’un Tag dans ListItemTrailing. |
| `list.trailing.spacing.gap` | `--list-trailing-spacing-gap` | `4px` | = | Espace entre les éléments empilés du bloc de fin de ligne d’une liste. Exemple : heure et Tag dans ListItemTrailing. |

### page-bar

Tokens de la PageBar, barre de titre de page, en version large et compacte.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `page-bar.color.title` | `--page-bar-color-title` | `#252a2c` | `#f7f8f8` | Titre de la barre de page |
| `page-bar.color.subtitle` | `--page-bar-color-subtitle` | `#49585b` | `#b5c1c4` | Sous-titre de la barre de page, sous le titre. Exemples : site actif, entité. |
| `page-bar.color.compact.background` | `--page-bar-color-compact-background` | `#ffffff` | `#1d1d1f` | Fond de la barre compacte, épinglée en haut au défilement |
| `page-bar.color.compact.border` | `--page-bar-color-compact-border` | `#eaedee` | `#3f4a4d` | Filet bas de la barre compacte |
| `page-bar.size.compact.min-height` | `--page-bar-size-compact-min-height` | `56px` | = | Hauteur minimale de la barre compacte, hors zone de sécurité iOS |
| `page-bar.spacing.gap` | `--page-bar-spacing-gap` | `8px` | = | Espace entre les zones leading, titre et trailing |
| `page-bar.spacing.trailing.gap` | `--page-bar-spacing-trailing-gap` | `8px` | = | Espace entre les actions de la zone trailing |
| `page-bar.spacing.large.padding-y` | `--page-bar-spacing-large-padding-y` | `16px` | = | Retrait vertical de la barre large |
| `page-bar.spacing.compact.padding-y` | `--page-bar-spacing-compact-padding-y` | `8px` | = | Retrait vertical de la barre compacte, plus la zone de sécurité iOS en haut |
| `page-bar.spacing.title.padding-y` | `--page-bar-spacing-title-padding-y` | `2px` | = | Retrait vertical du titre pour ne pas rogner les jambages tronqués |
| `page-bar.border-width.compact` | `--page-bar-border-width-compact` | `1px` | = | Épaisseur du filet bas de la barre compacte |

### page-toolbar

Tokens de la PageToolbar : recherche, filtres et actions sous la barre de titre.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `page-toolbar.size.search.max-width` | `--page-toolbar-size-search-max-width` | `240px` | = | Largeur maximale du champ de recherche. |
| `page-toolbar.size.search.min-width` | `--page-toolbar-size-search-min-width` | `120px` | = | Largeur minimale du champ de recherche (placeholder lisible). |
| `page-toolbar.spacing.gap` | `--page-toolbar-spacing-gap` | `8px` | = | Espace entre recherche, filtres, start et end |
| `page-toolbar.spacing.group.gap` | `--page-toolbar-spacing-group-gap` | `8px` | = | Espace entre les éléments des zones filters, start et end |
| `page-toolbar.spacing.padding-y` | `--page-toolbar-spacing-padding-y` | `8px` | = | Retrait vertical de la toolbar |

### page

Tokens de la Page : gouttières, largeur maximale du contenu, retraits du corps, états vides et chargement.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `page.size.content-max-width.medium` | `--page-size-content-max-width-medium` | `960px` | = | Largeur maximale du contenu de la Page en contentWidth medium. Exemples : page de détail, assistant en plusieurs étapes. |
| `page.size.content-max-width.narrow` | `--page-size-content-max-width-narrow` | `720px` | = | Largeur maximale du contenu de la Page en contentWidth narrow. Exemples : formulaire, réglages, fiche de lecture. |
| `page.size.content-max-width.wide` | `--page-size-content-max-width-wide` | `1200px` | = | Largeur maximale du contenu de la Page en contentWidth wide, alignée sur le breakpoint laptop. Exemples : page d’accueil, tableau de bord éditorial. |
| `page.spacing.body.padding-top` | `--page-spacing-body-padding-top` | `8px` | = | Retrait haut du Body, sous la toolbar. Pas de retrait bas |
| `page.spacing.gutter.mobile` | `--page-spacing-gutter-mobile` | `16px` | = | Gouttière horizontale de la page sous le breakpoint laptop (mobile et tablette), partagée par Bar, Toolbar et Body |
| `page.spacing.gutter.laptop` | `--page-spacing-gutter-laptop` | `24px` | = | Gouttière horizontale de la page à partir du breakpoint laptop, partagée par Bar, Toolbar et Body |
| `page.spacing.skeleton.gap` | `--page-spacing-skeleton-gap` | `24px` | = | Espace entre les blocs du squelette de chargement du Body |
| `page.spacing.state.padding-y` | `--page-spacing-state-padding-y` | `48px` | = | Marge verticale de l’état vide ou erreur centré dans le Body |

### popover

Panneau flottant ancré à un déclencheur, qui peut contenir des éléments interactifs : détails, mini-formulaire, aide. Partagé par les panneaux des sélecteurs et par Spotlight.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `popover.border-width` | `--popover-border-width` | `1px` | = | Épaisseur de chacun des deux contours du popover : le contour extérieur, posé au-dehors, et le filet intérieur, posé au-dedans. |
| `popover.color.border.inner` | `--popover-color-border-inner` | `#ffffff` | `#3d3f43` | Filet intérieur du popover, juste sous son contour extérieur, qui éclaire son bord sur un fond sombre. |
| `popover.color.border.outer` | `--popover-color-border-outer` | `#eaedee` | `rgba(9, 9, 11, 0.9)` | Contour extérieur du popover, qui le détache de la page. |
| `popover.color.surface` | `--popover-color-surface` | `#ffffff` | `#303134` | Surface du popover et des panneaux qui en reprennent le style (sélecteurs, Spotlight). |
| `popover.elevation` | `--popover-elevation` | `0px 2px 3px 0px #1e36611f, 0px 6px 10px 4px #1e36611f` | = | Ombre portée du popover, qui le place au-dessus de la page. |
| `popover.radius` | `--popover-radius` | `12px` | = | Arrondi du popover, à la jonction de ses deux contours. Le contour extérieur, posé au-dehors, et le filet intérieur, posé au-dedans, en partagent le centre : ils restent concentriques. |
| `popover.size.min-width` | `--popover-size-min-width` | `240px` | = | Largeur minimale du popover, pour qu’un contenu court ne donne pas un panneau étriqué. |

### quick-actions-menu

Tokens du QuickActionsMenu, liste d’actions ouverte par le bouton central de la BottomNav.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `quick-actions-menu.color.blanket` | `--quick-actions-menu-color-blanket` | `rgba(5, 12, 31, 0.49)` | `rgba(155, 180, 202, 0.5)` | Voile plein écran sous les items |
| `quick-actions-menu.list.spacing.padding` | `--quick-actions-menu-list-spacing-padding` | `16px` | = | Marge intérieure de la liste, en haut et sur les côtés |
| `quick-actions-menu.list.spacing.padding-bottom` | `--quick-actions-menu-list-spacing-padding-bottom` | `128px` | = | Place réservée en bas de la liste au bouton d’action et à la barre, hors zone de sécurité |
| `quick-actions-menu.list.spacing.gap` | `--quick-actions-menu-list-spacing-gap` | `12px` | = | Écart entre deux items |
| `quick-actions-menu.item.color.background.default` | `--quick-actions-menu-item-color-background-default` | `#f7f8f8` | `#374043` | Fond d’un item. Toujours neutre : le ton de l’action ne va que sur la pastille d’icône (IconTile) |
| `quick-actions-menu.item.color.background.hovered` | `--quick-actions-menu-item-color-background-hovered` | `#eaedee` | `#3f4a4d` | Fond d’un item survolé |
| `quick-actions-menu.item.color.background.pressed` | `--quick-actions-menu-item-color-background-pressed` | `#d8dedf` | `#49585b` | Fond d’un item pressé |
| `quick-actions-menu.item.color.text` | `--quick-actions-menu-item-color-text` | `#252a2c` | `#f7f8f8` | Libellé d’un item |
| `quick-actions-menu.item.size.min-height` | `--quick-actions-menu-item-size-min-height` | `56px` | = | Hauteur minimale d’un item, qui contient la pastille d’icône et son padding vertical. |
| `quick-actions-menu.item.spacing.gap` | `--quick-actions-menu-item-spacing-gap` | `16px` | = | Écart entre la pastille d’icône et le libellé |
| `quick-actions-menu.item.spacing.padding-y` | `--quick-actions-menu-item-spacing-padding-y` | `8px` | = | Marge intérieure verticale d’un item |
| `quick-actions-menu.item.spacing.padding-start` | `--quick-actions-menu-item-spacing-padding-start` | `8px` | = | Marge intérieure côté pastille, égale au vertical pour centrer la pastille dans l’arrondi |
| `quick-actions-menu.item.spacing.padding-end` | `--quick-actions-menu-item-spacing-padding-end` | `24px` | = | Marge intérieure côté libellé |
| `quick-actions-menu.item.radius` | `--quick-actions-menu-item-radius` | `1024px` | = | Coins d’un item (pilule) |
| `quick-actions-menu.item.elevation` | `--quick-actions-menu-item-elevation` | `0px 1px 3px 0px #1e36611c, 0px 4px 8px 3px #1e36611c` | = | Ombre d’un item, qui flotte au-dessus du voile |

### side-nav

Tokens de la SideNav : panneau, rail, en-tête, items, sections, pied et état vide.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `side-nav.border-width.divider` | `--side-nav-border-width-divider` | `2px` | = | Épaisseur du séparateur |
| `side-nav.border-width.surface` | `--side-nav-border-width-surface` | `1px` | = | Bordure droite du panneau |
| `side-nav.color.divider` | `--side-nav-color-divider` | `#eaedee` | `#3f4a4d` | Séparateur entre groupes d’items |
| `side-nav.color.empty.description` | `--side-nav-color-empty-description` | `#49585b` | `#b5c1c4` | Description de l’état vide |
| `side-nav.color.empty.icon-background` | `--side-nav-color-empty-icon-background` | `#f7f8f8` | `#374043` | Pastille de l’icône de l’état vide |
| `side-nav.color.empty.title` | `--side-nav-color-empty-title` | `#252a2c` | `#f7f8f8` | Titre de l’état vide |
| `side-nav.color.header.subtitle` | `--side-nav-color-header-subtitle` | `#49585b` | `#b5c1c4` | Sous-titre de l’en-tête (module, client) |
| `side-nav.color.header.title` | `--side-nav-color-header-title` | `#252a2c` | `#f7f8f8` | Nom de l’application dans l’en-tête |
| `side-nav.color.item.background.hovered` | `--side-nav-color-item-background-hovered` | `#eaedee` | `#3f4a4d` | Fond d’un item au survol |
| `side-nav.color.item.background.pressed` | `--side-nav-color-item-background-pressed` | `#d8dedf` | `#49585b` | Fond d’un item à l’appui |
| `side-nav.color.item.text` | `--side-nav-color-item-text` | `#49585b` | `#b5c1c4` | Libellé d’un item non sélectionné |
| `side-nav.color.item-selected.background.default` | `--side-nav-color-item-selected-background-default` | `#dceefd` | `#1e3661` | Fond de l’item de la page courante |
| `side-nav.color.item-selected.background.hovered` | `--side-nav-color-item-selected-background-hovered` | `#c1e3fc` | `#224986` | Fond de l’item de la page courante au survol |
| `side-nav.color.item-selected.background.pressed` | `--side-nav-color-item-selected-background-pressed` | `#97d2f9` | `#2354aa` | Fond de l’item de la page courante à l’appui |
| `side-nav.color.item-selected.text` | `--side-nav-color-item-selected-text` | `#2354aa` | `#c1e3fc` | Libellé de l’item de la page courante |
| `side-nav.color.section-title` | `--side-nav-color-section-title` | `#49585b` | `#b5c1c4` | Titre de section (capitales) |
| `side-nav.color.surface.background` | `--side-nav-color-surface-background` | `#ffffff` | `#1d1d1f` | Fond du panneau de navigation (aussi le fond au survol d’un item désactivé) |
| `side-nav.color.surface.border` | `--side-nav-color-surface-border` | `#eaedee` | `#3f4a4d` | Bordure droite du panneau, séparation avec le contenu |
| `side-nav.opacity.disabled` | `--side-nav-opacity-disabled` | `0.38` | = | Opacité d’un item désactivé (standard disabled par opacité) |
| `side-nav.opacity.footer-brand` | `--side-nav-opacity-footer-brand` | `0.5` | = | Opacité de la marque du pied, pour l’estomper. |
| `side-nav.radius.divider` | `--side-nav-radius-divider` | `1px` | = | Coins du séparateur |
| `side-nav.radius.empty-icon` | `--side-nav-radius-empty-icon` | `1024px` | = | Pastille ronde de l’état vide |
| `side-nav.radius.item` | `--side-nav-radius-item` | `3px` | = | Coins d’un item |
| `side-nav.size.empty.icon` | `--side-nav-size-empty-icon` | `40px` | = | Pastille de l’icône de l’état vide |
| `side-nav.size.footer-brand` | `--side-nav-size-footer-brand` | `24px` | = | Hauteur maximale de la marque du pied |
| `side-nav.size.header.logo` | `--side-nav-size-header-logo` | `40px` | = | Hauteur maximale du logo de l’en-tête |
| `side-nav.size.header.min-height` | `--side-nav-size-header-min-height` | `72px` | = | Hauteur minimale de l’en-tête. |
| `side-nav.size.header.toggle` | `--side-nav-size-header-toggle` | `32px` | = | Bouton de bascule de l’en-tête, déployer ou réduire la nav. Sert à le centrer dans le rail. |
| `side-nav.size.item.icon` | `--side-nav-size-item-icon` | `24px` | = | Icône d’un item. Fixe aussi la hauteur de ligne : hauteur d’item = icône + 2 × spacing.item.padding-y. |
| `side-nav.size.rail-item.min-height` | `--side-nav-size-rail-item-min-height` | `32px` | = | Hauteur minimale d’un item en rail |
| `side-nav.size.rail-width` | `--side-nav-size-rail-width` | `80px` | = | Largeur du panneau en mode rail |
| `side-nav.size.width` | `--side-nav-size-width` | `240px` | = | Largeur du panneau déployé. |
| `side-nav.spacing.divider.margin-y` | `--side-nav-spacing-divider-margin-y` | `6px` | = | Marge verticale du séparateur |
| `side-nav.spacing.empty.action` | `--side-nav-spacing-empty-action` | `8px` | = | Marge au-dessus de l’action de l’état vide |
| `side-nav.spacing.empty.gap` | `--side-nav-spacing-empty-gap` | `12px` | = | Espace entre l’icône, le texte et l’action de l’état vide |
| `side-nav.spacing.empty.padding-x` | `--side-nav-spacing-empty-padding-x` | `16px` | = | Marge horizontale de l’état vide |
| `side-nav.spacing.empty.padding-y` | `--side-nav-spacing-empty-padding-y` | `32px` | = | Marge verticale de l’état vide |
| `side-nav.spacing.empty.text-gap` | `--side-nav-spacing-empty-text-gap` | `4px` | = | Espace entre le titre et la description de l’état vide |
| `side-nav.spacing.footer.padding-y` | `--side-nav-spacing-footer-padding-y` | `16px` | = | Marge verticale du pied |
| `side-nav.spacing.gutter` | `--side-nav-spacing-gutter` | `8px` | = | Gouttière horizontale du panneau, reprise à droite par la zone défilante |
| `side-nav.spacing.header.gap` | `--side-nav-spacing-header-gap` | `12px` | = | Espace entre le logo, le nom et le bouton de bascule |
| `side-nav.spacing.header.padding-bottom` | `--side-nav-spacing-header-padding-bottom` | `16px` | = | Marge basse de l’en-tête |
| `side-nav.spacing.header.padding-top` | `--side-nav-spacing-header-padding-top` | `24px` | = | Marge haute de l’en-tête |
| `side-nav.spacing.inset` | `--side-nav-spacing-inset` | `12px` | = | Retrait horizontal commun de l’en-tête, des items, titres de section, séparateurs et pied |
| `side-nav.spacing.item.gap` | `--side-nav-spacing-item-gap` | `12px` | = | Espace entre l’icône et le libellé |
| `side-nav.spacing.item.padding-y` | `--side-nav-spacing-item-padding-y` | `4px` | = | Padding vertical d’un item. Avec l’icône, il fixe la hauteur de l’item. |
| `side-nav.spacing.rail.gutter` | `--side-nav-spacing-rail-gutter` | `4px` | = | Retrait horizontal de la navigation latérale en rail, de chaque côté des items. Exemples : SideNav réduite en rail. Pendant de spacing.gutter du mode déployé. |
| `side-nav.spacing.rail.header-padding-bottom` | `--side-nav-spacing-rail-header-padding-bottom` | `24px` | = | Marge basse de l’en-tête en rail, qui garde le premier item à la même hauteur qu’en mode déployé. Exemples : SideNav réduite en rail. Pendant de header.padding-bottom. |
| `side-nav.spacing.rail.item-gap` | `--side-nav-spacing-rail-item-gap` | `2px` | = | Espace entre l’icône et le libellé court en rail |
| `side-nav.spacing.rail.padding-x` | `--side-nav-spacing-rail-padding-x` | `4px` | = | Retrait horizontal des items et titres de section en rail |
| `side-nav.spacing.section-title.padding-bottom` | `--side-nav-spacing-section-title-padding-bottom` | `2px` | = | Marge sous un titre de section |
| `side-nav.spacing.section-title.padding-top` | `--side-nav-spacing-section-title-padding-top` | `16px` | = | Marge au-dessus d’un titre de section |
| `side-nav.spacing.skeleton.gap` | `--side-nav-spacing-skeleton-gap` | `6px` | = | Espace entre les lignes d’un placeholder de chargement |

### spinner

Tokens du Spinner : tailles et couleurs.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `spinner.size.xsmall` | `--spinner-size-xsmall` | `8px` | = | Diamètre du spinner xsmall. |
| `spinner.size.small` | `--spinner-size-small` | `16px` | = | Diamètre du spinner small. |
| `spinner.size.medium` | `--spinner-size-medium` | `24px` | = | Diamètre du spinner medium. |
| `spinner.size.large` | `--spinner-size-large` | `48px` | = | Diamètre du spinner large. |
| `spinner.size.xlarge` | `--spinner-size-xlarge` | `96px` | = | Diamètre du spinner xlarge. |
| `spinner.color.default` | `--spinner-color-default` | `#49585b` | `#eaedee` | Couleur du spinner posé sur la page, quand l’apparence inherit n’a pas de couleur à hériter. |
| `spinner.color.inverted` | `--spinner-color-inverted` | `#f7f8f8` | `#374043` | Spinner sur fond foncé (appearance inverted) |
| `spinner.color.comete.light` | `--spinner-color-comete-light` | `#fff146` | = | Dégradé comète, pointe de la queue (repris du logo) |
| `spinner.color.comete.dark` | `--spinner-color-comete-dark` | `#f8bf01` | = | Dégradé comète, tête (repris du logo) |

### spotlight

Met en lumière un élément avec une bulle explicative, pour l’onboarding ou la découverte d’une fonctionnalité. Sa carte reprend la surface du popover.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `spotlight.pulse.color` | `--spotlight-pulse-color` | `#2c7ee4` | `#66b8f4` | Trait de la pulsation qui entoure la cible du spotlight pour attirer le regard. Pas pour l’anneau de focus d’un contrôle (utiliser border.focused.default). |
| `spotlight.pulse.duration` | `--spotlight-pulse-duration` | `2000ms` | = | Période de la pulsation autour de la cible du spotlight, répétée tant qu’il reste ouvert. Lente pour attirer le regard sans distraire. |
| `spotlight.pulse.width` | `--spotlight-pulse-width` | `2px` | = | Épaisseur du trait de la pulsation au repos. Il double au plus fort de la pulsation. |
| `spotlight.size.width` | `--spotlight-size-width` | `400px` | = | Largeur de la carte du spotlight, assez large pour un titre, deux ou trois lignes d’explication et les boutons du tour. La prop width la remplace. |

## Primitives (391)

### duration

Durées d’animation, de l’immédiat au plus lent. À combiner avec une courbe easing.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `duration.instant` | `--duration-instant` | `0ms` | = | Aucune animation, changement immédiat. |
| `duration.fast` | `--duration-fast` | `100ms` | = | Micro-interactions. Exemples : survol, focus. |
| `duration.normal` | `--duration-normal` | `200ms` | = | Transitions courantes d’un composant. |
| `duration.slow` | `--duration-slow` | `300ms` | = | Transitions plus amples. Exemples : ouverture d’une couche modale, d’un panneau. |
| `duration.slower` | `--duration-slower` | `500ms` | = | Animations complexes ou en plusieurs temps. |

### easing

Courbes d’accélération des animations.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `easing.default` | `--easing-default` | `cubic-bezier(0.2, 0, 0.38, 0.9)` | = | Courbe par défaut de la plupart des transitions. |
| `easing.entrance` | `--easing-entrance` | `cubic-bezier(0, 0, 0.38, 0.9)` | = | Courbe des éléments qui entrent à l’écran. |
| `easing.exit` | `--easing-exit` | `cubic-bezier(0.2, 0, 1, 0.9)` | = | Courbe des éléments qui quittent l’écran. |
| `easing.emphasized` | `--easing-emphasized` | `cubic-bezier(0.23, 1, 0.32, 1)` | = | Décélération marquée : départ rapide, arrivée longue et douce. Pour un indicateur de sélection ou un changement d’état qui doit paraître immédiat. Exemple : indicateur de la SideNav. |
| `easing.linear` | `--easing-linear` | `linear` | = | Vitesse constante. Exemples : Spinner, ProgressBar. |

### border-width

Épaisseurs de bordure par rôle. Les tokens de composant pointent dessus plutôt que sur une taille.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `border-width.default` | `--border-width-default` | `1px` | = | Épaisseur des contours et des filets. Exemples : Card outlined, panneau latéral, barre de page. Pour une sélection ou un focus, utiliser border-width.selected ou border-width.focused. |
| `border-width.selected` | `--border-width-selected` | `2px` | = | Épaisseur de la bordure d’un élément sélectionné. Exemples : Card sélectionnée, tuile choisie. À combiner avec border.selected.default. |
| `border-width.focused` | `--border-width-focused` | `2px` | = | Épaisseur de l’anneau de focus clavier. Exemples : Button, Card, champ. À combiner avec border.focused.default. |

### breakpoint

Seuils de largeur, miroir de BREAKPOINTS du DS et de la collection Figma base/breakpoints. Inutilisables dans une condition media query : y écrire la valeur.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `breakpoint.watch` | `--breakpoint-watch` | `0px` | = | Montres connectées, à partir de ce seuil. Miroir de BREAKPOINTS.watch. |
| `breakpoint.mobile` | `--breakpoint-mobile` | `280px` | = | Smartphones, écran externe des pliants compris, à partir de ce seuil. Miroir de BREAKPOINTS.mobile. |
| `breakpoint.tablet` | `--breakpoint-tablet` | `600px` | = | Tablette et smartphone en paysage, à partir de ce seuil. Miroir de BREAKPOINTS.tablet : Grid tablet, Table hideBelow tablet. En dessous : Page.Bar compacte, Button collapseLabel, BottomNav. |
| `breakpoint.laptop` | `--breakpoint-laptop` | `1200px` | = | Ordinateur portable, à partir de ce seuil. Miroir de BREAKPOINTS.laptop : Grid laptop, Table hideBelow laptop, SideNav persistante, gouttière de Page. |
| `breakpoint.desktop` | `--breakpoint-desktop` | `1536px` | = | Ordinateur fixe, à partir du petit desktop. Miroir de BREAKPOINTS.desktop. |
| `breakpoint.tv` | `--breakpoint-tv` | `1920px` | = | TV et vidéoprojecteurs, démos et présentations, à partir de ce seuil. Les moniteurs de bureau en pleine HD l’atteignent aussi. Miroir de BREAKPOINTS.tv. |

### red

Palette de base red. Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `red.50` | `--red-50` | `#fef2f2` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `red.100` | `--red-100` | `#ffe1e1` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `red.200` | `--red-200` | `#ffc8c8` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `red.300` | `--red-300` | `#ffa2a2` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `red.400` | `--red-400` | `#fc6d6d` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `red.500` | `--red-500` | `#f44040` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `red.600` | `--red-600` | `#e12121` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `red.700` | `--red-700` | `#be1717` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `red.800` | `--red-800` | `#9d1717` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `red.900` | `--red-900` | `#821a1a` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `red.950` | `--red-950` | `#2e1717` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |

### green

Palette de base green. Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `green.50` | `--green-50` | `#ebfef4` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `green.100` | `--green-100` | `#d0fbe2` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `green.200` | `--green-200` | `#a4f6ca` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `green.300` | `--green-300` | `#6aebae` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `green.400` | `--green-400` | `#2fd88e` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `green.500` | `--green-500` | `#0abf76` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `green.600` | `--green-600` | `#009b60` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `green.700` | `--green-700` | `#00784d` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `green.800` | `--green-800` | `#036240` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `green.900` | `--green-900` | `#245041` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `green.950` | `--green-950` | `#0e2d24` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |

### grey

Gris de base, en version pleine (solid) et translucide (alpha). Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `grey.alpha.500A` | `--grey-alpha-500-a` | `rgba(5, 12, 31, 0.49)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `grey.alpha.400A` | `--grey-alpha-400-a` | `rgba(8, 15, 33, 0.31)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `grey.alpha.300A` | `--grey-alpha-300-a` | `rgba(11, 18, 14, 0.14)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `grey.alpha.200A` | `--grey-alpha-200-a` | `rgba(5, 21, 36, 0.06)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `grey.alpha.100A` | `--grey-alpha-100-a` | `rgba(23, 23, 23, 0.03)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `grey.solid.50` | `--grey-solid-50` | `#f8f8f8` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `grey.solid.100` | `--grey-solid-100` | `#f4f4f4` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `grey.solid.200` | `--grey-solid-200` | `#f0f1f2` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `grey.solid.300` | `--grey-solid-300` | `#dddee1` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `grey.solid.400` | `--grey-solid-400` | `#b7b9be` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `grey.solid.500` | `--grey-solid-500` | `#8c8f97` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `grey.solid.600` | `--grey-solid-600` | `#7d818a` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `grey.solid.700` | `--grey-solid-700` | `#6b6e76` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `grey.solid.800` | `--grey-solid-800` | `#505258` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `grey.solid.900` | `--grey-solid-900` | `#3b3d42` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `grey.solid.950` | `--grey-solid-950` | `#292a2e` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |

### white

Échelle de translucidité du blanc. Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `white.0` | `--white-0` | `rgba(255, 255, 255, 0)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `white.2` | `--white-2` | `rgba(255, 255, 255, 0.02)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `white.4` | `--white-4` | `rgba(255, 255, 255, 0.04)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `white.6` | `--white-6` | `rgba(255, 255, 255, 0.06)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `white.8` | `--white-8` | `rgba(255, 255, 255, 0.08)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `white.10` | `--white-10` | `rgba(255, 255, 255, 0.1)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `white.20` | `--white-20` | `rgba(255, 255, 255, 0.2)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `white.30` | `--white-30` | `rgba(255, 255, 255, 0.3)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `white.40` | `--white-40` | `rgba(255, 255, 255, 0.4)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `white.50` | `--white-50` | `rgba(255, 255, 255, 0.5)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `white.60` | `--white-60` | `rgba(255, 255, 255, 0.6)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `white.70` | `--white-70` | `rgba(255, 255, 255, 0.7)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `white.80` | `--white-80` | `rgba(255, 255, 255, 0.8)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `white.90` | `--white-90` | `rgba(255, 255, 255, 0.9)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `white.100` | `--white-100` | `#ffffff` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |

### black

Échelle de translucidité du noir. Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `black.0` | `--black-0` | `rgba(9, 9, 11, 0)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `black.2` | `--black-2` | `rgba(9, 9, 11, 0.02)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `black.4` | `--black-4` | `rgba(9, 9, 11, 0.04)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `black.6` | `--black-6` | `rgba(9, 9, 11, 0.06)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `black.8` | `--black-8` | `rgba(9, 9, 11, 0.08)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `black.10` | `--black-10` | `rgba(9, 9, 11, 0.1)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `black.20` | `--black-20` | `rgba(9, 9, 11, 0.2)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `black.30` | `--black-30` | `rgba(9, 9, 11, 0.3)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `black.40` | `--black-40` | `rgba(9, 9, 11, 0.4)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `black.50` | `--black-50` | `rgba(9, 9, 11, 0.5)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `black.60` | `--black-60` | `rgba(9, 9, 11, 0.6)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `black.70` | `--black-70` | `rgba(9, 9, 11, 0.7)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `black.80` | `--black-80` | `rgba(9, 9, 11, 0.8)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `black.90` | `--black-90` | `rgba(9, 9, 11, 0.9)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `black.100` | `--black-100` | `#09090b` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |

### purple

Palette de base purple. Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `purple.50` | `--purple-50` | `#f3f0ff` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `purple.100` | `--purple-100` | `#e6e8f9` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `purple.200` | `--purple-200` | `#d1d4f4` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `purple.300` | `--purple-300` | `#b5b8ec` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `purple.400` | `--purple-400` | `#9897e2` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `purple.500` | `--purple-500` | `#8270db` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `purple.600` | `--purple-600` | `#6e5dc6` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `purple.700` | `--purple-700` | `#5e4db2` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `purple.800` | `--purple-800` | `#51458e` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `purple.900` | `--purple-900` | `#453d72` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `purple.950` | `--purple-950` | `#292442` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |

### cool-grey

Gris froid de base, socle des neutres de l’interface. Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `cool-grey.50` | `--cool-grey-50` | `#f7f8f8` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `cool-grey.100` | `--cool-grey-100` | `#eaedee` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `cool-grey.200` | `--cool-grey-200` | `#d8dedf` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `cool-grey.300` | `--cool-grey-300` | `#b5c1c4` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `cool-grey.400` | `--cool-grey-400` | `#8d9fa3` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `cool-grey.500` | `--cool-grey-500` | `#6f8488` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `cool-grey.600` | `--cool-grey-600` | `#596b70` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `cool-grey.700` | `--cool-grey-700` | `#49585b` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `cool-grey.800` | `--cool-grey-800` | `#3f4a4d` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `cool-grey.900` | `--cool-grey-900` | `#374043` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `cool-grey.950` | `--cool-grey-950` | `#252a2c` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |

### blue

Palette de base blue, socle du statut information. Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `blue.50` | `--blue-50` | `#eff8ff` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue.100` | `--blue-100` | `#ddf1ff` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue.200` | `--blue-200` | `#b4e3ff` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue.300` | `--blue-300` | `#71cdff` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue.400` | `--blue-400` | `#26b5ff` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue.500` | `--blue-500` | `#009bfe` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue.600` | `--blue-600` | `#0076d8` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue.700` | `--blue-700` | `#0060b0` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue.800` | `--blue-800` | `#005391` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue.900` | `--blue-900` | `#034477` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue.950` | `--blue-950` | `#023059` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |

### orange

Palette de base du statut avertissement. Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `orange.50` | `--orange-50` | `#fffbed` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `orange.100` | `--orange-100` | `#fff6d4` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `orange.200` | `--orange-200` | `#ffe8a9` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `orange.300` | `--orange-300` | `#ffd672` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `orange.400` | `--orange-400` | `#feb939` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `orange.500` | `--orange-500` | `#fca013` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `orange.600` | `--orange-600` | `#f68909` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `orange.700` | `--orange-700` | `#c56509` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `orange.800` | `--orange-800` | `#9c4f10` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `orange.900` | `--orange-900` | `#7e4210` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `orange.950` | `--orange-950` | `#441f06` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |

### lime

Palette de base lime. Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `lime.50` | `--lime-50` | `#f6faeb` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `lime.100` | `--lime-100` | `#e9f4d3` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `lime.200` | `--lime-200` | `#d4eaac` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `lime.300` | `--lime-300` | `#b7db7b` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `lime.400` | `--lime-400` | `#9bc952` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `lime.500` | `--lime-500` | `#82b536` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `lime.600` | `--lime-600` | `#608a26` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `lime.700` | `--lime-700` | `#4b6a21` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `lime.800` | `--lime-800` | `#3d551f` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `lime.900` | `--lime-900` | `#35491e` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `lime.950` | `--lime-950` | `#1a270c` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |

### magenta

Palette de base magenta. Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `magenta.50` | `--magenta-50` | `#fcf3f9` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `magenta.100` | `--magenta-100` | `#f9eaf5` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `magenta.200` | `--magenta-200` | `#f6d4eb` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `magenta.300` | `--magenta-300` | `#efb2da` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `magenta.400` | `--magenta-400` | `#e581c1` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `magenta.500` | `--magenta-500` | `#da62ac` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `magenta.600` | `--magenta-600` | `#c63c8a` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `magenta.700` | `--magenta-700` | `#aa2c6f` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `magenta.800` | `--magenta-800` | `#8d275d` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `magenta.900` | `--magenta-900` | `#762550` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `magenta.950` | `--magenta-950` | `#47102d` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |

### teal

Palette de base teal. Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `teal.50` | `--teal-50` | `#eefafd` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `teal.100` | `--teal-100` | `#d5f1f8` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `teal.200` | `--teal-200` | `#afe3f2` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `teal.300` | `--teal-300` | `#79cee7` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `teal.400` | `--teal-400` | `#42b2d7` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `teal.500` | `--teal-500` | `#1f92bb` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `teal.600` | `--teal-600` | `#1c759e` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `teal.700` | `--teal-700` | `#1e6080` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `teal.800` | `--teal-800` | `#215069` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `teal.900` | `--teal-900` | `#1f435a` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `teal.950` | `--teal-950` | `#0f2b3d` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |

### turquoise

Palette de base turquoise. Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `turquoise.50` | `--turquoise-50` | `#edfffd` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `turquoise.100` | `--turquoise-100` | `#c0fffc` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `turquoise.200` | `--turquoise-200` | `#81fffb` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `turquoise.300` | `--turquoise-300` | `#3afff9` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `turquoise.400` | `--turquoise-400` | `#00ffef` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `turquoise.500` | `--turquoise-500` | `#00e2d5` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `turquoise.600` | `--turquoise-600` | `#00b7b1` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `turquoise.700` | `--turquoise-700` | `#00918d` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `turquoise.800` | `--turquoise-800` | `#007271` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `turquoise.900` | `--turquoise-900` | `#045d5d` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `turquoise.950` | `--turquoise-950` | `#00373a` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |

### dark-grey

Gris sombres de base, socle des surfaces du thème sombre. Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `dark-grey.alpha.500A` | `--dark-grey-alpha-500-a` | `rgba(155, 180, 202, 0.5)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `dark-grey.alpha.400A` | `--dark-grey-alpha-400-a` | `rgba(191, 219, 248, 0.28)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `dark-grey.alpha.300A` | `--dark-grey-alpha-300-a` | `rgba(166, 197, 226, 0.16)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `dark-grey.alpha.200A` | `--dark-grey-alpha-200-a` | `rgba(161, 189, 217, 0.08)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `dark-grey.alpha.100A` | `--dark-grey-alpha-100-a` | `rgba(188, 214, 240, 0.04)` | = | Teinte translucide de la palette. Primitive à ne pas appliquer directement : passer par un token sémantique (surface.mask, blanket, background.inverted). |
| `dark-grey.solid.50` | `--dark-grey-solid-50` | `#18181a` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `dark-grey.solid.100` | `--dark-grey-solid-100` | `#1d1d1f` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `dark-grey.solid.200` | `--dark-grey-solid-200` | `#26272a` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `dark-grey.solid.300` | `--dark-grey-solid-300` | `#303134` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `dark-grey.solid.400` | `--dark-grey-solid-400` | `#3d3f43` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `dark-grey.solid.500` | `--dark-grey-solid-500` | `#63666b` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `dark-grey.solid.600` | `--dark-grey-solid-600` | `#7e8188` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `dark-grey.solid.700` | `--dark-grey-solid-700` | `#96999e` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `dark-grey.solid.800` | `--dark-grey-solid-800` | `#a9abaf` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `dark-grey.solid.900` | `--dark-grey-solid-900` | `#bfc1c4` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `dark-grey.solid.950` | `--dark-grey-solid-950` | `#cecfd2` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |

### blue-grey

Palette de base blue-grey. Primitive : passer par un token sémantique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `blue-grey.50` | `--blue-grey-50` | `#f5f7fa` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue-grey.100` | `--blue-grey-100` | `#eaedf4` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue-grey.200` | `--blue-grey-200` | `#d1d9e6` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue-grey.300` | `--blue-grey-300` | `#a8b9d1` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue-grey.400` | `--blue-grey-400` | `#7993b7` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue-grey.500` | `--blue-grey-500` | `#58759f` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue-grey.600` | `--blue-grey-600` | `#455d84` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue-grey.700` | `--blue-grey-700` | `#384b6c` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue-grey.800` | `--blue-grey-800` | `#32415a` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue-grey.900` | `--blue-grey-900` | `#2c374b` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |
| `blue-grey.950` | `--blue-grey-950` | `#1e2533` | = | Teinte de la palette de base. Primitive à ne pas appliquer directement : passer par un token de fond, de texte, de bordure ou d’icône. |

### comete

Palettes de marque Comète. Primitive : passer par un token comete ou brand.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `comete.blue.50` | `--comete-blue-50` | `#f0f8fe` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.blue.100` | `--comete-blue-100` | `#dceefd` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.blue.200` | `--comete-blue-200` | `#c1e3fc` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.blue.300` | `--comete-blue-300` | `#97d2f9` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.blue.400` | `--comete-blue-400` | `#66b8f4` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.blue.500` | `--comete-blue-500` | `#429aef` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.blue.600` | `--comete-blue-600` | `#2c7ee4` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.blue.700` | `--comete-blue-700` | `#2467d1` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.blue.800` | `--comete-blue-800` | `#2354aa` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.blue.900` | `--comete-blue-900` | `#224986` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.blue.950` | `--comete-blue-950` | `#1e3661` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.yellow.50` | `--comete-yellow-50` | `#fffeea` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.yellow.100` | `--comete-yellow-100` | `#fffcc5` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.yellow.200` | `--comete-yellow-200` | `#fffa86` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.yellow.300` | `--comete-yellow-300` | `#fff146` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.yellow.400` | `--comete-yellow-400` | `#ffe31c` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.yellow.500` | `--comete-yellow-500` | `#f8bf01` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.yellow.600` | `--comete-yellow-600` | `#e19800` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.yellow.700` | `--comete-yellow-700` | `#bb6c02` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.yellow.800` | `--comete-yellow-800` | `#975309` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.yellow.900` | `--comete-yellow-900` | `#7c440b` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |
| `comete.yellow.950` | `--comete-yellow-950` | `#482300` | = | Teinte de la palette de marque Comète. Primitive à ne pas appliquer directement : passer par un token comete ou brand. |

### Control

Dimensions partagées des contrôles interactifs (hauteur, rayon, marge, icône) par densité : compact, default, touch.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Control.Height.Compact` | `--control-height-compact` | `24px` | = | Hauteur des contrôles en densité compact. Exemples : Button, champ, Select. |
| `Control.Height.Default` | `--control-height-default` | `32px` | = | Hauteur des contrôles en densité default. Exemples : Button, champ, Select. |
| `Control.Height.Touch` | `--control-height-touch` | `48px` | = | Hauteur des contrôles en densité touch. Exemples : Button, champ, Select. |
| `Control.Radius.Compact` | `--control-radius-compact` | `4px` | = | Rayon des contrôles en densité compact. Exemples : Button, champ, Select. |
| `Control.Radius.Default` | `--control-radius-default` | `6px` | = | Rayon des contrôles en densité default. Exemples : Button, champ, Select. |
| `Control.Radius.Touch` | `--control-radius-touch` | `8px` | = | Rayon des contrôles en densité touch. Exemples : Button, champ, Select. |
| `Control.PaddingX.Compact` | `--control-padding-x-compact` | `4px` | = | Marge intérieure horizontale des contrôles en densité compact. Exemples : Button, champ, Select. |
| `Control.PaddingX.Default` | `--control-padding-x-default` | `8px` | = | Marge intérieure horizontale des contrôles en densité default. Exemples : Button, champ, Select. |
| `Control.PaddingX.Touch` | `--control-padding-x-touch` | `16px` | = | Marge intérieure horizontale des contrôles en densité touch. Exemples : Button, champ, Select. |
| `Control.Icon.Compact` | `--control-icon-compact` | `16px` | = | Taille d’icône des contrôles en densité compact. Exemples : Button, champ, Select. |
| `Control.Icon.Default` | `--control-icon-default` | `24px` | = | Taille d’icône des contrôles en densité default. Exemples : Button, champ, Select. |
| `Control.Icon.Touch` | `--control-icon-touch` | `32px` | = | Taille d’icône des contrôles en densité touch. Exemples : Button, champ, Select. |

### opacity

Opacités, dont celle de l’état désactivé.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `opacity.0` | `--opacity-0` | `0` | = | Pas de l’échelle d’opacité. Primitive : préférer opacity.disabled, opacity.overlay ou un token de composant. |
| `opacity.25` | `--opacity-25` | `0.25` | = | Pas de l’échelle d’opacité. Primitive : préférer opacity.disabled, opacity.overlay ou un token de composant. |
| `opacity.50` | `--opacity-50` | `0.5` | = | Pas de l’échelle d’opacité. Primitive : préférer opacity.disabled, opacity.overlay ou un token de composant. |
| `opacity.75` | `--opacity-75` | `0.75` | = | Pas de l’échelle d’opacité. Primitive : préférer opacity.disabled, opacity.overlay ou un token de composant. |
| `opacity.100` | `--opacity-100` | `1` | = | Pas de l’échelle d’opacité. Primitive : préférer opacity.disabled, opacity.overlay ou un token de composant. |
| `opacity.disabled` | `--opacity-disabled` | `0.38` | = | Opacité d’un élément désactivé, qui garde ses couleurs. Préférer le token opacity.disabled du composant s’il existe (button.opacity.disabled, avatar.opacity.disabled…). |
| `opacity.overlay` | `--opacity-overlay` | `0.5` | = | Opacité d’un calque de recouvrement. |

### Radius0

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Radius0` | `--radius0` | `0px` | = | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |

### Radius0125

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Radius0125` | `--radius0125` | `1px` | = | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |

### Radius025

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Radius025` | `--radius025` | `2px` | = | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |

### Radius0375

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Radius0375` | `--radius0375` | `3px` | = | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |

### Radius050

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Radius050` | `--radius050` | `4px` | = | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |

### Radius0625

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Radius0625` | `--radius0625` | `5px` | = | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |

### Radius075

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Radius075` | `--radius075` | `6px` | = | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |

### Radius100

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Radius100` | `--radius100` | `8px` | = | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |

### Radius125

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Radius125` | `--radius125` | `10px` | = | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |

### Radius150

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Radius150` | `--radius150` | `12px` | = | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |

### Radius200

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Radius200` | `--radius200` | `16px` | = | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |

### Radius300

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Radius300` | `--radius300` | `24px` | = | Rayon de l’échelle d’arrondis. Primitive : préférer un token de contrôle ou de composant. |

### RadiusRound

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `RadiusRound` | `--radius-round` | `1024px` | = | Arrondi complet, pour une forme de pilule ou de cercle. Exemples : Avatar, Badge, item du QuickActionsMenu. |

### shadow

Ombres élémentaires, portée (key) et ambiante, combinées par les élévations. Primitive : utiliser elevation.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `shadow.key.0` | `--shadow-key-0` | `0px 0px 0px 0px #00000000` | = | Ombre portée nette d’une élévation, combinée à l’ombre ambiante de même rang. Primitive : utiliser elevation.*. |
| `shadow.key.1` | `--shadow-key-1` | `0px 1px 2px 0px #1e36610d` | = | Ombre portée nette d’une élévation, combinée à l’ombre ambiante de même rang. Primitive : utiliser elevation.*. |
| `shadow.key.2` | `--shadow-key-2` | `0px 1px 2px 0px #1e366114` | = | Ombre portée nette d’une élévation, combinée à l’ombre ambiante de même rang. Primitive : utiliser elevation.*. |
| `shadow.key.3` | `--shadow-key-3` | `0px 1px 3px 0px #1e36611c` | = | Ombre portée nette d’une élévation, combinée à l’ombre ambiante de même rang. Primitive : utiliser elevation.*. |
| `shadow.key.4` | `--shadow-key-4` | `0px 2px 3px 0px #1e36611f` | = | Ombre portée nette d’une élévation, combinée à l’ombre ambiante de même rang. Primitive : utiliser elevation.*. |
| `shadow.key.5` | `--shadow-key-5` | `0px 2px 3px 0px #1e36611f` | = | Ombre portée nette d’une élévation, combinée à l’ombre ambiante de même rang. Primitive : utiliser elevation.*. |
| `shadow.key.6` | `--shadow-key-6` | `0px 4px 4px 0px #1e366124` | = | Ombre portée nette d’une élévation, combinée à l’ombre ambiante de même rang. Primitive : utiliser elevation.*. |
| `shadow.ambiant.0` | `--shadow-ambiant-0` | `0px 0px 0px 0px #00000000` | = | Ombre ambiante diffuse d’une élévation, combinée à l’ombre portée de même rang. Primitive : utiliser elevation.*. |
| `shadow.ambiant.1` | `--shadow-ambiant-1` | `0px 1px 3px 0px #1e36610d` | = | Ombre ambiante diffuse d’une élévation, combinée à l’ombre portée de même rang. Primitive : utiliser elevation.*. |
| `shadow.ambiant.2` | `--shadow-ambiant-2` | `0px 2px 6px 2px #1e366114` | = | Ombre ambiante diffuse d’une élévation, combinée à l’ombre portée de même rang. Primitive : utiliser elevation.*. |
| `shadow.ambiant.3` | `--shadow-ambiant-3` | `0px 4px 8px 3px #1e36611c` | = | Ombre ambiante diffuse d’une élévation, combinée à l’ombre portée de même rang. Primitive : utiliser elevation.*. |
| `shadow.ambiant.4` | `--shadow-ambiant-4` | `0px 6px 10px 4px #1e36611f` | = | Ombre ambiante diffuse d’une élévation, combinée à l’ombre portée de même rang. Primitive : utiliser elevation.*. |
| `shadow.ambiant.5` | `--shadow-ambiant-5` | `0px 6px 10px 4px #1e36611f` | = | Ombre ambiante diffuse d’une élévation, combinée à l’ombre portée de même rang. Primitive : utiliser elevation.*. |
| `shadow.ambiant.6` | `--shadow-ambiant-6` | `0px 8px 12px 6px #1e366124` | = | Ombre ambiante diffuse d’une élévation, combinée à l’ombre portée de même rang. Primitive : utiliser elevation.*. |

### elevation

Élévations, combinaison d’une ombre portée et d’une ombre ambiante. Dans Figma : styles d’effet elevation.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `elevation.none` | `--elevation-none` | `0px 0px 0px 0px #00000000, 0px 0px 0px 0px #00000000` | = | Aucune élévation, élément posé à plat sur la surface. |
| `elevation.xsmall` | `--elevation-xsmall` | `0px 1px 2px 0px #1e36610d, 0px 1px 3px 0px #1e36610d` | = | Élévation la plus légère, pour un élément à peine détaché. |
| `elevation.small` | `--elevation-small` | `0px 1px 2px 0px #1e366114, 0px 2px 6px 2px #1e366114` | = | Élévation légère. Exemple : Card au repos. |
| `elevation.medium` | `--elevation-medium` | `0px 1px 3px 0px #1e36611c, 0px 4px 8px 3px #1e36611c` | = | Élévation moyenne. Exemples : Card actionable survolée, item du QuickActionsMenu. |
| `elevation.large` | `--elevation-large` | `0px 2px 3px 0px #1e36611f, 0px 6px 10px 4px #1e36611f` | = | Élévation forte. Exemples : Popover, panneau de sélecteur. |
| `elevation.xlarge` | `--elevation-xlarge` | `0px 2px 3px 0px #1e36611f, 0px 6px 10px 4px #1e36611f` | = | Élévation très forte, pour un calque flottant. |
| `elevation.xxlarge` | `--elevation-xxlarge` | `0px 4px 4px 0px #1e366124, 0px 8px 12px 6px #1e366124` | = | Élévation maximale. Exemples : ModalDialog, Drawer. |

### Size0

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size0` | `--size0` | `0px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size0125

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size0125` | `--size0125` | `1px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size025

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size025` | `--size025` | `2px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size0375

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size0375` | `--size0375` | `3px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size050

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size050` | `--size050` | `4px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size0625

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size0625` | `--size0625` | `5px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size075

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size075` | `--size075` | `6px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size100

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size100` | `--size100` | `8px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size125

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size125` | `--size125` | `10px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size150

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size150` | `--size150` | `12px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size175

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size175` | `--size175` | `14px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size200

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size200` | `--size200` | `16px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size225

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size225` | `--size225` | `18px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size250

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size250` | `--size250` | `20px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size300

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size300` | `--size300` | `24px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size350

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size350` | `--size350` | `28px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size400

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size400` | `--size400` | `32px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size500

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size500` | `--size500` | `40px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size600

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size600` | `--size600` | `48px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size700

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size700` | `--size700` | `56px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size800

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size800` | `--size800` | `64px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size1000

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size1000` | `--size1000` | `80px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size1200

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size1200` | `--size1200` | `96px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size1600

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size1600` | `--size1600` | `128px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size3200

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size3200` | `--size3200` | `256px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size6400

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size6400` | `--size6400` | `512px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Size12800

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Size12800` | `--size12800` | `1024px` | = | Pas de l’échelle de tailles, base des espacements et des rayons. Primitive : préférer un token de contrôle ou de composant. |

### Space0

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space0` | `--space0` | `0px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space025

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space025` | `--space025` | `2px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space0375

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space0375` | `--space0375` | `3px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space050

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space050` | `--space050` | `4px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space075

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space075` | `--space075` | `6px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space100

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space100` | `--space100` | `8px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space150

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space150` | `--space150` | `12px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space200

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space200` | `--space200` | `16px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space125

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space125` | `--space125` | `10px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space250

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space250` | `--space250` | `20px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space300

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space300` | `--space300` | `24px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space350

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space350` | `--space350` | `28px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space400

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space400` | `--space400` | `32px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space500

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space500` | `--space500` | `40px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space600

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space600` | `--space600` | `48px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space700

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space700` | `--space700` | `56px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space800

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space800` | `--space800` | `64px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space1000

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space1000` | `--space1000` | `80px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space1200

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space1200` | `--space1200` | `96px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### Space1600

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `Space1600` | `--space1600` | `128px` | = | Pas de l’échelle d’espacement, pour les marges et les écarts entre éléments. Primitive : préférer un token de contrôle ou de composant. Pas pour une largeur ou une hauteur (utiliser l’échelle size). |

### font-family

Polices de l’interface et du code.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `font-family.code` | `--font-family-code` | `Noto Sans Mono` | = | Police à chasse fixe du code et des valeurs techniques. Exemple : Code. |
| `font-family.primary` | `--font-family-primary` | `Noto Sans` | = | Police de l’interface et du texte courant. Exemples : Text, Heading, Button. |
| `font-family.noto-sans` | `--font-family-noto-sans` | `Noto Sans` | = | Famille Noto Sans. Primitive : utiliser font-family.primary. |
| `font-family.noto-sans-mono` | `--font-family-noto-sans-mono` | `Noto Sans Mono` | = | Famille Noto Sans Mono. Primitive : utiliser font-family.code. |

### font-style

Styles de police, droit ou italique.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `font-style.italic` | `--font-style-italic` | `Italic` | = | Style italique, pour une citation ou un terme mis à part. |
| `font-style.normal` | `--font-style-normal` | `normal` | = | Style droit, par défaut. |

### font-weight

Graisses de police.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `font-weight.regular` | `--font-weight-regular` | `400` | = | Graisse du texte courant : paragraphes et textes des composants, qui contrastent ainsi avec les titres. |
| `font-weight.medium` | `--font-weight-medium` | `500` | = | Pour l’alignement avec l’iconographie. Utilisez cette épaisseur dans la plupart des composants et chaque fois que du texte peut être vu à côté des icônes linéaires. |
| `font-weight.semibold` | `--font-weight-semibold` | `600` | = | Pour les titres ou pour souligner certains chiffres (widgets de métriques) |
| `font-weight.bold` | `--font-weight-bold` | `700` | = | Graisse d’emphase, pour un texte à différencier ou à mettre en valeur. À utiliser avec parcimonie. |

### line-height

Hauteurs de ligne, échelles d’interface (ui) et d’affichage (hero).

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `line-height.ui.xxl` | `--line-height-ui-xxl` | `40px` | = | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `line-height.ui.xl` | `--line-height-ui-xl` | `32px` | = | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `line-height.ui.l` | `--line-height-ui-l` | `32px` | = | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `line-height.ui.m` | `--line-height-ui-m` | `24px` | = | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `line-height.ui.s` | `--line-height-ui-s` | `20px` | = | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `line-height.ui.xs` | `--line-height-ui-xs` | `18px` | = | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `line-height.ui.xxs` | `--line-height-ui-xxs` | `16px` | = | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `line-height.ui.xxxs` | `--line-height-ui-xxxs` | `14px` | = | Hauteur de ligne de l’échelle d’interface, à associer à la taille font-size.ui de même rang. |
| `line-height.hero.xxl` | `--line-height-hero-xxl` | `120px` | = | Hauteur de ligne de l’échelle d’affichage, à associer à la taille font-size.hero de même rang. |
| `line-height.hero.xl` | `--line-height-hero-xl` | `96px` | = | Hauteur de ligne de l’échelle d’affichage, à associer à la taille font-size.hero de même rang. |
| `line-height.hero.l` | `--line-height-hero-l` | `80px` | = | Hauteur de ligne de l’échelle d’affichage, à associer à la taille font-size.hero de même rang. |
| `line-height.hero.m` | `--line-height-hero-m` | `72px` | = | Hauteur de ligne de l’échelle d’affichage, à associer à la taille font-size.hero de même rang. |
| `line-height.hero.s` | `--line-height-hero-s` | `64px` | = | Hauteur de ligne de l’échelle d’affichage, à associer à la taille font-size.hero de même rang. |
| `line-height.hero.xs` | `--line-height-hero-xs` | `56px` | = | Hauteur de ligne de l’échelle d’affichage, à associer à la taille font-size.hero de même rang. |
| `line-height.hero.xxs` | `--line-height-hero-xxs` | `48px` | = | Hauteur de ligne de l’échelle d’affichage, à associer à la taille font-size.hero de même rang. |

### font-size

Tailles de texte, échelles d’interface (ui) et d’affichage (hero).

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `font-size.ui.xxl` | `--font-size-ui-xxl` | `32px` | = | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `font-size.ui.xl` | `--font-size-ui-xl` | `28px` | = | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `font-size.ui.l` | `--font-size-ui-l` | `24px` | = | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `font-size.ui.m` | `--font-size-ui-m` | `20px` | = | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `font-size.ui.s` | `--font-size-ui-s` | `16px` | = | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `font-size.ui.xs` | `--font-size-ui-xs` | `14px` | = | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `font-size.ui.xxs` | `--font-size-ui-xxs` | `12px` | = | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `font-size.ui.xxxs` | `--font-size-ui-xxxs` | `10px` | = | Taille de texte de l’échelle d’interface. Pour un titre d’affichage, utiliser font-size.hero.*. |
| `font-size.hero.xxl` | `--font-size-hero-xxl` | `96px` | = | Taille de texte d’affichage, pour les titres héros (composant Hero). Pour l’interface, utiliser font-size.ui.*. |
| `font-size.hero.xl` | `--font-size-hero-xl` | `80px` | = | Taille de texte d’affichage, pour les titres héros (composant Hero). Pour l’interface, utiliser font-size.ui.*. |
| `font-size.hero.l` | `--font-size-hero-l` | `72px` | = | Taille de texte d’affichage, pour les titres héros (composant Hero). Pour l’interface, utiliser font-size.ui.*. |
| `font-size.hero.m` | `--font-size-hero-m` | `64px` | = | Taille de texte d’affichage, pour les titres héros (composant Hero). Pour l’interface, utiliser font-size.ui.*. |
| `font-size.hero.s` | `--font-size-hero-s` | `56px` | = | Taille de texte d’affichage, pour les titres héros (composant Hero). Pour l’interface, utiliser font-size.ui.*. |
| `font-size.hero.xs` | `--font-size-hero-xs` | `48px` | = | Taille de texte d’affichage, pour les titres héros (composant Hero). Pour l’interface, utiliser font-size.ui.*. |
| `font-size.hero.xxs` | `--font-size-hero-xxs` | `40px` | = | Taille de texte d’affichage, pour les titres héros (composant Hero). Pour l’interface, utiliser font-size.ui.*. |

### letter-spacing

Interlettrages, resserrés pour les titres, élargis pour les petites capitales.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `letter-spacing.negative.tight` | `--letter-spacing-negative-tight` | `-0.5px` | = | Interlettrage resserré, pour le texte d’interface et les titres moyens. |
| `letter-spacing.negative.extra-tight` | `--letter-spacing-negative-extra-tight` | `-1px` | = | Interlettrage très resserré, pour les grands titres. |
| `letter-spacing.normal` | `--letter-spacing-normal` | `0px` | = | Interlettrage par défaut du texte courant. |
| `letter-spacing.positive.extra-wide` | `--letter-spacing-positive-extra-wide` | `0.5px` | = | Interlettrage très élargi, pour une surtitre ou un libellé en capitales. |
| `letter-spacing.positive.wide` | `--letter-spacing-positive-wide` | `0.2px` | = | Interlettrage élargi, pour un petit texte en capitales. |

### paragraph-spacing

Espaces entre paragraphes.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `paragraph-spacing.xxl` | `--paragraph-spacing-xxl` | `40px` | = | Espace entre deux paragraphes, de l’échelle d’espacement des paragraphes. |
| `paragraph-spacing.xl` | `--paragraph-spacing-xl` | `32px` | = | Espace entre deux paragraphes, de l’échelle d’espacement des paragraphes. |
| `paragraph-spacing.l` | `--paragraph-spacing-l` | `24px` | = | Espace entre deux paragraphes, de l’échelle d’espacement des paragraphes. |
| `paragraph-spacing.m` | `--paragraph-spacing-m` | `16px` | = | Espace entre deux paragraphes, de l’échelle d’espacement des paragraphes. |
| `paragraph-spacing.s` | `--paragraph-spacing-s` | `12px` | = | Espace entre deux paragraphes, de l’échelle d’espacement des paragraphes. |
| `paragraph-spacing.xs` | `--paragraph-spacing-xs` | `8px` | = | Espace entre deux paragraphes, de l’échelle d’espacement des paragraphes. |
| `paragraph-spacing.xxs` | `--paragraph-spacing-xxs` | `4px` | = | Espace entre deux paragraphes, de l’échelle d’espacement des paragraphes. |
| `paragraph-spacing.none` | `--paragraph-spacing-none` | `0px` | = | Aucun espace entre les paragraphes. |

### paragraph-indent

Retraits de première ligne.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `paragraph-indent.l` | `--paragraph-indent-l` | `32px` | = | Retrait de la première ligne d’un paragraphe. |
| `paragraph-indent.m` | `--paragraph-indent-m` | `24px` | = | Retrait de la première ligne d’un paragraphe. |
| `paragraph-indent.s` | `--paragraph-indent-s` | `16px` | = | Retrait de la première ligne d’un paragraphe. |
| `paragraph-indent.none` | `--paragraph-indent-none` | `0px` | = | Aucun retrait de première ligne. |

### z-index

Ordre d’empilement des calques, du flux de la page aux infobulles.

| Token | CSS | Clair | Sombre | Description |
|---|---|---|---|---|
| `z-index.hide` | `--z-index-hide` | `-1` | = | Sous le flux, pour masquer un élément derrière la page. |
| `z-index.base` | `--z-index-base` | `0` | = | Niveau de la page, sans superposition. |
| `z-index.raised` | `--z-index-raised` | `1` | = | Juste au-dessus de la page, pour un élément en relief. |
| `z-index.dropdown` | `--z-index-dropdown` | `100` | = | Menus et listes déroulantes. Exemples : Menu, Select. |
| `z-index.sticky` | `--z-index-sticky` | `200` | = | Éléments collants au défilement. Exemples : en-tête de Table, PageBar. |
| `z-index.overlay` | `--z-index-overlay` | `300` | = | Voile plein écran. Exemple : Blanket. |
| `z-index.modal` | `--z-index-modal` | `400` | = | Couches modales. Exemples : ModalDialog, Drawer. |
| `z-index.popover` | `--z-index-popover` | `500` | = | Popover posé au-dessus d’une couche modale. |
| `z-index.toast` | `--z-index-toast` | `600` | = | Notifications éphémères. Exemple : Snackbar. |
| `z-index.tooltip` | `--z-index-tooltip` | `700` | = | Infobulles, au-dessus de tout. |

## Contrastes (828 paires, 173 sous le seuil)

Paires déclarées dans `$extensions["fr.aexae.comete"].pairs` des fonds, calculées pour l’état par défaut et les états hovered et pressed. Seuil : 4,5 pour un texte, 3 pour une icône ou une bordure. ✗ : sous le seuil.

| Fond | Posé dessus | Seuil | Clair | Sombre |
|---|---|---|---|---|
| `background.neutral.subtlest.default` | `text.neutral.boldest.default` | 4,5 | 13,65 | 9,98 |
| `background.neutral.subtlest.hovered` | `text.neutral.boldest.default` | 4,5 | 12,34 | 8,59 |
| `background.neutral.subtlest.pressed` | `text.neutral.boldest.default` | 4,5 | 10,67 | 6,97 |
| `background.neutral.subtlest.default` | `icon.neutral.bold` | 3 | 6,97 | 9,03 |
| `background.neutral.subtlest.hovered` | `icon.neutral.bold` | 3 | 6,31 | 7,77 |
| `background.neutral.subtlest.pressed` | `icon.neutral.bold` | 3 | 5,45 | 6,31 |
| `background.neutral.subtle.default` | `text.neutral.boldest.default` | 4,5 | 12,34 | 8,59 |
| `background.neutral.subtle.hovered` | `text.neutral.boldest.default` | 4,5 | 10,67 | 6,97 |
| `background.neutral.subtle.pressed` | `text.neutral.boldest.default` | 4,5 | 7,88 | 5,25 |
| `background.neutral.subtle.default` | `icon.neutral.bold` | 3 | 6,31 | 7,77 |
| `background.neutral.subtle.hovered` | `icon.neutral.bold` | 3 | 5,45 | 6,31 |
| `background.neutral.subtle.pressed` | `icon.neutral.bold` | 3 | 4,02 | 4,74 |
| `background.neutral.bold.default` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 7,42 | 5,58 |
| `background.neutral.bold.hovered` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 9,14 | 3,94 ✗ |
| `background.neutral.bold.pressed` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 10,62 | 2,76 ✗ |
| `background.neutral.bold.default` | `icon.on-dark-surface` | 3 | 7,42 | 5,58 |
| `background.neutral.bold.hovered` | `icon.on-dark-surface` | 3 | 9,14 | 3,94 |
| `background.neutral.bold.pressed` | `icon.on-dark-surface` | 3 | 10,62 | 2,76 ✗ |
| `background.neutral.boldest.default` | `text.inverted.boldest.default` | 4,5 | 9,14 | 10,67 |
| `background.neutral.boldest.hovered` | `text.inverted.boldest.default` | 4,5 | 10,62 | 12,34 |
| `background.neutral.boldest.pressed` | `text.inverted.boldest.default` | 4,5 | 14,52 | 13,65 |
| `background.neutral.boldest.default` | `icon.inverted` | 3 | 8,59 | 7,81 |
| `background.neutral.boldest.hovered` | `icon.inverted` | 3 | 9,98 | 9,03 |
| `background.neutral.boldest.pressed` | `icon.inverted` | 3 | 13,65 | 9,98 |
| `background.comete.primary.subtlest.default` | `text.comete.primary.bold.default` | 4,5 | 4,49 ✗ | 4,11 ✗ |
| `background.comete.primary.subtlest.hovered` | `text.comete.primary.bold.default` | 4,5 | 3,98 ✗ | 3,33 ✗ |
| `background.comete.primary.subtlest.pressed` | `text.comete.primary.bold.default` | 4,5 | 3,28 ✗ | 2,47 ✗ |
| `background.comete.primary.subtlest.default` | `text.neutral.boldest.default` | 4,5 | 12,23 | 8,34 |
| `background.comete.primary.subtlest.hovered` | `text.neutral.boldest.default` | 4,5 | 10,83 | 6,76 |
| `background.comete.primary.subtlest.pressed` | `text.neutral.boldest.default` | 4,5 | 8,92 | 5,01 |
| `background.comete.primary.subtlest.default` | `icon.comete.primary` | 3 | 6,06 | 6,62 |
| `background.comete.primary.subtlest.hovered` | `icon.comete.primary` | 3 | 5,36 | 5,36 |
| `background.comete.primary.subtlest.pressed` | `icon.comete.primary` | 3 | 4,42 | 3,98 |
| `background.comete.primary.subtle.default` | `text.comete.primary.boldest.default` | 4,5 | 5,36 | 4,42 ✗ |
| `background.comete.primary.subtle.hovered` | `text.comete.primary.boldest.default` | 4,5 | 4,42 ✗ | 3,28 ✗ |
| `background.comete.primary.subtle.pressed` | `text.comete.primary.boldest.default` | 4,5 | 3,33 ✗ | 2,48 ✗ |
| `background.comete.primary.subtle.default` | `text.neutral.boldest.default` | 4,5 | 10,83 | 6,76 |
| `background.comete.primary.subtle.hovered` | `text.neutral.boldest.default` | 4,5 | 8,92 | 5,01 |
| `background.comete.primary.subtle.pressed` | `text.neutral.boldest.default` | 4,5 | 6,73 | 3,79 ✗ |
| `background.comete.primary.subtle.default` | `icon.comete.primary` | 3 | 5,36 | 5,36 |
| `background.comete.primary.subtle.hovered` | `icon.comete.primary` | 3 | 4,42 | 3,98 |
| `background.comete.primary.subtle.pressed` | `icon.comete.primary` | 3 | 3,33 | 3,00 |
| `background.comete.primary.bold.default` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 5,34 | 5,34 |
| `background.comete.primary.bold.hovered` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 7,19 | 4,03 ✗ |
| `background.comete.primary.bold.pressed` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 8,88 | 2,96 ✗ |
| `background.comete.primary.bold.default` | `icon.on-dark-surface` | 3 | 5,34 | 5,34 |
| `background.comete.primary.bold.hovered` | `icon.on-dark-surface` | 3 | 7,19 | 4,03 |
| `background.comete.primary.bold.pressed` | `icon.on-dark-surface` | 3 | 8,88 | 2,96 ✗ |
| `background.comete.primary.boldest.default` | `text.inverted.boldest.default` | 4,5 | 7,19 | 10,83 |
| `background.comete.primary.boldest.hovered` | `text.inverted.boldest.default` | 4,5 | 8,88 | 12,23 |
| `background.comete.primary.boldest.pressed` | `text.inverted.boldest.default` | 4,5 | 11,96 | 13,53 |
| `background.comete.primary.boldest.default` | `icon.inverted` | 3 | 6,76 | 7,92 |
| `background.comete.primary.boldest.hovered` | `icon.inverted` | 3 | 8,34 | 8,95 |
| `background.comete.primary.boldest.pressed` | `icon.inverted` | 3 | 11,24 | 9,90 |
| `background.comete.secondary.subtlest.default` | `text.comete.secondary.bold.default` | 4,5 | 5,80 | 11,82 |
| `background.comete.secondary.subtlest.hovered` | `text.comete.secondary.bold.default` | 4,5 | 5,62 | 6,67 |
| `background.comete.secondary.subtlest.pressed` | `text.comete.secondary.bold.default` | 4,5 | 5,42 | 5,04 |
| `background.comete.secondary.subtlest.default` | `text.neutral.boldest.default` | 4,5 | 14,26 | 13,02 |
| `background.comete.secondary.subtlest.hovered` | `text.neutral.boldest.default` | 4,5 | 13,82 | 7,34 |
| `background.comete.secondary.subtlest.pressed` | `text.neutral.boldest.default` | 4,5 | 13,32 | 5,55 |
| `background.comete.secondary.subtlest.default` | `icon.comete.secondary` | 3 | 1,66 ✗ | 8,21 |
| `background.comete.secondary.subtlest.hovered` | `icon.comete.secondary` | 3 | 1,61 ✗ | 4,63 |
| `background.comete.secondary.subtlest.pressed` | `icon.comete.secondary` | 3 | 1,55 ✗ | 3,50 |
| `background.comete.secondary.subtle.default` | `text.neutral.boldest.default` | 4,5 | 13,82 | 7,34 |
| `background.comete.secondary.subtle.hovered` | `text.neutral.boldest.default` | 4,5 | 13,32 | 5,55 |
| `background.comete.secondary.subtle.pressed` | `text.neutral.boldest.default` | 4,5 | 12,39 | 3,75 ✗ |
| `background.comete.secondary.subtle.default` | `icon.comete.secondary` | 3 | 1,61 ✗ | 4,63 |
| `background.comete.secondary.subtle.hovered` | `icon.comete.secondary` | 3 | 1,55 ✗ | 3,50 |
| `background.comete.secondary.subtle.pressed` | `icon.comete.secondary` | 3 | 1,44 ✗ | 2,37 ✗ |
| `background.comete.secondary.bold.default` | `text.on-light-surface.neutral.boldest.default` | 4,5 | 8,60 | 8,60 |
| `background.comete.secondary.bold.hovered` | `text.on-light-surface.neutral.boldest.default` | 4,5 | 6,01 | 11,24 |
| `background.comete.secondary.bold.pressed` | `text.on-light-surface.neutral.boldest.default` | 4,5 | 3,64 ✗ | 12,39 |
| `background.comete.secondary.bold.default` | `icon.on-light-surface` | 3 | 8,60 | 8,60 |
| `background.comete.secondary.bold.hovered` | `icon.on-light-surface` | 3 | 6,01 | 11,24 |
| `background.comete.secondary.bold.pressed` | `icon.on-light-surface` | 3 | 3,64 | 12,39 |
| `background.brand.subtlest.default` | `text.brand.bold.default` | 4,5 | 4,49 ✗ | 4,11 ✗ |
| `background.brand.subtlest.hovered` | `text.brand.bold.default` | 4,5 | 3,98 ✗ | 3,33 ✗ |
| `background.brand.subtlest.pressed` | `text.brand.bold.default` | 4,5 | 3,28 ✗ | 2,47 ✗ |
| `background.brand.subtlest.default` | `text.neutral.boldest.default` | 4,5 | 12,23 | 8,34 |
| `background.brand.subtlest.hovered` | `text.neutral.boldest.default` | 4,5 | 10,83 | 6,76 |
| `background.brand.subtlest.pressed` | `text.neutral.boldest.default` | 4,5 | 8,92 | 5,01 |
| `background.brand.subtlest.default` | `icon.brand` | 3 | 6,06 | 6,62 |
| `background.brand.subtlest.hovered` | `icon.brand` | 3 | 5,36 | 5,36 |
| `background.brand.subtlest.pressed` | `icon.brand` | 3 | 4,42 | 3,98 |
| `background.brand.subtle.default` | `text.brand.boldest.default` | 4,5 | 5,36 | 5,36 |
| `background.brand.subtle.hovered` | `text.brand.boldest.default` | 4,5 | 4,42 ✗ | 3,98 ✗ |
| `background.brand.subtle.pressed` | `text.brand.boldest.default` | 4,5 | 3,33 ✗ | 3,00 ✗ |
| `background.brand.subtle.default` | `text.neutral.boldest.default` | 4,5 | 10,83 | 6,76 |
| `background.brand.subtle.hovered` | `text.neutral.boldest.default` | 4,5 | 8,92 | 5,01 |
| `background.brand.subtle.pressed` | `text.neutral.boldest.default` | 4,5 | 6,73 | 3,79 ✗ |
| `background.brand.subtle.default` | `icon.brand` | 3 | 5,36 | 5,36 |
| `background.brand.subtle.hovered` | `icon.brand` | 3 | 4,42 | 3,98 |
| `background.brand.subtle.pressed` | `icon.brand` | 3 | 3,33 | 3,00 |
| `background.brand.bold.default` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 5,34 | 5,34 |
| `background.brand.bold.hovered` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 7,19 | 4,03 ✗ |
| `background.brand.bold.pressed` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 8,88 | 2,96 ✗ |
| `background.brand.bold.default` | `icon.on-dark-surface` | 3 | 5,34 | 5,34 |
| `background.brand.bold.hovered` | `icon.on-dark-surface` | 3 | 7,19 | 4,03 |
| `background.brand.bold.pressed` | `icon.on-dark-surface` | 3 | 8,88 | 2,96 ✗ |
| `background.brand.boldest.default` | `text.inverted.boldest.default` | 4,5 | 7,19 | 10,83 |
| `background.brand.boldest.hovered` | `text.inverted.boldest.default` | 4,5 | 8,88 | 12,23 |
| `background.brand.boldest.pressed` | `text.inverted.boldest.default` | 4,5 | 11,96 | 13,53 |
| `background.brand.boldest.default` | `icon.inverted` | 3 | 6,76 | 7,92 |
| `background.brand.boldest.hovered` | `icon.inverted` | 3 | 8,34 | 8,95 |
| `background.brand.boldest.pressed` | `icon.inverted` | 3 | 11,24 | 9,90 |
| `background.selected.subtle.default` | `text.selected.default` | 4,5 | 6,06 | 8,92 |
| `background.selected.subtle.hovered` | `text.selected.default` | 4,5 | 5,36 | 6,62 |
| `background.selected.subtle.pressed` | `text.selected.default` | 4,5 | 4,42 ✗ | 5,36 |
| `background.selected.subtle.default` | `icon.selected` | 3 | 3,39 | 7,35 |
| `background.selected.subtle.hovered` | `icon.selected` | 3 | 3,00 | 5,45 |
| `background.selected.subtle.pressed` | `icon.selected` | 3 | 2,48 ✗ | 4,42 |
| `background.selected.bold.default` | `text.inverted.boldest.default` | 4,5 | 7,19 | 10,83 |
| `background.selected.bold.hovered` | `text.inverted.boldest.default` | 4,5 | 8,88 | 12,23 |
| `background.selected.bold.pressed` | `text.inverted.boldest.default` | 4,5 | 11,96 | 13,53 |
| `background.selected.bold.default` | `icon.inverted` | 3 | 6,76 | 7,92 |
| `background.selected.bold.hovered` | `icon.inverted` | 3 | 8,34 | 8,95 |
| `background.selected.bold.pressed` | `icon.inverted` | 3 | 11,24 | 9,90 |
| `background.success.subtlest.default` | `text.success.bold.default` | 4,5 | 4,90 | 7,98 |
| `background.success.subtlest.hovered` | `text.success.bold.default` | 4,5 | 4,38 ✗ | 4,93 |
| `background.success.subtlest.pressed` | `text.success.bold.default` | 4,5 | 3,72 ✗ | 4,01 ✗ |
| `background.success.subtlest.default` | `text.neutral.boldest.default` | 4,5 | 12,85 | 13,90 |
| `background.success.subtlest.hovered` | `text.neutral.boldest.default` | 4,5 | 11,49 | 8,59 |
| `background.success.subtlest.pressed` | `text.neutral.boldest.default` | 4,5 | 9,75 | 6,99 |
| `background.success.subtlest.default` | `icon.success` | 3 | 4,90 | 7,98 |
| `background.success.subtlest.hovered` | `icon.success` | 3 | 4,38 | 4,93 |
| `background.success.subtlest.pressed` | `icon.success` | 3 | 3,72 | 4,01 |
| `background.success.subtle.default` | `text.success.boldest.default` | 4,5 | 5,88 | 4,99 |
| `background.success.subtle.hovered` | `text.success.boldest.default` | 4,5 | 4,99 | 3,72 ✗ |
| `background.success.subtle.pressed` | `text.success.boldest.default` | 4,5 | 4,01 ✗ | 2,41 ✗ |
| `background.success.subtle.default` | `icon.success` | 3 | 4,38 | 4,01 |
| `background.success.subtle.hovered` | `icon.success` | 3 | 3,72 | 2,99 ✗ |
| `background.success.subtle.pressed` | `icon.success` | 3 | 2,99 ✗ | 1,93 ✗ |
| `background.success.bold.default` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 5,54 | 5,54 |
| `background.success.bold.hovered` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 7,43 | 3,59 ✗ |
| `background.success.bold.pressed` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 9,14 | 2,41 ✗ |
| `background.success.bold.default` | `icon.on-dark-surface` | 3 | 5,54 | 5,54 |
| `background.success.bold.hovered` | `icon.on-dark-surface` | 3 | 7,43 | 3,59 |
| `background.success.bold.pressed` | `icon.on-dark-surface` | 3 | 9,14 | 2,41 ✗ |
| `background.success.boldest.default` | `text.inverted.boldest.default` | 4,5 | 7,43 | 11,49 |
| `background.success.boldest.hovered` | `text.inverted.boldest.default` | 4,5 | 9,14 | 12,85 |
| `background.success.boldest.pressed` | `text.inverted.boldest.default` | 4,5 | 14,79 | 13,84 |
| `background.success.boldest.default` | `icon.inverted` | 3 | 6,99 | 8,40 |
| `background.success.boldest.hovered` | `icon.inverted` | 3 | 8,59 | 9,40 |
| `background.success.boldest.pressed` | `icon.inverted` | 3 | 13,90 | 10,12 |
| `background.warning.subtlest.default` | `text.warning.bold.default` | 4,5 | 3,70 ✗ | 8,46 |
| `background.warning.subtlest.hovered` | `text.warning.bold.default` | 4,5 | 3,31 ✗ | 4,57 |
| `background.warning.subtlest.pressed` | `text.warning.bold.default` | 4,5 | 2,88 ✗ | 3,45 ✗ |
| `background.warning.subtlest.default` | `text.neutral.boldest.default` | 4,5 | 13,40 | 13,66 |
| `background.warning.subtlest.hovered` | `text.neutral.boldest.default` | 4,5 | 12,01 | 7,38 |
| `background.warning.subtlest.pressed` | `text.neutral.boldest.default` | 4,5 | 10,45 | 5,58 |
| `background.warning.subtlest.default` | `icon.warning` | 3 | 5,48 | 10,46 |
| `background.warning.subtlest.hovered` | `icon.warning` | 3 | 4,91 | 5,65 |
| `background.warning.subtlest.pressed` | `icon.warning` | 3 | 4,27 | 4,27 |
| `background.warning.subtle.default` | `text.warning.boldest.default` | 4,5 | 4,91 | 4,27 ✗ |
| `background.warning.subtle.hovered` | `text.warning.boldest.default` | 4,5 | 4,27 ✗ | 2,88 ✗ |
| `background.warning.subtle.pressed` | `text.warning.boldest.default` | 4,5 | 3,45 ✗ | 1,78 ✗ |
| `background.warning.subtle.default` | `icon.warning` | 3 | 4,91 | 4,27 |
| `background.warning.subtle.hovered` | `icon.warning` | 3 | 4,27 | 2,88 ✗ |
| `background.warning.subtle.pressed` | `icon.warning` | 3 | 3,45 | 1,78 ✗ |
| `background.warning.bold.default` | `text.on-light-surface.neutral.boldest.default` | 4,5 | 8,44 | 8,44 |
| `background.warning.bold.hovered` | `text.on-light-surface.neutral.boldest.default` | 4,5 | 7,04 | 10,45 |
| `background.warning.bold.pressed` | `text.on-light-surface.neutral.boldest.default` | 4,5 | 5,88 | 12,01 |
| `background.warning.bold.default` | `icon.on-light-surface` | 3 | 8,44 | 8,44 |
| `background.warning.bold.hovered` | `icon.on-light-surface` | 3 | 7,04 | 10,45 |
| `background.warning.bold.pressed` | `icon.on-light-surface` | 3 | 5,88 | 12,01 |
| `background.warning.boldest.default` | `text.inverted.boldest.default` | 4,5 | 5,93 | 12,01 |
| `background.warning.boldest.hovered` | `text.inverted.boldest.default` | 4,5 | 7,85 | 13,40 |
| `background.warning.boldest.pressed` | `text.inverted.boldest.default` | 4,5 | 14,54 | 14,02 |
| `background.warning.boldest.default` | `icon.inverted` | 3 | 5,58 | 8,79 |
| `background.warning.boldest.hovered` | `icon.inverted` | 3 | 7,38 | 9,81 |
| `background.warning.boldest.pressed` | `icon.inverted` | 3 | 13,66 | 10,26 |
| `background.critical.subtlest.default` | `text.critical.bold.default` | 4,5 | 5,15 | 6,03 |
| `background.critical.subtlest.hovered` | `text.critical.bold.default` | 4,5 | 4,32 ✗ | 3,57 ✗ |
| `background.critical.subtlest.pressed` | `text.critical.bold.default` | 4,5 | 3,29 ✗ | 2,94 ✗ |
| `background.critical.subtlest.default` | `text.neutral.boldest.default` | 4,5 | 11,83 | 15,78 |
| `background.critical.subtlest.hovered` | `text.neutral.boldest.default` | 4,5 | 9,92 | 9,35 |
| `background.critical.subtlest.pressed` | `text.neutral.boldest.default` | 4,5 | 7,57 | 7,68 |
| `background.critical.subtlest.default` | `icon.critical` | 3 | 3,85 | 8,75 |
| `background.critical.subtlest.hovered` | `icon.critical` | 3 | 3,23 | 5,18 |
| `background.critical.subtlest.pressed` | `icon.critical` | 3 | 2,46 ✗ | 4,26 |
| `background.critical.subtle.default` | `text.critical.boldest.default` | 4,5 | 5,59 | 5,59 |
| `background.critical.subtle.hovered` | `text.critical.boldest.default` | 4,5 | 4,26 ✗ | 4,32 ✗ |
| `background.critical.subtle.pressed` | `text.critical.boldest.default` | 4,5 | 2,94 ✗ | 3,23 ✗ |
| `background.critical.subtle.default` | `icon.critical` | 3 | 3,23 | 4,26 |
| `background.critical.subtle.hovered` | `icon.critical` | 3 | 2,46 ✗ | 3,29 |
| `background.critical.subtle.pressed` | `icon.critical` | 3 | 1,70 ✗ | 2,46 ✗ |
| `background.critical.bold.default` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 4,73 | 4,73 |
| `background.critical.bold.hovered` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 6,32 | 3,71 ✗ |
| `background.critical.bold.pressed` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 8,18 | 2,78 ✗ |
| `background.critical.bold.default` | `icon.on-dark-surface` | 3 | 4,73 | 4,73 |
| `background.critical.bold.hovered` | `icon.on-dark-surface` | 3 | 6,32 | 3,71 |
| `background.critical.bold.pressed` | `icon.on-dark-surface` | 3 | 8,18 | 2,78 ✗ |
| `background.critical.boldest.default` | `text.inverted.boldest.default` | 4,5 | 8,18 | 9,92 |
| `background.critical.boldest.hovered` | `text.inverted.boldest.default` | 4,5 | 9,94 | 11,83 |
| `background.critical.boldest.pressed` | `text.inverted.boldest.default` | 4,5 | 16,79 | 13,27 |
| `background.critical.boldest.default` | `icon.inverted` | 3 | 7,68 | 7,26 |
| `background.critical.boldest.hovered` | `icon.inverted` | 3 | 9,35 | 8,65 |
| `background.critical.boldest.pressed` | `icon.inverted` | 3 | 15,78 | 9,71 |
| `background.information.subtlest.default` | `text.information.bold.default` | 4,5 | 5,48 | 5,82 |
| `background.information.subtlest.hovered` | `text.information.bold.default` | 4,5 | 4,66 | 4,36 ✗ |
| `background.information.subtlest.pressed` | `text.information.bold.default` | 4,5 | 3,60 ✗ | 3,45 ✗ |
| `background.information.subtlest.default` | `text.neutral.boldest.default` | 4,5 | 12,52 | 12,57 |
| `background.information.subtlest.hovered` | `text.neutral.boldest.default` | 4,5 | 10,63 | 9,41 |
| `background.information.subtlest.pressed` | `text.neutral.boldest.default` | 4,5 | 8,21 | 7,46 |
| `background.information.subtlest.default` | `icon.information` | 3 | 3,95 | 7,57 |
| `background.information.subtlest.hovered` | `icon.information` | 3 | 3,35 | 5,66 |
| `background.information.subtlest.pressed` | `icon.information` | 3 | 2,59 ✗ | 4,49 |
| `background.information.subtle.default` | `text.information.boldest.default` | 4,5 | 5,81 | 4,49 ✗ |
| `background.information.subtle.hovered` | `text.information.boldest.default` | 4,5 | 4,49 ✗ | 3,60 ✗ |
| `background.information.subtle.pressed` | `text.information.boldest.default` | 4,5 | 3,45 ✗ | 2,59 ✗ |
| `background.information.subtle.default` | `icon.information` | 3 | 3,35 | 4,49 |
| `background.information.subtle.hovered` | `icon.information` | 3 | 2,59 ✗ | 3,60 |
| `background.information.subtle.pressed` | `icon.information` | 3 | 1,99 ✗ | 2,59 ✗ |
| `background.information.bold.default` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 4,58 | 4,58 |
| `background.information.bold.hovered` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 6,36 | 2,95 ✗ |
| `background.information.bold.pressed` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 7,94 | 2,30 ✗ |
| `background.information.bold.default` | `icon.on-dark-surface` | 3 | 4,58 | 4,58 |
| `background.information.bold.hovered` | `icon.on-dark-surface` | 3 | 6,36 | 2,95 ✗ |
| `background.information.bold.pressed` | `icon.on-dark-surface` | 3 | 7,94 | 2,30 ✗ |
| `background.information.boldest.default` | `text.inverted.boldest.default` | 4,5 | 7,94 | 10,63 |
| `background.information.boldest.hovered` | `text.inverted.boldest.default` | 4,5 | 10,01 | 12,52 |
| `background.information.boldest.pressed` | `text.inverted.boldest.default` | 4,5 | 13,38 | 13,51 |
| `background.information.boldest.default` | `icon.inverted` | 3 | 7,46 | 7,78 |
| `background.information.boldest.hovered` | `icon.inverted` | 3 | 9,41 | 9,16 |
| `background.information.boldest.pressed` | `icon.inverted` | 3 | 12,57 | 9,88 |
| `background.accent.purple.subtlest.default` | `text.accent.purple.bold.default` | 4,5 | 5,43 | 5,51 |
| `background.accent.purple.subtlest.hovered` | `text.accent.purple.bold.default` | 4,5 | 4,54 | 3,63 ✗ |
| `background.accent.purple.subtlest.pressed` | `text.accent.purple.bold.default` | 4,5 | 3,47 ✗ | 3,03 ✗ |
| `background.accent.purple.subtlest.default` | `text.neutral.boldest.default` | 4,5 | 11,95 | 13,85 |
| `background.accent.purple.subtlest.hovered` | `text.neutral.boldest.default` | 4,5 | 9,98 | 9,12 |
| `background.accent.purple.subtlest.pressed` | `text.neutral.boldest.default` | 4,5 | 7,63 | 7,62 |
| `background.accent.purple.subtlest.default` | `icon.accent.purple` | 3 | 4,27 | 7,74 |
| `background.accent.purple.subtlest.hovered` | `icon.accent.purple` | 3 | 3,57 | 5,10 |
| `background.accent.purple.subtlest.pressed` | `icon.accent.purple` | 3 | 2,73 ✗ | 4,26 |
| `background.accent.purple.subtle.default` | `text.accent.purple.boldest.default` | 4,5 | 5,57 | 4,26 ✗ |
| `background.accent.purple.subtle.hovered` | `text.accent.purple.boldest.default` | 4,5 | 4,26 ✗ | 3,47 ✗ |
| `background.accent.purple.subtle.pressed` | `text.accent.purple.boldest.default` | 4,5 | 3,03 ✗ | 2,73 ✗ |
| `background.accent.purple.subtle.default` | `icon.accent.purple` | 3 | 3,57 | 4,26 |
| `background.accent.purple.subtle.hovered` | `icon.accent.purple` | 3 | 2,73 ✗ | 3,47 |
| `background.accent.purple.subtle.pressed` | `icon.accent.purple` | 3 | 1,94 ✗ | 2,73 ✗ |
| `background.accent.purple.bold.default` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 5,19 | 5,19 |
| `background.accent.purple.bold.hovered` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 6,60 | 3,97 ✗ |
| `background.accent.purple.bold.pressed` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 9,71 | 2,67 ✗ |
| `background.accent.purple.bold.default` | `icon.on-dark-surface` | 3 | 5,19 | 5,19 |
| `background.accent.purple.bold.hovered` | `icon.on-dark-surface` | 3 | 6,60 | 3,97 |
| `background.accent.purple.bold.pressed` | `icon.on-dark-surface` | 3 | 9,71 | 2,67 ✗ |
| `background.accent.purple.boldest.default` | `text.inverted.boldest.default` | 4,5 | 8,10 | 9,98 |
| `background.accent.purple.boldest.hovered` | `text.inverted.boldest.default` | 4,5 | 9,71 | 11,95 |
| `background.accent.purple.boldest.pressed` | `text.inverted.boldest.default` | 4,5 | 14,73 | 12,94 |
| `background.accent.purple.boldest.default` | `icon.inverted` | 3 | 7,62 | 7,30 |
| `background.accent.purple.boldest.hovered` | `icon.inverted` | 3 | 9,12 | 8,74 |
| `background.accent.purple.boldest.pressed` | `icon.inverted` | 3 | 13,85 | 9,47 |
| `background.accent.teal.subtlest.default` | `text.accent.teal.bold.default` | 4,5 | 5,84 | 5,99 |
| `background.accent.teal.subtlest.hovered` | `text.accent.teal.bold.default` | 4,5 | 4,96 | 4,27 ✗ |
| `background.accent.teal.subtlest.pressed` | `text.accent.teal.bold.default` | 4,5 | 3,88 ✗ | 3,55 ✗ |
| `background.accent.teal.subtlest.default` | `text.neutral.boldest.default` | 4,5 | 12,29 | 13,77 |
| `background.accent.teal.subtlest.hovered` | `text.neutral.boldest.default` | 4,5 | 10,44 | 9,83 |
| `background.accent.teal.subtlest.pressed` | `text.neutral.boldest.default` | 4,5 | 8,16 | 8,17 |
| `background.accent.teal.subtlest.default` | `icon.accent.teal` | 3 | 4,35 | 8,23 |
| `background.accent.teal.subtlest.hovered` | `icon.accent.teal` | 3 | 3,69 | 5,87 |
| `background.accent.teal.subtlest.pressed` | `icon.accent.teal` | 3 | 2,89 ✗ | 4,88 |
| `background.accent.teal.subtle.default` | `text.accent.teal.boldest.default` | 4,5 | 6,25 | 4,88 |
| `background.accent.teal.subtle.hovered` | `text.accent.teal.boldest.default` | 4,5 | 4,88 | 3,88 ✗ |
| `background.accent.teal.subtle.pressed` | `text.accent.teal.boldest.default` | 4,5 | 3,55 ✗ | 2,89 ✗ |
| `background.accent.teal.subtle.default` | `icon.accent.teal` | 3 | 3,69 | 4,88 |
| `background.accent.teal.subtle.hovered` | `icon.accent.teal` | 3 | 2,89 ✗ | 3,88 |
| `background.accent.teal.subtle.pressed` | `icon.accent.teal` | 3 | 2,10 ✗ | 2,89 ✗ |
| `background.accent.teal.bold.default` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 5,14 | 5,14 |
| `background.accent.teal.bold.hovered` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 6,91 | 3,57 ✗ |
| `background.accent.teal.bold.pressed` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 8,69 | 2,45 ✗ |
| `background.accent.teal.bold.default` | `icon.on-dark-surface` | 3 | 5,14 | 5,14 |
| `background.accent.teal.bold.hovered` | `icon.on-dark-surface` | 3 | 6,91 | 3,57 |
| `background.accent.teal.bold.pressed` | `icon.on-dark-surface` | 3 | 8,69 | 2,45 ✗ |
| `background.accent.teal.boldest.default` | `text.inverted.boldest.default` | 4,5 | 8,69 | 10,44 |
| `background.accent.teal.boldest.hovered` | `text.inverted.boldest.default` | 4,5 | 10,45 | 12,29 |
| `background.accent.teal.boldest.pressed` | `text.inverted.boldest.default` | 4,5 | 14,65 | 13,64 |
| `background.accent.teal.boldest.default` | `icon.inverted` | 3 | 8,17 | 7,63 |
| `background.accent.teal.boldest.hovered` | `icon.inverted` | 3 | 9,83 | 8,99 |
| `background.accent.teal.boldest.pressed` | `icon.inverted` | 3 | 13,77 | 9,98 |
| `background.accent.turquoise.subtlest.default` | `text.accent.turquoise.bold.default` | 4,5 | 5,20 | 10,30 |
| `background.accent.turquoise.subtlest.hovered` | `text.accent.turquoise.bold.default` | 4,5 | 4,84 | 6,06 |
| `background.accent.turquoise.subtlest.pressed` | `text.accent.turquoise.bold.default` | 4,5 | 4,62 | 4,54 |
| `background.accent.turquoise.subtlest.default` | `text.neutral.boldest.default` | 4,5 | 13,10 | 12,28 |
| `background.accent.turquoise.subtlest.hovered` | `text.neutral.boldest.default` | 4,5 | 12,19 | 7,23 |
| `background.accent.turquoise.subtlest.pressed` | `text.neutral.boldest.default` | 4,5 | 11,65 | 5,41 |
| `background.accent.turquoise.subtlest.default` | `icon.accent.turquoise` | 3 | 3,49 | 10,48 |
| `background.accent.turquoise.subtlest.hovered` | `icon.accent.turquoise` | 3 | 3,24 | 6,18 |
| `background.accent.turquoise.subtlest.pressed` | `icon.accent.turquoise` | 3 | 3,10 | 4,62 |
| `background.accent.turquoise.subtle.default` | `text.accent.turquoise.boldest.default` | 4,5 | 6,46 | 4,62 |
| `background.accent.turquoise.subtle.hovered` | `text.accent.turquoise.boldest.default` | 4,5 | 6,18 | 3,10 ✗ |
| `background.accent.turquoise.subtle.pressed` | `text.accent.turquoise.boldest.default` | 4,5 | 6,06 | 2,00 ✗ |
| `background.accent.turquoise.subtle.default` | `icon.accent.turquoise` | 3 | 3,24 | 4,62 |
| `background.accent.turquoise.subtle.hovered` | `icon.accent.turquoise` | 3 | 3,10 | 3,10 |
| `background.accent.turquoise.subtle.pressed` | `icon.accent.turquoise` | 3 | 3,05 | 2,00 ✗ |
| `background.accent.turquoise.bold.default` | `text.on-light-surface.neutral.boldest.default` | 4,5 | 5,81 | 5,81 |
| `background.accent.turquoise.bold.hovered` | `text.on-light-surface.neutral.boldest.default` | 4,5 | 8,88 | 8,88 |
| `background.accent.turquoise.bold.pressed` | `text.on-light-surface.neutral.boldest.default` | 4,5 | 11,44 | 11,44 |
| `background.accent.turquoise.bold.default` | `icon.on-light-surface` | 3 | 5,81 | 5,81 |
| `background.accent.turquoise.bold.hovered` | `icon.on-light-surface` | 3 | 8,88 | 8,88 |
| `background.accent.turquoise.bold.pressed` | `icon.on-light-surface` | 3 | 11,44 | 11,44 |
| `background.accent.turquoise.boldest.default` | `text.inverted.boldest.default` | 4,5 | 5,76 | 12,19 |
| `background.accent.turquoise.boldest.hovered` | `text.inverted.boldest.default` | 4,5 | 7,70 | 13,10 |
| `background.accent.turquoise.boldest.pressed` | `text.inverted.boldest.default` | 4,5 | 13,06 | 14,05 |
| `background.accent.turquoise.boldest.default` | `icon.inverted` | 3 | 5,41 | 8,92 |
| `background.accent.turquoise.boldest.hovered` | `icon.inverted` | 3 | 7,23 | 9,59 |
| `background.accent.turquoise.boldest.pressed` | `icon.inverted` | 3 | 12,28 | 10,28 |
| `background.accent.magenta.subtlest.default` | `text.accent.magenta.bold.default` | 4,5 | 5,49 | 5,97 |
| `background.accent.magenta.subtlest.hovered` | `text.accent.magenta.bold.default` | 4,5 | 4,71 | 3,83 ✗ |
| `background.accent.magenta.subtlest.pressed` | `text.accent.magenta.bold.default` | 4,5 | 3,65 ✗ | 3,19 ✗ |
| `background.accent.magenta.subtlest.default` | `text.neutral.boldest.default` | 4,5 | 12,53 | 14,30 |
| `background.accent.magenta.subtlest.hovered` | `text.neutral.boldest.default` | 4,5 | 10,74 | 9,18 |
| `background.accent.magenta.subtlest.pressed` | `text.neutral.boldest.default` | 4,5 | 8,33 | 7,65 |
| `background.accent.magenta.subtlest.default` | `icon.accent.magenta` | 3 | 4,10 | 8,73 |
| `background.accent.magenta.subtlest.hovered` | `icon.accent.magenta` | 3 | 3,52 | 5,60 |
| `background.accent.magenta.subtlest.pressed` | `icon.accent.magenta` | 3 | 2,73 ✗ | 4,67 |
| `background.accent.magenta.subtle.default` | `text.accent.magenta.boldest.default` | 4,5 | 6,02 | 4,67 |
| `background.accent.magenta.subtle.hovered` | `text.accent.magenta.boldest.default` | 4,5 | 4,67 | 3,65 ✗ |
| `background.accent.magenta.subtle.pressed` | `text.accent.magenta.boldest.default` | 4,5 | 3,19 ✗ | 2,73 ✗ |
| `background.accent.magenta.subtle.default` | `icon.accent.magenta` | 3 | 3,52 | 4,67 |
| `background.accent.magenta.subtle.hovered` | `icon.accent.magenta` | 3 | 2,73 ✗ | 3,65 |
| `background.accent.magenta.subtle.pressed` | `icon.accent.magenta` | 3 | 1,87 ✗ | 2,73 ✗ |
| `background.accent.magenta.bold.default` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 4,76 | 4,76 |
| `background.accent.magenta.bold.hovered` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 6,37 | 3,32 ✗ |
| `background.accent.magenta.bold.pressed` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 8,14 | 2,55 ✗ |
| `background.accent.magenta.bold.default` | `icon.on-dark-surface` | 3 | 4,76 | 4,76 |
| `background.accent.magenta.bold.hovered` | `icon.on-dark-surface` | 3 | 6,37 | 3,32 |
| `background.accent.magenta.bold.pressed` | `icon.on-dark-surface` | 3 | 8,14 | 2,55 ✗ |
| `background.accent.magenta.boldest.default` | `text.inverted.boldest.default` | 4,5 | 8,14 | 10,74 |
| `background.accent.magenta.boldest.hovered` | `text.inverted.boldest.default` | 4,5 | 9,76 | 12,53 |
| `background.accent.magenta.boldest.pressed` | `text.inverted.boldest.default` | 4,5 | 15,22 | 13,36 |
| `background.accent.magenta.boldest.default` | `icon.inverted` | 3 | 7,65 | 7,86 |
| `background.accent.magenta.boldest.hovered` | `icon.inverted` | 3 | 9,18 | 9,16 |
| `background.accent.magenta.boldest.pressed` | `icon.inverted` | 3 | 14,30 | 9,78 |
| `background.accent.blue-grey.subtlest.default` | `text.accent.blue-grey.bold.default` | 4,5 | 7,49 | 4,88 |
| `background.accent.blue-grey.subtlest.hovered` | `text.accent.blue-grey.bold.default` | 4,5 | 6,18 | 3,80 ✗ |
| `background.accent.blue-grey.subtlest.pressed` | `text.accent.blue-grey.bold.default` | 4,5 | 4,40 ✗ | 3,27 ✗ |
| `background.accent.blue-grey.subtlest.default` | `text.neutral.boldest.default` | 4,5 | 12,39 | 14,43 |
| `background.accent.blue-grey.subtlest.hovered` | `text.neutral.boldest.default` | 4,5 | 10,22 | 11,25 |
| `background.accent.blue-grey.subtlest.pressed` | `text.neutral.boldest.default` | 4,5 | 7,28 | 9,68 |
| `background.accent.blue-grey.subtlest.default` | `icon.accent.blue-grey` | 3 | 4,02 | 7,70 |
| `background.accent.blue-grey.subtlest.hovered` | `icon.accent.blue-grey` | 3 | 3,31 | 6,00 |
| `background.accent.blue-grey.subtlest.pressed` | `icon.accent.blue-grey` | 3 | 2,36 ✗ | 5,16 |
| `background.accent.blue-grey.subtle.default` | `text.accent.blue-grey.boldest.default` | 4,5 | 7,25 | 5,16 |
| `background.accent.blue-grey.subtle.hovered` | `text.accent.blue-grey.boldest.default` | 4,5 | 5,16 | 4,40 ✗ |
| `background.accent.blue-grey.subtle.pressed` | `text.accent.blue-grey.boldest.default` | 4,5 | 3,27 ✗ | 3,34 ✗ |
| `background.accent.blue-grey.subtle.default` | `icon.accent.blue-grey` | 3 | 3,31 | 5,16 |
| `background.accent.blue-grey.subtle.hovered` | `icon.accent.blue-grey` | 3 | 2,36 ✗ | 4,40 |
| `background.accent.blue-grey.subtle.pressed` | `icon.accent.blue-grey` | 3 | 1,50 ✗ | 3,34 |
| `background.accent.blue-grey.bold.default` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 6,66 | 6,66 |
| `background.accent.blue-grey.bold.hovered` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 8,78 | 4,71 |
| `background.accent.blue-grey.bold.pressed` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 10,30 | 3,15 ✗ |
| `background.accent.blue-grey.bold.default` | `icon.on-dark-surface` | 3 | 6,66 | 6,66 |
| `background.accent.blue-grey.bold.hovered` | `icon.on-dark-surface` | 3 | 8,78 | 4,71 |
| `background.accent.blue-grey.bold.pressed` | `icon.on-dark-surface` | 3 | 10,30 | 3,15 |
| `background.accent.blue-grey.boldest.default` | `text.inverted.boldest.default` | 4,5 | 10,30 | 10,22 |
| `background.accent.blue-grey.boldest.hovered` | `text.inverted.boldest.default` | 4,5 | 11,96 | 12,39 |
| `background.accent.blue-grey.boldest.pressed` | `text.inverted.boldest.default` | 4,5 | 15,35 | 13,53 |
| `background.accent.blue-grey.boldest.default` | `icon.inverted` | 3 | 9,68 | 7,48 |
| `background.accent.blue-grey.boldest.hovered` | `icon.inverted` | 3 | 11,25 | 9,06 |
| `background.accent.blue-grey.boldest.pressed` | `icon.inverted` | 3 | 14,43 | 9,90 |
| `background.field.default` | `text.neutral.boldest.default` | 4,5 | 14,52 | 13,65 |
| `background.field.default` | `icon.neutral.subtle` | 3 | 5,58 | 5,27 |
| `background.cycle.night.subtle.default` | `text.neutral.boldest.default` | 4,5 | 13,51 | 12,57 |
| `background.cycle.night.subtle.hovered` | `text.neutral.boldest.default` | 4,5 | 12,52 | 9,41 |
| `background.cycle.night.subtle.pressed` | `text.neutral.boldest.default` | 4,5 | 10,63 | 7,46 |
| `background.cycle.night.subtle.default` | `icon.cycle.night` | 3 | 4,26 | 5,82 |
| `background.cycle.night.subtle.hovered` | `icon.cycle.night` | 3 | 3,95 | 4,36 |
| `background.cycle.night.subtle.pressed` | `icon.cycle.night` | 3 | 3,35 | 3,45 |
| `background.cycle.night.bold.default` | `text.inverted.boldest.default` | 4,5 | 6,36 | 6,32 |
| `background.cycle.night.bold.hovered` | `text.inverted.boldest.default` | 4,5 | 7,94 | 8,21 |
| `background.cycle.night.bold.pressed` | `text.inverted.boldest.default` | 4,5 | 10,01 | 10,63 |
| `background.cycle.night.bold.default` | `icon.inverted` | 3 | 5,98 | 4,62 |
| `background.cycle.night.bold.hovered` | `icon.inverted` | 3 | 7,46 | 6,01 |
| `background.cycle.night.bold.pressed` | `icon.inverted` | 3 | 9,41 | 7,78 |
| `background.cycle.day.subtle.default` | `text.neutral.boldest.default` | 4,5 | 14,02 | 7,38 |
| `background.cycle.day.subtle.hovered` | `text.neutral.boldest.default` | 4,5 | 13,40 | 5,58 |
| `background.cycle.day.subtle.pressed` | `text.neutral.boldest.default` | 4,5 | 12,01 | 3,77 ✗ |
| `background.cycle.day.subtle.default` | `icon.cycle.day` | 3 | 3,87 | 4,57 |
| `background.cycle.day.subtle.hovered` | `icon.cycle.day` | 3 | 3,70 | 3,45 |
| `background.cycle.day.subtle.pressed` | `icon.cycle.day` | 3 | 3,31 | 2,33 ✗ |
| `background.cycle.day.bold.default` | `text.on-light-surface.neutral.boldest.default` | 4,5 | 8,44 | 8,44 |
| `background.cycle.day.bold.hovered` | `text.on-light-surface.neutral.boldest.default` | 4,5 | 7,04 | 10,45 |
| `background.cycle.day.bold.pressed` | `text.on-light-surface.neutral.boldest.default` | 4,5 | 5,88 | 12,01 |
| `background.cycle.day.bold.default` | `icon.on-light-surface` | 3 | 8,44 | 8,44 |
| `background.cycle.day.bold.hovered` | `icon.on-light-surface` | 3 | 7,04 | 10,45 |
| `background.cycle.day.bold.pressed` | `icon.on-light-surface` | 3 | 5,88 | 12,01 |
| `surface.default` | `text.neutral.boldest.default` | 4,5 | 14,52 | 15,82 |
| `surface.default` | `text.neutral.subtle.default` | 4,5 | 7,42 | 9,13 |
| `surface.default` | `text.neutral.subtlest.default` | 4,5 | 5,58 | 6,11 |
| `surface.default` | `text.success.bold.default` | 4,5 | 5,54 | 9,08 |
| `surface.default` | `text.warning.bold.default` | 4,5 | 4,01 ✗ | 9,79 |
| `surface.default` | `text.critical.bold.default` | 4,5 | 6,32 | 6,05 |
| `surface.default` | `text.information.bold.default` | 4,5 | 6,36 | 7,32 |
| `surface.default` | `text.comete.primary.bold.default` | 4,5 | 5,34 | 7,80 |
| `surface.default` | `text.selected.default` | 4,5 | 7,19 | 12,55 |
| `surface.default` | `icon.neutral.bold` | 3 | 7,42 | 14,30 |
| `surface.default` | `icon.neutral.subtle` | 3 | 5,58 | 6,11 |
| `surface.default` | `icon.success` | 3 | 5,54 | 9,08 |
| `surface.default` | `icon.warning` | 3 | 5,93 | 12,11 |
| `surface.default` | `icon.critical` | 3 | 4,73 | 8,77 |
| `surface.default` | `icon.information` | 3 | 4,58 | 9,52 |
| `surface.default` | `background.scrollbar.default` | 3 | 3,94 | 6,11 |
| `surface.default` | `background.scrollbar.hovered` | 3 | 5,58 | 9,13 |
| `surface.default` | `border.focused.default` | 3 | 4,03 | 7,80 |
| `surface.inverted` | `text.inverted.boldest.default` | 4,5 | 10,55 | 14,52 |
| `surface.inverted` | `icon.inverted` | 3 | 9,92 | 10,62 |
| `surface.inverted` | `border.focused.inverted` | 3 | 8,89 | 8,88 |
| `surface.comete` | `text.on-dark-surface.neutral.boldest.default` | 4,5 | 11,96 | 11,96 |
| `surface.comete` | `icon.on-dark-surface` | 3 | 11,96 | 11,96 |
| `surface.sunken.default` | `text.neutral.boldest.default` | 4,5 | 13,20 | 16,66 |
| `surface.sunken.default` | `text.neutral.subtle.default` | 4,5 | 6,75 | 9,62 |
| `surface.sunken.default` | `text.neutral.subtlest.default` | 4,5 | 5,08 | 6,43 |
| `surface.sunken.default` | `text.success.bold.default` | 4,5 | 5,03 | 9,57 |
| `surface.sunken.default` | `text.warning.bold.default` | 4,5 | 3,64 ✗ | 10,31 |
| `surface.sunken.default` | `text.critical.bold.default` | 4,5 | 5,74 | 6,37 |
| `surface.sunken.default` | `text.information.bold.default` | 4,5 | 5,79 | 7,71 |
| `surface.sunken.default` | `text.comete.primary.bold.default` | 4,5 | 4,85 | 8,21 |
| `surface.sunken.default` | `text.selected.default` | 4,5 | 6,54 | 13,22 |
| `surface.sunken.default` | `icon.neutral.bold` | 3 | 6,75 | 15,07 |
| `surface.sunken.default` | `icon.neutral.subtle` | 3 | 5,08 | 6,43 |
| `surface.sunken.default` | `icon.success` | 3 | 5,03 | 9,57 |
| `surface.sunken.default` | `icon.warning` | 3 | 5,39 | 12,76 |
| `surface.sunken.default` | `icon.critical` | 3 | 4,30 | 9,24 |
| `surface.sunken.default` | `icon.information` | 3 | 4,17 | 10,03 |
| `surface.sunken.default` | `border.focused.default` | 3 | 3,66 | 8,21 |
| `surface.raise.default` | `text.neutral.boldest.default` | 4,5 | 14,52 | 14,04 |
| `surface.raise.hovered` | `text.neutral.boldest.default` | 4,5 | 13,67 | 12,22 |
| `surface.raise.pressed` | `text.neutral.boldest.default` | 4,5 | 13,20 | 9,92 |
| `surface.raise.default` | `text.neutral.subtle.default` | 4,5 | 7,42 | 8,10 |
| `surface.raise.hovered` | `text.neutral.subtle.default` | 4,5 | 6,99 | 7,05 |
| `surface.raise.pressed` | `text.neutral.subtle.default` | 4,5 | 6,75 | 5,72 |
| `surface.raise.default` | `text.neutral.subtlest.default` | 4,5 | 5,58 | 5,42 |
| `surface.raise.hovered` | `text.neutral.subtlest.default` | 4,5 | 5,26 | 4,72 |
| `surface.raise.pressed` | `text.neutral.subtlest.default` | 4,5 | 5,08 | 3,83 ✗ |
| `surface.raise.default` | `text.success.bold.default` | 4,5 | 5,54 | 8,06 |
| `surface.raise.hovered` | `text.success.bold.default` | 4,5 | 5,21 | 7,02 |
| `surface.raise.pressed` | `text.success.bold.default` | 4,5 | 5,03 | 5,69 |
| `surface.raise.default` | `text.warning.bold.default` | 4,5 | 4,01 ✗ | 8,69 |
| `surface.raise.hovered` | `text.warning.bold.default` | 4,5 | 3,77 ✗ | 7,56 |
| `surface.raise.pressed` | `text.warning.bold.default` | 4,5 | 3,64 ✗ | 6,14 |
| `surface.raise.default` | `text.critical.bold.default` | 4,5 | 6,32 | 5,37 |
| `surface.raise.hovered` | `text.critical.bold.default` | 4,5 | 5,95 | 4,67 |
| `surface.raise.pressed` | `text.critical.bold.default` | 4,5 | 5,74 | 3,79 ✗ |
| `surface.raise.default` | `text.information.bold.default` | 4,5 | 6,36 | 6,50 |
| `surface.raise.hovered` | `text.information.bold.default` | 4,5 | 5,99 | 5,66 |
| `surface.raise.pressed` | `text.information.bold.default` | 4,5 | 5,79 | 4,59 |
| `surface.raise.default` | `text.comete.primary.bold.default` | 4,5 | 5,34 | 6,92 |
| `surface.raise.hovered` | `text.comete.primary.bold.default` | 4,5 | 5,02 | 6,02 |
| `surface.raise.pressed` | `text.comete.primary.bold.default` | 4,5 | 4,85 | 4,89 |
| `surface.raise.default` | `text.selected.default` | 4,5 | 7,19 | 11,14 |
| `surface.raise.hovered` | `text.selected.default` | 4,5 | 6,77 | 9,70 |
| `surface.raise.pressed` | `text.selected.default` | 4,5 | 6,54 | 7,87 |
| `surface.raise.default` | `icon.neutral.bold` | 3 | 7,42 | 12,69 |
| `surface.raise.hovered` | `icon.neutral.bold` | 3 | 6,99 | 11,05 |
| `surface.raise.pressed` | `icon.neutral.bold` | 3 | 6,75 | 8,97 |
| `surface.raise.default` | `icon.neutral.subtle` | 3 | 5,58 | 5,42 |
| `surface.raise.hovered` | `icon.neutral.subtle` | 3 | 5,26 | 4,72 |
| `surface.raise.pressed` | `icon.neutral.subtle` | 3 | 5,08 | 3,83 |
| `surface.raise.default` | `icon.success` | 3 | 5,54 | 8,06 |
| `surface.raise.hovered` | `icon.success` | 3 | 5,21 | 7,02 |
| `surface.raise.pressed` | `icon.success` | 3 | 5,03 | 5,69 |
| `surface.raise.default` | `icon.warning` | 3 | 5,93 | 10,75 |
| `surface.raise.hovered` | `icon.warning` | 3 | 5,59 | 9,36 |
| `surface.raise.pressed` | `icon.warning` | 3 | 5,39 | 7,59 |
| `surface.raise.default` | `icon.critical` | 3 | 4,73 | 7,78 |
| `surface.raise.hovered` | `icon.critical` | 3 | 4,45 | 6,78 |
| `surface.raise.pressed` | `icon.critical` | 3 | 4,30 | 5,50 |
| `surface.raise.default` | `icon.information` | 3 | 4,58 | 8,45 |
| `surface.raise.hovered` | `icon.information` | 3 | 4,31 | 7,36 |
| `surface.raise.pressed` | `icon.information` | 3 | 4,17 | 5,97 |
| `surface.raise.default` | `border.focused.default` | 3 | 4,03 | 6,92 |
| `surface.raise.hovered` | `border.focused.default` | 3 | 3,79 | 6,02 |
| `surface.raise.pressed` | `border.focused.default` | 3 | 3,66 | 4,89 |
| `surface.overlay.default` | `text.neutral.boldest.default` | 4,5 | 14,52 | 12,22 |
| `surface.overlay.default` | `text.neutral.subtle.default` | 4,5 | 7,42 | 7,05 |
| `surface.overlay.default` | `text.neutral.subtlest.default` | 4,5 | 5,58 | 4,72 |
| `surface.overlay.default` | `text.success.bold.default` | 4,5 | 5,54 | 7,02 |
| `surface.overlay.default` | `text.warning.bold.default` | 4,5 | 4,01 ✗ | 7,56 |
| `surface.overlay.default` | `text.critical.bold.default` | 4,5 | 6,32 | 4,67 |
| `surface.overlay.default` | `text.information.bold.default` | 4,5 | 6,36 | 5,66 |
| `surface.overlay.default` | `text.comete.primary.bold.default` | 4,5 | 5,34 | 6,02 |
| `surface.overlay.default` | `text.selected.default` | 4,5 | 7,19 | 9,70 |
| `surface.overlay.default` | `icon.neutral.bold` | 3 | 7,42 | 11,05 |
| `surface.overlay.default` | `icon.neutral.subtle` | 3 | 5,58 | 4,72 |
| `surface.overlay.default` | `icon.success` | 3 | 5,54 | 7,02 |
| `surface.overlay.default` | `icon.warning` | 3 | 5,93 | 9,36 |
| `surface.overlay.default` | `icon.critical` | 3 | 4,73 | 6,78 |
| `surface.overlay.default` | `icon.information` | 3 | 4,58 | 7,36 |
| `surface.overlay.default` | `border.focused.default` | 3 | 4,03 | 6,02 |
| `avatar.color.neutral.background.default` | `avatar.color.neutral.text` | 4,5 | 12,34 | 8,59 |
| `avatar.color.neutral.background.hovered` | `avatar.color.neutral.text` | 4,5 | 10,67 | 6,97 |
| `avatar.color.neutral.background.pressed` | `avatar.color.neutral.text` | 4,5 | 7,88 | 5,25 |
| `avatar.color.neutral.background.default` | `avatar.color.neutral.icon` | 3 | 6,31 | 7,77 |
| `avatar.color.neutral.background.hovered` | `avatar.color.neutral.icon` | 3 | 5,45 | 6,31 |
| `avatar.color.neutral.background.pressed` | `avatar.color.neutral.icon` | 3 | 4,02 | 4,74 |
| `avatar.color.comete.background.default` | `avatar.color.comete.text` | 4,5 | 6,06 | 5,45 |
| `avatar.color.comete.background.hovered` | `avatar.color.comete.text` | 4,5 | 5,36 | 4,42 ✗ |
| `avatar.color.comete.background.pressed` | `avatar.color.comete.text` | 4,5 | 4,42 ✗ | 3,28 ✗ |
| `avatar.color.comete.background.default` | `avatar.color.comete.icon` | 3 | 6,06 | 6,62 |
| `avatar.color.comete.background.hovered` | `avatar.color.comete.icon` | 3 | 5,36 | 5,36 |
| `avatar.color.comete.background.pressed` | `avatar.color.comete.icon` | 3 | 4,42 | 3,98 |
| `avatar.color.accent-purple.background.default` | `avatar.color.accent-purple.text` | 4,5 | 6,67 | 7,74 |
| `avatar.color.accent-purple.background.hovered` | `avatar.color.accent-purple.text` | 4,5 | 5,57 | 5,10 |
| `avatar.color.accent-purple.background.pressed` | `avatar.color.accent-purple.text` | 4,5 | 4,26 ✗ | 4,26 ✗ |
| `avatar.color.accent-purple.background.default` | `avatar.color.accent-purple.icon` | 3 | 4,27 | 7,74 |
| `avatar.color.accent-purple.background.hovered` | `avatar.color.accent-purple.icon` | 3 | 3,57 | 5,10 |
| `avatar.color.accent-purple.background.pressed` | `avatar.color.accent-purple.icon` | 3 | 2,73 ✗ | 4,26 |
| `avatar.color.accent-teal.background.default` | `avatar.color.accent-teal.text` | 4,5 | 7,35 | 8,23 |
| `avatar.color.accent-teal.background.hovered` | `avatar.color.accent-teal.text` | 4,5 | 6,25 | 5,87 |
| `avatar.color.accent-teal.background.pressed` | `avatar.color.accent-teal.text` | 4,5 | 4,88 | 4,88 |
| `avatar.color.accent-teal.background.default` | `avatar.color.accent-teal.icon` | 3 | 4,35 | 8,23 |
| `avatar.color.accent-teal.background.hovered` | `avatar.color.accent-teal.icon` | 3 | 3,69 | 5,87 |
| `avatar.color.accent-teal.background.pressed` | `avatar.color.accent-teal.icon` | 3 | 2,89 ✗ | 4,88 |
| `avatar.color.accent-turquoise.background.default` | `avatar.color.accent-turquoise.text` | 4,5 | 6,94 | 10,48 |
| `avatar.color.accent-turquoise.background.hovered` | `avatar.color.accent-turquoise.text` | 4,5 | 6,46 | 6,18 |
| `avatar.color.accent-turquoise.background.pressed` | `avatar.color.accent-turquoise.text` | 4,5 | 6,18 | 4,62 |
| `avatar.color.accent-turquoise.background.default` | `avatar.color.accent-turquoise.icon` | 3 | 3,49 | 10,48 |
| `avatar.color.accent-turquoise.background.hovered` | `avatar.color.accent-turquoise.icon` | 3 | 3,24 | 6,18 |
| `avatar.color.accent-turquoise.background.pressed` | `avatar.color.accent-turquoise.icon` | 3 | 3,10 | 4,62 |
| `avatar.color.accent-magenta.background.default` | `avatar.color.accent-magenta.text` | 4,5 | 7,02 | 8,73 |
| `avatar.color.accent-magenta.background.hovered` | `avatar.color.accent-magenta.text` | 4,5 | 6,02 | 5,60 |
| `avatar.color.accent-magenta.background.pressed` | `avatar.color.accent-magenta.text` | 4,5 | 4,67 | 4,67 |
| `avatar.color.accent-magenta.background.default` | `avatar.color.accent-magenta.icon` | 3 | 4,10 | 8,73 |
| `avatar.color.accent-magenta.background.hovered` | `avatar.color.accent-magenta.icon` | 3 | 3,52 | 5,60 |
| `avatar.color.accent-magenta.background.pressed` | `avatar.color.accent-magenta.icon` | 3 | 2,73 ✗ | 4,67 |
| `avatar.color.accent-blue-grey.background.default` | `avatar.color.accent-blue-grey.text` | 4,5 | 8,79 | 7,70 |
| `avatar.color.accent-blue-grey.background.hovered` | `avatar.color.accent-blue-grey.text` | 4,5 | 7,25 | 6,00 |
| `avatar.color.accent-blue-grey.background.pressed` | `avatar.color.accent-blue-grey.text` | 4,5 | 5,16 | 5,16 |
| `avatar.color.accent-blue-grey.background.default` | `avatar.color.accent-blue-grey.icon` | 3 | 4,02 | 7,70 |
| `avatar.color.accent-blue-grey.background.hovered` | `avatar.color.accent-blue-grey.icon` | 3 | 3,31 | 6,00 |
| `avatar.color.accent-blue-grey.background.pressed` | `avatar.color.accent-blue-grey.icon` | 3 | 2,36 ✗ | 5,16 |
| `avatar.color.selected.background` | `avatar.color.selected.text` | 4,5 | 6,06 | 8,92 |
| `avatar.color.selected.background` | `avatar.color.selected.icon` | 3 | 3,39 | 7,35 |
| `badge.color.high.accent.purple.background` | `badge.color.high.accent.purple.text` | 4,5 | 5,19 | 5,19 |
| `badge.color.high.accent.teal.background` | `badge.color.high.accent.teal.text` | 4,5 | 5,14 | 5,14 |
| `badge.color.high.accent.turquoise.background` | `badge.color.high.accent.turquoise.text` | 4,5 | 5,81 | 5,81 |
| `badge.color.high.accent.magenta.background` | `badge.color.high.accent.magenta.text` | 4,5 | 4,76 | 4,76 |
| `badge.color.high.accent.blue-grey.background` | `badge.color.high.accent.blue-grey.text` | 4,5 | 6,66 | 6,66 |
| `badge.color.high.critical.background` | `badge.color.high.critical.text` | 4,5 | 4,73 | 4,73 |
| `badge.color.high.information.background` | `badge.color.high.information.text` | 4,5 | 4,58 | 4,58 |
| `badge.color.high.information-inverted.background` | `badge.color.high.information-inverted.text` | 4,5 | 6,36 | 6,32 |
| `badge.color.high.neutral.background` | `badge.color.high.neutral.text` | 4,5 | 7,42 | 5,58 |
| `badge.color.high.success.background` | `badge.color.high.success.text` | 4,5 | 5,54 | 5,54 |
| `badge.color.high.warning.background` | `badge.color.high.warning.text` | 4,5 | 8,44 | 8,44 |
| `badge.color.medium.accent.purple.background` | `badge.color.medium.accent.purple.text` | 4,5 | 5,43 | 5,51 |
| `badge.color.medium.accent.teal.background` | `badge.color.medium.accent.teal.text` | 4,5 | 5,84 | 5,99 |
| `badge.color.medium.accent.turquoise.background` | `badge.color.medium.accent.turquoise.text` | 4,5 | 5,20 | 10,30 |
| `badge.color.medium.accent.magenta.background` | `badge.color.medium.accent.magenta.text` | 4,5 | 5,49 | 5,97 |
| `badge.color.medium.accent.blue-grey.background` | `badge.color.medium.accent.blue-grey.text` | 4,5 | 7,49 | 4,88 |
| `badge.color.medium.critical.background` | `badge.color.medium.critical.text` | 4,5 | 5,15 | 6,03 |
| `badge.color.medium.information.background` | `badge.color.medium.information.text` | 4,5 | 5,48 | 5,82 |
| `badge.color.medium.information-inverted.background` | `badge.color.medium.information-inverted.text` | 4,5 | 7,19 | 10,83 |
| `badge.color.medium.neutral.background` | `badge.color.medium.neutral.text` | 4,5 | 12,34 | 8,59 |
| `badge.color.medium.success.background` | `badge.color.medium.success.text` | 4,5 | 4,90 | 7,98 |
| `badge.color.medium.warning.background` | `badge.color.medium.warning.text` | 4,5 | 13,40 | 13,66 |
| `banner.color.warning.background` | `banner.color.warning.text` | 4,5 | 8,44 | 8,44 |
| `banner.color.warning.background` | `banner.color.warning.icon` | 3 | 8,44 | 8,44 |
| `banner.color.critical.background` | `banner.color.critical.text` | 4,5 | 4,73 | 4,73 |
| `banner.color.critical.background` | `banner.color.critical.icon` | 3 | 4,73 | 4,73 |
| `banner.color.announcement.background` | `banner.color.announcement.text` | 4,5 | 5,19 | 5,19 |
| `banner.color.announcement.background` | `banner.color.announcement.icon` | 3 | 5,19 | 5,19 |
| `banner.color.success.background` | `banner.color.success.text` | 4,5 | 5,54 | 5,54 |
| `banner.color.success.background` | `banner.color.success.icon` | 3 | 5,54 | 5,54 |
| `banner.color.information.background` | `banner.color.information.text` | 4,5 | 4,58 | 4,58 |
| `banner.color.information.background` | `banner.color.information.icon` | 3 | 4,58 | 4,58 |
| `bottom-nav.color.action.background` | `bottom-nav.color.action.icon` | 3 | 5,34 | 5,34 |
| `bottom-nav.color.background` | `bottom-nav.color.item.label.default` | 4,5 | 7,42 | 9,13 |
| `bottom-nav.color.background` | `bottom-nav.color.item.label.selected` | 4,5 | 7,19 | 12,55 |
| `bottom-nav.color.background` | `bottom-nav.color.item.icon.default` | 3 | 5,58 | 6,11 |
| `bottom-nav.color.item.background.selected` | `bottom-nav.color.item.label.selected` | 4,5 | 6,06 | 8,92 |
| `bottom-nav.color.item.background.selected` | `bottom-nav.color.item.icon.selected` | 3 | 3,39 | 7,35 |
| `button.color.contained.neutral.background.default` | `button.color.contained.neutral.text.default` | 4,5 | 12,34 | 8,59 |
| `button.color.contained.neutral.background.hovered` | `button.color.contained.neutral.text.default` | 4,5 | 10,67 | 6,97 |
| `button.color.contained.neutral.background.pressed` | `button.color.contained.neutral.text.default` | 4,5 | 7,88 | 5,25 |
| `button.color.contained.subtle.background.default` | `button.color.contained.subtle.text.default` | 4,5 | 6,31 | 4,96 |
| `button.color.contained.subtle.background.hovered` | `button.color.contained.subtle.text.default` | 4,5 | 5,45 | 4,02 ✗ |
| `button.color.contained.subtle.background.pressed` | `button.color.contained.subtle.text.default` | 4,5 | 4,02 ✗ | 3,03 ✗ |
| `button.color.contained.subtlest.background.default` | `button.color.contained.subtlest.text.default` | 4,5 | 4,74 | 3,32 ✗ |
| `button.color.contained.subtlest.background.hovered` | `button.color.contained.subtlest.text.default` | 4,5 | 4,10 ✗ | 2,69 ✗ |
| `button.color.contained.subtlest.background.pressed` | `button.color.contained.subtlest.text.default` | 4,5 | 3,03 ✗ | 2,03 ✗ |
| `button.color.contained.comete.background.default` | `button.color.contained.comete.text.default` | 4,5 | 5,34 | 5,34 |
| `button.color.contained.comete.background.hovered` | `button.color.contained.comete.text.default` | 4,5 | 7,19 | 4,03 ✗ |
| `button.color.contained.comete.background.pressed` | `button.color.contained.comete.text.default` | 4,5 | 8,88 | 2,96 ✗ |
| `button.color.contained.success.background.default` | `button.color.contained.success.text.default` | 4,5 | 5,54 | 5,54 |
| `button.color.contained.success.background.hovered` | `button.color.contained.success.text.default` | 4,5 | 7,43 | 3,59 ✗ |
| `button.color.contained.success.background.pressed` | `button.color.contained.success.text.default` | 4,5 | 9,14 | 2,41 ✗ |
| `button.color.contained.critical.background.default` | `button.color.contained.critical.text.default` | 4,5 | 4,73 | 4,73 |
| `button.color.contained.critical.background.hovered` | `button.color.contained.critical.text.default` | 4,5 | 6,32 | 3,71 ✗ |
| `button.color.contained.critical.background.pressed` | `button.color.contained.critical.text.default` | 4,5 | 8,18 | 2,78 ✗ |
| `button.color.contained.warning.background.default` | `button.color.contained.warning.text.default` | 4,5 | 8,44 | 8,44 |
| `button.color.contained.warning.background.hovered` | `button.color.contained.warning.text.default` | 4,5 | 7,04 | 10,45 |
| `button.color.contained.warning.background.pressed` | `button.color.contained.warning.text.default` | 4,5 | 5,88 | 12,01 |
| `button.color.contained.information.background.default` | `button.color.contained.information.text.default` | 4,5 | 4,58 | 4,58 |
| `button.color.contained.information.background.hovered` | `button.color.contained.information.text.default` | 4,5 | 6,36 | 2,95 ✗ |
| `button.color.contained.information.background.pressed` | `button.color.contained.information.text.default` | 4,5 | 7,94 | 2,30 ✗ |
| `button.color.contained.brand.background.default` | `button.color.contained.brand.text.default` | 4,5 | 5,34 | 5,34 |
| `button.color.contained.brand.background.hovered` | `button.color.contained.brand.text.default` | 4,5 | 7,19 | 4,03 ✗ |
| `button.color.contained.brand.background.pressed` | `button.color.contained.brand.text.default` | 4,5 | 8,88 | 2,96 ✗ |
| `button.color.contained.accent-purple.background.default` | `button.color.contained.accent-purple.text.default` | 4,5 | 5,19 | 5,19 |
| `button.color.contained.accent-purple.background.hovered` | `button.color.contained.accent-purple.text.default` | 4,5 | 6,60 | 3,97 ✗ |
| `button.color.contained.accent-purple.background.pressed` | `button.color.contained.accent-purple.text.default` | 4,5 | 9,71 | 2,67 ✗ |
| `button.color.contained.accent-teal.background.default` | `button.color.contained.accent-teal.text.default` | 4,5 | 5,14 | 5,14 |
| `button.color.contained.accent-teal.background.hovered` | `button.color.contained.accent-teal.text.default` | 4,5 | 6,91 | 3,57 ✗ |
| `button.color.contained.accent-teal.background.pressed` | `button.color.contained.accent-teal.text.default` | 4,5 | 8,69 | 2,45 ✗ |
| `button.color.contained.accent-turquoise.background.default` | `button.color.contained.accent-turquoise.text.default` | 4,5 | 5,81 | 5,81 |
| `button.color.contained.accent-turquoise.background.hovered` | `button.color.contained.accent-turquoise.text.default` | 4,5 | 8,88 | 8,88 |
| `button.color.contained.accent-turquoise.background.pressed` | `button.color.contained.accent-turquoise.text.default` | 4,5 | 11,44 | 11,44 |
| `button.color.contained.accent-magenta.background.default` | `button.color.contained.accent-magenta.text.default` | 4,5 | 4,76 | 4,76 |
| `button.color.contained.accent-magenta.background.hovered` | `button.color.contained.accent-magenta.text.default` | 4,5 | 6,37 | 3,32 ✗ |
| `button.color.contained.accent-magenta.background.pressed` | `button.color.contained.accent-magenta.text.default` | 4,5 | 8,14 | 2,55 ✗ |
| `button.color.contained.accent-blue-grey.background.default` | `button.color.contained.accent-blue-grey.text.default` | 4,5 | 6,66 | 6,66 |
| `button.color.contained.accent-blue-grey.background.hovered` | `button.color.contained.accent-blue-grey.text.default` | 4,5 | 8,78 | 4,71 |
| `button.color.contained.accent-blue-grey.background.pressed` | `button.color.contained.accent-blue-grey.text.default` | 4,5 | 10,30 | 3,15 ✗ |
| `button.color.selected.background.default` | `button.color.selected.text.default` | 4,5 | 6,06 | 8,92 |
| `button.color.selected.background.hovered` | `button.color.selected.text.default` | 4,5 | 5,36 | 6,62 |
| `button.color.selected.background.pressed` | `button.color.selected.text.default` | 4,5 | 4,42 ✗ | 5,36 |
| `card.color.bold.neutral.background.default` | `card.color.bold.neutral.text` | 4,5 | 7,42 | 5,58 |
| `card.color.bold.neutral.background.hovered` | `card.color.bold.neutral.text` | 4,5 | 9,14 | 9,14 |
| `card.color.bold.neutral.background.pressed` | `card.color.bold.neutral.text` | 4,5 | 10,62 | 10,62 |
| `card.color.bold.neutral.background.default` | `card.color.bold.neutral.icon` | 3 | 7,42 | 5,58 |
| `card.color.bold.neutral.background.hovered` | `card.color.bold.neutral.icon` | 3 | 9,14 | 9,14 |
| `card.color.bold.neutral.background.pressed` | `card.color.bold.neutral.icon` | 3 | 10,62 | 10,62 |
| `card.color.bold.comete.background.default` | `card.color.bold.comete.text` | 4,5 | 5,34 | 5,34 |
| `card.color.bold.comete.background.hovered` | `card.color.bold.comete.text` | 4,5 | 7,19 | 7,19 |
| `card.color.bold.comete.background.pressed` | `card.color.bold.comete.text` | 4,5 | 8,88 | 8,88 |
| `card.color.bold.comete.background.default` | `card.color.bold.comete.icon` | 3 | 5,34 | 5,34 |
| `card.color.bold.comete.background.hovered` | `card.color.bold.comete.icon` | 3 | 7,19 | 7,19 |
| `card.color.bold.comete.background.pressed` | `card.color.bold.comete.icon` | 3 | 8,88 | 8,88 |
| `card.color.bold.brand.background.default` | `card.color.bold.brand.text` | 4,5 | 5,34 | 5,34 |
| `card.color.bold.brand.background.hovered` | `card.color.bold.brand.text` | 4,5 | 7,19 | 4,03 ✗ |
| `card.color.bold.brand.background.pressed` | `card.color.bold.brand.text` | 4,5 | 8,88 | 2,96 ✗ |
| `card.color.bold.brand.background.default` | `card.color.bold.brand.icon` | 3 | 5,34 | 5,34 |
| `card.color.bold.brand.background.hovered` | `card.color.bold.brand.icon` | 3 | 7,19 | 4,03 |
| `card.color.bold.brand.background.pressed` | `card.color.bold.brand.icon` | 3 | 8,88 | 2,96 ✗ |
| `card.color.bold.success.background.default` | `card.color.bold.success.text` | 4,5 | 5,54 | 5,54 |
| `card.color.bold.success.background.hovered` | `card.color.bold.success.text` | 4,5 | 7,43 | 7,43 |
| `card.color.bold.success.background.pressed` | `card.color.bold.success.text` | 4,5 | 9,14 | 9,14 |
| `card.color.bold.success.background.default` | `card.color.bold.success.icon` | 3 | 5,54 | 5,54 |
| `card.color.bold.success.background.hovered` | `card.color.bold.success.icon` | 3 | 7,43 | 7,43 |
| `card.color.bold.success.background.pressed` | `card.color.bold.success.icon` | 3 | 9,14 | 9,14 |
| `card.color.bold.warning.background.default` | `card.color.bold.warning.text` | 4,5 | 8,44 | 8,44 |
| `card.color.bold.warning.background.hovered` | `card.color.bold.warning.text` | 4,5 | 7,04 | 10,45 |
| `card.color.bold.warning.background.pressed` | `card.color.bold.warning.text` | 4,5 | 5,88 | 12,01 |
| `card.color.bold.warning.background.default` | `card.color.bold.warning.icon` | 3 | 8,44 | 8,44 |
| `card.color.bold.warning.background.hovered` | `card.color.bold.warning.icon` | 3 | 7,04 | 10,45 |
| `card.color.bold.warning.background.pressed` | `card.color.bold.warning.icon` | 3 | 5,88 | 12,01 |
| `card.color.bold.critical.background.default` | `card.color.bold.critical.text` | 4,5 | 4,73 | 4,73 |
| `card.color.bold.critical.background.hovered` | `card.color.bold.critical.text` | 4,5 | 6,32 | 6,32 |
| `card.color.bold.critical.background.pressed` | `card.color.bold.critical.text` | 4,5 | 8,18 | 8,18 |
| `card.color.bold.critical.background.default` | `card.color.bold.critical.icon` | 3 | 4,73 | 4,73 |
| `card.color.bold.critical.background.hovered` | `card.color.bold.critical.icon` | 3 | 6,32 | 6,32 |
| `card.color.bold.critical.background.pressed` | `card.color.bold.critical.icon` | 3 | 8,18 | 8,18 |
| `card.color.bold.information.background.default` | `card.color.bold.information.text` | 4,5 | 4,58 | 4,58 |
| `card.color.bold.information.background.hovered` | `card.color.bold.information.text` | 4,5 | 6,36 | 6,36 |
| `card.color.bold.information.background.pressed` | `card.color.bold.information.text` | 4,5 | 7,94 | 7,94 |
| `card.color.bold.information.background.default` | `card.color.bold.information.icon` | 3 | 4,58 | 4,58 |
| `card.color.bold.information.background.hovered` | `card.color.bold.information.icon` | 3 | 6,36 | 6,36 |
| `card.color.bold.information.background.pressed` | `card.color.bold.information.icon` | 3 | 7,94 | 7,94 |
| `card.color.bold.accent.purple.background.default` | `card.color.bold.accent.purple.text` | 4,5 | 5,19 | 5,19 |
| `card.color.bold.accent.purple.background.hovered` | `card.color.bold.accent.purple.text` | 4,5 | 6,60 | 6,60 |
| `card.color.bold.accent.purple.background.pressed` | `card.color.bold.accent.purple.text` | 4,5 | 9,71 | 9,71 |
| `card.color.bold.accent.purple.background.default` | `card.color.bold.accent.purple.icon` | 3 | 5,19 | 5,19 |
| `card.color.bold.accent.purple.background.hovered` | `card.color.bold.accent.purple.icon` | 3 | 6,60 | 6,60 |
| `card.color.bold.accent.purple.background.pressed` | `card.color.bold.accent.purple.icon` | 3 | 9,71 | 9,71 |
| `card.color.bold.accent.teal.background.default` | `card.color.bold.accent.teal.text` | 4,5 | 5,14 | 5,14 |
| `card.color.bold.accent.teal.background.hovered` | `card.color.bold.accent.teal.text` | 4,5 | 6,91 | 6,91 |
| `card.color.bold.accent.teal.background.pressed` | `card.color.bold.accent.teal.text` | 4,5 | 8,69 | 8,69 |
| `card.color.bold.accent.teal.background.default` | `card.color.bold.accent.teal.icon` | 3 | 5,14 | 5,14 |
| `card.color.bold.accent.teal.background.hovered` | `card.color.bold.accent.teal.icon` | 3 | 6,91 | 6,91 |
| `card.color.bold.accent.teal.background.pressed` | `card.color.bold.accent.teal.icon` | 3 | 8,69 | 8,69 |
| `card.color.bold.accent.turquoise.background.default` | `card.color.bold.accent.turquoise.text` | 4,5 | 5,81 | 5,81 |
| `card.color.bold.accent.turquoise.background.hovered` | `card.color.bold.accent.turquoise.text` | 4,5 | 8,88 | 8,88 |
| `card.color.bold.accent.turquoise.background.pressed` | `card.color.bold.accent.turquoise.text` | 4,5 | 11,44 | 11,44 |
| `card.color.bold.accent.turquoise.background.default` | `card.color.bold.accent.turquoise.icon` | 3 | 5,81 | 5,81 |
| `card.color.bold.accent.turquoise.background.hovered` | `card.color.bold.accent.turquoise.icon` | 3 | 8,88 | 8,88 |
| `card.color.bold.accent.turquoise.background.pressed` | `card.color.bold.accent.turquoise.icon` | 3 | 11,44 | 11,44 |
| `card.color.bold.accent.magenta.background.default` | `card.color.bold.accent.magenta.text` | 4,5 | 4,76 | 4,76 |
| `card.color.bold.accent.magenta.background.hovered` | `card.color.bold.accent.magenta.text` | 4,5 | 6,37 | 6,37 |
| `card.color.bold.accent.magenta.background.pressed` | `card.color.bold.accent.magenta.text` | 4,5 | 8,14 | 8,14 |
| `card.color.bold.accent.magenta.background.default` | `card.color.bold.accent.magenta.icon` | 3 | 4,76 | 4,76 |
| `card.color.bold.accent.magenta.background.hovered` | `card.color.bold.accent.magenta.icon` | 3 | 6,37 | 6,37 |
| `card.color.bold.accent.magenta.background.pressed` | `card.color.bold.accent.magenta.icon` | 3 | 8,14 | 8,14 |
| `card.color.bold.accent.blue-grey.background.default` | `card.color.bold.accent.blue-grey.text` | 4,5 | 6,66 | 6,66 |
| `card.color.bold.accent.blue-grey.background.hovered` | `card.color.bold.accent.blue-grey.text` | 4,5 | 8,78 | 8,78 |
| `card.color.bold.accent.blue-grey.background.pressed` | `card.color.bold.accent.blue-grey.text` | 4,5 | 10,30 | 10,30 |
| `card.color.bold.accent.blue-grey.background.default` | `card.color.bold.accent.blue-grey.icon` | 3 | 6,66 | 6,66 |
| `card.color.bold.accent.blue-grey.background.hovered` | `card.color.bold.accent.blue-grey.icon` | 3 | 8,78 | 8,78 |
| `card.color.bold.accent.blue-grey.background.pressed` | `card.color.bold.accent.blue-grey.icon` | 3 | 10,30 | 10,30 |
| `card.color.outlined.surface.default` | `text.neutral.boldest.default` | 4,5 | 14,52 | 15,82 |
| `card.color.outlined.surface.hovered` | `text.neutral.boldest.default` | 4,5 | 13,67 | 12,22 |
| `card.color.outlined.surface.pressed` | `text.neutral.boldest.default` | 4,5 | 13,20 | 9,92 |
| `card.color.outlined.surface.default` | `text.neutral.subtle.default` | 4,5 | 7,42 | 9,13 |
| `card.color.outlined.surface.hovered` | `text.neutral.subtle.default` | 4,5 | 6,99 | 7,05 |
| `card.color.outlined.surface.pressed` | `text.neutral.subtle.default` | 4,5 | 6,75 | 5,72 |
| `card.color.outlined.surface.default` | `icon.neutral.bold` | 3 | 7,42 | 14,30 |
| `card.color.outlined.surface.hovered` | `icon.neutral.bold` | 3 | 6,99 | 11,05 |
| `card.color.outlined.surface.pressed` | `icon.neutral.bold` | 3 | 6,75 | 8,97 |
| `card.color.raised.surface.default` | `text.neutral.boldest.default` | 4,5 | 14,52 | 14,04 |
| `card.color.raised.surface.hovered` | `text.neutral.boldest.default` | 4,5 | 13,67 | 12,22 |
| `card.color.raised.surface.pressed` | `text.neutral.boldest.default` | 4,5 | 13,20 | 9,92 |
| `card.color.raised.surface.default` | `text.neutral.subtle.default` | 4,5 | 7,42 | 8,10 |
| `card.color.raised.surface.hovered` | `text.neutral.subtle.default` | 4,5 | 6,99 | 7,05 |
| `card.color.raised.surface.pressed` | `text.neutral.subtle.default` | 4,5 | 6,75 | 5,72 |
| `card.color.raised.surface.default` | `icon.neutral.bold` | 3 | 7,42 | 12,69 |
| `card.color.raised.surface.hovered` | `icon.neutral.bold` | 3 | 6,99 | 11,05 |
| `card.color.raised.surface.pressed` | `icon.neutral.bold` | 3 | 6,75 | 8,97 |
| `card.color.subtle.neutral.background.default` | `text.neutral.boldest.default` | 4,5 | 13,65 | 9,98 |
| `card.color.subtle.neutral.background.hovered` | `text.neutral.boldest.default` | 4,5 | 12,34 | 8,59 |
| `card.color.subtle.neutral.background.pressed` | `text.neutral.boldest.default` | 4,5 | 10,67 | 6,97 |
| `card.color.subtle.neutral.background.default` | `text.neutral.subtle.default` | 4,5 | 6,97 | 5,76 |
| `card.color.subtle.neutral.background.hovered` | `text.neutral.subtle.default` | 4,5 | 6,31 | 4,96 |
| `card.color.subtle.neutral.background.pressed` | `text.neutral.subtle.default` | 4,5 | 5,45 | 4,02 ✗ |
| `card.color.subtle.neutral.background.default` | `icon.neutral.bold` | 3 | 6,97 | 9,03 |
| `card.color.subtle.neutral.background.hovered` | `icon.neutral.bold` | 3 | 6,31 | 7,77 |
| `card.color.subtle.neutral.background.pressed` | `icon.neutral.bold` | 3 | 5,45 | 6,31 |
| `card.color.subtle.comete.background.default` | `text.neutral.boldest.default` | 4,5 | 12,23 | 8,34 |
| `card.color.subtle.comete.background.hovered` | `text.neutral.boldest.default` | 4,5 | 10,83 | 6,76 |
| `card.color.subtle.comete.background.pressed` | `text.neutral.boldest.default` | 4,5 | 8,92 | 5,01 |
| `card.color.subtle.comete.background.default` | `text.neutral.subtle.default` | 4,5 | 6,25 | 4,82 |
| `card.color.subtle.comete.background.hovered` | `text.neutral.subtle.default` | 4,5 | 5,53 | 3,90 ✗ |
| `card.color.subtle.comete.background.pressed` | `text.neutral.subtle.default` | 4,5 | 4,56 | 2,89 ✗ |
| `card.color.subtle.comete.background.default` | `icon.neutral.bold` | 3 | 6,25 | 7,55 |
| `card.color.subtle.comete.background.hovered` | `icon.neutral.bold` | 3 | 5,53 | 6,11 |
| `card.color.subtle.comete.background.pressed` | `icon.neutral.bold` | 3 | 4,56 | 4,53 |
| `card.color.subtle.brand.background.default` | `text.neutral.boldest.default` | 4,5 | 12,23 | 8,34 |
| `card.color.subtle.brand.background.hovered` | `text.neutral.boldest.default` | 4,5 | 10,83 | 6,76 |
| `card.color.subtle.brand.background.pressed` | `text.neutral.boldest.default` | 4,5 | 8,92 | 5,01 |
| `card.color.subtle.brand.background.default` | `text.neutral.subtle.default` | 4,5 | 6,25 | 4,82 |
| `card.color.subtle.brand.background.hovered` | `text.neutral.subtle.default` | 4,5 | 5,53 | 3,90 ✗ |
| `card.color.subtle.brand.background.pressed` | `text.neutral.subtle.default` | 4,5 | 4,56 | 2,89 ✗ |
| `card.color.subtle.brand.background.default` | `icon.neutral.bold` | 3 | 6,25 | 7,55 |
| `card.color.subtle.brand.background.hovered` | `icon.neutral.bold` | 3 | 5,53 | 6,11 |
| `card.color.subtle.brand.background.pressed` | `icon.neutral.bold` | 3 | 4,56 | 4,53 |
| `card.color.subtle.success.background.default` | `text.neutral.boldest.default` | 4,5 | 12,85 | 13,90 |
| `card.color.subtle.success.background.hovered` | `text.neutral.boldest.default` | 4,5 | 11,49 | 8,59 |
| `card.color.subtle.success.background.pressed` | `text.neutral.boldest.default` | 4,5 | 9,75 | 6,99 |
| `card.color.subtle.success.background.default` | `text.neutral.subtle.default` | 4,5 | 6,56 | 8,02 |
| `card.color.subtle.success.background.hovered` | `text.neutral.subtle.default` | 4,5 | 5,87 | 4,95 |
| `card.color.subtle.success.background.pressed` | `text.neutral.subtle.default` | 4,5 | 4,98 | 4,03 ✗ |
| `card.color.subtle.success.background.default` | `icon.neutral.bold` | 3 | 6,56 | 12,57 |
| `card.color.subtle.success.background.hovered` | `icon.neutral.bold` | 3 | 5,87 | 7,76 |
| `card.color.subtle.success.background.pressed` | `icon.neutral.bold` | 3 | 4,98 | 6,32 |
| `card.color.subtle.warning.background.default` | `text.neutral.boldest.default` | 4,5 | 13,40 | 13,66 |
| `card.color.subtle.warning.background.hovered` | `text.neutral.boldest.default` | 4,5 | 12,01 | 7,38 |
| `card.color.subtle.warning.background.pressed` | `text.neutral.boldest.default` | 4,5 | 10,45 | 5,58 |
| `card.color.subtle.warning.background.default` | `text.neutral.subtle.default` | 4,5 | 6,85 | 7,89 |
| `card.color.subtle.warning.background.hovered` | `text.neutral.subtle.default` | 4,5 | 6,14 | 4,26 ✗ |
| `card.color.subtle.warning.background.pressed` | `text.neutral.subtle.default` | 4,5 | 5,34 | 3,22 ✗ |
| `card.color.subtle.warning.background.default` | `icon.neutral.bold` | 3 | 6,85 | 12,36 |
| `card.color.subtle.warning.background.hovered` | `icon.neutral.bold` | 3 | 6,14 | 6,67 |
| `card.color.subtle.warning.background.pressed` | `icon.neutral.bold` | 3 | 5,34 | 5,04 |
| `card.color.subtle.critical.background.default` | `text.neutral.boldest.default` | 4,5 | 11,83 | 15,78 |
| `card.color.subtle.critical.background.hovered` | `text.neutral.boldest.default` | 4,5 | 9,92 | 9,35 |
| `card.color.subtle.critical.background.pressed` | `text.neutral.boldest.default` | 4,5 | 7,57 | 7,68 |
| `card.color.subtle.critical.background.default` | `text.neutral.subtle.default` | 4,5 | 6,05 | 9,10 |
| `card.color.subtle.critical.background.hovered` | `text.neutral.subtle.default` | 4,5 | 5,07 | 5,39 |
| `card.color.subtle.critical.background.pressed` | `text.neutral.subtle.default` | 4,5 | 3,87 ✗ | 4,43 ✗ |
| `card.color.subtle.critical.background.default` | `icon.neutral.bold` | 3 | 6,05 | 14,26 |
| `card.color.subtle.critical.background.hovered` | `icon.neutral.bold` | 3 | 5,07 | 8,45 |
| `card.color.subtle.critical.background.pressed` | `icon.neutral.bold` | 3 | 3,87 | 6,95 |
| `card.color.subtle.information.background.default` | `text.neutral.boldest.default` | 4,5 | 12,52 | 12,57 |
| `card.color.subtle.information.background.hovered` | `text.neutral.boldest.default` | 4,5 | 10,63 | 9,41 |
| `card.color.subtle.information.background.pressed` | `text.neutral.boldest.default` | 4,5 | 8,21 | 7,46 |
| `card.color.subtle.information.background.default` | `text.neutral.subtle.default` | 4,5 | 6,40 | 7,26 |
| `card.color.subtle.information.background.hovered` | `text.neutral.subtle.default` | 4,5 | 5,43 | 5,43 |
| `card.color.subtle.information.background.pressed` | `text.neutral.subtle.default` | 4,5 | 4,20 ✗ | 4,30 ✗ |
| `card.color.subtle.information.background.default` | `icon.neutral.bold` | 3 | 6,40 | 11,37 |
| `card.color.subtle.information.background.hovered` | `icon.neutral.bold` | 3 | 5,43 | 8,51 |
| `card.color.subtle.information.background.pressed` | `icon.neutral.bold` | 3 | 4,20 | 6,74 |
| `card.color.subtle.accent.purple.background.default` | `text.neutral.boldest.default` | 4,5 | 11,95 | 13,85 |
| `card.color.subtle.accent.purple.background.hovered` | `text.neutral.boldest.default` | 4,5 | 9,98 | 9,12 |
| `card.color.subtle.accent.purple.background.pressed` | `text.neutral.boldest.default` | 4,5 | 7,63 | 7,62 |
| `card.color.subtle.accent.purple.background.default` | `text.neutral.subtle.default` | 4,5 | 6,10 | 7,99 |
| `card.color.subtle.accent.purple.background.hovered` | `text.neutral.subtle.default` | 4,5 | 5,10 | 5,26 |
| `card.color.subtle.accent.purple.background.pressed` | `text.neutral.subtle.default` | 4,5 | 3,90 ✗ | 4,39 ✗ |
| `card.color.subtle.accent.purple.background.default` | `icon.neutral.bold` | 3 | 6,10 | 12,52 |
| `card.color.subtle.accent.purple.background.hovered` | `icon.neutral.bold` | 3 | 5,10 | 8,25 |
| `card.color.subtle.accent.purple.background.pressed` | `icon.neutral.bold` | 3 | 3,90 | 6,89 |
| `card.color.subtle.accent.teal.background.default` | `text.neutral.boldest.default` | 4,5 | 12,29 | 13,77 |
| `card.color.subtle.accent.teal.background.hovered` | `text.neutral.boldest.default` | 4,5 | 10,44 | 9,83 |
| `card.color.subtle.accent.teal.background.pressed` | `text.neutral.boldest.default` | 4,5 | 8,16 | 8,17 |
| `card.color.subtle.accent.teal.background.default` | `text.neutral.subtle.default` | 4,5 | 6,28 | 7,95 |
| `card.color.subtle.accent.teal.background.hovered` | `text.neutral.subtle.default` | 4,5 | 5,33 | 5,67 |
| `card.color.subtle.accent.teal.background.pressed` | `text.neutral.subtle.default` | 4,5 | 4,17 ✗ | 4,71 |
| `card.color.subtle.accent.teal.background.default` | `icon.neutral.bold` | 3 | 6,28 | 12,45 |
| `card.color.subtle.accent.teal.background.hovered` | `icon.neutral.bold` | 3 | 5,33 | 8,88 |
| `card.color.subtle.accent.teal.background.pressed` | `icon.neutral.bold` | 3 | 4,17 | 7,39 |
| `card.color.subtle.accent.turquoise.background.default` | `text.neutral.boldest.default` | 4,5 | 13,10 | 12,28 |
| `card.color.subtle.accent.turquoise.background.hovered` | `text.neutral.boldest.default` | 4,5 | 12,19 | 7,23 |
| `card.color.subtle.accent.turquoise.background.pressed` | `text.neutral.boldest.default` | 4,5 | 11,65 | 5,41 |
| `card.color.subtle.accent.turquoise.background.default` | `text.neutral.subtle.default` | 4,5 | 6,70 | 7,09 |
| `card.color.subtle.accent.turquoise.background.hovered` | `text.neutral.subtle.default` | 4,5 | 6,23 | 4,17 ✗ |
| `card.color.subtle.accent.turquoise.background.pressed` | `text.neutral.subtle.default` | 4,5 | 5,95 | 3,12 ✗ |
| `card.color.subtle.accent.turquoise.background.default` | `icon.neutral.bold` | 3 | 6,70 | 11,10 |
| `card.color.subtle.accent.turquoise.background.hovered` | `icon.neutral.bold` | 3 | 6,23 | 6,54 |
| `card.color.subtle.accent.turquoise.background.pressed` | `icon.neutral.bold` | 3 | 5,95 | 4,90 |
| `card.color.subtle.accent.magenta.background.default` | `text.neutral.boldest.default` | 4,5 | 12,53 | 14,30 |
| `card.color.subtle.accent.magenta.background.hovered` | `text.neutral.boldest.default` | 4,5 | 10,74 | 9,18 |
| `card.color.subtle.accent.magenta.background.pressed` | `text.neutral.boldest.default` | 4,5 | 8,33 | 7,65 |
| `card.color.subtle.accent.magenta.background.default` | `text.neutral.subtle.default` | 4,5 | 6,40 | 8,25 |
| `card.color.subtle.accent.magenta.background.hovered` | `text.neutral.subtle.default` | 4,5 | 5,49 | 5,30 |
| `card.color.subtle.accent.magenta.background.pressed` | `text.neutral.subtle.default` | 4,5 | 4,26 ✗ | 4,41 ✗ |
| `card.color.subtle.accent.magenta.background.default` | `icon.neutral.bold` | 3 | 6,40 | 12,93 |
| `card.color.subtle.accent.magenta.background.hovered` | `icon.neutral.bold` | 3 | 5,49 | 8,30 |
| `card.color.subtle.accent.magenta.background.pressed` | `icon.neutral.bold` | 3 | 4,26 | 6,92 |
| `card.color.subtle.accent.blue-grey.background.default` | `text.neutral.boldest.default` | 4,5 | 12,39 | 14,43 |
| `card.color.subtle.accent.blue-grey.background.hovered` | `text.neutral.boldest.default` | 4,5 | 10,22 | 11,25 |
| `card.color.subtle.accent.blue-grey.background.pressed` | `text.neutral.boldest.default` | 4,5 | 7,28 | 9,68 |
| `card.color.subtle.accent.blue-grey.background.default` | `text.neutral.subtle.default` | 4,5 | 6,33 | 8,33 |
| `card.color.subtle.accent.blue-grey.background.hovered` | `text.neutral.subtle.default` | 4,5 | 5,22 | 6,49 |
| `card.color.subtle.accent.blue-grey.background.pressed` | `text.neutral.subtle.default` | 4,5 | 3,72 ✗ | 5,58 |
| `card.color.subtle.accent.blue-grey.background.default` | `icon.neutral.bold` | 3 | 6,33 | 13,05 |
| `card.color.subtle.accent.blue-grey.background.hovered` | `icon.neutral.bold` | 3 | 5,22 | 10,17 |
| `card.color.subtle.accent.blue-grey.background.pressed` | `icon.neutral.bold` | 3 | 3,72 | 8,75 |
| `page-bar.color.compact.background` | `page-bar.color.title` | 4,5 | 14,52 | 15,82 |
| `page-bar.color.compact.background` | `page-bar.color.subtitle` | 4,5 | 7,42 | 9,13 |
| `quick-actions-menu.item.color.background.default` | `quick-actions-menu.item.color.text` | 4,5 | 13,65 | 9,98 |
| `quick-actions-menu.item.color.background.hovered` | `quick-actions-menu.item.color.text` | 4,5 | 12,34 | 8,59 |
| `quick-actions-menu.item.color.background.pressed` | `quick-actions-menu.item.color.text` | 4,5 | 10,67 | 6,97 |
| `side-nav.color.item-selected.background.default` | `side-nav.color.item-selected.text` | 4,5 | 6,06 | 8,92 |
| `side-nav.color.item-selected.background.hovered` | `side-nav.color.item-selected.text` | 4,5 | 5,36 | 6,62 |
| `side-nav.color.item-selected.background.pressed` | `side-nav.color.item-selected.text` | 4,5 | 4,42 ✗ | 5,36 |
| `side-nav.color.surface.background` | `side-nav.color.header.title` | 4,5 | 14,52 | 15,82 |
| `side-nav.color.surface.background` | `side-nav.color.header.subtitle` | 4,5 | 7,42 | 9,13 |
| `side-nav.color.surface.background` | `side-nav.color.item.text` | 4,5 | 7,42 | 9,13 |
| `side-nav.color.surface.background` | `side-nav.color.section-title` | 4,5 | 7,42 | 9,13 |
| `side-nav.color.surface.background` | `side-nav.color.empty.title` | 4,5 | 14,52 | 15,82 |
| `side-nav.color.surface.background` | `side-nav.color.empty.description` | 4,5 | 7,42 | 9,13 |

## Dépréciés (159)

| Token | CSS | Raison et remplaçant |
|---|---|---|
| `background.comete.subtlest.default` | `--background-comete-subtlest-default` | Remplacé par `background.comete.primary.subtlest.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `background.comete.subtlest.hovered` | `--background-comete-subtlest-hovered` | Remplacé par `background.comete.primary.subtlest.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `background.comete.subtlest.pressed` | `--background-comete-subtlest-pressed` | Remplacé par `background.comete.primary.subtlest.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `background.comete.subtle.default` | `--background-comete-subtle-default` | Remplacé par `background.comete.primary.subtle.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `background.comete.subtle.hovered` | `--background-comete-subtle-hovered` | Remplacé par `background.comete.primary.subtle.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `background.comete.subtle.pressed` | `--background-comete-subtle-pressed` | Remplacé par `background.comete.primary.subtle.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `background.comete.bold.default` | `--background-comete-bold-default` | Remplacé par `background.comete.primary.bold.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `background.comete.bold.hovered` | `--background-comete-bold-hovered` | Remplacé par `background.comete.primary.bold.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `background.comete.bold.pressed` | `--background-comete-bold-pressed` | Remplacé par `background.comete.primary.bold.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `background.comete.boldest.default` | `--background-comete-boldest-default` | Remplacé par `background.comete.primary.boldest.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `background.comete.boldest.hovered` | `--background-comete-boldest-hovered` | Remplacé par `background.comete.primary.boldest.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `background.comete.boldest.pressed` | `--background-comete-boldest-pressed` | Remplacé par `background.comete.primary.boldest.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `background.disabled.default` | `--background-disabled-default` | Sans remplaçant direct : le disabled passe par l'opacité (opacity.disabled du composant). Supprimé quand le DS et les apps auront migré. |
| `surface.overlay.success` | `--surface-overlay-success` | Sans remplaçant direct : une surface ne porte pas de sens. Poser le contenu sur surface.overlay.default et porter le statut par un background ou un SectionMessage. |
| `surface.overlay.warning` | `--surface-overlay-warning` | Sans remplaçant direct : une surface ne porte pas de sens. Poser le contenu sur surface.overlay.default et porter le statut par un background ou un SectionMessage. |
| `surface.overlay.critical` | `--surface-overlay-critical` | Sans remplaçant direct : une surface ne porte pas de sens. Poser le contenu sur surface.overlay.default et porter le statut par un background ou un SectionMessage. |
| `surface.overlay.information` | `--surface-overlay-information` | Sans remplaçant direct : une surface ne porte pas de sens. Poser le contenu sur surface.overlay.default et porter le statut par un background ou un SectionMessage. |
| `surface.overlay.accent.purple` | `--surface-overlay-accent-purple` | Sans remplaçant direct : une surface ne porte pas de sens. Poser le contenu sur surface.overlay.default et porter le statut par un background ou un SectionMessage. |
| `surface.overlay.accent.teal` | `--surface-overlay-accent-teal` | Sans remplaçant direct : une surface ne porte pas de sens. Poser le contenu sur surface.overlay.default et porter le statut par un background ou un SectionMessage. |
| `surface.overlay.accent.turquoise` | `--surface-overlay-accent-turquoise` | Sans remplaçant direct : une surface ne porte pas de sens. Poser le contenu sur surface.overlay.default et porter le statut par un background ou un SectionMessage. |
| `surface.overlay.accent.magenta` | `--surface-overlay-accent-magenta` | Sans remplaçant direct : une surface ne porte pas de sens. Poser le contenu sur surface.overlay.default et porter le statut par un background ou un SectionMessage. |
| `surface.overlay.accent.blue-grey` | `--surface-overlay-accent-blue-grey` | Sans remplaçant direct : une surface ne porte pas de sens. Poser le contenu sur surface.overlay.default et porter le statut par un background ou un SectionMessage. |
| `text.default.default` | `--text-default-default` | Remplacé par `text.neutral.boldest.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.default.hovered` | `--text-default-hovered` | Remplacé par `text.neutral.boldest.hovered` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.default.pressed` | `--text-default-pressed` | Remplacé par `text.neutral.boldest.pressed` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.default.subtlest.default` | `--text-default-subtlest-default` | Remplacé par `text.neutral.subtlest.default` (renommage de la famille, tokens 0.77.0). Supprimé quand le DS et les apps auront migré. |
| `text.default.subtlest.hovered` | `--text-default-subtlest-hovered` | Remplacé par `text.neutral.subtlest.hovered` (renommage de la famille, tokens 0.77.0). Supprimé quand le DS et les apps auront migré. |
| `text.default.subtlest.pressed` | `--text-default-subtlest-pressed` | Remplacé par `text.neutral.subtlest.pressed` (renommage de la famille, tokens 0.77.0). Supprimé quand le DS et les apps auront migré. |
| `text.default.subtle.default` | `--text-default-subtle-default` | Remplacé par `text.neutral.subtle.default` (renommage de la famille, tokens 0.77.0). Supprimé quand le DS et les apps auront migré. |
| `text.default.subtle.hovered` | `--text-default-subtle-hovered` | Remplacé par `text.neutral.subtle.hovered` (renommage de la famille, tokens 0.77.0). Supprimé quand le DS et les apps auront migré. |
| `text.default.subtle.pressed` | `--text-default-subtle-pressed` | Remplacé par `text.neutral.subtle.pressed` (renommage de la famille, tokens 0.77.0). Supprimé quand le DS et les apps auront migré. |
| `text.default.bold.default` | `--text-default-bold-default` | Remplacé par `text.neutral.bold.default` (renommage de la famille, tokens 0.77.0). Supprimé quand le DS et les apps auront migré. |
| `text.default.bold.hovered` | `--text-default-bold-hovered` | Remplacé par `text.neutral.bold.hovered` (renommage de la famille, tokens 0.77.0). Supprimé quand le DS et les apps auront migré. |
| `text.default.bold.pressed` | `--text-default-bold-pressed` | Remplacé par `text.neutral.bold.pressed` (renommage de la famille, tokens 0.77.0). Supprimé quand le DS et les apps auront migré. |
| `text.default.boldest.default` | `--text-default-boldest-default` | Remplacé par `text.neutral.boldest.default` (renommage de la famille, tokens 0.77.0). Supprimé quand le DS et les apps auront migré. |
| `text.default.boldest.hovered` | `--text-default-boldest-hovered` | Remplacé par `text.neutral.boldest.hovered` (renommage de la famille, tokens 0.77.0). Supprimé quand le DS et les apps auront migré. |
| `text.default.boldest.pressed` | `--text-default-boldest-pressed` | Remplacé par `text.neutral.boldest.pressed` (renommage de la famille, tokens 0.77.0). Supprimé quand le DS et les apps auront migré. |
| `text.subtlest.default` | `--text-subtlest-default` | Remplacé par `text.neutral.subtlest.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.subtlest.hovered` | `--text-subtlest-hovered` | Remplacé par `text.neutral.subtlest.hovered` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.subtlest.pressed` | `--text-subtlest-pressed` | Remplacé par `text.neutral.subtlest.pressed` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.subtle.default` | `--text-subtle-default` | Remplacé par `text.neutral.subtle.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.subtle.hovered` | `--text-subtle-hovered` | Remplacé par `text.neutral.subtle.hovered` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.subtle.pressed` | `--text-subtle-pressed` | Remplacé par `text.neutral.subtle.pressed` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.inverted.default` | `--text-inverted-default` | Remplacé par `text.inverted.boldest.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.inverted.hovered` | `--text-inverted-hovered` | Remplacé par `text.inverted.boldest.hovered` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.inverted.pressed` | `--text-inverted-pressed` | Remplacé par `text.inverted.boldest.pressed` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.default` | `--text-comete-default` | Remplacé par `text.comete.primary.bold.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.subtlest.default` | `--text-comete-subtlest-default` | Remplacé par `text.comete.primary.subtlest.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.subtlest.hovered` | `--text-comete-subtlest-hovered` | Remplacé par `text.comete.primary.subtlest.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.subtlest.pressed` | `--text-comete-subtlest-pressed` | Remplacé par `text.comete.primary.subtlest.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.subtle.default` | `--text-comete-subtle-default` | Remplacé par `text.comete.primary.subtle.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.subtle.hovered` | `--text-comete-subtle-hovered` | Remplacé par `text.comete.primary.subtle.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.subtle.pressed` | `--text-comete-subtle-pressed` | Remplacé par `text.comete.primary.subtle.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.bold.default` | `--text-comete-bold-default` | Remplacé par `text.comete.primary.bold.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.bold.hovered` | `--text-comete-bold-hovered` | Remplacé par `text.comete.primary.bold.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.bold.pressed` | `--text-comete-bold-pressed` | Remplacé par `text.comete.primary.bold.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.boldest` | `--text-comete-boldest` | Remplacé par `text.comete.primary.boldest.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.boldest.default` | `--text-comete-boldest-default` | Remplacé par `text.comete.primary.boldest.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.boldest.hovered` | `--text-comete-boldest-hovered` | Remplacé par `text.comete.primary.boldest.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.boldest.pressed` | `--text-comete-boldest-pressed` | Remplacé par `text.comete.primary.boldest.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.hovered` | `--text-comete-hovered` | Remplacé par `text.comete.primary.bold.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.comete.pressed` | `--text-comete-pressed` | Remplacé par `text.comete.primary.bold.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.brand.default` | `--text-brand-default` | Remplacé par `text.brand.bold.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.brand.boldest` | `--text-brand-boldest` | Remplacé par `text.brand.boldest.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.brand.hovered` | `--text-brand-hovered` | Remplacé par `text.brand.bold.hovered` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.brand.pressed` | `--text-brand-pressed` | Remplacé par `text.brand.bold.pressed` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.selected` | `--text-selected` | Remplacé par `text.selected.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.success.default` | `--text-success-default` | Remplacé par `text.success.bold.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.success.hovered` | `--text-success-hovered` | Remplacé par `text.success.bold.hovered` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.success.pressed` | `--text-success-pressed` | Remplacé par `text.success.bold.pressed` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.warning.default` | `--text-warning-default` | Remplacé par `text.warning.bold.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.warning.hovered` | `--text-warning-hovered` | Remplacé par `text.warning.bold.hovered` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.warning.pressed` | `--text-warning-pressed` | Remplacé par `text.warning.bold.pressed` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.critical.default` | `--text-critical-default` | Remplacé par `text.critical.bold.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.critical.hovered` | `--text-critical-hovered` | Remplacé par `text.critical.bold.hovered` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.critical.pressed` | `--text-critical-pressed` | Remplacé par `text.critical.bold.pressed` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.information.default` | `--text-information-default` | Remplacé par `text.information.bold.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.information.hovered` | `--text-information-hovered` | Remplacé par `text.information.bold.hovered` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.information.pressed` | `--text-information-pressed` | Remplacé par `text.information.bold.pressed` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.purple.default` | `--text-accent-purple-default` | Remplacé par `text.accent.purple.bold.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.purple.hovered` | `--text-accent-purple-hovered` | Remplacé par `text.accent.purple.bold.hovered` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.purple.pressed` | `--text-accent-purple-pressed` | Remplacé par `text.accent.purple.bold.pressed` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.teal.default` | `--text-accent-teal-default` | Remplacé par `text.accent.teal.bold.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.teal.hovered` | `--text-accent-teal-hovered` | Remplacé par `text.accent.teal.bold.hovered` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.teal.pressed` | `--text-accent-teal-pressed` | Remplacé par `text.accent.teal.bold.pressed` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.turquoise.default` | `--text-accent-turquoise-default` | Remplacé par `text.accent.turquoise.bold.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.turquoise.hovered` | `--text-accent-turquoise-hovered` | Remplacé par `text.accent.turquoise.bold.hovered` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.turquoise.pressed` | `--text-accent-turquoise-pressed` | Remplacé par `text.accent.turquoise.bold.pressed` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.magenta.default` | `--text-accent-magenta-default` | Remplacé par `text.accent.magenta.bold.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.magenta.hovered` | `--text-accent-magenta-hovered` | Remplacé par `text.accent.magenta.bold.hovered` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.magenta.pressed` | `--text-accent-magenta-pressed` | Remplacé par `text.accent.magenta.bold.pressed` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.blue-grey.default` | `--text-accent-blue-grey-default` | Remplacé par `text.accent.blue-grey.bold.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.blue-grey.hovered` | `--text-accent-blue-grey-hovered` | Remplacé par `text.accent.blue-grey.bold.hovered` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.accent.blue-grey.pressed` | `--text-accent-blue-grey-pressed` | Remplacé par `text.accent.blue-grey.bold.pressed` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.disabled` | `--text-disabled` | Sans remplaçant direct : le disabled passe par l'opacité (opacity.disabled du composant). Supprimé quand le DS et les apps auront migré. |
| `text.link.default` | `--text-link-default` | Sans remplaçant direct : un lien est un Button link (button.color.link.*). Supprimé quand les apps consommatrices auront migré. |
| `text.link.hovered` | `--text-link-hovered` | Sans remplaçant direct : un lien est un Button link (button.color.link.*). Supprimé quand les apps consommatrices auront migré. |
| `text.link.pressed` | `--text-link-pressed` | Sans remplaçant direct : un lien est un Button link (button.color.link.*). Supprimé quand les apps consommatrices auront migré. |
| `text.subtle-inverted` | `--text-subtle-inverted` | Remplacé par `text.inverted.subtle.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-light-surface` | `--text-on-light-surface` | Remplacé par `text.on-light-surface.neutral.boldest.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-light-surface.comete.subtlest.default` | `--text-on-light-surface-comete-subtlest-default` | Remplacé par `text.on-light-surface.comete.primary.subtlest.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-light-surface.comete.subtlest.hovered` | `--text-on-light-surface-comete-subtlest-hovered` | Remplacé par `text.on-light-surface.comete.primary.subtlest.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-light-surface.comete.subtlest.pressed` | `--text-on-light-surface-comete-subtlest-pressed` | Remplacé par `text.on-light-surface.comete.primary.subtlest.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-light-surface.comete.subtle.default` | `--text-on-light-surface-comete-subtle-default` | Remplacé par `text.on-light-surface.comete.primary.subtle.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-light-surface.comete.subtle.hovered` | `--text-on-light-surface-comete-subtle-hovered` | Remplacé par `text.on-light-surface.comete.primary.subtle.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-light-surface.comete.subtle.pressed` | `--text-on-light-surface-comete-subtle-pressed` | Remplacé par `text.on-light-surface.comete.primary.subtle.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-light-surface.comete.bold.default` | `--text-on-light-surface-comete-bold-default` | Remplacé par `text.on-light-surface.comete.primary.bold.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-light-surface.comete.bold.hovered` | `--text-on-light-surface-comete-bold-hovered` | Remplacé par `text.on-light-surface.comete.primary.bold.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-light-surface.comete.bold.pressed` | `--text-on-light-surface-comete-bold-pressed` | Remplacé par `text.on-light-surface.comete.primary.bold.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-light-surface.comete.boldest.default` | `--text-on-light-surface-comete-boldest-default` | Remplacé par `text.on-light-surface.comete.primary.boldest.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-light-surface.comete.boldest.hovered` | `--text-on-light-surface-comete-boldest-hovered` | Remplacé par `text.on-light-surface.comete.primary.boldest.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-light-surface.comete.boldest.pressed` | `--text-on-light-surface-comete-boldest-pressed` | Remplacé par `text.on-light-surface.comete.primary.boldest.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-dark-surface` | `--text-on-dark-surface` | Remplacé par `text.on-dark-surface.neutral.boldest.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-dark-surface.comete.subtlest.default` | `--text-on-dark-surface-comete-subtlest-default` | Remplacé par `text.on-dark-surface.comete.primary.subtlest.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-dark-surface.comete.subtlest.hovered` | `--text-on-dark-surface-comete-subtlest-hovered` | Remplacé par `text.on-dark-surface.comete.primary.subtlest.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-dark-surface.comete.subtlest.pressed` | `--text-on-dark-surface-comete-subtlest-pressed` | Remplacé par `text.on-dark-surface.comete.primary.subtlest.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-dark-surface.comete.subtle.default` | `--text-on-dark-surface-comete-subtle-default` | Remplacé par `text.on-dark-surface.comete.primary.subtle.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-dark-surface.comete.subtle.hovered` | `--text-on-dark-surface-comete-subtle-hovered` | Remplacé par `text.on-dark-surface.comete.primary.subtle.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-dark-surface.comete.subtle.pressed` | `--text-on-dark-surface-comete-subtle-pressed` | Remplacé par `text.on-dark-surface.comete.primary.subtle.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-dark-surface.comete.bold.default` | `--text-on-dark-surface-comete-bold-default` | Remplacé par `text.on-dark-surface.comete.primary.bold.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-dark-surface.comete.bold.hovered` | `--text-on-dark-surface-comete-bold-hovered` | Remplacé par `text.on-dark-surface.comete.primary.bold.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-dark-surface.comete.bold.pressed` | `--text-on-dark-surface-comete-bold-pressed` | Remplacé par `text.on-dark-surface.comete.primary.bold.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-dark-surface.comete.boldest.default` | `--text-on-dark-surface-comete-boldest-default` | Remplacé par `text.on-dark-surface.comete.primary.boldest.default` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-dark-surface.comete.boldest.hovered` | `--text-on-dark-surface-comete-boldest-hovered` | Remplacé par `text.on-dark-surface.comete.primary.boldest.hovered` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `text.on-dark-surface.comete.boldest.pressed` | `--text-on-dark-surface-comete-boldest-pressed` | Remplacé par `text.on-dark-surface.comete.primary.boldest.pressed` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `border.neutral` | `--border-neutral` | Remplacé par `border.neutral.boldest` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `border.surface.overlay` | `--border-surface-overlay` | Remplacé par `border.surface.overlay-outer` (contour double des calques, tokens 0.83.0). Supprimé quand le DS et les apps auront migré. |
| `border.default` | `--border-default` | Remplacé par `border.neutral.subtle` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `border.subtle` | `--border-subtle` | Remplacé par `border.neutral.subtlest` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `border.bold` | `--border-bold` | Remplacé par `border.neutral.bold` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `border.comete.subtle` | `--border-comete-subtle` | Remplacé par `border.comete.primary.subtle` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `border.comete.bold` | `--border-comete-bold` | Remplacé par `border.comete.primary.bold` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `border.comete.boldest` | `--border-comete-boldest` | Remplacé par `border.comete.primary.boldest` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `border.selected` | `--border-selected` | Remplacé par `border.selected.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `border.disabled` | `--border-disabled` | Sans remplaçant direct : le disabled passe par l'opacité (opacity.disabled du composant). Supprimé quand le DS et les apps auront migré. |
| `border.night.subtle` | `--border-night-subtle` | Remplacé par `border.cycle.night.subtle` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `border.night.bold` | `--border-night-bold` | Remplacé par `border.cycle.night.bold` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `border.day.subtle` | `--border-day-subtle` | Remplacé par `border.cycle.day.subtle` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `border.day.bold` | `--border-day-bold` | Remplacé par `border.cycle.day.bold` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `border.focused` | `--border-focused` | Remplacé par `border.focused.default` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `border.on-dark-surface.comete` | `--border-on-dark-surface-comete` | Remplacé par `border.on-dark-surface.comete.primary` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `border.on-light-surface.comete` | `--border-on-light-surface-comete` | Remplacé par `border.on-light-surface.comete.primary` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `border.focus-inverted` | `--border-focus-inverted` | Remplacé par `border.focused.inverted` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `icon.default` | `--icon-default` | Remplacé par `icon.neutral.bold` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `icon.subtlest` | `--icon-subtlest` | Remplacé par `icon.neutral.subtlest` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `icon.subtle` | `--icon-subtle` | Remplacé par `icon.neutral.subtle` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `icon.bold` | `--icon-bold` | Remplacé par `icon.neutral.boldest` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `icon.comete` | `--icon-comete` | Remplacé par `icon.comete.primary` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `icon.comete.default` | `--icon-comete-default` | Remplacé par `icon.comete.primary` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `icon.comete.boldest` | `--icon-comete-boldest` | Sans remplaçant direct : déprécié dans Figma (tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `icon.brand.default` | `--icon-brand-default` | Remplacé par `icon.brand` (renommage, tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `icon.brand.boldest` | `--icon-brand-boldest` | Sans remplaçant direct : déprécié dans Figma (tokens 0.52.0). Supprimé quand le DS et les apps auront migré. |
| `icon.disabled` | `--icon-disabled` | Sans remplaçant direct : le disabled passe par l'opacité (opacity.disabled du composant). Supprimé quand le DS et les apps auront migré. |
| `icon.night` | `--icon-night` | Remplacé par `icon.cycle.night` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `icon.day` | `--icon-day` | Remplacé par `icon.cycle.day` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `icon.on-light-surface.comete` | `--icon-on-light-surface-comete` | Remplacé par `icon.on-light-surface.comete.primary` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `icon.on-dark-surface.comete` | `--icon-on-dark-surface-comete` | Remplacé par `icon.on-dark-surface.comete.primary` (renommage, tokens 0.63.0). Supprimé quand le DS et les apps auront migré. |
| `card.elevation.outlined.hovered` | `--card-elevation-outlined-hovered` | Remplacé par `card.color.outlined.surface.hovered` (la carte outlined réagit par sa surface, tokens 0.100.0). Supprimé quand le DS et les apps auront migré. |
| `card.elevation.outlined.pressed` | `--card-elevation-outlined-pressed` | Remplacé par `card.color.outlined.surface.pressed` (la carte outlined réagit par sa surface, tokens 0.100.0). Supprimé quand le DS et les apps auront migré. |
