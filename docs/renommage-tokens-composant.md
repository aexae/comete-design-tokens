# Renommage des tokens de composant (proposition, 2026-11-26)

> **Obsolète depuis le 2026-12-03.** Cette table appliquait l’ordre « variante d’abord ». Axel a retenu l’ordre « catégorie d’abord » (README, « Tokens de composant : nommage »), déjà suivi par la plupart des familles. La colonne « Nouveau » ne s’applique plus. Les familles restant à mettre en conformité sont listées dans TODO.md. Table conservée pour l’historique.

Table ancien → nouveau, à valider avant exécution. Règle : README, section « Tokens de composant : nommage », vérifiée par `tests/component-naming.test.ts`. Noms CSS : points remplacés par des tirets (`button.contained.critical.color.background.hovered` → `--button-contained-critical-color-background-hovered`).

492 tokens : 476 renommés (dont les 15 de `quick-actions-menu`, déjà faits en 0.48.0), 16 inchangés.

**En attente d'arbitrage** : `quick-actions-menu.item.color.background.default` pointe vers `surface.default` alors que `hovered` et `pressed` pointent vers `background.neutral.subtlest.*` (doctrine surface / background à rediscuter). Le test de garde échouera tant que ce point n'est pas tranché.

## autosave-indicator (7)

| Ancien | Nouveau | Valeur |
|---|---|---|
| `autosave-indicator.color.default.text` | `autosave-indicator.default.color.text` | `{text.default.default}` |
| `autosave-indicator.color.default.icon` | `autosave-indicator.default.color.icon` | `{icon.default}` |
| `autosave-indicator.color.success.text` | `autosave-indicator.success.color.text` | `{text.success.default}` |
| `autosave-indicator.color.success.icon` | `autosave-indicator.success.color.icon` | `{icon.success}` |
| `autosave-indicator.color.critical.text` | `autosave-indicator.critical.color.text` | `{text.critical.default}` |
| `autosave-indicator.color.critical.icon` | `autosave-indicator.critical.color.icon` | `{icon.critical}` |
| `autosave-indicator.spacing.gap` | = | `{Space025}` |

## avatar-group (14)

| Ancien | Nouveau | Valeur |
|---|---|---|
| `avatar-group.border-width.xsmall` | `avatar-group.xsmall.border-width` | `{Size0125}` |
| `avatar-group.border-width.small` | `avatar-group.small.border-width` | `{Size0125}` |
| `avatar-group.border-width.medium` | `avatar-group.medium.border-width` | `{Size025}` |
| `avatar-group.border-width.large` | `avatar-group.large.border-width` | `{Size025}` |
| `avatar-group.border-width.xlarge` | `avatar-group.xlarge.border-width` | `{Size025}` |
| `avatar-group.border-width.xxlarge` | `avatar-group.xxlarge.border-width` | `{Size0375}` |
| `avatar-group.border-width.xxxlarge` | `avatar-group.xxxlarge.border-width` | `{Size050}` |
| `avatar-group.spacing.overlap.xsmall` | `avatar-group.xsmall.spacing.overlap` | `-4px` |
| `avatar-group.spacing.overlap.small` | `avatar-group.small.spacing.overlap` | `-6px` |
| `avatar-group.spacing.overlap.medium` | `avatar-group.medium.spacing.overlap` | `-8px` |
| `avatar-group.spacing.overlap.large` | `avatar-group.large.spacing.overlap` | `-10px` |
| `avatar-group.spacing.overlap.xlarge` | `avatar-group.xlarge.spacing.overlap` | `-16px` |
| `avatar-group.spacing.overlap.xxlarge` | `avatar-group.xxlarge.spacing.overlap` | `-24px` |
| `avatar-group.spacing.overlap.xxxlarge` | `avatar-group.xxxlarge.spacing.overlap` | `-32px` |

## avatar (54)

| Ancien | Nouveau | Valeur |
|---|---|---|
| `avatar.color.neutral.background.default` | `avatar.neutral.color.background.default` | `{background.neutral.subtle.default}` |
| `avatar.color.neutral.background.hovered` | `avatar.neutral.color.background.hovered` | `{background.neutral.subtle.hovered}` |
| `avatar.color.neutral.background.pressed` | `avatar.neutral.color.background.pressed` | `{background.neutral.subtle.pressed}` |
| `avatar.color.neutral.text` | `avatar.neutral.color.text` | `{text.default.default}` |
| `avatar.color.neutral.icon` | `avatar.neutral.color.icon` | `{icon.default}` |
| `avatar.color.comete.background.default` | `avatar.comete.color.background.default` | `{background.comete.subtlest.default}` |
| `avatar.color.comete.background.hovered` | `avatar.comete.color.background.hovered` | `{background.comete.subtlest.hovered}` |
| `avatar.color.comete.background.pressed` | `avatar.comete.color.background.pressed` | `{background.comete.subtlest.pressed}` |
| `avatar.color.comete.text` | `avatar.comete.color.text` | `{text.comete.default}` |
| `avatar.color.comete.icon` | `avatar.comete.color.icon` | `{icon.comete.default}` |
| `avatar.color.accent-purple.background.default` | `avatar.accent-purple.color.background.default` | `{background.accent.purple.subtlest.default}` |
| `avatar.color.accent-purple.background.hovered` | `avatar.accent-purple.color.background.hovered` | `{background.accent.purple.subtlest.hovered}` |
| `avatar.color.accent-purple.background.pressed` | `avatar.accent-purple.color.background.pressed` | `{background.accent.purple.subtlest.pressed}` |
| `avatar.color.accent-purple.text` | `avatar.accent-purple.color.text` | `{text.accent.purple.default}` |
| `avatar.color.accent-purple.icon` | `avatar.accent-purple.color.icon` | `{icon.accent.purple}` |
| `avatar.color.accent-teal.background.default` | `avatar.accent-teal.color.background.default` | `{background.accent.teal.subtlest.default}` |
| `avatar.color.accent-teal.background.hovered` | `avatar.accent-teal.color.background.hovered` | `{background.accent.teal.subtlest.hovered}` |
| `avatar.color.accent-teal.background.pressed` | `avatar.accent-teal.color.background.pressed` | `{background.accent.teal.subtlest.pressed}` |
| `avatar.color.accent-teal.text` | `avatar.accent-teal.color.text` | `{text.accent.teal.default}` |
| `avatar.color.accent-teal.icon` | `avatar.accent-teal.color.icon` | `{icon.accent.teal}` |
| `avatar.color.accent-turquoise.background.default` | `avatar.accent-turquoise.color.background.default` | `{background.accent.turquoise.subtlest.default}` |
| `avatar.color.accent-turquoise.background.hovered` | `avatar.accent-turquoise.color.background.hovered` | `{background.accent.turquoise.subtlest.hovered}` |
| `avatar.color.accent-turquoise.background.pressed` | `avatar.accent-turquoise.color.background.pressed` | `{background.accent.turquoise.subtlest.pressed}` |
| `avatar.color.accent-turquoise.text` | `avatar.accent-turquoise.color.text` | `{text.accent.turquoise.default}` |
| `avatar.color.accent-turquoise.icon` | `avatar.accent-turquoise.color.icon` | `{icon.accent.turquoise}` |
| `avatar.color.accent-magenta.background.default` | `avatar.accent-magenta.color.background.default` | `{background.accent.magenta.subtlest.default}` |
| `avatar.color.accent-magenta.background.hovered` | `avatar.accent-magenta.color.background.hovered` | `{background.accent.magenta.subtlest.hovered}` |
| `avatar.color.accent-magenta.background.pressed` | `avatar.accent-magenta.color.background.pressed` | `{background.accent.magenta.subtlest.pressed}` |
| `avatar.color.accent-magenta.text` | `avatar.accent-magenta.color.text` | `{text.accent.magenta.default}` |
| `avatar.color.accent-magenta.icon` | `avatar.accent-magenta.color.icon` | `{icon.accent.magenta}` |
| `avatar.color.accent-blue-grey.background.default` | `avatar.accent-blue-grey.color.background.default` | `{background.accent.blue-grey.subtlest.default}` |
| `avatar.color.accent-blue-grey.background.hovered` | `avatar.accent-blue-grey.color.background.hovered` | `{background.accent.blue-grey.subtlest.hovered}` |
| `avatar.color.accent-blue-grey.background.pressed` | `avatar.accent-blue-grey.color.background.pressed` | `{background.accent.blue-grey.subtlest.pressed}` |
| `avatar.color.accent-blue-grey.text` | `avatar.accent-blue-grey.color.text` | `{text.accent.blue-grey.default}` |
| `avatar.color.accent-blue-grey.icon` | `avatar.accent-blue-grey.color.icon` | `{icon.accent.blue-grey}` |
| `avatar.color.selected.background` | `avatar.color.background.selected` | `{background.selected.subtle.default}` |
| `avatar.color.selected.text` | `avatar.color.text.selected` | `{text.selected}` |
| `avatar.color.selected.icon` | `avatar.color.icon.selected` | `{icon.selected}` |
| `avatar.size.xsmall.container` | `avatar.xsmall.size.container` | `{Size200}` |
| `avatar.size.xsmall.icon` | `avatar.xsmall.size.icon` | `{Size125}` |
| `avatar.size.small.container` | `avatar.small.size.container` | `{Size300}` |
| `avatar.size.small.icon` | `avatar.small.size.icon` | `{Size175}` |
| `avatar.size.medium.container` | `avatar.medium.size.container` | `{Size400}` |
| `avatar.size.medium.icon` | `avatar.medium.size.icon` | `{Size200}` |
| `avatar.size.large.container` | `avatar.large.size.container` | `{Size500}` |
| `avatar.size.large.icon` | `avatar.large.size.icon` | `{Size250}` |
| `avatar.size.xlarge.container` | `avatar.xlarge.size.container` | `{Size800}` |
| `avatar.size.xlarge.icon` | `avatar.xlarge.size.icon` | `{Size400}` |
| `avatar.size.xxlarge.container` | `avatar.xxlarge.size.container` | `{Size1200}` |
| `avatar.size.xxlarge.icon` | `avatar.xxlarge.size.icon` | `{Size600}` |
| `avatar.size.xxxlarge.container` | `avatar.xxxlarge.size.container` | `{Size1600}` |
| `avatar.size.xxxlarge.icon` | `avatar.xxxlarge.size.icon` | `{Size800}` |
| `avatar.radius` | = | `{RadiusRound}` |
| `avatar.opacity.disabled` | = | `{opacity.disabled}` |

