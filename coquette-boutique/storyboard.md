# Storyboard — Coquette Boutique v3

Corrige les 7 points du critique (Tour 1) et ajoute le texte approuvé « Vêtements, chaussures, sacs ». Le message, l'ordre des scènes, la durée et le son ne changent pas.

**Validé par l'utilisateur le 25/12/2026**, sur le scénario illustré (`scenario/scenario.pdf`), qui fait foi pour la composition.

## Choix approuvés

**Approuvés**
1. **« Regarde bien l’enseigne… » est retiré.** En 2,4 s, on ne peut pas lire deux textes. L'offre reste seule et l'enseigne se voit mieux. Le point 5 du critique (texte illisible sur le ciel) disparaît avec ce texte.
2. **Le slogan arrive plus tôt que ne le demandait le critique** : complet à 18,60 s au lieu de 18,80 s, pour rester lisible 1,2 s. L'écran devance la voix de 0,1 à 0,6 s.
3. **Les quatre modèles sont un peu réduits** (1 080 px de haut, contre 1 120 à 1 150). Sans cela, remonter les grands mots les ferait sortir de la zone sûre.

**Questions au client**
1. Quel prix ou quelle offre afficher, en FCFA ? Aucun prix n'est montré pour l'instant.
2. Le 07 09 60 90 36 est-il aussi un numéro WhatsApp ?
3. Où se trouve la boutique (ville, quartier, repère) ? La vidéo dit « passe à la boutique » sans donner de lieu.
4. Le nom s'écrit-il « Coquette » sans accent ? Sur l'enseigne, une forme sombre au-dessus du premier E ressemble à un accent circonflexe.
5. Qu'est-ce que le client ne veut surtout pas voir ?

**Images manquantes**
- Les vraies photos des articles. Les 4 tenues, 3 chaussures et 3 sacs sont des illustrations Pexels, **à remplacer avant publication**.
- Le fichier original du logo : celui de la vidéo est redessiné d'après l'enseigne.

## 1. Message et action
**Message :** Coquette Boutique habille la femme des pieds à la tête : vêtements, chaussures, sacs.
**Action attendue :** appeler le 07 09 60 90 36 et passer à la boutique.

## 2. Format et son
- 1080 × 1920 (9:16), 30 images/s, 25,4 s (25,35 s exactement).
- Musique Mixkit 744 « House 02 », 123 BPM. Un temps = 0,4878 s, drop à 2,44 s, K(n) = 2,44 + n × 0,4878.
- **Le mixage reste identique** : musique, voix et effets gardent leurs temps. Aucun départ de voix n'est décalé.

## 3. Charte
- **Couleurs :** bleu clair #49AFD6, bleu #1F6FC4, bleu nuit #081730, encre #0B1F42, fond clair #EAF1F8, blanc #FFFFFF.
- **Polices :** Young Serif 400 pour le nom et le slogan ; Geist 650 à 850 pour le reste.
- **Logo :** croissant #49AFD6 et B #1F6FC4, jamais déformé ni recoloré en position posée.
- **Zone sûre :** texte utile entre y = 154 et y = 1766, à 54 px au moins des bords. Numéro et appel au-dessus de y = 1450.
- **Interdits :** autre police, texte utile sur fond clair sans contraste, phrase ou numéro caché par un produit, prix ou adresse inventés, arrêt brutal, coupe sans raccord.

**Courbes** (déjà dans le projet)

| Nom | Usage | Bézier |
|---|---|---|
| ease-out | entrées | 0,16 / 1 / 0,3 / 1 |
| ease-in | sorties | 0,6 / 0 / 0,9 / 0,35 |
| ease-in-out | déplacements | 0,76 / 0 / 0,18 / 1 |

**Lecture des consignes :** « 0,19 → 0,49 » = début et fin du mouvement. Positions en px, x depuis la gauche, y depuis le haut. « Inchangé » = garder la valeur de la v2.

## 4. Tableau des scènes

