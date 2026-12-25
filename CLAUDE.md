# Digital Passion : motion design

Ce dépôt contient les publicités vidéo des clients. Outil : Remotion, dans `motion/`. Goûts validés : `style_motion.md`. Références : `references.md`.

## Équipe obligatoire pour toute création de motion design

La session principale est chef d'équipe. Elle utilise ces agents (`.claude/agents/`) à chaque nouvelle vidéo et à chaque nouvelle scène :

1. **Brief.** Créer `<client>/brief.md` à partir de `modeles/brief.md`, avec ce que l'utilisateur a donné. Demander ce qui manque, ne rien inventer.
2. **directeur-artistique** écrit `<client>/storyboard.md`. Montrer le storyboard à l'utilisateur et **attendre sa validation** : aucun code avant.
3. **animateur** code une scène, puis exporte ses captures dans `<client>/captures/`.
4. **critique** écrit son verdict dans `<client>/critique.md`.
5. Retour à l'animateur si « À corriger », 3 tours au maximum par scène. Ensuite, présenter les défauts restants à l'utilisateur, qui décide.
6. Scène suivante seulement après « OK ». Quand tout est validé : rendu final MP4, envoyé à l'utilisateur.

Règles :
- Le critique n'écrit jamais de code. L'animateur ne change jamais le storyboard sans l'accord de l'utilisateur.
- Chaque agent écrit son travail dans un fichier du dossier client.
- Les agents ne parlent pas à l'utilisateur et ne voient pas la conversation : leur donner le dossier du client, le numéro de scène et le tour, et rapporter leurs questions.
- Une petite retouche demandée sur une scène existante passe directement par l'animateur puis le critique, sans nouveau storyboard, sauf si elle change le message ou le déroulé.
- Photos d'illustration : toujours signaler qu'elles doivent être remplacées par les vrais articles avant publication.
