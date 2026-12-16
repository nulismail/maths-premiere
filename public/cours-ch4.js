// Cours — Chapitre 4 « Variations et courbes représentatives » (manuel p. 150 à 164).
(function () {
  const { L, num, vf, choice, tab } = Lecons.h;
  const { p, h, def, thm, ex, method, warn, tip, table, graph, quiz, go, plus, recap } = Lecons.c;

  Lecons.cours('ch4', [
    // ================================================================== DÉMARRER
    {
      id: 'k4-idee', title: 'Dérivée et variations : l\'idée', icon: '💡', tag: 'Démarrer', time: 6,
      sum: L`Si les tangentes montent, la courbe monte : le **signe** de $f'$ donne le **sens de variation** de $f$.`,
      blocks: [
        p(L`Au chapitre 3, $f'(a)$ est la pente de la tangente en $a$. Si toutes les tangentes « montent » sur un intervalle, la courbe monte ; si elles descendent, la courbe descend. Le **signe** de $f'$ donne donc le **sens de variation** de $f$.`),
        graph({ kind: 'variations', f: 'x^3-3x', view: [-2.6, 2.6, -4, 4], a: { value: -1.8, min: -2.5, max: 2.5 }, showDeriv: true,
          caption: L`Vert : $f'>0$, la courbe monte. Rouge : $f'<0$, elle descend. En pointillés gris : la courbe de $f'$. Là où $f'$ change de signe, $f$ a un maximum ou un minimum. Déplace le point pour lire $f'(a)$.` }),
        quiz(L`Sur un intervalle où $f'(x)<0$, la fonction $f$ est…`, [choice('', ['croissante', 'décroissante', 'constante'], 1)],
          L`$f'<0$ : toutes les tangentes descendent, $f$ est décroissante.`),
        recap([L`$f'>0$ ⟹ $f$ croissante ; $f'<0$ ⟹ $f$ décroissante.`, L`Étudier des variations = étudier le **signe** d'une dérivée.`]),
      ],
    },

    // ================================================================== THÉORÈME
    {
      id: 'k4-theoreme', title: 'Signe de la dérivée et sens de variation', icon: '⭐', tag: 'Essentiel', time: 10,
      sum: L`Le théorème du chapitre, et pourquoi le mot « intervalle » est indispensable.`,
      blocks: [
        thm('Théorème', L`Soit $f$ dérivable sur un **intervalle** $I$.
          <ul><li>Si $f'(x)\geq0$ pour tout $x\in I$, alors $f$ est croissante sur $I$.</li>
          <li>Si $f'(x)\leq0$ pour tout $x\in I$, alors $f$ est décroissante sur $I$.</li>
          <li>Si $f'(x)=0$ pour tout $x\in I$, alors $f$ est constante sur $I$.</li></ul>
          Si $f'(x)>0$ sur $I$, sauf en quelques points isolés où elle s'annule, $f$ est **strictement** croissante (et de même pour décroissante).`),
        ex(L`$x\mapsto x^3$ est strictement croissante`, L`Étudier le sens de variation de $f(x)=x^3$ sur $\mathbb R$.`,
          L`$f'(x)=3x^2\geq0$, et $f'$ ne s'annule qu'en 0 (point isolé). Donc $f$ est strictement croissante sur $\mathbb R$, même si sa tangente est horizontale en 0.`),
        warn(L`Le mot **intervalle** est indispensable. $f(x)=-\dfrac1x$ a pour dérivée $f'(x)=\dfrac1{x^2}>0$ sur $]-\infty;0[$ et sur $]0;+\infty[$. Pourtant $f(-1)=1>f(1)=-1$ : $f$ n'est pas croissante sur la réunion ! Elle est croissante sur **chacun** des deux intervalles.`),
        thm('Réciproque', L`Si $f$ est dérivable et croissante sur $I$, alors $f'(x)\geq0$ pour tout $x\in I$ (décroissante : $f'(x)\leq0$).`),
        quiz(L`Vrai ou faux : si $f'(x)>0$ sur $]-\infty;0[$ et sur $]0;+\infty[$, alors $f$ est croissante sur $]-\infty;0[\cup]0;+\infty[$.`, [vf(false)],
          L`**Faux.** Contre-exemple : $f(x)=-\dfrac1x$, avec $f(-1)=1>f(1)=-1$. On conclut séparément sur chaque intervalle.`),
        quiz(L`$f(x)=x^2-6x$ est croissante sur un intervalle $[a;+\infty[$. Que vaut $a$ ?`, [num('a =', '3')],
          L`$f'(x)=2x-6\geq0\iff x\geq3$.`),
        go(['v4-vf1', 'v4-e1', 'v4-g1', 'v4-g2'], 'S\'entraîner'),
        recap([L`Sur un **intervalle** : $f'\geq0$ ⟹ croissante, $f'\leq0$ ⟹ décroissante, $f'=0$ ⟹ constante.`, L`Annulation en des points isolés : la monotonie reste **stricte**.`]),
      ],
    },

    // ================================================================== SIGNE
    {
      id: 'k4-signe', title: 'Étudier le signe de f′(x)', icon: '➕', tag: 'Méthode', time: 15,
      sum: L`Factoriser, puis tableau de signes : affine, trinôme, produits et quotients.`,
      blocks: [
        p(L`Pour connaître les variations, tout se joue sur le signe de $f'(x)$. On **factorise** au maximum, puis on fait un tableau de signes.`),
        table([L`Forme de $f'(x)$`, 'Comment trouver son signe'], [
          [L`$ax+b$ ($a\neq0$)`, L`Du signe de $a$ à droite de la racine $-\dfrac ba$, du signe contraire à gauche.`],
          [L`$ax^2+bx+c$`, L`Si $\Delta>0$ : du signe de $a$ **à l'extérieur** des racines, du signe contraire entre elles. Si $\Delta<0$ : du signe de $a$ partout.`],
          ['Produit ou quotient', 'Une ligne par facteur dans le tableau, puis la règle des signes.'],
          [L`Carré, $\sqrt{\ldots}$, $x^2+1$…`, 'Toujours positif : on le signale, puis on peut l\'ignorer pour le signe.'],
        ]),
        method('Tableau de signes', [
          L`Factoriser $f'(x)$ : facteur commun, identité remarquable, racines d'un trinôme ($ax^2+bx+c=a(x-x_1)(x-x_2)$).`,
          'Une ligne par facteur : sa racine, et son signe de part et d\'autre.',
          L`Dernière ligne : signe de $f'(x)$ par la règle des signes. **Double barre** là où $f'$ n'est pas définie.`,
          L`Conclure : ↗ là où $f'>0$, ↘ là où $f'<0$.`,
        ]),
        ex('Un quotient', L`Signe de $f'(x)=\dfrac{(x-5)(x+1)}{(x-2)^2}$ pour $x\neq2$.`,
          L`$(x-2)^2>0$ pour $x\neq2$ : le signe est celui de $(x-5)(x+1)$, trinôme positif à l'extérieur de ses racines $-1$ et $5$.<br>Donc $f'(x)>0$ sur $]-\infty;-1[$, $f'(x)<0$ sur $]-1;2[$ et sur $]2;5[$, $f'(x)>0$ sur $]5;+\infty[$, avec une double barre en 2.`),
        quiz(L`Compléter le tableau de signes de $f'(x)=-2(x-1)(x+3)$.`, [tab("Signe de f'(x)", L`-\infty|-3|1|+\infty`, 'sign', '-+-')],
          L`$(x-1)(x+3)$ est positif à l'extérieur de $-3$ et $1$ ; le facteur $-2<0$ inverse tout : $-$, $+$, $-$.`,
          [L`Commence par le signe de $(x-1)(x+3)$, puis multiplie par $-2$.`]),
        warn(L`N'oublie ni le signe du coefficient devant (le $-2$ ici), ni les valeurs interdites (double barre).`),
        go(['v4-e2', 'v4-e3', 'v4-e4', 'v4-e6', 'v4-e7'], 'S\'entraîner : tableaux de signes et de variations'),
        recap([L`Factoriser d'abord, toujours.`, L`Trinôme : signe de $a$ à l'extérieur des racines.`, 'Un facteur toujours positif ne change pas le signe : on le dit et on l\'ignore.']),
      ],
    },

    // ================================================================== EXTREMUMS
    {
      id: 'k4-extremums', title: 'Maximum et minimum', icon: '⛰️', tag: 'Essentiel', time: 12,
      sum: L`Extremum ⟹ $f'(c)=0$, mais pas l'inverse. Sur $[a;b]$, penser aux bornes.`,
      blocks: [
        def('Maximum, minimum', L`$f(c)$ est le **maximum** de $f$ sur $I$ si $f(x)\leq f(c)$ pour tout $x\in I$ (minimum : $f(x)\geq f(c)$). On parle d'extremum **local** si c'est vrai seulement près de $c$.`),
        thm('Condition nécessaire', L`Si $f$ admet un extremum local en $c$, et si $c$ n'est pas une borne de $I$, alors $f'(c)=0$ : la tangente est horizontale.`),
        warn(L`La réciproque est **fausse** : $f(x)=x^3$ vérifie $f'(0)=0$, mais n'a pas d'extremum en 0 car $f'$ ne change pas de signe.`),
        thm('Condition suffisante', L`Si $f'$ **s'annule en changeant de signe** en $c$, alors $f(c)$ est un extremum local : un maximum si $f'$ passe de $+$ à $-$, un minimum si $f'$ passe de $-$ à $+$.`),
        graph({ kind: 'variations', f: 'x^3-3x^2', view: [-1.5, 3.8, -5, 2], a: { value: 3, min: -1.4, max: 3.7 },
          caption: L`$f(x)=x^3-3x^2$ et $f'(x)=3x(x-2)$ : maximum local $0$ en $x=0$, minimum local $-4$ en $x=2$.` }),
        ex('Extremums sur un intervalle fermé', L`Maximum et minimum de $f(x)=x^3-3x^2$ sur $[-1;4]$.`,
          L`$f'(x)=3x(x-2)$ : $f$ croît sur $[-1;0]$, décroît sur $[0;2]$, croît sur $[2;4]$.<br>On compare les extremums locaux **et les bornes** : $f(-1)=-4$, $f(0)=0$, $f(2)=-4$, $f(4)=64-48=16$.<br>Maximum : $16$ (en 4). Minimum : $-4$ (en $-1$ et en 2).`),
        tip(L`Sur un intervalle fermé $[a;b]$, le maximum peut être atteint **à une borne** : calcule toujours $f(a)$ et $f(b)$.`),
        quiz(L`Maximum de $f(x)=-x^2+4x+1$ sur $\mathbb R$ : où est-il atteint, et que vaut-il ?`, [num('atteint en x =', '2'), num('maximum =', '5')],
          L`$f'(x)=-2x+4$ : positif puis négatif, s'annule en 2. $f(2)=-4+8+1=5$.`),
        quiz(L`$f(x)=x^3-3x$ sur $[0;3]$ : minimum et maximum.`, [num('min =', '-2'), num('max =', '18')],
          L`$f'(x)=3(x-1)(x+1)$ : $f$ décroît sur $[0;1]$, croît sur $[1;3]$. $f(1)=-2$ ; bornes : $f(0)=0$, $f(3)=27-9=18$.`,
          [L`Ne pas oublier les bornes 0 et 3.`]),
        go(['v4-x1', 'v4-x2', 'v4-e5', 'v4-vf2'], 'S\'entraîner : extremums et encadrements'),
        recap([L`Extremum en $c$ (intérieur) ⟹ $f'(c)=0$. La réciproque est fausse ($x^3$).`, L`$f'$ change de signe en $c$ ⟹ extremum.`, 'Sur un intervalle fermé : comparer extremums locaux et valeurs aux bornes.']),
      ],
    },

    // ================================================================== RÉDACTION
    {
      id: 'k4-tableau', title: 'Rédiger une étude de variations', icon: '📝', tag: 'Méthode', time: 15,
      sum: 'Les 5 étapes attendues en DS, sur un exemple complet.',
      blocks: [
        method('Les 5 étapes (rédaction attendue en DS)', [
          L`**Ensemble** : préciser où $f$ est définie et dérivable.`,
          L`**Dérivée** : calculer $f'(x)$, la simplifier, la **factoriser**.`,
          L`**Signe** : tableau de signes de $f'(x)$, en justifiant le signe de chaque facteur.`,
          L`**Variations** : tableau de variations avec les flèches et les valeurs calculées (extremums, bornes).`,
          L`**Conclusion** : une phrase (« $f$ admet un minimum égal à … atteint en … »).`,
        ]),
        ex('Étude complète', L`$f(x)=\dfrac{x^2+3}{x-1}$ sur $]1;+\infty[$.`,
          L`$f$ est dérivable sur $]1;+\infty[$ (quotient, $x-1\neq0$).<br>$f'(x)=\dfrac{2x(x-1)-(x^2+3)}{(x-1)^2}=\dfrac{x^2-2x-3}{(x-1)^2}=\dfrac{(x-3)(x+1)}{(x-1)^2}$.<br>Sur $]1;+\infty[$ : $(x-1)^2>0$ et $x+1>0$, donc $f'(x)$ a le signe de $x-3$.<br>$f$ est décroissante sur $]1;3]$ et croissante sur $[3;+\infty[$. Minimum : $f(3)=\dfrac{12}{2}=6$.`),
        graph({ kind: 'variations', f: '(x^2+3)/(x-1)', view: [1, 9, 0, 16], a: { value: 3, min: 1.2, max: 8.8 },
          caption: L`Le minimum 6 est atteint en $x=3$ : la tangente y est horizontale.` }),
        quiz(L`$f(x)=x+\dfrac9x$ sur $]0;+\infty[$. Compléter le tableau de variations, puis donner le minimum.`,
          [tab('Variations de f', L`0|3|+\infty`, 'var', 'du', 'f', [0]), num('minimum =', '6'), num('atteint en x =', '3')],
          L`$f'(x)=1-\dfrac9{x^2}=\dfrac{x^2-9}{x^2}=\dfrac{(x-3)(x+3)}{x^2}$ : du signe de $x-3$ sur $]0;+\infty[$. $f(3)=3+3=6$.`,
          [L`Mets $f'(x)$ au même dénominateur $x^2$.`]),
        warn(L`Dans le tableau de variations, les flèches doivent correspondre au signe de $f'$, et chaque valeur au bout d'une flèche doit être **calculée** (pas lue sur la calculatrice : elle est interdite).`),
        go(['v4-e4', 'v4-e5', 'v4-s1', 'ds-p4-1', 'ds-p4-2', 'gen-v-cubic', 'gen-v-quot'], 'S\'entraîner : études complètes (type DS)'),
        recap(['Ensemble → dérivée factorisée → signe justifié → tableau → phrase de conclusion.']),
      ],
    },

    // ================================================================== POSITIONS / INÉGALITÉS
    {
      id: 'k4-positions', title: 'Inégalités et positions relatives', icon: '⚖️', tag: 'Méthode', time: 15,
      sum: L`Étudier le signe de $f-g$, fonction auxiliaire, courbe et tangente.`,
      blocks: [
        method('Position de deux courbes', [
          L`Poser $d(x)=f(x)-g(x)$.`,
          L`Étudier le signe de $d(x)$ : factoriser, ou étudier les variations de $d$.`,
          L`Conclure : $d(x)\geq0\iff\mathcal C_f$ est au-dessus de $\mathcal C_g$.`,
        ]),
        method(L`Démontrer une inégalité $f(x)\geq g(x)$`, [
          L`Poser $h(x)=f(x)-g(x)$ (fonction **auxiliaire**).`,
          L`Étudier les variations de $h$ et trouver son minimum.`,
          L`Si ce minimum est $\geq0$, alors $h(x)\geq0$ pour tout $x$, donc $f(x)\geq g(x)$.`,
        ]),
        ex(L`$x+\dfrac1x\geq2$ pour $x>0$`, L`Démontrer que pour tout $x>0$, $x+\dfrac1x\geq2$.`,
          L`**Méthode 1** : $x+\dfrac1x-2=\dfrac{x^2-2x+1}{x}=\dfrac{(x-1)^2}{x}\geq0$ pour $x>0$.<br>**Méthode 2** : $h(x)=x+\dfrac1x$ a pour dérivée $1-\dfrac1{x^2}=\dfrac{(x-1)(x+1)}{x^2}$ ; $h$ a pour minimum $h(1)=2$.`),
        ex('Une courbe et sa tangente', L`$f(x)=x^3$. Position de $\mathcal C_f$ par rapport à sa tangente $T : y=3x-2$ au point d'abscisse 1.`,
          L`$d(x)=x^3-3x+2$. Comme $d(1)=0$ et $d'(1)=0$, on peut factoriser par $(x-1)^2$ : $d(x)=(x-1)^2(x+2)$ (vérifie en développant).<br>$d(x)\geq0\iff x\geq-2$ : la courbe est au-dessus de $T$ sur $[-2;+\infty[$ et en dessous sur $]-\infty;-2]$.`),
        graph({ kind: 'plot', view: [-3, 2.5, -10, 8], fs: [{ f: 'x^3', color: '#2563eb', label: 'y = x³' }, { f: '3x-2', color: '#ea580c', label: 'T : y = 3x − 2' }],
          caption: L`La courbe touche sa tangente en $x=1$ et la traverse en $x=-2$.` }),
        quiz(L`Position de la parabole $y=x^2$ par rapport à la droite $y=2x-1$.`,
          [choice('', ['au-dessus partout', 'en dessous partout', L`au-dessus seulement pour $x\geq1$`], 0)],
          L`$x^2-(2x-1)=(x-1)^2\geq0$ : la parabole est au-dessus partout (elle touche la droite en $x=1$ : c'est sa tangente).`),
        go(['v4-i1', 'v4-i2', 'v4-i3', 'v4-i4', 'ds-p4-3', 'o6', 'gen-v-pos'], 'S\'entraîner : inégalités et positions'),
        recap([L`Position : signe de $f(x)-g(x)$.`, L`Inégalité : fonction auxiliaire $h=f-g$ et son minimum.`]),
      ],
    },

    // ================================================================== OPTIMISATION
    {
      id: 'k4-optim', title: 'Problèmes d\'optimisation', icon: '🏗️', tag: 'Méthode', time: 15,
      sum: 'Mettre un problème concret en équation, puis chercher un maximum.',
      blocks: [
        method('Résoudre un problème d\'optimisation', [
          L`Choisir la variable $x$ et son **intervalle** (les longueurs sont positives…).`,
          L`Exprimer la grandeur à optimiser en fonction de $x$ : $f(x)$.`,
          L`Étudier les variations de $f$ sur cet intervalle.`,
          L`Répondre à la question **par une phrase**, avec les unités.`,
        ]),
        ex('L\'enclos', L`Avec 120 m de grillage, on clôture un enclos rectangulaire le long d'un mur (on ne grillage que 3 côtés). Quelle est l'aire maximale ?`,
          L`Soit $x$ la longueur des deux côtés perpendiculaires au mur, $x\in]0;60[$. Le côté parallèle au mur mesure $120-2x$.<br>$A(x)=x(120-2x)=120x-2x^2$ ; $A'(x)=120-4x$, positif puis négatif, nul en $x=30$.<br>Aire maximale : $A(30)=30\times60=1800$ m².`),
        ex('La boîte sans couvercle', L`Dans un carré de carton de 12 cm de côté, on découpe un carré de côté $x$ à chaque coin, puis on replie. Quel est le volume maximal ?`,
          L`$x\in]0;6[$ et $V(x)=x(12-2x)^2$.<br>$V'(x)=(12-2x)^2+x\times2\times(-2)(12-2x)=(12-2x)(12-6x)$.<br>Sur $]0;6[$ : $12-2x>0$, donc $V'(x)$ a le signe de $12-6x$ : $V$ croît sur $]0;2]$, décroît sur $[2;6[$.<br>Volume maximal : $V(2)=2\times8^2=128$ cm³.`),
        graph({ kind: 'variations', f: 'x(12-2x)^2', view: [0, 6, -10, 140], a: { value: 1, min: 0.05, max: 5.95 },
          caption: L`Volume $V(x)$ de la boîte : déplace $x$ et regarde $V(x)$ ; le maximum 128 est atteint pour $x=2$.` }),
        quiz('Un rectangle a un périmètre de 20 cm. Quelle est son aire maximale (en cm²) ?', [num('aire max =', '25')],
          L`Côtés $x$ et $10-x$ : $A(x)=10x-x^2$, $A'(x)=10-2x$, nul en 5 ; $A(5)=25$ cm² : c'est un carré.`,
          [L`Si un côté mesure $x$, l'autre mesure $10-x$.`]),
        go(['v4-o1', 'v4-o2', 'v4-o3', 'v4-o5', 'v4-o6', 'ds-p4-4', 'gen-v-optim'], 'S\'entraîner : optimisation'),
        recap(['Variable + intervalle → fonction → variations → phrase avec unités.']),
      ],
    },

    // ================================================================== MÉTHODE : PROBLÈMES
    {
      id: 'k4-pb', title: 'Attaquer un problème, guidé ou non', icon: '🧩', tag: 'Méthode', time: 15,
      sum: 'Reconnaître le type de problème, choisir l\'outil, et ne jamais rester bloqué devant une question ouverte.',
      blocks: [
        p('Un problème n\'est pas plus dur qu\'un exercice : c\'est un **enchaînement** d\'exercices que tu sais déjà faire. La difficulté est de reconnaître quel outil utiliser.'),
        h('Problème guidé : se servir des questions'),
        method('Trois réflexes', [
          '**Lire toutes les questions avant de commencer.** La dernière te dit où tu vas.',
          L`**« Montrer que… »** : la réponse est donnée. Si tu n'y arrives pas, admets-la et utilise-la dans la suite : tu gardes tous les points suivants.`,
          L`**« En déduire… »** : la réponse vient de la question juste avant. Relis-la : c'est souvent un signe, un minimum ou une factorisation.`,
        ]),
        h('Problème non guidé : les 5 étapes'),
        method('Optimisation sans question intermédiaire', [
          '**Dessine** et note toutes les longueurs connues.',
          L`**Choisis la variable** $x$ et écris son intervalle (toutes les longueurs doivent être positives).`,
          L`**Élimine les autres inconnues** avec la contrainte : volume donné, périmètre donné, Pythagore ou Thalès.`,
          L`**Écris la fonction** à maximiser ou minimiser avec $x$ seulement, puis dérive, factorise, dresse le tableau.`,
          '**Réponds à la question** avec une phrase et les unités, puis vérifie que le résultat est possible.',
        ]),
        warn(L`Si la formule contient $r^2$, élimine $r$ plutôt que $h$ : tu évites une racine carrée à dériver.`),
        h('Quel outil pour quelle question ?'),
        table(['La question ressemble à…', 'L\'outil'], [
          ['« Trouver a, b, c »', L`Un point donne $f(\dots)=\dots$ ; une tangente ou un extremum donne $f'(\dots)=\dots$`],
          ['« Position de la courbe et de sa tangente »', L`Signe de $f(x)-T(x)$, avec $(x-a)^2$ en facteur`],
          [L`« Montrer que … $\geq$ … pour tout $x$ »`, L`On étudie la différence : son minimum est positif`],
          [L`« Montrer que $g'(x)=\dfrac{f(x)}{\dots}$ »`, L`Le signe de $f$ (partie A) donne les variations de $g$ (partie B)`],
          [L`« Combien de solutions a $f(x)=m$ ? »`, L`Tableau de variations et droite horizontale $y=m$`],
          ['« Dimensions pour que… soit maximal »', 'Les 5 étapes ci-dessus'],
          ['« Distance la plus courte »', L`On étudie le **carré** de la distance`],
          ['« Coût moyen, coût marginal, bénéfice »', L`$C_M=\dfrac Cx$, coût marginal $\approx C'$, bénéfice $=$ recette $-$ coût`],
          ['« Tangentes parallèles à une droite »', L`On résout $f'(x)=$ pente de la droite`],
          [L`Une suite et une fonction $f$ avec $u_n=f(n)$`, L`$(u_n)$ varie comme $f$ sur $[0;+\infty[$`],
        ]),
        quiz(L`On veut la boîte de volume 20 dm³ qui utilise le moins de carton. À quoi sert « volume = 20 » ?`, [choice('', ['À exprimer la hauteur avec la base, pour n\'avoir qu\'une variable', 'C\'est la fonction à minimiser', 'À trouver l\'intervalle de x'], 0)],
          'C\'est la **contrainte** : elle élimine une inconnue. La fonction à minimiser est la surface de carton.'),
        go(['v4-p1', 'v4-p2', 'v4-p3', 'v4-p4', 'gen-v-param', 'gen-v-aux'], 'Retrouver une fonction, paramètres'),
        go(['v4-i3', 'v4-i4', 'v4-i5', 'v4-i6', 'gen-v-pos'], 'Inégalités, positions, démonstrations'),
        go(['v4-o4', 'v4-o5', 'v4-o6', 'v4-o7', 'gen-v-optim'], 'Optimisation guidée'),
        go(['v4-c1', 'v4-c2', 'v4-c3'], 'Économie, SVT, physique'),
        go(['v4-s3', 'v4-s4', 'v4-s5', 'v4-s6', 'v4-s7', 'v4-s8', 'v4-s9', 'v4-s10'], 'Problèmes de synthèse'),
        go(['v4-n1', 'v4-n6', 'v4-n4', 'v4-n2', 'v4-n3', 'v4-n5'], 'Problèmes non guidés (du plus simple au plus dur)'),
        recap(['Contrainte → une seule variable → fonction → dérivée factorisée → tableau → phrase.', 'Question bloquée ? Admets le résultat et continue : les points suivants restent à prendre.']),
      ],
    },

    // ================================================================== PLUS LOIN
    {
      id: 'k4-plus', title: 'Pour aller plus loin', icon: '🚀', tag: 'Aller plus loin', time: 15,
      sum: 'Nombre de solutions d\'une équation, familles de fonctions, convexité, inégalité des moyennes.',
      blocks: [
        h(L`Compter les solutions de $f(x)=k$`),
        p(L`Sur chaque intervalle où $f$ est strictement monotone, la valeur $k$ est atteinte **au plus une fois**. Le tableau de variations permet donc de compter les solutions sans les calculer.`),
        graph({ kind: 'plot', view: [-3, 3, -4.5, 4.5], fs: [{ f: 'x^3-3x', color: '#2563eb', label: 'y = x³ − 3x' }, { f: 'k', color: '#ea580c', label: 'y = k', dash: '6 4' }],
          params: [{ name: 'k', label: 'k', value: 1, min: -4, max: 4, step: 0.1 }],
          caption: L`$f(x)=x^3-3x$ a un maximum local 2 (en $-1$) et un minimum local $-2$ (en 1). Fais varier $k$ et compte les points d'intersection : 3 quand $-2<k<2$, un seul quand $k>2$ ou $k<-2$.` }),
        quiz(L`Combien de solutions l'équation $x^3-3x=-1$ a-t-elle ?`, [num('nombre de solutions =', '3')],
          L`$-1$ est strictement entre le minimum local $-2$ et le maximum local $2$ : une solution sur chacun des trois intervalles de monotonie.`),
        h('Une famille de fonctions'),
        graph({ kind: 'variations', f: 'x^3-k*x', view: [-3, 3, -6, 6], params: [{ name: 'k', label: 'k', value: 3, min: -3, max: 6, step: 0.1 }],
          caption: L`$f_k(x)=x^3-kx$ et $f_k'(x)=3x^2-k$. Pour $k\leq0$ : $f_k'\geq0$, pas d'extremum. Pour $k>0$ : deux extremums, en $\pm\sqrt{k/3}$.` }),
        plus('Convexité (terminale)', L`Si $f'$ est croissante, les pentes augmentent : la courbe « tourne vers le haut » (elle est **convexe**) et reste au-dessus de ses tangentes. Un point où la courbe traverse sa tangente est un **point d'inflexion** : pour $x^3$, c'est l'origine.`),
        plus('Inégalité des moyennes', L`Pour $a,b>0$ : $\dfrac{a+b}{2}\geq\sqrt{ab}$. Preuve : $\left(\sqrt a-\sqrt b\right)^2\geq0$. Conséquence : parmi les rectangles d'aire donnée, le carré a le plus petit périmètre.`),
        go(['v4-s2', 'v4-i5', 'v4-i6', 'v4-s4', 'ds-p4-5'], 'Exercices pour aller plus loin'),
      ],
    },

    // ================================================================== FICHE
    {
      id: 'k4-fiche', title: 'Fiche résumé du chapitre', icon: '🗂️', tag: 'Résumé', time: 5,
      sum: 'Tout le chapitre sur une page.',
      blocks: [
        recap([
          L`Sur un **intervalle** : $f'\geq0$ ⟹ $f$ croissante ; $f'\leq0$ ⟹ décroissante ; $f'=0$ ⟹ constante.`,
          L`Extremum local en $c$ (intérieur) ⟹ $f'(c)=0$. Si $f'$ s'annule **en changeant de signe**, c'est un extremum.`,
          L`Étude : ensemble → $f'$ factorisée → tableau de signes → tableau de variations → conclusion.`,
          L`Position de $\mathcal C_f$ et $\mathcal C_g$ : signe de $f-g$. Inégalité : fonction auxiliaire et son minimum.`,
          'Optimisation : variable + intervalle, fonction, variations, phrase avec unités.',
        ]),
        table(['Piège classique', 'Le bon réflexe'], [
          [L`Conclure sur $]-\infty;0[\cup]0;+\infty[$`, 'Conclure sur chaque intervalle séparément'],
          [L`$f'(c)=0$ ⟹ extremum`, L`Vérifier que $f'$ **change de signe**`],
          ['Oublier les bornes', L`Sur $[a;b]$, calculer $f(a)$ et $f(b)$`],
          ['Oublier un facteur négatif', L`$-2(x-1)(x+3)$ : le $-2$ inverse tous les signes`],
          ['Valeurs non calculées dans le tableau', 'Chaque extrémité de flèche est calculée'],
        ]),
        go(['v4-a1', 'v4-e8', 'v4-ds-1'], 'Dernière ligne droite : automatismes et DS blanc n° 2'),
        tip(L`Deux DS blancs de 75 min t'attendent : le n° 1 dans l'onglet 📝 Mes DS, le n° 2 dans les exercices de ce chapitre.`),
      ],
    },
  ]);
})();
