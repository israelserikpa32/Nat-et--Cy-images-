# Storyboard Christ Boutique, San Pedro - version 5 (pour l'animateur)

Repères : 30 images/s. f0 = première image, f449 = dernière. Seconde = frame / 30.

## Questions ouvertes
1. Rayons ENFANTS et COIFFURE : aucune photo fournie, aucun pictogramme autorisé. Ils ne sont cités qu'en texte sur la fiche. OK ?
2. Prix : aucun chiffre. Écrire « Prix sur WhatsApp ».
3. Adresse ou quartier à San Pedro : non fournie, rien d'affiché.
4. Logo : fichier non fourni. Le monogramme « cb » est redessiné en code (cercle fin or, script).
5. Téléphone fixe 01 43 99 93 76 : RETIRÉ de la fiche, trop dense (brief.md le demande « en petit » : à valider).
6. Musique : celle de la référence, SANS l'écran de fin TikTok (donc ni silence 10-12 s, ni impact TikTok). Démo privée uniquement, jamais dans la version livrée (piste libre de droits à fournir). Elle dure environ 10 s : il faut la boucler ou l'étendre à 15 s. Aucun BPM annoncé.
7. Rouge/cyan de la référence : remplacés partout par or #F2B705 et blanc chaud #F5F1E6.

## 1. Message et action
- Message : Christ Boutique, San Pedro : mode femmes, hommes, enfants et coiffure au même endroit.
- Action : écrire sur WhatsApp au +225 07 69 34 67 41.

## 2. Format et son
- 9:16, 1080 x 1920, 30 i/s, 15,0 s, 450 images (f0 à f449).
- Zones de sécurité : rien d'important à moins de 150 px du haut et du bas, 60 px sur les côtés.
- Son : musique de la référence en continu à niveau stable de f0 à f449, fondu de sortie f435-f449 (ease-in). Un seul impact net synthétisé (audio/mix.py) à f330, à l'apparition de la fiche. Pas d'autre effet sonore obligatoire.

## 3. Charte
| Usage | Hex |
|---|---|
| Fond scènes 1 et 2 | #0B0B0B |
| Fond fiche | #07080C |
| Or : titre, monogramme, filets, contours, bouton COMMANDER, halo | #F2B705 (lueur or à 55 %, flou 24-60 px) |
| Mot fantôme « Christ Boutique » derrière le carrousel | #2B2305 |
| Vert : bouton WHATSAPP, liseré bas de fiche, icône WhatsApp | #1E8E4A |
| Gris : « Mode & Coiffure », « San Pedro » | #BDBDBD |
| Blanc chaud : texte courant, numéro, mots FEMMES/HOMMES, glitch, reflet | #F5F1E6 |

- Polices : Lobster (motion-design/fonts/Lobster-Regular.ttf) pour « Christ Boutique » et le mot fantôme. Inter Medium pour « Mode & Coiffure », « San Pedro ». Inter Bold pour FEMMES, HOMMES, boutons, numéro, prix. Repli : Arial puis DejaVu Sans.
- Monogramme « cb » : cercle à trait fin or, script, scènes 1 et 3. « Mode & Coiffure » flanqué de deux filets dorés (2 px, 120 px).
- Photos : les 6 PNG détourés de motion-design/christ-boutique/articles/. Aucune autre photo, aucun pictogramme, aucune photo de devanture, aucun clip IA.
- Interdits : prix chiffré, rotation de vêtement, fond clair, nom en capitales sans empattement, courbe linéaire, texte sous 56 px, rouge/cyan.
- Courbes : entrée ease-out cubic-bezier(0.16,1,0.3,1). Sortie ease-in cubic-bezier(0.7,0,0.84,0), environ 70 % de la durée d'entrée. Déplacement et retour d'échelle ease-in-out cubic-bezier(0.65,0,0.35,1).

