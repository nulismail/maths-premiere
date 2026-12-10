# Maths 1ère — Entraînement

Site d'entraînement de mathématiques de Première spécialité : **suites**, **dérivation**, **variations**.

- Cours interactifs avec mini-exercices et graphiques.
- Exercices corrigés automatiquement (indices, pièges expliqués, corrections rédigées).
- 🎲 Entraînement illimité : un nouvel exercice du même type à chaque clic.
- DS blancs chronométrés au format des évaluations, sans calculatrice.
- Copie au stylet, et appli installable qui marche **hors ligne**.

👉 **https://nulismail.github.io/maths-premiere/**

Sur téléphone (Chrome) : ouvrir le lien, menu ⋮ → **Ajouter à l'écran d'accueil**.

## Développement

```bash
npm ci
npm test        # tous les tests (obligatoires avant publication)
npm run site    # essai local de la version en ligne : http://localhost:8774/maths-premiere/
npm start       # version PC avec serveur (tablette S Pen) : http://localhost:8770
```

Chaque `push` sur `main` relance les tests et met le site en ligne (GitHub Actions → Pages).
Consignes détaillées : [CLAUDE.md](CLAUDE.md).
