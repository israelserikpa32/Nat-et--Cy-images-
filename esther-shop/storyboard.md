# Storyboard : Esther Shop, « Le mètre ruban » (version 2)

## Questions au client (à régler avant publication)
1. Que vendez-vous vraiment : robes, tenues en pagne, costumes, boubous brodés, enfants ? Les mots affichés en dépendent.
2. Avez-vous un prix ou une offre en FCFA ? Sans réponse, aucun prix n'apparaît.
3. Pouvez-vous envoyer des photos de vos vrais articles (3 femme, 3 homme, en entier) et de clients avec vos sacs ?
4. Le 07 48 71 34 11 est-il sur WhatsApp ? Faut-il aussi le fixe 27 35 97 77 62 ?
5. Ville et quartier ?
6. Avez-vous un fichier de logo ?
7. Qui enregistre la voix ? Y a-t-il quelque chose que vous ne voulez pas voir ?

## Images
- **Toutes les personnes sont des photos d'illustration (Pexels), à remplacer avant publication.**
- `16385784` (femme, deux sacs) et `4173175` (homme au grand sac) : ouverture, nom, fin. `4173175` reste collé au bord droit et au bas de l'écran (bras coupé).
- Tenues : `20423009`, `28649427`, `15957898`, `9512950`, `37283126`, `34974189`. Les deux détourages coupés (`15957898`, `34974189`) restent collés au bas de l'écran.
- Manquent : vrais articles, logo, sacs au nom de la boutique.

## 1. Message et action
- Message : chez Esther Shop, des vêtements pour elle et pour lui.
- Action : appeler le 07 48 71 34 11 ou passer à la boutique.

## 2. Format et musique
- Vertical 1080×1920, 30 images/s, 24,4 s (50 temps).
- Musique libre de droits à 123 BPM (1 temps = 0,488 s), joyeuse, basse marquée, sans introduction, différente de Coquette Boutique et de Bamy Shop. Usage commercial à vérifier.
- Voix continue, vraie voix souriante, musique baissée dessous.

## 3. Charte
- Fond turquoise vif tiré de l'enseigne : `#2ED3C6`, halo plus clair `#7FEBE0`. Texte bleu pétrole très foncé `#06323D`. Blanc `#FFFFFF`. Accent chaud orange `#FF6B2C` (échos, ruban, pastilles).
- Polices : Montserrat très grasse (`bamy-shop/source/fonts/mont.woff2`) ; manuscrite (`script.woff2`, même dossier) pour « Un style de vie ». À copier dans `motion/public/esther/`, rendu et accents à vérifier.
- Signature : **le mètre ruban de couturière**. Trois rubans (orange gradué, blanc cousu, pétrole cousu) balaient en diagonale, du bas à gauche vers le haut à droite, à chaque changement d'idée.
- Typographie : mots lettre par lettre, écho orange décalé, traits dessinés à la main autour du mot clé, pastilles cintre, sac et étiquette.
- Interdits : fond sombre, ruban seul à l'écran, prix inventé, logo WhatsApp non confirmé, enfants, enseigne « Yeli Fashion ».

## 4. Règles de mouvement
- Entrées ease-out 0,3 s ; sorties ease-in 0,2 s ; déplacements ease-in-out ; rien de linéaire (sauf la graduation du ruban, qui suit le ruban).
- Passage de ruban : 0,6 s, à cheval sur le temps (0,3 avant, 0,3 après). La scène suivante se découvre derrière le bord du ruban, personne et titre déjà en place : jamais d'écran vide.
- Aucune partie immobile de plus de 1,5 s : les personnes respirent (100 à 103 %, balancement de 1 degré sur 4 temps), les pastilles se trémoussent tous les 2 temps, l'écho orange bat sur le temps fort. Un texte en cours de lecture reste net.

## 5. Scènes