## 4. Scène 1 : le nom (f0-f89, 0,0-3,0 s)
Fond #0B0B0B. Texte : « Christ » / « Boutique » (Lobster or, deux lignes, très gros), « Mode & Coiffure ».
| Images | Seconde | Action | Courbe |
|---|---|---|---|
| f0-f2 | 0,0-0,1 | Noir | - |
| f3-f18 | 0,1-0,6 | Le nom surgit tout petit (8 %), grossit en se tordant (déformation bombée) jusqu'à 108 %, puis 100 % | ease-out puis ease-in-out |
| f12-f15 | 0,4-0,5 | Négatif éclair : fond or #F2B705, nom noir #0B0B0B. Arcs pointillés dorés fléchés se tracent autour du nom (f12-f27) | coupe ; arcs ease-out |
| f20-f32 | 0,7-1,1 | Monogramme « cb » en fondu (ease-out), en haut | ease-out |
| f27-f39 | 0,9-1,3 | « Mode & Coiffure » en fondu, filets dorés qui s'ouvrent du centre | ease-out |
| f18-f60 | 0,6-2,0 | Tenue, le nom flotte de 8 px | ease-in-out |
| f60-f74 | 2,0-2,5 | Le nom ondule et s'étire comme un liquide | ease-in-out |
| f74-f85 | 2,5-2,85 | Il se dissout (étirement vertical 160 %, opacité vers 0). Monogramme, sous-titre et arcs partent avec lui | ease-in |
| f72-f90 | 2,4-3,0 | Le cadre du carrousel se dessine, déformé (coins qui ondulent), se stabilise en 9 images (f81-f90) | ease-in-out |
| f84-f92 | 2,8-3,05 | Flèches « < » et « > » apparaissent par échelle 0 à 100 %, sans pivot | ease-out |
Son : musique démarre à f0. Émotion : la fierté d'une enseigne qui s'allume.

## 5. Scène 2 : carrousel (f90-f329, 3,0-11,0 s)
Cadre : coins arrondis 48 px, trait or avec lueur, x 60-1020, y 330-1450. Fond du cadre : halo radial, centre #F2B705, bord #0B0B0B (rayon 70 % du cadre), pour faire ressortir les vêtements foncés. Mot fantôme « Christ Boutique » #2B2305 fixe derrière, apparu en fondu f108-f120 (ease-out). Sous le cadre : flèches rondes dorées (y 1545, x 110 et 970), mot du rayon (blanc chaud, Inter Bold, 90 px, centré, y 1500-1590), pagination 6 points (y 1650, point actif or plein, les autres or à 30 %). Tout ce qui sort ou entre est rogné par le cadre pendant le glissement (jamais visible hors cadre).

