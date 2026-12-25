# Coquette Boutique : pub motion design v3 (25,4 s, 1080×1920)

`Coquette_Boutique_pub_v3.mp4` : fichier unique pour TikTok, Facebook et WhatsApp (11 Mo). Les versions 1 et 2 restent dans l'historique Git.

Scénario validé : `scenario/scenario.pdf`. Détail : `storyboard.md`. Verdicts image et son : `critique.md`.

Refaire la vidéo, depuis `motion/` :

    npm ci
    python3 coquette-audio/mix.py
    python3 scripts/son.py out/stems public/coquette/mix.wav ../coquette-boutique/captures
    npx remotion render src/index.ts Coquette ../coquette-boutique/Coquette_Boutique_pub_v3.mp4 --props='{"audio":true}' --crf=21 --color-space=bt709 --pixel-format=yuv420p --audio-bitrate=256k

## À remplacer par les vrais articles avant publication
Photos d'illustration Pexels (n°) : tenues 2005355, 16169342, 818992, 14452579 ; chaussures 26965814, 38417952, 26772100 ; sacs 36356649, 10919291, 23223838. Détourer en PNG transparent, garder le même nom de fichier.

Musique : Mixkit 744 « House 02 » (123 BPM). Effets : 22 vrais sons Mixkit, liste dans `motion/coquette-audio/mix.py`. Voix : synthèse ElevenLabs. Conditions d'usage commercial à vérifier avant livraison.