## banner (18)

| Ancien | Nouveau | Valeur |
|---|---|---|
| `banner.color.warning.background` | `banner.warning.color.background` | `{background.warning.bold.default}` |
| `banner.color.warning.text` | `banner.warning.color.text` | `{text.on-light-surface}` |
| `banner.color.warning.icon` | `banner.warning.color.icon` | `{icon.on-light-surface}` |
| `banner.color.critical.background` | `banner.critical.color.background` | `{background.critical.bold.default}` |
| `banner.color.critical.text` | `banner.critical.color.text` | `{text.on-dark-surface}` |
| `banner.color.critical.icon` | `banner.critical.color.icon` | `{icon.on-dark-surface}` |
| `banner.color.announcement.background` | `banner.announcement.color.background` | `{background.accent.purple.bold.default}` |
| `banner.color.announcement.text` | `banner.announcement.color.text` | `{text.inverted.default}` |
| `banner.color.announcement.icon` | `banner.announcement.color.icon` | `{icon.inverted}` |
| `banner.color.success.background` | `banner.success.color.background` | `{background.success.bold.default}` |
| `banner.color.success.text` | `banner.success.color.text` | `{text.inverted.default}` |
| `banner.color.success.icon` | `banner.success.color.icon` | `{icon.inverted}` |
| `banner.color.information.background` | `banner.information.color.background` | `{background.information.bold.default}` |
| `banner.color.information.text` | `banner.information.color.text` | `{text.inverted.default}` |
| `banner.color.information.icon` | `banner.information.color.icon` | `{icon.inverted}` |
| `banner.spacing.gap` | = | `{Space150}` |
| `banner.spacing.padding` | = | `{Space150}` |
| `banner.size.icon` | = | `{Size300}` |

## bottom-nav (26)

| Ancien | Nouveau | Valeur |
|---|---|---|
| `bottom-nav.color.background` | `bottom-nav.color.surface` | `{surface.default}` |
| `bottom-nav.color.item.label.default` | `bottom-nav.item.color.text.default` | `{text.subtlest.default}` |
| `bottom-nav.color.item.label.selected` | `bottom-nav.item.color.text.selected` | `{text.selected}` |
| `bottom-nav.color.item.icon.default` | `bottom-nav.item.color.icon.default` | `{icon.subtlest}` |
| `bottom-nav.color.item.icon.selected` | `bottom-nav.item.color.icon.selected` | `{icon.selected}` |
| `bottom-nav.color.item.background.selected` | `bottom-nav.item.indicator.color.background` | `{background.selected.subtle.default}` |
| `bottom-nav.color.action.background` | `bottom-nav.action.color.background` | `{background.comete.bold.default}` |
| `bottom-nav.color.action.icon` | `bottom-nav.action.color.icon` | `{icon.inverted}` |
| `bottom-nav.color.action.cradle` | `bottom-nav.action.cradle.color.background` | `{background.field.default}` |
| `bottom-nav.size.item.icon` | `bottom-nav.item.size.icon` | `{Size300}` |
| `bottom-nav.size.action.container` | `bottom-nav.action.size.container` | `{Size700}` |
| `bottom-nav.size.action.icon` | `bottom-nav.action.size.icon` | `{Size350}` |
| `bottom-nav.size.action.offset` | `bottom-nav.action.size.offset` | `{Size175}` |
| `bottom-nav.size.action.cradle-ring` | `bottom-nav.action.cradle.size.ring` | `{Size075}` |
| `bottom-nav.spacing.padding-top` | = | `{Space050}` |
| `bottom-nav.spacing.padding-x` | = | `{Space050}` |
| `bottom-nav.spacing.padding-bottom` | = | `{Space300}` |
| `bottom-nav.spacing.item.padding-y` | `bottom-nav.item.spacing.padding-y` | `{Space100}` |
| `bottom-nav.spacing.item.content-padding-y` | `bottom-nav.item.spacing.content-padding-y` | `{Space100}` |
| `bottom-nav.spacing.item.gap` | `bottom-nav.item.spacing.gap` | `{Space025}` |
| `bottom-nav.spacing.item.badge-offset-top` | `bottom-nav.item.spacing.badge-offset-top` | `{Space075}` |
| `bottom-nav.spacing.item.badge-offset-start` | `bottom-nav.item.spacing.badge-offset-start` | `{Space150}` |
| `bottom-nav.radius.item` | `bottom-nav.item.radius` | `{Radius150}` |
| `bottom-nav.radius.item-selected` | `bottom-nav.item.indicator.radius` | `{RadiusRound}` |
| `bottom-nav.radius.action` | `bottom-nav.action.radius` | `{RadiusRound}` |
| `bottom-nav.opacity.disabled` | `bottom-nav.item.opacity.disabled` | `{opacity.disabled}` |

## button (279)

