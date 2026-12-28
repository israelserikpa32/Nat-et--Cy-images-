# Critique : Esther Shop

# Son — Tour 1
**Verdict : À corriger.** Jugé sur `captures/son.md`, `captures/son-planche.png` et les réglages de `motion/esther-audio/effets.json`. Rien n'a été écouté.

Conforme : 123 BPM ; volume global -14,4 LUFS ; crête -1,9 dBFS ; aucun trou de 1,5 s ; aucun effet au-dessus de la musique ; effets tous nommés chez Mixkit.
**Aucun nouveau téléchargement n'est nécessaire** : tout est dans `esther-audio/sfx/` ou `coquette-audio/sfx/`.

Les dB d'effet ci-dessous sont des valeurs mesurées « effet − musique », comme dans `son.md`.

## Corrections obligatoires (de la plus grave à la moins grave)
1. **Fin, 23,90 s, n° 1143 et musique.** La musique baisse dès 23,41 s, avant l'impact, et l'impact est à -7 dB, étouffé au-dessus de 3 000 Hz. La pub s'éteint au lieu de conclure.
   - Musique pleine jusqu'à 23,90 s (temps 49), puis baisse jusqu'à 24,38 s.
   - Impact 1143 à -2 dB, filtre passe-bas à 6 000 Hz au lieu de 3 000.
   - Le temps 50 du storyboard tombe à 24,39 s, sur la dernière image : garder le temps 49.
2. **Début, 0,00 à 0,45 s, musique 745.** Le spectre est presque noir en haut : on y voit surtout des graves. Les aigus sont bien plus présents dans la seconde moitié (vers 15 à 16 s). L'accroche tombe sur le passage le moins rempli.
   - Prendre l'extrait 24 temps plus loin dans le morceau (+11,71 s, donc toujours sur un début de mesure).
   - Contrôle : aigus visibles dès 0,00 s sur la planche, et pas de creux avant 23,9 s. Si le morceau se vide plus loin, essayer +16 temps (+7,80 s).
3. **Rubans, 2,93 / 6,34 / 11,22 / 15,62 / 18,06 s.** Le geste signature change de matière à chaque passage : tissu, puis transitions génériques.
   - Rubans 1 et 3, n° 1898 : le bruit commence à 2,26 s et 10,55 s, soit 0,37 s avant le ruban (2,63 et 10,92 s), avec une attaque coupée net. Commencer le fichier à 1,12 s au lieu de 0,75, fondu d'entrée 0,10 s, durée après le pic 0,30 s au lieu de 0,15. Niveau -2 dB.
   - Ruban 4, n° 3115 : 0,08 s d'élan pour un ruban de 0,6 s. Le retirer et mettre le n° 175 (début 0,10, pic 0,44), à -2 dB.
   - Ruban 5 : remplacer le 175 par le tissu 1898, autre extrait (début 0,50, pic 0,80, durée après 0,30, passe-haut 500 Hz), à -2 dB.
   - Ruban 2 : garder le 166. Résultat : 1898 trois fois, jamais sur deux rubans de suite.
4. **Voix, numéro de téléphone et « le boubou ».**
   - 18,42 à 23,5 s : le numéro est l'information clé, mais la voix n'est qu'à +8 dB, contre +12 pour la phrase d'avant. Monter L6 de 2 dB et baisser la musique de 1 dB de plus dessous. Cible : +11 dB.
   - 12,80 s, « le boubou » : +5 dB, sous le repère de +6. Monter ce morceau de voix de 2 dB et descendre l'effet 1474 (12,68 s) de -3 à -7 dB : son souffle dure de 12,3 à 13,1 s sous la voix.
   - 9,30 s, « beau pagne » : +13 dB, baisser la voix de 1 dB.
5. **Scène 1, 0,52 à 1,97 s : cinq effets en 1,5 s, tous collés à la voix.**
   - Retirer le 1124 de 1,73 s (icône sac) : 221 ms hors du temps, et même fichier qu'à 0,52 s.
   - Cintre, 1,48 s : le 2582 est un interrupteur. Mettre le métal 1534 (`coquette-audio/sfx/`, début 0,03, pic 0,12, durée après 0,20, passe-haut 450 Hz), à -6 dB.
   - Étiquette, 1,97 s : le 2585 est un interrupteur de lampe. Mettre le papier 1104 (début 0,05, pic 0,14, durée après 0,12), à -6 dB.
   - Garder 1124 à 0,49 s et 2384 à 1,12 s.
6. **Talon, 9,76 s, n° 542.** La troisième tenue (`15957898`, « En pagne ») est coupée aux cuisses : aucune chaussure à l'image. Déplacer le talon à 8,29 s (temps 17), sur « Robes chic », dont les sandales sont visibles. Niveau -4 dB. Le storyboard dit temps 20 : accord du chef de projet requis.
7. **Soulignement, 5,45 s, n° 2384.** Mesuré à -9 dB, presque masqué. Le remonter à -6 dB.