| Scène | Temps (s) | Image | Texte exact | Mouvement | Son et temps musical | Raccord |
|---|---|---|---|---|---|---|
| scene-01 | 0 – 2,44 | Façade réelle, panoramique puis zoom sur le logo | Vêtements, chaussures, sacs | Mots montés un par un, ease-out ; sortie ease-in ; zoom ease-in-out | Montée sonore à 0,75 ; whoosh à 2,20 ; drop à 2,44 = K(0) | Le logo de l'enseigne s'ouvre en cercle clair |
| scene-02 | 2,44 – 6,34 | Un pinceau peint le logo, puis le nom apparaît | Coquette Boutique | Tracé au pinceau ; nom ease-out | Impact à 2,44 = K(0) ; pinceau ; voix à 4,74 | Le croissant grandit et ouvre la scène suivante |
| scene-03 | 6,34 – 10,24 | Quatre tenues, défilement horizontal | Unique / Royale / Libre / Élégante ; Des tenues qui te font remarquer. | Glissements ease-in-out de 0,56 s | Whoosh sur K(8), K(10), K(12), K(14) ; voix à 6,95 | Un rond clair s'ouvre du bas |
| scene-04 | 10,24 – 14,15 | Trois chaussures une à une, puis réunies dans le croissant | Des chaussures qui parlent pour toi. | Chute à ressort ; regroupement ease-out | Impacts sur K(16,5), K(18,5), K(20,5) ; whoosh K(22) ; voix à 10,70 | La caméra monte vers le portant |
| scene-05 | 14,15 – 18,05 | Trois sacs sur un portant | Et le sac qui complète tout. | Portant ease-in-out ; balancement de 10° au plus | Whoosh K(24), K(27), K(29,5) ; voix à 14,55 | La barre du portant devient le soulignement |
| scene-06 | 18,05 – 20,00 | Quatre modèles ensemble sous le slogan | Une femme, un style. | Quatre mots ease-out ; sortie ease-in dès 19,80 | Impact à 18,15 ; voix à 18,10 | Le soulignement devient la carte photo |
| scene-07 | 20,00 – 25,35 | Logo, nom, façade, appel, numéro, articles | Coquette Boutique ; Appelle-nous, et passe à la boutique ! ; 07 09 60 90 36 | Carte ease-in-out ; bouton à ressort | Impact K(36) ; appuis K(40,5) et K(43,5) ; voix à 21,05 | Fin |

## 5. Fiches de scène

### scene-01 — La façade et l'offre (0 – 2,44 s)
**Émotion :** « Je connais ce genre de boutique, et je sais tout de suite ce qu'on y vend. »

- **Image :** même panoramique et même zoom que la v2. Le zoom va de 1,72 à 2,46 s, ease-in-out.
- **Texte et articles :** trois lignes. Mot à gauche (x = 74), Geist 750, 104 px, blanc ; carte de 270 × 270 px à droite (x = 720), coins 52 px. Lignes à y = 850, 1150 et 1450, mot centré en hauteur sur sa carte.
  - `Vêtements,` : modèle 818992 cadré en buste, carte #49AFD6.
  - `chaussures,` : mule, carte #EAF1F8.
  - `sacs` : sac camel 10919291, carte #1F6FC4.
- **Voile :** #081730 sur toute la largeur, transparent à y = 740, environ 80 % de y = 905 à 1660, transparent à y = 1920. Présent dès la première image. L'enseigne n'est pas assombrie.
- **Entrées** (mot dans un masque, ease-out ; carte à ressort léger, en même temps que son mot) :
  - Ligne 1 déjà posée à 0,00 s : la première image sert de couverture.
  - Ligne 2 : 0,19 → 0,49, posée sur K(−4).
  - Ligne 3 : 0,43 → 0,73, posée avec la montée sonore.
- **Lecture :** offre complète de 0,73 à 1,95 s, soit 1,2 s.
- **Sortie :** les trois lignes ensemble, 1,95 → 2,15, ease-in, 60 px vers le haut avec fondu. Départ sur K(−1). Le voile s'efface de 1,95 à 2,25.
- **Raccord :** le cercle clair s'ouvre depuis le logo à (412, 800), 2,34 → 2,89, ease-in-out. Inchangé.
- **Ce qui change par rapport à la v2 :** « Regarde bien l’enseigne… » et le dégradé du haut supprimés ; offre et voile ajoutés (points 1 et 5).

