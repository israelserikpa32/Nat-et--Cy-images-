# Motion design : préférences de Christ

À appliquer à chaque vidéo, sauf demande contraire.

- **Motion design dynamique** : mouvement permanent, transitions rapides, flou de mouvement, un mot fort par plan.
- **Accroche dès la première image** : texte lisible à l'image 0, cri ou question de la voix off, impact sonore.
- **Musique dynamique** : rythmée et bien présente sous la voix, changements de plan calés sur le rythme.
- **Bruitages (sound FX) dynamiques** qui captent l'attention : impacts, whooshes, pops et montées synchronisés avec les mouvements.
- **Musique et bruitages pris sur Mixkit ou Pixabay, jamais générés par code.** Noter le titre, l'auteur et la licence dans `sources.md`.
- **Voix off dynamique et captivante**, les mots à l'écran apparaissent quand ils sont prononcés.
- Commencer par un scénario en images, animer après validation.
- **Un seul fichier vidéo par livraison**, valable partout (TikTok, Facebook, WhatsApp). Pas de version WhatsApp séparée.
- **Éléments visuels réalistes, dans le style des vidéos de référence** : vraies photos détourées, logos officiels à plat, emojis, cartes photo, orbites lumineuses, mots clés soulignés. La 3D (Blender) est réservée au produit et à un ou deux objets clés, jamais partout. Pas d'objets dessinés en HTML/SVG.
- **Voix au premier plan, qualité micro-cravate** : bruit et écho supprimés (DeepFilterNet), voix nettement au-dessus du fond : environ 18 dB au-dessus de la musique et 20 dB au-dessus des ambiances (demande du client : fond discret). Timbre : `motion-design/essais/audio/voix.py` (corps et proximité, sans pousser les aigus).

## Référence validée

`motion-design/neuce/neuce-v3-B.mp4` (musique « Banjo Man in Africa », Mixkit). Code réutilisable : `motion-design/neuce/scenes/scenes.js` (image) et `motion-design/neuce/audio/mix-mixkit.py` (son).

Vidéo face caméra : `motion-design/ecouteurs/` (coupe des blancs, sous-titres mot par mot, objets 3D dans `3d/objets.py`).