## Conseils
- Numéro, 18,62 s : le storyboard demande 5 « tocs », le mix n'en a qu'un (1830). Je conseille d'en garder un seul : cinq chocs sous la dictée gêneraient le numéro. Décision du chef de projet.
- Scènes 2 à 6 : recaler chaque pic sur l'arrivée réelle de l'objet quand elles seront animées.

## Points à décider ou à vérifier
- Voix : c'est une **voix de synthèse ElevenLabs**, donc générée. Le fondateur ne veut rien de généré : enregistrer une vraie voix, ou accepter celle-ci clairement.
- Licence de la musique Mixkit : à lire avant diffusion. Vérifier en particulier si la télévision et la radio sont permises.
- Une diffusion télé demande un mixage à part (-23 LUFS).

À écouter par l'utilisateur : le style et l'énergie de « House Vibez » ; le naturel de la voix et la prononciation de « Esther Shop » et du numéro ; le réalisme du tissu 1898 et du métal 1534 ; la force de l'impact final sur un téléphone.

# scene-01 — Tour 1
**Verdict : À corriger.** Textes, orthographe, couleurs et contraste sont conformes. Le message « Vêtements, pour elle et lui » est lisible à 0,9 s et reste environ 2 s.

**Référence la plus proche :** ref-demark, `ref7-1.jpg` (0,00 à 2,75 s et 8,75 à 9,25 s) ; `ref7-2` et `ref7-3` vues aussi. Ces planches n'ont pas de version `-detail` : elles sont à 0,25 s d'écart.
- **Ce que la référence fait mieux :** ses rubans prennent plus de la moitié de l'écran, et la personne entre avec un vrai déplacement en 0,5 s environ. Ici le ruban est plus mince et la femme, le plus grand élément, bouge à peine.
- **Réglages qui comblent l'écart :** rubans à 45 % de la hauteur, poussée de la femme de 6 % en 0,35 s, icônes pleines sur le temps.
- **Ce que nous faisons mieux :** titre et personne présents dès 0,00 s, et scène suivante visible derrière le ruban.

## Corrections obligatoires (de la plus grave à la moins grave)
1. **Ruban trop mince** (`scene-01-fin.png`, 2,90 s ; planche 2,80 à 3,00 s). Au plus fort, les trois bandes couvrent environ 30 % de la hauteur à gauche, contre environ 42 % sur la maquette. Titre, visage et pied restent découverts : cela ressemble à un décor qui passe. Élargir chaque bande de 45 % pour couvrir au moins 45 % de la hauteur à 2,93 s. Garder 0,6 s.
2. **La femme est presque figée** (planche 0,00 à 1,40 s). Elle grandit d'environ 4 % en 1,4 s, ce qui ne se voit pas ; le scénario validé dit « la femme avance vers toi ». La faire passer de 94 % à 100 % de sa taille finale entre 0,00 et 0,35 s, ease-out. Ensuite, balancement de 1 degré avec un appui sur chaque temps. Ne pas dépasser la taille de 1,43 s : les cheveux sont déjà à 13 px de la pastille.
3. **Les éclosions arrivent après le temps** (planche). La pastille est vide à 0,60 s et lisible vers 0,85 s, pour un temps à 0,49. Le cintre n'est qu'un anneau à 1,50 s et n'est complet qu'à 1,70 s, pour un temps à 1,46. Les effets sonores partent donc avant l'image. Démarrer chaque éclosion 0,10 s plus tôt et la terminer en 0,20 s : forme pleine sur 0,49, 1,46, 1,71 et 1,95 s. Le texte de la pastille doit être lisible à 0,65 s.
4. **Flou du ruban en peigne** (planche 3,00 et 3,10 s ; graduations de `scene-01-fin.png`). Des hachures séparées apparaissent sur les bandes blanche et pétrole au lieu d'un flou continu. Doubler le nombre d'échantillons du flou, ou réduire sa durée de moitié.

## Conseils
- Titre et trait (`scene-01-texte.png`) : l'ovale passe sur le V et le S, et son bas est à 7 px de la pastille. La maquette validée a le même défaut. Titre à 95 % et bas de l'ovale remonté de 10 px.
- Étiquette (planche 2,30 à 2,60 s) : elle touche le sac orange. La décaler de 25 px vers la gauche.
- Pour la scène 02 : les lettres « ESTHER » arrivent encore à 3,40 s. Le storyboard demande à la fois un titre « déjà en place » derrière le ruban et un nom lettre par lettre de 2,93 à 3,66 s. Le chef de projet doit trancher avant de l'animer.

