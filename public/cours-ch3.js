// Cours — Chapitre 3 « Dérivation » (manuel p. 108 à 136).
// Du point de départ (la pente d'une droite) aux problèmes types du DS, puis « pour aller plus loin ».
(function () {
  const { L, line, num, fx, set, choice, TR } = Lecons.h;
  const { p, h, def, thm, ex, method, warn, tip, table, graph, quiz, go, plus, recap } = Lecons.c;

  Lecons.cours('ch3', [
    // ================================================================== DÉMARRER
    {
      id: 'k3-idee', title: 'Pente d\'une droite : le point de départ', icon: '🧭', tag: 'Démarrer', time: 8,
      sum: L`Rappel indispensable : le coefficient directeur $m=\frac{\Delta y}{\Delta x}$. Toute la dérivation part de là.`,
      blocks: [
        p(L`Toute la dérivation repose sur une idée simple : mesurer **la pente** d'une courbe en un point. Avant cela, il faut être parfaitement à l'aise avec la pente d'une **droite**.`),
        def('Coefficient directeur', L`La droite non verticale qui passe par $A(x_A;y_A)$ et $B(x_B;y_B)$ a pour coefficient directeur
          $$m=\frac{y_B-y_A}{x_B-x_A}=\frac{\Delta y}{\Delta x}.$$
          Son équation réduite est $y=mx+p$ : quand $x$ augmente de 1, $y$ augmente de $m$.`),
        table(['Pente', 'Allure de la droite'], [
          [L`$m>0$`, 'montante ↗'], [L`$m<0$`, 'descendante ↘'], [L`$m=0$`, 'horizontale →'],
        ]),
        ex('Équation d\'une droite par un point', L`Déterminer l'équation de la droite de pente $-2$ qui passe par $A(1;5)$.`,
          L`On écrit $y=-2x+p$. Comme $A$ est sur la droite, ses coordonnées vérifient l'équation : $5=-2\times1+p$, donc $p=7$.<br>Équation : $y=-2x+7$.`),
        h('Et pour une courbe ?'),
        p(L`Une courbe n'a pas une seule pente : elle monte plus ou moins vite selon l'endroit. En chaque point, on peut tracer la droite qui « colle » le mieux à la courbe : la **tangente**. Sa pente s'appellera le **nombre dérivé**.`),
        graph({ kind: 'tangent', f: '0.5x^2', view: [-4, 4, -2, 6], a: { value: 1, min: -3.5, max: 3.5 },
          caption: L`Déplace le point (curseur, ou glisse sur le graphique). La droite orange est la tangente : sa pente est négative à gauche de 0, nulle en 0, positive à droite.` }),
        quiz(L`Quel est le coefficient directeur de la droite qui passe par $A(1;2)$ et $B(3;8)$ ?`, [num('m =', '3')],
          L`$m=\dfrac{8-2}{3-1}=\dfrac62=3$.`, [L`$\Delta y=8-2$ et $\Delta x=3-1$.`]),
        quiz(L`Équation réduite de la droite de pente $-2$ qui passe par $C(2;1)$.`, [line('-2x+5')],
          L`$1=-2\times2+p$ donc $p=5$ : $y=-2x+5$.`, [L`Remplace $x$ et $y$ par les coordonnées de $C$ dans $y=-2x+p$.`]),
        recap([
          L`Pente $m=\dfrac{\Delta y}{\Delta x}$ : de combien monte $y$ quand $x$ avance de 1.`,
          L`Droite $y=mx+p$ : on trouve $p$ en remplaçant par les coordonnées d'un point.`,
          L`Dériver, c'est trouver la pente de la **tangente** à une courbe, point par point.`,
        ]),
      ],
    },

    // ================================================================== NOMBRE DÉRIVÉ
    {
      id: 'k3-nombre-derive', title: 'Taux de variation et nombre dérivé', icon: '🔍', tag: 'Essentiel', time: 15,
      sum: L`La sécante devient tangente quand $h\to0$ : $f'(a)=\lim\limits_{h\to0}\frac{f(a+h)-f(a)}{h}$. Tombe à chaque DS.`,
      blocks: [
        p(L`On prend deux points de la courbe très proches : $A(a;f(a))$ et $M(a+h;f(a+h))$. La droite $(AM)$ s'appelle une **sécante**. Quand $h$ se rapproche de 0, $M$ glisse vers $A$ et la sécante se rapproche de la tangente.`),
        def('Taux de variation', L`Pour $h\neq0$, le taux de variation de $f$ entre $a$ et $a+h$ est
          $$\tau(h)=\frac{f(a+h)-f(a)}{h}.$$
          C'est le coefficient directeur de la sécante $(AM)$.`),
        graph({ kind: 'secant', f: 'x^2', view: [-1.5, 3.5, -1, 9], a: { value: 1, min: -1, max: 2.5 }, h: { value: 1.5, min: -1.5, max: 2 },
          caption: L`Fais glisser $h$ vers 0 : la sécante violette tourne et se confond avec la tangente orange. Le taux $\tau(h)$ se rapproche de $f'(1)=2$.` }),
        def('Nombre dérivé', L`$f$ est **dérivable en $a$** si $\tau(h)$ tend vers un nombre réel quand $h$ tend vers 0. Ce nombre est le **nombre dérivé** de $f$ en $a$ :
          $$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}.$$`),
        method(L`Calculer $f'(a)$ avec la définition`, [
          L`Calculer $f(a+h)$ et $f(a)$.`,
          L`Calculer la différence $f(a+h)-f(a)$ et la **simplifier** : développer, mettre au même dénominateur, ou multiplier par la quantité conjuguée (racines).`,
          L`Diviser par $h$ : le $h$ doit se simplifier. On obtient $\tau(h)$ pour $h\neq0$.`,
          L`Faire tendre $h$ vers 0. Rédaction : « $\lim\limits_{h\to0}\tau(h)=\ldots$, donc $f$ est dérivable en $a$ et $f'(a)=\ldots$ ».`,
        ]),
        ex('Le carré en 3', L`Montrer que $f(x)=x^2$ est dérivable en 3 et calculer $f'(3)$.`,
          L`$f(3+h)-f(3)=(3+h)^2-9=9+6h+h^2-9=6h+h^2$.<br>Pour $h\neq0$ : $\tau(h)=\dfrac{6h+h^2}{h}=6+h$.<br>$\lim\limits_{h\to0}(6+h)=6$, donc $f$ est dérivable en 3 et $f'(3)=6$.`),
        ex('La racine carrée en 4 (quantité conjuguée)', L`Calculer $f'(4)$ pour $f(x)=\sqrt x$.`,
          L`$\tau(h)=\dfrac{\sqrt{4+h}-2}{h}$. On multiplie en haut et en bas par la quantité conjuguée $\sqrt{4+h}+2$ :<br>$\tau(h)=\dfrac{(4+h)-4}{h\left(\sqrt{4+h}+2\right)}=\dfrac{1}{\sqrt{4+h}+2}$.<br>Quand $h\to0$ : $\tau(h)\to\dfrac1{2+2}=\dfrac14$. Donc $f'(4)=\dfrac14$.`),
        ex('L\'inverse en 2 (même dénominateur)', L`Calculer $f'(2)$ pour $f(x)=\dfrac1x$.`,
          L`$f(2+h)-f(2)=\dfrac1{2+h}-\dfrac12=\dfrac{2-(2+h)}{2(2+h)}=\dfrac{-h}{2(2+h)}$.<br>Donc $\tau(h)=\dfrac{-1}{2(2+h)}\to-\dfrac14$ : $f'(2)=-\dfrac14$.`),
        warn(L`On ne remplace **jamais** $h$ par 0 avant d'avoir simplifié : $\dfrac{6h+h^2}{h}$ donnerait « $\dfrac00$ ». On factorise d'abord par $h$, on simplifie, et seulement ensuite on fait $h\to0$.`),
        quiz(L`$f(x)=x^2+x$. Simplifier le taux de variation $\tau(h)$ entre 1 et $1+h$, puis donner $f'(1)$.`,
          [fx('3+h', null, null, 'τ(h) =', ['h']), num("f'(1) =", '3')],
          L`$f(1+h)=(1+h)^2+(1+h)=2+3h+h^2$ et $f(1)=2$. Donc $\tau(h)=\dfrac{3h+h^2}{h}=3+h\to3$.`,
          [L`Développe $(1+h)^2=1+2h+h^2$.`, L`$f(1+h)-f(1)=3h+h^2$.`]),
        quiz(L`$f(x)=x^3$. Simplifier $\tau(h)=\dfrac{f(2+h)-f(2)}{h}$, puis donner $f'(2)$.`,
          [fx('12+6h+h^2', null, null, 'τ(h) =', ['h']), num("f'(2) =", '12')],
          L`$(2+h)^3=8+12h+6h^2+h^3$, donc $f(2+h)-f(2)=12h+6h^2+h^3$ et $\tau(h)=12+6h+h^2\to12$.`,
          [L`$(2+h)^3=(2+h)^2(2+h)=(4+4h+h^2)(2+h)$.`]),
        go(['ds-f1-1', 'ds-s1-1', 'ds-c1-1', 'g4'], 'S\'entraîner : nombre dérivé par la définition'),
        recap([
          L`$\tau(h)=\dfrac{f(a+h)-f(a)}{h}$ = pente de la sécante.`,
          L`$f'(a)=\lim\limits_{h\to0}\tau(h)$ = pente de la tangente.`,
          L`Méthode : calculer, **simplifier par $h$**, puis faire $h\to0$.`,
        ]),
      ],
    },

    // ================================================================== TANGENTE
    {
      id: 'k3-tangente', title: 'Équation de la tangente', icon: '📏', tag: 'Essentiel', time: 12,
      sum: L`$y=f'(a)(x-a)+f(a)$ : la formule qui tombe à **tous** les DS.`,
      blocks: [
        p(L`Si $f$ est dérivable en $a$, la **tangente** à la courbe $\mathcal C_f$ au point $A(a;f(a))$ est la droite qui passe par $A$ et dont le coefficient directeur est $f'(a)$.`),
        thm('Équation de la tangente en a', L`$$y=f'(a)(x-a)+f(a)$$`),
        graph({ kind: 'tangent', f: 'x^3/3-x', view: [-3, 3, -2.5, 2.5], a: { value: 1.6, min: -2.6, max: 2.6 },
          caption: L`Déplace le point. Cherche les deux endroits où la tangente est **horizontale** : c'est là que $f'(a)=0$ (ici en $-1$ et en $1$).` }),
        method('Écrire l\'équation d\'une tangente', [
          L`Calculer $f(a)$.`,
          L`Calculer $f'(x)$ puis $f'(a)$.`,
          L`Remplacer dans $y=f'(a)(x-a)+f(a)$, puis développer pour obtenir la forme $y=mx+p$.`,
        ]),
        ex(L`Tangente à $x^3$ en 1`, L`$f(x)=x^3$. Équation de la tangente $T$ au point d'abscisse 1.`,
          L`$f(1)=1$ ; $f'(x)=3x^2$ donc $f'(1)=3$.<br>$T : y=3(x-1)+1$, soit $y=3x-2$.`),
        tip(L`**Lecture graphique** : $f'(a)$ est la pente de la tangente tracée. On lit deux points de la tangente et on calcule $\dfrac{\Delta y}{\Delta x}$. Une tangente horizontale correspond à $f'(a)=0$.`),
        tip(L`**Un point est-il sur la tangente ?** On remplace $x$ par son abscisse dans l'équation de $T$ et on compare avec son ordonnée.`),
        quiz(L`$f(x)=x^2-3x$. Équation de la tangente au point d'abscisse 2.`, [line('x-4')],
          L`$f(2)=4-6=-2$ ; $f'(x)=2x-3$ donc $f'(2)=1$. $y=1\times(x-2)-2=x-4$.`, [L`$f(2)=-2$ et $f'(2)=1$.`]),
        quiz(L`La tangente à $\mathcal C_f$ en $a$ passe par $A(1;3)$ et $B(3;-1)$. Que vaut $f'(a)$ ?`, [num("f'(a) =", '-2')],
          L`$f'(a)$ est le coefficient directeur de la tangente : $\dfrac{-1-3}{3-1}=-2$.`),
        warn(L`Ne confonds pas $f(a)$ (l'ordonnée du point) et $f'(a)$ (la pente). Garde la parenthèse $(x-a)$ : en $a=-2$, on écrit $(x+2)$.`),
        go(['ds-f1-2', 'ds-f1-3', 'ds-cf-2', 'ds-cf-3', 'g1', 'gen-d-tan'], 'S\'entraîner : tangentes et lecture graphique'),
        recap([
          L`Tangente en $a$ : $y=f'(a)(x-a)+f(a)$.`,
          L`Tangente horizontale $\iff f'(a)=0$.`,
          L`Sur un graphique, $f'(a)$ = pente de la tangente, lue avec deux points.`,
        ]),
      ],
    },

    // ================================================================== DÉRIVÉES USUELLES
    {
      id: 'k3-usuelles', title: 'Les dérivées usuelles', icon: '📋', tag: 'Essentiel', time: 10,
      sum: L`$x^n$, $\frac1x$, $\sqrt x$… et pourquoi $\sqrt x$ n'est pas dérivable en 0.`,
      blocks: [
        def('Fonction dérivée', L`Si $f$ est dérivable en tout $x$ d'un intervalle $I$, la fonction $f' : x\mapsto f'(x)$ est la **fonction dérivée** de $f$ sur $I$.`),
        table([L`$f(x)$`, L`$f'(x)$`, 'Dérivable sur'], [
          [L`$k$ (constante)`, L`$0$`, L`$\mathbb R$`],
          [L`$x$`, L`$1$`, L`$\mathbb R$`],
          [L`$x^2$`, L`$2x$`, L`$\mathbb R$`],
          [L`$x^3$`, L`$3x^2$`, L`$\mathbb R$`],
          [L`$x^n$ ($n\geq1$ entier)`, L`$nx^{n-1}$`, L`$\mathbb R$`],
          [L`$\dfrac1x$`, L`$-\dfrac1{x^2}$`, L`$]-\infty;0[$ et $]0;+\infty[$`],
          [L`$\dfrac1{x^n}$`, L`$-\dfrac{n}{x^{n+1}}$`, L`$]-\infty;0[$ et $]0;+\infty[$`],
          [L`$\sqrt x$`, L`$\dfrac1{2\sqrt x}$`, L`$]0;+\infty[$ (**pas en 0**)`],
        ]),
        ex('Dériver avec le tableau', L`$f(x)=x^5$, $g(x)=\dfrac1{x^3}$, $h(x)=7$.`,
          L`$f'(x)=5x^4$ ; $g'(x)=-\dfrac3{x^4}$ ; $h'(x)=0$.`),
        thm(L`$\sqrt x$ n'est pas dérivable en 0`, L`Pour $h>0$ : $\dfrac{\sqrt h-\sqrt0}{h}=\dfrac1{\sqrt h}$, qui tend vers $+\infty$ quand $h\to0$. Pas de limite finie : pas de nombre dérivé. La courbe a une **tangente verticale** en 0.`),
        graph({ kind: 'tangent', f: 'sqrt(x)', view: [-0.5, 6, -0.8, 3], a: { value: 2, min: 0.02, max: 5.8 },
          caption: L`Approche le point de 0 : la tangente se redresse, $f'(a)=\dfrac1{2\sqrt a}$ devient énorme.` }),
        warn(L`En DS, « préciser l'ensemble de dérivabilité » : avec $\sqrt{\ldots}$, on exclut les valeurs où ce qui est sous la racine **s'annule** (la fonction y est définie mais pas dérivable).`),
        quiz(L`Dériver $f(x)=x^5$.`, [fx('5x^4')], L`$(x^n)'=nx^{n-1}$ avec $n=5$.`),
        quiz(L`Dériver $g(x)=\dfrac1{x^2}$ sur $]0;+\infty[$.`,
          [fx('-2/x^3', [0.2, 5], [{ v: '-1/x^2', m: L`C'est la dérivée de $\frac1x$. Ici $\frac1{x^2}$ : la formule $-\frac{n}{x^{n+1}}$ avec $n=2$.` }], "g'(x) =")],
          L`$\left(\dfrac1{x^n}\right)'=-\dfrac{n}{x^{n+1}}$ avec $n=2$ : $g'(x)=-\dfrac2{x^3}$.`),
        quiz('Sur quel ensemble la fonction racine carrée est-elle dérivable ?',
          [choice('', [L`$[0;+\infty[$`, L`$]0;+\infty[$`, L`$\mathbb R$`], 1)],
          L`Elle est **définie** sur $[0;+\infty[$ mais **dérivable** seulement sur $]0;+\infty[$.`),
        go(['c1'], 'S\'entraîner : série de dérivées de base'),
        recap([
          L`$(x^n)'=nx^{n-1}$ ; $\left(\dfrac1x\right)'=-\dfrac1{x^2}$ ; $(\sqrt x)'=\dfrac1{2\sqrt x}$.`,
          L`$\sqrt x$ est définie en 0 mais **pas dérivable** en 0.`,
        ]),
      ],
    },

    // ================================================================== OPÉRATIONS
    {
      id: 'k3-operations', title: 'Dériver sommes, produits, quotients', icon: '🧮', tag: 'Essentiel', time: 18,
      sum: L`$(uv)'=u'v+uv'$, $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$, $g(ax+b)$ : l'exercice à 6 points du DS.`,
      blocks: [
        p(L`Avec quelques règles, on dérive toutes les fonctions du programme. Ici $u$ et $v$ sont deux fonctions dérivables et $k$ un réel.`),
        table(['Fonction', 'Dérivée', 'Condition'], [
          [L`$u+v$`, L`$u'+v'$`, ''],
          [L`$ku$`, L`$ku'$`, ''],
          [L`$uv$`, L`$u'v+uv'$`, ''],
          [L`$\dfrac1v$`, L`$-\dfrac{v'}{v^2}$`, L`$v\neq0$`],
          [L`$\dfrac uv$`, L`$\dfrac{u'v-uv'}{v^2}$`, L`$v\neq0$`],
          [L`$g(ax+b)$`, L`$a\,g'(ax+b)$`, ''],
          [L`$(ax+b)^n$`, L`$na(ax+b)^{n-1}$`, ''],
          [L`$\sqrt{ax+b}$`, L`$\dfrac{a}{2\sqrt{ax+b}}$`, L`$ax+b>0$`],
        ]),
        ex('Un produit', L`$f(x)=(x^2+1)(2x-3)$.`,
          L`$u=x^2+1$, $u'=2x$ ; $v=2x-3$, $v'=2$.<br>$f'(x)=2x(2x-3)+2(x^2+1)=4x^2-6x+2x^2+2=6x^2-6x+2$.`),
        ex('Un quotient', L`$f(x)=\dfrac{2x+1}{x-3}$ sur $]3;+\infty[$.`,
          L`$f$ est dérivable sur $]3;+\infty[$ (quotient, dénominateur non nul).<br>$u=2x+1$, $u'=2$ ; $v=x-3$, $v'=1$.<br>$f'(x)=\dfrac{2(x-3)-(2x+1)\times1}{(x-3)^2}=\dfrac{-7}{(x-3)^2}$.`),
        ex('Composées avec une fonction affine', L`$f(x)=(3x-1)^4$ et $g(x)=\sqrt{2x+6}$.`,
          L`$f'(x)=4\times3\times(3x-1)^3=12(3x-1)^3$.<br>$g$ est dérivable quand $2x+6>0$, c'est-à-dire sur $]-3;+\infty[$ : $g'(x)=\dfrac{2}{2\sqrt{2x+6}}=\dfrac1{\sqrt{2x+6}}$.`),
        graph({ kind: 'plot', view: [-3, 9, -10, 12],
          fs: [{ f: '(2x+1)/(x-3)', color: '#2563eb', label: 'f' }, { f: '-7/(x-3)^2', color: '#ea580c', label: 'f′', dash: '6 4' }],
          caption: L`Courbes de $f(x)=\dfrac{2x+1}{x-3}$ (bleu) et de $f'$ (orange) : $f'(x)<0$ partout, et la courbe de $f$ descend sur chacun des deux intervalles. C'est le lien avec le chapitre 4.` }),
        warn(L`$(uv)'\neq u'v'$ et $\left(\dfrac uv\right)'\neq\dfrac{u'}{v'}$. Dans le quotient, l'ordre compte : c'est $u'v$ **moins** $uv'$. Et on ne développe pas le dénominateur $v^2$ : il est positif, c'est utile pour le signe.`),
        tip(L`Avant de dériver un quotient, regarde si tu peux simplifier : $\dfrac{x^2+3x}{x}=x+3$ pour $x\neq0$. Et $\dfrac{3}{x^2}=3\times\dfrac1{x^2}$ se dérive sans la formule du quotient.`),
        quiz(L`Dériver $f(x)=(2x+1)(x^2-1)$ (forme développée ou non).`, [fx('6x^2+2x-2', null, [TR.prod('4x')])],
          L`$f'(x)=2(x^2-1)+(2x+1)\times2x=2x^2-2+4x^2+2x=6x^2+2x-2$.`, [L`$u=2x+1$, $v=x^2-1$ : $u'=2$ et $v'=2x$.`]),
        quiz(L`Dériver $g(x)=\dfrac{x+2}{x-1}$ sur $]1;+\infty[$.`, [fx('-3/(x-1)^2', [1.2, 6], [TR.inv('3/(x-1)^2'), TR.quot('1')], "g'(x) =")],
          L`$g'(x)=\dfrac{1\times(x-1)-(x+2)\times1}{(x-1)^2}=\dfrac{-3}{(x-1)^2}$.`, [L`$u'=1$ et $v'=1$ ; calcule $u'v-uv'$.`]),
        quiz(L`Dériver $h(x)=(5x+2)^3$.`, [fx('15(5x+2)^2', null, [{ v: '3(5x+2)^2', m: L`Tu as oublié le facteur $a=5$ : $\big(g(ax+b)\big)'=a\,g'(ax+b)$.` }], "h'(x) =")],
          L`$h'(x)=3\times5\times(5x+2)^2=15(5x+2)^2$.`),
        go(['c1', 'c2', 'ds-s1-2', 'ds-c1-2', 'm81', 'gen-d-der'], 'S\'entraîner : séries de dérivées (type DS)'),
        recap([
          L`$(uv)'=u'v+uv'$ ; $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.`,
          L`$\big(g(ax+b)\big)'=a\,g'(ax+b)$ : ne pas oublier le facteur $a$.`,
          L`Toujours commencer par « $f$ est dérivable sur … ».`,
        ]),
      ],
    },

    // ================================================================== APPROXIMATION AFFINE
    {
      id: 'k3-approx', title: 'Approximation affine', icon: '🎯', tag: 'Essentiel', time: 10,
      sum: L`$f(a+h)\approx f(a)+f'(a)h$ : calculer $\sqrt{4{,}04}$ sans calculatrice.`,
      blocks: [
        p(L`Près de $a$, la courbe et sa tangente sont presque confondues. On peut donc remplacer la valeur de $f$ par la valeur lue **sur la tangente**, beaucoup plus facile à calculer.`),
        thm('Approximation affine', L`Pour $h$ proche de 0 : $$f(a+h)\approx f(a)+f'(a)\,h.$$`),
        graph({ kind: 'tangent', f: 'sqrt(x)', view: [2, 6, 1.2, 2.6], a: { value: 4, min: 2.2, max: 5.8 },
          caption: L`Près du point, la courbe (bleue) et la tangente (orange) sont presque confondues : c'est pour cela que l'approximation marche.` }),
        ex(L`$\sqrt{4{,}04}$ sans calculatrice`, L`Donner une valeur approchée de $\sqrt{4{,}04}$.`,
          L`$f(x)=\sqrt x$, $a=4$, $h=0{,}04$. $f(4)=2$ et $f'(4)=\dfrac1{2\sqrt4}=\dfrac14$.<br>$\sqrt{4{,}04}\approx2+\dfrac14\times0{,}04=2{,}01$. (Valeur exacte : $2{,}00998\ldots$)`),
        ex(L`$(1{,}002)^{10}$`, L`Donner une valeur approchée de $(1{,}002)^{10}$.`,
          L`$f(x)=x^{10}$, $a=1$, $h=0{,}002$ : $f(1)=1$, $f'(1)=10$.<br>$(1{,}002)^{10}\approx1+10\times0{,}002=1{,}02$.`),
        tip(L`**« Est-ce la valeur exacte ? »** Pour $\sqrt{4{,}04}\approx2{,}01$ : on calcule $2{,}01^2=4{,}0401\neq4{,}04$. Donc non, ce n'est qu'une approximation.`),
        quiz(L`Valeur approchée de $\sqrt{9{,}03}$ par l'approximation affine en $a=9$.`, [num('√9,03 ≈', '3.005', 0.0002)],
          L`$f(9)=3$, $f'(9)=\dfrac1{2\times3}=\dfrac16$ : $\sqrt{9{,}03}\approx3+\dfrac{0{,}03}{6}=3{,}005$.`),
        quiz(L`Valeur approchée de $3{,}01^2$ avec la tangente en 3.`, [num('3,01² ≈', '9.06', 0.0002)],
          L`$f(x)=x^2$, $f(3)=9$, $f'(3)=6$ : $9+6\times0{,}01=9{,}06$ (valeur exacte : $9{,}0601$).`),
        go(['ds-f1-4', 'ds-cf-4', 'a5'], 'S\'entraîner : approximations sans calculatrice'),
        recap([L`$f(a+h)\approx f(a)+f'(a)h$ pour $h$ petit.`, L`On choisit $a$ « rond » (où $f(a)$ se calcule de tête).`]),
      ],
    },

    // ================================================================== MÉTHODES DU DS
    {
      id: 'k3-methodes', title: 'Les problèmes types du DS', icon: '🧩', tag: 'Méthode', time: 20,
      sum: 'Tangente horizontale, parallèle, issue d\'un point, paramètres, tangente commune : chacun se ramène à une équation.',
      blocks: [
        p(L`Ces questions reviennent dans presque tous les DS (exercices 3, 4 et 5). Elles se ramènent toutes à **une équation** sur $f$ et $f'$.`),
        h('1. Tangente horizontale'),
        method('', [L`Tangente horizontale en $a$ $\iff f'(a)=0$.`, L`Résoudre $f'(x)=0$, puis calculer les ordonnées $f(a)$ des points.`]),
        ex('', L`Points de $\mathcal C_f$ où la tangente est horizontale, pour $f(x)=x^3-12x$.`,
          L`$f'(x)=3x^2-12=3(x-2)(x+2)$, nul pour $x=2$ ou $x=-2$.<br>$f(2)=8-24=-16$ et $f(-2)=-8+24=16$ : points $(2;-16)$ et $(-2;16)$.`),
        quiz(L`Abscisses des points où la tangente à la courbe de $f(x)=x^3-3x$ est horizontale.`, [set('x ∈', ['1', '-1'])],
          L`$f'(x)=3x^2-3=0\iff x^2=1\iff x=1$ ou $x=-1$.`),
        h('2. Tangente parallèle à une droite'),
        method('', [L`Deux droites sont parallèles $\iff$ elles ont le même coefficient directeur.`, L`Tangente en $a$ parallèle à $y=mx+p$ $\iff f'(a)=m$ : on résout cette équation.`]),
        ex('', L`$f(x)=x^2$. En quel point la tangente est-elle parallèle à $d : y=4x+1$ ? Donner son équation.`,
          L`$f'(a)=2a=4\iff a=2$. $f(2)=4$, donc $T : y=4(x-2)+4=4x-4$.`),
        quiz(L`$f(x)=x^2-x$. La tangente en $a$ est parallèle à $y=3x+5$ : trouver $a$, puis l'équation de cette tangente.`, [num('a =', '2'), line('3x-4')],
          L`$f'(a)=2a-1=3\iff a=2$ ; $f(2)=2$ ; $y=3(x-2)+2=3x-4$.`),
        h('3. Tangentes passant par un point extérieur'),
        method('', [
          L`Écrire la tangente en un point d'abscisse $a$ **inconnue** : $y=f'(a)(x-a)+f(a)$.`,
          L`Écrire que le point $P(x_P;y_P)$ est sur cette tangente : remplacer $x$ et $y$ par ses coordonnées.`,
          L`Résoudre l'équation d'inconnue $a$ (souvent du second degré).`,
        ]),
        ex('', L`Tangentes à la parabole $y=x^2$ passant par $P(1;-3)$.`,
          L`Tangente en $a$ : $y=2a(x-a)+a^2=2ax-a^2$.<br>$P$ est dessus : $-3=2a-a^2\iff a^2-2a-3=0\iff(a-3)(a+1)=0$.<br>$a=3$ : $y=6x-9$ ; $a=-1$ : $y=-2x-1$.`),
        graph({ kind: 'plot', view: [-3, 5, -5, 12], fs: [{ f: 'x^2', color: '#2563eb' }, { f: '6x-9', color: '#ea580c', label: 'y = 6x − 9' }, { f: '-2x-1', color: '#7c3aed', label: 'y = −2x − 1' }],
          caption: L`Les deux tangentes à la parabole qui passent par $P(1;-3)$.` }),
        h('4. Retrouver des paramètres'),
        method('', [
          L`Traduire chaque information en équation : « passe par $A(x_0;y_0)$ » $\Rightarrow f(x_0)=y_0$ ; « tangente de pente $m$ en $x_0$ » $\Rightarrow f'(x_0)=m$ ; « tangente horizontale en $x_0$ » $\Rightarrow f'(x_0)=0$.`,
          L`Une tangente donnée $y=mx+p$ en $x_0$ fournit **deux** équations : $f'(x_0)=m$ et $f(x_0)=mx_0+p$.`,
          'Résoudre le système obtenu.',
        ]),
        ex('', L`$f(x)=ax^2+bx$. Sa tangente en 1 a pour équation $y=3x-1$. Trouver $a$ et $b$.`,
          L`La tangente passe par le point d'abscisse 1 : $f(1)=3\times1-1=2$, donc $a+b=2$. Sa pente est 3 : $f'(1)=2a+b=3$.<br>En soustrayant : $a=1$, puis $b=1$. Donc $f(x)=x^2+x$.`),
        quiz(L`$f(x)=ax^2+bx+1$ a une tangente horizontale en $x=1$, et $f(1)=-1$. Trouver $a$ et $b$.`, [num('a =', '2'), num('b =', '-4')],
          L`$f(1)=a+b+1=-1$ donc $a+b=-2$ ; $f'(x)=2ax+b$ et $f'(1)=2a+b=0$. En soustrayant : $a=2$, puis $b=-4$.`),
        h('5. Tangente commune à deux courbes'),
        method('', [
          L`Écrire la tangente $T_a$ à la première courbe en $a$, et la tangente $U_b$ à la seconde en $b$, sous la forme $y=mx+p$.`,
          L`Elles sont confondues $\iff$ **mêmes coefficients directeurs et mêmes ordonnées à l'origine** : on obtient un système en $a$ et $b$.`,
          L`Astuce fréquente : du système $a+b=s$ et $a^2+b^2=t$, on tire $ab$ avec $(a+b)^2=a^2+2ab+b^2$.`,
        ]),
        go(['ds-s1-3', 'ds-c1-3', 'ds-s1-4', 'ds-c1-4', 'ds-s1-5', 'ds-c1-5', 'g5', 'o4', 'gen-d-cond'], 'S\'entraîner : les exercices 3, 4 et 5 du DS'),
        recap([
          L`Horizontale : $f'(a)=0$. Parallèle à $y=mx+p$ : $f'(a)=m$.`,
          L`Par un point extérieur : tangente en $a$ inconnu, puis on remplace par le point.`,
          L`Paramètres : une condition = une équation ; une tangente donnée = deux équations.`,
        ]),
      ],
    },

    // ================================================================== POUR ALLER PLUS LOIN
    {
      id: 'k3-plus', title: 'Pour aller plus loin', icon: '🚀', tag: 'Aller plus loin', time: 15,
      sum: 'Dérivée d\'une composée, démonstration du produit, valeur absolue, méthode de Newton.',
      blocks: [
        p(L`Pour ceux qui veulent dépasser le programme ou préparer la terminale. Rien de tout cela n'est exigé au DS, mais ça aide à comprendre.`),
        plus('Dérivée d\'une composée', L`$\big(g(u(x))\big)'=u'(x)\times g'(u(x))$. La formule $g(ax+b)$ en est un cas particulier ($u'=a$).<br>Exemples : $\left(\sqrt{x^2+1}\right)'=\dfrac{2x}{2\sqrt{x^2+1}}=\dfrac{x}{\sqrt{x^2+1}}$ ; $\big((x^2-3x)^5\big)'=5(2x-3)(x^2-3x)^4$.`),
        quiz(L`Avec la formule de la composée, dériver $f(x)=\sqrt{x^2+1}$.`, [fx('x/sqrt(x^2+1)')],
          L`$u=x^2+1$, $u'=2x$, et $(\sqrt u)'=\dfrac{u'}{2\sqrt u}=\dfrac{x}{\sqrt{x^2+1}}$.`),
        plus('Démonstration de la formule du produit', L`On écrit $\dfrac{u(x+h)v(x+h)-u(x)v(x)}{h}=\dfrac{u(x+h)-u(x)}{h}\,v(x+h)+u(x)\,\dfrac{v(x+h)-v(x)}{h}$ (on a ajouté et retiré $u(x)v(x+h)$).<br>Quand $h\to0$, le premier terme tend vers $u'(x)v(x)$ et le second vers $u(x)v'(x)$.`),
        plus('La valeur absolue n\'est pas dérivable en 0', L`Pour $f(x)=|x|$ : $\dfrac{|h|-0}{h}=1$ si $h>0$ et $-1$ si $h<0$. Les deux côtés donnent des limites différentes : pas de nombre dérivé en 0. La courbe a un **point anguleux**.`),
        plus(L`Méthode de Newton : calculer $\sqrt2$ avec des tangentes`, L`On cherche le zéro de $f(x)=x^2-2$. On part de $x_0=1$, on remplace la courbe par sa tangente en $x_n$ et on prend le point où cette tangente coupe l'axe des abscisses :
          $$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}=\frac{x_n}2+\frac1{x_n}.$$
          $x_1=1{,}5$ ; $x_2\approx1{,}41667$ ; $x_3\approx1{,}414216$ : déjà 6 décimales justes en 3 étapes !`),
        go(['o7', 'v4-s2', 'g6'], 'Exercices pour aller plus loin'),
      ],
    },

    // ================================================================== FICHE RÉSUMÉ
    {
      id: 'k3-fiche', title: 'Fiche résumé du chapitre', icon: '🗂️', tag: 'Résumé', time: 5,
      sum: 'Tout le chapitre sur une page, à relire la veille du DS.',
      blocks: [
        recap([
          L`**Taux de variation** : $\tau(h)=\dfrac{f(a+h)-f(a)}{h}$ ; **nombre dérivé** : $f'(a)=\lim\limits_{h\to0}\tau(h)$.`,
          L`**Tangente** en $a$ : $y=f'(a)(x-a)+f(a)$.`,
          L`**Approximation affine** : $f(a+h)\approx f(a)+f'(a)h$.`,
          L`**Usuelles** : $(x^n)'=nx^{n-1}$ ; $\left(\dfrac1x\right)'=-\dfrac1{x^2}$ ; $(\sqrt x)'=\dfrac1{2\sqrt x}$ sur $]0;+\infty[$.`,
          L`**Opérations** : $(uv)'=u'v+uv'$ ; $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$ ; $\big(g(ax+b)\big)'=a\,g'(ax+b)$.`,
          L`**Conditions** : horizontale $\iff f'(a)=0$ ; parallèle à $y=mx+p$ $\iff f'(a)=m$.`,
        ]),
        table(['Piège classique', 'Le bon réflexe'], [
          [L`Remplacer $h$ par 0 trop tôt`, L`Simplifier par $h$ d'abord`],
          [L`$(uv)'=u'v'$`, L`$(uv)'=u'v+uv'$`],
          [L`$\left(\frac uv\right)'=\frac{u'}{v'}$ ou $uv'-u'v$`, L`$\dfrac{u'v-uv'}{v^2}$, dans cet ordre`],
          [L`Oublier le $a$ dans $g(ax+b)$`, L`$\big((3x-1)^4\big)'=4\times3(3x-1)^3$`],
          [L`$\sqrt{u}$ « dérivable là où $u\geq0$ »`, L`Dérivable là où $u>0$ (strictement)`],
          ['Pas de phrase de conclusion', '« La tangente a pour équation … » : 2 points de rédaction en jeu'],
        ]),
        tip(L`La veille du DS : refais un exercice de chaque type dans l'onglet ✏️ Exercices, puis lance un DS blanc de 75 min (onglet 📝 Mes DS).`),
      ],
    },
  ]);
})();