### Cycle d'un article (40 images, s = image de départ)
| Image | Action | Courbe |
|---|---|---|
| s à s+9 | ENTRE par la droite avec flou horizontal 70 px qui se résorbe | ease-out |
| s+9 à s+17 | GRANDIT de 100 à 118 % | ease-out |
| s+17 à s+26 | REVIENT à 100 % | ease-in-out |
| s+26 à s+40 | Tenue, taille normale (14 images) | - |
| s+40 à s+47 | PART à gauche avec flou 90 px (pendant l'entrée du suivant, soit les 7 premières images du cycle suivant) | ease-in |
Pendant chaque glissement : le cadre ondule (coins ±6 px, 12 images, ease-in-out) ; les deux flèches se grisent (or à 30 %), la droite rétrécit à 85 % comme un bouton pressé puis revient (8 images, ease-out) ; le mot fantôme ne bouge pas. Aucune rotation.

### Articles
| N° | Fichier | s | Images (entrée à tenue) | Pagination |
|---|---|---|---|---|
| 1 | femme-robe-rose | f90 | f90-f130 (sort f130-f137) | point 1 |
| 2 | femme-robe-bordeaux | f130 | f130-f170 (sort f170-f177) | point 2 |
| 3 | homme-polo-jean | f170 | f170-f210 (sort f210-f217) | point 3 |
| 4 | homme-ensemble-vert | f210 | f210-f250 (sort f250-f257) | point 4 |
| 5 | homme-capuche-short | f250 | f250-f290 (sort f290-f297) | point 5 |
| 6 | homme-veste-marron | f290 | f290-f318 (pas de sortie : bascule) | point 6 |
Les points de pagination changent à s, fondu 6 images ease-out.
- Rogner les coupes de la photo d'origine : homme-veste-marron, caler le bas du pantalon sous le bord bas du cadre. homme-ensemble-vert, faire sortir la manche à gauche par le bord gauche du cadre avec un fondu de 40 px.

### Mots de rayon (texte à l'écran)
| Mot | Entrée | Sortie | Durée visible |
|---|---|---|---|
| « FEMMES » | f96-f105 (ease-out, montée 30 px) | f163-f169 (ease-in) | 2,3 s |
| « HOMMES » | f172-f181 (ease-out) | f312-f318 (ease-in) | 4,5 s |

### Bascule vers la fiche (f318-f330)
| Images | Action |
|---|---|
| f318-f327 | Cadre, flèches et mot s'étirent et se courbent, les flèches sont éjectées sur les côtés (ease-in) |
| f327-f329 | 3 images de glitch : lignes de balayage horizontales or #F2B705 et blanc chaud #F5F1E6 sur noir (remplace le rouge/cyan) |
| f330 | Coupe brutale sur la fiche |
Émotion : l'envie de choisir, un rythme qui s'accélère (femmes, puis hommes).

## 6. Scène 3 : fiche (f330-f449, 11,0-15,0 s)
Fond #07080C. Liseré vert #1E8E4A (6 px) tout en bas. Cadre arrondi à contour or (x 60-1020, y 160-990) : il ondule et se stabilise en 15 images (f330-f345, ease-out). Zone photo dans le cadre (y 190-900). Un reflet lumineux blanc chaud court en continu sur le contour : un tour toutes les 60 images, vitesse ease-in-out à chaque tour (f330-f449). « Christ Boutique » (Lobster or, 110 px) est posé sur la ligne du bas du cadre.

Photos dans la zone : femme-robe-bordeaux de f330 à f392 (zoom lent 100 à 106 %, ease-in-out), puis glissement flou : elle sort à gauche (f392-f399, ease-in, flou 90 px) pendant que homme-polo-jean entre par la droite (f392-f401, ease-out, flou 70 px), tenue jusqu'à f449. Rogné par la zone photo.

Texte, un élément à la fois, chacun en montée de 40 px avec fondu, ease-out 12 images. TOUT est posé à f390 (13,0 s) au plus tard.
| Ordre | Texte exact | Début | Posé | Taille |
|---|---|---|---|---|
| 1 | Monogramme « cb » (coin haut gauche de la zone photo) | f336 | f348 | 140 px |
| 2 | « Christ Boutique » | f340 | f352 | 110 px |
| 3 | « Mode & Coiffure » (entre deux filets, y 1060) | f348 | f360 | 64 px |
| 4 | « Enfants · Femmes · Hommes · Coiffure » (2 lignes : « Enfants · Femmes » / « Hommes · Coiffure », y 1150-1290) | f356 | f368 | 56 px |
| 5 | « San Pedro » (y 1310) | f362 | f374 | 56 px |
| 6 | « Prix sur WhatsApp » (y 1400) | f368 | f380 | 64 px |
| 7 | « +225 07 69 34 67 41 » avec icône WhatsApp verte, sur toute la largeur utile (960 px, environ 94 px), y 1490-1590 | f374 | f386 | 94 px |
| 8 | Boutons « COMMANDER » (or, texte #0B0B0B) et « WHATSAPP » (vert, texte blanc chaud), 460 x 120 px côte à côte, y 1630-1750. Ils arrivent inclinés (skewX 12 degrés qui se redresse, f376-f386, ease-out) | f376 | f390 | 56 px |
Le texte des boutons se tape lettre par lettre, une lettre par image : « COMMANDER » f380-f389, « WHATSAPP » f381-f389 (rythme de frappe, seule animation non courbée).

Fin : à f410, le bouton WHATSAPP s'enfonce à 95 % pendant 6 images (ease-in-out) et revient ; lueur or douce sur le numéro f410-f425. Image tenue sans sortie jusqu'à f449.
Son : impact net unique à f330. Émotion : la confiance d'une vraie boutique, avec l'envie d'écrire tout de suite sur WhatsApp.

## 7. Vérifications
- Dès f27 (0,9 s) on lit « Christ Boutique » et « Mode & Coiffure ». Sans le son, le message passe.
- 6 articles x 40 images = 240 images = 8,0 s (f90-f329). Aucune rotation.
- Chaque mot de rayon reste plus de 1,2 s. Fiche : texte posé à f390 au plus tard, numéro visible de f386 à f449 (2,1 s).
- Sorties environ 70 % des entrées. Aucune courbe linéaire hors rythme de frappe et défilement du reflet (modulé en ease-in-out).

Storyboard prêt à valider.

## Avenant 1 (chef de projet, après critique Tour 1 - Scène 1) : prime sur le tableau
- Les 7 corrections du Tour 1 de critique.md sont acceptées avec leurs valeurs, y compris celles qui modifient le storyboard (timings de sortie du nom et du cadre, arcs, dépassement 104 %, dégradé du négatif, halo #2B2305).
- La robe rose entre dans le cadre par le bas dès f84 (flou vertical), comme le premier article de la référence ; elle est donc en place au début de la scène 2, puis grandit et revient à sa taille.
- « Mode & Coiffure » est lisible à partir de f39.

## Avenant 2 (chef de projet, après critique Tour 1 - Scène 3) : prime sur le tableau
- Disposition et timings de la fiche : tableau du « Tour 1 - Scène 3 » de critique.md, textes et boutons avancés de 6 images. Rayons sur une ligne : « Enfants · Femmes · Hommes » (« Coiffure » reste dans « Mode & Coiffure »).
- Reflet du cadre : épaisseur constante, dégradé d'opacité lisse.
- Le téléphone fixe n'est pas affiché ; il ira dans la légende de la publication.