Rappel : la femme est une photo d'illustration, à remplacer avant publication.

# Son — Tour 2
**Verdict : OK sur les mesures**, sous réserve de l'écoute de l'utilisateur. Jugé sur les nouveaux `son.md` et `son-planche.png`. Aucune correction obligatoire.

Vérifié :
- Fin : la musique tient jusqu'à 23,90 s ; impact 1143 à -2 dB (au lieu de -7).
- Début : aigus présents dès 0,00 s, aucun creux avant la fin.
- Rubans 1 et 3 : le tissu commence avec le ruban (2,63 et 10,92 s), pic sur le temps.
- Voix : toutes les phrases entre +7 et +11 dB ; « le boubou » passe de +5 à +7, le numéro de +8 à +10.
- Scène 1 : quatre effets au lieu de cinq, sans interrupteur ; pics à 0,49, 1,46 et 1,95 s, avec l'image.
- Soulignement à -4 dB, plus fort que les -6 demandés : accepté, il n'est pas sous la voix.
- Volume global -14,3 LUFS, crête -1,9 dBFS. Aucun fichier utilisé plus de 3 fois.

## Conseils
- Rubans 4 (15,62 s, n° 175) et 5 (18,06 s, n° 1898) : mesurés à -4 dB, contre -2 pour les trois premiers. Les monter de 2 dB pour une signature régulière.
- Scènes 2 à 6 : recaler les pics quand elles seront animées.

Décisions notées : talon à 8,29 s ; un seul « toc » ; voix off en l'état, demandée par le fondateur. Elle reste une voix de synthèse ElevenLabs.
Reste à vérifier : la licence de la musique Mixkit, surtout pour la télévision.

À écouter par l'utilisateur : l'énergie du nouvel extrait de musique ; la voix, « Esther Shop » et le numéro ; le tissu des rubans ; le métal du cintre ; l'impact final sur un téléphone.

# scene-01 — Tour 2
**Verdict : OK.** Aucune correction obligatoire.

Vérifié :
- Ruban (`scene-01-fin.png`) : environ 46 % de la hauteur à gauche, contre 30 % au tour 1.
- Femme : environ 94 % de sa taille finale à 0,00 s (`scene-01-debut.png`), taille finale atteinte dans les premières images de la planche.
- Éclosions (planche) : pastille lisible à 0,60 s, cintre plein à 1,47 s, sac à 1,70 s, étiquette pleine à 2,00 s.
- Flou (planche 3,00 et 3,10 s) : continu, sans hachures sur les bandes blanche et pétrole.
- Titre : le S est dégagé, l'ovale est à environ 17 px de la pastille. L'étiquette ne touche plus le sac.

**Référence la plus proche :** ref-demark, `ref7-1.jpg`.
- **Ce que la référence fait encore mieux :** la personne entre par un grand déplacement latéral. Le storyboard veut la femme présente dès 0,00 s : cet écart est voulu.
- **Réglage pour s'en approcher :** aucun à faire ici ; garder cette énergie pour l'arrivée des tenues, scènes 03 et 04 (0,3 s).

## Conseils
- `scene-01-texte.png` : le début du trait touche encore le coin haut gauche du V. Le remonter de 12 px.
- Planche 3,10 s : un petit reste gris de l'ancien titre dépasse sous la bande blanche, à gauche. Couper l'ancienne scène 1 image plus tôt à cet endroit.
- Scène 02 : le nom doit être complet à 3,55 s, comme décidé. Non jugé ici, cette scène est provisoire.

Rappel : la femme est une photo d'illustration, à remplacer avant publication.

# scene-02 — Tour 1
**Verdict : À corriger**, pour deux défauts de finition. Le rythme et le message sont bons à garder.

Vérifié :
- Textes « ESTHER SHOP » et « Un style de vie » identiques au brief et au storyboard, bon contraste.
- Nom complet à 3,50 s (planche), dans la limite décidée de 3,55 s.
- Poussée du sac nette, pic vers 4,03 s, sans couvrir le nom ni le visage.
- Slogan complet vers 4,90 s, lisible plus de 1,2 s avant le ruban. Trait terminé vers 5,60 s.
- Ruban 2 large, flou continu, aucun écran vide.

**Référence la plus proche :** ref-demark, `ref7-3.jpg` (21,00 à 23,00 s, homme aux sacs) ; `ref7-1.jpg` pour les lettres.
- **Ce que la référence fait mieux :** le détourage est propre et les sacs sortent du cadre, sans membre coupé visible.
- **Réglages qui comblent l'écart :** homme décalé de 25 px à droite, anses du sac nettoyées.
- **Ce que nous faisons mieux :** le sac avance vers la caméra ; dans la référence, l'homme ne bouge presque plus une fois posé.