| Ancien | Nouveau | Valeur |
|---|---|---|
| `button.color.contained.neutral.text.default` | `button.contained.neutral.color.text.default` | `{text.default.default}` |
| `button.color.contained.neutral.background.default` | `button.contained.neutral.color.background.default` | `{background.neutral.subtle.default}` |
| `button.color.contained.neutral.background.hovered` | `button.contained.neutral.color.background.hovered` | `{background.neutral.subtle.hovered}` |
| `button.color.contained.neutral.background.pressed` | `button.contained.neutral.color.background.pressed` | `{background.neutral.subtle.pressed}` |
| `button.color.contained.inverted.text.default` | `button.contained.inverted.color.text.default` | `{text.inverted.default}` |
| `button.color.contained.inverted.background.default` | `button.contained.inverted.color.background.default` | `{background.inverted.subtle.default}` |
| `button.color.contained.inverted.background.hovered` | `button.contained.inverted.color.background.hovered` | `{background.inverted.subtle.hovered}` |
| `button.color.contained.inverted.background.pressed` | `button.contained.inverted.color.background.pressed` | `{background.inverted.subtle.pressed}` |
| `button.color.contained.subtle.text.default` | `button.contained.subtle.color.text.default` | `{text.subtle.default}` |
| `button.color.contained.subtle.background.default` | `button.contained.subtle.color.background.default` | `{background.neutral.subtle.default}` |
| `button.color.contained.subtle.background.hovered` | `button.contained.subtle.color.background.hovered` | `{background.neutral.subtle.hovered}` |
| `button.color.contained.subtle.background.pressed` | `button.contained.subtle.color.background.pressed` | `{background.neutral.subtle.pressed}` |
| `button.color.contained.subtlest.text.default` | `button.contained.subtlest.color.text.default` | `{text.subtlest.default}` |
| `button.color.contained.subtlest.background.default` | `button.contained.subtlest.color.background.default` | `{background.neutral.subtle.default}` |
| `button.color.contained.subtlest.background.hovered` | `button.contained.subtlest.color.background.hovered` | `{background.neutral.subtle.hovered}` |
| `button.color.contained.subtlest.background.pressed` | `button.contained.subtlest.color.background.pressed` | `{background.neutral.subtle.pressed}` |
| `button.color.contained.comete.text.default` | `button.contained.comete.color.text.default` | `{text.inverted.default}` |
| `button.color.contained.comete.background.default` | `button.contained.comete.color.background.default` | `{background.comete.bold.default}` |
| `button.color.contained.comete.background.hovered` | `button.contained.comete.color.background.hovered` | `{background.comete.bold.hovered}` |
| `button.color.contained.comete.background.pressed` | `button.contained.comete.color.background.pressed` | `{background.comete.bold.pressed}` |
| `button.color.contained.success.text.default` | `button.contained.success.color.text.default` | `{text.inverted.default}` |
| `button.color.contained.success.background.default` | `button.contained.success.color.background.default` | `{background.success.bold.default}` |
| `button.color.contained.success.background.hovered` | `button.contained.success.color.background.hovered` | `{background.success.bold.hovered}` |
| `button.color.contained.success.background.pressed` | `button.contained.success.color.background.pressed` | `{background.success.bold.pressed}` |
| `button.color.contained.critical.text.default` | `button.contained.critical.color.text.default` | `{text.on-dark-surface}` |
| `button.color.contained.critical.background.default` | `button.contained.critical.color.background.default` | `{background.critical.bold.default}` |
| `button.color.contained.critical.background.hovered` | `button.contained.critical.color.background.hovered` | `{background.critical.bold.hovered}` |
| `button.color.contained.critical.background.pressed` | `button.contained.critical.color.background.pressed` | `{background.critical.bold.pressed}` |
| `button.color.contained.warning.text.default` | `button.contained.warning.color.text.default` | `{text.on-light-surface}` |
| `button.color.contained.warning.background.default` | `button.contained.warning.color.background.default` | `{background.warning.bold.default}` |
| `button.color.contained.warning.background.hovered` | `button.contained.warning.color.background.hovered` | `{background.warning.bold.hovered}` |
| `button.color.contained.warning.background.pressed` | `button.contained.warning.color.background.pressed` | `{background.warning.bold.pressed}` |
| `button.color.contained.information.text.default` | `button.contained.information.color.text.default` | `{text.inverted.default}` |
| `button.color.contained.information.background.default` | `button.contained.information.color.background.default` | `{background.information.bold.default}` |
| `button.color.contained.information.background.hovered` | `button.contained.information.color.background.hovered` | `{background.information.bold.hovered}` |
| `button.color.contained.information.background.pressed` | `button.contained.information.color.background.pressed` | `{background.information.bold.pressed}` |
| `button.color.contained.brand.background.default` | `button.contained.brand.color.background.default` | `{background.brand.bold.default}` |
| `button.color.contained.brand.background.hovered` | `button.contained.brand.color.background.hovered` | `{background.brand.bold.hovered}` |
| `button.color.contained.brand.background.pressed` | `button.contained.brand.color.background.pressed` | `{background.brand.bold.pressed}` |
| `button.color.contained.brand.text.default` | `button.contained.brand.color.text.default` | `{text.inverted.default}` |
| `button.color.contained.accent-purple.background.default` | `button.contained.accent-purple.color.background.default` | `{background.accent.purple.bold.default}` |
| `button.color.contained.accent-purple.background.hovered` | `button.contained.accent-purple.color.background.hovered` | `{background.accent.purple.bold.hovered}` |
| `button.color.contained.accent-purple.background.pressed` | `button.contained.accent-purple.color.background.pressed` | `{background.accent.purple.bold.pressed}` |
| `button.color.contained.accent-purple.text.default` | `button.contained.accent-purple.color.text.default` | `{text.inverted.default}` |
| `button.color.contained.accent-teal.background.default` | `button.contained.accent-teal.color.background.default` | `{background.accent.teal.bold.default}` |
| `button.color.contained.accent-teal.background.hovered` | `button.contained.accent-teal.color.background.hovered` | `{background.accent.teal.bold.hovered}` |
| `button.color.contained.accent-teal.background.pressed` | `button.contained.accent-teal.color.background.pressed` | `{background.accent.teal.bold.pressed}` |
| `button.color.contained.accent-teal.text.default` | `button.contained.accent-teal.color.text.default` | `{text.inverted.default}` |
| `button.color.contained.accent-turquoise.background.default` | `button.contained.accent-turquoise.color.background.default` | `{background.accent.turquoise.bold.default}` |
| `button.color.contained.accent-turquoise.background.hovered` | `button.contained.accent-turquoise.color.background.hovered` | `{background.accent.turquoise.bold.hovered}` |
| `button.color.contained.accent-turquoise.background.pressed` | `button.contained.accent-turquoise.color.background.pressed` | `{background.accent.turquoise.bold.pressed}` |
| `button.color.contained.accent-turquoise.text.default` | `button.contained.accent-turquoise.color.text.default` | `{text.inverted.default}` |
| `button.color.contained.accent-magenta.background.default` | `button.contained.accent-magenta.color.background.default` | `{background.accent.magenta.bold.default}` |
| `button.color.contained.accent-magenta.background.hovered` | `button.contained.accent-magenta.color.background.hovered` | `{background.accent.magenta.bold.hovered}` |
| `button.color.contained.accent-magenta.background.pressed` | `button.contained.accent-magenta.color.background.pressed` | `{background.accent.magenta.bold.pressed}` |
| `button.color.contained.accent-magenta.text.default` | `button.contained.accent-magenta.color.text.default` | `{text.inverted.default}` |
| `button.color.contained.accent-blue-grey.background.default` | `button.contained.accent-blue-grey.color.background.default` | `{background.accent.blue-grey.bold.default}` |
| `button.color.contained.accent-blue-grey.background.hovered` | `button.contained.accent-blue-grey.color.background.hovered` | `{background.accent.blue-grey.bold.hovered}` |
| `button.color.contained.accent-blue-grey.background.pressed` | `button.contained.accent-blue-grey.color.background.pressed` | `{background.accent.blue-grey.bold.pressed}` |
| `button.color.contained.accent-blue-grey.text.default` | `button.contained.accent-blue-grey.color.text.default` | `{text.inverted.default}` |
| `button.color.outlined.neutral.text.default` | `button.outlined.neutral.color.text.default` | `{text.default.default}` |
| `button.color.outlined.neutral.border.default` | `button.outlined.neutral.color.border.default` | `{border.bold}` |
| `button.color.outlined.neutral.background.hovered` | `button.outlined.neutral.color.background.hovered` | `{background.neutral.subtlest.hovered}` |
| `button.color.outlined.neutral.background.pressed` | `button.outlined.neutral.color.background.pressed` | `{background.neutral.subtlest.pressed}` |
| `button.color.outlined.inverted.text.default` | `button.outlined.inverted.color.text.default` | `{text.inverted.default}` |
| `button.color.outlined.inverted.border.default` | `button.outlined.inverted.color.border.default` | `{border.inverted}` |
| `button.color.outlined.inverted.background.hovered` | `button.outlined.inverted.color.background.hovered` | `{background.inverted.subtlest.hovered}` |
| `button.color.outlined.inverted.background.pressed` | `button.outlined.inverted.color.background.pressed` | `{background.inverted.subtlest.pressed}` |
| `button.color.outlined.subtle.text.default` | `button.outlined.subtle.color.text.default` | `{text.subtle.default}` |
| `button.color.outlined.subtle.border.default` | `button.outlined.subtle.color.border.default` | `{border.bold}` |
| `button.color.outlined.subtle.background.hovered` | `button.outlined.subtle.color.background.hovered` | `{background.neutral.subtlest.hovered}` |
| `button.color.outlined.subtle.background.pressed` | `button.outlined.subtle.color.background.pressed` | `{background.neutral.subtlest.pressed}` |
| `button.color.outlined.subtlest.text.default` | `button.outlined.subtlest.color.text.default` | `{text.subtlest.default}` |
| `button.color.outlined.subtlest.border.default` | `button.outlined.subtlest.color.border.default` | `{border.subtle}` |
| `button.color.outlined.subtlest.background.hovered` | `button.outlined.subtlest.color.background.hovered` | `{background.neutral.subtlest.hovered}` |
| `button.color.outlined.subtlest.background.pressed` | `button.outlined.subtlest.color.background.pressed` | `{background.neutral.subtlest.pressed}` |
| `button.color.outlined.comete.text.default` | `button.outlined.comete.color.text.default` | `{text.comete.default}` |
| `button.color.outlined.comete.border.default` | `button.outlined.comete.color.border.default` | `{border.comete.bold}` |
| `button.color.outlined.comete.background.hovered` | `button.outlined.comete.color.background.hovered` | `{background.comete.subtlest.hovered}` |
| `button.color.outlined.comete.background.pressed` | `button.outlined.comete.color.background.pressed` | `{background.comete.subtlest.pressed}` |
| `button.color.outlined.success.text.default` | `button.outlined.success.color.text.default` | `{text.success.default}` |
| `button.color.outlined.success.border.default` | `button.outlined.success.color.border.default` | `{border.success.bold}` |
| `button.color.outlined.success.background.hovered` | `button.outlined.success.color.background.hovered` | `{background.success.subtlest.hovered}` |
| `button.color.outlined.success.background.pressed` | `button.outlined.success.color.background.pressed` | `{background.success.subtlest.pressed}` |
| `button.color.outlined.critical.text.default` | `button.outlined.critical.color.text.default` | `{text.critical.default}` |
| `button.color.outlined.critical.border.default` | `button.outlined.critical.color.border.default` | `{border.critical.bold}` |
| `button.color.outlined.critical.background.hovered` | `button.outlined.critical.color.background.hovered` | `{background.critical.subtlest.hovered}` |
| `button.color.outlined.critical.background.pressed` | `button.outlined.critical.color.background.pressed` | `{background.critical.subtlest.pressed}` |
| `button.color.outlined.warning.text.default` | `button.outlined.warning.color.text.default` | `{text.warning.default}` |
| `button.color.outlined.warning.border.default` | `button.outlined.warning.color.border.default` | `{border.warning.bold}` |
| `button.color.outlined.warning.background.hovered` | `button.outlined.warning.color.background.hovered` | `{background.warning.subtlest.hovered}` |
| `button.color.outlined.warning.background.pressed` | `button.outlined.warning.color.background.pressed` | `{background.warning.subtlest.pressed}` |
| `button.color.outlined.information.text.default` | `button.outlined.information.color.text.default` | `{text.information.default}` |
| `button.color.outlined.information.border.default` | `button.outlined.information.color.border.default` | `{border.information.bold}` |
| `button.color.outlined.information.background.hovered` | `button.outlined.information.color.background.hovered` | `{background.information.subtlest.hovered}` |
| `button.color.outlined.information.background.pressed` | `button.outlined.information.color.background.pressed` | `{background.information.subtlest.pressed}` |
| `button.color.outlined.brand.border.default` | `button.outlined.brand.color.border.default` | `{border.brand.bold}` |
| `button.color.outlined.brand.text.default` | `button.outlined.brand.color.text.default` | `{text.brand.default}` |
| `button.color.outlined.brand.background.hovered` | `button.outlined.brand.color.background.hovered` | `{background.brand.subtlest.hovered}` |
| `button.color.outlined.brand.background.pressed` | `button.outlined.brand.color.background.pressed` | `{background.brand.subtlest.pressed}` |
| `button.color.outlined.accent-purple.border.default` | `button.outlined.accent-purple.color.border.default` | `{border.accent.purple.bold}` |
| `button.color.outlined.accent-purple.text.default` | `button.outlined.accent-purple.color.text.default` | `{text.accent.purple.default}` |
| `button.color.outlined.accent-purple.background.hovered` | `button.outlined.accent-purple.color.background.hovered` | `{background.accent.purple.subtlest.hovered}` |
| `button.color.outlined.accent-purple.background.pressed` | `button.outlined.accent-purple.color.background.pressed` | `{background.accent.purple.subtlest.pressed}` |
| `button.color.outlined.accent-teal.border.default` | `button.outlined.accent-teal.color.border.default` | `{border.accent.teal.bold}` |
| `button.color.outlined.accent-teal.text.default` | `button.outlined.accent-teal.color.text.default` | `{text.accent.teal.default}` |
| `button.color.outlined.accent-teal.background.hovered` | `button.outlined.accent-teal.color.background.hovered` | `{background.accent.teal.subtlest.hovered}` |
| `button.color.outlined.accent-teal.background.pressed` | `button.outlined.accent-teal.color.background.pressed` | `{background.accent.teal.subtlest.pressed}` |
| `button.color.outlined.accent-turquoise.border.default` | `button.outlined.accent-turquoise.color.border.default` | `{border.accent.turquoise.bold}` |
| `button.color.outlined.accent-turquoise.text.default` | `button.outlined.accent-turquoise.color.text.default` | `{text.accent.turquoise.default}` |
| `button.color.outlined.accent-turquoise.background.hovered` | `button.outlined.accent-turquoise.color.background.hovered` | `{background.accent.turquoise.subtlest.hovered}` |
| `button.color.outlined.accent-turquoise.background.pressed` | `button.outlined.accent-turquoise.color.background.pressed` | `{background.accent.turquoise.subtlest.pressed}` |
| `button.color.outlined.accent-magenta.border.default` | `button.outlined.accent-magenta.color.border.default` | `{border.accent.magenta.bold}` |
| `button.color.outlined.accent-magenta.text.default` | `button.outlined.accent-magenta.color.text.default` | `{text.accent.magenta.default}` |
| `button.color.outlined.accent-magenta.background.hovered` | `button.outlined.accent-magenta.color.background.hovered` | `{background.accent.magenta.subtlest.hovered}` |
| `button.color.outlined.accent-magenta.background.pressed` | `button.outlined.accent-magenta.color.background.pressed` | `{background.accent.magenta.subtlest.pressed}` |
| `button.color.outlined.accent-blue-grey.border.default` | `button.outlined.accent-blue-grey.color.border.default` | `{border.accent.blue-grey.bold}` |
| `button.color.outlined.accent-blue-grey.text.default` | `button.outlined.accent-blue-grey.color.text.default` | `{text.accent.blue-grey.default}` |
| `button.color.outlined.accent-blue-grey.background.hovered` | `button.outlined.accent-blue-grey.color.background.hovered` | `{background.accent.blue-grey.subtlest.hovered}` |
| `button.color.outlined.accent-blue-grey.background.pressed` | `button.outlined.accent-blue-grey.color.background.pressed` | `{background.accent.blue-grey.subtlest.pressed}` |
| `button.color.subtle.neutral.text.default` | `button.subtle.neutral.color.text.default` | `{text.default.default}` |
| `button.color.subtle.neutral.background.hovered` | `button.subtle.neutral.color.background.hovered` | `{background.neutral.subtlest.hovered}` |
| `button.color.subtle.neutral.background.pressed` | `button.subtle.neutral.color.background.pressed` | `{background.neutral.subtlest.pressed}` |
| `button.color.subtle.inverted.text.default` | `button.subtle.inverted.color.text.default` | `{text.inverted.default}` |
| `button.color.subtle.inverted.background.hovered` | `button.subtle.inverted.color.background.hovered` | `{background.inverted.subtlest.hovered}` |
| `button.color.subtle.inverted.background.pressed` | `button.subtle.inverted.color.background.pressed` | `{background.inverted.subtlest.pressed}` |
| `button.color.subtle.subtle.text.default` | `button.subtle.subtle.color.text.default` | `{text.subtle.default}` |
| `button.color.subtle.subtle.background.hovered` | `button.subtle.subtle.color.background.hovered` | `{background.neutral.subtlest.hovered}` |
| `button.color.subtle.subtle.background.pressed` | `button.subtle.subtle.color.background.pressed` | `{background.neutral.subtlest.pressed}` |
| `button.color.subtle.subtlest.text.default` | `button.subtle.subtlest.color.text.default` | `{text.subtlest.default}` |
| `button.color.subtle.subtlest.background.hovered` | `button.subtle.subtlest.color.background.hovered` | `{background.neutral.subtlest.hovered}` |
| `button.color.subtle.subtlest.background.pressed` | `button.subtle.subtlest.color.background.pressed` | `{background.neutral.subtlest.pressed}` |
| `button.color.subtle.comete.text.default` | `button.subtle.comete.color.text.default` | `{text.comete.default}` |
| `button.color.subtle.comete.background.hovered` | `button.subtle.comete.color.background.hovered` | `{background.comete.subtlest.hovered}` |
| `button.color.subtle.comete.background.pressed` | `button.subtle.comete.color.background.pressed` | `{background.comete.subtlest.pressed}` |
| `button.color.subtle.success.text.default` | `button.subtle.success.color.text.default` | `{text.success.default}` |
| `button.color.subtle.success.background.hovered` | `button.subtle.success.color.background.hovered` | `{background.success.subtlest.hovered}` |
| `button.color.subtle.success.background.pressed` | `button.subtle.success.color.background.pressed` | `{background.success.subtlest.pressed}` |
| `button.color.subtle.critical.text.default` | `button.subtle.critical.color.text.default` | `{text.critical.default}` |
| `button.color.subtle.critical.background.hovered` | `button.subtle.critical.color.background.hovered` | `{background.critical.subtlest.hovered}` |
| `button.color.subtle.critical.background.pressed` | `button.subtle.critical.color.background.pressed` | `{background.critical.subtlest.pressed}` |
| `button.color.subtle.warning.text.default` | `button.subtle.warning.color.text.default` | `{text.warning.default}` |
| `button.color.subtle.warning.background.hovered` | `button.subtle.warning.color.background.hovered` | `{background.warning.subtlest.hovered}` |
| `button.color.subtle.warning.background.pressed` | `button.subtle.warning.color.background.pressed` | `{background.warning.subtlest.pressed}` |
| `button.color.subtle.information.text.default` | `button.subtle.information.color.text.default` | `{text.information.default}` |
| `button.color.subtle.information.background.hovered` | `button.subtle.information.color.background.hovered` | `{background.information.subtlest.hovered}` |
| `button.color.subtle.information.background.pressed` | `button.subtle.information.color.background.pressed` | `{background.information.subtlest.pressed}` |
| `button.color.subtle.brand.text.default` | `button.subtle.brand.color.text.default` | `{text.brand.default}` |
| `button.color.subtle.brand.background.hovered` | `button.subtle.brand.color.background.hovered` | `{background.brand.subtlest.hovered}` |
| `button.color.subtle.brand.background.pressed` | `button.subtle.brand.color.background.pressed` | `{background.brand.subtlest.pressed}` |
| `button.color.subtle.accent-purple.text.default` | `button.subtle.accent-purple.color.text.default` | `{text.accent.purple.default}` |
| `button.color.subtle.accent-purple.background.hovered` | `button.subtle.accent-purple.color.background.hovered` | `{background.accent.purple.subtlest.hovered}` |
| `button.color.subtle.accent-purple.background.pressed` | `button.subtle.accent-purple.color.background.pressed` | `{background.accent.purple.subtlest.pressed}` |
| `button.color.subtle.accent-teal.text.default` | `button.subtle.accent-teal.color.text.default` | `{text.accent.teal.default}` |
| `button.color.subtle.accent-teal.background.hovered` | `button.subtle.accent-teal.color.background.hovered` | `{background.accent.teal.subtlest.hovered}` |
| `button.color.subtle.accent-teal.background.pressed` | `button.subtle.accent-teal.color.background.pressed` | `{background.accent.teal.subtlest.pressed}` |
| `button.color.subtle.accent-turquoise.text.default` | `button.subtle.accent-turquoise.color.text.default` | `{text.accent.turquoise.default}` |
| `button.color.subtle.accent-turquoise.background.hovered` | `button.subtle.accent-turquoise.color.background.hovered` | `{background.accent.turquoise.subtlest.hovered}` |
| `button.color.subtle.accent-turquoise.background.pressed` | `button.subtle.accent-turquoise.color.background.pressed` | `{background.accent.turquoise.subtlest.pressed}` |
| `button.color.subtle.accent-magenta.text.default` | `button.subtle.accent-magenta.color.text.default` | `{text.accent.magenta.default}` |
| `button.color.subtle.accent-magenta.background.hovered` | `button.subtle.accent-magenta.color.background.hovered` | `{background.accent.magenta.subtlest.hovered}` |
| `button.color.subtle.accent-magenta.background.pressed` | `button.subtle.accent-magenta.color.background.pressed` | `{background.accent.magenta.subtlest.pressed}` |
| `button.color.subtle.accent-blue-grey.text.default` | `button.subtle.accent-blue-grey.color.text.default` | `{text.accent.blue-grey.default}` |
| `button.color.subtle.accent-blue-grey.background.hovered` | `button.subtle.accent-blue-grey.color.background.hovered` | `{background.accent.blue-grey.subtlest.hovered}` |
| `button.color.subtle.accent-blue-grey.background.pressed` | `button.subtle.accent-blue-grey.color.background.pressed` | `{background.accent.blue-grey.subtlest.pressed}` |
| `button.color.link.neutral.text.default` | `button.link.neutral.color.text.default` | `{text.default.default}` |
| `button.color.link.neutral.text.hovered` | `button.link.neutral.color.text.hovered` | `{text.default.hovered}` |
| `button.color.link.neutral.text.pressed` | `button.link.neutral.color.text.pressed` | `{text.default.pressed}` |
| `button.color.link.inverted.text.default` | `button.link.inverted.color.text.default` | `{text.inverted.default}` |
| `button.color.link.inverted.text.hovered` | `button.link.inverted.color.text.hovered` | `{text.inverted.hovered}` |
| `button.color.link.inverted.text.pressed` | `button.link.inverted.color.text.pressed` | `{text.inverted.pressed}` |
| `button.color.link.comete.text.default` | `button.link.comete.color.text.default` | `{text.comete.default}` |
| `button.color.link.comete.text.hovered` | `button.link.comete.color.text.hovered` | `{text.comete.hovered}` |
| `button.color.link.comete.text.pressed` | `button.link.comete.color.text.pressed` | `{text.comete.pressed}` |
| `button.color.link.success.text.default` | `button.link.success.color.text.default` | `{text.success.default}` |
| `button.color.link.success.text.hovered` | `button.link.success.color.text.hovered` | `{text.success.hovered}` |
| `button.color.link.success.text.pressed` | `button.link.success.color.text.pressed` | `{text.success.pressed}` |
| `button.color.link.critical.text.default` | `button.link.critical.color.text.default` | `{text.critical.default}` |
| `button.color.link.critical.text.hovered` | `button.link.critical.color.text.hovered` | `{text.critical.hovered}` |
| `button.color.link.critical.text.pressed` | `button.link.critical.color.text.pressed` | `{text.critical.pressed}` |
| `button.color.link.warning.text.default` | `button.link.warning.color.text.default` | `{text.warning.default}` |
| `button.color.link.warning.text.hovered` | `button.link.warning.color.text.hovered` | `{text.warning.hovered}` |
| `button.color.link.warning.text.pressed` | `button.link.warning.color.text.pressed` | `{text.warning.pressed}` |
| `button.color.link.information.text.default` | `button.link.information.color.text.default` | `{text.information.default}` |
| `button.color.link.information.text.hovered` | `button.link.information.color.text.hovered` | `{text.information.hovered}` |
| `button.color.link.information.text.pressed` | `button.link.information.color.text.pressed` | `{text.information.pressed}` |
| `button.color.link.subtle.text.default` | `button.link.subtle.color.text.default` | `{text.subtle.default}` |
| `button.color.link.subtle.text.hovered` | `button.link.subtle.color.text.hovered` | `{text.subtle.hovered}` |
| `button.color.link.subtle.text.pressed` | `button.link.subtle.color.text.pressed` | `{text.subtle.pressed}` |
| `button.color.link.subtlest.text.default` | `button.link.subtlest.color.text.default` | `{text.subtlest.default}` |
| `button.color.link.subtlest.text.hovered` | `button.link.subtlest.color.text.hovered` | `{text.subtlest.hovered}` |
| `button.color.link.subtlest.text.pressed` | `button.link.subtlest.color.text.pressed` | `{text.subtlest.pressed}` |
| `button.color.link.brand.text.default` | `button.link.brand.color.text.default` | `{text.brand.default}` |
| `button.color.link.brand.text.hovered` | `button.link.brand.color.text.hovered` | `{text.brand.hovered}` |
| `button.color.link.brand.text.pressed` | `button.link.brand.color.text.pressed` | `{text.brand.pressed}` |
| `button.color.link.accent-purple.text.default` | `button.link.accent-purple.color.text.default` | `{text.accent.purple.default}` |
| `button.color.link.accent-purple.text.hovered` | `button.link.accent-purple.color.text.hovered` | `{text.accent.purple.hovered}` |
| `button.color.link.accent-purple.text.pressed` | `button.link.accent-purple.color.text.pressed` | `{text.accent.purple.pressed}` |
| `button.color.link.accent-teal.text.default` | `button.link.accent-teal.color.text.default` | `{text.accent.teal.default}` |
| `button.color.link.accent-teal.text.hovered` | `button.link.accent-teal.color.text.hovered` | `{text.accent.teal.hovered}` |
| `button.color.link.accent-teal.text.pressed` | `button.link.accent-teal.color.text.pressed` | `{text.accent.teal.pressed}` |
| `button.color.link.accent-turquoise.text.default` | `button.link.accent-turquoise.color.text.default` | `{text.accent.turquoise.default}` |
| `button.color.link.accent-turquoise.text.hovered` | `button.link.accent-turquoise.color.text.hovered` | `{text.accent.turquoise.hovered}` |
| `button.color.link.accent-turquoise.text.pressed` | `button.link.accent-turquoise.color.text.pressed` | `{text.accent.turquoise.pressed}` |
| `button.color.link.accent-magenta.text.default` | `button.link.accent-magenta.color.text.default` | `{text.accent.magenta.default}` |
| `button.color.link.accent-magenta.text.hovered` | `button.link.accent-magenta.color.text.hovered` | `{text.accent.magenta.hovered}` |
| `button.color.link.accent-magenta.text.pressed` | `button.link.accent-magenta.color.text.pressed` | `{text.accent.magenta.pressed}` |
| `button.color.link.accent-blue-grey.text.default` | `button.link.accent-blue-grey.color.text.default` | `{text.accent.blue-grey.default}` |
| `button.color.link.accent-blue-grey.text.hovered` | `button.link.accent-blue-grey.color.text.hovered` | `{text.accent.blue-grey.hovered}` |
| `button.color.link.accent-blue-grey.text.pressed` | `button.link.accent-blue-grey.color.text.pressed` | `{text.accent.blue-grey.pressed}` |
| `button.color.link-subtle.neutral.text.default` | `button.link-subtle.neutral.color.text.default` | `{text.default.default}` |
| `button.color.link-subtle.neutral.text.hovered` | `button.link-subtle.neutral.color.text.hovered` | `{text.subtle.hovered}` |
| `button.color.link-subtle.neutral.text.pressed` | `button.link-subtle.neutral.color.text.pressed` | `{text.default.pressed}` |
| `button.color.link-subtle.inverted.text.default` | `button.link-subtle.inverted.color.text.default` | `{text.inverted.default}` |
| `button.color.link-subtle.inverted.text.hovered` | `button.link-subtle.inverted.color.text.hovered` | `{text.inverted.hovered}` |
| `button.color.link-subtle.inverted.text.pressed` | `button.link-subtle.inverted.color.text.pressed` | `{text.inverted.pressed}` |
| `button.color.link-subtle.comete.text.default` | `button.link-subtle.comete.color.text.default` | `{text.comete.default}` |
| `button.color.link-subtle.comete.text.hovered` | `button.link-subtle.comete.color.text.hovered` | `{text.comete.hovered}` |
| `button.color.link-subtle.comete.text.pressed` | `button.link-subtle.comete.color.text.pressed` | `{text.comete.pressed}` |
| `button.color.link-subtle.success.text.default` | `button.link-subtle.success.color.text.default` | `{text.success.default}` |
| `button.color.link-subtle.success.text.hovered` | `button.link-subtle.success.color.text.hovered` | `{text.success.hovered}` |
| `button.color.link-subtle.success.text.pressed` | `button.link-subtle.success.color.text.pressed` | `{text.success.pressed}` |
| `button.color.link-subtle.critical.text.default` | `button.link-subtle.critical.color.text.default` | `{text.critical.default}` |
| `button.color.link-subtle.critical.text.hovered` | `button.link-subtle.critical.color.text.hovered` | `{text.critical.hovered}` |
| `button.color.link-subtle.critical.text.pressed` | `button.link-subtle.critical.color.text.pressed` | `{text.critical.pressed}` |
| `button.color.link-subtle.warning.text.default` | `button.link-subtle.warning.color.text.default` | `{text.warning.default}` |
| `button.color.link-subtle.warning.text.hovered` | `button.link-subtle.warning.color.text.hovered` | `{text.warning.hovered}` |
| `button.color.link-subtle.warning.text.pressed` | `button.link-subtle.warning.color.text.pressed` | `{text.warning.pressed}` |
| `button.color.link-subtle.information.text.default` | `button.link-subtle.information.color.text.default` | `{text.information.default}` |
| `button.color.link-subtle.information.text.hovered` | `button.link-subtle.information.color.text.hovered` | `{text.information.hovered}` |
| `button.color.link-subtle.information.text.pressed` | `button.link-subtle.information.color.text.pressed` | `{text.information.pressed}` |
| `button.color.link-subtle.subtle.text.default` | `button.link-subtle.subtle.color.text.default` | `{text.subtle.default}` |
| `button.color.link-subtle.subtle.text.hovered` | `button.link-subtle.subtle.color.text.hovered` | `{text.subtle.hovered}` |
| `button.color.link-subtle.subtle.text.pressed` | `button.link-subtle.subtle.color.text.pressed` | `{text.subtle.pressed}` |
| `button.color.link-subtle.subtlest.text.default` | `button.link-subtle.subtlest.color.text.default` | `{text.subtlest.default}` |
| `button.color.link-subtle.subtlest.text.hovered` | `button.link-subtle.subtlest.color.text.hovered` | `{text.subtlest.hovered}` |
| `button.color.link-subtle.subtlest.text.pressed` | `button.link-subtle.subtlest.color.text.pressed` | `{text.subtlest.pressed}` |
| `button.color.link-subtle.brand.text.default` | `button.link-subtle.brand.color.text.default` | `{text.brand.default}` |
| `button.color.link-subtle.brand.text.hovered` | `button.link-subtle.brand.color.text.hovered` | `{text.brand.hovered}` |
| `button.color.link-subtle.brand.text.pressed` | `button.link-subtle.brand.color.text.pressed` | `{text.brand.pressed}` |
| `button.color.link-subtle.accent-purple.text.default` | `button.link-subtle.accent-purple.color.text.default` | `{text.accent.purple.default}` |
| `button.color.link-subtle.accent-purple.text.hovered` | `button.link-subtle.accent-purple.color.text.hovered` | `{text.accent.purple.hovered}` |
| `button.color.link-subtle.accent-purple.text.pressed` | `button.link-subtle.accent-purple.color.text.pressed` | `{text.accent.purple.pressed}` |
| `button.color.link-subtle.accent-teal.text.default` | `button.link-subtle.accent-teal.color.text.default` | `{text.accent.teal.default}` |
| `button.color.link-subtle.accent-teal.text.hovered` | `button.link-subtle.accent-teal.color.text.hovered` | `{text.accent.teal.hovered}` |
| `button.color.link-subtle.accent-teal.text.pressed` | `button.link-subtle.accent-teal.color.text.pressed` | `{text.accent.teal.pressed}` |
| `button.color.link-subtle.accent-turquoise.text.default` | `button.link-subtle.accent-turquoise.color.text.default` | `{text.accent.turquoise.default}` |
| `button.color.link-subtle.accent-turquoise.text.hovered` | `button.link-subtle.accent-turquoise.color.text.hovered` | `{text.accent.turquoise.hovered}` |
| `button.color.link-subtle.accent-turquoise.text.pressed` | `button.link-subtle.accent-turquoise.color.text.pressed` | `{text.accent.turquoise.pressed}` |
| `button.color.link-subtle.accent-magenta.text.default` | `button.link-subtle.accent-magenta.color.text.default` | `{text.accent.magenta.default}` |
| `button.color.link-subtle.accent-magenta.text.hovered` | `button.link-subtle.accent-magenta.color.text.hovered` | `{text.accent.magenta.hovered}` |
| `button.color.link-subtle.accent-magenta.text.pressed` | `button.link-subtle.accent-magenta.color.text.pressed` | `{text.accent.magenta.pressed}` |
| `button.color.link-subtle.accent-blue-grey.text.default` | `button.link-subtle.accent-blue-grey.color.text.default` | `{text.accent.blue-grey.default}` |
| `button.color.link-subtle.accent-blue-grey.text.hovered` | `button.link-subtle.accent-blue-grey.color.text.hovered` | `{text.accent.blue-grey.hovered}` |
| `button.color.link-subtle.accent-blue-grey.text.pressed` | `button.link-subtle.accent-blue-grey.color.text.pressed` | `{text.accent.blue-grey.pressed}` |
| `button.color.selected.background.default` | `button.color.background.selected` | `{background.selected.subtle.default}` |
| `button.color.selected.background.hovered` | `button.color.background.selected-hovered` | `{background.selected.subtle.hovered}` |
| `button.color.selected.background.pressed` | `button.color.background.selected-pressed` | `{background.selected.subtle.pressed}` |
| `button.color.selected.text.default` | `button.color.text.selected` | `{text.selected}` |
| `button.color.focus.border` | `button.color.border.focus` | `{border.focused}` |
| `button.color.focus.border-inverted` | `button.color.border.focus-inverted` | `{border.focus-inverted}` |
| `button.size.compact.height` | `button.compact.size.height` | `{Control.Height.Compact}` |
| `button.size.compact.icon` | `button.compact.size.icon` | `{Control.Icon.Compact}` |
| `button.size.default.height` | `button.default.size.height` | `{Control.Height.Default}` |
| `button.size.default.icon` | `button.default.size.icon` | `{Control.Icon.Default}` |
| `button.size.touch.height` | `button.touch.size.height` | `{Control.Height.Touch}` |
| `button.size.touch.icon` | `button.touch.size.icon` | `{Control.Icon.Touch}` |
| `button.spacing.compact.gap` | `button.compact.spacing.gap` | `{Space050}` |
| `button.spacing.compact.padding-x` | `button.compact.spacing.padding-x` | `{Control.PaddingX.Compact}` |
| `button.spacing.default.gap` | `button.default.spacing.gap` | `{Space050}` |
| `button.spacing.default.padding-x` | `button.default.spacing.padding-x` | `{Control.PaddingX.Default}` |
| `button.spacing.default.padding-y` | `button.default.spacing.padding-y` | `{Space050}` |
| `button.spacing.touch.gap` | `button.touch.spacing.gap` | `{Space050}` |
| `button.spacing.touch.padding-x` | `button.touch.spacing.padding-x` | `{Control.PaddingX.Touch}` |
| `button.spacing.touch.padding-y` | `button.touch.spacing.padding-y` | `{Space100}` |
| `button.radius.compact` | `button.compact.radius` | `{Control.Radius.Compact}` |
| `button.radius.default` | `button.default.radius` | `{Control.Radius.Default}` |
| `button.radius.touch` | `button.touch.radius` | `{Control.Radius.Touch}` |
| `button.opacity.disabled` | = | `{opacity.disabled}` |

