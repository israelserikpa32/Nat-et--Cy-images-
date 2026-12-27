# Storyboard : Esther Shop, « Le caisson s'allume » (version 1)

## Questions au client (à régler avant publication)
1. Quels vêtements vendez-vous vraiment : homme, femme, enfants ? Des costumes, des grands boubous, des robes, des tenues en pagne ?
2. Pouvez-vous envoyer des photos de vos vrais articles (3 pour homme, 3 pour femme, portés si possible, en entier) ?
3. Un prix ou une offre en FCFA à afficher ? (aucun fourni, aucun inventé)
4. Le 07 48 71 34 11 est-il sur WhatsApp ? (sans confirmation, la vidéo dit « Appelez », sans logo WhatsApp)
5. Faut-il aussi afficher le fixe 27 35 97 77 62 ? (non affiché dans cette version)
6. Ville et quartier de la boutique ?
7. Avez-vous le fichier d'un logo ? (seule l'enseigne filmée existe)
8. Qui enregistre la voix ? Y a-t-il quelque chose que vous ne voulez surtout pas voir ?

## Images
- Disponibles : `enseigne.jpg` (utilisée en scène 2) et 6 détourages dans `motion/public/esther/`. Autres images de la vidéo écartées (floues, personnes en bas, hors sujet).
- **Les 6 personnes sont des photos d'illustration (Pexels), à remplacer par les vrais articles avant publication.**
- Manquent : photos des vrais vêtements, logo, une façade nette et de face.
- `34974189` (boubou rose) est coupé aux genoux et `15957898` (robe bleue) aux cuisses : leur bas reste toujours collé au bas du caisson.

## 1. Message et action
- Message : Esther Shop habille les hommes et les femmes, avec style.
- Action : appeler le 07 48 71 34 11 ou passer à la boutique.

## 2. Format et musique
- Vertical 1080×1920, 30 images/s, 23,4 s (48 temps).
- Musique libre de droits à 123 BPM (1 temps = 0,488 s), basse marquée, départ sans introduction, morceau différent de Coquette Boutique et de Bamy Shop. Usage commercial à vérifier.
- Voix : une vraie voix, chaude et posée, musique baissée dessous.

## 3. Charte
- Couleurs : bleu pétrole `#1B5A6B`, pétrole nuit `#0D3944`, bleu d'eau (fond des caissons) `#BFE0E4` vers `#8CC3CC`, blanc cassé `#F6F4EF`. La couleur vive vient uniquement des tenues.
- Polices : Montserrat très grasse (`bamy-shop/source/fonts/mont.woff2`) pour les lettres en relief et le numéro ; écriture manuscrite (`bamy-shop/source/fonts/script.woff2`) pour « Un style de vie » seulement. À copier dans `motion/public/esther/` ; vérifier les accents et l'aspect des deux polices au premier rendu.
- Logo : « ESTHER SHOP » recomposé en lettres blanches en relief (tranche grise, ombre portée), comme sur l'enseigne.
- Élément signature : le **caisson lumineux**, cadre blanc repris du panneau de l'enseigne. Il s'allume, et ses lamelles pivotent pour changer de tenue.
- Interdits : enfants filmés, enseigne « Yeli Fashion », vélos, motos, parapluies, accessoires de téléphone, mot géant derrière les personnes, pinceau, façade filmée en accroche (identité distincte de Coquette Boutique), prix inventé, logo WhatsApp.

## 4. Scènes
Courbes communes : entrées ease-out (0,3 s), sorties ease-in (0,2 s), déplacements ease-in-out, rien de linéaire. Aucun écran vide.

