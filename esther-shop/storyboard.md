# Storyboard : Esther Shop, « Le mètre ruban » (version 3, avec plans vidéo IA)

## À savoir avant de valider
- **Les vêtements des plans générés par IA sont indicatifs** : ce ne sont pas les articles de la boutique.
- **À la publication, marquer la vidéo « contenu IA » sur TikTok.**
- Les photos restantes sont des photos d'illustration (Pexels), à remplacer par les vrais articles.

## Questions au client (à régler avant publication)
1. Vendez-vous bien ces quatre tenues : robe en pagne, robe chic, costume, grand boubou brodé ?
2. Avez-vous un prix ou une offre en FCFA ? Sans réponse, aucun prix n'apparaît.
3. Pouvez-vous envoyer des photos de vos vrais articles (en entier) et de clients avec vos sacs ?
4. Le 07 48 71 34 11 est-il sur WhatsApp ? Faut-il aussi le fixe 27 35 97 77 62 ?
5. Ville et quartier ?
6. Avez-vous un fichier de logo ?
7. Qui enregistre la voix ? Y a-t-il quelque chose que vous ne voulez pas voir ?

## Plans IA (Google Flow, prompts dans `esther-shop/prompts-ia.md`)
| Plan | Temps (s) | Contenu | Repli si le plan est raté (photo, zoom lent 100 à 108 %) |
|---|---|---|---|
| IA 1 | 0,00 à 2,93 | Femme avec deux sacs, petit tour joyeux | `16385784` |
| IA 2 | 6,34 à 8,78 | Robe longue en pagne, demi-tour | `20423009` |
| IA 3 | 8,78 à 11,22 | Robe chic qui tourne | `28649427` |
| IA 4 | 11,22 à 13,42 | Costume bleu nuit, il boutonne sa veste | `9512950` |
| IA 5 | 13,42 à 15,62 | Grand boubou pêche brodé or, il ouvre les bras | `34974189` (coupé aux genoux, collé au bas du cadre) |

- Les plans sont **muets** (piste son de Flow supprimée) : voix, musique et effets sont les nôtres.
- De chaque clip, on garde le meilleur passage à la durée indiquée.
- À refuser (et passer au repli) : mains, visage ou tissu déformés, texte ou logo parasite, tête ou pieds coupés, personne qui change en cours de plan.

## Images
- Photos encore utilisées : `4173175` (nom, fin, collé à droite et en bas, bras coupé), `16385784` (fin), `9512950`, `28649427`, `34974189` (scène 5), et les replis ci-dessus.

## 1. Message et action
- Message : chez Esther Shop, des vêtements pour elle et pour lui.
- Action : appeler le 07 48 71 34 11 ou passer à la boutique.

## 2. Format et musique
- Vertical 1080×1920, 30 images/s, 24,4 s (50 temps).
- Musique libre de droits à 123 BPM (1 temps = 0,488 s), joyeuse, basse marquée, sans introduction, différente de Coquette Boutique et de Bamy Shop. Usage commercial à vérifier.
- Voix continue, vraie voix souriante, musique baissée dessous.

## 3. Charte
- Fond turquoise vif : `#2ED3C6`, halo `#7FEBE0`. Texte pétrole très foncé `#06323D`. Blanc `#FFFFFF`. Accent orange `#FF6B2C`.
- Polices : Montserrat très grasse (`bamy-shop/source/fonts/mont.woff2`) ; manuscrite (`script.woff2`) pour « Un style de vie ». À copier dans `motion/public/esther/`, rendu et accents à vérifier.
- Signature : **le mètre ruban** (orange gradué, blanc cousu, pétrole cousu), en diagonale du bas à gauche vers le haut à droite, à chaque changement d'idée.
- Objet de raccord : **le cadre arrondi bordé de blanc** (bord 18, coins 56). Il contient les plans IA : leur fond turquoise n'aura pas la teinte exacte, la bordure en fait une fenêtre voulue. Largeur 832 (77 %), format 9:16 entier, sans recadrage.
- Titres au-dessus du cadre ; pastilles à cheval sur son bord haut ; icônes sur les côtés. **Jamais rien sur un visage.** Si une tête monte sous la pastille, descendre légèrement le plan dans le cadre.
- Interdits : fond sombre, ruban seul à l'écran, prix inventé, logo WhatsApp non confirmé, enfants, enseigne « Yeli Fashion ».