## page-bar (10)

| Ancien | Nouveau | Valeur |
|---|---|---|
| `page-bar.color.title` | `page-bar.title.color.text` | `{text.default.default}` |
| `page-bar.color.compact.background` | `page-bar.compact.color.surface` | `{surface.default}` |
| `page-bar.color.compact.border` | `page-bar.compact.color.border` | `{border.subtle}` |
| `page-bar.size.compact.min-height` | `page-bar.compact.size.min-height` | `{Size700}` |
| `page-bar.spacing.gap` | = | `{Space100}` |
| `page-bar.spacing.trailing.gap` | `page-bar.trailing.spacing.gap` | `{Space100}` |
| `page-bar.spacing.large.padding-y` | `page-bar.large.spacing.padding-y` | `{Space200}` |
| `page-bar.spacing.compact.padding-y` | `page-bar.compact.spacing.padding-y` | `{Space100}` |
| `page-bar.spacing.title.padding-y` | `page-bar.title.spacing.padding-y` | `{Space025}` |
| `page-bar.border-width.compact` | `page-bar.compact.border-width` | `{Size0125}` |

## page-toolbar (5)

| Ancien | Nouveau | Valeur |
|---|---|---|
| `page-toolbar.spacing.gap` | = | `{Space100}` |
| `page-toolbar.spacing.padding-y` | = | `{Space100}` |
| `page-toolbar.spacing.group.gap` | `page-toolbar.group.spacing.gap` | `{Space100}` |
| `page-toolbar.size.search.min-width` | `page-toolbar.search.size.min-width` | `160px` |
| `page-toolbar.size.search.max-width` | `page-toolbar.search.size.max-width` | `240px` |