## Corrections obligatoires (de la plus grave à la moins grave)
1. **Bras coupé visible** (`scene-02-debut.png`, 3,27 s ; `scene-02-texte.png`, 5,63 s). La manche s'arrête à environ 10 px du bord droit : on voit du turquoise derrière un bras tranché. Le storyboard demande qu'il reste collé au bord. Décaler l'homme de 25 px vers la droite, sans bouger le sac, et vérifier aux deux extrêmes du balancement.
2. **Restes de détourage entre les anses du sac** (`scene-02-sac.png`, 4,03 s, vers x 350, y 1150 ; aussi à 4,63 et 5,63 s). Des taches sombres flottent sous l'anse arrière, agrandies au moment où le sac est le plus regardé. Les effacer dans l'image du sac et refermer proprement l'anse arrière.

## Conseils
- Trait du slogan (`scene-02-texte.png`) : il touche presque la boucle du « y ». Le descendre de 12 px.
- Sac (`scene-02-milieu.png`, 4,63 s) : son coin bas gauche sort du cadre après la poussée, puis revient. Le poser 15 px plus à droite.

Rappel : l'homme est une photo d'illustration, à remplacer avant publication. La scène 03 derrière le ruban est provisoire et n'est pas jugée. Le son n'est pas jugé ici.

# scene-02 — Tour 2
**Verdict : OK.** Aucune correction obligatoire.

Vérifié :
- Bras : la manche sort du cadre à 3,27, 4,03, 4,63 et 5,63 s, plus de turquoise derrière.
- Sac : anses propres, taches effacées à 4,03, 4,63 et 5,63 s.
- Trait du slogan détaché du « y » ; sac entier dans le cadre à 5,63 s, au ras du bord à 4,63 s.

**Référence la plus proche :** ref-demark, `ref7-3.jpg`.
- **Ce que la référence fait encore mieux :** l'homme et ses sacs forment toujours un seul bloc.
- **Réglage qui comble l'écart :** le conseil ci-dessous.

## Conseil
- Planche 3,90 s : pendant le recul du sac, une fine bande turquoise s'ouvre entre le sac et le manteau, et la main paraît détachée du corps. C'est un effet du décalage de l'homme. Réduire le recul du sac de 15 px vers la gauche. Très bref, non bloquant.

# scene-03 — Tour 1
**Verdict : À corriger**, pour un seul point : « En pagne » est trop calme.

Vérifié :
- « Pour elle », « Robes longues », « Robes chic », « En pagne » : textes et orthographe conformes, bon contraste, chaque pastille lisible plus de 1 s.
- Changements centrés sur 7,80 et 9,27 s, nets environ 0,2 s plus tard. Sortie à gauche, arrivée à droite, rond blanc puis orange puis pétrole, pastille qui bascule : conforme au storyboard.
- Appui du talon visible à 8,30 s, avec la chaussure à l'image.
- Rubans 2 et 3 larges, aucun écran vide.

**Références les plus proches :** `mode-4_choisis_ton_sac-detail` (changement en 0,3 s, puis accessoires), `mode-2_defile_horizontal-detail` (titre fixe), `mode-3_decoupe_texte_promo-detail`.
- **Ce que la référence fait mieux :** dans mode-4, après chaque changement, un nouvel élément sort toutes les 0,15 s environ, pendant plus d'une seconde. Ici, la troisième tenue n'a plus que deux traits fins et une vague du titre.
- **Réglage précis qui comble l'écart :** l'avancée de la femme décrite ci-dessous, sur les temps 21 et 22.

## Correction obligatoire
1. **« En pagne » s'endort de 9,90 à 10,90 s** (planche ; `scene-03-fin.png`, 10,83 s). L'avis du chef de projet est confirmé : la femme, plus grand élément de l'écran, a la même place et la même taille pendant 1 s. Les traits sont finis vers 10,20 s et seul le titre bouge ensuite. Geste à ajouter, « le tissu s'approche » :
   - De 10,10 à 10,40 s : la femme passe de 100 à 110 %, ease-out, avec l'essentiel du mouvement fait à 10,24 s (temps 21). Point d'ancrage en haut des cheveux (y 555) : elle grandit vers le bas, sans toucher la pastille, et le motif du pagne remplit l'image.
   - En même temps, le rond pétrole rebondit de 100 à 106 % puis revient, en 0,30 s.
   - À 10,73 s (temps 22) : balancement de 2 degrés aller-retour, en 0,30 s, jusqu'au ruban. Pas de retour à 100 %.
   - Les traits des manches suivent la femme (même agrandissement). Aucun son ajouté.
   - Le storyboard limite la respiration à 103 % : cet écart demande l'accord du chef de projet.

