// Banque d'exercices — Chapitre 4 « Variations et courbes représentatives de fonctions » (manuel p. 150 à 166).
// Ce fichier : catégories du chapitre, exercices d'APPLICATION et premiers problèmes. Les autres problèmes sont dans ch4-pb.js.
// Énoncés originaux, du même type que ceux du manuel (numéros indiqués en « ref »). Corrections écrites avec D(…) : voir lecons.js.
// kind : 'app' application · 'pb' problème guidé · 'open' problème non guidé.   calc : true si la calculatrice est autorisée.
(function () {
  const { L, line, num, fx, set, vf, choice, tab, TR, D, TV, FIG } = Lecons.h;
  const fn = (v, label, dom, traps) => fx(v, dom, traps, label);

  const CATS = [
    { id: 'v4-etude', grp: 'app', name: 'Étudier des variations', icon: '📈', desc: 'Dérivée → signe (tableau) → variations → extremums. La méthode de base du chapitre.' },
    { id: 'v4-lect', grp: 'app', name: 'Lecture graphique', icon: '👁️', desc: 'Lire f′(a), dresser un tableau à partir d\'une courbe, passer de la courbe de f′ aux variations de f.' },
    { id: 'v4-extr', grp: 'app', name: 'Extremums et encadrements', icon: '🎯', desc: 'Maximum, minimum sur un intervalle, encadrer f(x).' },
    { id: 'v4-auto', grp: 'app', name: 'Automatismes (QCM du bac)', icon: '⚡', desc: 'Les questions rapides sans calculatrice : fractions, pourcentages, probabilités, lecture, équations.' },
    { id: 'v4-vf', grp: 'app', name: 'Vrai / Faux du cours', icon: '✅', desc: 'Les théorèmes du chapitre et leurs pièges (réciproques fausses).' },
    { id: 'v4-pos', grp: 'pb', name: 'Inégalités et positions relatives', icon: '⚖️', desc: 'Courbe et tangente, fonction auxiliaire, démontrer une inégalité, démonstrations générales.' },
    { id: 'v4-param', grp: 'pb', name: 'Retrouver une fonction, paramètres', icon: '🔍', desc: 'Trouver a, b, c avec une courbe ou un extremum, g′ liée à f, discuter selon un paramètre.' },
    { id: 'v4-optim', grp: 'pb', name: 'Optimisation (géométrie, volumes)', icon: '🏗️', desc: 'Mettre un problème concret en équation puis chercher le maximum ou le minimum.' },
    { id: 'v4-conc', grp: 'pb', name: 'Économie, SVT, physique', icon: '🌍', desc: 'Coûts et bénéfice, répartition des salaires, concentration d\'un médicament, puissance.' },
    { id: 'v4-synth', grp: 'pb', name: 'Synthèse et problèmes transversaux', icon: '🧭', desc: 'Plusieurs chapitres dans un même exercice : suites, second degré, géométrie repérée, Python.' },
    { id: 'v4-open', grp: 'pb', name: 'Problèmes non guidés', icon: '🔥', desc: 'Une seule question, à toi de choisir la variable et la méthode. Des indices t\'attendent si tu bloques.' },
    { id: 'v4-ds', grp: 'pb', name: 'DS blanc n° 2 : Variations', icon: '📝', ds: 75, desc: 'Sujet complet en 5 exercices, au format de ton prof, sans calculatrice. (Le DS n° 1 est dans « Mes DS ».)' },
  ];

  const R = L`\mathbb R`, PI = L`+\infty`;

  const PROBS = [
    // ================================================================== ÉTUDIER DES VARIATIONS
    {
      id: 'v4-e1', cat: 'v4-etude', kind: 'app', level: 1, time: 6, title: 'Trinôme : variations et minimum', ref: 'type manuel ex. 58',
      intro: L`$f(x)=2x^2+8x-10$ sur $\mathbb R$.`,
      qs: [
        { q: L`Calculer $f'(x)$.`, ans: [fx('4x+8')], sol: D(L`
          # Dériver terme à terme
          $(2x^2)'=2\times2x=4x$, $(8x)'=8$ et $(-10)'=0$ (une constante a une dérivée nulle).
          Donc $f'(x)=4x+8$.
          ? On peut dériver morceau par morceau, car la dérivée d'une somme est la somme des dérivées : $(u+v)'=u'+v'$.
          > « $f$ est un polynôme, donc dérivable sur $\mathbb R$, et $f'(x)=4x+8$. »`) },
        { q: L`Dresser le tableau de signes de $f'$ et le tableau de variations de $f$.`,
          ans: [tab("Signe de f'(x)", L`-\infty|-2|+\infty`, 'sign', '-+'), tab('Variations de f', L`-\infty|-2|+\infty`, 'var', 'du')],
          sol: D(L`
          # Chercher où $f'$ s'annule
          $4x+8=0\iff4x=-8\iff x=-2$.
          # Trouver le signe de chaque côté
          $4x+8>0\iff4x>-8\iff x>-2$ (on divise par $4>0$ : le sens de l'inégalité ne change pas).
          Donc $f'$ est négative avant $-2$ et positive après.
          # En déduire les variations
          ${TV(L`-\infty|-2|+\infty`, [[L`f'(x)`, '- 0 +'], ['var', 'f', '~d~-18~u~']])}
          ? $f'(x)$ est la pente de la tangente. Pente négative : la courbe descend. Pente positive : elle monte.
          ~ $f$ est une parabole avec $a=2>0$, donc « tournée vers le haut » : elle descend puis monte. ✓ Son sommet est en $-\dfrac{b}{2a}=-\dfrac{8}{4}=-2$ ✓`) },
        { q: L`En déduire l'extremum de $f$.`, ans: [num('atteint en x =', '-2'), num('minimum =', '-18')],
          sol: D(L`
          # Lire le tableau
          $f$ décroît puis croît : elle a un **minimum**, atteint en $x=-2$.
          # Calculer sa valeur
          $f(-2)=2\times(-2)^2+8\times(-2)-10=2\times4-16-10=8-16-10=-18$.
          ! $(-2)^2=+4$, et le carré se calcule **avant** la multiplication par 2.
          > « $f$ admet un minimum égal à $-18$, atteint en $x=-2$. »`) },
      ],
    },
    {
      id: 'v4-e2', cat: 'v4-etude', kind: 'app', level: 2, time: 10, title: 'Polynôme de degré 3 sur un intervalle', ref: 'type manuel ex. 61',
      intro: L`$f(x)=-x^3+12x^2-36x-24$ sur $[0\,;10]$.`,
      qs: [
        { q: L`Calculer $f'(x)$ et le factoriser.`, ans: [fx('-3(x-2)(x-6)')], sol: D(L`
          # Dériver
          $f'(x)=-3x^2+12\times2x-36=-3x^2+24x-36$.
          # Mettre le facteur commun devant
          Tous les coefficients sont divisibles par $-3$ : $f'(x)=-3(x^2-8x+12)$.
          # Factoriser le trinôme $x^2-8x+12$
          $\Delta=b^2-4ac=(-8)^2-4\times1\times12=64-48=16=4^2$.
          $x_1=\dfrac{8-4}{2}=2$ et $x_2=\dfrac{8+4}{2}=6$, donc $x^2-8x+12=(x-2)(x-6)$.
          Finalement $f'(x)=-3(x-2)(x-6)$.
          ? On factorise parce qu'on veut le **signe** de $f'(x)$ : le signe d'un produit se lit facilement, celui d'une somme non.
          ~ Somme des racines : $2+6=8$ ✓ ; produit : $2\times6=12$ ✓`) },
        { q: L`Tableau de signes de $f'$ et variations de $f$ sur $[0;10]$.`,
          ans: [tab("Signe de f'(x)", L`0|2|6|10`, 'sign', '-+-'), tab('Variations de f', L`0|2|6|10`, 'var', 'dud')],
          sol: D(L`
          # Une ligne par facteur
          ${TV(L`0|2|6|10`, [['-3', '- | - | -'], ['x-2', '- 0 + | +'], ['x-6', '- | - 0 +'], [L`f'(x)`, '- 0 + 0 -'], ['var', 'f', '-24~d~-56~u~-24~d~-184']])}
          # Appliquer la règle des signes
          Sur $[0;2[$ : $(-)\times(-)\times(-)=(-)$. Sur $]2;6[$ : $(-)\times(+)\times(-)=(+)$. Sur $]6;10]$ : $(-)\times(+)\times(+)=(-)$.
          ! N'oublie pas la ligne du $-3$ : il inverse tous les signes.
          ? Plus rapide : un trinôme est du signe de $a$ **à l'extérieur** de ses racines. Ici $a=-3<0$ : $-$, $+$, $-$.`) },
        { q: L`Calculer $f(0)$, $f(2)$, $f(6)$ et $f(10)$.`, ans: [num('f(0) =', '-24'), num('f(2) =', '-56'), num('f(6) =', '-24'), num('f(10) =', '-184')],
          sol: D(L`
          # Remplacer $x$, puissances d'abord
          • $f(0)=-24$ (tous les termes en $x$ disparaissent).
          • $f(2)=-8+12\times4-36\times2-24=-8+48-72-24=-56$.
          • $f(6)=-216+12\times36-216-24=-216+432-216-24=-24$.
          • $f(10)=-1000+1200-360-24=-184$.
          ! $-x^3$ en $x=2$ donne $-(2^3)=-8$ : le signe « moins » reste devant.`) },
        { q: L`Maximum et minimum de $f$ sur $[0;10]$.`, ans: [num('max =', '-24'), set('max atteint en x ∈', ['0', '6']), num('min =', '-184')],
          sol: D(L`
          # Comparer les extremums locaux ET les bornes
          Les valeurs au bout des flèches sont $-24$, $-56$, $-24$ et $-184$.
          La plus grande est $-24$ (en $x=0$ et en $x=6$), la plus petite est $-184$ (en $x=10$).
          ! $f(2)=-56$ est un minimum **local** seulement : à la borne $x=10$, la fonction descend beaucoup plus bas.
          > « Sur $[0;10]$, $f$ a pour maximum $-24$, atteint en 0 et en 6, et pour minimum $-184$, atteint en 10. »`) },
      ],
    },
    {
      id: 'v4-e3', cat: 'v4-etude', kind: 'app', level: 2, time: 10, title: 'Racine fractionnaire dans le tableau', ref: 'type manuel ex. 78',
      intro: L`$f(x)=x^3-4x^2-3x+5$ sur $[-1\,;4]$.`,
      qs: [
        { q: L`Calculer $f'(x)$ et vérifier que $f'(x)=(3x+1)(x-3)$.`, ans: [fx('(3x+1)(x-3)')], sol: D(L`
          # Dériver
          $f'(x)=3x^2-4\times2x-3=3x^2-8x-3$.
          # Développer la forme proposée
          $(3x+1)(x-3)=3x\times x-3x\times3+1\times x-1\times3=3x^2-9x+x-3=3x^2-8x-3$.
          Les deux expressions sont égales, donc $f'(x)=(3x+1)(x-3)$.
          ? Quand l'énoncé **donne** la forme factorisée, le plus simple est de la développer et de retomber sur $f'(x)$. Pas besoin de $\Delta$.
          > « On développe : $(3x+1)(x-3)=3x^2-8x-3=f'(x)$. »`) },
        { q: L`Tableaux de signes et de variations.`,
          ans: [tab("Signe de f'(x)", L`-1|-\frac13|3|4`, 'sign', '+-+'), tab('Variations de f', L`-1|-\frac13|3|4`, 'var', 'udu')],
          sol: D(L`
          # Trouver la racine de chaque facteur
          $3x+1=0\iff x=-\dfrac13$ et $x-3=0\iff x=3$.
          # Dresser le tableau
          ${TV(L`-1|-\frac13|3|4`, [['3x+1', '- 0 + | +'], ['x-3', '- | - 0 +'], [L`f'(x)`, '+ 0 - 0 +'], ['var', 'f', L`3~u~\frac{149}{27}~d~-13~u~-7`]])}
          ! Range bien les racines dans l'ordre : $-\dfrac13$ est entre $-1$ et $3$.`) },
        { q: L`Valeurs aux bornes et aux extremums, puis max et min sur $[-1;4]$.`,
          ans: [num('f(-1) =', '3'), num('f(-1/3) =', '149/27'), num('f(3) =', '-13'), num('f(4) =', '-7'), num('max =', '149/27'), num('min =', '-13')],
          sol: D(L`
          # Les valeurs entières
          $f(-1)=-1-4+3+5=3$ ; $f(3)=27-36-9+5=-13$ ; $f(4)=64-64-12+5=-7$.
          # La valeur en $-\frac13$, avec des fractions
          $\left(-\dfrac13\right)^3=-\dfrac1{27}$ et $\left(-\dfrac13\right)^2=\dfrac19$.
          $f\left(-\dfrac13\right)=-\dfrac1{27}-4\times\dfrac19-3\times\left(-\dfrac13\right)+5=-\dfrac1{27}-\dfrac49+1+5$.
          On met tout sur 27 : $-\dfrac1{27}-\dfrac{12}{27}+\dfrac{162}{27}=\dfrac{149}{27}\approx5{,}5$.
          # Comparer
          Valeurs : $3$ ; $\dfrac{149}{27}$ ; $-13$ ; $-7$. Maximum $\dfrac{149}{27}$, minimum $-13$.
          > « Sur $[-1;4]$, le maximum de $f$ est $\dfrac{149}{27}$, atteint en $-\dfrac13$, et son minimum est $-13$, atteint en 3. »`) },
      ],
    },
    {
      id: 'v4-e4', cat: 'v4-etude', kind: 'app', level: 2, time: 15, title: 'Trois fonctions rationnelles', ref: 'type manuel ex. 64 à 69',
      intro: L`Pour chaque fonction : dérivée, tableau, extremum.`,
      qs: [
        { q: L`a) $f(x)=x+\dfrac4x$ sur $]0;+\infty[$.`,
          ans: [fn('(x^2-4)/x^2', "f'(x) =", [0.3, 5]), tab('Variations de f', L`0|2|+\infty`, 'var', 'du', 'f', [0]), num('minimum =', '4')],
          sol: D(L`
          # Dériver
          $\left(\dfrac1x\right)'=-\dfrac1{x^2}$, donc $\left(\dfrac4x\right)'=-\dfrac4{x^2}$ et $f'(x)=1-\dfrac4{x^2}$.
          # Réduire au même dénominateur, puis factoriser
          $f'(x)=\dfrac{x^2}{x^2}-\dfrac4{x^2}=\dfrac{x^2-4}{x^2}=\dfrac{(x-2)(x+2)}{x^2}$.
          ? $1-\dfrac4{x^2}$ est une **différence** : impossible d'y lire un signe. En une seule fraction factorisée, on le voit tout de suite. L'identité utilisée est $a^2-b^2=(a-b)(a+b)$.
          # Étudier le signe sur $]0;+\infty[$
          Sur cet intervalle, $x^2>0$ et $x+2>0$ : $f'(x)$ a donc le signe de $x-2$.
          ${TV(L`0|2|+\infty`, [['x-2', '. - 0 + .'], [L`f'(x)`, 'B - 0 + .'], ['var', 'f', 'B~d~4~u~']])}
          # Calculer le minimum
          $f(2)=2+\dfrac42=2+2=4$.
          > « Sur $]0;+\infty[$, $f$ admet un minimum égal à 4, atteint en $x=2$. »`) },
        { q: L`b) $g(x)=\dfrac{x}{x^2+3}$ sur $\mathbb R$.`,
          ans: [fn('(3-x^2)/(x^2+3)^2', "g'(x) =", null, [TR.inv('(x^2-3)/(x^2+3)^2'), TR.quot('1/(2x)')]), tab("Signe de g'(x)", L`-\infty|-\sqrt3|\sqrt3|+\infty`, 'sign', '-+-', "g'(x)"), num('maximum =', 'sqrt(3)/6')],
          sol: D(L`
          # Poser $u$ et $v$
          $g=\dfrac uv$ avec $u(x)=x$, $u'(x)=1$, $v(x)=x^2+3$, $v'(x)=2x$. Comme $x^2+3\geq3>0$, $g$ est dérivable sur $\mathbb R$.
          # Appliquer $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$
          $g'(x)=\dfrac{1\times(x^2+3)-x\times2x}{(x^2+3)^2}=\dfrac{x^2+3-2x^2}{(x^2+3)^2}=\dfrac{3-x^2}{(x^2+3)^2}$.
          # Étudier le signe
          $(x^2+3)^2>0$, donc $g'(x)$ a le signe de $3-x^2=(\sqrt3-x)(\sqrt3+x)$ : trinôme avec $a=-1<0$, positif **entre** ses racines $-\sqrt3$ et $\sqrt3$.
          ${TV(L`-\infty|-\sqrt3|\sqrt3|+\infty`, [[L`g'(x)`, '- 0 + 0 -'], ['var', 'g', L`~d~-\frac{\sqrt3}6~u~\frac{\sqrt3}6~d~`]])}
          # Calculer le maximum
          $g(\sqrt3)=\dfrac{\sqrt3}{(\sqrt3)^2+3}=\dfrac{\sqrt3}{3+3}=\dfrac{\sqrt3}6$.
          ! Au numérateur, c'est $u'v$ **en premier** : en inversant, tu obtiens le signe contraire et tout le tableau est faux.`) },
        { q: L`c) $h(x)=\dfrac{x^2}{x+1}$ sur $]-1;+\infty[$.`,
          ans: [fn('x(x+2)/(x+1)^2', "h'(x) =", [-0.7, 4]), tab('Variations de h', L`-1|0|+\infty`, 'var', 'du', 'h', [0]), num('minimum =', '0')],
          sol: D(L`
          # Dériver le quotient
          $u=x^2$, $u'=2x$, $v=x+1$, $v'=1$ : $h'(x)=\dfrac{2x(x+1)-x^2\times1}{(x+1)^2}=\dfrac{2x^2+2x-x^2}{(x+1)^2}=\dfrac{x^2+2x}{(x+1)^2}$.
          # Factoriser le numérateur
          Facteur commun $x$ : $h'(x)=\dfrac{x(x+2)}{(x+1)^2}$.
          ! Ne développe jamais le dénominateur : $(x+1)^2$ est un carré, donc positif. C'est justement ce qui nous arrange.
          # Étudier le signe sur $]-1;+\infty[$
          $(x+1)^2>0$, et $x>-1$ donne $x+2>1>0$ : $h'(x)$ a le signe de $x$.
          ${TV(L`-1|0|+\infty`, [['x', '. - 0 + .'], ['x+2', '. + | + .'], [L`h'(x)`, 'B - 0 + .'], ['var', 'h', 'B~d~0~u~']])}
          $h(0)=\dfrac01=0$ : le minimum de $h$ est $0$, atteint en 0.`) },
      ],
    },
    {
      id: 'v4-e5', cat: 'v4-etude', kind: 'app', level: 2, time: 12, title: 'Quotient sur un intervalle fermé', ref: 'type manuel ex. 73',
      intro: L`$f(x)=\dfrac{x^2+7x+1}{x-1}$ sur $[2\,;6]$.`,
      qs: [
        { q: L`Montrer que $f'(x)=\dfrac{(x-4)(x+2)}{(x-1)^2}$.`, ans: [fx('(x-4)(x+2)/(x-1)^2', [2, 6])],
          sol: D(L`
          # Poser $u$ et $v$
          $u=x^2+7x+1$, $u'=2x+7$ ; $v=x-1$, $v'=1$. Sur $[2;6]$, $x-1\neq0$ : $f$ est dérivable.
          # Calculer $u'v-uv'$
          $(2x+7)(x-1)=2x^2-2x+7x-7=2x^2+5x-7$.
          $u'v-uv'=2x^2+5x-7-(x^2+7x+1)=x^2-2x-8$.
          ! Garde la **parenthèse** autour de $u$ : le signe « moins » change les trois signes.
          # Factoriser
          $\Delta=(-2)^2-4\times(-8)=4+32=36=6^2$ ; racines $\dfrac{2-6}2=-2$ et $\dfrac{2+6}2=4$.
          Donc $x^2-2x-8=(x-4)(x+2)$ et $f'(x)=\dfrac{(x-4)(x+2)}{(x-1)^2}$.`) },
        { q: L`Variations de $f$ sur $[2;6]$, puis extremums.`, ans: [tab('Variations de f', L`2|4|6`, 'var', 'du'), num('f(4) =', '15'), num('max =', '19'), num('min =', '15')],
          sol: D(L`
          # Éliminer les facteurs positifs
          Sur $[2;6]$ : $(x-1)^2>0$ et $x+2>0$, donc $f'(x)$ a le signe de $x-4$.
          # Calculer les trois valeurs
          $f(2)=\dfrac{4+14+1}{1}=19$ ; $f(4)=\dfrac{16+28+1}{3}=\dfrac{45}3=15$ ; $f(6)=\dfrac{36+42+1}{5}=\dfrac{79}5=15{,}8$.
          ${TV(L`2|4|6`, [[L`f'(x)`, '- 0 +'], ['var', 'f', L`19~d~15~u~\frac{79}5`]])}
          # Conclure
          Minimum $15$ (en 4). Maximum : on compare les bornes, $19>15{,}8$, donc $19$ (en 2).
          ! Le maximum est à une **borne**, là où $f'$ ne s'annule pas. C'est fréquent sur un intervalle fermé.`) },
      ],
    },
    {
      id: 'v4-e6', cat: 'v4-etude', kind: 'app', level: 2, time: 12, title: 'Produit avec une racine carrée', ref: 'type manuel ex. 92 et 144',
      intro: L`$f(x)=(x-6)\sqrt x$ sur $[0\,;+\infty[$.`,
      qs: [
        { q: L`$f$ est dérivable sur $]0;+\infty[$. Montrer que $f'(x)=\dfrac{3x-6}{2\sqrt x}$.`, ans: [fx('(3x-6)/(2sqrt(x))', [0.2, 8], [TR.prod('1/(2sqrt(x))')])],
          hints: [L`Produit $uv$ avec $u=x-6$ et $v=\sqrt x$. Ensuite, mets tout sur $2\sqrt x$.`, L`$\sqrt x=\dfrac{\sqrt x\times2\sqrt x}{2\sqrt x}=\dfrac{2x}{2\sqrt x}$.`],
          sol: D(L`
          # Dériver le produit
          $u=x-6$, $u'=1$ ; $v=\sqrt x$, $v'=\dfrac1{2\sqrt x}$. Avec $(uv)'=u'v+uv'$ :
          $f'(x)=\sqrt x+(x-6)\times\dfrac1{2\sqrt x}=\sqrt x+\dfrac{x-6}{2\sqrt x}$.
          # Mettre au même dénominateur $2\sqrt x$
          $\sqrt x=\dfrac{\sqrt x\times2\sqrt x}{2\sqrt x}=\dfrac{2x}{2\sqrt x}$, car $\sqrt x\times\sqrt x=x$.
          $f'(x)=\dfrac{2x+x-6}{2\sqrt x}=\dfrac{3x-6}{2\sqrt x}$.
          ? Pourquoi $]0;+\infty[$ et pas $[0;+\infty[$ ? Parce que $\sqrt x$ n'est pas dérivable en 0 : sa tangente y est verticale.`) },
        { q: L`Tableau de variations et minimum de $f$ (valeur exacte).`, ans: [tab('Variations de f', L`0|2|+\infty`, 'var', 'du'), num('atteint en x =', '2'), num('minimum =', '-4sqrt(2)')],
          sol: D(L`
          # Signe de $f'$
          $2\sqrt x>0$, donc $f'(x)$ a le signe de $3x-6$, qui s'annule en $x=2$.
          ${TV(L`0|2|+\infty`, [['3x-6', '. - 0 + .'], [L`f'(x)`, 'B - 0 + .'], ['var', 'f', L`0~d~-4\sqrt2~u~`]])}
          # Valeur du minimum
          $f(2)=(2-6)\sqrt2=-4\sqrt2\approx-5{,}7$.
          ! $f'$ n'existe pas en 0 (double barre dans sa ligne), mais $f$ existe : $f(0)=-6\times0=0$.`) },
        { q: L`Résoudre $f(x)=0$, puis donner le signe de $f(x)$ sur $]0;6[$.`, ans: [set('x ∈', ['0', '6']), choice('Sur ]0;6[, f(x) est', ['négatif', 'positif', 'positif puis négatif'], 0)],
          sol: D(L`
          # Produit nul
          $(x-6)\sqrt x=0\iff x-6=0$ ou $\sqrt x=0\iff x=6$ ou $x=0$.
          # Signe
          Sur $]0;6[$ : $\sqrt x>0$ et $x-6<0$, donc $f(x)<0$.
          ~ C'est cohérent avec le tableau : $f$ part de 0, descend jusqu'à $-4\sqrt2$, puis remonte et repasse par 0 en $x=6$.`) },
      ],
    },
    {
      id: 'v4-e7', cat: 'v4-etude', kind: 'app', level: 2, time: 14, title: 'Racine, puissance et inverse composés', ref: 'type manuel, dérivée de g(ax+b)',
      intro: L`Pour chaque fonction : dérivée, sens de variation, extremum. Rappel : la dérivée de $x\mapsto g(ax+b)$ est $x\mapsto a\,g'(ax+b)$.`,
      qs: [
        { q: L`a) $f(x)=\sqrt{8-2x}$ sur $]-\infty;4]$.`, ans: [fn('-1/sqrt(8-2x)', "f'(x) =", [-4, 3.8], [{ v: '1/(2sqrt(8-2x))', m: L`Tu as oublié de multiplier par $a=-2$, la dérivée de ce qui est sous la racine.` }]), choice('f est', [L`décroissante sur $]-\infty;4]$`, L`croissante sur $]-\infty;4]$`, 'décroissante puis croissante'], 0), num('minimum =', '0')],
          sol: D(L`
          # Où est-elle définie ? dérivable ?
          $8-2x\geq0\iff x\leq4$. Elle est dérivable quand $8-2x>0$, donc sur $]-\infty;4[$.
          # Dériver
          Ici $g(X)=\sqrt X$, $g'(X)=\dfrac1{2\sqrt X}$, $a=-2$ et $b=8$ :
          $f'(x)=-2\times\dfrac1{2\sqrt{8-2x}}=\dfrac{-1}{\sqrt{8-2x}}$.
          # Conclure
          Une racine est positive, donc $f'(x)<0$ sur $]-\infty;4[$ : $f$ est strictement décroissante. Son minimum est atteint à la borne $x=4$ : $f(4)=\sqrt0=0$.
          ? C'est logique : quand $x$ augmente, $8-2x$ diminue, donc sa racine aussi.`) },
        { q: L`b) $g(x)=(3x-6)^4$ sur $\mathbb R$.`, ans: [fn('12(3x-6)^3', "g'(x) =", null, [{ v: '4(3x-6)^3', m: L`Il manque le facteur $a=3$ : la dérivée de $(3x-6)^4$ est $3\times4(3x-6)^3$.` }]), tab('Variations de g', L`-\infty|2|+\infty`, 'var', 'du', 'g'), num('minimum =', '0')],
          sol: D(L`
          # Dériver
          Avec $X\mapsto X^4$, de dérivée $4X^3$, et $a=3$ : $g'(x)=3\times4(3x-6)^3=12(3x-6)^3$.
          # Signe
          Un cube a **le même signe** que le nombre de départ : $(3x-6)^3$ a le signe de $3x-6$, négatif avant 2, positif après.
          ${TV(L`-\infty|2|+\infty`, [[L`g'(x)`, '- 0 +'], ['var', 'g', '~d~0~u~']])}
          Minimum : $g(2)=0^4=0$.
          ~ $g(x)$ est une puissance paire, donc toujours $\geq0$ : le minimum 0 est normal.`) },
        { q: L`c) $h(x)=\dfrac{12}{x^2+3}$ sur $\mathbb R$.`, ans: [fn('-24x/(x^2+3)^2', "h'(x) ="), tab('Variations de h', L`-\infty|0|+\infty`, 'var', 'ud', 'h'), num('maximum =', '4')],
          sol: D(L`
          # Dériver l'inverse
          $\left(\dfrac1v\right)'=-\dfrac{v'}{v^2}$ avec $v=x^2+3$ et $v'=2x$ : $h'(x)=12\times\dfrac{-2x}{(x^2+3)^2}=\dfrac{-24x}{(x^2+3)^2}$.
          # Signe
          Le dénominateur est positif : $h'(x)$ a le signe de $-24x$, positif pour $x<0$, négatif pour $x>0$.
          ${TV(L`-\infty|0|+\infty`, [[L`h'(x)`, '+ 0 -'], ['var', 'h', '~u~4~d~']])}
          Maximum : $h(0)=\dfrac{12}3=4$.
          ! $-24x$ est positif quand $x$ est négatif. Teste avec $x=-1$ : $-24\times(-1)=24>0$.`) },
      ],
    },

    // ================================================================== LECTURE GRAPHIQUE
    {
      id: 'v4-g1', cat: 'v4-lect', kind: 'app', level: 1, time: 12, title: 'De la courbe de f au tableau', ref: 'type manuel ex. 139',
      intro: L`Voici la courbe d'une fonction $f$ définie et dérivable sur $[-3\,;5]$. Les tangentes en $A(-1;4)$ et $C(3;-4)$ sont horizontales. La droite orange est la tangente en $B(1;0)$.` +
        FIG({ v: [-4, 6, -5.4, 5.4], f: [{ e: '(x^3-3x^2-9x+11)/4', d: [-3, 5], c: '#0f766e' }], l: [[-0.6, 4.8, 2.7, -5.1], [-2.2, 4, 0.2, 4, '#98a2b3', 1], [1.8, -4, 4.2, -4, '#98a2b3', 1]], p: [[-1, 4, 'A', -14, -8], [1, 0, 'B', 8, -8], [3, -4, 'C', -4, 20], [-3, -4], [5, 4]], alt: 'Courbe de f sur [-3;5], maximum local 4 en -1, minimum local -4 en 3' }),
      qs: [
        { q: L`Lire $f'(-1)$, $f'(3)$ et $f'(1)$.`, ans: [num("f'(-1) =", '0'), num("f'(3) =", '0'), num("f'(1) =", '-3')],
          hints: [L`$f'(a)$ est la **pente** de la tangente au point d'abscisse $a$.`, L`Sur la droite orange, quand on avance de 1 vers la droite, de combien descend-on ?`],
          sol: D(L`
          # Tangentes horizontales
          Une droite horizontale a une pente nulle : $f'(-1)=0$ et $f'(3)=0$.
          # Pente de la droite orange
          Elle passe par $B(1;0)$ et par $(2;-3)$. Pente $=\dfrac{\text{variation de }y}{\text{variation de }x}=\dfrac{-3-0}{2-1}=-3$, donc $f'(1)=-3$.
          ! $f(1)$ et $f'(1)$ sont deux choses différentes : $f(1)=0$ est la **hauteur** du point, $f'(1)=-3$ est la **pente** de la tangente.`) },
        { q: L`Dresser le tableau de signes de $f'$ et le tableau de variations de $f$ sur $[-3;5]$.`, ans: [tab("Signe de f'(x)", '-3|-1|3|5', 'sign', '+-+'), tab('Variations de f', '-3|-1|3|5', 'var', 'udu')],
          sol: D(L`
          # Lire les variations
          La courbe monte sur $[-3;-1]$, descend sur $[-1;3]$, remonte sur $[3;5]$.
          # Traduire en signe de $f'$
          ${TV('-3|-1|3|5', [[L`f'(x)`, '+ 0 - 0 +'], ['var', 'f', '-4~u~4~d~-4~u~4']])}
          ? D'habitude on va du signe de $f'$ vers les variations. Ici, on lit les variations, et on en déduit le signe : la courbe monte ⟹ $f'\geq0$.
          ! Le signe de $f'$ n'a rien à voir avec la position par rapport à l'axe des abscisses (ça, c'est le signe de $f$).`) },
        { q: L`Maximum et minimum de $f$ sur $[-3;5]$, et valeurs où ils sont atteints.`, ans: [num('maximum =', '4'), set('atteint en x ∈', ['-1', '5']), num('minimum =', '-4'), set('atteint en x ∈', ['-3', '3'])],
          sol: D(L`
          # Regarder le point le plus haut et le plus bas
          La plus grande hauteur est $4$, atteinte en $A$ ($x=-1$) **et** au bout de la courbe ($x=5$).
          La plus petite est $-4$, atteinte en $C$ ($x=3$) **et** au départ ($x=-3$).
          ! Un extremum peut être atteint plusieurs fois : donne toutes les valeurs de $x$.`) },
        { q: L`Nombre de solutions dans $[-3;5]$ des équations $f(x)=2$, $f(x)=-4$ et $f(x)=5$.`, ans: [num('f(x) = 2 :', '3'), num('f(x) = -4 :', '2'), num('f(x) = 5 :', '0')],
          hints: [L`Trace (ou imagine) la droite horizontale $y=2$ et compte les points d'intersection avec la courbe.`],
          sol: D(L`
          # Droite horizontale $y=k$
          • $y=2$ coupe la courbe une fois pendant chaque montée et une fois pendant la descente : **3** solutions.
          • $y=-4$ touche la courbe seulement en $x=-3$ et $x=3$ : **2** solutions.
          • $y=5$ passe au-dessus du maximum 4 : **0** solution.
          ? Sur chaque intervalle où $f$ est strictement monotone, une valeur est prise au plus une fois. On compte donc flèche par flèche.`) },
        { q: L`Donner l'équation réduite de la tangente en $B$.`, ans: [line('-3x+3')],
          sol: D(L`
          # Utiliser la formule
          $y=f'(1)(x-1)+f(1)=-3(x-1)+0=-3x+3$.
          ~ L'ordonnée à l'origine est 3 : la droite orange coupe bien l'axe vertical en 3.`) },
      ],
    },
    {
      id: 'v4-g2', cat: 'v4-lect', kind: 'app', level: 2, time: 10, title: 'On donne la courbe de f′ (pas de f !)', ref: 'type manuel, lecture de f′',
      intro: L`⚠️ La courbe ci-dessous est celle de la **dérivée** $f'$ d'une fonction $f$ définie sur $[-4\,;5]$.` +
        FIG({ v: [-5, 6, -4, 8], f: [{ e: '(x+2)(x-3)/2', d: [-4, 5], c: '#c2410c' }], p: [[-2, 0], [3, 0], [0, -3]], t: [[-2.9, 6.4, 'courbe de f ′', '#c2410c']], alt: "Courbe de f', parabole qui s'annule en -2 et 3" }),
      qs: [
        { q: L`Lire $f'(0)$, puis résoudre $f'(x)=0$.`, ans: [num("f'(0) =", '-3'), set('x ∈', ['-2', '3'])],
          sol: D(L`
          # Lire sur la courbe de $f'$
          En $x=0$, la courbe est à la hauteur $-3$ : $f'(0)=-3$.
          $f'(x)=0$ là où la courbe coupe l'axe des abscisses : $x=-2$ et $x=3$.`) },
        { q: L`Signe de $f'$, puis variations de $f$ sur $[-4;5]$.`, ans: [tab("Signe de f'(x)", '-4|-2|3|5', 'sign', '+-+'), tab('Variations de f', '-4|-2|3|5', 'var', 'udu')],
          sol: D(L`
          # Signe : au-dessus ou en dessous de l'axe ?
          La courbe de $f'$ est au-dessus de l'axe sur $[-4;-2[$, en dessous sur $]-2;3[$, au-dessus sur $]3;5]$.
          # Variations de $f$
          ${TV('-4|-2|3|5', [[L`f'(x)`, '+ 0 - 0 +'], ['var', 'f', '~u~~d~~u~']])}
          ! On regarde le **signe** de $f'$ (au-dessus / en dessous), pas si la courbe de $f'$ monte ou descend. C'est LE piège de ce type d'exercice.`) },
        { q: L`En quelle abscisse $f$ admet-elle un maximum local ? un minimum local ?`, ans: [num('maximum local en x =', '-2'), num('minimum local en x =', '3')],
          sol: D(L`
          # Regarder comment $f'$ change de signe
          • En $-2$, $f'$ passe de $+$ à $-$ : $f$ monte puis descend, **maximum local**.
          • En $3$, $f'$ passe de $-$ à $+$ : $f$ descend puis monte, **minimum local**.`) },
        { q: L`Vrai ou faux : « $f$ est croissante sur $[1;3]$, car la courbe monte sur cet intervalle. »`, ans: [vf(false)],
          sol: D(L`
          # Attention à la courbe que l'on regarde
          **Faux.** Sur $[1;3]$, c'est la courbe de $f'$ qui monte. Mais $f'(x)\leq0$ sur cet intervalle, donc $f$ est **décroissante**.
          ? $f'$ qui monte en restant négative veut dire : $f$ descend de moins en moins vite.`) },
        { q: L`On sait que $f(0)=2$. Comparer $f(1)$ et $f(2)$, puis donner la tangente à la courbe de $f$ en $x=0$.`, ans: [choice('', [L`$f(1)>f(2)$`, L`$f(1)<f(2)$`, L`$f(1)=f(2)$`], 0), line('-3x+2')],
          sol: D(L`
          # Comparer sans calculer
          $f$ est strictement décroissante sur $[-2;3]$, et $1<2$ : donc $f(1)>f(2)$ (une fonction décroissante inverse l'ordre).
          # Tangente en 0
          $y=f'(0)(x-0)+f(0)=-3x+2$.`) },
      ],
    },

    // ================================================================== EXTREMUMS ET ENCADREMENTS
    {
      id: 'v4-x1', cat: 'v4-extr', kind: 'app', level: 2, time: 12, title: 'Fonction bicarrée : 3 extremums', ref: 'type manuel ex. 95',
      intro: L`$f(x)=x^4-8x^2+10$ sur $\mathbb R$.`,
      qs: [
        { q: L`Calculer et factoriser $f'(x)$.`, ans: [fx('4x(x-2)(x+2)')], sol: D(L`
          # Dériver
          $f'(x)=4x^3-8\times2x=4x^3-16x$.
          # Factoriser en deux temps
          Facteur commun $4x$ : $f'(x)=4x(x^2-4)$. Puis $x^2-4=x^2-2^2=(x-2)(x+2)$.
          Donc $f'(x)=4x(x-2)(x+2)$.
          ! Ne divise pas par $x$ : tu perdrais la racine $x=0$, donc un extremum.`) },
        { q: L`Tableaux de signes et de variations.`,
          ans: [tab("Signe de f'(x)", L`-\infty|-2|0|2|+\infty`, 'sign', '-+-+'), tab('Variations de f', L`-\infty|-2|0|2|+\infty`, 'var', 'dudu')],
          sol: D(L`
          # Trois facteurs, trois lignes
          ${TV(L`-\infty|-2|0|2|+\infty`, [['4x', '- | - 0 + | +'], ['x-2', '- | - | - 0 +'], ['x+2', '- 0 + | + | +'], [L`f'(x)`, '- 0 + 0 - 0 +'], ['var', 'f', '~d~-6~u~10~d~-6~u~']])}
          # Règle des signes
          On compte les « moins » dans chaque colonne : 3 moins → $-$ ; 2 moins → $+$ ; 1 moins → $-$ ; 0 moins → $+$.
          ~ $f(-x)=f(x)$ : la courbe est symétrique par rapport à l'axe vertical, et le tableau aussi ✓`) },
        { q: L`Valeurs des extremums locaux, puis min et max de $f$ sur $[-3;3]$.`,
          ans: [num('f(-2) = f(2) =', '-6'), num('f(0) =', '10'), num('min sur [-3;3] =', '-6'), num('max sur [-3;3] =', '19')],
          sol: D(L`
          # Calculer
          $f(2)=2^4-8\times2^2+10=16-32+10=-6$, et $f(-2)=-6$ aussi (puissances paires). $f(0)=10$.
          # Ajouter les bornes de $[-3;3]$
          $f(3)=f(-3)=81-72+10=19$.
          Sur $[-3;3]$ : minimum $-6$ (en $-2$ et 2), maximum $19$ (en $-3$ et 3).
          ! $10$ est un maximum local, mais les bornes donnent plus : $19>10$.`) },
        { q: L`Calculer $f(7)$.`, ans: [num('f(7) =', '2019')], sol: D(L`
          # Puissances à la main
          $7^2=49$, $7^4=49^2=(50-1)^2=2500-100+1=2401$ et $8\times49=392$.
          $f(7)=2401-392+10=2019$.`) },
      ],
    },
    {
      id: 'v4-x2', cat: 'v4-extr', kind: 'app', level: 2, time: 14, title: 'Encadrer une fonction', ref: 'type manuel ex. 92, 96, 97',
      intro: L`Déterminer les extremums pour encadrer chaque fonction.`,
      qs: [
        { q: L`a) $f(x)=3\sqrt x-x\sqrt x$ sur $[0;+\infty[$ : dérivée sur $]0;+\infty[$, variations, maximum.`,
          ans: [fn('(3-3x)/(2sqrt(x))', "f'(x) =", [0.2, 5]), tab('Variations de f', L`0|1|+\infty`, 'var', 'ud'), num('maximum =', '2')],
          hints: [L`$(x\sqrt x)'=\sqrt x+x\times\dfrac{1}{2\sqrt x}=\dfrac32\sqrt x$.`],
          sol: D(L`
          # Dériver $x\sqrt x$ (produit)
          $(x\sqrt x)'=1\times\sqrt x+x\times\dfrac1{2\sqrt x}$. Or $\dfrac{x}{\sqrt x}=\sqrt x$, donc c'est $\sqrt x+\dfrac{\sqrt x}2=\dfrac32\sqrt x$.
          # Dériver $f$ et réduire
          $f'(x)=\dfrac3{2\sqrt x}-\dfrac32\sqrt x=\dfrac{3}{2\sqrt x}-\dfrac{3\sqrt x\times\sqrt x}{2\sqrt x}=\dfrac{3-3x}{2\sqrt x}$.
          # Signe et variations
          $2\sqrt x>0$ : $f'(x)$ a le signe de $3-3x=3(1-x)$, positif avant 1, négatif après.
          ${TV(L`0|1|+\infty`, [[L`f'(x)`, 'B + 0 - .'], ['var', 'f', '0~u~2~d~']])}
          $f(1)=3-1=2$, donc $f(x)\leq2$ pour tout $x\geq0$.`) },
        { q: L`b) $g(x)=x^3-3x$ sur $[-2;3]$ : encadrer $g(x)$.`,
          ans: [tab('Variations de g', L`-2|-1|1|3`, 'var', 'udu', 'g'), num('min =', '-2'), num('max =', '18')],
          sol: D(L`
          # Dérivée factorisée
          $g'(x)=3x^2-3=3(x^2-1)=3(x-1)(x+1)$ : positif à l'extérieur de $-1$ et $1$.
          # Tableau avec toutes les valeurs
          $g(-2)=-8+6=-2$ ; $g(-1)=-1+3=2$ ; $g(1)=1-3=-2$ ; $g(3)=27-9=18$.
          ${TV('-2|-1|1|3', [[L`g'(x)`, '+ 0 - 0 +'], ['var', 'g', '-2~u~2~d~-2~u~18']])}
          # Encadrer
          La plus petite valeur est $-2$, la plus grande est $18$.
          > « Pour tout $x\in[-2;3]$, $-2\leq g(x)\leq18$. »`) },
        { q: L`c) $k(x)=\dfrac{x}{x^2+4}$ sur $\mathbb R$ : encadrer $k(x)$.`,
          ans: [fn('(4-x^2)/(x^2+4)^2', "k'(x) ="), num('min =', '-1/4'), num('max =', '1/4')],
          sol: D(L`
          # Dériver le quotient
          $k'(x)=\dfrac{1\times(x^2+4)-x\times2x}{(x^2+4)^2}=\dfrac{4-x^2}{(x^2+4)^2}=\dfrac{(2-x)(2+x)}{(x^2+4)^2}$.
          # Variations
          ${TV(L`-\infty|-2|2|+\infty`, [[L`k'(x)`, '- 0 + 0 -'], ['var', 'k', L`~d~-\frac14~u~\frac14~d~`]])}
          $k(2)=\dfrac2{4+4}=\dfrac14$ et $k(-2)=-\dfrac14$.
          # Justifier que ce sont bien les extremums sur tout $\mathbb R$
          Pour $x<0$, $k(x)<0$, et $k$ descend jusqu'à $-\dfrac14$ puis remonte : minimum $-\dfrac14$. Pour $x>0$, $k(x)>0$ et le plus haut est $\dfrac14$.
          > « Pour tout réel $x$, $-\dfrac14\leq k(x)\leq\dfrac14$. »`) },
      ],
    },

    // ================================================================== AUTOMATISMES
    {
      id: 'v4-a1', cat: 'v4-auto', kind: 'app', level: 1, time: 30, title: 'QCM d\'automatismes (13 questions)', ref: 'type manuel ex. 136, le jour du bac',
      intro: L`Une seule bonne réponse par question. Au bac, il n'y a pas de points négatifs : réponds toujours.`,
      qs: [
        { q: L`Parmi ces nombres, un seul est **plus petit** que $3\sqrt2$. Lequel ?`, ans: [choice('', [L`$4{,}2$`, L`$\sqrt{19}$`, L`$450\,\%$`, L`$\dfrac{13}3$`], 0)], sol: D(L`
          # Comparer des carrés
          $(3\sqrt2)^2=9\times2=18$, donc $3\sqrt2=\sqrt{18}$.
          • $4{,}2^2=17{,}64<18$ : $4{,}2$ est plus petit ✓
          • $\sqrt{19}>\sqrt{18}$ ; $450\,\%=4{,}5$ et $4{,}5^2=20{,}25>18$ ; $\left(\dfrac{13}3\right)^2=\dfrac{169}9\approx18{,}8>18$.
          ? Pour des nombres positifs, comparer les carrés revient à comparer les nombres (la fonction carré est croissante sur $[0;+\infty[$).`) },
        { q: L`Un sac contient 2 jetons « A », 2 jetons « E », et 4 jetons de chacune des lettres « B », « C », « D ». On tire un jeton. Probabilité d'obtenir une voyelle ?`, ans: [choice('', [L`$\dfrac14$`, L`$\dfrac25$`, L`$\dfrac13$`, L`$\dfrac18$`], 0)], sol: D(L`
          # Compter les jetons, pas les lettres
          Voyelles : $2+2=4$. Total : $4+3\times4=16$.
          $p=\dfrac{4}{16}=\dfrac14$.
          ! $\dfrac25$ serait « 2 lettres sur 5 » : faux, car les lettres n'ont pas toutes le même nombre de jetons.`) },
        { q: L`Voici la courbe d'une fonction $f$. Quelle affirmation est vraie ?` + FIG({ v: [-3, 3, -4, 4], w: 260, f: [{ e: 'x^3-3x' }], p: [[-1, 2], [1, -2]], alt: 'Courbe de x^3-3x' }), ans: [choice('', ['1 a trois antécédents par f', '3 n\'a aucun antécédent par f', '2 a pour image −1 par f', '0 a un seul antécédent par f'], 0)], sol: D(L`
          # Vocabulaire
          L'**image** se lit verticalement (on part de $x$), les **antécédents** se lisent horizontalement (on part de $y$).
          # Vérifier chaque phrase
          • La droite $y=1$ coupe la courbe 3 fois : 1 a trois antécédents ✓
          • La droite $y=3$ coupe la courbe une fois (à droite) : faux.
          • L'image de 2 est $f(2)=2$, pas $-1$ : faux. • La courbe coupe l'axe 3 fois, donc 0 a trois antécédents : faux.`) },
        { q: L`Une série prend les valeurs 1, 2, 3, 4, 5 avec les effectifs 4, 6, 5, 3, 2. Quels nombres utiliser pour son diagramme en boîte ?`, ans: [choice('', [L`$Q_1=2$, médiane $=2{,}5$, $Q_3=3$`, L`$Q_1=2$, médiane $=3$, $Q_3=4$`, L`$Q_1=1$, médiane $=3$, $Q_3=5$`, L`$Q_1=1$, médiane $=2$, $Q_3=3$`], 0)], sol: D(L`
          # Effectifs cumulés
          $4$ ; $10$ ; $15$ ; $18$ ; $20$. L'effectif total est $20$.
          # Médiane
          20 valeurs : moyenne de la 10ᵉ (qui vaut 2) et de la 11ᵉ (qui vaut 3), donc $2{,}5$.
          # Quartiles
          $Q_1$ : $\dfrac{20}4=5$, donc la 5ᵉ valeur, qui vaut 2. $Q_3$ : $\dfrac34\times20=15$, donc la 15ᵉ valeur, qui vaut 3.`) },
        { q: L`Un pavé droit a pour dimensions 1, 2 et 2. Quelle est la longueur de sa grande diagonale ?`, ans: [choice('', [L`$3$`, L`$\sqrt5$`, L`$5$`, L`$2\sqrt2$`], 0)], sol: D(L`
          # Pythagore deux fois
          Diagonale de la base $1\times2$ : $d^2=1^2+2^2=5$.
          Grande diagonale : $D^2=d^2+2^2=5+4=9$, donc $D=3$.
          ? En général $D=\sqrt{a^2+b^2+c^2}$. Pour un cube de côté 1, on trouve $\sqrt3$.`) },
        { q: L`Un lycée compte 240 externes et 360 demi-pensionnaires. Quelle est la proportion de demi-pensionnaires ?`, ans: [choice('', [L`$60\,\%$`, L`$40\,\%$`, L`$36\,\%$`, L`$66\,\%$`], 0)], sol: D(L`
          # Partie ÷ tout
          Total : $240+360=600$. Proportion : $\dfrac{360}{600}=\dfrac{6}{10}=60\,\%$.
          ! On divise par le **total**, pas par l'autre groupe.`) },
        { q: L`Dans un arbre : $P(A)=0{,}6$, $P_A(S)=0{,}5$ et, si $A$ n'est pas réalisé, $P_{\overline A}(\overline S)=0{,}2$. Que vaut $P(S)$ ?`, ans: [choice('', [L`$0{,}62$`, L`$0{,}38$`, L`$1{,}3$`, L`$0{,}3$`], 0)], sol: D(L`
          # Compléter l'arbre
          $P(\overline A)=1-0{,}6=0{,}4$ et $P_{\overline A}(S)=1-0{,}2=0{,}8$.
          # Additionner les deux chemins qui mènent à $S$
          $P(S)=0{,}6\times0{,}5+0{,}4\times0{,}8=0{,}30+0{,}32=0{,}62$.
          ! Une probabilité ne dépasse jamais 1 : $1{,}3$ est impossible.`) },
        { q: L`La solution de l'équation $\dfrac2x-\dfrac45=0$ est…`, ans: [choice('', [L`$\dfrac52$`, L`$\dfrac25$`, L`$\dfrac85$`, L`$-\dfrac52$`], 0)], sol: D(L`
          # Isoler, puis produit en croix
          $\dfrac2x=\dfrac45\iff4x=2\times5\iff x=\dfrac{10}4=\dfrac52$.
          ~ $\dfrac{2}{5/2}=2\times\dfrac25=\dfrac45$ ✓`) },
        { q: L`Soit $E=(3x-1)(9x-3)$. On peut affirmer que…`, ans: [choice('', [L`$E$ est positif ou nul, et s'annule en $\dfrac13$`, L`$E$ est strictement positif`, L`$E$ est négatif entre $\dfrac13$ et $3$`, L`$E$ s'annule en deux valeurs`], 0)], sol: D(L`
          # Voir le carré caché
          $9x-3=3(3x-1)$, donc $E=3(3x-1)^2$.
          Un carré est toujours $\geq0$ : $E\geq0$, et $E=0\iff3x-1=0\iff x=\dfrac13$.`) },
        { q: L`Une appli avait 80 000 utilisateurs. Ce nombre baisse de 15 %. Combien en reste-t-il ?`, ans: [choice('', [L`$68\,000$`, L`$65\,000$`, L`$12\,000$`, L`$79\,985$`], 0)], sol: D(L`
          # Coefficient multiplicateur
          Baisser de 15 %, c'est multiplier par $1-0{,}15=0{,}85$.
          $80\,000\times0{,}85=68\,000$.
          ~ De tête : 10 % de 80 000 font 8 000, 5 % font 4 000, donc la baisse est de 12 000 ✓`) },
        { q: L`Sur une droite graduée, entre quels entiers se trouve le point d'abscisse $-\dfrac73$ ?`, ans: [choice('', [L`entre $-3$ et $-2$`, L`entre $-2$ et $-1$`, L`entre $-4$ et $-3$`, L`entre $2$ et $3$`], 0)], sol: D(L`
          # Encadrer la fraction
          $\dfrac73=2+\dfrac13\approx2{,}33$, donc $-\dfrac73\approx-2{,}33$, qui est entre $-3$ et $-2$.
          ! Chez les négatifs, l'ordre s'inverse : $-2{,}33$ est à **gauche** de $-2$.`) },
        { q: L`La courbe d'équation $y=\dfrac{x^2+3x-1}{x^2+2}$ passe par un seul point d'ordonnée 1. Lequel ?`, ans: [choice('', [L`$(1\,;1)$`, L`$(1\,;3)$`, L`$(-1\,;1)$`, L`$(3\,;1)$`], 0)], sol: D(L`
          # Résoudre $y=1$
          $x^2+2\neq0$, donc $\dfrac{x^2+3x-1}{x^2+2}=1\iff x^2+3x-1=x^2+2\iff3x=3\iff x=1$.
          Le point est $(1;1)$.
          ? Autre méthode pour un QCM : calculer l'image de chaque abscisse proposée. $f(1)=\dfrac{1+3-1}{1+2}=\dfrac33=1$ ✓`) },
        { q: L`On sait que $f'(x)=-2(x-1)(x-4)$ pour tout réel $x$. Alors $f$ est croissante sur…`, ans: [choice('', [L`$[1\,;4]$`, L`$]-\infty\,;1]$`, L`$[4\,;+\infty[$`, L`$\mathbb R$`], 0)], sol: D(L`
          # Signe de $f'$
          Trinôme de racines 1 et 4, avec $a=-2<0$ : il est positif **entre** les racines.
          $f'\geq0$ sur $[1;4]$, donc $f$ est croissante sur $[1;4]$.`) },
      ],
    },

    // ================================================================== VRAI / FAUX
    {
      id: 'v4-vf1', cat: 'v4-vf', kind: 'app', level: 1, time: 6, title: 'Vrai / Faux : dérivée et variations', ref: 'type manuel ex. 74 à 76, 81, 93',
      intro: L`Justifier chaque réponse (preuve ou contre-exemple).`,
      qs: [
        { q: L`Si $f'(x)>0$ pour tout $x$ d'un intervalle $I$, alors $f$ est strictement croissante sur $I$.`, ans: [vf(true)], sol: D(L`
          # C'est le théorème du cours
          **Vrai.** Toutes les tangentes montent, donc la courbe monte.
          ! Le mot **intervalle** compte : sur une réunion comme $]-\infty;0[\cup]0;+\infty[$, ce serait faux.`) },
        { q: L`Si $f'(a)=0$, alors $f$ admet un extremum local en $a$.`, ans: [vf(false)], sol: D(L`
          # Chercher un contre-exemple
          **Faux.** $f(x)=x^3$ : $f'(x)=3x^2$, donc $f'(0)=0$. Mais $f'(x)\geq0$ partout, donc $f$ est croissante et n'a pas d'extremum en 0.
          ? Il faut que $f'$ s'annule **en changeant de signe**.`) },
        { q: L`Si $f$ est dérivable sur $]a;b[$ et admet un maximum local en $c\in\,]a;b[$, alors $f'(c)=0$.`, ans: [vf(true)], sol: D(L`
          # Sens direct du théorème
          **Vrai.** Au sommet d'une bosse, la tangente est horizontale : sa pente $f'(c)$ est nulle.
          ! La réciproque est fausse (question précédente). Et à une **borne**, le maximum peut exister sans que $f'$ s'annule.`) },
        { q: L`$f(x)=\dfrac{5x-12}{x^2+1}$ est décroissante sur $[0;5]$.`, ans: [vf(false)],
          sol: D(L`
          # Calculer $f'$
          $f'(x)=\dfrac{5(x^2+1)-(5x-12)\times2x}{(x^2+1)^2}=\dfrac{5x^2+5-10x^2+24x}{(x^2+1)^2}=\dfrac{-5x^2+24x+5}{(x^2+1)^2}$.
          # Factoriser le numérateur
          $\Delta=24^2+4\times5\times5=576+100=676=26^2$ ; racines $\dfrac{-24+26}{-10}=-\dfrac15$ et $\dfrac{-24-26}{-10}=5$.
          $a=-5<0$ : positif entre $-\dfrac15$ et $5$, donc $f'\geq0$ sur $[0;5]$. $f$ y est **croissante** : **faux**.
          ~ Deux images suffisaient : $f(0)=-12$ et $f(1)=-\dfrac72$. Comme $f(1)>f(0)$, $f$ n'est pas décroissante.`) },
        { q: L`Si $f'(x)\leq0$ sur $[1;3]$, alors $f(3)\leq f(1)$.`, ans: [vf(true)], sol: D(L`
          # Traduire en variations
          **Vrai.** $f'\leq0$ sur l'intervalle $[1;3]$, donc $f$ y est décroissante. Or $1<3$, donc $f(1)\geq f(3)$.`) },
        { q: L`$x\mapsto x^3-3x$ est croissante sur $\mathbb R$.`, ans: [vf(false)], sol: D(L`
          # Signe de la dérivée
          **Faux.** La dérivée $3x^2-3=3(x-1)(x+1)$ est négative sur $]-1;1[$ : la fonction y est décroissante.
          ~ $f(-1)=2$ et $f(1)=-2$ : elle est bien descendue.`) },
      ],
    },
    {
      id: 'v4-vf2', cat: 'v4-vf', kind: 'app', level: 2, time: 12, title: 'Vrai / Faux : les pièges du chapitre', ref: 'type manuel ex. 74 à 93',
      intro: L`Pour « faux », trouve un contre-exemple précis. Pour « vrai », cite le théorème utilisé.`,
      qs: [
        { q: L`Si $f$ est strictement croissante et dérivable sur $\mathbb R$, alors $f'(x)>0$ pour tout réel $x$.`, ans: [vf(false)], sol: D(L`
          # Contre-exemple
          **Faux.** $f(x)=x^3$ est strictement croissante, mais $f'(0)=0$.
          ? On peut seulement dire $f'(x)\geq0$. Une annulation en un point isolé n'empêche pas la fonction de monter.`) },
        { q: L`Si $f'(x)\geq0$ sur $[0;4]$ et $f(0)=1$, alors $f(x)\geq1$ pour tout $x\in[0;4]$.`, ans: [vf(true)], sol: D(L`
          # Utiliser la croissance
          **Vrai.** $f$ est croissante sur $[0;4]$. Pour $x\geq0$, on a donc $f(x)\geq f(0)=1$.
          ? C'est exactement le raisonnement qui sert à **démontrer une inégalité** avec une fonction auxiliaire.`) },
        { q: L`La fonction $x\mapsto\dfrac1x$ est décroissante sur $]-\infty;0[\cup]0;+\infty[$.`, ans: [vf(false)], sol: D(L`
          # Comparer deux images
          **Faux.** $-1<1$, mais $\dfrac1{-1}=-1<\dfrac11=1$ : l'ordre n'est pas inversé.
          > « $f$ est décroissante sur $]-\infty;0[$ **et** sur $]0;+\infty[$. » (jamais « sur la réunion »)`) },
        { q: L`Le maximum d'une fonction dérivable sur $[a;b]$ est toujours atteint en un point où $f'$ s'annule.`, ans: [vf(false)], sol: D(L`
          # Penser aux bornes
          **Faux.** $f(x)=x$ sur $[0;1]$ : le maximum 1 est atteint à la borne $x=1$, et $f'(1)=1\neq0$.`) },
        { q: L`Un minimum local est toujours plus petit qu'un maximum local.`, ans: [vf(false)], sol: D(L`
          # Contre-exemple surprenant
          **Faux.** $f(x)=x+\dfrac1x$ sur $\mathbb R^*$ : $f'(x)=\dfrac{(x-1)(x+1)}{x^2}$.
          ${TV(L`-\infty|-1|0|1|+\infty`, [[L`f'(x)`, '+ 0 - B - 0 +'], ['var', 'f', '~u~-2~d~B~d~2~u~']])}
          Le maximum local vaut $-2$ et le minimum local vaut $2$ : ici le minimum est plus grand !
          ? « Local » veut dire « seulement dans le voisinage ». On ne peut rien comparer à distance.`) },
        { q: L`Si $f'$ et $g'$ ont le même signe sur $I$, alors $f$ et $g$ ont les mêmes variations sur $I$.`, ans: [vf(true)], sol: D(L`
          # Le signe suffit
          **Vrai.** Les variations ne dépendent que du **signe** de la dérivée, pas de ses valeurs.
          ~ Exemple : $x$ et $2x+7$ ont des dérivées $1$ et $2$ : toutes deux croissantes.`) },
        { q: L`Si $f'(x)=g'(x)$ pour tout $x$ d'un intervalle $I$, alors $f=g$.`, ans: [vf(false)], sol: D(L`
          # Contre-exemple
          **Faux.** $f(x)=x^2$ et $g(x)=x^2+5$ ont la même dérivée $2x$.
          ? Ce qui est vrai : $(f-g)'=0$, donc $f-g$ est **constante** sur $I$. Si en plus $f(a)=g(a)$ en un point, alors $f=g$.`) },
      ],
    },

    // ================================================================== INÉGALITÉS ET POSITIONS RELATIVES
    {
      id: 'v4-i1', cat: 'v4-pos', kind: 'pb', level: 2, time: 12, title: 'Courbe et tangente : qui est au-dessus ?', ref: 'type manuel ex. 104, 108',
      intro: L`$f(x)=x^3+x^2-x-1$ sur $\mathbb R$ et $\mathcal C_f$ sa courbe.`,
      qs: [
        { q: L`Équation de la tangente $T$ à $\mathcal C_f$ au point d'abscisse 1.`, ans: [line('4x-4')], sol: D(L`
          # Calculer $f(1)$ et $f'(1)$
          $f(1)=1+1-1-1=0$. $f'(x)=3x^2+2x-1$, donc $f'(1)=3+2-1=4$.
          # Appliquer la formule
          $y=f'(1)(x-1)+f(1)=4(x-1)+0=4x-4$.`) },
        { q: L`Factoriser $f(x)-(4x-4)$ (on sait que 1 est racine double).`, ans: [fn('(x-1)^2(x+3)', 'f(x) − (4x − 4) =')],
          hints: [L`$f(x)-(4x-4)=x^3+x^2-5x+3$. Cherche $(x-1)^2(x+c)$ et identifie le terme constant.`],
          sol: D(L`
          # Faire la différence
          $f(x)-(4x-4)=x^3+x^2-x-1-4x+4=x^3+x^2-5x+3$.
          # Chercher sous la forme $(x-1)^2(x+c)$
          $(x-1)^2(x+c)=(x^2-2x+1)(x+c)$. Le terme constant est $1\times c=c$, et il doit valoir $3$ : $c=3$.
          # Vérifier en développant
          $(x^2-2x+1)(x+3)=x^3+3x^2-2x^2-6x+x+3=x^3+x^2-5x+3$ ✓
          ? Pourquoi 1 est-il racine **double** ? La courbe et sa tangente se touchent en 1 : même hauteur **et** même pente. La différence et sa dérivée s'annulent toutes les deux en 1.`) },
        { q: L`Position relative de $\mathcal C_f$ et $T$.`,
          ans: [choice('Position', [L`$\mathcal C_f$ au-dessus de $T$ sur $]-3;+\infty[$, en dessous sur $]-\infty;-3[$`, L`$\mathcal C_f$ toujours au-dessus de $T$`, L`$\mathcal C_f$ au-dessus de $T$ sur $]1;+\infty[$ seulement`], 0)],
          sol: D(L`
          # Signe de la différence
          ${TV(L`-\infty|-3|1|+\infty`, [['(x-1)^2', '+ | + 0 +'], ['x+3', '- 0 + | +'], ['f(x)-(4x-4)', '- 0 + 0 +']])}
          # Traduire
          Différence positive : $\mathcal C_f$ au-dessus de $T$. Négative : en dessous.
          > « $\mathcal C_f$ est en dessous de $T$ sur $]-\infty;-3[$, au-dessus sur $]-3;+\infty[$. Elle la coupe en $x=-3$ et la touche en $x=1$. »`) },
      ],
    },
    {
      id: 'v4-i2', cat: 'v4-pos', kind: 'pb', level: 2, time: 14, title: 'Position de deux courbes, fonction auxiliaire', ref: 'type manuel ex. 100, 102, 106',
      intro: L`**Partie A.** $f(x)=x$ et $g(x)=\dfrac{-x^2+2x+1}{x^2+1}$. **Partie B.** $u(x)=2x^3-x^2+2$ et $k(x)=x^2-x-\dfrac2x$ sur $]0;+\infty[$.`,
      qs: [
        { q: L`A. Montrer que $f(x)-g(x)=\dfrac{(x-1)(x+1)^2}{x^2+1}$, puis donner la position des courbes.`,
          ans: [fn('(x-1)(x+1)^2/(x^2+1)', 'f(x) − g(x) ='), choice('Position', [L`$\mathcal C_f$ au-dessus de $\mathcal C_g$ sur $]1;+\infty[$, en dessous sur $]-\infty;1[$ (contact en $-1$)`, L`$\mathcal C_f$ au-dessus de $\mathcal C_g$ sur $]-1;1[$`, L`$\mathcal C_f$ toujours au-dessus`], 0)],
          sol: D(L`
          # Tout mettre sur $x^2+1$
          $f(x)-g(x)=\dfrac{x(x^2+1)-(-x^2+2x+1)}{x^2+1}=\dfrac{x^3+x+x^2-2x-1}{x^2+1}=\dfrac{x^3+x^2-x-1}{x^2+1}$.
          # Factoriser par groupes
          $x^3+x^2-x-1=x^2(x+1)-(x+1)=(x+1)(x^2-1)=(x+1)(x-1)(x+1)=(x-1)(x+1)^2$.
          # Signe
          $x^2+1>0$ et $(x+1)^2\geq0$ : la différence a le signe de $x-1$ (et s'annule aussi en $-1$).
          > « $\mathcal C_f$ est en dessous de $\mathcal C_g$ sur $]-\infty;1[$, avec un contact en $-1$, et au-dessus sur $]1;+\infty[$. »`) },
        { q: L`B. Variations de $u$ sur $[0;+\infty[$ ; minimum.`, ans: [tab('Variations de u', L`0|\frac13|+\infty`, 'var', 'du', 'u'), num('minimum =', '53/27')],
          sol: D(L`
          # Dériver et factoriser
          $u'(x)=6x^2-2x=2x(3x-1)$. Sur $]0;+\infty[$, $2x>0$ : signe de $3x-1$, qui s'annule en $\dfrac13$.
          ${TV(L`0|\frac13|+\infty`, [['3x-1', '. - 0 + .'], [L`u'(x)`, '0 - 0 + .'], ['var', 'u', L`2~d~\frac{53}{27}~u~`]])}
          # Calculer le minimum
          $u\left(\dfrac13\right)=2\times\dfrac1{27}-\dfrac19+2=\dfrac2{27}-\dfrac3{27}+\dfrac{54}{27}=\dfrac{53}{27}$.
          # L'information utile
          Le minimum est strictement positif, donc $u(x)>0$ pour **tout** $x\geq0$.`) },
        { q: L`B. Montrer que $k'(x)=\dfrac{u(x)}{x^2}$ et conclure sur les variations de $k$.`,
          ans: [fn('(2x^3-x^2+2)/x^2', "k'(x) =", [0.3, 4]), choice('Donc k est', ['strictement croissante sur ]0;+∞[', 'strictement décroissante sur ]0;+∞[', 'décroissante puis croissante'], 0)],
          sol: D(L`
          # Dériver $k$
          $\left(-\dfrac2x\right)'=+\dfrac2{x^2}$, donc $k'(x)=2x-1+\dfrac2{x^2}$.
          # Même dénominateur
          $k'(x)=\dfrac{2x\times x^2-x^2+2}{x^2}=\dfrac{2x^3-x^2+2}{x^2}=\dfrac{u(x)}{x^2}$.
          # Conclure grâce à la question précédente
          $u(x)>0$ et $x^2>0$, donc $k'(x)>0$ : $k$ est strictement croissante sur $]0;+\infty[$.
          ? On ne sait pas factoriser $2x^3-x^2+2$. C'est pour ça que l'énoncé fait étudier $u$ d'abord : son minimum donne son signe. C'est la méthode de la **fonction auxiliaire**.`) },
      ],
    },

    // ================================================================== OPTIMISATION
    {
      id: 'v4-o1', cat: 'v4-optim', kind: 'pb', level: 2, time: 12, title: 'Enclos et abonnements', ref: 'type manuel ex. 49 et 84',
      intro: L`**a)** Un enclos rectangulaire est bordé par une rivière ; on dispose de 120 m de clôture pour les 3 autres côtés. On note $x$ la longueur des côtés perpendiculaires à la rivière. **b)** Un magazine a 10 000 abonnés à 50 € par an. Chaque hausse de 1 € fait perdre 50 abonnés. On note $p$ le prix.`,
      qs: [
        { q: L`a) Aire $A(x)$, valeur de $x$ qui la maximise, aire maximale.`, ans: [fn('x(120-2x)', 'A(x) =', [1, 59]), num('x =', '30'), num('aire max (m²) =', '1800')],
          sol: D(L`
          # Exprimer les deux côtés avec $x$
          Les deux côtés perpendiculaires utilisent $2x$ mètres. Il reste $120-2x$ mètres pour le côté parallèle à la rivière.
          Les longueurs sont positives : $x>0$ et $120-2x>0$, donc $x\in]0;60[$.
          # Écrire l'aire
          $A(x)=x(120-2x)=120x-2x^2$.
          # Étudier
          $A'(x)=120-4x$, qui s'annule en $x=30$, positif avant et négatif après.
          ${TV('0|30|60', [[L`A'(x)`, '+ 0 -'], ['var', 'A', '0~u~1800~d~0']])}
          $A(30)=30\times(120-60)=30\times60=1800$.
          > « L'aire est maximale pour $x=30$ m : l'enclos mesure 30 m sur 60 m et son aire est 1 800 m². »`) },
        { q: L`b) Nombre d'abonnés $n(p)$, recette $R(p)$, prix optimal.`,
          ans: [{ label: 'n(p) =', type: 'expr', v: '12500-50p', vars: ['p'], dom: { p: [50, 200] } }, { label: 'R(p) =', type: 'expr', v: '-50p^2+12500p', vars: ['p'], dom: { p: [50, 200] } }, num('prix optimal (€) =', '125'), num('abonnés =', '6250')],
          sol: D(L`
          # Nombre d'abonnés
          La hausse est $p-50$ euros. Chaque euro fait perdre 50 abonnés : $n(p)=10000-50(p-50)=10000-50p+2500=12500-50p$.
          ! Ce n'est pas $10000-50p$ : on compte les euros de **hausse**, à partir de 50 €.
          # Recette = prix × nombre d'abonnés
          $R(p)=p\,(12500-50p)=12500p-50p^2$.
          # Maximum
          $R'(p)=12500-100p=0\iff p=125$ ; $R'$ est positif avant, négatif après : c'est un maximum.
          Abonnés : $n(125)=12500-6250=6250$.
          ~ Recette : $125\times6250=781\,250$ €, au lieu de $50\times10000=500\,000$ € ✓`) },
      ],
    },
    {
      id: 'v4-o2', cat: 'v4-optim', kind: 'pb', level: 2, time: 10, title: 'Quadrilatère inscrit dans un rectangle', ref: 'type manuel ex. 113',
      intro: L`$ABCD$ est un rectangle avec $AB=8$ et $BC=6$. On place $M\in[AB]$, $N\in[BC]$, $P\in[CD]$, $Q\in[DA]$ avec $AM=BN=CP=DQ=x$, $x\in[0;6]$.` +
        Lecons.h.GEO(270, 200, L`<rect x="25" y="22" width="216" height="156" fill="none" stroke="#344054" stroke-width="1.6"/><polygon points="79,178 241,124 187,22 25,76" fill="#ccebe5" stroke="#0f766e" stroke-width="2"/>
          <text x="10" y="192" class="fp">A</text><text x="246" y="192" class="fp">B</text><text x="246" y="18" class="fp">C</text><text x="10" y="18" class="fp">D</text><text x="73" y="195" class="fp">M</text><text x="247" y="128" class="fp">N</text><text x="181" y="16" class="fp">P</text><text x="8" y="80" class="fp">Q</text>
          <text x="46" y="173" class="fp" fill="#c2410c">x</text><text x="229" y="156" class="fp" fill="#c2410c">x</text><text x="211" y="35" class="fp" fill="#c2410c">x</text><text x="31" y="52" class="fp" fill="#c2410c">x</text>`),
      qs: [
        { q: L`Montrer que l'aire de $MNPQ$ vaut $A(x)=2x^2-14x+48$.`, ans: [fn('2x^2-14x+48', 'A(x) =', [0, 6])],
          hints: [L`Enlève à l'aire du rectangle les 4 triangles rectangles des coins (deux à deux identiques).`],
          sol: D(L`
          # L'idée : aire totale moins les 4 coins
          Aire du rectangle : $8\times6=48$.
          # Les triangles en $B$ et en $D$
          $BM=8-x$ et $BN=x$ : aire $\dfrac{x(8-x)}2$. Le triangle en $D$ est identique ($DP=8-x$, $DQ=x$). Ensemble : $x(8-x)$.
          # Les triangles en $A$ et en $C$
          $AM=x$ et $AQ=6-x$ : aire $\dfrac{x(6-x)}2$, deux fois : $x(6-x)$.
          # Assembler
          $A(x)=48-x(8-x)-x(6-x)=48-8x+x^2-6x+x^2=2x^2-14x+48$.`) },
        { q: L`Pour quelle valeur de $x$ l'aire est-elle minimale ? Valeur ?`, ans: [num('x =', '3.5'), num('aire min =', '23.5')],
          sol: D(L`
          # Dériver
          $A'(x)=4x-14$ s'annule en $x=\dfrac{14}4=3{,}5$ ; négatif avant, positif après.
          ${TV('0|3{,}5|6', [[L`A'(x)`, '- 0 +'], ['var', 'A', '48~d~23{,}5~u~36']])}
          # Valeur
          $A(3{,}5)=2\times12{,}25-14\times3{,}5+48=24{,}5-49+48=23{,}5$.
          > « L'aire est minimale pour $x=3{,}5$ et vaut alors $23{,}5$. »`) },
      ],
    },
    {
      id: 'v4-o3', cat: 'v4-optim', kind: 'pb', level: 3, time: 15, title: 'Boîte de 1 L et puissance maximale', ref: 'type manuel ex. 88 et 112',
      intro: L`**a)** Une boîte fermée a une base carrée de côté $x$ dm et un volume de 1 dm³. **b)** Un générateur alimente une résistance $R$ (en ohms) ; la puissance reçue est $P(R)=\dfrac{9R}{(R+0{,}5)^2}$ pour $R>0$.`,
      qs: [
        { q: L`a) Hauteur, surface totale $S(x)$, dimensions qui minimisent la surface.`,
          ans: [fn('1/x^2', 'hauteur =', [0.3, 4]), fn('2x^2+4/x', 'S(x) =', [0.3, 4]), num('x =', '1'), num('S min (dm²) =', '6')],
          sol: D(L`
          # Trouver la hauteur avec le volume
          Volume $=$ base $\times$ hauteur : $x^2h=1$, donc $h=\dfrac1{x^2}$.
          # Compter les 6 faces
          2 carrés ($x^2$ chacun) et 4 rectangles ($x\times h$ chacun) : $S(x)=2x^2+4x\times\dfrac1{x^2}=2x^2+\dfrac4x$.
          # Dériver et réduire
          $S'(x)=4x-\dfrac4{x^2}=\dfrac{4x^3-4}{x^2}=\dfrac{4(x^3-1)}{x^2}$.
          # Signe
          $x^2>0$, et $x^3>1\iff x>1$ (la fonction cube est croissante) : $S'$ est négatif avant 1, positif après.
          ${TV(L`0|1|+\infty`, [[L`S'(x)`, 'B - 0 + .'], ['var', 'S', 'B~d~6~u~']])}
          $S(1)=2+4=6$ dm² et $h=1$ : la boîte la plus économique est un **cube** de côté 1 dm.`) },
        { q: L`b) Calculer $P'(R)$ et la puissance maximale.`,
          ans: [{ label: "P'(R) =", type: 'expr', v: '9(0.5-R)/(R+0.5)^3', vars: ['R'], dom: { R: [0.1, 4] } }, num('R =', '0.5'), num('P max (W) =', '4.5')],
          sol: D(L`
          # Poser $u$ et $v$
          $u=9R$, $u'=9$ ; $v=(R+0{,}5)^2$, $v'=2(R+0{,}5)$ (dérivée de $(ax+b)^2$).
          # Factoriser par $(R+0{,}5)$ avant de simplifier
          $P'(R)=\dfrac{9(R+0{,}5)^2-9R\times2(R+0{,}5)}{(R+0{,}5)^4}=\dfrac{9(R+0{,}5)\left[(R+0{,}5)-2R\right]}{(R+0{,}5)^4}=\dfrac{9(0{,}5-R)}{(R+0{,}5)^3}$.
          ! Ne développe pas tout : le facteur commun $(R+0{,}5)$ se simplifie et évite un calcul énorme.
          # Signe
          $R>0$ donc $(R+0{,}5)^3>0$ : signe de $0{,}5-R$, positif puis négatif. Maximum en $R=0{,}5$.
          $P(0{,}5)=\dfrac{9\times0{,}5}{1^2}=4{,}5$ W.`) },
      ],
    },

    // ================================================================== SYNTHÈSE
    {
      id: 'v4-s1', cat: 'v4-synth', kind: 'pb', level: 3, time: 20, title: 'Étude complète + tangente + position', ref: 'type manuel ex. 137',
      intro: L`$f(x)=-2x^3+3x^2+12x+15$ sur $\mathbb R$.`,
      qs: [
        { q: L`Calculer et factoriser $f'(x)$.`, ans: [fx('-6(x-2)(x+1)')], sol: D(L`
          # Dériver
          $f'(x)=-6x^2+6x+12$.
          # Factoriser
          $-6(x^2-x-2)$, avec $\Delta=1+8=9=3^2$ et les racines $\dfrac{1-3}2=-1$ et $\dfrac{1+3}2=2$.
          $f'(x)=-6(x-2)(x+1)$.`) },
        { q: L`Tableau de variations et extremums locaux.`, ans: [tab('Variations de f', L`-\infty|-1|2|+\infty`, 'var', 'dud'), num('min local =', '8'), num('max local =', '35')],
          sol: D(L`
          # Signe : $a=-6<0$, négatif à l'extérieur des racines
          ${TV(L`-\infty|-1|2|+\infty`, [[L`f'(x)`, '- 0 + 0 -'], ['var', 'f', '~d~8~u~35~d~']])}
          # Valeurs
          $f(-1)=2+3-12+15=8$ (attention : $-2\times(-1)^3=+2$). $f(2)=-16+12+24+15=35$.`) },
        { q: L`Tangente $T$ au point d'abscisse 1 ; valeur approchée de $f(1{,}01)$.`, ans: [line('12x+16'), num('f(1,01) ≈', '28.12')],
          sol: D(L`
          # Tangente
          $f(1)=-2+3+12+15=28$ et $f'(1)=-6+6+12=12$ : $y=12(x-1)+28=12x+16$.
          # Approximation
          Près de 1, la courbe et sa tangente sont presque confondues : $f(1{,}01)\approx12\times1{,}01+16=12{,}12+16=28{,}12$.
          ? Plus rapide : $f(1+h)\approx f(1)+f'(1)\times h=28+12\times0{,}01=28{,}12$.`) },
        { q: L`Factoriser $f(x)-(12x+16)$ et en déduire la position de $\mathcal C_f$ par rapport à $T$.`,
          ans: [fn('-(x-1)^2(2x+1)', 'f(x) − (12x+16) ='), choice('Position', [L`au-dessus sur $]-\infty;-\frac12[$, en dessous sur $]-\frac12;+\infty[$`, L`en dessous partout`, L`au-dessus sur $]-\frac12;+\infty[$`], 0)],
          sol: D(L`
          # Différence
          $f(x)-(12x+16)=-2x^3+3x^2-1$.
          # Factoriser par $(x-1)^2$
          On cherche $(x-1)^2(ax+b)=(x^2-2x+1)(ax+b)$. Terme en $x^3$ : $a=-2$. Terme constant : $b=-1$.
          Donc $(x-1)^2(-2x-1)=-(x-1)^2(2x+1)$. En développant : $-(x^2-2x+1)(2x+1)=-(2x^3-3x^2+1)$ ✓
          # Signe
          $(x-1)^2\geq0$ : signe de $-(2x+1)$, positif si $x<-\dfrac12$, négatif si $x>-\dfrac12$.
          > « $\mathcal C_f$ est au-dessus de $T$ sur $]-\infty;-\frac12[$, en dessous sur $]-\frac12;+\infty[$ (avec un contact en $x=1$). »`) },
      ],
    },
    {
      id: 'v4-s2', cat: 'v4-synth', kind: 'pb', calc: true, level: 3, time: 15, title: 'Méthode de Newton : approcher √720', ref: 'type manuel ex. 120',
      intro: L`$f(x)=x^2-720$. On part de $x_0=26$ et on remplace la courbe par sa tangente : $x_{n+1}$ est l'abscisse du point où la tangente en $x_n$ coupe l'axe des abscisses.`,
      qs: [
        { q: L`Équation de la tangente $T_0$ en $x_0=26$, puis $x_1$.`, ans: [line('52x-1396'), num('x₁ =', '349/13')],
          sol: D(L`
          # Tangente en 26
          $f(26)=676-720=-44$ et $f'(x)=2x$, donc $f'(26)=52$.
          $y=52(x-26)-44=52x-1352-44=52x-1396$.
          # Intersection avec l'axe des abscisses
          $y=0\iff x=\dfrac{1396}{52}=\dfrac{349}{13}\approx26{,}846$.
          ? On cherche où la courbe s'annule ($x^2=720$). C'est difficile ; où la **tangente** s'annule, c'est facile, et c'est tout près.`) },
        { q: L`En notant $u=x_n$, montrer que $x_{n+1}=\dfrac{u}{2}+\dfrac{360}{u}$.`, ans: [{ label: 'xₙ₊₁ =', type: 'expr', v: 'u/2+360/u', vars: ['u'], dom: { u: [10, 40] } }],
          sol: D(L`
          # Refaire le calcul avec une lettre
          Tangente en $u$ : $y=2u(x-u)+u^2-720$.
          # Résoudre $y=0$
          $2u(x-u)=720-u^2\iff x-u=\dfrac{720-u^2}{2u}\iff x=u+\dfrac{720}{2u}-\dfrac{u^2}{2u}=u+\dfrac{360}u-\dfrac u2=\dfrac u2+\dfrac{360}u$.`) },
        { q: L`Calculer $x_2$ (4 décimales) et comparer à $\sqrt{720}\approx26{,}8328$.`, ans: [num('x₂ ≈', '26.8328', 1e-4)],
          sol: D(L`
          # À la calculatrice, sans arrondir $x_1$
          $x_2=\dfrac{349}{26}+\dfrac{360\times13}{349}\approx13{,}42308+13{,}40974\approx26{,}8328$.
          Déjà 4 décimales exactes en deux étapes !
          ! Garde la valeur exacte $\dfrac{349}{13}$ (touche Ans) : arrondir trop tôt fausse les dernières décimales.`) },
      ],
    },
  ];

  Lecons.add('ch4', CATS, PROBS);
})();
