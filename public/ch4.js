// Banque de problèmes — Chapitre 4 « Variations et courbes représentatives de fonctions » (manuel p. 150 à 164).
// Énoncés construits sur le modèle des exercices du manuel (numéros indiqués en « ref ») ; réponses vérifiées.
(function () {
  const { L, line, num, fx, set, vf, choice, tab, TR } = Lecons.h;
  const fn = (v, label, dom, traps) => fx(v, dom, traps, label);

  const CATS = [
    { id: 'v4-etude', name: 'Étudier des variations', icon: '📈', desc: 'Dérivée → signe (tableau) → variations → extremums. La méthode de base du chapitre.' },
    { id: 'v4-extr', name: 'Extremums et encadrements', icon: '🎯', desc: 'Maximum, minimum sur un intervalle, encadrer f(x).' },
    { id: 'v4-pos', name: 'Inégalités et positions relatives', icon: '⚖️', desc: 'Étudier le signe de f(x) − g(x), courbe au-dessus / en dessous de sa tangente, fonction auxiliaire.' },
    { id: 'v4-optim', name: 'Optimisation', icon: '🏗️', desc: 'Mettre un problème concret en équation puis chercher le maximum ou le minimum.' },
    { id: 'v4-synth', name: 'Problèmes de synthèse', icon: '🧭', desc: 'Tout le chapitre (et la dérivation) dans un même exercice.' },
    { id: 'v4-vf', name: 'Vrai / Faux du cours', icon: '✅', desc: 'Les théorèmes du chapitre et leurs pièges (réciproques fausses).' },
  ];

  const PROBS = [
    // ================================================================== ÉTUDIER DES VARIATIONS
    {
      id: 'v4-e1', cat: 'v4-etude', level: 1, time: 6, title: 'Trinôme : variations et minimum', ref: 'type manuel ex. 58',
      intro: L`$f(x)=2x^2+8x-10$ sur $\mathbb R$.`,
      qs: [
        { q: L`Calculer $f'(x)$.`, ans: [fx('4x+8')], sol: L`$f'(x)=4x+8$.` },
        { q: L`Dresser le tableau de signes de $f'$ et le tableau de variations de $f$.`,
          ans: [tab("Signe de f'(x)", L`-\infty|-2|+\infty`, 'sign', '-+'), tab('Variations de f', L`-\infty|-2|+\infty`, 'var', 'du')],
          sol: L`$4x+8>0\iff x>-2$. $f$ est décroissante sur $]-\infty;-2]$ et croissante sur $[-2;+\infty[$.` },
        { q: L`En déduire l'extremum de $f$.`, ans: [num('atteint en x =', '-2'), num('minimum =', '-18')],
          sol: L`Minimum $f(-2)=8-16-10=-18$.` },
      ],
    },
    {
      id: 'v4-e2', cat: 'v4-etude', level: 2, time: 10, title: 'Polynôme de degré 3 sur un intervalle', ref: 'type manuel ex. 61',
      intro: L`$f(x)=-x^3+12x^2-36x-24$ sur $[0\,;10]$.`,
      qs: [
        { q: L`Calculer $f'(x)$ et le factoriser.`, ans: [fx('-3(x-2)(x-6)')], sol: L`$f'(x)=-3x^2+24x-36=-3(x^2-8x+12)=-3(x-2)(x-6)$.` },
        { q: L`Tableau de signes de $f'$ et variations de $f$ sur $[0;10]$.`,
          ans: [tab("Signe de f'(x)", L`0|2|6|10`, 'sign', '-+-'), tab('Variations de f', L`0|2|6|10`, 'var', 'dud')],
          sol: L`$-3<0$ et le trinôme $(x-2)(x-6)$ est négatif entre ses racines : $f'<0$ sur $[0;2[$, $f'>0$ sur $]2;6[$, $f'<0$ sur $]6;10]$.` },
        { q: L`Calculer $f(0)$, $f(2)$, $f(6)$ et $f(10)$.`, ans: [num('f(0) =', '-24'), num('f(2) =', '-56'), num('f(6) =', '-24'), num('f(10) =', '-184')],
          sol: L`$f(0)=-24$ ; $f(2)=-8+48-72-24=-56$ ; $f(6)=-216+432-216-24=-24$ ; $f(10)=-1000+1200-360-24=-184$.` },
        { q: L`Maximum et minimum de $f$ sur $[0;10]$.`, ans: [num('max =', '-24'), set('max atteint en x ∈', ['0', '6']), num('min =', '-184')],
          sol: L`Max $-24$ (atteint en 0 et en 6), min $-184$ (en 10). Attention : le minimum local $f(2)=-56$ n'est pas le minimum sur $[0;10]$.` },
      ],
    },
    {
      id: 'v4-e3', cat: 'v4-etude', level: 2, time: 10, title: 'Racine fractionnaire dans le tableau', ref: 'type manuel ex. 78',
      intro: L`$f(x)=x^3-4x^2-3x+5$ sur $[-1\,;4]$.`,
      qs: [
        { q: L`Calculer $f'(x)$ et vérifier que $f'(x)=(3x+1)(x-3)$.`, ans: [fx('(3x+1)(x-3)')], sol: L`$f'(x)=3x^2-8x-3$ et $(3x+1)(x-3)=3x^2-9x+x-3=3x^2-8x-3$ ✓.` },
        { q: L`Tableaux de signes et de variations.`,
          ans: [tab("Signe de f'(x)", L`-1|-\frac13|3|4`, 'sign', '+-+'), tab('Variations de f', L`-1|-\frac13|3|4`, 'var', 'udu')],
          sol: L`Racines $-\dfrac13$ et $3$ ; coefficient de $x^2$ positif : $+$ à l'extérieur des racines.` },
        { q: L`Valeurs aux bornes et aux extremums, puis max et min sur $[-1;4]$.`,
          ans: [num('f(-1) =', '3'), num('f(-1/3) =', '149/27'), num('f(3) =', '-13'), num('f(4) =', '-7'), num('max =', '149/27'), num('min =', '-13')],
          sol: L`$f\left(-\dfrac13\right)=-\dfrac1{27}-\dfrac49+1+5=\dfrac{149}{27}\approx5{,}52$ ; $f(3)=27-36-9+5=-13$. Max $\dfrac{149}{27}$, min $-13$.` },
      ],
    },
    {
      id: 'v4-e4', cat: 'v4-etude', level: 2, time: 15, title: 'Trois fonctions rationnelles', ref: 'type manuel ex. 64 à 69',
      intro: L`Pour chaque fonction : dérivée, tableau, extremum.`,
      qs: [
        { q: L`a) $f(x)=x+\dfrac4x$ sur $]0;+\infty[$.`,
          ans: [fn('(x^2-4)/x^2', "f'(x) =", [0.3, 5]), tab('Variations de f', L`0|2|+\infty`, 'var', 'du', 'f', [0]), num('minimum =', '4')],
          sol: L`$f'(x)=1-\dfrac4{x^2}=\dfrac{x^2-4}{x^2}=\dfrac{(x-2)(x+2)}{x^2}$, du signe de $x-2$ sur $]0;+\infty[$. Min $f(2)=4$.` },
        { q: L`b) $g(x)=\dfrac{x}{x^2+3}$ sur $\mathbb R$.`,
          ans: [fn('(3-x^2)/(x^2+3)^2', "g'(x) =", null, [TR.inv('(x^2-3)/(x^2+3)^2'), TR.quot('1/(2x)')]), tab("Signe de g'(x)", L`-\infty|-\sqrt3|\sqrt3|+\infty`, 'sign', '-+-', "g'(x)"), num('maximum =', 'sqrt(3)/6')],
          sol: L`$g'(x)=\dfrac{(x^2+3)-2x\cdot x}{(x^2+3)^2}=\dfrac{3-x^2}{(x^2+3)^2}$. Max $g(\sqrt3)=\dfrac{\sqrt3}{6}$, min $g(-\sqrt3)=-\dfrac{\sqrt3}6$.` },
        { q: L`c) $h(x)=\dfrac{x^2}{x+1}$ sur $]-1;+\infty[$.`,
          ans: [fn('x(x+2)/(x+1)^2', "h'(x) =", [-0.7, 4]), tab('Variations de h', L`-1|0|+\infty`, 'var', 'du', 'h', [0]), num('minimum =', '0')],
          sol: L`$h'(x)=\dfrac{2x(x+1)-x^2}{(x+1)^2}=\dfrac{x(x+2)}{(x+1)^2}$ ; sur $]-1;+\infty[$, $x+2>0$ : signe de $x$. Min $h(0)=0$.` },
      ],
    },
    {
      id: 'v4-e5', cat: 'v4-etude', level: 2, time: 12, title: 'Quotient sur un intervalle fermé', ref: 'type manuel ex. 73',
      intro: L`$f(x)=\dfrac{x^2+7x+1}{x-1}$ sur $[2\,;6]$.`,
      qs: [
        { q: L`Montrer que $f'(x)=\dfrac{(x-4)(x+2)}{(x-1)^2}$.`, ans: [fx('(x-4)(x+2)/(x-1)^2', [2, 6])],
          sol: L`$f'(x)=\dfrac{(2x+7)(x-1)-(x^2+7x+1)}{(x-1)^2}=\dfrac{x^2-2x-8}{(x-1)^2}=\dfrac{(x-4)(x+2)}{(x-1)^2}$.` },
        { q: L`Variations de $f$ sur $[2;6]$, puis extremums.`, ans: [tab('Variations de f', L`2|4|6`, 'var', 'du'), num('f(4) =', '15'), num('max =', '19'), num('min =', '15')],
          sol: L`Sur $[2;6]$, $x+2>0$ et $(x-1)^2>0$ : signe de $x-4$. $f(2)=19$, $f(4)=15$, $f(6)=\dfrac{79}{5}=15{,}8$. Max 19, min 15.` },
      ],
    },

    // ================================================================== EXTREMUMS ET ENCADREMENTS
    {
      id: 'v4-x1', cat: 'v4-extr', level: 2, time: 12, title: 'Fonction bicarrée : 3 extremums', ref: 'type manuel ex. 95',
      intro: L`$f(x)=x^4-8x^2+10$ sur $\mathbb R$.`,
      qs: [
        { q: L`Calculer et factoriser $f'(x)$.`, ans: [fx('4x(x-2)(x+2)')], sol: L`$f'(x)=4x^3-16x=4x(x^2-4)=4x(x-2)(x+2)$.` },
        { q: L`Tableaux de signes et de variations.`,
          ans: [tab("Signe de f'(x)", L`-\infty|-2|0|2|+\infty`, 'sign', '-+-+'), tab('Variations de f', L`-\infty|-2|0|2|+\infty`, 'var', 'dudu')],
          sol: L`Trois facteurs : tableau à 3 lignes. $f'$ : $-$, $+$, $-$, $+$.` },
        { q: L`Valeurs des extremums locaux, puis min et max de $f$ sur $[-3;3]$.`,
          ans: [num('f(-2) = f(2) =', '-6'), num('f(0) =', '10'), num('min sur [-3;3] =', '-6'), num('max sur [-3;3] =', '19')],
          sol: L`$f(\pm2)=16-32+10=-6$, $f(0)=10$, $f(\pm3)=81-72+10=19$. Sur $[-3;3]$ : min $-6$, max $19$.` },
        { q: L`Calculer $f(7)$.`, ans: [num('f(7) =', '2019')], sol: L`$2401-392+10=2019$.` },
      ],
    },
    {
      id: 'v4-x2', cat: 'v4-extr', level: 2, time: 14, title: 'Encadrer une fonction', ref: 'type manuel ex. 92, 96, 97',
      intro: L`Déterminer les extremums pour encadrer chaque fonction.`,
      qs: [
        { q: L`a) $f(x)=3\sqrt x-x\sqrt x$ sur $[0;+\infty[$ : dérivée sur $]0;+\infty[$, variations, maximum.`,
          ans: [fn('(3-3x)/(2sqrt(x))', "f'(x) =", [0.2, 5]), tab('Variations de f', L`0|1|+\infty`, 'var', 'ud'), num('maximum =', '2')],
          hints: [L`$(x\sqrt x)'=\sqrt x+x\times\dfrac{1}{2\sqrt x}=\dfrac32\sqrt x$.`],
          sol: L`$f'(x)=\dfrac{3}{2\sqrt x}-\dfrac32\sqrt x=\dfrac{3-3x}{2\sqrt x}$ : $+$ sur $]0;1[$, $-$ après. Max $f(1)=2$, donc $f(x)\leq2$.` },
        { q: L`b) $g(x)=x^3-3x$ sur $[-2;3]$ : encadrer $g(x)$.`,
          ans: [tab('Variations de g', L`-2|-1|1|3`, 'var', 'udu', 'g'), num('min =', '-2'), num('max =', '18')],
          sol: L`$g'(x)=3(x-1)(x+1)$. $g(-2)=-2$, $g(-1)=2$, $g(1)=-2$, $g(3)=18$ : $-2\leq g(x)\leq18$.` },
        { q: L`c) $k(x)=\dfrac{x}{x^2+4}$ sur $\mathbb R$ : encadrer $k(x)$.`,
          ans: [fn('(4-x^2)/(x^2+4)^2', "k'(x) ="), num('min =', '-1/4'), num('max =', '1/4')],
          sol: L`$k'(x)=\dfrac{4-x^2}{(x^2+4)^2}$ : min $k(-2)=-\dfrac14$, max $k(2)=\dfrac14$. Donc $-\dfrac14\leq k(x)\leq\dfrac14$.` },
      ],
    },

    // ================================================================== INÉGALITÉS ET POSITIONS RELATIVES
    {
      id: 'v4-i1', cat: 'v4-pos', level: 2, time: 12, title: 'Courbe et tangente : qui est au-dessus ?', ref: 'type manuel ex. 104, 108',
      intro: L`$f(x)=x^3+x^2-x-1$ sur $\mathbb R$ et $\mathcal C_f$ sa courbe.`,
      qs: [
        { q: L`Équation de la tangente $T$ à $\mathcal C_f$ au point d'abscisse 1.`, ans: [line('4x-4')], sol: L`$f(1)=0$, $f'(x)=3x^2+2x-1$, $f'(1)=4$ : $y=4x-4$.` },
        { q: L`Factoriser $f(x)-(4x-4)$ (on sait que 1 est racine double).`, ans: [fn('(x-1)^2(x+3)', 'f(x) − (4x − 4) =')],
          hints: [L`$f(x)-(4x-4)=x^3+x^2-5x+3$. Cherche $(x-1)^2(x+c)$ et identifie le terme constant.`],
          sol: L`$x^3+x^2-5x+3=(x-1)^2(x+3)$ (développer pour vérifier).` },
        { q: L`Position relative de $\mathcal C_f$ et $T$.`,
          ans: [choice('Position', [L`$\mathcal C_f$ au-dessus de $T$ sur $]-3;+\infty[$, en dessous sur $]-\infty;-3[$`, L`$\mathcal C_f$ toujours au-dessus de $T$`, L`$\mathcal C_f$ au-dessus de $T$ sur $]1;+\infty[$ seulement`], 0)],
          sol: L`$(x-1)^2\geq0$ : le signe est celui de $x+3$. Au-dessus pour $x>-3$ (contact en $x=1$), en dessous pour $x<-3$.` },
      ],
    },
    {
      id: 'v4-i2', cat: 'v4-pos', level: 2, time: 14, title: 'Position de deux courbes, fonction auxiliaire', ref: 'type manuel ex. 100, 102, 106',
      intro: L`**Partie A.** $f(x)=x$ et $g(x)=\dfrac{-x^2+2x+1}{x^2+1}$. **Partie B.** $u(x)=2x^3-x^2+2$ et $k(x)=x^2-x-\dfrac2x$ sur $]0;+\infty[$.`,
      qs: [
        { q: L`A. Montrer que $f(x)-g(x)=\dfrac{(x-1)(x+1)^2}{x^2+1}$, puis donner la position des courbes.`,
          ans: [fn('(x-1)(x+1)^2/(x^2+1)', 'f(x) − g(x) ='), choice('Position', [L`$\mathcal C_f$ au-dessus de $\mathcal C_g$ sur $]1;+\infty[$, en dessous sur $]-\infty;1[$ (contact en $-1$)`, L`$\mathcal C_f$ au-dessus de $\mathcal C_g$ sur $]-1;1[$`, L`$\mathcal C_f$ toujours au-dessus`], 0)],
          sol: L`$x(x^2+1)-(-x^2+2x+1)=x^3+x^2-x-1=(x-1)(x+1)^2$. $(x+1)^2\geq0$, $x^2+1>0$ : signe de $x-1$.` },
        { q: L`B. Variations de $u$ sur $[0;+\infty[$ ; minimum.`, ans: [tab('Variations de u', L`0|\frac13|+\infty`, 'var', 'du', 'u'), num('minimum =', '53/27')],
          sol: L`$u'(x)=6x^2-2x=2x(3x-1)$. Min $u\left(\dfrac13\right)=\dfrac2{27}-\dfrac19+2=\dfrac{53}{27}>0$, donc $u(x)>0$.` },
        { q: L`B. Montrer que $k'(x)=\dfrac{u(x)}{x^2}$ et conclure sur les variations de $k$.`,
          ans: [fn('(2x^3-x^2+2)/x^2', "k'(x) =", [0.3, 4]), choice('Donc k est', ['strictement croissante sur ]0;+∞[', 'strictement décroissante sur ]0;+∞[', 'décroissante puis croissante'], 0)],
          sol: L`$k'(x)=2x-1+\dfrac{2}{x^2}=\dfrac{2x^3-x^2+2}{x^2}=\dfrac{u(x)}{x^2}>0$ : $k$ est strictement croissante. C'est la méthode de la **fonction auxiliaire**.` },
      ],
    },

    // ================================================================== OPTIMISATION
    {
      id: 'v4-o1', cat: 'v4-optim', level: 2, time: 12, title: 'Enclos et abonnements', ref: 'type manuel ex. 49 et 84',
      intro: L`**a)** Un enclos rectangulaire est bordé par une rivière ; on dispose de 120 m de clôture pour les 3 autres côtés. On note $x$ la longueur des côtés perpendiculaires à la rivière. **b)** Un magazine a 10 000 abonnés à 50 € par an. Chaque hausse de 1 € fait perdre 50 abonnés. On note $p$ le prix.`,
      qs: [
        { q: L`a) Aire $A(x)$, valeur de $x$ qui la maximise, aire maximale.`, ans: [fn('x(120-2x)', 'A(x) =', [1, 59]), num('x =', '30'), num('aire max (m²) =', '1800')],
          sol: L`$A(x)=x(120-2x)=120x-2x^2$, $A'(x)=120-4x$ : max en $x=30$, $A=30\times60=1800$ m².` },
        { q: L`b) Nombre d'abonnés $n(p)$, recette $R(p)$, prix optimal.`,
          ans: [{ label: 'n(p) =', type: 'expr', v: '12500-50p', vars: ['p'], dom: { p: [50, 200] } }, { label: 'R(p) =', type: 'expr', v: '-50p^2+12500p', vars: ['p'], dom: { p: [50, 200] } }, num('prix optimal (€) =', '125'), num('abonnés =', '6250')],
          sol: L`$n(p)=10000-50(p-50)=12500-50p$ ; $R(p)=p\,n(p)=-50p^2+12500p$ ; $R'(p)=12500-100p=0\iff p=125$ : 6250 abonnés, recette $781\,250$ € (au lieu de $500\,000$).` },
      ],
    },
    {
      id: 'v4-o2', cat: 'v4-optim', level: 2, time: 10, title: 'Quadrilatère inscrit dans un rectangle', ref: 'type manuel ex. 113',
      intro: L`$ABCD$ est un rectangle avec $AB=8$ et $BC=6$. On place $M\in[AB]$, $N\in[BC]$, $P\in[CD]$, $Q\in[DA]$ avec $AM=BN=CP=DQ=x$, $x\in[0;6]$.`,
      qs: [
        { q: L`Montrer que l'aire de $MNPQ$ vaut $A(x)=2x^2-14x+48$.`, ans: [fn('2x^2-14x+48', 'A(x) =', [0, 6])],
          hints: [L`Enlève à l'aire du rectangle les 4 triangles rectangles des coins (deux à deux identiques).`],
          sol: L`$A(x)=48-2\times\dfrac{x(8-x)}2-2\times\dfrac{x(6-x)}2=48-8x+x^2-6x+x^2=2x^2-14x+48$.` },
        { q: L`Pour quelle valeur de $x$ l'aire est-elle minimale ? Valeur ?`, ans: [num('x =', '3.5'), num('aire min =', '23.5')],
          sol: L`$A'(x)=4x-14$ : min en $x=3{,}5$, $A(3{,}5)=24{,}5-49+48=23{,}5$.` },
      ],
    },
    {
      id: 'v4-o3', cat: 'v4-optim', level: 3, time: 15, title: 'Boîte de 1 L et puissance maximale', ref: 'type manuel ex. 88 et 112',
      intro: L`**a)** Une boîte fermée a une base carrée de côté $x$ dm et un volume de 1 dm³. **b)** Un générateur alimente une résistance $R$ (en ohms) ; la puissance reçue est $P(R)=\dfrac{9R}{(R+0{,}5)^2}$ pour $R>0$.`,
      qs: [
        { q: L`a) Hauteur, surface totale $S(x)$, dimensions qui minimisent la surface.`,
          ans: [fn('1/x^2', 'hauteur =', [0.3, 4]), fn('2x^2+4/x', 'S(x) =', [0.3, 4]), num('x =', '1'), num('S min (dm²) =', '6')],
          sol: L`$h=\dfrac1{x^2}$ ; $S(x)=2x^2+4xh=2x^2+\dfrac4x$ ; $S'(x)=4x-\dfrac4{x^2}=\dfrac{4(x^3-1)}{x^2}$ : min en $x=1$, $S=6$ dm². La boîte optimale est un **cube**.` },
        { q: L`b) Calculer $P'(R)$ et la puissance maximale.`,
          ans: [{ label: "P'(R) =", type: 'expr', v: '9(0.5-R)/(R+0.5)^3', vars: ['R'], dom: { R: [0.1, 4] } }, num('R =', '0.5'), num('P max (W) =', '4.5')],
          sol: L`$P'(R)=\dfrac{9(R+0{,}5)^2-9R\times2(R+0{,}5)}{(R+0{,}5)^4}=\dfrac{9(0{,}5-R)}{(R+0{,}5)^3}$ : max en $R=0{,}5$ Ω, $P=\dfrac{4{,}5}{1}=4{,}5$ W.` },
      ],
    },

    // ================================================================== SYNTHÈSE
    {
      id: 'v4-s1', cat: 'v4-synth', level: 3, time: 20, title: 'Étude complète + tangente + position', ref: 'type manuel ex. 137',
      intro: L`$f(x)=-2x^3+3x^2+12x+15$ sur $\mathbb R$.`,
      qs: [
        { q: L`Calculer et factoriser $f'(x)$.`, ans: [fx('-6(x-2)(x+1)')], sol: L`$f'(x)=-6x^2+6x+12=-6(x^2-x-2)=-6(x-2)(x+1)$.` },
        { q: L`Tableau de variations et extremums locaux.`, ans: [tab('Variations de f', L`-\infty|-1|2|+\infty`, 'var', 'dud'), num('min local =', '8'), num('max local =', '35')],
          sol: L`$f'<0$ sur $]-\infty;-1[$, $>0$ sur $]-1;2[$, $<0$ après. $f(-1)=8$, $f(2)=35$.` },
        { q: L`Tangente $T$ au point d'abscisse 1 ; valeur approchée de $f(1{,}01)$.`, ans: [line('12x+16'), num('f(1,01) ≈', '28.12')],
          sol: L`$f(1)=28$, $f'(1)=12$ : $y=12x+16$. $f(1{,}01)\approx12\times1{,}01+16=28{,}12$.` },
        { q: L`Factoriser $f(x)-(12x+16)$ et en déduire la position de $\mathcal C_f$ par rapport à $T$.`,
          ans: [fn('-(x-1)^2(2x+1)', 'f(x) − (12x+16) ='), choice('Position', [L`au-dessus sur $]-\infty;-\frac12[$, en dessous sur $]-\frac12;+\infty[$`, L`en dessous partout`, L`au-dessus sur $]-\frac12;+\infty[$`], 0)],
          sol: L`$f(x)-(12x+16)=-2x^3+3x^2-1=-(x-1)^2(2x+1)$ : du signe de $-(2x+1)$.` },
      ],
    },
    {
      id: 'v4-s2', cat: 'v4-synth', level: 3, time: 15, title: 'Méthode de Newton : approcher √720', ref: 'type manuel ex. 120',
      intro: L`$f(x)=x^2-720$. On part de $x_0=26$ et on remplace la courbe par sa tangente : $x_{n+1}$ est l'abscisse du point où la tangente en $x_n$ coupe l'axe des abscisses.`,
      qs: [
        { q: L`Équation de la tangente $T_0$ en $x_0=26$, puis $x_1$.`, ans: [line('52x-1396'), num('x₁ =', '349/13')],
          sol: L`$f(26)=-44$, $f'(26)=52$ : $y=52(x-26)-44=52x-1396$. $y=0\iff x_1=\dfrac{1396}{52}=\dfrac{349}{13}\approx26{,}846$.` },
        { q: L`En notant $u=x_n$, montrer que $x_{n+1}=\dfrac{u}{2}+\dfrac{360}{u}$.`, ans: [{ label: 'xₙ₊₁ =', type: 'expr', v: 'u/2+360/u', vars: ['u'], dom: { u: [10, 40] } }],
          sol: L`Tangente en $u$ : $y=2u(x-u)+u^2-720$. $y=0\iff x=u-\dfrac{u^2-720}{2u}=\dfrac u2+\dfrac{360}u$.` },
        { q: L`Calculer $x_2$ (4 décimales) et comparer à $\sqrt{720}\approx26{,}8328$.`, ans: [num('x₂ ≈', '26.8328', 1e-4)],
          sol: L`$x_2=\dfrac{x_1}2+\dfrac{360}{x_1}\approx26{,}83282$ : déjà 5 chiffres exacts !` },
      ],
    },

    // ================================================================== VRAI / FAUX
    {
      id: 'v4-vf1', cat: 'v4-vf', level: 1, time: 6, title: 'Vrai / Faux : dérivée et variations', ref: 'type manuel ex. 74 à 76, 81, 93',
      intro: L`Justifier chaque réponse (preuve ou contre-exemple).`,
      qs: [
        { q: L`Si $f'(x)>0$ pour tout $x$ d'un intervalle $I$, alors $f$ est strictement croissante sur $I$.`, ans: [vf(true)], sol: L`**Vrai** : c'est le théorème du cours.` },
        { q: L`Si $f'(a)=0$, alors $f$ admet un extremum local en $a$.`, ans: [vf(false)], sol: L`**Faux** : $f(x)=x^3$, $f'(0)=0$ mais $f$ est croissante (pas d'extremum en 0). Il faut que $f'$ **change de signe**.` },
        { q: L`Si $f$ est dérivable sur $]a;b[$ et admet un maximum local en $c\in\,]a;b[$, alors $f'(c)=0$.`, ans: [vf(true)], sol: L`**Vrai** (c'est le sens direct du théorème ; la réciproque est fausse).` },
        { q: L`$f(x)=\dfrac{5x-12}{x^2+1}$ est décroissante sur $[0;5]$.`, ans: [vf(false)],
          sol: L`**Faux** : $f'(x)=\dfrac{-5x^2+24x+5}{(x^2+1)^2}=\dfrac{-(5x+1)(x-5)}{(x^2+1)^2}\geq0$ sur $[0;5]$ : $f$ est **croissante**.` },
        { q: L`Si $f'(x)\leq0$ sur $[1;3]$, alors $f(3)\leq f(1)$.`, ans: [vf(true)], sol: L`**Vrai** : $f$ est décroissante sur $[1;3]$.` },
        { q: L`$x\mapsto x^3-3x$ est croissante sur $\mathbb R$.`, ans: [vf(false)], sol: L`**Faux** : la dérivée $3(x^2-1)$ est négative sur $]-1;1[$.` },
      ],
    },
  ];

  Lecons.add('ch4', CATS, PROBS);
})();
