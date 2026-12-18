# Site d'entraînement maths 1ère spécialité — consignes pour Claude

Le propriétaire est un élève de Première spécialité maths. Il demande souvent des changements **depuis son téléphone**
(claude.ai/code). Réponds en **français**, simplement et brièvement. Il ne peut pas lancer de commandes lui-même.

Site en ligne : **https://nulismail.github.io/maths-premiere/** (redirige vers `appli.html`).

## 🔒 Règles absolues (dépôt PUBLIC)

- **Jamais de nom** d'élève, de prof, de lycée ni de classe précise dans un fichier ou un message de commit.
  Les photos de copies et de DS montrent souvent un nom : ne le recopie jamais.
- Ne versionne jamais `copies/`, `data/`, `_export/` (déjà dans `.gitignore`).
- Pas de clé, de mot de passe ni d'adresse e-mail dans le code.

## Publier une modification

1. `npm ci` (une fois), puis fais la modification.
2. `npm test` : **tout doit être vert** (sinon corrige, ne publie pas).
3. Commit en français, puis **pousse sur `main`** : le workflow `.github/workflows/pages.yml` relance les tests,
   construit le site (`tools/build-pages.js`) et le met en ligne en ~1 min. La version du service worker est
   tamponnée automatiquement avec le commit : le téléphone se met à jour seul (rien à changer à la main).
   - Si tu travailles sur une branche : fusionne-la dans `main` toi-même si c'est possible ; sinon ouvre une PR et
     dis à l'élève de toucher **Merge** dans l'appli GitHub.
