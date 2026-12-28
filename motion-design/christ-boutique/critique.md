# Critique - Christ Boutique

## Tour 1 - Scène 1

**Verdict : À corriger**

Jugé sur 14 captures fixes : la fluidité réelle et le son ne sont pas vérifiés.
Contrôlé sans défaut : orthographe, police du nom, couleurs, position finale du cadre et des flèches, tenue lisible du nom.

Du plus grave au moins grave. « Storyboard » = le document est en cause et doit être modifié ; « Animation » = l'exécution est en cause.

### 1. La transition de sortie est un embouteillage (Storyboard)
- Captures : 2.60s, 2.77s, 2.80s.
- Problème : à f78 et f83, le nom, le monogramme, les arcs, le sous-titre et le cadre sont tous visibles ensemble. Le cadre traverse le « B » et le « e » de « Boutique » et touche les filets du sous-titre. Le nom est encore presque opaque à f83, puis disparaît d'un coup. Dans la référence, il est déjà un fantôme pâle quand le cadre se trace.
- Correction, nouveau calage :
  - Monogramme, sous-titre et filets : sortie f66-f74, opacité 100 à 0 %, ease-in.
  - Nom : ondulation f60-f72, dissolution f70-f82. Opacité 100 % à f70, 65 % à f74, 25 % à f78, 0 % à f82. Étirement vertical 100 à 160 % sur les mêmes images. Ne pas appliquer la courbe ease-in (0.7,0,0.84,0) à l'opacité : c'est elle qui comprime la disparition en 2-3 images.
  - Cadre : tracé f78-f86 au lieu de f72, stabilisation f81-f90 inchangée.

### 2. La scène finit sur un cadre vide, aucun vêtement en 3 secondes (Storyboard)
- Captures : 2.90s, fin-2.97s.
- Problème : un rectangle noir vide avec deux boutons. Le propriétaire ne voit aucun article avant 3,0 s. Dans la référence, le sac monte déjà, flou, pendant que le cadre se stabilise.
- Correction :
  - Halo or du cadre (celui de la scène 2) : fondu f82-f90, ease-out.
  - Article 1 (femme-robe-rose) : entrée f84-f93 au lieu de f90-f99, par le bas, de y +500 px à 0, flou vertical 70 à 0 px, ease-out, rogné par le cadre. Tenue f93-f99, puis suite du cycle inchangée.
  - Modifier aussi la ligne de l'article 1 en scène 2.

### 3. Les arcs restent trop longtemps et touchent les lettres (Storyboard + Animation)
- Captures : 0.53s, 2.20s, 2.47s, 2.60s.
- Problème : ils restent visibles d'environ 0,5 à 2,8 s, contre environ 0,2 s dans la référence. Ils encombrent le nom pendant toute la tenue. La pointe gauche touche le « C » à 0.53s, une pointe du bas touche la queue du « q » à 2.20s (vers x 700, y 1197), et les arcs croisent le « C » et le « t » à 2.47s.
- Correction : tracé f10-f22 (ease-out), disparition f26-f34 (ease-in), plus aucun arc après f34. Garder au moins 24 px entre toute pointe et une lettre : remonter la pointe du haut à gauche et descendre de 30 px les deux arcs du bas.

### 4. L'ondulation rend le nom illisible (Animation)
- Captures : 2.47s, 2.60s.
- Problème : « Christ » se lit « Chriwt » et le centre de « Boutique » devient une bouillie. Dans la référence, seules une ou deux lettres du centre fondent, le reste se lit encore. Bords crénelés visibles sur le « t » et sous les lettres.
- Correction : limiter la torsion forte à une bande de 220 px de large au centre (x 430-650), avec raccord progressif. Hors de cette bande, seulement une vague verticale de ±25 px, sans cisaillement. Limiter le liseré blanc chaud à 4 px (environ 10 px à f74). Lisser la déformation : au moins 2 fois plus de points ou rendu à 2x.

### 5. Le surgissement est trop brusque (Animation)
- Captures : debut-0.10s, 0.17s, 0.23s.
- Problème : le nom passe de 8 % à environ 85 % en 2 images (f3 à f5). L'effet « tout petit qui grossit en se tordant » n'est pas vu. La référence est à environ 30 % après 0,1 s, 70 % après 0,2 s, puis finit de grossir jusqu'à environ 0,5 s.
- Correction, échelle : f3 8 %, f6 32 %, f9 70 %, f12 85 %, f15 95 %, f18 104 %, f22 100 %. Interpolation lissée, sans palier. Torsion maximale à f6-f9, nulle à f18.