### scene-02 — Le pinceau peint le logo (2,44 – 6,34 s)
**Émotion :** le plaisir de voir une marque naître à la main, avec soin.

- **Image :** fond #EAF1F8. Logo centré à x = 540, d'abord à y = 860, puis à y = 720 (échelle 0,58 → 0,47, de 4,43 à 5,13 s, ease-in-out).
- **Pinceau :** croissant de 2,61 à 3,61 s, puis B de 3,76 à 4,68 s.
- **Texte :** `Coquette` / `Boutique`, Young Serif 186 px, #0B1F42, bloc à y = 1180.
  - `Coquette` : 4,56 → 5,06, ease-out.
  - `Boutique` : 4,96 → 5,46, ease-out.
  - Sortie : 5,96 → 6,26, ease-in.
- **Son :** impact au drop, frottement du pinceau sur chaque tracé, voix « Coquette Boutique ! » à 4,74 s.
- **Raccord :** le croissant grandit de 5,92 à 6,64 s pendant que la scène suivante s'ouvre en son centre.
- **Ce qui change par rapport à la v2 :** rien. Scène jugée OK, et le pinceau plaît.

### scene-03 — Les tenues (6,34 – 10,24 s)
**Émotion :** l'envie de se reconnaître dans une de ces femmes et d'être regardée.

- **Ordre et couleurs :**

| Mot | Arrivée | Fond | Couleur du mot | Taille | Ligne de base |
|---|---|---|---|---|---|
| Unique | 6,34 = K(8) | #081730 | **#49AFD6** | 270 px | y = 352 |
| Royale | 7,32 = K(10) | #EAF1F8 | #7DBFE4 | 270 px | y = 352 |
| Libre | 8,29 = K(12) | #49AFD6 | #FFFFFF | 330 px | y = 394 |
| Élégante | 9,27 = K(14) | #1F6FC4 | #A9D6F8 | 225 px | y = 364 |

- **Grands mots :** Geist 850, centrés, derrière les modèles. Aucun pixel au-dessus de y = 154, accents compris. Marge de 60 px au moins de chaque côté, pendant toute la pose.
- **Modèles :** tous à **1 080 px de haut**, pieds à y = 1505, donc tête à y = 425. Décalage de 30 px à droite gardé pour « Royale ». Zoom lent ramené de 2,8 % à **1,5 % par seconde**, pour que la tête ne remonte pas dans le mot.
- **À vérifier sur capture :** le bas du « q », du « y » et du « g » est visible en entier pendant la pose.
- **Phrase :** `Des tenues qui te font remarquer.`, Geist 750, 76 px, deux lignes, bloc à y = 1545. Mots calés sur la voix (6,95 s). Sortie 9,84 → 10,14, ease-in.
- **Mouvement :** première tenue montée du bas, 6,22 → 6,89, ease-out. Ensuite, glissement vers la gauche de K − 0,26 à K + 0,30 (0,56 s), ease-in-out, flou de vitesse au milieu.
- **Raccord :** un rond clair s'ouvre depuis (540, 1640), 10,04 → 10,59, ease-in-out.
- **Ce qui change par rapport à la v2 :** mots plus petits et plus hauts, « Unique » en #49AFD6, modèles à la même hauteur, zoom plus lent (point 4).

### scene-04 — Les chaussures (10,24 – 14,15 s)
**Émotion :** la gourmandise devant une belle paire : « celle-là, je la veux ».

- **Une à une :** la mule à 10,49 = K(16,5), les escarpins rouges à 11,46 = K(18,5), la bottine à 12,44 = K(20,5). Chute à ressort et sortie à gauche inchangées.
- **Regroupement :** départ à 12,97 s, puis 0,05 s de décalage entre deux chaussures, 0,65 s chacune, ease-out. Whoosh sur 13,17 = K(22).
- **Composition finale :**

| Élément | Centre | Échelle (v2) |
|---|---|---|
| Mule | (380, 594) | 0,504 (0,56) |
| Escarpins rouges | (730, 927) | 0,504 (0,56) |
| Bottine | (470, 1246) | 0,504 (0,56) |
| Croissant (point de rotation) | (513, 900) | 0,72 (0,80) |

