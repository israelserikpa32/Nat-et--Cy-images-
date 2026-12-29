# Neuce : sources des images

Fournies par le client : pots Belneuce, Euroneuce, Neucegold, Neucegold NG ; photo du magasin ; carte de visite. Logo redressé depuis la photo de l'enseigne.

Pexels (https://www.pexels.com/photo/<id>/) :
- Plan 1 : 41089140 (maison), 18814060 (homme en costume)
- Plans 2 et 11 : 13857726 (main et rouleau)
- Plan 4 : 3967022 (femme)
- Plan 5 : 39462286 (immeuble)
- Plan 6 : 28586906 (homme enthousiaste)
- Plan 10 : 1115804 (villa)

- Accroche : 33634506 (mur écaillé)

Soleil, nuage et goutte du plan 3 : dessinés en SVG.

Voix off : ElevenLabs, voix « Liam », modèle eleven_v3 (formule gratuite : passer à une formule payante avant diffusion commerciale).
Musique (Mixkit, https://mixkit.co/free-stock-music/), Stock Music Free License : publicité en ligne et réseaux sociaux autorisés ; TV, radio, CD et jeux vidéo interdits.
- Version A : « Let's Move », Michael Ramir C. (n° 836)
- Version B : « Banjo Man in Africa », Michael Ramir C. (n° 822)

Bruitages (Mixkit, https://mixkit.co/free-sound-effects/) : 166, 772, 790, 1143, 1490, 2151, 2358, 2364, 2902, 3115, 3208.

Rendu : image avec `node ../outils/render.js scenes/video.html --video image.mp4 --to 32.5` ; son, depuis `audio/`, avec `python3 mix-mixkit.py voix-brute.mp3 son.wav A` (ou B).
`audio/mix.py` est l'ancienne musique synthétisée des versions 1 et 2.
