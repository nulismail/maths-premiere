// Banque de problèmes — Chapitre 2 « Suites numériques » (manuel p. 72 à 103).
// Énoncés construits sur le modèle des exercices du manuel (numéros indiqués en « ref ») ; réponses vérifiées.
(function () {
  const { L, num, set, vf, choice } = Lecons.h;
  // expression en n (formule explicite, somme…)
  const en = (v, label, dom = [0.5, 6], traps) => ({ label, type: 'expr', v, vars: ['n'], dom: { n: dom }, traps });
  const py = (code) => `<pre class="py">${code}</pre>`;

  const CATS = [
    { id: 's2-rev', name: 'Réactiver ses acquis', icon: '🔧', desc: 'Les calculs dont tout le chapitre a besoin : f(n + 1), puissances, fractions, pourcentages.' },
    { id: 's2-gen', name: 'Modes de génération', icon: '🔢', desc: 'Formule explicite ou relation de récurrence : calculer des termes, ne pas confondre uₙ₊₁ et uₙ + 1.' },
    { id: 's2-arith', name: 'Suites arithmétiques', icon: '➕', desc: 'uₙ = u₀ + nr, sommes 1 + 2 + … + n, problèmes.' },
    { id: 's2-geo', name: 'Suites géométriques', icon: '✖️', desc: 'uₙ = u₀ × qⁿ, sommes 1 + q + … + qⁿ, pourcentages.' },
    { id: 's2-var', name: 'Sens de variation', icon: '📈', desc: 'Signe de uₙ₊₁ − uₙ, cas des suites arithmétiques et géométriques.' },
    { id: 's2-lim', name: 'Conjecturer une limite', icon: '♾️', desc: 'Tableaux de valeurs, programmes : vers quoi la suite se rapproche-t-elle ?' },
    { id: 's2-algo', name: 'Algorithmes et Python', icon: '🐍', desc: 'Boucles, seuils, lire un programme.' },
    { id: 's2-pb', name: 'Problèmes et modélisation', icon: '🧭', desc: 'Suite auxiliaire, modèle arithmético-géométrique.' },
    { id: 's2-ouv', name: 'Aller plus loin et recherche', icon: '🚀', desc: 'Les plus durs du manuel (p. 102-103) : sommes télescopiques, récurrence double, questions ouvertes.' },
    { id: 's2-vf', name: 'Vrai / Faux du cours', icon: '✅', desc: 'Les pièges classiques sur les suites.' },
    { id: 's2-bac', name: 'Automatismes du bac', icon: '🎓', desc: 'QCM sans calculatrice, comme la première partie de l’épreuve.' },
    { id: 's2-ds', name: 'DS blanc : Suites (format de ton prof)', icon: '📝', ds: 75,
      desc: 'Sujet complet en 5 exercices sans calculatrice, du plus mécanique au plus « problème », comme les DS de ton prof. Rédige : phrases de conclusion et justifications comptent.' },
  ];

  const PROBS = [
    // ================================================================== MODES DE GÉNÉRATION
    {
      id: 's2-g1', cat: 's2-gen', kind: 'app', level: 1, time: 8, title: 'Explicite ou récurrence ?', ref: 'type manuel ex. 75 p. 91',
      intro: L`$u_n=3n-2$ pour tout $n\in\mathbb N$, et $(v_n)$ définie par $v_0=-2$ et $v_{n+1}=3v_n-2$.`,
      qs: [
        { q: L`Calculer $u_1$, $u_2$ et $u_4$.`, ans: [num('u₁ =', '1'), num('u₂ =', '4'), num('u₄ =', '10')], sol: L`$u_1=1$, $u_2=4$, $u_4=10$ (on remplace $n$ directement).` },
        { q: L`Calculer $v_1$, $v_2$, $v_3$ et $v_4$.`, ans: [num('v₁ =', '-8'), num('v₂ =', '-26'), num('v₃ =', '-80'), num('v₄ =', '-242')],
          sol: L`Il faut calculer de proche en proche : $v_1=3(-2)-2=-8$, $v_2=-26$, $v_3=-80$, $v_4=-242$.` },
        { q: L`Calculer $u_{100}$. Pourquoi est-ce plus rapide que $v_{100}$ ?`, ans: [num('u₁₀₀ =', '298')],
          sol: L`$u_{100}=298$ directement ; pour $v_{100}$ il faudrait calculer les 99 termes précédents.` },
      ],
    },
    {
      id: 's2-g2', cat: 's2-gen', kind: 'app', level: 2, time: 10, title: 'Le piège uₙ₊₁ ≠ uₙ + 1', ref: 'type manuel ex. 76, 80, 139 p. 91 et p. 99',
      intro: L`$u_n=2n^2-1$ ; $v_0=2$ et $v_{n+1}=2v_n^2-1$ ; $w_0=3$ et $w_{n+1}=0{,}5\,w_n-7$.`,
      qs: [
        { q: L`Exprimer $u_{n+1}$ en fonction de $n$ (forme développée).`, ans: [en('2n^2+4n+1', 'uₙ₊₁ =', [0.5, 6], [{ v: '2n^2', m: L`Ça, c'est $u_n+1$ ! Il faut remplacer $n$ par $n+1$ : $2(n+1)^2-1$.` }])],
          sol: L`$u_{n+1}=2(n+1)^2-1=2n^2+4n+1$ (et non $u_n+1=2n^2$).` },
        { q: L`Calculer $u_4$, puis $v_1$, $v_2$, $v_3$.`, ans: [num('u₄ =', '31'), num('v₁ =', '7'), num('v₂ =', '97'), num('v₃ =', '18817')],
          sol: L`$u_4=31$. $v_1=2\times4-1=7$, $v_2=2\times49-1=97$, $v_3=2\times9409-1=18817$. Même fonction $x\mapsto2x^2-1$, mais l'une est explicite, l'autre récurrente.` },
        { q: L`Calculer $w_1$, $w_2$, $w_3$.`, ans: [num('w₁ =', '-5.5'), num('w₂ =', '-9.75'), num('w₃ =', '-11.875')],
          sol: L`$w_1=1{,}5-7=-5{,}5$ ; $w_2=-2{,}75-7=-9{,}75$ ; $w_3=-4{,}875-7=-11{,}875$.` },
      ],
    },
    {
      id: 's2-g3', cat: 's2-gen', kind: 'pb', level: 2, time: 12, title: 'Conjecturer une formule, suite périodique', ref: 'type manuel ex. 140, 156 p. 99 et p. 102',
      intro: L`$(u_n)$ : $u_0=4$ et $u_{n+1}=2u_n-3$. $(a_n)$ : $a_0=2$ et $a_{n+1}=\dfrac{1}{1-a_n}$.`,
      qs: [
        { q: L`Calculer $u_1$, $u_2$, $u_3$.`, ans: [num('u₁ =', '5'), num('u₂ =', '7'), num('u₃ =', '11')], sol: L`$5$, $7$, $11$.` },
        { q: L`On pose $v_n=u_n-3$. Montrer que $(v_n)$ est géométrique, puis donner $u_n$ en fonction de $n$ et $u_{15}$.`,
          ans: [num('raison q =', '2'), en('2^n+3', 'uₙ ='), num('u₁₅ =', '32771')],
          sol: L`$v_{n+1}=u_{n+1}-3=2u_n-6=2v_n$ : géométrique de raison 2, $v_0=1$. Donc $v_n=2^n$ et $u_n=2^n+3$ ; $u_{15}=32768+3=32771$.` },
        { q: L`Calculer $a_1$, $a_2$, $a_3$. En déduire $a_{100}$.`, ans: [num('a₁ =', '-1'), num('a₂ =', '1/2'), num('a₃ =', '2'), num('a₁₀₀ =', '-1')],
          sol: L`$a_1=-1$, $a_2=\dfrac12$, $a_3=2=a_0$ : la suite est **périodique de période 3**. $100=3\times33+1$ donc $a_{100}=a_1=-1$.` },
      ],
    },

    // ================================================================== ARITHMÉTIQUES
    {
      id: 's2-a1', cat: 's2-arith', kind: 'app', level: 1, time: 10, title: 'Formule explicite et somme', ref: 'type manuel ex. 100, 101, 109 p. 93 et p. 94',
      intro: L`Trois suites arithmétiques.`,
      qs: [
        { q: L`a) $u_0=3$, raison $2$ : $u_n$, $u_6$ et $S=u_0+u_1+\dots+u_{10}$.`, ans: [en('3+2n', 'uₙ ='), num('u₆ =', '15'), num('S =', '143')],
          sol: L`$u_n=3+2n$, $u_6=15$. $S=11\times\dfrac{u_0+u_{10}}{2}=11\times\dfrac{3+23}2=143$ (11 termes !).` },
        { q: L`b) $u_1=8$ et $u_5=-12$ : raison, $u_0$, $u_{14}$ et $u_0+\dots+u_{12}$.`, ans: [num('r =', '-5'), num('u₀ =', '13'), num('u₁₄ =', '-57'), num('somme =', '-221')],
          sol: L`$u_5=u_1+4r\Rightarrow r=-5$, $u_0=13$, $u_n=13-5n$, $u_{14}=-57$. Somme de 13 termes : $13\times\dfrac{13+(-47)}2=-221$.` },
        { q: L`c) $u_n=-2+7n$ : pour quel $n$ a-t-on $u_n=1006$ ?`, ans: [num('n =', '144')], sol: L`$7n=1008\iff n=144$.` },
      ],
    },
    {
      id: 's2-a2', cat: 's2-arith', kind: 'app', level: 2, time: 8, title: 'Sommes de termes consécutifs', ref: 'type manuel ex. 50, 55, 145 p. 89 et p. 99',
      intro: L`Rappel : $1+2+\dots+n=\dfrac{n(n+1)}2$ ; somme de termes arithmétiques $=\text{nombre de termes}\times\dfrac{\text{premier}+\text{dernier}}2$.`,
      qs: [
        { q: L`Calculer $1+2+\dots+10$ et $1+2+\dots+99$.`, ans: [num('1+…+10 =', '55'), num('1+…+99 =', '4950')], sol: L`$\dfrac{10\times11}2=55$ ; $\dfrac{99\times100}2=4950$.` },
        { q: L`$w_n=7-2n$. Calculer $S=w_1+w_2+\dots+w_{13}$.`, ans: [num('S =', '-91')], sol: L`13 termes, $w_1=5$, $w_{13}=-19$ : $S=13\times\dfrac{5-19}2=-91$.` },
        { q: L`Exprimer $1+3+5+\dots+(2n-1)$ (somme des $n$ premiers impairs) en fonction de $n$.`, ans: [en('n^2', 'somme =')],
          sol: L`$n$ termes, premier 1, dernier $2n-1$ : $n\times\dfrac{1+2n-1}{2}=n^2$.` },
      ],
    },
    {
      id: 's2-a3', cat: 's2-arith', kind: 'pb', level: 2, time: 8, title: 'Abonnement qui augmente chaque mois', ref: 'type manuel ex. 110 p. 94',
      intro: L`Un abonnement coûte 30 € le 1er mois, puis augmente de 1,50 € chaque mois. $u_n$ = prix du $n$-ième mois ($u_1=30$).`,
      qs: [
        { q: L`Nature de la suite, $u_n$ en fonction de $n$, prix du 12e mois.`, ans: [choice('Suite', ['arithmétique de raison 1,5', 'géométrique de raison 1,5', 'ni l\'un ni l\'autre'], 0), en('30+1.5(n-1)', 'uₙ =', [1, 30]), num('u₁₂ =', '46.5')],
          sol: L`Arithmétique (on **ajoute** 1,50 €) : $u_n=30+1{,}5(n-1)$, $u_{12}=46{,}50$ €.` },
        { q: L`Coût total sur 2 ans.`, ans: [num('total (€) =', '1134')], sol: L`$u_{24}=64{,}5$ ; $S=24\times\dfrac{30+64{,}5}2=1134$ €.` },
      ],
    },

    // ================================================================== GÉOMÉTRIQUES
    {
      id: 's2-q1', cat: 's2-geo', kind: 'app', level: 1, time: 10, title: 'Formule explicite et somme', ref: 'type manuel ex. 59, 63, 117 p. 89 et p. 95',
      intro: L`Rappel : $1+q+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$ ($q\neq1$).`,
      qs: [
        { q: L`a) $w_0=3$, raison 4 : $w_1$, $w_2$, $w_3$ et $w_n$.`, ans: [num('w₁ =', '12'), num('w₂ =', '48'), num('w₃ =', '192'), en('3*4^n', 'wₙ =')],
          sol: L`$12$, $48$, $192$ ; $w_n=3\times4^n$.` },
        { q: L`b) $v_n=2\times3^n$ : $v_9$, puis $S=v_0+\dots+v_8$ et $S'=v_1+\dots+v_9$.`, ans: [num('v₉ =', '39366'), num('S =', '19682'), num('S\' =', '59046')],
          sol: L`$v_9=2\times19683=39366$. $S=2\times\dfrac{1-3^9}{1-3}=3^9-1=19682$. $S'=3S=59046$.` },
        { q: L`c) Calculer $1+\dfrac13+\left(\dfrac13\right)^2+\dots+\left(\dfrac13\right)^{12}$ (forme exacte).`, ans: [num('somme =', '1.5(1-3^(-13))')],
          sol: L`13 termes : $\dfrac{1-(1/3)^{13}}{1-1/3}=\dfrac32\left(1-\dfrac1{3^{13}}\right)$.` },
      ],
    },
    {
      id: 's2-q2', calc: true, cat: 's2-geo', kind: 'app', level: 2, time: 10, title: 'Sommes géométriques', ref: 'type manuel ex. 58, 120 p. 89 et p. 95',
      intro: L`Attention au **nombre de termes** : de $q^0$ à $q^n$, il y en a $n+1$.`,
      qs: [
        { q: L`$w_n=4\left(\dfrac13\right)^{n-1}$ pour $n\geq1$ : calculer $w_1+\dots+w_{10}$ (forme exacte).`, ans: [num('somme =', '6(1-3^(-10))')],
          sol: L`Premier terme 4, raison $\dfrac13$, 10 termes : $4\times\dfrac{1-(1/3)^{10}}{2/3}=6\left(1-\dfrac1{3^{10}}\right)$.` },
        { q: L`Calculer $1+5+5^2+\dots+5^{11}$.`, ans: [num('somme =', '61035156')], sol: L`$\dfrac{5^{12}-1}{4}=61\,035\,156$.` },
        { q: L`Exprimer $1+3+3^2+\dots+3^{n-1}$ en fonction de $n$.`, ans: [en('(3^n-1)/2', 'somme =')], sol: L`$n$ termes : $\dfrac{3^n-1}{3-1}$.` },
      ],
    },
    {
      id: 's2-q3', calc: true, cat: 's2-geo', kind: 'pb', level: 2, time: 12, title: 'Pourcentages et échiquier', ref: 'type manuel ex. 128, 133 p. 96 et p. 97',
      intro: L`**a)** Une production de 2000 unités la 1re année augmente de 10 % par an ($u_0=2000$). **b)** On pose 1 grain de riz sur la 1re case d'un échiquier, 2 sur la 2e, 4 sur la 3e… (64 cases).`,
      qs: [
        { q: L`a) $u_1$, $u_2$, $u_3$, puis $u_n$.`, ans: [num('u₁ =', '2200'), num('u₂ =', '2420'), num('u₃ =', '2662'), en('2000*1.1^n', 'uₙ =')],
          sol: L`Augmenter de 10 % = multiplier par 1,1 : $u_n=2000\times1{,}1^n$.` },
        { q: L`a) Production totale sur les 20 premières années ($u_0+\dots+u_{19}$), arrondie à l'unité.`, ans: [num('total ≈', '20000(1.1^20-1)', 1e-3)],
          sol: L`$2000\times\dfrac{1{,}1^{20}-1}{0{,}1}=20000(1{,}1^{20}-1)\approx114\,550$.` },
        { q: L`b) Nombre total de grains sur l'échiquier (forme exacte).`, ans: [num('total =', '2^64-1')],
          sol: L`$1+2+\dots+2^{63}=2^{64}-1\approx1{,}8\times10^{19}$ grains : impossible à réunir !` },
      ],
    },

    // ================================================================== SENS DE VARIATION
    {
      id: 's2-v1', cat: 's2-var', kind: 'app', level: 2, time: 10, title: 'Étudier le signe de uₙ₊₁ − uₙ', ref: 'type manuel ex. 78, 152 p. 91 et p. 101',
      intro: L`$u_n=\dfrac{n+2}{n+1}$, $v_n=n^2-5n$, $w_n=3\times0{,}8^n$.`,
      qs: [
        { q: L`$u_0$, $u_{99}$ et $u_{n+1}-u_n$ (réduit au même dénominateur).`, ans: [num('u₀ =', '2'), num('u₉₉ =', '101/100'), en('-1/((n+1)(n+2))', 'uₙ₊₁ − uₙ =')],
          sol: L`$u_{n+1}-u_n=\dfrac{(n+3)(n+1)-(n+2)^2}{(n+1)(n+2)}=\dfrac{-1}{(n+1)(n+2)}<0$ : $(u_n)$ est **décroissante**.` },
        { q: L`$v_{n+1}-v_n$ et sens de variation de $(v_n)$.`, ans: [en('2n-4', 'vₙ₊₁ − vₙ ='), choice('(vₙ) est', ['croissante à partir du rang 2', 'décroissante', 'croissante'], 0)],
          sol: L`$v_{n+1}-v_n=2n-4\geq0$ pour $n\geq2$ : croissante à partir du rang 2 ($v_0=0$, $v_1=-4$, $v_2=v_3=-6$).` },
        { q: L`Sens de variation de $(w_n)$.`, ans: [choice('(wₙ) est', ['décroissante', 'croissante', 'ni l\'un ni l\'autre'], 0)],
          sol: L`Géométrique de raison $0{,}8\in\,]0;1[$ et $w_0=3>0$ : décroissante.` },
      ],
    },

    // ================================================================== ALGORITHMES
    {
      id: 's2-al1', calc: true, cat: 's2-algo', kind: 'pb', level: 2, time: 10, title: 'Programmes Python et tours de Hanoï', ref: 'type manuel ex. 132, 155 p. 97 et p. 102',
      intro: L`**Programme 1 :**${py('def suite(n):\n    u = 4\n    for i in range(n):\n        u = 2*u - 3\n    return u')}**Programme 2 :**${py('u = 2000\nn = 0\nwhile u &lt; 5000:\n    u = u * 1.1\n    n = n + 1\nprint(n)')}`,
      qs: [
        { q: L`Que renvoie suite(3) ?`, ans: [num('suite(3) =', '11')], sol: L`$4\to5\to7\to11$.` },
        { q: L`Qu'affiche le programme 2 ? Que représente ce nombre ?`, ans: [num('affiche', '10')],
          sol: L`Plus petit $n$ tel que $2000\times1{,}1^n\geq5000$ : $1{,}1^9\approx2{,}36$, $1{,}1^{10}\approx2{,}59$, donc $n=10$ (c'est un **algorithme de seuil**).` },
        { q: L`Tours de Hanoï : $h_1=1$ et $h_{n+1}=2h_n+1$ (nombre de déplacements). $h_2$, $h_3$, $h_5$ et $h_n$.`, ans: [num('h₂ =', '3'), num('h₃ =', '7'), num('h₅ =', '31'), en('2^n-1', 'hₙ =')],
          sol: L`$3$, $7$, $15$, $31$ : $h_n=2^n-1$ (car $h_n+1$ double à chaque étape).` },
      ],
    },

    // ================================================================== PROBLÈMES
    {
      id: 's2-p1', calc: true, cat: 's2-pb', kind: 'pb', level: 3, time: 15, title: 'Médicament : suite arithmético-géométrique', ref: 'type manuel ex. 137, 153 p. 98 et p. 101',
      intro: L`Un patient prend 400 mg d'un médicament chaque jour ; chaque jour, 25 % de la quantité présente est éliminée. $a_0=400$ et $a_{n+1}=0{,}75\,a_n+400$.`,
      qs: [
        { q: L`Calculer $a_1$ et $a_2$.`, ans: [num('a₁ =', '700'), num('a₂ =', '925')], sol: L`$a_1=300+400=700$ ; $a_2=525+400=925$.` },
        { q: L`On pose $b_n=a_n-1600$. Montrer que $(b_n)$ est géométrique ; donner $b_0$ et $a_n$.`, ans: [num('q =', '0.75'), num('b₀ =', '-1200'), en('1600-1200*0.75^n', 'aₙ =')],
          sol: L`$b_{n+1}=0{,}75a_n+400-1600=0{,}75(a_n-1600)=0{,}75\,b_n$. $b_0=-1200$, $a_n=1600-1200\times0{,}75^n$.` },
        { q: L`La quantité peut-elle dépasser 1600 mg ? À partir de quel jour dépasse-t-elle 1500 mg ?`, ans: [vf(false), num('n =', '9')],
          sol: L`$1200\times0{,}75^n>0$ donc $a_n<1600$ : **non**. $a_n\geq1500\iff0{,}75^n\leq\dfrac1{12}$ : $0{,}75^8\approx0{,}100$, $0{,}75^9\approx0{,}075$ donc $n=9$.` },
      ],
    },

    // ================================================================== VRAI / FAUX
    {
      id: 's2-vf1', cat: 's2-vf', kind: 'app', level: 1, time: 6, title: 'Vrai / Faux : suites', ref: 'type manuel ex. 53, 62, 107 p. 89 et p. 94',
      intro: L`Justifier chaque réponse.`,
      qs: [
        { q: L`La suite $u_n=n^2$ est arithmétique.`, ans: [vf(false)], sol: L`**Faux** : $u_1-u_0=1$, $u_2-u_1=3$ : la différence n'est pas constante.` },
        { q: L`Une suite géométrique de raison $-2$ est décroissante.`, ans: [vf(false)], sol: L`**Faux** : les termes changent de signe ($1,-2,4,-8\dots$), elle n'est pas monotone.` },
        { q: L`Une suite arithmétique de raison $r>0$ est croissante.`, ans: [vf(true)], sol: L`**Vrai** : $u_{n+1}-u_n=r>0$.` },
        { q: L`$1+2+\dots+100=5050$.`, ans: [vf(true)], sol: L`**Vrai** : $\dfrac{100\times101}2$.` },
        { q: L`$1+2+4+\dots+2^9=1023$.`, ans: [vf(true)], sol: L`**Vrai** : $2^{10}-1=1023$ (10 termes).` },
      ],
    },

    // ================================================================== AJOUTS : MODES DE GÉNÉRATION
    {
      id: 's2-g4', cat: 's2-gen', kind: 'app', level: 1, time: 8, title: 'Suite définie par une fonction', ref: 'type manuel ex. 76, 81 p. 91',
      intro: L`$u_n=f(n)$ pour tout $n\in\mathbb N$, avec $f(x)=\dfrac{2x+1}{x+3}$.`,
      qs: [
        { q: L`Calculer $u_0$, $u_1$ et $u_5$ (valeurs exactes).`, ans: [num('u₀ =', '1/3'), num('u₁ =', '3/4'), num('u₅ =', '11/8')],
          sol: L`$u_0=f(0)=\dfrac13$, $u_1=\dfrac34$, $u_5=\dfrac{11}{8}$.` },
        { q: L`Exprimer $u_{n+1}$, puis $u_{2n}$, en fonction de $n$.`,
          ans: [en('(2n+3)/(n+4)', 'uₙ₊₁ =', [0.5, 6], [{ v: '(2n+1)/(n+3)+1', m: L`Ça, c'est $u_n+1$ : il faut remplacer $n$ par $n+1$ **dans la formule**.` }]), en('(4n+1)/(2n+3)', 'u₂ₙ =')],
          hints: [L`Partout où il y a $n$, on écrit $(n+1)$ : $u_{n+1}=\dfrac{2(n+1)+1}{(n+1)+3}$.`],
          sol: L`$u_{n+1}=\dfrac{2(n+1)+1}{(n+1)+3}=\dfrac{2n+3}{n+4}$ et $u_{2n}=\dfrac{2\times2n+1}{2n+3}=\dfrac{4n+1}{2n+3}$.` },
        { q: L`Le nombre $\dfrac{19}{12}$ est-il un terme de la suite ? Si oui, de quel rang ?`, ans: [num('n =', '9')],
          hints: [L`Résoudre $\dfrac{2n+1}{n+3}=\dfrac{19}{12}$ par produit en croix, et vérifier que la solution est un entier naturel.`],
          sol: L`$12(2n+1)=19(n+3)\iff24n+12=19n+57\iff5n=45\iff n=9$. C'est un entier naturel : $\dfrac{19}{12}=u_9$.` },
      ],
    },
    {
      id: 's2-g5', cat: 's2-gen', kind: 'pb', level: 2, time: 10, title: 'Conjecturer, puis vérifier une formule', ref: 'type manuel ex. 78, 140 p. 91 et p. 99',
      intro: L`$u_0=1$ et $u_{n+1}=u_n+2n+3$ pour tout $n\in\mathbb N$.`,
      qs: [
        { q: L`Calculer $u_1$, $u_2$, $u_3$ et $u_4$.`, ans: [num('u₁ =', '4'), num('u₂ =', '9'), num('u₃ =', '16'), num('u₄ =', '25')],
          sol: L`$u_1=1+0+3=4$, $u_2=4+2+3=9$, $u_3=9+4+3=16$, $u_4=16+6+3=25$.` },
        { q: L`Conjecturer une expression de $u_n$ en fonction de $n$.`, ans: [en('(n+1)^2', 'uₙ =', [0.5, 6], [{ v: 'n^2', m: L`Teste ta formule avec $n=0$ : elle doit donner $u_0=1$.` }])],
          sol: L`Ce sont les carrés : $u_n=(n+1)^2$. **Vérification** : $(n+2)^2-(n+1)^2=2n+3$, ce qui correspond bien à la relation $u_{n+1}-u_n=2n+3$ (la démonstration complète se fait par récurrence en Terminale).` },
        { q: L`En déduire $u_{99}$.`, ans: [num('u₉₉ =', '10000')], sol: L`$u_{99}=100^2=10\,000$.` },
      ],
    },
    {
      id: 's2-g6', cat: 's2-gen', kind: 'pb', level: 1, time: 8, title: 'Un motif en allumettes', ref: 'type manuel ex. 70, 138 p. 90 et p. 98',
      intro: L`On aligne des carrés faits d'allumettes : 1 carré utilise 4 allumettes, 2 carrés accolés en utilisent 7, 3 carrés en utilisent 10… On note $a_n$ le nombre d'allumettes pour $n$ carrés ($n\geq1$).`,
      qs: [
        { q: L`Combien faut-il d'allumettes pour 4 carrés ? pour 10 carrés ?`, ans: [num('a₄ =', '13'), num('a₁₀ =', '31')],
          sol: L`Chaque nouveau carré ajoute 3 allumettes (il partage un côté) : $a_4=13$, $a_{10}=4+9\times3=31$.` },
        { q: L`Quelle relation relie $a_{n+1}$ et $a_n$ ? Exprimer $a_n$ en fonction de $n$.`,
          ans: [choice('Relation', [L`$a_{n+1}=a_n+4$`, L`$a_{n+1}=a_n+3$`, L`$a_{n+1}=3a_n$`], 1), en('3n+1', 'aₙ =', [1, 30])],
          sol: L`$a_{n+1}=a_n+3$ : la suite est arithmétique de raison 3 et $a_1=4$, donc $a_n=4+3(n-1)=3n+1$.` },
        { q: L`Avec 301 allumettes, combien de carrés peut-on aligner (en les utilisant toutes) ?`, ans: [num('n =', '100')], sol: L`$3n+1=301\iff n=100$ carrés.` },
      ],
    },
    {
      id: 's2-g7', cat: 's2-gen', kind: 'app', level: 2, time: 10, title: 'Indices décalés : uₙ₋₁, uₙ₊₁, u₂ₙ', ref: 'type manuel ex. 16, 76 p. 73 et p. 91',
      intro: L`$u_n=n^2-4n+1$ pour tout $n\in\mathbb N$.`,
      qs: [
        { q: L`Exprimer $u_{n-1}$ et $u_{n+1}$ en fonction de $n$ (formes développées).`,
          ans: [en('n^2-6n+6', 'uₙ₋₁ ='), en('n^2-2n-2', 'uₙ₊₁ =', [0.5, 6], [{ v: 'n^2-4n+2', m: L`Ça, c'est $u_n+1$, pas $u_{n+1}$.` }])],
          sol: L`$u_{n-1}=(n-1)^2-4(n-1)+1=n^2-6n+6$ ; $u_{n+1}=(n+1)^2-4(n+1)+1=n^2-2n-2$.` },
        { q: L`Calculer $u_{n+1}-u_n$, puis exprimer $u_{2n}$.`, ans: [en('2n-3', 'uₙ₊₁ − uₙ ='), en('4n^2-8n+1', 'u₂ₙ =')],
          sol: L`$u_{n+1}-u_n=(n^2-2n-2)-(n^2-4n+1)=2n-3$. $u_{2n}=(2n)^2-4\times2n+1=4n^2-8n+1$.` },
        { q: L`Quel est le plus petit terme de la suite, et pour quel $n$ est-il atteint ?`, ans: [num('plus petit terme =', '-3'), num('atteint pour n =', '2')],
          hints: [L`$u_{n+1}-u_n=2n-3$ est négatif pour $n\leq1$ et positif pour $n\geq2$ : la suite descend, puis remonte.`],
          sol: L`$u_0=1$, $u_1=-2$, $u_2=-3$, puis la suite croît ($2n-3>0$ dès $n\geq2$) : le minimum est $u_2=-3$.` },
      ],
    },

    // ================================================================== AJOUTS : ARITHMÉTIQUES
    {
      id: 's2-a4', cat: 's2-arith', kind: 'app', level: 1, time: 8, title: 'Reconnaître une suite arithmétique', ref: 'type manuel ex. 103, 104 p. 93',
      intro: L`Méthode : on calcule $u_{n+1}-u_n$. Si on trouve une **constante** (sans $n$), la suite est arithmétique et cette constante est la raison.`,
      qs: [
        { q: L`a) $u_n=5-3n$.`, ans: [choice('(uₙ) est', ['arithmétique', 'non arithmétique'], 0), num('raison =', '-3')],
          sol: L`$u_{n+1}-u_n=5-3(n+1)-(5-3n)=-3$ : arithmétique de raison $-3$.` },
        { q: L`b) $v_n=n^2+1$.`, ans: [choice('(vₙ) est', ['arithmétique', 'non arithmétique'], 1)],
          sol: L`$v_{n+1}-v_n=(n+1)^2-n^2=2n+1$ dépend de $n$ : **pas** arithmétique ($v_0=1$, $v_1=2$, $v_2=5$).` },
        { q: L`c) $t_n=(n+1)^2-n^2$ : simplifier $t_n$, puis conclure.`, ans: [en('2n+1', 'tₙ ='), choice('(tₙ) est', ['arithmétique', 'non arithmétique'], 0), num('raison =', '2')],
          sol: L`$t_n=2n+1$, donc $t_{n+1}-t_n=2$ : arithmétique de raison 2 (attention : ne pas confondre avec $(v_n)$ !).` },
        { q: L`d) $w_0=2$ et $w_{n+1}=w_n-\dfrac12$ : raison et $w_{10}$.`, ans: [num('raison =', '-1/2'), num('w₁₀ =', '-3')],
          sol: L`Arithmétique de raison $-\dfrac12$ : $w_{10}=2+10\times\left(-\dfrac12\right)=-3$.` },
      ],
    },
    {
      id: 's2-a5', cat: 's2-arith', kind: 'app', level: 2, time: 10, title: 'Retrouver le premier terme et la raison', ref: 'type manuel ex. 54, 102 p. 89 et p. 93',
      intro: L`$(u_n)$ est une suite arithmétique telle que $u_3=11$ et $u_{10}=32$.`,
      qs: [
        { q: L`Calculer la raison $r$ et $u_0$.`, ans: [num('r =', '3'), num('u₀ =', '2')],
          hints: [L`Entre $u_3$ et $u_{10}$, on ajoute 7 fois la raison : $u_{10}=u_3+7r$.`],
          sol: L`$u_{10}-u_3=7r=21$ donc $r=3$, puis $u_0=u_3-3r=11-9=2$.` },
        { q: L`Exprimer $u_n$ en fonction de $n$ et calculer $u_{50}$.`, ans: [en('2+3n', 'uₙ ='), num('u₅₀ =', '152')], sol: L`$u_n=2+3n$, $u_{50}=152$.` },
        { q: L`2024 est-il un terme de la suite ? Si oui, de quel rang ? Puis : « 2025 est un terme de la suite ».`, ans: [num('rang de 2024 : n =', '674'), vf(false)],
          sol: L`$2+3n=2024\iff n=674$ (entier) : oui, $u_{674}=2024$. Pour 2025 : $3n=2023$ et $\dfrac{2023}{3}$ n'est pas entier : **Faux**.` },
        { q: L`Calculer $S=u_0+u_1+\dots+u_{20}$.`, ans: [num('S =', '672')],
          sol: L`21 termes (de 0 à 20), $u_{20}=62$ : $S=21\times\dfrac{2+62}{2}=672$.` },
      ],
    },
    {
      id: 's2-a6', cat: 's2-arith', kind: 'app', level: 2, time: 10, title: 'Sommes d\'entiers', ref: 'type manuel ex. 104, 110, 145 p. 93 et p. 94 et p. 99',
      intro: L`Somme de termes consécutifs d'une suite arithmétique $=\text{(nombre de termes)}\times\dfrac{\text{premier}+\text{dernier}}{2}$.`,
      qs: [
        { q: L`$S_1=2+4+6+\dots+200$.`, ans: [num('S₁ =', '10100')], sol: L`$S_1=2(1+2+\dots+100)=2\times5050=10\,100$ (ou : 100 termes, $100\times\dfrac{2+200}2$).` },
        { q: L`$S_2=10+11+12+\dots+50$ : nombre de termes, puis $S_2$.`,
          ans: [{ ...num('nombre de termes =', '41'), traps: [{ v: '40', m: L`De 10 à 50, il y a $50-10+1=41$ termes (on compte les deux bouts !).` }] }, num('S₂ =', '1230')],
          sol: L`$50-10+1=41$ termes : $S_2=41\times\dfrac{10+50}2=1230$.` },
        { q: L`$S_3=3+6+9+\dots+300$ (les multiples de 3).`, ans: [num('S₃ =', '15150')], sol: L`$S_3=3(1+2+\dots+100)=3\times5050=15\,150$.` },
        { q: L`Plus petit entier $n$ tel que $1+2+\dots+n\geq1000$.`, ans: [num('n =', '45')],
          hints: [L`On cherche $\dfrac{n(n+1)}{2}\geq1000$, soit $n(n+1)\geq2000$. Essaie $n=44$ et $n=45$.`],
          sol: L`$\dfrac{44\times45}2=990<1000$ et $\dfrac{45\times46}2=1035\geq1000$ : $n=45$.` },
      ],
    },
    {
      id: 's2-a7', cat: 's2-arith', kind: 'pb', level: 2, time: 10, title: 'Épargne qui augmente chaque semaine', ref: 'type manuel ex. 110 p. 94',
      intro: L`Sam met 20 € de côté la 1re semaine, puis chaque semaine 5 € de plus que la semaine précédente. $u_n$ = somme mise de côté la $n$-ième semaine ($u_1=20$).`,
      qs: [
        { q: L`Exprimer $u_n$ en fonction de $n$ et calculer $u_{10}$.`, ans: [en('20+5(n-1)', 'uₙ =', [1, 30], [{ v: '20+5n', m: L`Vérifie avec $n=1$ : on doit trouver $u_1=20$. Ici le premier terme est $u_1$, donc $u_n=u_1+(n-1)r$.` }]), num('u₁₀ =', '65')],
          sol: L`Arithmétique de raison 5 et de premier terme $u_1=20$ : $u_n=20+5(n-1)=5n+15$, $u_{10}=65$.` },
        { q: L`Quelle somme Sam a-t-il mise de côté au bout de 10 semaines ?`, ans: [num('total (€) =', '425')], sol: L`$10\times\dfrac{20+65}2=425$ €.` },
        { q: L`Au bout de combien de semaines aura-t-il au moins 1000 € ?`, ans: [num('semaines :', '17')],
          hints: [L`Le total après $n$ semaines est $n\times\dfrac{20+(5n+15)}{2}=\dfrac{n(5n+35)}{2}$. Teste $n=16$ et $n=17$.`],
          sol: L`Après 16 semaines : $\dfrac{16\times115}2=920$ € ; après 17 semaines : $\dfrac{17\times120}2=1020$ €. Il faut **17 semaines**.` },
      ],
    },
    {
      id: 's2-a8', cat: 's2-arith', kind: 'pb', level: 2, time: 10, title: 'Les gradins d\'une tribune', ref: 'type manuel ex. 110, 113 p. 94',
      intro: L`Une tribune compte 16 places au 1er rang, et chaque rang a 3 places de plus que le précédent.`,
      qs: [
        { q: L`Nombre de places au 20e rang, et nombre total de places pour 20 rangs.`, ans: [num('20e rang :', '73'), num('total 20 rangs :', '890')],
          sol: L`$p_n=16+3(n-1)$ : $p_{20}=16+57=73$. Total : $20\times\dfrac{16+73}2=890$ places.` },
        { q: L`Combien faut-il de rangs, au minimum, pour avoir au moins 1500 places ?`, ans: [num('rangs :', '28')],
          hints: [L`Total pour $n$ rangs : $n\times\dfrac{16+16+3(n-1)}{2}=\dfrac{n(3n+29)}{2}$. Teste autour de $n=27$.`],
          sol: L`27 rangs : $\dfrac{27\times110}2=1485$ places ; 28 rangs : $\dfrac{28\times113}2=1582$ places. Il faut **28 rangs**.` },
      ],
    },

    // ================================================================== AJOUTS : GÉOMÉTRIQUES
    {
      id: 's2-q4', cat: 's2-geo', kind: 'app', level: 1, time: 8, title: 'Reconnaître une suite géométrique', ref: 'type manuel ex. 122 p. 95',
      intro: L`Méthode (termes non nuls) : on calcule $\dfrac{u_{n+1}}{u_n}$, ou on écrit $u_n$ sous la forme $u_0\times q^n$. Si le quotient est une **constante**, la suite est géométrique de raison $q$.`,
      qs: [
        { q: L`a) $u_n=3\times2^n$.`, ans: [choice('(uₙ) est', ['géométrique', 'non géométrique'], 0), num('raison =', '2')], sol: L`$\dfrac{u_{n+1}}{u_n}=\dfrac{3\times2^{n+1}}{3\times2^n}=2$.` },
        { q: L`b) $v_n=\dfrac{5^n}{3^{n+1}}$ : raison et premier terme.`, ans: [choice('(vₙ) est', ['géométrique', 'non géométrique'], 0), num('raison =', '5/3'), num('v₀ =', '1/3')],
          sol: L`$v_n=\dfrac13\times\left(\dfrac53\right)^n$ : géométrique de raison $\dfrac53$ et $v_0=\dfrac13$.` },
        { q: L`c) $w_n=2^n+1$.`, ans: [choice('(wₙ) est', ['géométrique', 'non géométrique'], 1)],
          sol: L`$w_0=2$, $w_1=3$, $w_2=5$ : $\dfrac{w_1}{w_0}=\dfrac32\neq\dfrac{w_2}{w_1}=\dfrac53$. Pas géométrique (le « $+1$ » casse tout).` },
        { q: L`d) $t_n=-\dfrac{2}{3^n}$ : raison et premier terme.`, ans: [num('raison =', '1/3'), num('t₀ =', '-2')], sol: L`$t_n=-2\times\left(\dfrac13\right)^n$ : $q=\dfrac13$, $t_0=-2$.` },
      ],
    },
    {
      id: 's2-q5', cat: 's2-geo', kind: 'app', level: 2, time: 10, title: 'Retrouver la raison et le premier terme', ref: 'type manuel ex. 61 p. 89',
      intro: L`Deux suites géométriques **à termes positifs**.`,
      qs: [
        { q: L`a) $u_2=12$ et $u_5=324$ : raison, $u_0$, puis $u_n$.`, ans: [num('q =', '3'), num('u₀ =', '4/3'), en('(4/3)*3^n', 'uₙ =')],
          hints: [L`$u_5=u_2\times q^3$.`],
          sol: L`$q^3=\dfrac{324}{12}=27$ donc $q=3$ ; $u_0=\dfrac{u_2}{q^2}=\dfrac{12}{9}=\dfrac43$ ; $u_n=\dfrac43\times3^n=4\times3^{n-1}$.` },
        { q: L`b) $v_1=8$ et $v_3=2$ : raison, $v_0$, puis $S=v_0+v_1+\dots+v_7$ (valeur exacte).`, ans: [num('q =', '1/2'), num('v₀ =', '16'), num('S =', '255/8')],
          hints: [L`$q^2=\dfrac{v_3}{v_1}=\dfrac14$, et les termes sont positifs.`],
          sol: L`$q^2=\dfrac14$ et $q>0$ donc $q=\dfrac12$ ; $v_0=16$. 8 termes : $S=16\times\dfrac{1-(1/2)^8}{1-1/2}=32\left(1-\dfrac1{256}\right)=\dfrac{255}{8}=31{,}875$.` },
      ],
    },
    {
      id: 's2-q6', calc: true, cat: 's2-geo', kind: 'pb', level: 2, time: 12, title: 'La voiture qui perd de la valeur', ref: 'type manuel ex. 124, 127 p. 95 et p. 96',
      intro: L`Une voiture achetée 24 000 € perd 15 % de sa valeur chaque année. $v_n$ = valeur après $n$ années ($v_0=24000$). Calculatrice autorisée.`,
      qs: [
        { q: L`Calculer $v_1$ et $v_2$, puis exprimer $v_n$ en fonction de $n$.`, ans: [num('v₁ =', '20400'), num('v₂ =', '17340'), en('24000*0.85^n', 'vₙ =', [0.5, 6], [{ v: '24000-3600n', m: L`Baisser de 15 % chaque année, c'est **multiplier** par $0{,}85$ (pas enlever 3600 € à chaque fois) : la suite est géométrique.` }])],
          sol: L`Baisser de 15 % = multiplier par $1-0{,}15=0{,}85$ : $v_1=20\,400$, $v_2=17\,340$, $v_n=24000\times0{,}85^n$.` },
        { q: L`Valeur après 5 ans, arrondie à l'euro.`, ans: [num('v₅ ≈', '24000*0.85^5', 4.7e-5)], sol: L`$v_5=24000\times0{,}85^5\approx10\,649$ €.` },
        { q: L`Au bout de combien d'années vaut-elle moins de 6000 € ?`, ans: [num('n =', '9')],
          sol: L`$0{,}85^n<\dfrac{6000}{24000}=0{,}25$ : $0{,}85^8\approx0{,}272$ et $0{,}85^9\approx0{,}232$ : au bout de **9 ans**.` },
        { q: L`Baisse globale en % sur 3 ans (arrondie à 0,1 %).`, ans: [num('baisse (%) ≈', '100(1-0.85^3)', 1.3e-3)],
          sol: L`$0{,}85^3\approx0{,}614$ : la valeur est multipliée par $0{,}614$, soit une baisse d'environ **38,6 %** (et pas $3\times15=45$ % : les baisses ne s'additionnent pas).` },
      ],
    },
    {
      id: 's2-q7', calc: true, cat: 's2-geo', kind: 'pb', level: 2, time: 12, title: 'Intérêts simples ou composés ?', ref: 'type manuel ex. 115, 151 p. 95 et p. 101',
      intro: L`On place 1000 €. Placement A : 40 € d'intérêts chaque année (intérêts simples). Placement B : 3 % par an (intérêts composés). $a_n$ et $b_n$ = capital après $n$ années. Calculatrice autorisée.`,
      qs: [
        { q: L`Exprimer $a_n$ et $b_n$ en fonction de $n$.`, ans: [en('1000+40n', 'aₙ ='), en('1000*1.03^n', 'bₙ ='), choice('Nature', ['(aₙ) géométrique et (bₙ) arithmétique', '(aₙ) arithmétique et (bₙ) géométrique', 'les deux sont géométriques'], 1)],
          sol: L`A : on **ajoute** 40 € → arithmétique, $a_n=1000+40n$. B : on **multiplie** par $1{,}03$ → géométrique, $b_n=1000\times1{,}03^n$.` },
        { q: L`Capital après 10 ans avec chaque placement (B arrondi au centime).`, ans: [num('a₁₀ =', '1400'), num('b₁₀ ≈', '1000*1.03^10', 4e-6)],
          sol: L`$a_{10}=1400$ € ; $b_{10}=1000\times1{,}03^{10}\approx1343{,}92$ €. Pour l'instant, A est meilleur.` },
        { q: L`À partir de combien d'années le placement B donne-t-il un capital plus grand que A ?`, ans: [num('n =', '20')],
          hints: [L`Compare $1000\times1{,}03^n$ et $1000+40n$ à la calculatrice (mode tableau) autour de $n=20$.`],
          sol: L`$b_{19}\approx1753{,}51<a_{19}=1760$ mais $b_{20}\approx1806{,}11>a_{20}=1800$ : à partir de **20 ans**. Une croissance géométrique finit toujours par dépasser une croissance arithmétique.` },
      ],
    },
    {
      id: 's2-q8', calc: true, cat: 's2-geo', kind: 'pb', level: 3, time: 15, title: 'Les rebonds d\'une balle', ref: 'type manuel ex. 126 p. 96',
      intro: L`On lâche une balle d'une hauteur de 10 m. À chaque rebond, elle remonte à 60 % de la hauteur précédente. $h_n$ = hauteur atteinte après le $n$-ième rebond ($h_0=10$).`,
      qs: [
        { q: L`Calculer $h_1$, $h_2$, $h_3$ et exprimer $h_n$.`, ans: [num('h₁ =', '6'), num('h₂ =', '3.6'), num('h₃ =', '2.16'), en('10*0.6^n', 'hₙ =')],
          sol: L`$h_n=10\times0{,}6^n$ : $6$ ; $3{,}6$ ; $2{,}16$ m.` },
        { q: L`Quelle distance la balle a-t-elle parcourue au moment où elle touche le sol pour la 5e fois ?`, ans: [num('distance (m) =', '36.112')],
          hints: [L`Chute de 10 m (1er contact), puis à chaque rebond elle monte $h_k$ et redescend $h_k$ : il y a 4 rebonds avant le 5e contact.`],
          sol: L`$d=10+2(h_1+h_2+h_3+h_4)=10+2\times6\times\dfrac{1-0{,}6^4}{1-0{,}6}=10+30(1-0{,}1296)=36{,}112$ m.` },
        { q: L`À partir de combien de rebonds la balle remonte-t-elle à moins de 1 cm ?`, ans: [num('n =', '14')],
          sol: L`$10\times0{,}6^n<0{,}01\iff0{,}6^n<0{,}001$ : $0{,}6^{13}\approx0{,}0013$ et $0{,}6^{14}\approx0{,}00078$ : à partir du **14e rebond**.` },
      ],
    },

    // ================================================================== AJOUTS : SENS DE VARIATION
    {
      id: 's2-v2', cat: 's2-var', kind: 'pb', level: 2, time: 10, title: 'Méthode du quotient', ref: 'type manuel ex. 77 p. 91',
      intro: L`Pour une suite à termes **strictement positifs**, on peut comparer $\dfrac{u_{n+1}}{u_n}$ à 1. Pour $n\geq1$ : $u_n=\dfrac{2^n}{n}$ et $v_n=\dfrac{n}{2^n}$.`,
      qs: [
        { q: L`Calculer $u_1$, $u_2$, $u_3$.`, ans: [num('u₁ =', '2'), num('u₂ =', '2'), num('u₃ =', '8/3')], sol: L`$2$, $2$, $\dfrac83$.` },
        { q: L`Simplifier $\dfrac{u_{n+1}}{u_n}$ et conclure.`, ans: [en('2n/(n+1)', 'uₙ₊₁ / uₙ =', [1, 8]), choice('(uₙ) est', ['décroissante', 'croissante (pour n ≥ 1)', 'ni l\'un ni l\'autre'], 1)],
          sol: L`$\dfrac{u_{n+1}}{u_n}=\dfrac{2^{n+1}}{n+1}\times\dfrac{n}{2^n}=\dfrac{2n}{n+1}$, et $\dfrac{2n}{n+1}\geq1\iff2n\geq n+1\iff n\geq1$ : $(u_n)$ est croissante.` },
        { q: L`Même travail pour $(v_n)$.`, ans: [en('(n+1)/(2n)', 'vₙ₊₁ / vₙ =', [1, 8]), choice('(vₙ) est', ['croissante', 'ni l\'un ni l\'autre', 'décroissante (pour n ≥ 1)'], 2)],
          sol: L`$\dfrac{v_{n+1}}{v_n}=\dfrac{n+1}{2n}\leq1\iff n+1\leq2n\iff n\geq1$ : $(v_n)$ est décroissante ($v_1=v_2=\dfrac12$, $v_3=\dfrac38$).` },
      ],
    },
    {
      id: 's2-v3', cat: 's2-var', kind: 'pb', level: 2, time: 10, title: 'Utiliser une fonction (lien avec la dérivation)', ref: 'type manuel ex. 79 p. 91',
      intro: L`$u_n=f(n)$ pour tout $n\in\mathbb N$, avec $f(x)=\dfrac{3x-1}{x+2}$ sur $[0;+\infty[$. Si $f$ est croissante sur $[0;+\infty[$, alors $(u_n)$ est croissante.`,
      qs: [
        { q: L`Calculer $f'(x)$.`, ans: [Lecons.h.fx('7/(x+2)^2', [0, 5], [Lecons.h.TR.quot('3'), Lecons.h.TR.inv('-7/(x+2)^2')])],
          sol: L`$f'(x)=\dfrac{3(x+2)-(3x-1)\times1}{(x+2)^2}=\dfrac{7}{(x+2)^2}>0$.` },
        { q: L`En déduire le sens de variation de $(u_n)$.`, ans: [choice('(uₙ) est', ['croissante', 'décroissante', 'ni l\'un ni l\'autre'], 0)],
          sol: L`$f'>0$ sur $[0;+\infty[$ donc $f$ est croissante, et $(u_n)$ aussi.` },
        { q: L`Simplifier $3-u_n$, puis : « pour tout $n$, $u_n<3$ ».`, ans: [en('7/(n+2)', '3 − uₙ ='), vf(true)],
          sol: L`$3-u_n=\dfrac{3(n+2)-(3n-1)}{n+2}=\dfrac{7}{n+2}>0$ : **Vrai**, $u_n<3$ pour tout $n$.` },
      ],
    },
    {
      id: 's2-v4', cat: 's2-var', kind: 'pb', level: 2, time: 10, title: 'Croissante, puis décroissante', ref: 'type manuel ex. 77, 112 p. 91 et p. 94',
      intro: L`$u_0=1$ et $u_{n+1}=u_n-2n+5$ pour tout $n\in\mathbb N$.`,
      qs: [
        { q: L`Calculer $u_1$, $u_2$, $u_3$, $u_4$.`, ans: [num('u₁ =', '6'), num('u₂ =', '9'), num('u₃ =', '10'), num('u₄ =', '9')], sol: L`$6$, $9$, $10$, $9$.` },
        { q: L`Exprimer $u_{n+1}-u_n$ et en déduire le sens de variation.`, ans: [en('5-2n', 'uₙ₊₁ − uₙ ='), choice('(uₙ) est', ['croissante', 'croissante jusqu\'à u₃, puis décroissante', 'décroissante'], 1)],
          sol: L`$u_{n+1}-u_n=5-2n>0\iff n\leq2$ : $u_0<u_1<u_2<u_3$, puis $u_3>u_4>u_5>\dots$` },
        { q: L`Quel est le plus grand terme de la suite ?`, ans: [num('maximum =', '10')], sol: L`C'est $u_3=10$.` },
      ],
    },
    {
      id: 's2-v5', cat: 's2-var', kind: 'app', level: 1, time: 6, title: 'Suites géométriques : les 4 cas', ref: 'type manuel ex. 117 à 120 p. 95',
      intro: L`Le sens de variation de $u_n=u_0\times q^n$ dépend de $q$ **et** du signe de $u_0$.`,
      qs: [
        { q: L`a) $u_n=5\times0{,}9^n$`, ans: [choice('Sens', ['croissante', 'décroissante', 'ni croissante ni décroissante'], 1)], sol: L`$0<q<1$ et $u_0>0$ : décroissante.` },
        { q: L`b) $v_n=-2\times3^n$`, ans: [choice('Sens', ['croissante', 'décroissante', 'ni croissante ni décroissante'], 1)], sol: L`$q>1$ mais $v_0<0$ : les termes deviennent de plus en plus négatifs, **décroissante**.` },
        { q: L`c) $w_n=-4\times0{,}5^n$`, ans: [choice('Sens', ['croissante', 'décroissante', 'ni croissante ni décroissante'], 0)], sol: L`$0<q<1$ et $w_0<0$ : $-4$, $-2$, $-1$… **croissante**.` },
        { q: L`d) $t_n=7\times(-0{,}5)^n$`, ans: [choice('Sens', ['croissante', 'décroissante', 'ni croissante ni décroissante'], 2)], sol: L`$q<0$ : les signes alternent ($7$, $-3{,}5$, $1{,}75$…), ni croissante ni décroissante.` },
        { q: L`e) $s_n=\dfrac12\times1{,}5^n$`, ans: [choice('Sens', ['croissante', 'décroissante', 'ni croissante ni décroissante'], 0)], sol: L`$q>1$ et $s_0>0$ : croissante.` },
      ],
    },

    // ================================================================== AJOUTS : ALGORITHMES
    {
      id: 's2-al2', calc: true, cat: 's2-algo', kind: 'pb', level: 2, time: 10, title: 'Compléter un algorithme de seuil', ref: 'type manuel ex. 92, 132 p. 92 et p. 97',
      intro: L`On reprend la voiture : $v_0=24000$ et $v_{n+1}=0{,}85\,v_n$. On veut savoir en quelle année elle vaut moins de 6000 €.${py('v = 24000\nn = 0\nwhile ............ :\n    v = 0.85 * v\n    n = n + 1\nprint(n)')}`,
      qs: [
        { q: L`Quelle condition faut-il écrire après while ?`, ans: [choice('Condition', ['v &lt; 6000', 'n &lt; 6000', 'v >= 6000', 'v > 0.85'], 2)],
          sol: L`La boucle doit continuer **tant que** la valeur est encore au moins 6000 : while v >= 6000. Elle s'arrête dès que $v<6000$.` },
        { q: L`Qu'affiche le programme ?`, ans: [num('affiche', '9')], sol: L`$0{,}85^8\times24000\approx6540$ et $0{,}85^9\times24000\approx5559$ : il affiche 9.` },
        { q: L`On remplace 6000 par 12000 (la moitié du prix). Qu'affiche le programme ?`, ans: [num('affiche', '5')],
          sol: L`$0{,}85^4\approx0{,}522>0{,}5$ et $0{,}85^5\approx0{,}444<0{,}5$ : il affiche 5.` },
      ],
    },
    {
      id: 's2-al3', cat: 's2-algo', kind: 'pb', level: 2, time: 10, title: 'Une somme calculée en Python', ref: 'type manuel ex. 85, 131 p. 92 et p. 96',
      intro: L`${py('def somme(n):\n    s = 0\n    u = 3\n    for i in range(n + 1):\n        s = s + u\n        u = u + 4\n    return s')}`,
      qs: [
        { q: L`Que calcule somme(n) ?`, ans: [choice('somme(n) =', ['le terme uₙ de la suite uₙ = 3 + 4n', 'u₀ + u₁ + … + uₙ, avec uₙ = 3 + 4n', '3 + 4 + 5 + … + n'], 1)],
          sol: L`u part de 3 et augmente de 4 à chaque tour : ce sont les termes de $u_n=3+4n$, et s les additionne de $u_0$ à $u_n$ ($n+1$ tours).` },
        { q: L`Que renvoient somme(2) et somme(10) ?`, ans: [num('somme(2) =', '21'), num('somme(10) =', '253')],
          sol: L`$3+7+11=21$. somme(10) : 11 termes de 3 à 43, $11\times\dfrac{3+43}2=253$.` },
        { q: L`Exprimer somme(n) en fonction de $n$ (forme factorisée possible).`, ans: [en('(n+1)(2n+3)', 'somme(n) =')],
          sol: L`$n+1$ termes de $3$ à $3+4n$ : $(n+1)\times\dfrac{3+3+4n}{2}=(n+1)(2n+3)$.` },
      ],
    },
    {
      id: 's2-al4', cat: 's2-algo', kind: 'app', level: 1, time: 8, title: 'Faire tourner un programme à la main', ref: 'type manuel ex. 43, 44 p. 88',
      intro: L`${py('u = 1\nfor i in range(1, 5):\n    u = u * i + 1\nprint(u)')}`,
      qs: [
        { q: L`Quelles valeurs prend i ?`, ans: [choice('i prend les valeurs', ['0, 1, 2, 3, 4', '1, 2, 3, 4, 5', '1, 2, 3, 4'], 2)], sol: L`range(1, 5) va de 1 à 4 (5 est exclu).` },
        { q: L`Valeur de u à la fin de chaque tour, puis ce qu'affiche le programme.`, ans: [num('après i = 1 :', '2'), num('après i = 2 :', '5'), num('après i = 3 :', '16'), num('affiche', '65')],
          sol: L`$1\times1+1=2$ ; $2\times2+1=5$ ; $5\times3+1=16$ ; $16\times4+1=65$.` },
      ],
    },
    {
      id: 's2-al5', cat: 's2-algo', kind: 'app', level: 2, time: 8, title: 'Une liste de termes', ref: 'type manuel ex. 130 p. 96',
      intro: L`${py('L = [2 * 3**k for k in range(6)]\nprint(L)\nprint(sum(L))')}`,
      qs: [
        { q: L`Que contient la liste L ?`, ans: [choice('L contient', ['les termes u₁ à u₆ de uₙ = 2 × 3ⁿ', 'les termes u₀ à u₅ de uₙ = 2 × 3ⁿ', 'six termes d\'une suite arithmétique'], 1), num('nombre d\'éléments', '6'), num('dernier élément', '486')],
          sol: L`k va de 0 à 5 : L = [2, 6, 18, 54, 162, 486], les termes $u_0$ à $u_5$ de la suite géométrique $u_n=2\times3^n$.` },
        { q: L`Que vaut sum(L) ?`, ans: [num('sum(L) =', '728')], sol: L`$2\times\dfrac{3^6-1}{3-1}=3^6-1=728$.` },
      ],
    },

    // ================================================================== AJOUTS : PROBLÈMES
    {
      id: 's2-p2', calc: true, cat: 's2-pb', kind: 'pb', level: 3, time: 15, title: 'Abonnés : 10 % partent, 300 arrivent', ref: 'type manuel ex. 66, 137 p. 90 et p. 98',
      intro: L`Une chaîne compte 1000 abonnés. Chaque mois, 10 % des abonnés se désabonnent et 300 nouveaux s'abonnent. $a_n$ = nombre d'abonnés après $n$ mois ($a_0=1000$).`,
      qs: [
        { q: L`Calculer $a_1$, $a_2$ et choisir la relation de récurrence.`, ans: [num('a₁ =', '1200'), num('a₂ =', '1380'), choice('Relation', [L`$a_{n+1}=1{,}1\,a_n+300$`, L`$a_{n+1}=a_n-0{,}1+300$`, L`$a_{n+1}=0{,}9\,a_n+300$`], 2)],
          sol: L`Garder 90 % puis ajouter 300 : $a_{n+1}=0{,}9\,a_n+300$. $a_1=1200$, $a_2=1380$.` },
        { q: L`On pose $b_n=a_n-3000$. Montrer que $(b_n)$ est géométrique ; donner sa raison, $b_0$, puis $a_n$.`, ans: [num('q =', '0.9'), num('b₀ =', '-2000'), en('3000-2000*0.9^n', 'aₙ =')],
          sol: L`$b_{n+1}=0{,}9a_n+300-3000=0{,}9(a_n-3000)=0{,}9\,b_n$. $b_0=-2000$, donc $a_n=3000-2000\times0{,}9^n$.` },
        { q: L`« Le nombre d'abonnés finira par dépasser 3000. » Puis : à partir de quel mois dépasse-t-il 2500 ?`, ans: [vf(false), num('n =', '14')],
          sol: L`$2000\times0{,}9^n>0$ donc $a_n<3000$ : **Faux**. $a_n\geq2500\iff0{,}9^n\leq0{,}25$ : $0{,}9^{13}\approx0{,}254$ et $0{,}9^{14}\approx0{,}229$ : à partir du **14e mois**.` },
      ],
    },
    {
      id: 's2-p3', cat: 's2-pb', kind: 'pb', level: 3, time: 12, title: 'Suite auxiliaire : l\'inverse est arithmétique', ref: 'aller plus loin',
      intro: L`$u_0=1$ et $u_{n+1}=\dfrac{u_n}{1+2u_n}$. On admet que $u_n>0$ pour tout $n$, et on pose $v_n=\dfrac{1}{u_n}$.`,
      qs: [
        { q: L`Calculer $u_1$, $u_2$, $u_3$.`, ans: [num('u₁ =', '1/3'), num('u₂ =', '1/5'), num('u₃ =', '1/7')], sol: L`$\dfrac13$, $\dfrac15$, $\dfrac17$.` },
        { q: L`Montrer que $(v_n)$ est arithmétique, puis exprimer $v_n$ et $u_n$ en fonction de $n$.`, ans: [num('raison =', '2'), en('2n+1', 'vₙ ='), en('1/(2n+1)', 'uₙ =')],
          hints: [L`$v_{n+1}=\dfrac{1}{u_{n+1}}=\dfrac{1+2u_n}{u_n}=\dfrac1{u_n}+2$.`],
          sol: L`$v_{n+1}=\dfrac{1+2u_n}{u_n}=v_n+2$ : arithmétique de raison 2, $v_0=1$, donc $v_n=2n+1$ et $u_n=\dfrac1{2n+1}$.` },
        { q: L`Calculer $u_{100}$ et donner le sens de variation de $(u_n)$.`, ans: [num('u₁₀₀ =', '1/201'), choice('(uₙ) est', ['croissante', 'décroissante', 'ni l\'un ni l\'autre'], 1)],
          sol: L`$u_{100}=\dfrac1{201}$. $(v_n)$ est croissante et positive, donc $u_n=\dfrac1{v_n}$ est décroissante.` },
      ],
    },
    {
      id: 's2-p4', calc: true, cat: 's2-pb', kind: 'pb', level: 3, time: 12, title: 'Un lac pollué', ref: 'type manuel ex. 153 p. 101',
      intro: L`Un lac contient 200 t de polluant. Chaque année, 20 % du polluant est éliminé naturellement, mais 10 t sont rejetées. $p_0=200$ et $p_{n+1}=0{,}8\,p_n+10$.`,
      qs: [
        { q: L`Calculer $p_1$ et $p_2$.`, ans: [num('p₁ =', '170'), num('p₂ =', '146')], sol: L`$p_1=160+10=170$, $p_2=136+10=146$.` },
        { q: L`Trouver le réel $\ell$ tel que $\ell=0{,}8\ell+10$. On pose $q_n=p_n-\ell$ : raison, $q_0$, puis $p_n$.`, ans: [num('ℓ =', '50'), num('raison =', '0.8'), num('q₀ =', '150'), en('50+150*0.8^n', 'pₙ =')],
          sol: L`$0{,}2\ell=10\iff\ell=50$. $q_{n+1}=0{,}8p_n+10-50=0{,}8(p_n-50)=0{,}8\,q_n$ : géométrique, $q_0=150$, $p_n=50+150\times0{,}8^n$.` },
        { q: L`« Le polluant finira par disparaître complètement. » Puis : à partir de quelle année y a-t-il moins de 60 t ?`, ans: [vf(false), num('n =', '13')],
          sol: L`$150\times0{,}8^n>0$ donc $p_n>50$ : **Faux**, il en restera toujours plus de 50 t. $p_n<60\iff0{,}8^n<\dfrac1{15}$ : $0{,}8^{12}\approx0{,}069$, $0{,}8^{13}\approx0{,}055$ : à partir de la **13e année**.` },
      ],
    },
    {
      id: 's2-p5', calc: true, cat: 's2-pb', kind: 'pb', level: 2, time: 12, title: 'Deux forfaits à comparer', ref: 'type manuel ex. 134, 151 p. 97 et p. 101',
      intro: L`Offre A : 50 € le 1er mois, puis 2 € de plus chaque mois. Offre B : 40 € le 1er mois, puis 4 % de plus chaque mois. $a_n$ et $b_n$ = prix du $n$-ième mois ($n\geq1$). Calculatrice autorisée.`,
      qs: [
        { q: L`Exprimer $a_n$ et $b_n$ en fonction de $n$.`, ans: [en('48+2n', 'aₙ =', [1, 24]), en('40*1.04^(n-1)', 'bₙ =', [1, 24])],
          sol: L`$a_n=50+2(n-1)=48+2n$ (arithmétique) ; $b_n=40\times1{,}04^{n-1}$ (géométrique, premier terme $b_1=40$).` },
        { q: L`Coût total sur 12 mois avec chaque offre (B arrondi au centime).`, ans: [num('total A =', '732'), num('total B ≈', '1000*(1.04^12-1)', 1e-5)],
          sol: L`A : $12\times\dfrac{50+72}2=732$ €. B : $40\times\dfrac{1{,}04^{12}-1}{0{,}04}=1000(1{,}04^{12}-1)\approx601{,}03$ €.` },
        { q: L`À partir de quel mois le prix mensuel de B dépasse-t-il celui de A ?`, ans: [num('n =', '23')],
          sol: L`$b_{22}\approx91{,}15<a_{22}=92$ et $b_{23}\approx94{,}80>a_{23}=94$ : à partir du **23e mois**.` },
      ],
    },
    {
      id: 's2-p6', calc: true, cat: 's2-pb', kind: 'pb', level: 3, time: 12, title: 'La suite de Fibonacci', ref: 'type manuel algorithme 15 p. 86',
      intro: L`$F_1=F_2=1$ et $F_{n+2}=F_{n+1}+F_n$ pour tout $n\geq1$ : chaque terme est la somme des deux précédents.`,
      qs: [
        { q: L`Calculer $F_6$, $F_{10}$ et $F_{12}$.`, ans: [num('F₆ =', '8'), num('F₁₀ =', '55'), num('F₁₂ =', '144')], sol: L`$1,1,2,3,5,8,13,21,34,55,89,144$.` },
        { q: L`Calculer $F_1+F_2+\dots+F_{10}$. Que remarques-tu ?`, ans: [num('somme =', '143')], sol: L`$143=F_{12}-1$. C'est vrai en général : $F_1+\dots+F_n=F_{n+2}-1$.` },
        { q: L`Calculer $\dfrac{F_{13}}{F_{12}}$ arrondi à $10^{-3}$, et choisir la nature de la suite.`, ans: [num('F₁₃ / F₁₂ ≈', '233/144', 3e-4), choice('(Fₙ) est', ['arithmétique', 'géométrique', 'ni arithmétique ni géométrique'], 2)],
          sol: L`$\dfrac{233}{144}\approx1{,}618$ : le quotient se rapproche du **nombre d'or** $\dfrac{1+\sqrt5}2$. La suite n'est ni arithmétique ($F_3-F_2\neq F_4-F_3$) ni géométrique.` },
      ],
    },
    {
      id: 's2-p7', cat: 's2-pb', kind: 'pb', level: 3, time: 12, title: 'Les nombres triangulaires', ref: 'aller plus loin',
      intro: L`On note $T_n=1+2+\dots+n$ pour $n\geq1$ (nombre de points dans un triangle de $n$ rangées).`,
      qs: [
        { q: L`Calculer $T_{10}$, $T_{100}$ et exprimer $T_n$ en fonction de $n$.`, ans: [num('T₁₀ =', '55'), num('T₁₀₀ =', '5050'), en('n(n+1)/2', 'Tₙ =')], sol: L`$T_n=\dfrac{n(n+1)}2$ : $55$ et $5050$.` },
        { q: L`Exprimer $T_{n+1}-T_n$, puis $T_n+T_{n-1}$ en fonction de $n$.`, ans: [en('n+1', 'Tₙ₊₁ − Tₙ =', [1, 8]), en('n^2', 'Tₙ + Tₙ₋₁ =', [1, 8])],
          sol: L`$T_{n+1}-T_n=n+1$. $T_n+T_{n-1}=\dfrac{n(n+1)+(n-1)n}{2}=n^2$ : deux triangles consécutifs forment un carré !` },
        { q: L`Pour quel $n$ a-t-on $T_n=210$ ?`, ans: [num('n =', '20')], sol: L`$n(n+1)=420=20\times21$ : $n=20$.` },
      ],
    },

    // ================================================================== AJOUTS : VRAI / FAUX
    {
      id: 's2-vf2', cat: 's2-vf', kind: 'app', level: 2, time: 6, title: 'Vrai / Faux : variations', ref: 'type manuel ex. 86, 98 p. 92 et p. 93',
      intro: L`Justifier chaque réponse (un contre-exemple suffit pour « Faux »).`,
      qs: [
        { q: L`Si $(u_n)$ est croissante, alors $u_n\geq u_0$ pour tout $n$.`, ans: [vf(true)], sol: L`**Vrai** : $u_0\leq u_1\leq u_2\leq\dots$` },
        { q: L`Une suite croissante finit toujours par devenir positive.`, ans: [vf(false)], sol: L`**Faux** : $u_n=-\dfrac1{n+1}$ est croissante et toujours négative.` },
        { q: L`Si $u_{n+1}=2u_n$ pour tout $n$, alors $(u_n)$ est croissante.`, ans: [vf(false)], sol: L`**Faux** : avec $u_0=-1$ on obtient $-1,-2,-4\dots$ : décroissante.` },
        { q: L`La suite $u_n=(-1)^n$ est périodique.`, ans: [vf(true)], sol: L`**Vrai** : $1,-1,1,-1\dots$ (période 2).` },
        { q: L`Si $u_{n+1}-u_n=n-3$ pour tout $n$, alors $(u_n)$ est croissante à partir du rang 3.`, ans: [vf(true)], sol: L`**Vrai** : $n-3\geq0$ pour $n\geq3$.` },
      ],
    },
    {
      id: 's2-vf3', cat: 's2-vf', kind: 'app', level: 1, time: 6, title: 'QCM express : les formules', ref: 'type manuel ex. 49, 57, 104, 146 p. 89 et p. 93 et p. 99',
      intro: L`Une seule bonne réponse par question, sans calculatrice.`,
      qs: [
        { q: L`$1+2+\dots+50=$`, ans: [choice('Réponse', [L`$2550$`, L`$1275$`, L`$1250$`, L`$1225$`], 1)], sol: L`$\dfrac{50\times51}2=1275$.` },
        { q: L`$(u_n)$ arithmétique, $u_0=4$, $r=3$ : $u_{20}=$`, ans: [choice('Réponse', [L`$60$`, L`$67$`, L`$64$`, L`$4\times3^{20}$`], 2)], sol: L`$4+20\times3=64$.` },
        { q: L`$(v_n)$ géométrique, $v_0=5$, $q=2$ : $v_6=$`, ans: [choice('Réponse', [L`$320$`, L`$640$`, L`$160$`, L`$17$`], 0)], sol: L`$5\times2^6=320$.` },
        { q: L`Nombre de termes de la somme $u_5+u_6+\dots+u_{20}$ :`, ans: [choice('Réponse', [L`$15$`, L`$20$`, L`$21$`, L`$16$`], 3)], sol: L`$20-5+1=16$.` },
        { q: L`Pour $q\neq1$ : $1+q+\dots+q^n=$`, ans: [choice('Réponse', [L`$\dfrac{1-q^{n}}{1-q}$`, L`$\dfrac{1-q^{n+1}}{1-q}$`, L`$(n+1)\,q$`, L`$\dfrac{1-q^{n+1}}{q-1}$`], 1)], sol: L`$n+1$ termes : $\dfrac{1-q^{n+1}}{1-q}$.` },
      ],
    },

    // ================================================================== DS BLANC (format de ton prof)
    {
      id: 's2-ds1', cat: 's2-ds', kind: 'app', level: 1, time: 12, title: 'DS Suites : Ex. 1, modes de génération', ref: '4 points',
      intro: L`$u_n=\dfrac{n+3}{2n+1}$ pour tout $n\in\mathbb N$ ; $v_0=2$ et $v_{n+1}=\dfrac{v_n}{2}+3$.`,
      qs: [
        { q: L`Calculer $u_0$, $u_1$, $u_2$, puis exprimer $u_{n+1}$ en fonction de $n$.`,
          ans: [num('u₀ =', '3'), num('u₁ =', '4/3'), num('u₂ =', '1'), en('(n+4)/(2n+3)', 'uₙ₊₁ =', [0.5, 6], [{ v: '(n+3)/(2n+1)+1', m: L`Ça, c'est $u_n+1$.` }])],
          sol: L`$u_0=3$, $u_1=\dfrac43$, $u_2=\dfrac55=1$ ; $u_{n+1}=\dfrac{(n+1)+3}{2(n+1)+1}=\dfrac{n+4}{2n+3}$.` },
        { q: L`Calculer $v_1$, $v_2$, $v_3$.`, ans: [num('v₁ =', '4'), num('v₂ =', '5'), num('v₃ =', '5.5')], sol: L`$v_1=1+3=4$, $v_2=2+3=5$, $v_3=2{,}5+3=5{,}5$.` },
        { q: L`(Rédaction) Expliquer pourquoi on peut calculer $u_{50}$ directement, mais pas $v_{50}$.`,
          sol: L`$(u_n)$ est définie **explicitement** : on remplace $n$ par 50. $(v_n)$ est définie **par récurrence** : il faut d'abord calculer $v_1, v_2,\dots,v_{49}$.` },
      ],
    },
    {
      id: 's2-ds2', cat: 's2-ds', kind: 'app', level: 2, time: 22, title: 'DS Suites : Ex. 2, calculs en série (a → e)', ref: '6 points',
      intro: L`Questions indépendantes, de difficulté croissante. **Donner la nature de chaque suite avant de calculer.** La e) est un piège.`,
      qs: [
        { q: L`a) $(u_n)$ arithmétique, $u_0=-3$, $r=4$ : $u_n$, $u_{25}$ et $S=u_0+\dots+u_{25}$.`, ans: [en('-3+4n', 'uₙ ='), num('u₂₅ =', '97'), num('S =', '1222')],
          sol: L`$u_n=-3+4n$, $u_{25}=97$ ; 26 termes : $S=26\times\dfrac{-3+97}2=1222$.` },
        { q: L`b) $(w_n)$ géométrique, $w_0=3$, $q=2$ : $w_n$, $w_8$ et $w_0+\dots+w_8$.`, ans: [en('3*2^n', 'wₙ ='), num('w₈ =', '768'), num('somme =', '1533')],
          sol: L`$w_n=3\times2^n$, $w_8=768$ ; 9 termes : $3\times\dfrac{1-2^9}{1-2}=3\times511=1533$.` },
        { q: L`c) $1+3+9+\dots+3^7$.`, ans: [num('somme =', '3280')], sol: L`8 termes : $\dfrac{3^8-1}{3-1}=\dfrac{6560}2=3280$.` },
        { q: L`d) $7+10+13+\dots+100$ : nombre de termes, puis somme.`, ans: [num('nombre de termes =', '32'), num('somme =', '1712')],
          sol: L`Raison 3 : $100=7+3k\iff k=31$, donc 32 termes. Somme $=32\times\dfrac{7+100}2=1712$.` },
        { q: L`e) $1-2+4-8+\dots+(-2)^{10}$.`, ans: [num('somme =', '683')],
          hints: [L`C'est une somme géométrique de raison $q=-2$, avec 11 termes.`],
          sol: L`Raison $-2$, 11 termes : $\dfrac{1-(-2)^{11}}{1-(-2)}=\dfrac{1+2048}{3}=683$.` },
      ],
    },
    {
      id: 's2-ds3', cat: 's2-ds', kind: 'app', level: 2, time: 10, title: 'DS Suites : Ex. 3, sens de variation', ref: '2,5 points',
      intro: L`Étudier le sens de variation de chaque suite en **justifiant**.`,
      qs: [
        { q: L`a) $u_n=2n^2-9n+1$.`, ans: [en('4n-7', 'uₙ₊₁ − uₙ ='), choice('(uₙ) est', ['croissante', 'décroissante jusqu\'à u₂, puis croissante', 'décroissante'], 1)],
          sol: L`$u_{n+1}-u_n=2(2n+1)-9=4n-7$, positif pour $n\geq2$ : $u_0>u_1>u_2$ ($1$, $-6$, $-9$), puis $(u_n)$ croît à partir du rang 2.` },
        { q: L`b) $v_n=-3\times0{,}5^n$.`, ans: [choice('(vₙ) est', ['croissante', 'décroissante', 'ni l\'un ni l\'autre'], 0)],
          sol: L`Géométrique de raison $0{,}5\in\,]0;1[$ avec $v_0=-3<0$ : croissante ($-3$, $-1{,}5$, $-0{,}75$…).` },
        { q: L`c) $w_n=\dfrac{n}{n+1}$.`, ans: [en('1/((n+1)(n+2))', 'wₙ₊₁ − wₙ ='), choice('(wₙ) est', ['décroissante', 'ni l\'un ni l\'autre', 'croissante'], 2)],
          sol: L`$w_{n+1}-w_n=\dfrac{(n+1)^2-n(n+2)}{(n+1)(n+2)}=\dfrac{1}{(n+1)(n+2)}>0$ : croissante.` },
      ],
    },
    {
      id: 's2-ds4', cat: 's2-ds', kind: 'pb', level: 3, time: 12, title: 'DS Suites : Ex. 4, problème guidé', ref: '2,5 points',
      intro: L`$u_0=5$ et $u_{n+1}=3u_n-4$ pour tout $n\in\mathbb N$.`,
      qs: [
        { q: L`Calculer $u_1$ et $u_2$. Trouver le réel $\ell$ tel que $\ell=3\ell-4$.`, ans: [num('u₁ =', '11'), num('u₂ =', '29'), num('ℓ =', '2')], sol: L`$u_1=11$, $u_2=29$ ; $\ell=3\ell-4\iff\ell=2$.` },
        { q: L`On pose $v_n=u_n-2$. Montrer que $(v_n)$ est géométrique, puis exprimer $u_n$ et calculer $u_4$.`, ans: [num('raison =', '3'), num('v₀ =', '3'), en('3^(n+1)+2', 'uₙ ='), num('u₄ =', '245')],
          sol: L`$v_{n+1}=3u_n-4-2=3(u_n-2)=3v_n$ : géométrique de raison 3, $v_0=3$, donc $v_n=3\times3^n=3^{n+1}$ et $u_n=3^{n+1}+2$ ; $u_4=243+2=245$.` },
        { q: L`Calculer $u_0+u_1+u_2+u_3$ de deux façons.`, ans: [num('somme =', '128')],
          sol: L`Directement : $5+11+29+83=128$. Avec la formule : $(3+9+27+81)+4\times2=120+8=128$.` },
      ],
    },
    {
      id: 's2-ds5', cat: 's2-ds', kind: 'open', level: 3, time: 12, title: 'DS Suites : Ex. 5, retrouver des paramètres', ref: '3 points',
      intro: L`Deux suites dont on ne connaît que quelques informations.`,
      qs: [
        { q: L`a) $(u_n)$ est arithmétique, $u_4=17$ et $u_2+u_7=37$. Trouver $u_0$ et $r$.`, ans: [num('u₀ =', '5'), num('r =', '3')],
          hints: [L`Écrire $u_4=u_0+4r$ et $u_2+u_7=2u_0+9r$ : système de deux équations.`],
          sol: L`$u_0+4r=17$ et $2u_0+9r=37$. En retranchant 2 fois la première : $r=3$, puis $u_0=5$.` },
        { q: L`b) $(v_n)$ est géométrique **à termes positifs**, $v_1=6$ et $v_1+v_2+v_3=78$. Trouver $q$ et $v_0$.`, ans: [num('q =', '3'), num('v₀ =', '2')],
          hints: [L`$v_1+v_2+v_3=v_1(1+q+q^2)$, donc $1+q+q^2=13$ : équation du second degré.`],
          sol: L`$6(1+q+q^2)=78\iff q^2+q-12=0\iff q=3$ ou $q=-4$. Termes positifs : $q=3$, et $v_0=\dfrac{6}{3}=2$.` },
      ],
    },
  ];

  Lecons.add('ch2', CATS, PROBS);
})();