- Le croissant passe de (540, 900) à (513, 900) et de 0,74 à 0,72, de 12,92 à 13,57 s, ease-in-out.
- **À vérifier sur capture :** croissant et chaussures entre x = 60 et x = 1020. Bas de la bottine à y = 1465 au plus, flottement compris, soit 80 px au moins au-dessus des lettres.
- **Phrase :** `Des chaussures` / `qui parlent pour toi.`, Geist 750, 76 px, #0B1F42, bloc à y = 1545. Mots calés sur la voix (10,70 s). Sortie dès 13,87, ease-in, avec la caméra.
- **Raccord :** la caméra monte de 13,85 à 14,40 s, ease-in-out : les chaussures descendent, le portant arrive du haut.
- **Ce qui change par rapport à la v2 :** ensemble réduit à 90 % et recentré, bottine rapprochée du centre et éloignée du texte (point 7).

### scene-05 — Les sacs (14,15 – 18,05 s)
**Émotion :** la satisfaction de la touche finale qui complète la tenue.

- **Image :** fond #1F6FC4, barre à y = 418. Tailles inchangées : sac lilas 560 px de large, sac camel 640 px, sac brun 660 px.
- **Passages :** le sac lilas entre par la droite, 14,05 → 14,75, ease-out, depuis 1 200 px. Le sac camel arrive autour de 15,61 = K(27) et le sac brun autour de 16,83 = K(29,5) : 0,35 s avant, 0,35 s après, ease-in-out.
- **Écart entre deux sacs :** **1 200 px** (1 000 en v2).
- **Balancement :** **10° au plus de chaque côté**, identique pour les trois sacs. Réduire la force du mouvement, ne pas couper l'angle : un sac bloqué net à 10° se verrait. Il doit ralentir, revenir, puis se calmer.
- **À vérifier sur capture :** une fois le portant arrêté, sac présenté entre x = 60 et x = 1020, aucun morceau d'un autre sac à l'écran. Contrôler 14,80, 16,00 et 17,20 s.
- **Phrase :** `Et le sac qui` / `complète tout.`, Geist 750, 76 px, blanc, bloc à y = 1545. Mots calés sur la voix (14,55 s). Sortie 17,70 → 18,00, ease-in.
- **Raccord :** les sacs sortent à gauche, 17,65 → 18,05, ease-in. La barre reste, puis descend et raccourcit de 17,90 à 18,55 s, ease-in-out, pour devenir le soulignement (x = 220, y = 738, 640 × 12 px, #49AFD6).
- **Ce qui change par rapport à la v2 :** balancement limité, sacs plus écartés (point 6).

### scene-06 — Le slogan (18,05 – 20,00 s)
**Émotion :** la fierté : chacune a son style, et il a sa place ici.

- **Image :** fond #081730, quatre modèles côte à côte, têtes vers y = 960. Entrées à ressort, tailles et places inchangées.
- **Texte :** Young Serif 172 px. `Une femme,` blanc, bloc à y = 300. `un` blanc et `style.` #49AFD6, bloc à y = 500.
- **Entrées** (montée dans un masque, ease-out, 0,26 s chacune) :
  - `Une` : 17,98 → 18,24
  - `femme,` : 18,10 → 18,36
  - `un` : 18,24 → 18,50, après le passage de la barre
  - `style.` : 18,34 → 18,60
- **Lecture :** slogan complet et immobile de 18,60 à 19,80 s, soit 1,2 s.
- **Rien ne sort avant 19,80 s**, ni texte, ni modèle, ni rond clair.
- **Sorties :** texte 19,80 → 20,00, ease-in. Modèles vers le bas, 0,25 s chacun, ease-in, départs à 19,80, 19,82, 19,84 et 19,86 s.
- **Son :** impact à 18,15 s, voix à 18,10 s, inchangés.
- **Raccord :** le soulignement s'agrandit pour devenir la carte photo, 19,80 → 20,50, ease-in-out. Le fond clair s'ouvre **derrière lui, depuis son centre (540, 744)**, 19,80 → 20,30, ease-in-out. Aucun point clair isolé sous la ligne.
- **Ce qui change par rapport à la v2 :** mots plus rapprochés, sorties retardées, ouverture centrée sur la ligne (point 3 et doute du critique sur le raccord).

### scene-07 — L'appel (20,00 – 25,35 s)
**Émotion :** la confiance : la boutique existe, elle est belle, un appel suffit.

- **Mise en page, de haut en bas :**

| Élément | Position et taille | v2 |
|---|---|---|
| Logo | centre (540, 260), échelle 0,148, soit y ≈ 157 à 363 | centre y = 300, échelle 0,20 |
| `Coquette Boutique` | une ligne, Young Serif 112 px, #0B1F42, bloc à y = 395, lettres ≈ 412 à 515 | bloc à y = 470 |
| Carte façade | x = 70, y = 545, 940 × **460** px, coins 52 px, finit à 1005 | y = 655, 637 px de haut |
| Appel | deux lignes, Geist 650, **68 px**, interligne 75 px, #0B1F42, de y = 1045 à 1195 | une ligne, 52 px |
| Bouton | x = 90, y = 1235, 900 × 178 px, finit à **1413** | finit à 1610 |
| Numéro | `07 09 60 90 36`, Geist 750, 92 px, blanc, dans le bouton | identique |
| Articles | bande de y = 1490 à 1710, images de 200 px de haut au plus | bande de 1660 à 1880 |

- **Appel sur deux lignes :** `Appelle-nous,` / `et passe à la boutique !` avec une espace insécable avant le « ! ». 40 px au-dessus et 40 px au-dessous.
- **Cadrage de la façade :** photo à 940 px de large, remontée de 40 px dans la carte. Logo, nom et numéro de l'enseigne restent visibles, avec le haut des vitrines.
- **Entrées :**
  - Carte : 19,80 → 20,50, ease-in-out. La photo apparaît dedans de 19,95 à 20,30 s, puis dézoome de 1,25 à 1 jusqu'à 21,60 s, ease-out.
  - Logo peint sans pinceau, 20,05 → 21,07 s. Inchangé.
  - `Coquette` : 20,12 → 20,62. `Boutique` : 20,24 → 20,74. Ease-out.
  - Bouton : ressort dès 20,90 s. Chiffres de 21,06 à 21,94 s, deux par deux, ease-out.
  - Appel : mots calés sur la voix (21,05 s), complet vers 22,5 s.
  - Articles : montée à ressort dès 21,33 s, puis dérive lente vers la gauche, 70 px/s. C'est un décor, seule exception à la règle « jamais linéaire ».
- **Son :** impact à 20,00 = K(36). Le bouton s'enfonce et émet un anneau à 22,20 = K(40,5) et 23,66 = K(43,5).
- **Lecture :** logo, nom, appel et numéro immobiles de 22,5 à 25,35 s, soit 2,8 s, hors pulsation du bouton. Aucune sortie.
- **Sous y = 1710 :** fond seul, place laissée à la légende TikTok.
- **Ce qui change par rapport à la v2 :** tout est remonté, carte plus basse, logo réduit d’un quart, appel 30 % plus grand sur deux lignes (point 2).

## 6. Suivi des 7 points du critique

| Point | Scène | Réponse |
|---|---|---|
| 1 | scene-01 | Offre complète à 0,73 s, tenue jusqu'à 1,95 s |
| 2 | scene-07 | Bouton fini à y = 1413, appel à 68 px sur deux lignes |
| 3 | scene-06 | Slogan complet de 18,60 à 19,80 s |
| 4 | scene-03 | Mots remontés et réduits, têtes dessous, « Unique » en #49AFD6 |
| 5 | scene-01 | Texte concerné supprimé |
| 6 | scene-05 | 10° au plus, 1 200 px entre deux sacs |
| 7 | scene-04 | Ensemble à 90 %, recentré, 80 px au moins au-dessus du texte |

## 7. Propositions à valider (non intégrées)
1. Montrer un article dès l'ouverture : **approuvé et intégré à scene-01**.
2. **Ajouter le lieu et WhatsApp dans scene-07**, dès que le client a répondu aux questions 2 et 3.
3. **Foncer « Royale »** de #7DBFE4 à #49AFD6 : ce mot reste pâle sur le fond clair.

Storyboard prêt à valider.