## Conseils
- Traits de la robe longue (`scene-03-texte.png`, 7,40 s) : le trait droit flotte à 50 px ou plus de la robe et finit par une boucle sans rôle. Le rapprocher à 25 px et retirer la boucle.
- Éclats de la pastille (`scene-03-debut.png`, 6,67 s) : deux tirets orange tombent sur la pastille et se lisent « - Robes longues - ». Les faire partir 60 px plus à l'extérieur.
- Robe longue (`scene-03-debut.png`) : le turban est presque collé à la pastille. Descendre la femme de 10 px.

Rappel : les trois femmes sont des photos d'illustration, à remplacer avant publication. La scène 04 derrière le ruban est provisoire et n'est pas jugée. Le son n'est pas jugé ici.

# scene-03 — Tour 2
**Verdict : OK.** Aucune correction obligatoire, aucun nouveau conseil.

Vérifié :
- « En pagne » : la femme avance entre 10,10 et 10,40 s (planche), puis penche vers la droite à 10,83 s (`scene-03-fin.png`). Elle est nettement plus grande, le motif remplit mieux l'image, les cheveux ne touchent pas la pastille et les traits des manches suivent.
- Robe longue (`scene-03-texte.png`) : le trait droit suit la silhouette, sans boucle.
- Pastille (`scene-03-debut.png`) : les éclats sont dehors, le texte est net. Le turban est dégagé.

**Référence la plus proche :** `mode-4_choisis_ton_sac-detail`.
- **Ce que la référence fait encore mieux :** plus d'éléments nouveaux après chaque changement.
- **Réglage :** aucun ; en ajouter gênerait la lecture de la pastille.

Décision notée : agrandissement à 110 % accepté par le chef de projet.

# scene-01 — Contrôle après le changement des éclats
**Verdict : reste OK.** Sur la planche, à 0,50 et 0,60 s, les éclats sont hors de la pastille et ne touchent ni le titre ni la femme. « pour elle et lui » est toujours lisible à 0,60 s. Le reste de la scène est inchangé à l'œil.

# scene-04 — Tour 1
**Verdict : À corriger**, pour un seul défaut : les zooms du costume et du boubou rayé coupent les vêtements.

Vérifié :
- « Pour lui », « Costumes », « Boubous », « Broderies » : textes et orthographe conformes, bon contraste, chaque pastille lisible au moins 1,1 s. Aucune tête et aucun texte coupé.
- Changements centrés sur 12,68 et 14,15 s, sortie à droite, arrivée par la gauche, ronds blanc, orange, blanc : conforme.
- Flèche complète à 14,70 s : la pointe touche le bord de la bande dorée. La broderie se comprend sans le son.
- Couleurs du boubou rayé : brun et crème naturels, fidèles à la photo source, juste un peu plus contrastés.
- Détourages propres, sans frange visible sur les images posées. Aucun temps mort. Rubans 3 et 4 larges, sans écran vide.

**Référence la plus proche :** `mode-3_decoupe_texte_promo-detail` (hommes en pied) ; aussi `mode-4_choisis_ton_sac-detail`, `mode-2_defile_horizontal-detail` et ref-demark (`ref7-1` à `ref7-3`).
- **Ce que la référence fait mieux :** dans mode-3, chaque tenue reste entière, chaussures comprises, pendant tout son passage.
- **Réglage précis qui comble l'écart :** garder l'avancée, mais partir de plus petit (92 %) au lieu de finir trop grand (130 %).

## Correction obligatoire
1. **Zooms à 130 et 128 % excessifs** (`scene-04-texte.png`, 12,40 s ; `scene-04-milieu.png`, 13,83 s ; planche). Le costume n'est entier que de 11,50 à 12,10 s environ (0,6 s), puis perd le bas du pantalon et les chaussures. Le boubou n'est entier que de 12,90 à 13,55 s environ (0,65 s), puis son ourlet touche le bas de l'écran et les pieds disparaissent. Pour une pub de vêtements, c'est trop court.
   - Costume : 92 % dès l'arrivée, puis 101 % de 12,10 à 12,40 s, ease-out. Ancrage en haut du crâne (y 570). Chaussures vers y 1893 au plus grand.
   - Boubou rayé : 92 % dès l'arrivée, puis 104 % de 13,56 à 13,86 s, ease-out. Ancrage en haut de la coiffe (y 580). Bout de la canne vers y 1901 au plus grand.
   - Traits de la veste et des manches, éclat de la pochette et éclat de la canne : même agrandissement, même ancrage.
   - Rebond du rond gardé de 100 à 106 % puis retour, pendant l'avancée, pour conserver l'énergie.
   - Contrôle : chaussures et canne entières, à 15 px ou plus du bas, sur toutes les images posées, balancement compris.
   - **Limite à retenir :** une tenue en pied ne grandit que tant que ses chaussures restent dans le cadre. Le boubou brodé, déjà coupé sur la photo, peut garder ses 113 % : la broderie reste entière.