### 6. Le négatif éclair est un aplat plat, et le nom sort de la marge (Animation + Storyboard)
- Capture : 0.40s.
- Problème : fond moutarde uniforme, sans arcs, alors que la référence a un fond vignetté avec les arcs déjà visibles. Le nom va de x 52 à x 1026 : il dépasse à gauche la marge de 60 px.
- Correction : f12-f15, dégradé radial #F2B705 au centre (jusqu'à 45 % du rayon) vers #8A6500 aux bords. Arcs visibles en #0B0B0B pendant ces images. Le nom reste entre x 70 et x 1010, ce que donne l'échelle du point 5 (dépassement 104 % au lieu de 108 %).

### 7. Le fond noir est mort pendant la tenue (Storyboard)
- Captures : 0.90s, milieu-1.50s.
- Problème : aplat #0B0B0B, lueur collée aux lettres. On n'a pas l'émotion annoncée, « une enseigne qui s'allume ». La référence a un fond vignetté et texturé.
- Correction : halo radial derrière le nom, centre (540, 920), #2B2305 vers #0B0B0B, rayon 700 px. Allumage f16-f24 en deux à-coups de néon (0, 70, 30, 100 %), tenue, extinction f70-f82 avec le nom.

### Modifications du storyboard à valider par le chef de projet
Points 1, 2, 3, 7, et les valeurs 104 % et dégradé des points 5 et 6. Corriger aussi la section 7 : « Mode & Coiffure » ne peut pas se lire dès f27, puisqu'il commence son fondu à f27 ; écrire f39 (1,3 s).

### Captures à fournir au tour 2
f6, f9, f12, f18, f30, f45, f72, f76, f78, f80, f82, f86, f89.

## Tour 2 - Scène 1

**Verdict : OK**

Jugé sur 13 captures fixes. Non vérifiés : la fluidité réelle, le son, les à-coups de néon du halo (f19-f23) et le départ de la robe (f84-f85), qui ne sont sur aucune capture.

### Contrôle des 7 points du Tour 1
| Point | État | Constat |
|---|---|---|
| 1. Sortie embouteillée | Corrigé | Monogramme et sous-titre absents à f76. Nom presque éteint à f80, absent à f82. Le cadre ne croise plus aucune lettre. |
| 2. Fin sur cadre vide | Corrigé | Robe rose en place et nette à f89, halo or allumé. |
| 3. Arcs | Corrigé | Aucune pointe ne touche une lettre (f18, f30). Plus d'arcs à f45. |
| 4. Ondulation | Corrigé | À f72, « Christ Boutique » se lit encore, seul le centre fond. Liseré fin, bords propres. |
| 5. Surgissement | Corrigé | Largeur mesurée : environ 33 % à f6, 73 % à f9, 88 % à f12, 104 % à f18. |
| 6. Négatif éclair | Corrigé | Fond vignetté, arcs noirs visibles, nom dans les marges (x 148-932 à f12, x 77-1002 à f18). |
| 7. Fond mort | Corrigé | Halo visible derrière le nom à f30 et f45. |

### Finitions, à faire avec la scène 2
1. **Montée de la robe trop rapide (f86).** Deux images après son départ, il ne lui reste qu'environ 95 px à parcourir sur 500 : la montée par le bas se devine à peine. Garder f84-f93, mais avec une courbe plus douce, cubic-bezier(0.33,1,0.68,1).
2. **Détourage de la robe (f89).** Résidu gris clair sous l'ourlet (x 520-620, y 1340-1347) et fin liseré pâle en haut du col, à droite (x 570-610, y 452). À nettoyer dans le PNG avant le grossissement à 118 % de la scène 2, qui les rendra plus visibles.
3. **Creux noir entre le nom et le cadre (f80-f82).** L'écran est presque vide pendant 2 à 3 images. Avancer le début du tracé du cadre de f78 à f76, fin inchangée à f86.
4. **Sortie du monogramme et du sous-titre (f72).** Encore à environ 85 % d'opacité à 2 images de la fin : ils sautent. Opacité 100 % à f66, 60 % à f70, 25 % à f72, 0 % à f74.
5. **Point clair sur le bas du cadre (f80, f82).** Petit raccord visible là où les deux tracés se rejoignent (vers x 510-520, y 1486). Faire partir les deux moitiés d'un seul tracé, ou supprimer le chevauchement.

### Question pour le chef de projet
L'étiquette d'une autre marque se lit dans le col de la robe (f89, vers x 540, y 528). La garder ou l'effacer ? À trancher avant la scène 2.

## Tour 1 - Scène 2