4. Dis-lui en une phrase ce qui a changé et que ce sera en ligne dans 1 à 2 minutes (rouvrir l'appli).

Essai local de la version en ligne : `npm run site` → http://localhost:8774/maths-premiere/

## Structure

| Fichier | Rôle |
|---|---|
| `public/appli.html` + `appli.js` + `appli.css` | **L'appli publiée** (téléphone, PC, hors ligne, copie au stylet) |
| `public/index.html` + `app.js`, `pad.*`, `server.js` | Version PC avec serveur local (`lancer.bat`, port 8770) : **non publiée** |
| `public/lecons.js` | API de contenu : `Lecons.add(lecon, catégories, problèmes)`, aides `Lecons.h`, blocs de cours |
| `public/ch2.js` | Ch. 2 **Suites** : catégories et premiers exercices |
| `public/ch2-pb.js` | Ch. 2 : deuxième banque, qui donne un exercice du même type pour **chaque numéro du manuel** (13 à 163). `selftest` vérifie qu'aucun numéro ne manque |
| `public/problems.js` | Ch. 3 **Dérivation** (exercices) |
| `public/ch4.js` | Ch. 4 **Variations** : catégories et exercices d'application |
| `public/ch4-pb.js` | Ch. 4 : **problèmes** guidés / non guidés et DS blanc n° 2 |
| `public/calc.js` | 🧮 **Calculatrice scientifique** (calcul, tableau de valeurs, graphique). Moteur testable `CalcCore`, interface `Calc` |
| `public/theme.js` + `theme.css` + `theme/` | 🎨 **Thèmes** : « Classique » et « Philosophe médiéval » (papyrus, peintures anciennes) |
| `public/ds.js` | Onglet 📝 **Mes DS** (DS réels corrigés, versions « même type », prédictions) |
| `public/gen.js` | 🎲 **Entraînement illimité** : générateurs `make(R)` à nombres aléatoires (graine reproductible) |
| `public/cours-*.js` | Cours interactifs (sections, encadrés, « À toi », graphiques, `go([...ids])` vers les exercices) |
| `public/mathcheck.js` | Vérification des réponses (comparaison numérique d'expressions) |
| `public/sw.js` | Service worker (hors ligne). Tout nouveau fichier .js chargé par `appli.html` doit être ajouté à `FILES` |
| `banque-ds/` | **À lire avant tout exercice « type DS »** : format et habitudes du prof (`README.md`) |
| `tests/` | `selftest` (réponses/pièges), `coursetest` (cours + LaTeX KaTeX strict), `mathverif` (recalcul indépendant), `gentest` (générateurs sur des centaines de graines), `soltest` (refait tous les calculs écrits dans les corrigés, vérifie les tableaux et les badges), `calctest` (calculatrice), `themetest` (contrastes et images des thèmes) |
| `tools/` | `build-pages.js` (prépare `_site/`), `serve-pages.js` (essai local) |

## Thèmes

- `theme.js` (chargé avant les styles) pose `data-theme` sur `<html>` ; le choix est gardé sur l'appareil. Bouton 🎨 à l'accueil et dans le menu ⋮.
- Dans `app.css` et `appli.css`, **pas de couleur écrite en dur** pour les fonds, textes et bordures : utilise les variables
  (`--surf`, `--field`, `--ink`, `--muted`, `--line`…), sinon l'élément restera blanc dans les autres thèmes.
- Nouveau thème : une entrée dans `LIST` (`theme.js`), un bloc `[data-theme="id"]` (`theme.css`), ses images dans `public/theme/` et dans `FILES` (`sw.js`).
  Images libres de droits seulement, avec leur crédit dans `credits`.
- Essaie toujours un nouvel élément dans les deux thèmes.

## Écrire un exercice

```js
const { L, num, fx, set, vf, choice, tab, line, pt, TR } = Lecons.h;   // L = String.raw (LaTeX sans doubler les \)
{ id: 's2-x1', cat: 's2-geo', level: 2, time: 10, title: '…', ref: 'Manuel p. …',
  intro: L`Énoncé avec $u_{n+1}=0{,}8\,u_n+20$.`,
  qs: [{ q: L`Calculer $u_1$.`, ans: [num('u₁ =', '28')], hints: [L`…`], sol: L`Corrigé rédigé.` }] }
```

- Réponses : `num(label, 'valeur', tol)` (tolérance relative, défaut 1e-6 ; pour un arrondi à l'unité de V : `0.5 / V`),
  `fx('expr', [a,b], pièges)` (expression en x), en ch2 `en('expr', label)` (expression en n), `set` (plusieurs valeurs),
  `line` (équation de droite), `pt`, `vf(true|false)`, `choice(label, options, indiceBon)`, `tab(...)` (tableaux de signes/variations).
- **Badges** (affichés sur chaque exercice) : `calc: true` si la calculatrice est autorisée (sinon rien : elle est **interdite** par défaut) ;
  `kind: 'app'` application, `'pb'` problème guidé, `'open'` problème non guidé (obligatoire au ch. 4). Une réponse avec tolérance impose `calc: true`.
- L'élève veut **30 % d'applications et 70 % de problèmes**, et des corrections **très détaillées**. `soltest` surveille cette répartition au ch. 4.
- **Corrigé détaillé** : `sol: D(L\`…\`)`, une ligne par bloc. `# ` étape numérotée · `? ` pourquoi · `! ` piège · `~ ` vérification ·
  `> ` phrase à écrire sur la copie · `• ` liste. Tableau complet : `${TV(L\`-\infty|2|+\infty\`, [['x-2', '- 0 +'], ['var', 'f', '~d~4~u~']])}` ;
  courbe fixe : `FIG({ v: [xmin, xmax, ymin, ymax], f: [{ e: 'x^2' }] })` ; figure de géométrie : `GEO(largeur, hauteur, svg)` (détails dans `lecons.js`).
- **Ne recopie pas les énoncés du manuel** (site public, droits d'auteur) : écris un exercice original du même type et mets le numéro en `ref`.
- La bonne réponse d'un `choice` peut rester en premier : l'affichage mélange les propositions.
- Pièges : `traps: [{ v: 'mauvaise réponse classique', m: L`explication` }]`.
- Décimaux en LaTeX : `0{,}8`. Dans une option de `choice`, écrire `&lt;` au lieu de `<`.
- **Calculatrice interdite** dans les exercices type DS : nombres qui tombent juste.
- Ajoute le nouvel id dans un `go([...])` du cours correspondant, et des vérifications dans `tests/mathverif.js`
  (recalcule la réponse indépendamment, sans recopier la formule de l'exercice).
- Nouveau générateur dans `gen.js` : ajoute aussi sa vérification dans l'objet `V` de `tests/gentest.js`.