## 4. Règles de mouvement
- Entrées ease-out 0,3 s ; sorties ease-in 0,2 s ; déplacements ease-in-out ; rien de linéaire (sauf la graduation du ruban).
- Passage de ruban : 0,6 s, à cheval sur le temps. La scène suivante est déjà en place derrière : jamais d'écran vide.
- Aucune partie immobile de plus de 1,5 s : plan IA en mouvement, pastilles qui se trémoussent tous les 2 temps, écho orange qui bat. Un texte en cours de lecture reste net.

## 5. Scènes

| Adresse | Temps (s) | Ce qu'on voit | Texte à l'écran | Voix (mot pour mot) | Mouvement | Son et temps | Raccord |
|---|---|---|---|---|---|---|---|
| scene-01 | 0,00 à 2,93 | **IA 1** dans le cadre : femme ravie avec deux sacs. | « VÊTEMENTS » puis « pour elle et lui » | « Des vêtements pour elle et pour lui ! » | Titre et cadre présents dès 0,00 ; vague des lettres (0 à 0,6). Pastille à 0,49. Trait à la main autour du titre à 0,98. Cintre, sac, étiquette à 1,46, 1,71, 1,95. | « Pop » aux temps 1, 3, 4 ; feutre au temps 2 | Le cadre glisse vers le bas à droite sous le ruban (2,63 à 3,23) |
| scene-02 | 2,93 à 6,34 | Le cadre, collé en bas à droite, avec l'homme au grand sac. Le nom au-dessus. | « ESTHER SHOP » / « Un style de vie » | « Bienvenue chez Esther Shop, un style de vie. » | Nom lettre par lettre (2,93 à 3,66). L'homme pousse son sac vers la caméra à 3,90 (0,35 s). Slogan écrit de 4,39 à 5,10, souligné à 5,37. | Tissu au temps 6 ; froissement de sac au temps 8 ; trait au temps 11 | Le cadre se redresse au centre sous le ruban (6,04 à 6,64) |
| scene-03 | 6,34 à 11,22 | **IA 2** (robe en pagne) puis **IA 3** (robe chic) dans le cadre. | « Pour elle » + « Robe en pagne », puis « Robe chic » | « Pour elle : la robe en pagne et la robe chic. » | À 8,78 (temps 18), dans le cadre fixe, IA 3 pousse IA 2 vers la gauche (0,3 s) ; la pastille bascule ; le cadre rebondit de 100 à 103 %. | Ruban au temps 13 ; « swish » au temps 18 ; talon au temps 20 | Le cadre reste ; le ruban passe (10,92 à 11,52) |
| scene-04 | 11,22 à 15,62 | **IA 4** (costume) puis **IA 5** (grand boubou) dans le cadre. | « Pour lui » + « Costume », puis « Grand boubou » | « Pour lui : le costume et le grand boubou brodé. » | À 13,42 (demi-temps 27,5, coup de caisse claire), IA 5 pousse IA 4 vers la droite (0,3 s). Flèche dessinée vers la broderie à 14,15 (temps 29), sur le côté, loin du visage. | Ruban au temps 23 ; « swish » à 13,42 ; feutre au temps 29 | Le cadre s'élargit (15,32 à 15,92) |
| scene-05 | 15,62 à 18,06 | Le cadre élargi (1020) réunit costume, robe chic et boubou brodé (photos). | « Au travail » / « comme à la fête » | « Au travail comme à la fête ! » | Les trois sautent en place l'un après l'autre (0,12 s d'écart). « fête » entouré à la main à 16,59, confettis. | Ruban au temps 32 ; éclat au temps 34 | Le cadre se resserre et devient la pastille blanche du numéro (17,76 à 18,36) |
| scene-06 | 18,06 à 24,40 | Nom, numéro géant dans la pastille, les deux personnes aux sacs en bas. | « ESTHER SHOP » / « Appelez-nous » / « 07 48 71 34 11 » / « et passez à la boutique » | « Appelez le zéro sept, quarante-huit, soixante et onze, trente-quatre, onze, et passez à la boutique ! » | Numéro posé par groupes de 2 chiffres (18,55 à 19,52), puis immobile et lisible ; autour : pastilles qui tournent, personnes qui respirent, contour redessiné tous les 4 temps. | Ruban au temps 37 ; 5 « tocs » ; clic au temps 42 ; final au temps 50 | Fin |

### Variante prix ou offre (scene-05, seulement si le client en donne un)
Texte : « [offre du client] » / « à partir de [prix] FCFA », étiquette géante qui se balance. Voix : « Et à partir de [prix] francs ! ». Sans réponse, cet écran n'existe pas.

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
