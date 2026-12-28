# Critique — Le Medinois

## Tour 1

### Verdict
Scène 1 : **À corriger**

Textes, couleurs, police et durée sont conformes au storyboard. La photo est réelle et le branding est reconnaissable. La voix off n'est pas jugée (captures muettes).

### Problèmes, du plus grave au moins grave

1. **Scène 1, scene-01-fin.png et planche à 1,17 s : la sortie du lit est cassée.** Le flou se décompose en images fantômes et en stries horizontales, le lit n'est plus qu'une bouillie, ce qui ressemble à un bug. La sortie (0,16 s) est aussi plus courte que les glissements de la référence (0,2 à 0,4 s).
   Correction : `EXIT = 0.96` (sortie de 0,24 s, ease-in conservé). Pendant la sortie, flou de mouvement à 48 échantillons au lieu de 16. Aucune strie ni double contour ne doit rester visible sur la capture « fin ». À la scène 2, le matelas doit être entré au moins à moitié dès la première image, pour éviter un trou crème à 1,2 s.

2. **Scène 1, scene-01-milieu.png : on voit une chambre avant de voir un lit.** Environ 40 % du haut de la carte est du plafond et du mur vide. La référence montre le produit seul, lisible immédiatement.
   Correction : recadrer lit2.jpg avec un zoom de 1,18 à 1,24 (au lieu de 1,00 à 1,07), `fx=0.57`, `fy=0.70`. La tête et le pied du lit restent entiers, avec la carte à la même taille et à la même place. Vérifier que la photo reste nette.

3. **Scène 1, scene-01-debut.png : la première image est faible.** Le nom est rose délavé, le lit est petit, en bas, fantomatique et sous les deux mentions, et le centre est vide. C'est aussi la vignette probable sur WhatsApp et TikTok.
   Correction : à t = 0, bandeau en place (pas de chute) et « LE MEDINOIS » blanc à 100 %. Lit déjà bien engagé, en prenant `p = c.prog(t, -0.12, 0.42)` (échelle d'environ 0,95, centre vers y = 1230). Le rebond se termine à 0,30 s. Le sous-titre garde son arrivée.

4. **Scène 1, planche de 0,4 à 1,0 s : l'image paraît figée.** Le seul mouvement est un zoom interne de 7 %, à peine perceptible. Cela donne un diaporama plutôt que du motion design.
   Correction : ajouter à la carte une poussée continue de l'échelle, de 1,00 à 1,035, entre 0,42 et 0,96 s, sans toucher au texte. La carte ne doit pas dépasser les bords ni toucher le store.

5. **Scène 1, toutes les captures : « visuels d'illustration » et « Démo · Christ Serikpa » se lisent mal sur téléphone.** Le texte est petit (28 px) et blanc sur une pastille gris pâle.
   Correction : texte à 32 px, opacité de la pastille à 190 au lieu de 120, positions inchangées. La correction vaut pour toutes les scènes (`common.py`).

## Tour 2

### Verdict
Scène 1 : **OK**

Les cinq points du tour 1 sont réglés sur les captures. Les écarts assumés (`fx=0.53`, obturateur réduit à la sortie, image 0 sans flou) sont acceptés. Aucun défaut bloquant.

À surveiller à la scène 2 : la dernière image de la scène 1 est presque vide à droite. Le matelas doit être entré au moins à moitié dès sa première image.

## Scène 2 — premier passage

### Verdict
Scène 2 : **OK**

Aucun défaut bloquant sur les captures et la planche. Le matelas est bien engagé dès la première image, les quatre produits se reconnaissent, et les textes sont conformes. Le calage sur la voix n'est pas jugé (captures muettes).

Point à trancher par le chef de projet, sans bloquer la scène : la photo du salon (salon.jpg) a l'aspect d'une image de synthèse. Christ demande de vraies photos. Si la page source confirme un rendu 3D, la remplacer par une photo réelle de canapé, avec le même cadrage et le même timing.