| Adresse | Temps (s) | Ce qu'on voit | Texte à l'écran | Voix (mot pour mot) | Mouvement | Son et temps | Raccord |
|---|---|---|---|---|---|---|---|
| scene-01 | 0,00 à 2,93 | Deux caissons côte à côte sur fond pétrole nuit : un homme en costume bleu, une femme en robe longue en pagne. Éteints (à 55 % de lumière) à 0,00, puis allumés. | « VÊTEMENTS » / « homme et femme » (présents dès 0,00) | « Vêtements homme et femme ! » | 0,49 : les caissons s'allument (deux clignotements en 0,2 s, puis pleine lumière) et les personnes avancent de 100 à 104 % (0,4 s, ease-out). Pose. Vers 2,70 : les personnes sortent vers les côtés (0,2 s, ease-in). | Interrupteur et grésillement de néon sur le temps 1 (0,49) ; whoosh court sur le temps 6 (2,93) | Les deux cadres blancs se rejoignent en un seul grand caisson |
| scene-02 | 2,93 à 5,85 | Le nom en lettres en relief, le slogan manuscrit, et dans le caisson la vraie enseigne. | « ESTHER SHOP » puis « Un style de vie » | « Esther Shop, un style de vie. » | Lettres posées une à une de 2,93 à 3,65 (chacune 0,15 s, ease-out, petit enfoncement). Le slogan s'écrit de gauche à droite de 3,90 à 4,60 (ease-in-out). L'enseigne avance très lentement (100 à 105 %). Sortie du nom vers le haut 5,65 à 5,85 (ease-in). | Petits « clacs » de lettres (3 ou 4, pas un par lettre) dès le temps 6 ; crayon sur papier au temps 8 (3,90) | Le caisson reste et s'agrandit : il devient la vitrine des tenues |
| scene-03 | 5,85 à 10,24 | Un grand caisson bleu d'eau, un homme entier dedans. Trois tenues : costume, grand boubou rayé, boubou rose et or. | « Pour lui » | « Pour lui : costume ou grand boubou. » | « Pour lui » descend et se pose (0,3 s, ease-out). Le caisson ne bouge pas ; ses lamelles verticales pivotent pour changer de tenue (0,35 s, ease-in-out) à 7,32 et 8,78. Entre deux, arrêt net, zoom très doux de 100 à 103 %. | Claquement de lamelles aux temps 15 (7,32) et 18 (8,78) ; froissement de tissu au temps 12 (5,85) | Les lamelles pivotent de l'homme à la femme |
| scene-04 | 10,24 à 14,63 | Même caisson, même place, même taille. Trois tenues femme : robe longue en pagne, robe blanche imprimée, robe en pagne bleu. | « Pour elle » | « Pour elle : de belles robes, en pagne aussi. » | Pivot à 10,24, « Pour lui » devient « Pour elle » dans le même mouvement. Nouveaux pivots à 11,71 et 13,17. Entre deux, arrêt net et zoom doux. | Claquement de lamelles aux temps 21, 24 et 27 ; talon au temps 22 (10,73) | Le cadre du caisson s'ouvre et libère les personnes |
| scene-05 | 14,63 à 17,56 | Trois grandes personnes côte à côte : costume, robe blanche, grand boubou. | « Au travail comme à la fête » | « Au travail comme à la fête. » | Le cadre grandit jusqu'à sortir de l'écran (0,35 s, ease-in-out). La femme (centre) est déjà là ; les deux hommes entrent des côtés, à 0,12 s d'écart (0,3 s, ease-out). Texte 0,2 s après. Sorties 0,2 s (ease-in). | Whoosh au temps 30 (14,63) ; impact doux au temps 31 (15,12) quand le groupe est en place | Le cadre blanc revient se refermer sur l'homme et la femme |
| scene-06 | 17,56 à 23,41 | « ESTHER SHOP », slogan, petit caisson avec le couple, gros numéro dans un bouton blanc. | « ESTHER SHOP » / « Un style de vie » / « Appelez-nous » / « 07 48 71 34 11 » / « et passez à la boutique » | « Appelez-nous, et passez à la boutique ! » | Le cadre se referme (0,35 s). Nom et slogan arrivent (0,3 s, ease-out). Le numéro monte à 18,54 (0,35 s, ease-out). Le bouton s'enfonce une fois à 20,00 (ease-in-out). Tout est immobile et complet de 19,0 à 23,41 (4,4 s). La musique finit sur le temps 48. | Whoosh au temps 36 (17,56) ; impact au temps 38 (18,54) ; clic de bouton au temps 41 (20,00) | Fin |

Zone sûre : tout texte entre y 154 et 1766 ; le bouton du numéro finit à y 1450.

## 5. Émotion visée
- scene-01 : la surprise, « la boutique s'allume, il y a des habits pour nous deux ».
- scene-02 : la reconnaissance, « je connais cette enseigne ».
- scene-03 : l'envie d'avoir de l'allure.
- scene-04 : l'envie de se sentir belle.
- scene-05 : « il y a une tenue pour chacune de mes occasions ».
- scene-06 : la confiance, « je sais où aller et qui appeler ».

## Références reprises comme principes
Première image déjà pleine (R8), même cadre et même échelle pour les tenues (R2), arrêt net de 1 à 2 s entre les changements (R11), raccord par un objet (R1, R16), fin immobile et longue (R11).

Scénario illustré : `esther-shop/scenario/scenario.html`.

Storyboard prêt à valider.
