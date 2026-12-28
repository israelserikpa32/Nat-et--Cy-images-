# AGIBAT Sarl : pub motion design v1 (32,5 s, 1080×1920)

`AGIBAT_pub_v1.mp4` : fichier unique pour TikTok, Facebook et WhatsApp.

Scénario validé : `scenario/scenario.pdf` (ses temps sont les anciens). Temps réels : `storyboard.md` et `motion/src/agibat/timeline.json`. Verdicts : `critique.md`.

Refaire la vidéo, depuis `motion/` :

    npm ci
    python3 agibat-audio/mix.py
    python3 scripts/son.py out/stems public/agibat/mix.wav ../agibat/captures
    npx remotion render src/index.ts Agibat out/agibat-muet.mp4 --muted --crf=19 --color-space=bt709 --pixel-format=yuv420p
    ffmpeg -i out/agibat-muet.mp4 -i public/agibat/mix.wav -c:v libx264 -preset slow -crf 21 -maxrate 4500k -bufsize 9000k -c:a aac -b:a 192k -movflags +faststart ../agibat/AGIBAT_pub_v1.mp4

## Écarts avec le storyboard
« Chez » à 5,45 s ; textes de la scène 3 avancés de 0,1 à 0,2 s ; raccord du repère dès 11,90 ; femme au mégaphone dès 22,28 ; crans de caméra renforcés sur les ouvriers ; mention sortie par le haut à 25,20 ; premier numéro à 25,60.

## À remplacer ou vérifier avant publication
- Photos d'illustration Pexels : 7821736 (homme), 7031606 et 19963719 (villas), 36355688 (immeuble), 8112169 (clés, marque effacée), 13890649 et 38188337 (chantiers), 8203158 (mégaphone). Mettre les vraies photos d'AGIBAT.
- Logo redessiné d'après la bâche : à valider par le client.
- Voix : synthèse Supertonic 3 (locale), une pause de 1,06 s retirée après « on en parle », début avancé de 0,18 s. Texte et réglages : `motion/agibat-audio/voix_libre.py`. Une autre voix change les temps : relancer `mots.py`, puis recaler `timeline.json`.
- Musique Mixkit n° 1000 (titre non vérifié), effets Mixkit (`motion/agibat-audio/effets.json`) : licence à vérifier pour un usage publicitaire.