| Adresse | Temps (s) | Ce qu'on voit | Texte à l'écran | Voix (mot pour mot) | Mouvement | Son et temps | Raccord |
|---|---|---|---|---|---|---|---|
| scene-01 | 0,00 à 2,93 | Femme ravie avec deux sacs, en très grand. | « VÊTEMENTS » puis « pour elle et lui » | « Des vêtements pour elle et pour lui ! » | « VÊTEMENTS » et la femme présents dès 0,00 ; les lettres font une vague (0 à 0,6). Pastille « pour elle et lui » éclot à 0,49. Trait à la main autour du titre à 0,98. Cintre, sac, étiquette éclosent à 1,46, 1,71, 1,95. | « Pop » aux temps 1, 3, 4 ; trait de feutre au temps 2 | Le ruban passe (2,63 à 3,23) |
| scene-02 | 2,93 à 6,34 | Homme ravi qui tend un grand sac, collé en bas à droite. Le nom au-dessus. | « ESTHER SHOP » / « Un style de vie » | « Bienvenue chez Esther Shop, un style de vie. » | Nom lettre par lettre (2,93 à 3,66), écho orange. L'homme pousse son sac vers la caméra à 3,90 (0,35 s). Slogan écrit de 4,39 à 5,10. Soulignement à 5,37. | Tissu qui file au temps 6 ; froissement de sac au temps 8 ; trait au temps 11 | Le ruban (6,04 à 6,64) |
| scene-03 | 6,34 à 11,22 | Trois tenues femme, une à la fois, même place, rond de couleur derrière (blanc, orange, pétrole). | « Pour elle » + « Robes longues », « Robes chic », « En pagne » | « Pour elle : des robes longues, des robes chic, et du beau pagne. » | Changements à 7,81 (temps 16) et 9,27 (temps 19) : la tenue sort par la gauche, la suivante arrive par la droite (0,3 s), le rond rebondit, la pastille bascule. | Ruban au temps 13 ; « swish » aux temps 16 et 19 ; talon au temps 20 | Le ruban (10,92 à 11,52) |
| scene-04 | 11,22 à 15,62 | Trois tenues homme, mêmes places : costume, grand boubou rayé, boubou rose brodé. | « Pour lui » + « Costumes », « Boubous », « Broderies » | « Pour lui : le costume, le boubou et la belle broderie. » | Changements à 12,68 (temps 26) et 14,15 (temps 29), même geste dans l'autre sens. Flèche dessinée à la main vers la broderie à 14,4. | Ruban au temps 23 ; « swish » aux temps 26 et 29 ; trait au temps 30 | Le ruban (15,32 à 15,92) |
| scene-05 | 15,62 à 18,06 | Trois silhouettes réunies. | « Au travail » / « comme à la fête » | « Au travail comme à la fête ! » | Les trois sautent en place l'un après l'autre (0,12 s d'écart). Mot « fête » entouré à la main à 16,59, confettis orange et blancs. | Ruban au temps 32 ; petit éclat au temps 34 | Le ruban (17,76 à 18,36) |
| scene-06 | 18,06 à 24,40 | Nom, numéro géant dans une pastille blanche, les deux personnes aux sacs en bas. | « ESTHER SHOP » / « Appelez-nous » / « 07 48 71 34 11 » / « et passez à la boutique » | « Appelez le zéro sept, quarante-huit, soixante et onze, trente-quatre, onze, et passez à la boutique ! » | Numéro posé par groupes de 2 chiffres (18,55 à 19,52). Ensuite immobile et lisible jusqu'à la fin ; autour : pastilles qui tournent, personnes qui respirent, contour dessiné tous les 4 temps, sacs qui se balancent. | Ruban au temps 37 ; 5 « tocs » doux pour les chiffres ; clic au temps 42 ; final sur le temps 50 | Fin |

### Variante prix ou offre (scene-05, seulement si le client en donne un)
Elle remplace « Au travail comme à la fête ». Texte : « [offre du client] » / « à partir de [prix] FCFA », étiquette géante qui se balance. Voix : « Et à partir de [prix] francs ! ». Aucun prix n'est inventé ; sans réponse, cet écran n'existe pas.

Zone sûre : tout texte entre y 154 et 1766 ; la pastille du numéro finit au-dessus de y 1450.

## 6. Émotion visée
- scene-01 : la joie d'un bon achat.
- scene-02 : « je retiens le nom ».
- scene-03 : « je me vois dedans ».
- scene-04 : la fierté, l'allure.
- scene-05 : « il y a une tenue pour mon occasion ».
- scene-06 : « je sais qui appeler ».

Scénario illustré : `esther-shop/scenario/scenario.html`.

Storyboard prêt à valider.