**Verdict : À corriger** (un seul défaut bloquant, dans une photo ; l'animation n'est pas à refaire)

Jugé sur 24 captures fixes : la fluidité réelle et le son ne sont pas vérifiés. Les écarts acceptés par le chef de projet et la basse résolution de la robe bordeaux ne sont pas comptés.

### Défaut à corriger

**1. Les baskets sont trouées (f200, article 3, homme-polo-jean).**
- Problème : le détourage a effacé tout un panneau au milieu des deux chaussures, entre le dessin et le talon. Le fond or passe à travers (vers x 490-550, y 1050-1110 et y 1240-1300). Les chaussures paraissent cassées. Le trou est bien dans articles/homme-polo-jean.png (vers x 285-350, y 545-610 et y 705-770). L'article reste 40 images à l'écran et revient en scène 3 de f392 à f449.
- Correction : dans le PNG, rendre ces deux zones opaques en reprenant les pixels de la photo d'origine. Vérifier aussi le bord des languettes, effiloché juste à gauche du trou. Ne pas dessiner de matière inventée si la photo d'origine est disponible.

### Finitions, à faire avec la scène 3
1. **Ensemble vert, reste de fond blanc (f240).** Une tache blanche est restée entre le cintre et le col (x 365-430, y 512-542), plus un petit résidu gris à l'entrejambe (x 685-693, y 903-935). Rendre ces zones transparentes dans le PNG.
2. **Ensemble vert, cintre du pantalon (f240).** La barre de bois flotte au-dessus des pinces, sans attache (vide de y 510 à y 522). Rétablir les deux tiges métalliques, encore présentes en partie dans le PNG, ou effacer la barre et les pinces.
3. **Vêtements serrés contre le cadre au plus grand (f107, f147).** Il ne reste qu'environ 20 px en haut et en bas. Limiter le grossissement à 114 % pour les deux robes, soit environ 38 px d'air. Garder 118 % pour les autres articles.

### Contrôlé sans défaut
- Textes « FEMMES » et « HOMMES » : orthographe, police, taille et position correctes. Pagination juste sur les 6 articles.
- Glissements : tout est rogné par le cadre, le mot fantôme ne bouge pas, le cadre ondule, les flèches se grisent et la droite se presse, comme dans la référence.
- Bascule : cadre et vêtement se courbent, flèches éjectées (f324), puis 3 images de glitch or et blanc chaud (f327-f329), sans rouge ni cyan.
- Coupes des photos de l'ensemble vert et de la veste marron : elles ne se remarquent pas.
- Robe rose : le résidu sous l'ourlet et le liseré du col signalés au tour précédent ont disparu (f107).

### Captures à fournir au tour 2
f187 et f200 pour les baskets. f227, f267 et f307 pour les articles 4 à 6 au plus grand, qui ne sont sur aucune capture.

## Tour 2 - Scène 2

**Verdict : OK**

Jugé sur 8 captures fixes (f107, f147, f187, f200, f227, f240, f267, f307). La fluidité réelle et le son ne sont pas vérifiés.

| Point du Tour 1 | État | Constat |
|---|---|---|
| Baskets trouées | Corrigé | Panneau gris rétabli sur les deux chaussures, languettes propres (f187, f200). |
| Tache blanche de l'ensemble vert | Corrigé | Le fond or passe entre le cintre et le col (f227, f240). |
| Cintre du pantalon | Corrigé | Tiges métalliques rétablies, la barre ne flotte plus. |
| Robes trop serrées | Corrigé | Environ 38 px d'air en haut et en bas (f107, f147). |

Articles 3 à 6 au plus grand : aucun ne touche ni ne dépasse le cadre. Aucune finition demandée.

## Tour 1 - Scène 3

**Verdict : À corriger** (un seul point : la disposition des textes de la fiche, qui vient du storyboard)

Jugé sur 12 captures fixes. Non vérifiés, faute de capture : la fluidité, le son, l'arrivée inclinée et la frappe des boutons (f376-f389), l'enfoncement du bouton WHATSAPP (f411-f415).

### Textes contrôlés
- Numéro lu chiffre par chiffre à f390, f420 et f449 : +225 07 69 34 67 41. Exact.
- « Christ Boutique », « Mode & Coiffure », « Enfants », « Femmes », « Hommes », « Coiffure », « San Pedro », « Prix sur WhatsApp », « COMMANDER », « WHATSAPP » : sans faute. Aucun prix chiffré.

### Ce que voit le propriétaire à f449
Son nom, sa photo, son numéro et les boutons ressortent bien. Le milieu est le point faible.

### Défaut à corriger

