# Neuce : sources des images

Fournies par le client : pots Belneuce, Euroneuce, Neucegold, Neucegold NG ; photo du magasin ; carte de visite. Logo redressé depuis la photo de l'enseigne.

Pexels (https://www.pexels.com/photo/<id>/) :
- Plan 1 : 41089140 (maison), 18814060 (homme en costume)
- Plans 2 et 11 : 13857726 (main et rouleau)
- Plan 4 : 3967022 (femme)
- Plan 5 : 39462286 (immeuble)
- Plan 6 : 28586906 (homme enthousiaste)
- Plan 10 : 1115804 (villa)

Soleil, nuage et goutte du plan 3 : dessinés en SVG.

Voix off : ElevenLabs, voix « Liam », modèle eleven_v3 (formule gratuite : passer à une formule payante avant diffusion commerciale).
Musique et bruitages : synthétisés par audio/mix.py.

Rendu : `python3 audio/mix.py audio/voix-brute.mp3 son.wav` puis `node ../outils/render.js scenes/video.html --video neuce-v1.mp4 --audio son.wav --to 30`
