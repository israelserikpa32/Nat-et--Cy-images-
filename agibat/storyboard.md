# Storyboard AGIBAT - Sarl

Scénario illustré validé par le fondateur : textes, images, couleurs et déroulé ne changent plus. Les temps ci-dessous suivent la voix enregistrée ; ils remplacent ceux écrits dans `scenario/scenario.html`.

## Questions au client (rien n'est inventé en attendant)
1. Lequel des deux numéros est sur WhatsApp ? Sans réponse : « Appelez », sans logo WhatsApp.
2. Ville et quartier de l'agence ? Sans réponse : aucune adresse.
3. Avez-vous des photos réelles (maisons gérées, chantiers, équipe) ? Toutes les photos sont des illustrations, à remplacer avant publication si possible.
4. Avez-vous le fichier d'origine du logo ? Sans réponse : logo redessiné.

## 1. Message et action
AGIBAT s'occupe de votre maison, de votre terrain et de votre chantier. Action attendue : **appeler** un des deux numéros.

## 2. Format, durée, musique
- 1080×1920, 30 images/s, **32,5 s (975 images)**. Une seule vidéo.
- Musique 123 BPM, un temps = 0,4878 s, temps fort à 0. « T12 » = temps 12 = 12 × 0,4878 s. Elle finit sur une note, jamais coupée.
- Voix : « Dites-moi… votre maison, votre terrain, votre chantier : vous avez vraiment le temps de tout suivre ? Chez AGIBAT, on s'en charge. Votre maison ou votre résidence, on la gère. Les papiers de votre terrain, on les suit. Vous voulez acheter, vendre ou louer ? Venez, on en parle. Et cette construction que vous repoussez depuis longtemps ? Réhabilitation, aménagement, construction : on s'y met. Alors n'attendez plus, appelez AGIBAT. Les deux numéros sont là, sous vos yeux. »

