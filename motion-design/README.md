# Équipe de 3 agents pour le motion design (Digital Passion)

Agents dans `.claude/agents/` : `directeur-artistique`, `animateur`, `critique`.

```
Brief client  →  directeur-artistique  →  storyboard.md  (validation humaine)
              →  animateur             →  scènes codées, une par une
              →  critique              →  captures + liste de corrections
              →  retour à l'animateur, 2 à 3 tours maximum
              →  rendu final MP4
```

Règles :
- Pas de code avant un storyboard validé.
- Une scène à la fois, suivante seulement quand le critique dit « OK ».
- Chaque agent écrit son résultat dans un fichier du projet.
- Le critique ne code jamais. L'animateur ne change jamais le storyboard sans accord.

Par client : un dossier `motion-design/<client>/` avec `brief.md`, `references.md`, `storyboard.md`, `scenes/`, `captures/`, `critique.md`.
Exemple en cours : `christ-boutique/`.
