// Onglet « Mes DS » : les vrais DS corrigés, un exercice du même type pour chacun, et un DS prédit.
// Fiches détaillées (profil du prof, types d'exercices, barèmes) : maths-derivation/banque-ds/.
(function () {
  const { L, line, lines, num, fx, set, vf, choice, tab, D: det, TV } = Lecons.h;
  const th = (v, label = L`τ(h) =`, dom = [0.05, 2]) => ({ label, type: 'expr', v, vars: ['h'], dom: { h: dom } });
  const ex = (v, vars, label, dom) => ({ label, type: 'expr', v, vars, dom });
  const D = (lab) => L`Ensemble de dérivabilité de $${lab}$`;

  const CATS = [
    { id: 'ds-f1', name: 'Éval. formative 1 — Dérivation (Version A)', icon: '📄', ds: 25,
      desc: 'Ton évaluation formative : 25 min, sur 10, sans calculatrice. Corrigé détaillé.' },
    { id: 'ds-s1', name: 'DS sommatif — Dérivation (Version B)', icon: '📝', ds: 75,
      desc: 'Ton DS du 4 décembre : 75 min, sur 20 (18 + 2 de rédaction), sans calculatrice. Corrigé détaillé.' },
    { id: 'ds-c1', name: 'Même type que le DS (Version C)', icon: '🔁', ds: 75,
      desc: 'Un exercice du même type pour chaque exercice du DS, avec d\'autres nombres. Pour t\'entraîner à refaire la démarche seul.' },
    { id: 'ds-cf', name: 'Même type que l\'éval. formative', icon: '🔁', ds: 25,
      desc: 'Les 4 exercices de la formative, avec d\'autres fonctions.' },
    { id: 'ds-p4', name: 'DS prédit — Ch. 4 Variations', icon: '🔮', ds: 75,
      desc: 'Le DS que ton prof a de bonnes chances de poser sur le chapitre 4, construit sur le même plan que le DS de dérivation.' },
  ];

  const PROBS = [
    // ================================================================== ÉVALUATION FORMATIVE 1 (Version A)
    {
      id: 'ds-f1-1', cat: 'ds-f1', level: 1, time: 5, title: 'Formative A — Ex. 1 : taux de variation de x²', ref: '2 points',
      intro: L`Soit $f(x)=x^2$ définie sur $\mathbb R$.`,
      qs: [
        { q: L`Calculer le taux de variation de $f$ entre $2$ et $3$.`, ans: [num('taux =', '5')],
          hints: [L`Taux de variation entre $a$ et $b$ : $\dfrac{f(b)-f(a)}{b-a}$.`],
          sol: L`$\dfrac{f(3)-f(2)}{3-2}=\dfrac{9-4}{1}=5$.` },
        { q: L`Pour $h\neq0$, exprimer $\dfrac{f(2+h)-f(2)}{h}$ en fonction de $h$.`, ans: [th('4+h')],
          hints: [L`Développe $(2+h)^2=4+4h+h^2$.`],
          sol: L`$\dfrac{(2+h)^2-4}{h}=\dfrac{4h+h^2}{h}=4+h$.` },
        { q: L`En déduire $f'(2)$ et donner son interprétation graphique.`, ans: [num("f'(2) =", '4'),
          choice('Interprétation', [L`le coefficient directeur de la tangente à $\mathcal C_f$ au point d'abscisse 2`, L`l'ordonnée du point d'abscisse 2`, L`la pente de la droite passant par $(2;4)$ et $(3;9)$`], 0)],
          sol: L`Quand $h\to0$, $4+h\to4$ donc $f$ est dérivable en 2 et $f'(2)=4$ : c'est le **coefficient directeur de la tangente** à la courbe au point d'abscisse 2. (Le taux entre 2 et 3, lui, est la pente d'une **sécante**.)` },
      ],
    },
    {
      id: 'ds-f1-2', cat: 'ds-f1', level: 1, time: 4, title: 'Formative A — Ex. 2 : lecture graphique', ref: '2 points',
      intro: L`Sur le graphique de l'énoncé : la courbe $\mathcal C_f$ passe par $A(2\,;1)$ et la tangente $T$ à $\mathcal C_f$ en $A$ passe par $B(4\,;2)$.`,
      qs: [
        { q: L`Lire $f(2)$.`, ans: [num('f(2) =', '1')], sol: L`$A(2;1)\in\mathcal C_f$ donc $f(2)=1$.` },
        { q: L`Déterminer $f'(2)$.`, ans: [num("f'(2) =", '1/2')],
          hints: [L`$f'(2)$ = coefficient directeur de $T$ = $\dfrac{y_B-y_A}{x_B-x_A}$.`],
          sol: L`$f'(2)=\dfrac{2-1}{4-2}=\dfrac12$.` },
        { q: L`Donner l'équation réduite de $T$.`, ans: [line('x/2')],
          sol: L`$y=f'(2)(x-2)+f(2)=\dfrac12(x-2)+1=\dfrac12x$.` },
      ],
    },
    {
      id: 'ds-f1-3', cat: 'ds-f1', level: 2, time: 7, title: 'Formative A — Ex. 3 : tangente à la courbe de x³', ref: '3 points',
      intro: L`Soit $g(x)=x^3$ définie sur $\mathbb R$.`,
      qs: [
        { q: L`Calculer $g(1)$, puis montrer que pour $h\neq0$, $\dfrac{g(1+h)-g(1)}{h}=3+3h+h^2$. En déduire $g'(1)$.`,
          ans: [num('g(1) =', '1'), th('3+3h+h^2'), num("g'(1) =", '3')],
          hints: [L`$(1+h)^3=1+3h+3h^2+h^3$.`],
          sol: L`$g(1)=1$. $\dfrac{(1+h)^3-1}{h}=\dfrac{3h+3h^2+h^3}{h}=3+3h+h^2\xrightarrow[h\to0]{}3$, donc $g'(1)=3$.` },
        { q: L`Déterminer l'équation réduite de la tangente $T$ à $\mathcal C_g$ au point d'abscisse 1.`, ans: [line('3x-2')],
          sol: L`$y=g'(1)(x-1)+g(1)=3(x-1)+1=3x-2$.` },
        { q: L`Le point $C(2\,;4)$ appartient-il à $T$ ?`, ans: [vf(true)],
          sol: L`**Oui** : $3\times2-2=4$.` },
      ],
    },
    {
      id: 'ds-f1-4', cat: 'ds-f1', level: 2, time: 8, title: 'Formative A — Ex. 4 : approximation affine de √x', ref: '3 points',
      intro: L`Soit $u(x)=\sqrt x$. On admet que $u(4)=2$ et $u'(4)=\dfrac14$.`,
      qs: [
        { q: L`Donner l'approximation affine de $u(4+h)$ pour $h$ proche de 0, puis l'équation de la tangente en 4.`,
          ans: [th('2+h/4', L`u(4+h) ≈`), line('x/4+1')],
          sol: L`$u(4+h)\approx u(4)+u'(4)h=2+\dfrac h4$. Tangente : $y=\dfrac14(x-4)+2=\dfrac14x+1$.` },
        { q: L`En déduire une valeur approchée de $\sqrt{4{,}04}$.`, ans: [num('√4,04 ≈', '2.01')],
          sol: L`$h=0{,}04$ : $\sqrt{4{,}04}\approx2+\dfrac{0{,}04}{4}=2{,}01$.` },
        { q: L`Vrai ou faux : $\sqrt{4{,}04}=2{,}01$ exactement.`, ans: [vf(false)],
          sol: L`**Faux** : $2{,}01^2=4{,}0401\neq4{,}04$. C'est seulement une approximation (la tangente est au-dessus de la courbe de $\sqrt{\ }$).` },
      ],
    },

    // ================================================================== DS SOMMATIF (Version B)
    {
      id: 'ds-s1-1', cat: 'ds-s1', level: 1, time: 12, title: 'DS B — Ex. 1 : nombre dérivé par la limite', ref: '4 points',
      intro: L`Soit $f(x)=x^2+2x+2$ définie sur $\mathbb R$.`,
      qs: [
        { q: L`Pour $h\neq0$, calculer le taux de variation de $f$ entre $-1$ et $-1+h$.`, ans: [th('h')],
          hints: [L`$f(-1)=1$ et $f(-1+h)=(h-1)^2+2(h-1)+2$.`],
          sol: L`$f(-1)=1-2+2=1$ ; $f(-1+h)=h^2-2h+1+2h-2+2=h^2+1$. Taux : $\dfrac{h^2+1-1}{h}=h$.` },
        { q: L`En déduire que $f$ est dérivable en $-1$, donner $f'(-1)$ et interpréter.`,
          ans: [num("f'(-1) =", '0'), choice('Interprétation', ['la tangente en $-1$ est horizontale', 'la tangente en $-1$ passe par l\'origine', 'la courbe coupe l\'axe des abscisses en $-1$'], 0)],
          sol: L`$\lim_{h\to0}h=0$ (limite finie) donc $f$ est dérivable en $-1$ et $f'(-1)=0$ : la tangente au point $(-1;1)$ est **horizontale** (c'est le sommet de la parabole).` },
        { q: L`Déterminer l'équation de la tangente à $\mathcal C_f$ au point d'abscisse 1.`, ans: [line('4x+1')],
          sol: L`$f'(x)=2x+2$, $f(1)=5$, $f'(1)=4$ : $y=4(x-1)+5=4x+1$.` },
        { q: L`En déduire une valeur approchée de $f(1{,}02)$.`, ans: [num('f(1,02) ≈', '5.08')],
          sol: L`$f(1{,}02)\approx4\times1{,}02+1=5{,}08$ (valeur exacte $5{,}0804$).` },
      ],
    },
    {
      id: 'ds-s1-2', cat: 'ds-s1', level: 2, time: 22, title: 'DS B — Ex. 2 : dérivées (avec ensembles de dérivabilité)', ref: '6 points',
      intro: L`Pour chaque fonction, **préciser l'ensemble de dérivabilité** puis calculer la dérivée.`,
      qs: [
        { q: L`a) $u(x)=2x^5-\dfrac{4}{x^3}+3\sqrt x$`,
          ans: [choice(D('u'), [L`$]0;+\infty[$`, L`$[0;+\infty[$`, L`$\mathbb R^*$`], 0), fx('10x^4+12/x^4+3/(2sqrt(x))', [0.2, 4], [{ v: '10x^4-12/x^4+3/(2sqrt(x))', m: L`Signe : $\left(\frac{1}{x^3}\right)'=-\frac{3}{x^4}$, donc $\left(-\frac{4}{x^3}\right)'=+\frac{12}{x^4}$.` }], "u'(x) =")],
          sol: L`$\sqrt x$ n'est dérivable que sur $]0;+\infty[$ (pas en 0). $u'(x)=10x^4+\dfrac{12}{x^4}+\dfrac{3}{2\sqrt x}$.` },
        { q: L`b) $v(x)=(x^2+2)(3x-1)$`, ans: [fx('9x^2-2x+6', null, [{ v: '6x', m: L`$(uv)'\neq u'v'$ : utilise $u'v+uv'$.` }], "v'(x) =")],
          sol: L`Dérivable sur $\mathbb R$. $v'(x)=2x(3x-1)+3(x^2+2)=9x^2-2x+6$.` },
        { q: L`c) $w(x)=\dfrac{x^2-4}{x+1}$`,
          ans: [choice(D('w'), [L`$\mathbb R\setminus\{-1\}$`, L`$\mathbb R\setminus\{-2;2\}$`, L`$]-1;+\infty[$`], 0), fx('(x^2+2x+4)/(x+1)^2', [0, 4], [{ v: '2x', m: L`$\left(\frac uv\right)'\neq\frac{u'}{v'}$.` }], "w'(x) =")],
          sol: L`Dérivable sur $\mathbb R\setminus\{-1\}$. $w'(x)=\dfrac{2x(x+1)-(x^2-4)}{(x+1)^2}=\dfrac{x^2+2x+4}{(x+1)^2}$.` },
        { q: L`d) $r(x)=\left(2\sqrt x-x\right)^2$ sur $]0;+\infty[$`, ans: [fx('4-6sqrt(x)+2x', [0.2, 4], [], "r'(x) =")],
          hints: [L`$(u^2)'=2uu'$ avec $u=2\sqrt x-x$, $u'=\dfrac{1}{\sqrt x}-1$.`],
          sol: L`$r'(x)=2\left(2\sqrt x-x\right)\left(\dfrac1{\sqrt x}-1\right)=2\left(2-2\sqrt x-\sqrt x+x\right)=4-6\sqrt x+2x$.` },
        { q: L`e) $s(x)=\sqrt{\dfrac{x}{x-1}}$`,
          ans: [choice(D('s'), [L`$]-\infty;0[\,\cup\,]1;+\infty[$`, L`$]-\infty;0]\,\cup\,]1;+\infty[$`, L`$]1;+\infty[$`, L`$\mathbb R\setminus\{1\}$`], 0), fx('-1/(2(x-1)^2 sqrt(x/(x-1)))', [1.3, 5], [], "s'(x) =")],
          hints: [L`$(\sqrt u)'=\dfrac{u'}{2\sqrt u}$ ; il faut $u(x)>0$ pour dériver (pas seulement $\geq0$).`],
          sol: L`$\dfrac{x}{x-1}>0\iff x\in\,]-\infty;0[\,\cup\,]1;+\infty[$ (en $0$, $s$ est définie mais pas dérivable). $\left(\dfrac{x}{x-1}\right)'=\dfrac{-1}{(x-1)^2}$ donc $s'(x)=\dfrac{-1}{2(x-1)^2\sqrt{\frac{x}{x-1}}}$.` },
      ],
    },
    {
      id: 'ds-s1-3', cat: 'ds-s1', level: 2, time: 10, title: 'DS B — Ex. 3 : tangentes avec conditions', ref: '2,5 points',
      intro: L`Soit $g(x)=x^3+3x^2-1$ et $\mathcal C_g$ sa courbe.`,
      qs: [
        { q: L`Déterminer les abscisses des points de $\mathcal C_g$ où la tangente est horizontale.`, ans: [set('x ∈', ['0', '-2'])],
          sol: L`$g'(x)=3x^2+6x=3x(x+2)=0\iff x=0$ ou $x=-2$.` },
        { q: L`Déterminer les abscisses des points où la tangente est parallèle à $\Delta : y=9x+1$.`, ans: [set('x ∈', ['1', '-3'])],
          sol: L`$g'(x)=9\iff x^2+2x-3=0\iff x=1$ ou $x=-3$.` },
        { q: L`Équation de la tangente au point d'abscisse $-1$.`, ans: [line('-3x-2')],
          sol: L`$g(-1)=1$, $g'(-1)=-3$ : $y=-3(x+1)+1=-3x-2$.` },
      ],
    },
    {
      id: 'ds-s1-4', cat: 'ds-s1', level: 3, time: 12, title: 'DS B — Ex. 4 : tangentes communes à deux paraboles', ref: '2,5 points',
      intro: L`$p(x)=(x-1)^2$ et $q(x)=-(x-1)^2-18$. On cherche les droites tangentes à la fois à $\mathcal C_p$ (en $a$) et à $\mathcal C_q$ (en $b$).`,
      qs: [
        { q: L`Équation de la tangente $T_a$ à $\mathcal C_p$ au point d'abscisse $a$.`, ans: [ex('2(a-1)x+1-a^2', ['x', 'a'], 'y =')],
          sol: L`$y=2(a-1)(x-a)+(a-1)^2=2(a-1)x+1-a^2$.` },
        { q: L`Équation de la tangente $U_b$ à $\mathcal C_q$ au point d'abscisse $b$.`, ans: [ex('-2(b-1)x+b^2-19', ['x', 'b'], 'y =')],
          sol: L`$y=-2(b-1)(x-b)-(b-1)^2-18=-2(b-1)x+b^2-19$.` },
        { q: L`$T_a=U_b$ ⟺ mêmes coefficients. Résoudre le système et donner les valeurs possibles de $a$.`, ans: [set('a ∈', ['4', '-2'])],
          hints: [L`Coefficients directeurs : $a+b=2$. Ordonnées à l'origine : $a^2+b^2=20$.`, L`Remplace $b=2-a$ : $a^2-2a-8=0$.`],
          sol: L`$2(a-1)=-2(b-1)\iff a+b=2$ et $1-a^2=b^2-19\iff a^2+b^2=20$. Avec $b=2-a$ : $2a^2-4a-16=0\iff a^2-2a-8=0\iff a=4$ ou $a=-2$ (et $b=-2$ ou $4$).` },
        { q: L`Donner les deux tangentes communes.`, ans: [lines('y =', ['6x-15', '-6x-3'])],
          sol: L`$a=4$ : $y=6x-15$ ; $a=-2$ : $y=-6x-3$.` },
      ],
    },
    {
      id: 'ds-s1-5', cat: 'ds-s1', level: 3, time: 12, title: 'DS B — Ex. 5 : retrouver des paramètres', ref: '3 points',
      intro: L`$F(x)=\dfrac{a}{x+b}$. La droite $y=-3x+3$ est tangente à $\mathcal C_F$ au point d'abscisse 3.`,
      qs: [
        { q: L`Traduire l'énoncé : donner $F(3)$ et $F'(3)$.`, ans: [num('F(3) =', '-6'), num("F'(3) =", '-3')],
          sol: L`Le point de contact est sur la tangente : $F(3)=-3\times3+3=-6$. Le coefficient directeur de la tangente est $F'(3)=-3$.` },
        { q: L`En déduire $a$ et $b$.`, ans: [num('a =', '12'), num('b =', '-5')],
          hints: [L`$F'(x)=-\dfrac{a}{(x+b)^2}$. Écris $\dfrac{a}{3+b}=-6$ et $\dfrac{a}{(3+b)^2}=3$, puis divise.`],
          sol: L`$\dfrac{a}{3+b}=-6$ et $\dfrac{a}{(3+b)^2}=3$. En divisant : $3+b=-2$, donc $b=-5$ et $a=-6\times(-2)=12$. Vérification : $F(x)=\dfrac{12}{x-5}$, $F(3)=-6$, $F'(3)=-\dfrac{12}{4}=-3$ ✓.` },
      ],
    },

    // ================================================================== MÊME TYPE QUE LE DS (Version C)
    {
      id: 'ds-c1-1', cat: 'ds-c1', level: 1, time: 12, title: 'Version C — Ex. 1 : nombre dérivé par la limite', ref: 'type DS ex. 1',
      intro: L`Soit $f(x)=2x^2-3x+1$ définie sur $\mathbb R$.`,
      qs: [
        { q: L`Pour $h\neq0$, calculer le taux de variation de $f$ entre $1$ et $1+h$. En déduire $f'(1)$.`, ans: [th('2h+1'), num("f'(1) =", '1')],
          sol: L`$f(1)=0$, $f(1+h)=2+4h+2h^2-3-3h+1=2h^2+h$. Taux $=2h+1\to1$ : $f'(1)=1$.` },
        { q: L`En quel point la tangente est-elle horizontale ?`, ans: [{ label: 'point', type: 'point', v: ['3/4', '-1/8'] }],
          sol: L`$f'(x)=4x-3=0\iff x=\dfrac34$ ; $f\left(\dfrac34\right)=\dfrac98-\dfrac94+1=-\dfrac18$.` },
        { q: L`Équation de la tangente au point d'abscisse 2, puis valeur approchée de $f(1{,}98)$.`, ans: [line('5x-7'), num('f(1,98) ≈', '2.9')],
          sol: L`$f(2)=3$, $f'(2)=5$ : $y=5x-7$. $f(1{,}98)\approx5\times1{,}98-7=2{,}9$ (exact : $2{,}8808$).` },
      ],
    },
    {
      id: 'ds-c1-2', cat: 'ds-c1', level: 2, time: 22, title: 'Version C — Ex. 2 : dérivées (avec ensembles de dérivabilité)', ref: 'type DS ex. 2',
      intro: L`Préciser l'ensemble de dérivabilité puis calculer la dérivée.`,
      qs: [
        { q: L`a) $u(x)=3x^4-\dfrac{2}{x^2}+5\sqrt x$`,
          ans: [choice(D('u'), [L`$]0;+\infty[$`, L`$[0;+\infty[$`, L`$\mathbb R^*$`], 0), fx('12x^3+4/x^3+5/(2sqrt(x))', [0.2, 4], [{ v: '12x^3-4/x^3+5/(2sqrt(x))', m: L`$\left(\frac1{x^2}\right)'=-\frac2{x^3}$ donc $\left(-\frac2{x^2}\right)'=+\frac4{x^3}$.` }], "u'(x) =")],
          sol: L`Sur $]0;+\infty[$ : $u'(x)=12x^3+\dfrac{4}{x^3}+\dfrac{5}{2\sqrt x}$.` },
        { q: L`b) $v(x)=(2x^2-1)(x+3)$`, ans: [fx('6x^2+12x-1', null, [], "v'(x) =")],
          sol: L`$v'(x)=4x(x+3)+(2x^2-1)=6x^2+12x-1$.` },
        { q: L`c) $w(x)=\dfrac{x^2+3}{x-2}$`,
          ans: [choice(D('w'), [L`$\mathbb R\setminus\{2\}$`, L`$]2;+\infty[$`, L`$\mathbb R$`], 0), fx('(x^2-4x-3)/(x-2)^2', [2.3, 6], [], "w'(x) =")],
          sol: L`$w'(x)=\dfrac{2x(x-2)-(x^2+3)}{(x-2)^2}=\dfrac{x^2-4x-3}{(x-2)^2}$.` },
        { q: L`d) $r(x)=\left(\sqrt x+2x\right)^2$ sur $]0;+\infty[$`, ans: [fx('1+6sqrt(x)+8x', [0.2, 4], [], "r'(x) =")],
          sol: L`$r'(x)=2(\sqrt x+2x)\left(\dfrac1{2\sqrt x}+2\right)=2\left(\dfrac12+2\sqrt x+\sqrt x+4x\right)=1+6\sqrt x+8x$.` },
        { q: L`e) $s(x)=\sqrt{\dfrac{x}{x+1}}$`,
          ans: [choice(D('s'), [L`$]-\infty;-1[\,\cup\,]0;+\infty[$`, L`$]-\infty;-1[\,\cup\,[0;+\infty[$`, L`$]0;+\infty[$`], 0), fx('1/(2(x+1)^2 sqrt(x/(x+1)))', [0.3, 5], [], "s'(x) =")],
          sol: L`$\dfrac{x}{x+1}>0\iff x<-1$ ou $x>0$. $\left(\dfrac{x}{x+1}\right)'=\dfrac{1}{(x+1)^2}$ donc $s'(x)=\dfrac{1}{2(x+1)^2\sqrt{\frac{x}{x+1}}}$.` },
      ],
    },
    {
      id: 'ds-c1-3', cat: 'ds-c1', level: 2, time: 10, title: 'Version C — Ex. 3 : tangentes avec conditions', ref: 'type DS ex. 3',
      intro: L`Soit $g(x)=x^3-3x^2+2$.`,
      qs: [
        { q: L`Abscisses des points où la tangente est horizontale.`, ans: [set('x ∈', ['0', '2'])], sol: L`$g'(x)=3x^2-6x=3x(x-2)$.` },
        { q: L`Abscisses des points où la tangente est parallèle à $y=9x-4$.`, ans: [set('x ∈', ['3', '-1'])], sol: L`$3x^2-6x=9\iff x^2-2x-3=0\iff x=3$ ou $x=-1$.` },
        { q: L`Tangente au point d'abscisse 1.`, ans: [line('-3x+3')], sol: L`$g(1)=0$, $g'(1)=-3$ : $y=-3x+3$.` },
      ],
    },
    {
      id: 'ds-c1-4', cat: 'ds-c1', level: 3, time: 12, title: 'Version C — Ex. 4 : tangentes communes', ref: 'type DS ex. 4',
      intro: L`$p(x)=(x+1)^2$ et $q(x)=-(x+1)^2-8$.`,
      qs: [
        { q: L`Tangente $T_a$ à $\mathcal C_p$ en $a$, et tangente $U_b$ à $\mathcal C_q$ en $b$.`,
          ans: [ex('2(a+1)x+1-a^2', ['x', 'a'], 'Tₐ : y ='), ex('-2(b+1)x+b^2-9', ['x', 'b'], 'U_b : y =')],
          sol: L`$T_a : y=2(a+1)(x-a)+(a+1)^2=2(a+1)x+1-a^2$. $U_b : y=-2(b+1)(x-b)-(b+1)^2-8=-2(b+1)x+b^2-9$.` },
        { q: L`Valeurs de $a$ pour lesquelles $T_a$ est aussi tangente à $\mathcal C_q$, puis les tangentes communes.`,
          ans: [set('a ∈', ['1', '-3']), lines('y =', ['4x', '-4x-8'])],
          hints: [L`$a+b=-2$ et $a^2+b^2=10$.`],
          sol: L`$a+b=-2$ et $a^2+b^2=10$ ⟹ $a^2+2a-3=0$ ⟹ $a=1$ ou $a=-3$. Tangentes : $y=4x$ et $y=-4x-8$.` },
      ],
    },
    {
      id: 'ds-c1-5', cat: 'ds-c1', level: 3, time: 12, title: 'Version C — Ex. 5 : retrouver des paramètres', ref: 'type DS ex. 5',
      intro: L`$F(x)=\dfrac{a}{x+b}$ ; la droite $y=2x-6$ est tangente à $\mathcal C_F$ au point d'abscisse 1.`,
      qs: [
        { q: L`Donner $F(1)$, $F'(1)$, puis $a$ et $b$.`, ans: [num('F(1) =', '-4'), num("F'(1) =", '2'), num('a =', '-8'), num('b =', '1')],
          sol: L`$F(1)=2-6=-4$, $F'(1)=2$. $\dfrac{a}{1+b}=-4$ et $\dfrac{a}{(1+b)^2}=-2$ ⟹ $1+b=2$ : $b=1$, $a=-8$. Vérif : $F(x)=-\dfrac{8}{x+1}$, $F'(1)=\dfrac{8}{4}=2$ ✓.` },
      ],
    },

    // ================================================================== MÊME TYPE QUE LA FORMATIVE
    {
      id: 'ds-cf-1', cat: 'ds-cf', level: 1, time: 5, title: 'Formative C — Ex. 1 : taux de variation de 3x²', ref: 'type formative ex. 1',
      intro: L`$f(x)=3x^2$.`,
      qs: [
        { q: L`Taux de variation entre 1 et 2, puis $\dfrac{f(1+h)-f(1)}{h}$ et $f'(1)$.`, ans: [num('taux =', '9'), th('6+3h'), num("f'(1) =", '6')],
          sol: L`$\dfrac{12-3}{1}=9$ ; $\dfrac{3(1+h)^2-3}{h}=\dfrac{6h+3h^2}{h}=6+3h\to6$.` },
      ],
    },
    {
      id: 'ds-cf-2', cat: 'ds-cf', level: 1, time: 4, title: 'Formative C — Ex. 2 : lecture graphique', ref: 'type formative ex. 2',
      intro: L`$\mathcal C_f$ passe par $A(-1\,;3)$ ; la tangente en $A$ passe par $B(1\,;-1)$.`,
      qs: [
        { q: L`$f(-1)$, $f'(-1)$ et l'équation de la tangente.`, ans: [num('f(-1) =', '3'), num("f'(-1) =", '-2'), line('-2x+1')],
          sol: L`$f'(-1)=\dfrac{-1-3}{1-(-1)}=-2$ ; $y=-2(x+1)+3=-2x+1$.` },
      ],
    },
    {
      id: 'ds-cf-3', cat: 'ds-cf', level: 2, time: 7, title: 'Formative C — Ex. 3 : tangente à l\'hyperbole', ref: 'type formative ex. 3',
      intro: L`$g(x)=\dfrac1x$ sur $]0;+\infty[$.`,
      qs: [
        { q: L`Montrer que $\dfrac{g(2+h)-g(2)}{h}=\dfrac{-1}{2(2+h)}$ et en déduire $g'(2)$.`, ans: [th('-1/(2(2+h))'), num("g'(2) =", '-1/4')],
          sol: L`$\dfrac{\frac1{2+h}-\frac12}{h}=\dfrac{2-(2+h)}{2(2+h)h}=\dfrac{-1}{2(2+h)}\to-\dfrac14$.` },
        { q: L`Tangente en 2. Le point $(4\,;0)$ est-il dessus ?`, ans: [line('-x/4+1'), vf(true)],
          sol: L`$y=-\dfrac14(x-2)+\dfrac12=-\dfrac14x+1$ ; en $x=4$ : $-1+1=0$ ✓ **oui**.` },
      ],
    },
    {
      id: 'ds-cf-4', cat: 'ds-cf', level: 2, time: 8, title: 'Formative C — Ex. 4 : approximation de √9,06', ref: 'type formative ex. 4',
      intro: L`$u(x)=\sqrt x$.`,
      qs: [
        { q: L`Simplifier $\dfrac{u(9+h)-u(9)}{h}$ (multiplie par la quantité conjuguée), puis $u'(9)$.`, ans: [th('1/(sqrt(9+h)+3)'), num("u'(9) =", '1/6')],
          sol: L`$\dfrac{\sqrt{9+h}-3}{h}=\dfrac{(9+h)-9}{h(\sqrt{9+h}+3)}=\dfrac1{\sqrt{9+h}+3}\to\dfrac16$.` },
        { q: L`Tangente en 9, valeur approchée de $\sqrt{9{,}06}$. Est-elle exacte ?`, ans: [line('x/6+3/2'), num('√9,06 ≈', '3.01'), vf(false)],
          sol: L`$y=\dfrac16x+\dfrac32$ ; $\sqrt{9{,}06}\approx3+\dfrac{0{,}06}{6}=3{,}01$ ; **non exacte** : $3{,}01^2=9{,}0601$.` },
      ],
    },

    // ================================================================== DS PRÉDIT — CH. 4 VARIATIONS
    {
      id: 'ds-p4-1', cat: 'ds-p4', kind: 'pb', level: 1, time: 15, title: 'DS prédit — Ex. 1 : étude complète d\'un polynôme', ref: '≈ 4 points',
      intro: L`$f(x)=x^3-3x^2-9x+5$ sur $\mathbb R$.`,
      qs: [
        { q: L`Calculer $f'(x)$ et le factoriser.`, ans: [fx('3(x-3)(x+1)')], sol: det(L`
          # Dériver
          $f'(x)=3x^2-6x-9=3(x^2-2x-3)$.
          # Factoriser
          $\Delta=4+12=16=4^2$ ; racines $\dfrac{2-4}2=-1$ et $\dfrac{2+4}2=3$ : $f'(x)=3(x-3)(x+1)$.
          ~ Somme des racines : $-1+3=2$ ✓ ; produit : $-1\times3=-3$ ✓`) },
        { q: L`Tableau de signes de $f'$ et tableau de variations de $f$.`,
          ans: [tab("Signe de f'(x)", L`-\infty|-1|3|+\infty`, 'sign', '+-+'), tab('Variations de f', L`-\infty|-1|3|+\infty`, 'var', 'udu')],
          sol: det(L`
          # Signe : trinôme avec $a=3>0$, positif à l'extérieur des racines
          ${TV(L`-\infty|-1|3|+\infty`, [['x-3', '- | - 0 +'], ['x+1', '- 0 + | +'], [L`f'(x)`, '+ 0 - 0 +'], ['var', 'f', '~u~10~d~-22~u~']])}
          > « $f$ est croissante sur $]-\infty;-1]$ et sur $[3;+\infty[$, décroissante sur $[-1;3]$. »`) },
        { q: L`Extremums locaux : valeurs du maximum et du minimum locaux.`, ans: [num('max local =', '10'), num('min local =', '-22')],
          sol: det(L`
          # Calculer les images
          $f(-1)=(-1)^3-3\times(-1)^2-9\times(-1)+5=-1-3+9+5=10$ : maximum local.
          $f(3)=27-27-27+5=-22$ : minimum local.
          ! $(-1)^3=-1$ mais $(-1)^2=+1$.`) },
        { q: L`Tangente au point d'abscisse 0, puis minimum et maximum de $f$ sur $[0\,;5]$.`, ans: [line('-9x+5'), num('min sur [0;5] =', '-22'), num('max sur [0;5] =', '10')],
          sol: det(L`
          # Tangente en 0
          $f(0)=5$ et $f'(0)=-9$ : $y=-9(x-0)+5=-9x+5$.
          # Extremums sur $[0;5]$ : comparer aussi les bornes
          $f(0)=5$ ; $f(3)=-22$ ; $f(5)=125-75-45+5=10$. Minimum $-22$ (en 3), maximum $10$ (en 5).
          ! Le maximum local en $-1$ n'est pas dans $[0;5]$ : il ne compte pas, même si la valeur est la même par hasard.`) },
      ],
    },
    {
      id: 'ds-p4-2', cat: 'ds-p4', kind: 'pb', level: 2, time: 22, title: 'DS prédit — Ex. 2 : variations de 5 fonctions', ref: '≈ 6 points',
      intro: L`Pour chaque fonction : dérivée, signe, variations.`,
      qs: [
        { q: L`a) $f(x)=\dfrac{2x-1}{x+3}$ sur $]-3;+\infty[$`, ans: [fx('7/(x+3)^2', [-2.5, 4]), choice('Variations', ['croissante', 'décroissante', 'décroissante puis croissante'], 0)],
          sol: det(L`
          # Poser $u$ et $v$
          $u=2x-1$, $u'=2$ ; $v=x+3$, $v'=1$. Sur $]-3;+\infty[$, $x+3\neq0$ : $f$ est dérivable.
          # Appliquer $\dfrac{u'v-uv'}{v^2}$
          $f'(x)=\dfrac{2(x+3)-(2x-1)}{(x+3)^2}=\dfrac{2x+6-2x+1}{(x+3)^2}=\dfrac{7}{(x+3)^2}$.
          # Signe
          $7>0$ et $(x+3)^2>0$ : $f'(x)>0$, $f$ est strictement croissante.
          ! $-(2x-1)=-2x+1$ : la parenthèse change les deux signes.`) },
        { q: L`b) $f(x)=\dfrac{x^2+5}{x-2}$ sur $]2;+\infty[$`, ans: [fx('(x-5)(x+1)/(x-2)^2', [2.3, 8]), tab('Variations', L`2|5|+\infty`, 'var', 'du', 'f', [0]), num('minimum =', '10')],
          sol: det(L`
          # Dériver
          $f'(x)=\dfrac{2x(x-2)-(x^2+5)}{(x-2)^2}=\dfrac{2x^2-4x-x^2-5}{(x-2)^2}=\dfrac{x^2-4x-5}{(x-2)^2}$.
          # Factoriser le numérateur
          $\Delta=16+20=36$ ; racines $\dfrac{4-6}2=-1$ et $\dfrac{4+6}2=5$ : $f'(x)=\dfrac{(x-5)(x+1)}{(x-2)^2}$.
          # Signe sur $]2;+\infty[$
          $x+1>0$ et $(x-2)^2>0$ : signe de $x-5$.
          ${TV(L`2|5|+\infty`, [['x-5', '. - 0 + .'], [L`f'(x)`, 'B - 0 + .'], ['var', 'f', 'B~d~10~u~']])}
          $f(5)=\dfrac{25+5}{3}=\dfrac{30}3=10$.`) },
        { q: L`c) $f(x)=x-2\sqrt x$ sur $[0;+\infty[$`, ans: [fx('(sqrt(x)-1)/sqrt(x)', [0.2, 5]), num('minimum =', '-1')],
          sol: det(L`
          # Ensemble de dérivabilité
          $\sqrt x$ n'est pas dérivable en 0 : $f$ est dérivable sur $]0;+\infty[$.
          # Dériver
          $f'(x)=1-2\times\dfrac1{2\sqrt x}=1-\dfrac1{\sqrt x}=\dfrac{\sqrt x-1}{\sqrt x}$.
          # Signe
          $\sqrt x-1>0\iff\sqrt x>1\iff x>1$.
          ${TV(L`0|1|+\infty`, [[L`f'(x)`, 'B - 0 + .'], ['var', 'f', '0~d~-1~u~']])}
          $f(1)=1-2=-1$.`) },
        { q: L`d) $f(x)=x^4-2x^2+3$ sur $\mathbb R$`, ans: [fx('4x(x-1)(x+1)'), tab("Signe de f'(x)", L`-\infty|-1|0|1|+\infty`, 'sign', '-+-+'), num('minimum =', '2')],
          sol: det(L`
          # Dériver et factoriser
          $f'(x)=4x^3-4x=4x(x^2-1)=4x(x-1)(x+1)$.
          ${TV(L`-\infty|-1|0|1|+\infty`, [['4x', '- | - 0 + | +'], ['x-1', '- | - | - 0 +'], ['x+1', '- 0 + | + | +'], [L`f'(x)`, '- 0 + 0 - 0 +'], ['var', 'f', '~d~2~u~3~d~2~u~']])}
          # Valeurs
          $f(1)=f(-1)=1-2+3=2$ : minimum. $f(0)=3$ : maximum **local** seulement.`) },
        { q: L`e) $f(x)=x+1+\dfrac4{x-1}$ sur $]1;+\infty[$`, ans: [fx('(x-3)(x+1)/(x-1)^2', [1.3, 6]), num('minimum =', '6')],
          sol: det(L`
          # Dériver
          $\left(\dfrac4{x-1}\right)'=-\dfrac4{(x-1)^2}$, donc $f'(x)=1-\dfrac4{(x-1)^2}=\dfrac{(x-1)^2-4}{(x-1)^2}$.
          # Factoriser avec $a^2-b^2$
          $(x-1)^2-2^2=(x-1-2)(x-1+2)=(x-3)(x+1)$, donc $f'(x)=\dfrac{(x-3)(x+1)}{(x-1)^2}$.
          # Signe sur $]1;+\infty[$ : celui de $x-3$
          ${TV(L`1|3|+\infty`, [['x-3', '. - 0 + .'], [L`f'(x)`, 'B - 0 + .'], ['var', 'f', 'B~d~6~u~']])}
          $f(3)=3+1+\dfrac42=6$.
          ? Ne développe pas $(x-1)^2-4$ : l'identité $a^2-b^2=(a-b)(a+b)$ donne la factorisation tout de suite.`) },
      ],
    },
    {
      id: 'ds-p4-3', cat: 'ds-p4', kind: 'pb', level: 2, time: 10, title: 'DS prédit — Ex. 3 : démontrer une inégalité', ref: '≈ 2,5 points',
      intro: L`On veut montrer que pour tout $x\geq0$ : $x^3\geq3x-2$. On pose $h(x)=x^3-3x+2$.`,
      qs: [
        { q: L`Étudier les variations de $h$ sur $[0;+\infty[$ et donner son minimum.`, ans: [fx('3x^2-3', null, null, "h'(x) ="), tab('Variations de h', L`0|1|+\infty`, 'var', 'du', 'h'), num('min =', '0')],
          sol: det(L`
          # Dériver
          $h'(x)=3x^2-3=3(x-1)(x+1)$. Sur $[0;+\infty[$, $x+1>0$ : signe de $x-1$.
          ${TV(L`0|1|+\infty`, [['x-1', '- 0 +'], ['x+1', '+ | +'], [L`h'(x)`, '- 0 +'], ['var', 'h', '2~d~0~u~']])}
          $h(1)=1-3+2=0$.`) },
        { q: L`Conclure. Interprétation : la courbe de $x\mapsto x^3$ est au-dessus de sa tangente au point d'abscisse…`, ans: [num('abscisse', '1')],
          sol: det(L`
          # Utiliser le minimum
          Pour tout $x\geq0$ : $h(x)\geq h(1)=0$, donc $x^3-3x+2\geq0$, soit $x^3\geq3x-2$.
          # Interpréter
          Pour $x\mapsto x^3$, la tangente en 1 a pour pente $3$ et passe par $(1;1)$ : $y=3(x-1)+1=3x-2$. La courbe est donc au-dessus de sa tangente en 1.
          ? Autre méthode : $h(x)=(x-1)^2(x+2)$, qui est positif pour $x\geq0$.`) },
      ],
    },
    {
      id: 'ds-p4-4', cat: 'ds-p4', kind: 'pb', level: 3, time: 12, title: 'DS prédit — Ex. 4 : optimisation (rectangle sous une parabole)', ref: '≈ 2,5 points',
      intro: L`Un rectangle a deux sommets sur l'axe des abscisses en $(-x;0)$ et $(x;0)$, et deux sur la parabole $y=12-x^2$, avec $0<x<2\sqrt3$.`,
      qs: [
        { q: L`Exprimer l'aire $A(x)$.`, ans: [fx('24x-2x^3', [0.2, 3.4], null, 'A(x) =')], sol: det(L`
          # Largeur et hauteur
          Largeur : de $-x$ à $x$, donc $2x$. Hauteur : l'ordonnée du point de la parabole, $12-x^2$.
          $A(x)=2x(12-x^2)=24x-2x^3$.
          ! La largeur est $2x$, pas $x$ : l'oubli du 2 est l'erreur classique.`) },
        { q: L`Aire maximale et dimensions du rectangle.`, ans: [num('x =', '2'), num('aire max =', '32'), num('largeur =', '4'), num('hauteur =', '8')],
          sol: det(L`
          # Dériver
          $A'(x)=24-6x^2=6(4-x^2)=6(2-x)(2+x)$, du signe de $2-x$ car $x>0$.
          ${TV(L`0|2|2\sqrt3`, [['2-x', '+ 0 -'], [L`A'(x)`, '+ 0 -'], ['var', 'A', '0~u~32~d~0']])}
          # Dimensions
          $A(2)=48-16=32$. Largeur $2\times2=4$, hauteur $12-4=8$ ; on vérifie : $4\times8=32$ ✓`) },
      ],
    },
    {
      id: 'ds-p4-5', cat: 'ds-p4', kind: 'pb', level: 3, time: 12, title: 'DS prédit — Ex. 5 : paramètres et extremum', ref: '≈ 3 points',
      intro: L`$f(x)=\dfrac{ax+b}{x^2+1}$. On sait que $f$ admet un extremum en $x=1$, égal à $2$.`,
      qs: [
        { q: L`Calculer $f'(x)$ en fonction de $a$ et $b$.`, ans: [ex('(-a x^2-2b x+a)/(x^2+1)^2', ['x', 'a', 'b'], "f'(x) =")],
          sol: det(L`
          # Quotient, avec $a$ et $b$ constants
          $u=ax+b$, $u'=a$ ; $v=x^2+1$, $v'=2x$.
          $f'(x)=\dfrac{a(x^2+1)-2x(ax+b)}{(x^2+1)^2}=\dfrac{ax^2+a-2ax^2-2bx}{(x^2+1)^2}=\dfrac{-ax^2-2bx+a}{(x^2+1)^2}$.`) },
        { q: L`Traduire les conditions et trouver $a$ et $b$. Est-ce un maximum ?`, ans: [num('a =', '4'), num('b =', '0'), choice('Nature', ['maximum', 'minimum'], 0)],
          sol: det(L`
          # Extremum en 1 : la dérivée s'annule
          $f'(1)=0\iff-a-2b+a=0\iff-2b=0\iff b=0$.
          # Valeur 2
          $f(1)=\dfrac{a+b}2=\dfrac a2=2\iff a=4$, donc $f(x)=\dfrac{4x}{x^2+1}$.
          # Nature
          $f'(x)=\dfrac{4(1-x^2)}{(x^2+1)^2}$ : positif juste avant 1, négatif juste après. C'est un **maximum**.
          ! Vérifier le changement de signe est obligatoire : $f'(1)=0$ ne suffit pas.`) },
      ],
    },
  ];

  Lecons.add('ds', CATS, PROBS);
})();