## 3. Charte
- **Couleurs** : marine `#12246B`, marine clair `#1b3590`, bordeaux `#B02E45`, bordeaux clair `#c23a4c`, ciel `#38A8D8`, ciel clair `#8fdcf7` (mot d'accent), blanc `#fff`. Dessin de scene-03 seulement : `#cfeedd`, `#9fb0cf`.
- **Police** : Geist, graisse 850, interligne 1, espacement -0,04 em, sauf indication.
- **Logo** : SVG de la maquette. Étiquette blanche fixe x 54, y 72, 330×258, arrondi 34, au-dessus de tout de 0 à 25,2 s. La caméra ne l'emporte jamais.
- **Mention « Image d'illustration »** : pastille noire 67 %, texte 30 px blanc, à droite 54, y 84. Sur chaque photo, sans exception. En gérance : attachée à la carte (droite 90, y 1620).
- **Interdits** : prix, adresse, logo WhatsApp, « Divers », mot « CRSG », laisser croire que les photos sont des réalisations d'AGIBAT, `homme_costume` (hors maquettes), fondu au noir, texte utile au-dessus de y 154 ou sous y 1766.

### Règles de mouvement
- Courbes : **ENTRÉE** (0.16, 1, 0.3, 1) ; **SORTIE** (0.6, 0, 0.9, 0.35) ; **DÉPLACEMENT** (0.65, 0, 0.35, 1). Jamais de linéaire.
- Flou de vitesse dans le sens du mouvement, proportionnel à la vitesse (24 px au plus), nul à l'arrivée.
- « Position » = coin haut gauche (x, y) et taille **finales**. « Centré » = bloc de 1080 px, texte centré.
- Temps d'entrée = début du mouvement. Chaque mot est lisible au plus tard quand la voix le dit.
- Pendant la pose, la caméra avance lentement : scène de 1 à 1,03 en DÉPLACEMENT sur toute la pose, sauf indication. Aucun bord d'image ne doit apparaître.

## 4. Tableau des scènes

| Scène | Début à fin (s) | Ce qu'on voit | Texte à l'écran, mot pour mot | Mouvement principal | Son et temps | Raccord vers la suite |
|---|---|---|---|---|---|---|
| scene-01 | 0 → 5,366 (T0-T11) | Bordeaux, grand cercle, homme au pouce levé, bandeau blanc | « Maison ? » « Terrain ? » « Chantier ? » « Immobilier et construction » | Mots un par un sur la voix, puis la caméra fonce dans le point du dernier « ? » | Impact T0, coups sur les mots, whoosh vers T11 | **Le point du « ? »** devient le fond marine (4,93 → 5,45) |
| scene-02 | 5,366 → 10,244 (T11-T21) | Nom géant sur marine et ciel, puis à 7,805 (T16) cartes de maisons | « Chez » « AGIBAT », puis « Gérance » « de maisons et résidences » | Zoom à travers le B, puis rafale de 3 cartes | Impact du nom, whoosh à T16, cartes à T17 et T18 | **La carte photo** se replie en dossier (9,95 → 10,30) |
| scene-03 | 10,244 → 12,195 (T21-T25) | Ciel, arc blanc, dossier, terrain borné, repère | « Suivi de » « dossiers » « et de biens fonciers » | Tracé, bornes, dossier posé, repère planté | Papier T21, dossier T23, repère T24 | **Le repère rouge** gonfle et devient le fond bordeaux (11,95 → 12,30) |
| scene-04 | 12,195 → 15,610 (T25-T32) | Bordeaux, main qui tend des clés | « Acheter » « Vendre » « Louer » « des biens immobiliers » | Main par la droite, clés qui se balancent, un mot par mot dit | Trousseau T25 | **Une courbe marine** monte puis redescend sur le chantier (15,30 → 16,00) |
| scene-05 | 15,610 → 22,439 (T32-T46) | Échafaudage, puis ouvriers à 18,537 (T38), courbe marine en bas | « Réhabilitation » « Aménagement » « Construction » | Mots en contour, puis remplis quand la voix les dit | Balayage T38, un outil réel par mot | **La courbe marine** descend et reste en bas, le blanc monte (22,10 → 22,50) |
| scene-06 | 22,439 → 25,366 (T46-T52) | Blanc, femme au mégaphone | « Appelez » « AGIBAT » | Gros plan, recul, les mots sortent du pavillon | Déclic mégaphone T47, impact T50 | **« Appelez »** devient le bouton, **« AGIBAT »** devient le bloc des numéros, **le logo** vient au centre (25,20 → 25,72) |
| scene-07 | 25,366 → 32,5 | Carte finale | « Agence de gestion immobilière, » « de bâtiment et travaux publics » « Appelez-nous » « +225 01 61 95 85 14 » « +225 05 84 40 38 11 » « agibatsarl20@gmail.com » « Facebook : résidences Agibat » | Blocs posés un à un, impact à 27,805 (T57), puis rien ne bouge | Touches T53 et T54, impact T57 | Fin |

## 5. Fiches par scène

### scene-01 — se sentir concerné
| Élément | Entrée | Durée, courbe | Position et taille finales | Pendant la pose |
|---|---|---|---|---|
| Fond bordeaux, logo, mention, bandeau | déjà là à 0 | — | bandeau x 54, y 1530, 972 px de large, arrondi 30, marge intérieure 36 ; texte 66 px marine | fixes |
| Cercle `#c23a4c` | 0 | 0,6 ENTRÉE, échelle 0,6 → 1 | x 380, y 620, 1500×1500 | dérive de 40 px vers la gauche |
| « Maison ? » blanc | **visible et lisible à l'image 0** | 0,35 ENTRÉE, échelle 1,08 → 1 | x 70, y 380, 200 px | pulsation 1 → 1,05 → 1 à 0,87 (0,25 s), sur la voix |
| Homme souriant | visible à 0 | 0,5 ENTRÉE, échelle 1,08 → 1, origine en bas | x -25, y 917, largeur 1109 | échelle 1 → 1,05, origine en bas |
| « Maison ? » se range | 1,74 | 0,25 DÉPLACEMENT | x 70, y 370, 180 px | fixe |
| « Terrain ? » blanc | 1,84 | 0,25 ENTRÉE, glisse depuis x -700, flou | x 70, y 540, 180 px | fixe |
| « Chantier ? » ciel clair | 2,60 | 0,25 ENTRÉE, échelle 2,2 → 1, flou | x 70, y 710, 180 px | fixe |

- « Vous avez vraiment le temps… » (3,3 à 5,2) : la pression monte. À 3,415 (T7) la caméra avance d'un cran (1 → 1,04 en 0,3 s). À 3,902 (T8) les trois mots sursautent l'un après l'autre (+4 %, écart 0,08 s). À 4,390 (T9) une courbe marine monte derrière l'homme, depuis le coin bas droit, jusqu'à y 1250 (0,5 s ENTRÉE).
- **Raccord** 4,93 → 5,45 : zoom en DÉPLACEMENT, centré sur le point du « ? » de « Chantier ? » (vers x 886, y 854, à mesurer). Dès 5,15 un disque marine s'ouvre dans ce point ; il couvre tout à 5,366. L'anneau ciel clair sort du cadre à 5,45.
- Attention : `homme_souriant.png` a une trace pâle à gauche (x 30 à 60, y 240 à 530 dans l'image) : la masquer. L'image s'arrête en bas du cadre : ne jamais la remonter.

### scene-02a (5,366 → 7,805) — un nom à retenir
| Élément | Entrée | Durée, courbe | Position et taille finales | Pendant la pose |
|---|---|---|---|---|
| « Chez » ciel clair | 5,58 | 0,22 ENTRÉE, monte de 80 px | centré, y 650, 120 px | suit la caméra |
| « AGIBAT » blanc | 5,80 | 0,28 ENTRÉE, échelle 0,3 → 1, jaillit du centre | centré, y 800, **264 px : nom entier dans le cadre** | échelle 1 → 1,06 jusqu'à 7,32 |
| Courbe ciel | 5,85 (T12) | 0,5 ENTRÉE, monte du bas | x -500, y 1000, 1700×1700, derrière le nom | roule de 60 px vers la droite |
| Seconde courbe `#1b3590` | 6,73 (« on s'en charge ») | 0,5 ENTRÉE, depuis la droite | x 300, y -520, 1400×1400, derrière le nom | glisse de 30 px |

- **Moment fort de la vidéo**, 7,32 → 7,805 : zoom très accéléré à travers le nom. Il passe par la taille de la maquette (420 px, bords coupés), puis la caméra entre dans le trou bas du **B**. La villa est déjà visible dans ce trou et remplit l'écran à 7,805. « Chez » sort par le haut avec la caméra. Flou fort au milieu.

### scene-02b (7,805 → 10,244) — quelqu'un veille sur ma maison
| Élément | Entrée | Durée, courbe | Position et taille finales | Pendant la pose |
|---|---|---|---|---|
| Fond marine et courbe `#1b3590` | 7,805 | découvert par la photo qui recule | courbe x 300, y -520, 1400×1400 | dérive de 30 px |
| Carte 1, `villa_jardin` | 7,805 plein écran | 0,40 DÉPLACEMENT, recule en carte | x 60, y 810, 960×900, arrondi 60 ; photo hauteur 900, décalée de -389 | photo 1 → 1,05 dans la carte |
| « Gérance » blanc | 7,95 | 0,28 ENTRÉE, échelle 1,6 → 1, flou | centré, y 390, 230 px | fixe |
| « de maisons et résidences » ciel clair | 8,20 | 0,35 ENTRÉE, mot à mot (écart 0,07) | centré, y 650, 74 px | fixe |
| Carte 2, `villa_moderne` | 8,19, posée à 8,40 | 0,21 ENTRÉE, depuis la droite, 8° → 0° | même carte ; hauteur 900, décalée de -300 | photo 1 → 1,04 |
| Carte 3, `immeuble` (« résidence ») | 8,68, posée à 8,89 | 0,21 ENTRÉE, depuis la gauche, -8° → 0° | même carte ; hauteur 900, décalée de -240 | photo 1 → 1,04 |
| Retour à la villa (« on la gère ») | 9,268 (T19) | 0,28 SORTIE : carte 2 part à droite, carte 3 à gauche | carte 1, restée dessous | carte 1 → 1,02 |

- Les cartes précédentes restent visibles dessous, dépassant de 20 px. Mention toujours au premier plan sur la carte du dessus.
- **Raccord** 9,95 → 10,30 : la carte rétrécit et tourne à -7° en DÉPLACEMENT ; la photo devient une feuille blanche, un rabat marine se ferme dessus à 10,244. Les deux textes sortent vers le haut (9,95, 0,20 SORTIE). Le fond ciel s'ouvre en cercle derrière la carte (9,98 → 10,244).

### scene-03 — mes papiers seront suivis
Dessin de la maquette (SVG 1080×800 placé à y 960). Texte serré par la voix : les trois lignes arrivent dès le début et restent jusqu'au recouvrement.

| Élément | Entrée | Durée, courbe | Position et taille finales | Pendant la pose |
|---|---|---|---|---|
| Arc blanc | 10,10 | 0,4 ENTRÉE, monte du bas | x -600, y 860, 2280×2280 | monte de 10 px |
| « Suivi de » marine | 10,26 | 0,2 ENTRÉE, monte sous masque | centré, y 370, 170 px | fixe |
| « dossiers » marine | 10,36 | 0,2 ENTRÉE, monte sous masque | centré, y 540, 190 px | fixe |
| « et de biens fonciers » blanc | 10,54 | 0,25 ENTRÉE, monte sous masque | centré, y 760, 82 px | fixe |
| Dossier | 10,244, venu de la carte | flotte 70 px plus haut, échelle 1,08 ; **posé à 11,220 (T23)** en 0,2 | centre vers x 410, y 1262, environ 488×424, -7° | fixe |
| Terrain | 10,732 (T22) | 0,42 DÉPLACEMENT, contour tracé, puis vert en 0,2 | points (90, 1480) (520, 1290) (990, 1440) (540, 1680) | les tirets avancent doucement |
| 4 bornes | 10,95 / 11,03 / 11,11 / 11,19 | 0,15 ENTRÉE, échelle 0 → 1 | aux 4 points, rayon 30 | fixes |
| Repère rouge (« on les suit ») | 11,52, planté à **11,707 (T24)** | 0,19, chute puis petit écrasement | pointe vers x 790, y 1438 ; 224×348 | une onde ciel au sol, 0,4 s |

- **Raccord** 11,95 → 12,30 : le trou blanc du repère se ferme en 0,1 s, puis le repère gonfle en DÉPLACEMENT et couvre tout en `#B02E45` à 12,195.

### scene-04 — l'envie d'avoir les clés en main
| Élément | Entrée | Durée, courbe | Position et taille finales | Pendant la pose |
|---|---|---|---|---|
| Courbe `#c23a4c` | 12,20 | 0,5 ENTRÉE, du bas à gauche | x -700, y 900, 1900×1900 | dérive de 40 px vers la droite |
| Main et clés | 12,20 | 0,42 ENTRÉE, depuis la droite (+900 px) | x -520, y 1080, largeur 1600, échelle 1,03 depuis (230, 1500) | balancement ±2° qui s'éteint en 1,2 s, pivot (1120, 1600), hors cadre |
| « Acheter » blanc | 12,63 | 0,22 ENTRÉE, depuis la gauche, flou | centré, y 360, 210 px | fixe |
| « Vendre » blanc | 13,37 | 0,22 ENTRÉE, depuis la droite, flou | centré, y 560, 210 px | fixe |
| « Louer » ciel clair | 13,67 | 0,20 ENTRÉE, échelle 1,8 → 1 | centré, y 760, 210 px | fixe |
| « des biens immobiliers » blanc | 14,05 | 0,25 ENTRÉE, monte sous masque | centré, y 990, 70 px | fixe |

- « Venez, on en parle », 14,634 (T30) : la main avance vers nous (1,03 → 1,10 en 0,35 ENTRÉE, même origine) et les clés se balancent de nouveau. Elle ne couvre pas « des biens immobiliers ».
- Main et clés sont une seule image : bouger l'ensemble, sans découper les clés. Le bord droit du bras reste toujours hors cadre.
- **Raccord** 15,30 → 15,61 : la courbe marine monte et couvre tout (cercle de 2000 px prolongé vers le bas par un aplat marine, sinon les coins restent découverts). De 15,61 à 16,00, elle redescend en DÉPLACEMENT jusqu'à y 1140 et découvre l'échafaudage.

### scene-05 — du concret, mon projet avance
La question parle d'un projet repoussé : les mots sont d'abord de simples **contours**, puis se **remplissent** quand la voix les annonce.

| Élément | Entrée | Durée, courbe | Position et taille finales | Pendant la pose |
|---|---|---|---|---|
| Échafaudage | 15,61 | travelling de 15,61 à 18,40, DÉPLACEMENT, y -220 → 0 (la caméra monte) | x -180, y 0, largeur 1440 | voir travelling |
| Courbe marine | 15,61 | 0,39 DÉPLACEMENT | x -460, y 1140, 2000×2000 | fixe sous les mots |
| « Réhabilitation » contour | 16,10 (T33) | 0,3 ENTRÉE, monte sous masque | centré, y 1260, 124 px, contour blanc 4 px | fixe |
| « Aménagement » contour | 16,585 (T34) | idem | centré, y 1420, 124 px | fixe |
| « Construction » contour | 17,073 (T35) | idem | centré, y 1580, 124 px, contour ciel clair | fixe |
| Cran de caméra vers les deux hommes | 17,561 (T36) | 0,35 DÉPLACEMENT, photo 1 → 1,08 | origine (480, 850) | — |
| Ouvriers | 18,35 → 18,75, centre du balayage à **18,537 (T38)** | une courbe ciel pleine balaie la photo de droite à gauche, sous la courbe marine | x -679, y -1250, largeur 2224 | 1 → 1,03, origine (670, 500), le visage |
| « Réhabilitation » plein blanc | 18,99 | 0,25 ENTRÉE, rempli de gauche à droite, 1,06 → 1 | inchangée | fixe |
| « Aménagement » plein blanc | 19,89 | idem | inchangée | fixe |
| « Construction » plein ciel clair | 20,79 | idem | inchangée | fixe |

- Entre les mots, la photo avance d'un petit cran à 19,512 (T40) et 20,488 (T42) : +1,5 % en 0,2 s chacun, **1,06 au total au maximum**.
- « On s'y met », 21,463 (T44) : les trois mots sursautent ensemble (+4 %, 0,25 s).
- Ne jamais réduire la photo des ouvriers ni la décaler vers la droite ou le bas : « CRSG » et un panneau étranger sont juste hors cadre.
- **Raccord** 22,10 → 22,50 : les mots descendent (22,08, 0,22 SORTIE). La courbe marine descend en DÉPLACEMENT vers x -310, y 1680, 1700×1700. Un grand disque blanc monte derrière elle et couvre la photo à 22,439.

### scene-06 — c'est le moment d'agir
| Élément | Entrée | Durée, courbe | Position et taille finales | Pendant la pose |
|---|---|---|---|---|
| Femme au mégaphone, **gros plan** | 22,35 | 0,4 ENTRÉE, monte du bas | échelle 1,45, origine (540, 1680) | 1,45 → 1,50 |
| Secousse du cri | 22,927 (T47) | 0,2, 1,5° | — | — |
| Ondes : 3 arcs épais ciel, bordeaux, ciel | 22,927 / 23,415 / 23,70 | 0,6 ENTRÉE, grandissent derrière elle | partent du pavillon, sortent du cadre | aucune sous les mots après 24,1 |
| Recul de caméra | 23,55 | 0,4 DÉPLACEMENT | x -400, y 853, largeur 1600, échelle 1 | 1 → 1,02, origine en bas |
| « Appelez » marine | 23,98 | 0,25 ENTRÉE, sort du pavillon (1000, 1178), échelle 0,15 → 1, en arc | centré, y 420, 230 px | fixe |
| « AGIBAT » bordeaux | 24,34, posé à 24,59 | même geste | centré, y 660, 240 px | pulsation +3 % à 24,878 (T51) |

- Le haut n'est jamais vide : gros plan et ondes l'occupent jusqu'aux mots. PNG tel quel, sans fusion « multiply ».
- **Raccord** 25,08 → 25,72 : la femme et la mention sortent par le bas (25,08, 0,28 SORTIE). Le reste est décrit ci-dessous : les mots ne disparaissent pas, ils deviennent la carte.

### scene-07 — j'ai le temps de noter le numéro
| Élément | Entrée | Durée, courbe | Position et taille finales |
|---|---|---|---|
| Logo, du coin vers le centre | 25,20 | 0,45 DÉPLACEMENT, l'étiquette blanche se fond dans le fond | x 230, y 110, 620×485 |
| « Appelez » → « Appelez-nous » | 25,22 | 0,40 DÉPLACEMENT, une pilule marine s'ouvre derrière, texte blanc | pilule x 190, y 805, 700×150, arrondi 90 ; texte 90 px |
| « AGIBAT » → bloc bordeaux | 25,30 | 0,42 DÉPLACEMENT, les lettres fondent dans un bloc de même couleur | x 54, y 985, 972×370, arrondi 52 |
| Courbe marine du bas | 25,30 | 0,4 DÉPLACEMENT | x -460, y 1660, 2000×2000 |
| « +225 01 61 95 85 14 » | 25,70, posé à 25,95 | 0,25 ENTRÉE, monte sous masque | centré, y 1050, 88 px, espacement -0,02 em, chiffres de même largeur |
| « +225 05 84 40 38 11 » | 26,19, posé à 26,44 | idem | centré, y 1210, 88 px |
| Filet blanc 40 % | 26,34 | 0,3 ENTRÉE, depuis le centre | x 190, y 1168, 700×4 |
| Métier, 2 lignes | 26,55 et 26,64 | 0,3 ENTRÉE, monte sous masque | centré, y 635 et 700, 52 px, graisse 700, marine |
| « agibatsarl20@gmail.com » | 26,83 (T55) | 0,3 ENTRÉE | centré, y 1420, 58 px, graisse 650, marine |
| « Facebook : résidences Agibat » | 26,98 | 0,3 ENTRÉE | centré, y 1520, 58 px, graisse 650, marine |
| Courbe ciel du coin | 27,317 (T56) | 0,45 ENTRÉE, depuis le coin | x 760, y -420, 760×760 |
| **Impact final** sur le bloc des numéros | 27,56 | échelle 1 → 1,04, retombe à 1 pile à **27,805 (T57, image 834)** | inchangée |

- De 27,805 à 32,5 : **image totalement immobile, 4,7 s**. Ni dérive, ni grain, ni sortie, ni fondu. La musique finit sur sa note, sa résonance s'éteint avant 32,5.

## 6. Raccords et sons (21 effets)
Vrais sons de banques professionnelles, aucun généré. Tous retenus sous la voix (repère : 8 à 12 dB plus bas) ; seuls 5,85, 7,80 et 27,805 peuvent monter. Le temps indiqué est celui du **pic** du son. Les whooshs doivent être différents.

| N° | Pic (s) | Geste | Son réel conseillé |
|---|---|---|---|
| 1 | 0,00 | « Maison ? » se cale | impact mat, court |
| 2 | 1,94 | « Terrain ? » | coup de pelle dans la terre, très court |
| 3 | 2,70 | « Chantier ? » | coup sur du bois |
| 4 | 5,30 | plongée dans le « ? » (0,52 s) | whoosh grave montant |
| 5 | 5,85 | « AGIBAT » jaillit | impact sourd, basses |
| 6 | 7,80 | traversée du B (0,48 s) | whoosh long, le plus fort de la vidéo |
| 7 | 8,29 | carte 2 | carton qui glisse |
| 8 | 8,78 | carte 3 | carton qui glisse, autre prise |
| 9 | 10,24 | carte repliée en dossier (0,35 s) | chemise cartonnée qu'on ferme |
| 10 | 11,22 | dossier posé | dossier posé sur une table |
| 11 | 11,71 | repère planté | piquet dans la terre |
| 12 | 12,35 | main et clés | trousseau de clés |
| 13 | 15,55 | courbe marine (0,70 s) | souffle d'air doux |
| 14 | 18,54 | balayage vers les ouvriers (0,40 s) | whoosh court et sec |
| 15 | 19,05 | « Réhabilitation » | coup de marteau |
| 16 | 19,95 | « Aménagement » | visseuse, très brève |
| 17 | 20,85 | « Construction » | brique posée |
| 18 | 22,93 | le cri | déclic de mégaphone, sans larsen |
| 19 | 24,59 | « AGIBAT » sort du pavillon | impact moyen |
| 20 | 25,85 | premier numéro | touche de téléphone |
| 21 | 27,805 | impact final | impact plein avec résonance naturelle |

Les raccords 11,95 (repère) et 22,10 (courbe) n'ont pas d'effet : la musique les porte.

## 7. Contrôles avant rendu
- Image 0 : « Maison ? », homme, logo et « Immobilier et construction » lisibles.
- Aucun écran vide au milieu d'un raccord ; quelque chose bouge ou arrive au moins toutes les secondes jusqu'à 27,805.
- « AGIBAT » lisible en entier de 6,08 à 7,32.
- Mention présente sur chaque photo ; « CRSG » jamais visible.
- Écoute humaine de la voix et du mixage obligatoire avant livraison ; vérifier la prononciation d'« AGIBAT ».

Storyboard prêt à valider.
