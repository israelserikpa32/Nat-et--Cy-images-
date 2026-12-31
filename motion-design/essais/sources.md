# Essais (décors + personnage) : sources

- Image et voix : une prise tournée par le client (non versée dans le dépôt), remise à l'endroit.
- Décors : vidéos Mixkit n° 8619 (forêt et rivière), 4149 (dunes), 1564 (plage).
- Personnage : sigle Digital Passion redessiné en 3D, `3d/perso.py` (Blender Cycles), jeu dans `anim.py`.
- Détourage : Robust Video Matting. Voix : DeepFilterNet, timbre micro-cravate `audio/voix.py`, puis `coupe.py`.
- Musique : « Funkee Monkeee », Mixkit n° 1140. Ambiances et bruitages Mixkit : numéro dans le nom de chaque fichier de `audio/mixkit/`.
- Claquement de doigts : son réel de la prise.
- Police : Poppins (OFL).
- Scénario validé : `scenario-1.jpg`, `scenario-2.jpg`.

## Refaire le rendu (<travail> contient f/ images du rush à 30 i/s, a/ détourage, d/ décors en images)
1. `python3 coupe.py <travail> <voix nettoyée>` ; `python3 detourage.py <travail> <rvm.onnx> <debut> <fin>`
2. `python3 anim.py <travail>` puis `python 3d/perso.py <travail>/poses.json <travail>/pa 0 1 760 6` (module `bpy`)
3. `python3 scenes/plaques.py <travail> 0 1139` ; `python3 audio/mix.py <travail> <travail>/son.wav`
4. `node ../outils/render.js scenes/essais.html --video image.mp4 --to 37.967`, puis assembler avec ffmpeg.
