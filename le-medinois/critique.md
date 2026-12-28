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

## Scène 2 — après remplacement du salon

Scène 2 : **OK**

canape.jpg a l'aspect d'une vraie photo et se lit tout de suite comme un salon. Le point sur salon.jpg est clos.

## Scène 3 — premier passage

### Verdict
Scène 3 : **À corriger**

L'effet d'abondance fonctionne et le raccord avec la table est acceptable. Aucune des 13 photos de la mosaïque ne ressemble à un rendu 3D à l'œil.

### Problèmes, du plus grave au moins grave

1. **scene-03-texte.png et fin, rangée du bas : la répétition saute aux yeux.** Les deux recadrages de secretaire.jpg sont côte à côte. On voit deux fois le même lampadaire et deux fois la même méridienne.
   Correction : échanger la vignette de la méridienne (rangée 5, colonne 3) avec celle du lit lit.jpg (rangée 1, colonne 1). Les deux vues de la même photo ne seront plus voisines.

2. **scene-03-texte.png (1,10 s), pendant la vague : les vignettes se cognent.** Elles se touchent ou se chevauchent d'une rangée et d'une colonne à l'autre, et la grille paraît mal alignée.
   Correction : réduire l'amplitude de la vague de 0,07 à 0,04. Un espace crème doit rester visible entre toutes les cartes.

3. **scene-03-texte.png, bas : les deux mentions touchent les cartes de la dernière rangée.** La marge vide est pourtant disponible en haut et en bas de l'image.
   Correction : `TOP = 154` au lieu de 178. Avec la vague réduite, il doit rester environ 20 px entre la grille et les pastilles.

## Scène 3 — tour 2

Scène 3 : **OK**

Les trois corrections sont visibles sur les captures : les deux vues de secretaire.jpg sont séparées, les cartes ne se cognent plus et les mentions sont dégagées de la grille.

## Scène 4 — premier passage

### Verdict
Scène 4 : **À corriger**

Textes conformes, lisibles et affichés assez longtemps.

1. **scene-04-milieu.png et texte.png : des vignettes identiques sont visibles en même temps.** La méridienne apparaît deux fois (rangées 1 et 4), le fauteuil gris deux fois (rangées 2 et 5), et le même lampadaire une troisième fois en bas à droite. Le catalogue paraît pauvre et répétitif.
   Correction : chaque rangée fait défiler en boucle uniquement ses trois vignettes de la scène 3, sans reprendre celles des autres rangées.

À vérifier à la scène 5 : la scène 4 finit sur un plein bordeaux sans texte. La scène 5 doit enchaîner dès sa première image, sans palier rouge.

## Scène 4 — tour 2

Scène 4 : **OK**

Les rangées ne reprennent plus les vignettes des autres. Le même bord de vignette visible à gauche et à droite est admis. Aucun défaut bloquant.

Le point sur l'enchaînement avec la scène 5 reste à vérifier.

## Scène 5 — premier passage

### Verdict
Scène 5 : **À corriger**

L'enchaînement depuis la scène 4 est bon et l'enseigne se lit tout de suite.

1. **scene-05-milieu.png et texte.png, planche de 0,8 à 2,0 s : le numéro reste affiché coupé.** On lit « 05 07 69 88 4 », puis « 05 07 », puis « 05 0 » pendant plus d'une seconde. Le spectateur y voit un numéro tronqué, même s'il revient à la scène 6.
   Correction : limiter le zoom lent pour que le nom et le numéro restent entiers jusqu'à la fin (environ 1,15 au maximum, centré entre les deux).

2. **Mêmes captures : l'image paraît vide et déséquilibrée.** Le store flotte seul au milieu d'un aplat bordeaux, sous un bandeau sans nom, avec un grand vide sous la photo.
   Correction : descendre le store juste au-dessus de la carte (environ 40 px) et centrer l'ensemble store et photo dans la hauteur de l'image. Aucun texte à ajouter.

À vérifier à la scène 6 : la scène 5 finit sur un fond crème vide. La scène 6 doit enchaîner dès sa première image.

## Scène 5 — tour 2

Scène 5 : **OK**

Le nom et le numéro restent entiers, et l'ensemble store et photo est centré. Aucun défaut bloquant.

Le point sur l'enchaînement avec la scène 6 reste à vérifier.

## Scène 6 — premier passage

### Verdict
Scène 6 : **À corriger**

Le numéro 05 07 69 88 44 est exact, entier et très lisible. Les textes sont bien lisibles et restent affichés assez longtemps.

1. **scene-06-debut.png, planche à 0,00 et 0,20 s : un écran presque vide casse l'enchaînement.** Le raccord avec la scène 5 est sans saut, mais le bandeau sans nom et le fond crème nu durent environ 0,2 à 0,3 s en comptant la fin de la scène 5.
   Correction : avancer toutes les entrées de 0,2 s. À t = 0, « LE MEDINOIS » est déjà affiché, « Appelez ou écrivez » arrive et le canapé est déjà visible en bas. La fin reste inchangée, la scène se termine toujours à 15 s.

## Scène 6 — tour 2

Scène 6 : **OK**

L'enchaînement avec la scène 5 ne laisse plus d'écran vide. Le numéro 05 07 69 88 44 est exact et lisible. Aucun défaut bloquant.