## Conseils
- Flèche (`scene-04-fin.png`, 15,30 s) : après le zoom, la pointe est à environ 20 px de la broderie. L'avancer de 25 px vers la gauche pour qu'elle touche encore la bande dorée.
- Traits du boubou (`scene-04-milieu.png`) : courts et symétriques, ils ressemblent à des parenthèses. Les allonger de 50 % en suivant le bord des manches.
- Éclat sur la broderie (planche 14,90 s) : tirets orange et blancs presque invisibles sur le doré. Les passer en pétrole `#06323D`, 1,5 fois plus grands, autour de la broderie et non dessus.

Rappel : les trois hommes sont des photos d'illustration, à remplacer avant publication. La scène 05 derrière le ruban est provisoire et n'est pas jugée. Le son n'est pas jugé ici.

# scene-04 — Tour 2
**Verdict : OK.** Aucune correction obligatoire.

Vérifié :
- Costume et boubou rayé entiers sur toutes les images posées, chaussures et canne comprises. Marges en bas : environ 45 px à 12,40 s, 30 px à 13,83 s. L'avancée reste visible sur la planche.
- Flèche : la pointe touche la bande dorée à 15,30 s (`scene-04-fin.png`).
- Traits du boubou : ils suivent les manches et ne ressemblent plus à des parenthèses.
- Éclat de la broderie : bien visible, autour du motif doré.

**Référence la plus proche :** `mode-3_decoupe_texte_promo-detail`.
- **Ce que la référence fait encore mieux :** rien ne passe devant la personne.
- **Réglage qui comble l'écart :** le conseil ci-dessous.

## Conseil
- `scene-04-eclat.png`, 14,97 s : le trait du bas à droite passe sur le bout de la broderie, le bracelet de la montre et la main. Il a disparu à 15,10 s sur la planche : non bloquant. Le retirer, ainsi que son symétrique en bas à gauche, pour garder 4 traits de chaque côté.

Rappel : les trois hommes sont des photos d'illustration, à remplacer avant publication. La scène 05 derrière le ruban et le son ne sont pas jugés ici.

# scene-05 — Tour 1
**Verdict : OK.** Aucune correction obligatoire.

Vérifié :
- « Au travail » / « comme à la fête » : texte, accents et couleurs conformes. Titre complet à 16,40 s, lisible environ 1,5 s avant le ruban.
- Trois sauts décalés visibles entre 16,40 et 16,80 s, cercle fermé à 16,70 s, confettis en boutons et bouts de ruban : conforme, et dans l'univers couture.
- Têtes, chaussures et canne dans le cadre sur toutes les images posées. Rubans 4 et 5 larges. Aucun temps mort.

Points signalés par l'animateur :
- **Jupe devant le costume et le boubou : acceptée.** C'est la composition de la maquette validée (`scenario/page-4.jpg`). Veste, cravate, broderies et canne restent visibles, et les deux tenues viennent d'être montrées seules et entières.
- **« fête » sur le haut du cercle : non bloquant.** Les lettres passent devant le trait et restent lisibles. Voir conseil 1.
- **Côté droit vide vers 15,90 s : non bloquant.** Environ 0,1 s, avec le titre et deux personnes déjà en place ; le boubou est posé à 16,10 s. Voir conseil 2.

**Références les plus proches :** ref-demark, `ref7-1.jpg` (6,25 à 6,50 s, mot entouré) et `ref7-3.jpg` (21,00 à 23,00 s).
- **Ce que la référence fait mieux :** le mot reste immobile dans sa boucle, qui l'entoure largement.
- **Réglage précis qui comble l'écart :** le conseil 1.

## Conseils (du plus utile au moins utile)
1. Cercle (`scene-05-fin.png`, 17,73 s ; aussi à 16,60 s) : le mot monte sans son cercle. Donner au cercle le même déplacement vertical que « fête » pendant la vague de 17,30 s.
2. Boubou : avancer son départ de 0,07 s (2 images) en gardant l'arrivée à 16,10 s, pour remplir la droite plus tôt.
3. Confettis (`scene-05-fete.png`, `scene-05-milieu.png`) : presque tous à droite, et un bout orange touche le « à » à 16,83 s. En envoyer un tiers vers la gauche, derrière les têtes, et aucun à moins de 20 px du titre.
4. Bouton orange isolé en haut à droite de 17,00 à 18,00 s : il ressemble à un oubli. Le faire sortir avant 17,20 s.

Rappel : les trois personnes sont des photos d'illustration, à remplacer avant publication. La scène 06 derrière le ruban est provisoire. Le son n'est pas jugé ici.

