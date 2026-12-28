# Esther Shop : pub motion design v1 « Le mètre ruban » (24,4 s, 1080×1920)

`Esther_Shop_pub_v1.mp4` : fichier unique pour TikTok, Facebook et WhatsApp.

Scénario : `scenario/scenario.pdf`. Détail : `storyboard.md`. Verdicts image et son : `critique.md`. Version avec vidéos IA, en attente : `variante-ia/`.

Refaire la vidéo, depuis `motion/` :

    npm ci
    python3 esther-audio/mix.py
    python3 scripts/son.py out/stems public/esther/mix.wav ../esther-shop/captures
    npx remotion render src/index.ts Esther ../esther-shop/Esther_Shop_pub_v1.mp4 --props='{"audio":true}' --crf=21 --color-space=bt709 --pixel-format=yuv420p --audio-bitrate=256k

## Écarts avec le storyboard
Avancées des tenues jusqu'à 113 % (au lieu de 103 %), sauts et confettis plus vifs, talon à 8,29 s, numéro posé à 18,62 s (au lieu de 19,52), un seul « toc » pour le numéro.

## À remplacer par les vrais articles avant publication
Photos d'illustration Pexels (n°) : femmes 16385784, 20423009, 28649427, 15957898 ; hommes 4173175, 9512950, 37283126, 34974189. Détourer en PNG transparent, garder le même nom de fichier dans `motion/public/esther/`.

Musique : Mixkit 745 « House Vibez » (123 BPM). Effets : vrais sons Mixkit, liste dans `motion/esther-audio/effets.json`. Voix : synthèse ElevenLabs, provisoire. Conditions d'usage commercial à vérifier avant livraison.
