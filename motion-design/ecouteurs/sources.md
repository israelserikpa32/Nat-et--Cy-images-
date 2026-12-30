# Écouteurs ANC : sources

- Images et voix : 7 prises tournées par le client (non versées dans le dépôt). Elles étaient en miroir, `conforme.py` les remet à l'endroit.
- Boîtier, icônes et câbles : dessinés par code d'après le produit filmé. Aucune photo prise sur internet.
- Détourage : Robust Video Matting (`rvm_mobilenetv3_fp32.onnx`, GitHub PeterL1n/RobustVideoMatting).
- Police : Kanit (SIL Open Font License), `../fonts/Kanit-LICENSE.txt`.
- Musique : « Trap Electro Vibes », Alejandro Magaña (A. M.), Mixkit n° 126, Stock Music Free License (publicité en ligne et réseaux sociaux autorisés ; TV, radio, CD et jeux vidéo interdits).
- Bruitages Mixkit : 166, 772, 790, 1143, 1490, 2151, 2356, 2358, 2364, 2568, 2595, 2902, 2951, 3115, 3208.

## Refaire le rendu
1. `python3 conforme.py <rushs> <travail>` : coupe les blancs, sort les images et `voix.wav`. Points de coupe dans `decoupe.json`.
2. Détourage : `python3 detourage.py <travail> <rvm.onnx>`, puis lien `scenes/travail` vers `<travail>`.
3. `cd audio && python3 mix.py <travail>/voix.wav son.wav`
4. `node ../outils/render.js scenes/video.html --video image.mp4 --to 30.6`, puis assembler avec ffmpeg.

Numéro WhatsApp de la carte de fin : constante `NUMERO` en haut de `scenes/video.js`.