# scene-06 — Tour 1
**Verdict : OK.** Aucune correction obligatoire.

Vérifié :
- **Numéro : 07 48 71 34 11, identique au brief, chiffre par chiffre.** Entier de 18,62 s à la fin (environ 5,7 s), jamais couvert, toujours dans la pastille. Les groupes qui passent en orange restent lisibles.
- « ESTHER SHOP », « Appelez-nous », « et passez à la boutique » : orthographe conforme.
- Photos : femme entière, chaussures comprises ; homme collé au bord droit et au bas, sans bras tranché visible.
- Rythme : aucun temps mort. Le passage le plus calme, vers 21,70 à 22,00 s, laisse lire le numéro.
- Cercle blanc du final : accepté. Il passe derrière le texte à 23,93 s et a disparu à 24,10 s.
- Confettis du final : acceptés. Ils restent sous « et passez à la boutique », loin du numéro.
- Dernière image (`scene-06-fin.png`, 24,37 s) : nom, numéro, contour complet et invitation, tout est net.

**Référence la plus proche :** ref-demark, `ref7-3.jpg` (23,25 à 24,00 s, puis fin).
- **Ce que la référence fait mieux :** son écran de fin est très dépouillé, l'œil va droit au nom.
- **Réglage précis qui comble l'écart :** alléger les confettis de la dernière image (conseil 3).
- **Ce que nous faisons mieux :** le numéro est géant et reste plus de 5 s ; dans la référence, il est petit et passe en moins d'une seconde.

## Conseils (du plus utile au moins utile)
1. Chaussure et sac : la chaussure est devant le sac à 21,20 s, derrière à 22,93 s, de nouveau devant à 23,93 s. Elle risque d'apparaître d'un coup. La garder derrière le sac de 22,80 s jusqu'à la fin.
2. Final (`scene-06-impact.png`, 23,93 s) : le « A » de « Appelez-nous » touche le cintre, et le nom arrive à environ 30 px des bords. Réduire cet agrandissement à 103 %.
3. Dernière image : un bouton dépasse du chapeau comme un pompon, et deux bouts orange sont coupés au bord droit. Retirer ces trois confettis.
4. Soulignement de « boutique » : il touche la queue du « q ». Le descendre de 10 px.

À noter par le chef de projet : les chiffres se posent de 18,30 à 18,62 s, au lieu de 18,55 à 19,52 s dans le storyboard. Je conseille de garder cette version : le numéro est lisible près d'une seconde plus tôt.

Rappel : les deux personnes sont des photos d'illustration, à remplacer avant publication.

# Son — Tour 3
**Verdict : OK sur les mesures**, sous réserve de l'écoute de l'utilisateur. Aucune correction obligatoire.

Pics comparés aux temps réels de l'image :

| Geste | Image (s) | Son (s) | Écart |
|---|---|---|---|
| Flèche | 14,52 | 14,55 | 0,03 s, une image : accepté |
| Éclat « fête » | 16,59 | 16,59 | aucun |
| Numéro posé | 18,62 | 18,62 | aucun |
| Bouton appuyé | 20,49 | 20,49 | aucun |
| Sac vers la caméra | 22,93 | 22,93 | aucun |
| Impact final | 23,90 | 23,90 | aucun |

Vérifié :
- Rubans 4 et 5 à -2 dB : les cinq rubans sont maintenant au même niveau.
- Effet 1105 (papier) ajouté sur le sac : matière juste, deuxième emploi seulement, à -7 dB sous la musique.
- Voix entre +7 et +11 dB au-dessus de la musique, +10 sur la dernière phrase. Volume global -14,3 LUFS, crête -1,9 dBFS.
- Aucun fichier utilisé plus de 3 fois ni deux fois de suite. Fin nette : la musique descend après l'impact.

## Conseils
- `son.md` ne marque pas « sous la voix » à 20,49 et 22,93 s, alors que la planche montre de la voix autour de ces deux temps. Corriger le tableau. Ne pas monter le 1105 au-dessus de -7 dB : il tombe sur « et passez à la boutique ».

Reste à décider ou à vérifier : la voix est une voix de synthèse ElevenLabs, marquée « provisoire » dans `son.md` ; la licence de la musique Mixkit, surtout pour la télévision ; un mixage à part à -23 LUFS pour la télévision.

À écouter par l'utilisateur : la dictée du numéro et la prononciation de « Esther Shop » ; le papier du sac sous « et passez à la boutique » ; les rubans 4 et 5 ; la force de l'impact final sur un téléphone.

# v2 — Les six scènes, calées sur la voix d'une seule traite (24,8 s)
**Verdict : OK pour les six scènes.** Aucun défaut qui se remarque à vitesse normale. Jugé sur les six planches, plusieurs captures et les instants de voix donnés par le chef de projet.