**1. Le bloc du milieu est tassé et se répète (f390 à f449, image finale).**
- Problème :
  - Cinq lignes centrées de taille presque égale (56 à 64 px) s'enchaînent sans groupes : l'œil ne sait pas quoi lire.
  - « Coiffure » apparaît deux fois à 150 px d'écart, ce qui ressemble à une erreur.
  - « San Pedro », en gris entre les rayons et le prix, se perd.
  - « Prix sur WhatsApp » est à environ 21 px de l'icône du numéro, alors que 164 px restent vides sous les boutons.
- Décision : la proposition de l'animateur est retenue. « San Pedro » passe sous « Mode & Coiffure ». « Coiffure » sort de la liste des rayons, qui tient alors sur une ligne. Le bloc fait quatre lignes au lieu de cinq, en trois groupes : qui et où, quoi, comment commander.
- Disposition exacte (tout centré à x 540, y = centre des capitales) :

| Élément | y centre | Taille et style | Début - posé |
|---|---|---|---|
| « Christ Boutique » | inchangé | 110 px, or | inchangé |
| « Mode & Coiffure », filets de 120 px | 1112 | 64 px, Inter Medium, #BDBDBD | f348-f360 |
| « San Pedro » | 1187 | 56 px, Inter Medium, #BDBDBD | f354-f366 |
| « Enfants · Femmes · Hommes » (une ligne, environ 815 px) | 1290 | 60 px, Inter Medium, #F5F1E6, points or | f362-f374 |
| « Prix sur WhatsApp » | 1408 | 64 px, Inter Bold, #F5F1E6 | f368-f380 |
| Icône et numéro | 1532 | inchangés | f374-f386 |
| Boutons | 1640 à 1760 | inchangés | f376-f390 |

- Écarts obtenus : environ 30 px dans le groupe du haut, 60 à 70 px entre les groupes, 36 px entre le prix et l'icône, 56 px entre l'icône et les boutons. Il reste 160 px sous les boutons, la marge de 150 px est tenue.

### Finitions, par effet décroissant
1. **Moitié basse vide au début (f330-f348).** Sous le cadre, l'écran reste noir environ 0,6 s. Une fois la nouvelle disposition en place, avancer tous les textes et boutons de 6 images, y compris le monogramme et le nom : tout est posé à f384 et le numéro reste lisible 0,2 s de plus.
2. **Reflet en marches d'escalier (f360, f410).** Le trait blanc s'épaissit par segments visibles. Le découper en au moins 3 fois plus de segments, ou utiliser un trait d'épaisseur constante avec un dégradé d'opacité.

### Contrôlé sans défaut
- Cadre qui ondule puis se stabilise à f345, nom posé sur la ligne du bas, comme dans la référence.
- Changement de photo rogné par le cadre (f393, f396), polo net à f410, baskets réparées.
- Marges : 60 px sur les côtés, 160 px en haut, 170 px en bas.
- Lueur du numéro visible à f420, encore légère à f449.

### À valider par le chef de projet
- « Coiffure » retiré de la liste des rayons : c'est un écart avec la décision du 28/12 dans brief.md. Le mot reste affiché dans « Mode & Coiffure ».
- Téléphone fixe 01 43 99 93 76 : absent de la fiche, alors que brief.md le demande en petit. Avis du critique : ne pas l'ajouter à l'image, le mettre dans la légende de la publication.

### Captures à fournir au tour 2
f342, f354, f366, f376, f379, f384, f390, f413, f449.

## Tour 2 - Scène 3

**Verdict : OK - Validé**

Jugé sur 9 captures fixes, contre les demandes du Tour 1 et l'Avenant 2. La fluidité réelle et le son ne sont pas vérifiés.

| Point | État | Constat |
|---|---|---|
| Bloc du milieu | Corrigé | Quatre lignes en trois groupes, positions conformes au tableau. « Coiffure » une seule fois. « San Pedro » se rattache au nom. |
| Textes avancés de 6 images | Corrigé | Monogramme et nom presque posés à f342, numéro lisible à f376, tout posé à f384. |
| Reflet du cadre | Corrigé | Trait lisse, sans marches (f354, f366, f413). |
| Boutons | Conforme | Frappe lettre par lettre (f376, f379), WHATSAPP enfoncé à 95 % à f413, revenu à f449. |
| Numéro | Conforme | +225 07 69 34 67 41, exact à f376, f384, f390, f413 et f449. |

Aucune finition demandée. Les trois scènes sont validées sur images fixes. Avant l'envoi, regarder la vidéo entière une fois, avec le son, sur un téléphone.
