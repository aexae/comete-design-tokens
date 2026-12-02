<!-- Généré par `pnpm emails:colors` (comete-design-tokens 0.65.1) depuis docs/emails/couleurs.json. Ne pas éditer à la main. -->

Thème clair uniquement. Valeurs de `@aexae/comete-design-tokens` 0.65.1. Chaque couleur est écrite en dur dans l’email (un email ne lit pas les variables CSS), avec le nom du token en commentaire.

| Usage dans l’email | Token | Valeur | Contraste |
|---|---|---|---|
| Fond de page (autour de la carte) | `surface.sunken.default` | #f4f4f4 |  |
| Fond de la carte | `surface.default` | #ffffff |  |
| Bordure de la carte, séparateurs | `border.neutral.subtlest` | #eaedee |  |
| Bordure du mot d’une personne | `border.neutral.subtle` | #d8dedf |  |
| Bandeau d’en-tête, pied de page | `surface.comete` | #1e3661 |  |
| Titre sur le bandeau | `text.on-dark-surface.neutral.boldest.default` | #ffffff | 12:1 sur `surface.comete` |
| Texte secondaire sur le bandeau | `text.on-dark-surface.comete.primary.boldest.default` | #97d2f9 | 7,3:1 sur `surface.comete` |
| Texte du pied de page | `text.on-dark-surface.neutral.subtle.default` | #b5c1c4 | 6,5:1 sur `surface.comete` |
| Titres de section (h2) et titres de bloc | `text.comete.primary.boldest.default` | #2354aa | 7,2:1 sur `surface.default` |
| Texte courant | `text.default.boldest.default` | #252a2c | 14,5:1 sur `surface.default` |
| Texte secondaire, mentions | `text.default.subtle.default` | #49585b | 7,4:1 sur `surface.default` |
| Liens dans le texte (sur la carte blanche uniquement) | `button.color.link.comete.text.default` | #2467d1 | 5,3:1 sur `surface.default` |
| Bouton principal (fond) | `background.comete.primary.bold.default` | #2467d1 |  |
| Bouton principal (texte) | `text.on-dark-surface.neutral.boldest.default` | #ffffff | 5,3:1 sur `background.comete.primary.bold.default` |
| Tuile d’icône, encadré de contact (fond) | `background.comete.primary.subtlest.default` | #dceefd |  |
| Texte dans l’encadré de contact | `text.default.boldest.default` | #252a2c | 12,2:1 sur `background.comete.primary.subtlest.default` |
| Icônes (dans la tuile) | `icon.comete.primary` | #2354aa | 6,1:1 sur `background.comete.primary.subtlest.default` |
| Encadré d’information (fond) | `background.information.subtlest.default` | #ddf1ff |  |
| Encadré d’information (bordure) | `border.information.subtle` | #b4e3ff |  |
| Encadré d’information (titre) | `text.information.bold.default` | #0060b0 | 5,5:1 sur `background.information.subtlest.default` |
| Encadré d’avertissement (fond, et surlignage des [À CONFIRMER]) | `background.warning.subtlest.default` | #fff6d4 |  |
| Texte de l’encadré d’avertissement | `text.default.boldest.default` | #252a2c | 13,4:1 sur `background.warning.subtlest.default` |
| Accent décoratif (filet, pastille), jamais pour du texte | `background.comete.secondary.bold.default` | #f8bf01 |  |

Paires interdites, sous le seuil :

  - texte tertiaire : `text.default.subtlest.default` sur `surface.default` (#6f8488 sur #ffffff) fait 3,9:1
  - titre d’un encadré d’avertissement : `text.warning.bold.default` sur `background.warning.subtlest.default` (#c56509 sur #fff6d4) fait 3,7:1
  - jaune en texte : `background.comete.secondary.bold.default` sur `surface.default` (#f8bf01 sur #ffffff) fait 1,7:1