| Scène | Verdict | Image et voix |
|---|---|---|
| scene-01 | OK | « VÊTEMENTS » présent avant la voix (0,50 s) ; pastille lisible à 0,60 s |
| scene-02 | OK | nom lisible vers 2,25 s pour une voix à 2,13 s ; slogan écrit de 3,25 à 3,60 s, pendant qu'il est dit |
| scene-03 | OK | « Robes chic » et « En pagne » nets environ 0,1 s avant ou pile sur le mot |
| scene-04 | OK | « Boubous » lisible 0,2 s avant le mot, « Broderies » pile dessus |
| scene-05 | OK | éclat de « fête » à 13,02 s et saut de « élégants » à 14,35 s, pile sur les mots |
| scene-06 | OK | chaque groupe du numéro passe en orange environ 0,1 s après le début du mot |

**Réponses aux questions**
- **Tenues courtes : assez visibles.** Pagne net environ 0,6 s (7,00 à 7,55 s), boubou rayé 0,9 s (9,70 à 10,60 s), broderie 0,6 s (10,90 à 11,45 s). C'est moins que la pose de 1 s de la grille, mais une seule tenue est à l'écran, toujours à la même place, avec un seul mot, et la voix la nomme. Aucun vêtement en pied n'est coupé.
- **Pastille « toujours élégants ! » : bien placée.** Lisible de 14,00 à 14,95 s environ. À 14,37 s, elle est à environ 30 px des têtes et ne touche pas le cercle de « fête ».
- **Fin : oui, on sent que c'est fini.** Impact à 22,44 s, confettis sortis vers 23,60 s, puis image posée jusqu'à 24,80 s. Le numéro 07 48 71 34 11 est exact et reste entier de 15,70 s à la fin.
- **Textes et têtes : aucun chevauchement** sur les images posées. Les défauts signalés en scene-06 au tour 1 (chaussure, confettis du final, soulignement) sont corrigés sur les captures.

**Références les plus proches :** `mode-1_looks_rapides` (0,3 s par tenue) pour les tenues ; `ref7-3.jpg` pour la fin.
- **Ce que les références font mieux :** mode-1 garde le même temps pour chaque tenue ; ici, le costume est à l'écran environ 1,4 s et la broderie 0,6 s.
- **Réglage précis qui comble l'écart :** le conseil 1.

## Conseils
1. Broderie : avancer le changement de 10,73 à 10,61 s et la flèche d'autant. La broderie gagne 0,12 s et le boubou garde environ 0,8 s. Déplacer aussi les sons 2380 et 2384.
2. Dernière image (`scene-06-fin.png`) : le cintre est à 16 px du bord gauche, le sac orange à 34 px du bord droit. Décaler le cintre de 20 px vers la droite.

Rappel : toutes les personnes sont des photos d'illustration, à remplacer avant publication.

# Son — v2
**Verdict : OK sur les mesures**, sous réserve de l'écoute de l'utilisateur. Aucune correction obligatoire.

Vérifié :
- Volume global -14,1 LUFS, crête -1,9 dBFS. Aucun fichier utilisé plus de 3 fois ni deux fois de suite.
- Pics des effets sur les gestes : sac 2,60 et 21,37 s, talon 6,34 s, « fête » 13,02 s, numéro 15,70 s, impact 22,44 s.
- Fin : la voix s'arrête vers 22,13 s, l'impact tombe à 22,44 s au niveau de la musique (0 dB), puis tout s'éteint progressivement vers 24 s. La coupure n'existe plus sur la courbe.
- Voix entre +9 et +13 dB au-dessus de la musique. Une phrase à +13 dépasse le repère de 1 dB : sans gravité.

## Conseils
- **Pause de la voix de 11,50 à 12,20 s environ**, la plus longue de la courbe (0,7 s), entre « broderies » et « Au travail ». Le ruban 4 la couvre. Comme l'utilisateur s'est plaint des blancs, lui faire écouter ce passage en premier. S'il le remarque, raccourcir la pause de 0,25 s et avancer la suite d'autant.
- « Au travail » : la liste des instants dit 11,74 s, la courbe ne montre de la voix que vers 12,20 s. Vérifier cet instant. L'image, lisible vers 11,95 s, convient dans les deux cas.

Reste à décider ou à vérifier : voix de synthèse ElevenLabs, marquée « provisoire » dans `son.md` ; licence de la musique Mixkit ; mixage à part à -23 LUFS pour la télévision.

À écouter par l'utilisateur : le naturel de la voix d'une seule traite, surtout de 11,4 à 12,3 s ; la dictée du numéro ; « on vous attend » puis l'impact, sur un téléphone.
