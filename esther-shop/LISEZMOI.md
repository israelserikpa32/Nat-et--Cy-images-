# Esther Shop : pub motion design v2 « Le mètre ruban » (24,8 s, 1080×1920)

`Esther_Shop_pub_v2.mp4` : fichier unique pour TikTok, Facebook et WhatsApp.

Scénario : `scenario/scenario.pdf`. Détail : `storyboard.md`. Verdicts image et son : `critique.md`. Version avec vidéos IA, en attente : `variante-ia/`.

La v1 (phrases enregistrées séparément) reste dans l'historique Git.

Refaire la vidéo, depuis `motion/` :

    npm ci
    python3 esther-audio/mix.py
    python3 scripts/son.py out/stems public/esther/mix.wav ../esther-shop/captures
    npx remotion render src/index.ts Esther ../esther-shop/Esther_Shop_pub_v2.mp4 --props='{"audio":true}' --crf=22 --color-space=bt709 --pixel-format=yuv420p --audio-bitrate=256k

## Écarts avec le storyboard
Scènes recalées sur une voix d'une seule traite (`motion/esther-audio/tts2.py`), dont le texte a été lié comme un discours ; temps réels dans `motion/src/esther/timeline.json`. Pastille « toujours élégants ! » ajoutée. Impact final à 22,44 s puis résonance jusqu'à 24,8 s. Tenues agrandies jusqu'à 113 %.

## À remplacer par les vrais articles avant publication
Photos d'illustration Pexels (n°) : femmes 16385784, 20423009, 28649427, 15957898 ; hommes 4173175, 9512950, 37283126, 34974189. Détourer en PNG transparent, garder le même nom de fichier dans `motion/public/esther/`.

Musique : Mixkit 745 « House Vibez » (123 BPM). Effets : vrais sons Mixkit, liste dans `motion/esther-audio/effets.json`. Voix : synthèse ElevenLabs, provisoire, faite avec un compte gratuit : prendre une offre qui autorise l'usage commercial avant de facturer. Conditions d'usage commercial à vérifier avant livraison.