## page (5)

| Ancien | Nouveau | Valeur |
|---|---|---|
| `page.spacing.gutter.mobile` | `page.mobile.spacing.gutter` | `{Space150}` |
| `page.spacing.gutter.laptop` | `page.laptop.spacing.gutter` | `{Space300}` |
| `page.spacing.body.padding-top` | `page.body.spacing.padding-top` | `{Space100}` |
| `page.spacing.state.padding-y` | `page.state.spacing.padding-y` | `{Space600}` |
| `page.spacing.skeleton.gap` | `page.skeleton.spacing.gap` | `{Space300}` |

## quick-actions-menu (15), FAIT en 0.48.0

Composant renommé `QuickActions` → `QuickActionsMenu` et enfant `row` → `item` (Figma
`QuickActionsRow` → `QuickActionsItem`), décision d'Axel du 2026-11-26. Règle de nommage déjà
appliquée.

| Ancien | Nouveau | Valeur |
|---|---|---|
| `quick-actions.color.overlay` | `quick-actions-menu.color.blanket` | `{blanket.default}` |
| `quick-actions.color.row.background.default` | `quick-actions-menu.item.color.background.default` | `{surface.default}` |
| `quick-actions.color.row.background.hovered` | `quick-actions-menu.item.color.background.hovered` | `{background.neutral.subtlest.hovered}` |
| `quick-actions.color.row.background.pressed` | `quick-actions-menu.item.color.background.pressed` | `{background.neutral.subtlest.pressed}` |
| `quick-actions.color.row.label` | `quick-actions-menu.item.color.text` | `{text.default.default}` |
| `quick-actions.size.row.min-height` | `quick-actions-menu.item.size.min-height` | `{Size700}` |
| `quick-actions.spacing.list.padding` | `quick-actions-menu.list.spacing.padding` | `{Space200}` |
| `quick-actions.spacing.list.padding-bottom` | `quick-actions-menu.list.spacing.padding-bottom` | `{Space1600}` |
| `quick-actions.spacing.list.gap` | `quick-actions-menu.list.spacing.gap` | `{Space150}` |
| `quick-actions.spacing.row.gap` | `quick-actions-menu.item.spacing.gap` | `{Space200}` |
| `quick-actions.spacing.row.padding-y` | `quick-actions-menu.item.spacing.padding-y` | `{Space100}` |
| `quick-actions.spacing.row.padding-start` | `quick-actions-menu.item.spacing.padding-start` | `{Space100}` |
| `quick-actions.spacing.row.padding-end` | `quick-actions-menu.item.spacing.padding-end` | `{Space300}` |
| `quick-actions.radius.row` | `quick-actions-menu.item.radius` | `{RadiusRound}` |
| `quick-actions.elevation.row` | `quick-actions-menu.item.elevation` | `{elevation.medium}` |

