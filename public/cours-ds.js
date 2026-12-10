// « Cours » de l'onglet Mes DS : la méthode pour réussir les DS de ce prof (d'après banque-ds/README.md).
(function () {
  const { L, choice, vf } = Lecons.h;
  const { p, h, method, warn, tip, table, quiz, go, recap } = Lecons.c;

  Lecons.cours('ds', [
    {
      id: 'kds-format', title: 'Comment sont faits les DS de ton prof', icon: '🔎', tag: 'Démarrer', time: 6,
      sum: 'Formative 25 min /10, puis sommative 75 min /20, plusieurs versions, calculatrice interdite.',
      blocks: [
        p('D\'après les évaluations déjà passées (elles sont dans cet onglet), ton prof suit toujours le même schéma. Le connaître, c\'est savoir exactement quoi travailler.'),
        table(['', 'Formative', 'Sommative (DS)'], [
          ['Durée', '25 min', '75 min'],
          ['Note', '/10', '/20 (dont 2 points de rédaction)'],
          ['Exercices', '4 exercices courts', '5 exercices, du plus mécanique au plus « problème »'],
          ['Calculatrice', 'interdite', 'interdite'],
        ]),
        tip('**Plusieurs versions** (A, B…) du même sujet circulent : même structure, nombres différents. S\'entraîner sur une « Version C » avec d\'autres nombres, c\'est exactement le bon entraînement.'),
        h('Le plan type de la sommative'),
        table(['N°', 'Type', 'Points', 'Temps conseillé'], [
          ['1', 'Définition, calcul de base (taux de variation, tangente, approximation)', '4', '12 min'],
          ['2', 'Série de calculs (5 dérivées / 5 études) de difficulté croissante, avec ensembles', '6', '22 min'],
          ['3', 'Conditions (tangente horizontale, parallèle…)', '2,5', '10 min'],
          ['4', 'Problème guidé avec paramètre', '2,5', '12 min'],
          ['5', 'Retrouver des paramètres', '3', '12 min'],
          ['—', 'Rédaction', '2', 'tout le long'],
        ]),
        warn('Calculatrice interdite : les calculs sont faits pour « tomber juste » (racines entières, fractions simples). Si tu trouves $\\sqrt{37}$ ou $\\frac{113}{17}$, vérifie ton calcul.'),
        quiz('Combien de points de la sommative portent uniquement sur la rédaction ?', [choice('', ['0', '2', '5'], 1)], 'Deux points : phrases de conclusion, justification des signes, notations, ensembles de dérivabilité.'),
        go(['ds-s1-1', 'ds-f1-1'], 'Voir les vrais sujets'),
      ],
    },
    {
      id: 'kds-redaction', title: 'Rédiger pour gagner les 2 points', icon: '✍️', tag: 'Méthode', time: 10,
      sum: 'Les phrases types attendues : ensembles, justifications, conclusions.',
      blocks: [
        p('Les 2 points de rédaction se gagnent avec des réflexes simples. Voici les phrases types à recopier mot pour mot.'),
        table(['Situation', 'Phrase type'], [
          ['Avant une dérivée', L`« $f$ est dérivable sur $]1;+\infty[$ comme quotient de fonctions dérivables dont le dénominateur ne s'annule pas. »`],
          ['Racine carrée', L`« $x\mapsto\sqrt{2x+6}$ est dérivable là où $2x+6>0$, c'est-à-dire sur $]-3;+\infty[$. »`],
          ['Nombre dérivé', L`« $\lim\limits_{h\to0}\tau(h)=6$, donc $f$ est dérivable en 3 et $f'(3)=6$. »`],
          ['Tangente', L`« La tangente à $\mathcal C_f$ au point d'abscisse 1 a pour équation $y=3x-2$. »`],
          ['Signe', L`« Pour tout $x>1$, $(x-1)^2>0$, donc $f'(x)$ est du signe de $x-3$. »`],
          ['Variations', L`« $f'(x)>0$ sur $]3;+\infty[$, donc $f$ est strictement croissante sur $[3;+\infty[$. »`],
          ['Extremum', L`« $f$ admet un minimum égal à 6, atteint en $x=3$. »`],
          ['Point sur une droite', L`« $3\times2-2=4=y_B$, donc $B$ appartient à la tangente. »`],
        ]),
        method('Les 4 réflexes', [
          L`Toujours annoncer l'**ensemble** (de définition, de dérivabilité) avant de calculer.`,
          'Justifier **chaque** signe : « car un carré est positif », « trinôme du signe de $a$ à l\'extérieur des racines »…',
          'Terminer chaque question par une **phrase réponse**.',
          L`Notations exactes : $f'(x)$ et pas « $f'$ = … » quand on parle d'un nombre ; $\lim\limits_{h\to0}$ ; ensembles avec crochets dans le bon sens.`,
        ]),
        quiz(L`Vrai ou faux : il suffit d'écrire « $f'(x)=\dfrac{-7}{(x-3)^2}$ » sans préciser l'ensemble.`, [vf(false)], L`Faux : la consigne du prof est « préciser les ensembles de dérivabilité ». On commence par « $f$ est dérivable sur … ».`),
        recap(['Ensemble → calcul → justification → phrase.']),
      ],
    },
    {
      id: 'kds-gestion', title: 'Gérer ses 75 minutes', icon: '⏱️', tag: 'Méthode', time: 5,
      sum: 'Ordre des exercices, temps par exercice, que faire quand on bloque.',
      blocks: [
        method('Pendant le DS', [
          '**2 minutes** : lire tout le sujet, repérer les exercices « faciles pour toi ».',
          'Commencer par les exercices 1 et 2 (10 points, les plus mécaniques). Viser 35 minutes pour les deux.',
          'Bloqué plus de 3 minutes sur une question ? Laisse une ligne, passe à la suivante, reviens à la fin. Les questions suivantes utilisent souvent un résultat donné dans l\'énoncé.',
          'Garder **5 minutes** à la fin pour relire : signes, ensembles, phrases de conclusion.',
        ]),
        tip('Sur le site, le chrono de chaque exercice affiche le temps conseillé. Si tu le dépasses régulièrement, c\'est sur ces types d\'exercices qu\'il faut gagner en vitesse.'),
        warn('Ne recopie pas l\'énoncé : écris directement le calcul. Et ne passe pas 10 minutes sur 1 point.'),
      ],
    },
    {
      id: 'kds-revisions', title: 'Préparer un DS en 5 jours', icon: '🗓️', tag: 'Essentiel', time: 5,
      sum: 'Un plan de révision avec le site, du cours au DS blanc.',
      blocks: [
        table(['Jour', 'À faire sur le site'], [
          ['J−5', '📖 Relire le cours du chapitre (onglet Cours) et refaire tous les « À toi » ratés.'],
          ['J−4', '✏️ Exercices de base de chaque catégorie (★), avec le chrono.'],
          ['J−3', '✏️ Exercices ★★ et ★★★ ; noter les erreurs qui reviennent.'],
          ['J−2', '📝 DS blanc de 75 min (onglet Mes DS), rédigé au S Pen, puis « Faire corriger ma copie ».'],
          ['J−1', '🗂️ Fiche résumé + refaire uniquement les exercices ratés. Dormir.'],
        ]),
        tip('Le jour J : relis seulement la fiche résumé et les phrases types de rédaction.'),
        recap(['Comprendre (cours) → s\'entraîner (exercices) → se tester (DS blanc) → corriger ses erreurs.']),
        go(['ds-p4-1'], 'Commencer le DS prédit du chapitre 4'),
      ],
    },
  ]);
})();
