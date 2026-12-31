# Écouteurs ANC : sources

- Images et voix : 7 prises tournées par le client (non versées dans le dépôt). Elles étaient en miroir, `conforme.py` les remet à l'endroit.
- Boîtier ANC et nœud de câbles : rendus 3D Blender 5.3 (Cycles), `3d/objets.py`. Boîtier modélisé d'après le produit filmé ; les icônes affichées sur son écran sont une illustration.
- Emojis : Google Noto Emoji (npm `@iconify-json/noto`, licence Apache 2.0).
- Photos Pexels (licence gratuite, usage commercial autorisé) : 14272792 (écouteurs filaires), 29509468 (calendrier), 6373126 (téléphone ; l'écran a été remplacé).
- Logos officiels : WhatsApp, YouTube, TikTok, Spotify, Instagram, Facebook, Bluetooth (paquets npm `@iconify-json/logos` et `@iconify-json/skill-icons`). Marques déposées de leurs propriétaires, montrées pour désigner les applications utilisables.
- Voix : nettoyée avec DeepFilterNet 0.5.6 (`deep-filter --pf`), puis égalisation et compression dans `conforme.py`.
- Détourage : Robust Video Matting (`rvm_mobilenetv3_fp32.onnx`, GitHub PeterL1n/RobustVideoMatting).
- Police : Kanit (SIL Open Font License), `../fonts/Kanit-LICENSE.txt`.
- Musique : « Trap Electro Vibes », Alejandro Magaña (A. M.), Mixkit n° 126, Stock Music Free License (publicité en ligne et réseaux sociaux autorisés ; TV, radio, CD et jeux vidéo interdits).
- Bruitages Mixkit : 166, 772, 790, 1143, 1490, 2151, 2356, 2358, 2364, 2568, 2595, 2902, 2951, 3115, 3208.

## Refaire le rendu
Objets 3D : `python 3d/objets.py <objet> <sortie> <textures> <début> <fin> <taille> <échantillons>` (module `bpy`), puis conversion en WebP dans `objets/`.
1. `python3 conforme.py <rushs> <travail> <voix nettoyées>` : coupe les blancs, sort les images et `voix.wav`. Points de coupe dans `decoupe.json`.
2. Détourage : `python3 detourage.py <travail> <rvm.onnx>`, puis lien `scenes/travail` vers `<travail>`.
3. `cd audio && python3 mix.py <travail>/voix.wav son.wav`
4. `node ../outils/render.js scenes/video.html --video image.mp4 --to 30.6`, puis assembler avec ffmpeg.

Numéro WhatsApp de la carte de fin : constante `NUMERO` en haut de `scenes/video.js`.

## Version 3
- Icônes : découpées dans les photos du boîtier réel fournies par Christ (`3d/icones.py`), dans `objets/apps/`. Elles composent aussi l'écran du boîtier 3D. Seuls logos ajoutés : WhatsApp (bouton) et Bluetooth (connexion).
- Style : vidéo de référence Pinterest fournie par Christ (mise en forme seulement, aucun élément repris).
- Police : Poppins (npm `@fontsource/poppins`, licence OFL, `fonts/Poppins-LICENSE.txt`).
- Scénario validé : `scenario-v3-entree.jpg`, `scenario-v3-1.jpg`, `scenario-v3-2.jpg` (`scenes/scenario-v3.js`).
- Montage : `scenes/v3.html` + `scenes/v3.js`, rendu avec `--to 29.8`. `conforme.py`, `decoupe.json` et `audio/mix.py` correspondent à cette version (v2 : voir l'historique git).