## side-nav (50)

| Ancien | Nouveau | Valeur |
|---|---|---|
| `side-nav.color.surface.background` | `side-nav.color.surface` | `{surface.default}` |
| `side-nav.color.surface.border` | `side-nav.color.border` | `{border.subtle}` |
| `side-nav.color.header.title` | `side-nav.header.title.color.text` | `{text.default.default}` |
| `side-nav.color.header.subtitle` | `side-nav.header.subtitle.color.text` | `{text.subtlest.default}` |
| `side-nav.color.item.background.hovered` | `side-nav.item.color.background.hovered` | `{background.neutral.subtlest.hovered}` |
| `side-nav.color.item.background.pressed` | `side-nav.item.color.background.pressed` | `{background.neutral.subtlest.pressed}` |
| `side-nav.color.item.text` | `side-nav.item.color.text.default` | `{text.subtle.default}` |
| `side-nav.color.item-selected.background.default` | `side-nav.item.color.background.selected` | `{background.selected.subtle.default}` |
| `side-nav.color.item-selected.background.hovered` | `side-nav.item.color.background.selected-hovered` | `{background.selected.subtle.hovered}` |
| `side-nav.color.item-selected.background.pressed` | `side-nav.item.color.background.selected-pressed` | `{background.selected.subtle.pressed}` |
| `side-nav.color.item-selected.text` | `side-nav.item.color.text.selected` | `{text.selected}` |
| `side-nav.color.section-title` | `side-nav.section-title.color.text` | `{text.subtle.default}` |
| `side-nav.color.divider` | `side-nav.divider.color.border` | `{border.subtle}` |
| `side-nav.color.empty.icon-background` | `side-nav.empty.icon.color.background` | `{background.neutral.subtlest.default}` |
| `side-nav.color.empty.title` | `side-nav.empty.title.color.text` | `{text.default.default}` |
| `side-nav.color.empty.description` | `side-nav.empty.description.color.text` | `{text.subtlest.default}` |
| `side-nav.size.rail-width` | `side-nav.rail.size.width` | `{Size1000}` |
| `side-nav.size.item.icon` | `side-nav.item.size.icon` | `{Size300}` |
| `side-nav.size.rail-item.min-height` | `side-nav.rail.item.size.min-height` | `{Size400}` |
| `side-nav.size.header.logo` | `side-nav.header.size.logo` | `{Size500}` |
| `side-nav.size.header.min-height` | `side-nav.header.size.min-height` | `72px` |
| `side-nav.size.footer-brand` | `side-nav.footer.size.brand` | `{Size300}` |
| `side-nav.size.empty.icon` | `side-nav.empty.icon.size` | `{Size500}` |
| `side-nav.size.width` | = | `240px` |
| `side-nav.spacing.gutter` | = | `{Space100}` |
| `side-nav.spacing.inset` | = | `{Space150}` |
| `side-nav.spacing.header.gap` | `side-nav.header.spacing.gap` | `{Space150}` |
| `side-nav.spacing.header.padding-top` | `side-nav.header.spacing.padding-top` | `{Space300}` |
| `side-nav.spacing.header.padding-bottom` | `side-nav.header.spacing.padding-bottom` | `{Space100}` |
| `side-nav.spacing.item.gap` | `side-nav.item.spacing.gap` | `{Space150}` |
| `side-nav.spacing.item.padding-y` | `side-nav.item.spacing.padding-y` | `{Space050}` |
| `side-nav.spacing.rail.padding-x` | `side-nav.rail.spacing.padding-x` | `{Space050}` |
| `side-nav.spacing.rail.item-gap` | `side-nav.rail.item.spacing.gap` | `{Space025}` |
| `side-nav.spacing.section-title.padding-top` | `side-nav.section-title.spacing.padding-top` | `{Space200}` |
| `side-nav.spacing.section-title.padding-bottom` | `side-nav.section-title.spacing.padding-bottom` | `{Space025}` |
| `side-nav.spacing.divider.margin-y` | `side-nav.divider.spacing.margin-y` | `{Space075}` |
| `side-nav.spacing.footer.padding-y` | `side-nav.footer.spacing.padding-y` | `{Space200}` |
| `side-nav.spacing.empty.gap` | `side-nav.empty.spacing.gap` | `{Space150}` |
| `side-nav.spacing.empty.padding-y` | `side-nav.empty.spacing.padding-y` | `{Space400}` |
| `side-nav.spacing.empty.padding-x` | `side-nav.empty.spacing.padding-x` | `{Space200}` |
| `side-nav.spacing.empty.text-gap` | `side-nav.empty.spacing.text-gap` | `{Space050}` |
| `side-nav.spacing.empty.action` | `side-nav.empty.spacing.action` | `{Space100}` |
| `side-nav.spacing.skeleton.gap` | `side-nav.skeleton.spacing.gap` | `{Space075}` |
| `side-nav.radius.item` | `side-nav.item.radius` | `{Radius0375}` |
| `side-nav.radius.divider` | `side-nav.divider.radius` | `{Radius0125}` |
| `side-nav.radius.empty-icon` | `side-nav.empty.icon.radius` | `{RadiusRound}` |
| `side-nav.border-width.surface` | `side-nav.border-width` | `{Size0125}` |
| `side-nav.border-width.divider` | `side-nav.divider.border-width` | `{Size025}` |
| `side-nav.opacity.disabled` | `side-nav.item.opacity.disabled` | `{opacity.disabled}` |
| `side-nav.opacity.footer-brand` | `side-nav.footer.opacity.brand` | `{opacity.50}` |

## spinner (9)

| Ancien | Nouveau | Valeur |
|---|---|---|
| `spinner.size.xsmall` | `spinner.xsmall.size` | `{Size100}` |
| `spinner.size.small` | `spinner.small.size` | `{Size200}` |
| `spinner.size.medium` | `spinner.medium.size` | `{Size300}` |
| `spinner.size.large` | `spinner.large.size` | `{Size600}` |
| `spinner.size.xlarge` | `spinner.xlarge.size` | `{Size1200}` |
| `spinner.color.default` | `spinner.default.color.icon` | `{icon.default}` |
| `spinner.color.inverted` | `spinner.inverted.color.icon` | `{icon.inverted}` |
| `spinner.color.comete.light` | `spinner.comete.color.logo.light` | `{logo.comete.gradient-light}` |
| `spinner.color.comete.dark` | `spinner.comete.color.logo.dark` | `{logo.comete.gradient-dark}` |
