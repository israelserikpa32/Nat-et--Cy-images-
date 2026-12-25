# Coquette Boutique : pub motion design v2 (25,4 s, 1080×1920)

- `Coquette_Boutique_pub_v2.mp4` : qualité maximale (TikTok, Reels).
- `Coquette_Boutique_pub_v1.mp4` : version précédente, sans le pinceau.
- `Coquette_Boutique_WhatsApp.mp4` : version légère (statut WhatsApp).

Sources : `motion/src/coquette/`, repères dans `timeline.json`, images dans `motion/public/coquette/`, son dans `motion/coquette-audio/`.

Refaire la vidéo, depuis `motion/` :

    npm ci
    python3 coquette-audio/mix.py
    npx remotion render src/index.ts Coquette ../coquette-boutique/Coquette_Boutique_pub_v2.mp4 --props='{"audio":true}' --crf=19

## À remplacer par les vrais articles de la boutique
Photos d'illustration Pexels (n°) : tenues 2005355, 16169342, 818992, 14452579 ; chaussures 26965814, 38417952, 26772100 ; sacs 36356649, 10919291, 23223838.
Détourer chaque photo en PNG transparent et garder le même nom de fichier.

Musique : Mixkit 744 « House 02 » (123 BPM). Effets : Mixkit. Voix : ElevenLabs. Conditions d'usage commercial à vérifier avant livraison.
