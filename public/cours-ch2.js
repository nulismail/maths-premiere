// Cours — Chapitre 2 « Suites numériques » (manuel p. 72 à 103).
(function () {
  const { L, num, fx, vf, choice } = Lecons.h;
  const { p, h, def, thm, ex, method, warn, tip, graph, quiz, go, plus, recap, code, table } = Lecons.c;
  const fn = (v, label, dom, traps) => fx(v, dom, traps, label, ['n']);

  Lecons.cours('ch2', [
    // ================================================================== DÉMARRER
    {
      id: 'k2-idee', title: 'Qu\'est-ce qu\'une suite ?', icon: '🔢', tag: 'Démarrer', time: 8,
      sum: L`Une liste numérotée $u_0,u_1,u_2,\ldots$ ; et le piège $u_{n+1}\neq u_n+1$.`,
      blocks: [
        p(L`Une suite, c'est une liste infinie de nombres **numérotés** : $u_0,u_1,u_2,\ldots$ On note $u_n$ le terme de rang $n$ (le « $n$-ième » terme si l'on commence à $u_1$).`),
        def('Suite numérique', L`Une suite $(u_n)$ associe à chaque entier naturel $n$ un nombre réel $u_n$. La suite se note $(u_n)$ ; le nombre $u_n$ est un de ses termes.`),
        graph({ kind: 'suite', u: 'n^2-1', n: 8, autoY: true,
          caption: L`$u_n=n^2-1$ : chaque point est un terme $(n;u_n)$. Une suite se représente par des **points isolés**, pas par une courbe.` }),
        ex('Calculer des termes', L`$u_n=n^2-1$. Calculer $u_3$ et exprimer $u_{n+1}$ en fonction de $n$.`,
          L`$u_3=9-1=8$. Pour $u_{n+1}$, on remplace $n$ par $n+1$ : $u_{n+1}=(n+1)^2-1=n^2+2n$.`),
        warn(L`$u_{n+1}$ (le terme **suivant**) n'est pas $u_n+1$ (le terme **plus 1**). Avec $u_n=n^2-1$ : $u_{n+1}=n^2+2n$ mais $u_n+1=n^2$.`),
        quiz(L`$u_n=3n-2$. Calculer $u_0$ et $u_{10}$.`, [num('u₀ =', '-2'), num('u₁₀ =', '28')], L`$u_0=-2$ ; $u_{10}=30-2=28$.`),
        quiz(L`$u_n=n^2-1$. Exprimer $u_{n+1}$ en fonction de $n$ (forme développée).`,
          [fn('n^2+2n', 'u(n+1) =', null, [{ v: 'n^2', m: L`Ça, c'est $u_n+1$. Pour $u_{n+1}$, on remplace $n$ par $n+1$ : $(n+1)^2-1$.` }])],
          L`$u_{n+1}=(n+1)^2-1=n^2+2n+1-1=n^2+2n$.`),
        recap([L`$u_n$ : terme de rang $n$.`, L`$u_{n+1}$ : on remplace $n$ par $n+1$. À ne pas confondre avec $u_n+1$.`]),
      ],
    },

    // ================================================================== GÉNÉRATION
    {
      id: 'k2-generation', title: 'Formule explicite ou récurrence', icon: '🔁', tag: 'Essentiel', time: 12,
      sum: L`$u_n=f(n)$ (calcul direct) ou $u_{n+1}=f(u_n)$ (de proche en proche).`,
      blocks: [
        def('Formule explicite', L`$u_n=f(n)$ : on calcule directement n'importe quel terme. Par exemple $u_n=\dfrac{2n+1}{n+1}$ donne $u_{100}=\dfrac{201}{101}$ immédiatement.`),
        def('Relation de récurrence', L`On donne le premier terme et une règle pour passer d'un terme au suivant : $u_0=1$ et $u_{n+1}=f(u_n)$. Il faut calculer les termes **un par un**.`),
        ex('Calculer de proche en proche', L`$u_0=1$ et $u_{n+1}=2u_n+n$. Calculer $u_1$, $u_2$, $u_3$.`,
          L`$u_1=2u_0+0=2$ ; $u_2=2u_1+1=5$ ; $u_3=2u_2+2=12$. (Attention : dans $2u_n+n$, le $n$ est celui du terme **de départ**.)`),
        graph({ kind: 'suite', rec: '0.5u+3', a: { value: 1, min: -4, max: 12, step: 0.5 }, n: 15, autoY: true,
          caption: L`$u_{n+1}=0{,}5u_n+3$. Change $u_0$ avec le curseur : les termes se rapprochent toujours de 6 (car $0{,}5\times6+3=6$).` }),
        quiz(L`$u_0=3$ et $u_{n+1}=2u_n-1$. Calculer $u_3$.`, [num('u₃ =', '17')], L`$u_1=5$, $u_2=9$, $u_3=17$.`),
        quiz(L`$u_n=\dfrac{2n+1}{n+1}$. Exprimer $u_{n+1}$ en fonction de $n$.`, [fn('(2n+3)/(n+2)', 'u(n+1) =', [0, 10])],
          L`$u_{n+1}=\dfrac{2(n+1)+1}{(n+1)+1}=\dfrac{2n+3}{n+2}$.`),
        tip('À la calculatrice ou en Python, une boucle répète la relation de récurrence (voir la section « Algorithmes »).'),
        go(['s2-g1', 's2-g2', 's2-g3', 's2-g4', 's2-g5', 's2-g6', 's2-g7', 's2-r1', 's2-r2', 's2-r3', 's2-r4', 's2-r5', 's2-g8', 's2-g9', 's2-g10', 's2-g12', 's2-g13', 's2-g14', 's2-g15', 's2-g16', 's2-g17', 's2-g18', 's2-g19', 'gen-s2-rec'], 'S\'entraîner : modes de génération'),
        recap(['Explicite : calcul direct de n\'importe quel terme.', 'Récurrence : premier terme + règle, calcul terme après terme.']),
      ],
    },

    // ================================================================== ARITHMÉTIQUES
    {
      id: 'k2-arith', title: 'Suites arithmétiques', icon: '➕', tag: 'Essentiel', time: 15,
      sum: L`On ajoute $r$ à chaque étape : $u_n=u_0+nr$, sommes de termes consécutifs.`,
      blocks: [
        def('Suite arithmétique', L`$(u_n)$ est arithmétique de raison $r$ si $u_{n+1}=u_n+r$ pour tout $n$ : on **ajoute** toujours le même nombre.`),
        thm('Terme général', L`$u_n=u_0+nr$, et plus généralement $u_n=u_p+(n-p)r$.`),
        graph({ kind: 'suite', u: 'b+r*n', n: 12, autoY: true, show: 'diff',
          params: [{ name: 'b', label: 'u₀', value: 2, min: -5, max: 5, step: 0.5 }, { name: 'r', label: 'r', value: 0.5, min: -2, max: 2, step: 0.1 }],
          caption: L`Les points sont **alignés** : une suite arithmétique, c'est une fonction affine $n\mapsto u_0+rn$. L'écart entre deux termes consécutifs vaut toujours $r$.` }),
        method('Montrer qu\'une suite est arithmétique', [L`Calculer $u_{n+1}-u_n$ en fonction de $n$.`, L`Si le résultat est une constante $r$ (il ne dépend pas de $n$), la suite est arithmétique de raison $r$.`]),
        ex('', L`$u_n=5-3n$. Montrer que $(u_n)$ est arithmétique.`,
          L`$u_{n+1}-u_n=5-3(n+1)-(5-3n)=-3$ : constante. $(u_n)$ est arithmétique de raison $-3$ et de premier terme $u_0=5$.`),
        thm('Somme des premiers entiers', L`$1+2+\cdots+n=\dfrac{n(n+1)}{2}$.`),
        ex('La démonstration de Gauss', L`Démontrer la formule.`,
          L`On écrit $S=1+2+\cdots+n$ puis, à l'envers, $S=n+(n-1)+\cdots+1$. En additionnant colonne par colonne, chaque colonne vaut $n+1$ et il y a $n$ colonnes : $2S=n(n+1)$.`),
        thm('Somme de termes consécutifs', L`$S=(\text{nombre de termes})\times\dfrac{\text{premier}+\text{dernier}}{2}$.`),
        quiz(L`$u_0=7$ et la raison vaut $-2$. Calculer $u_{20}$, puis $S=u_0+u_1+\cdots+u_{20}$.`, [num('u₂₀ =', '-33'), num('S =', '-273')],
          L`$u_{20}=7+20\times(-2)=-33$. Il y a 21 termes : $S=21\times\dfrac{7+(-33)}{2}=21\times(-13)=-273$.`,
          [L`De $u_0$ à $u_{20}$ : combien de termes ?`]),
        warn(L`De $u_0$ à $u_{20}$, il y a **21** termes, pas 20.`),
        go(['s2-a1', 's2-a2', 's2-a3', 's2-a4', 's2-a5', 's2-a6', 's2-a7', 's2-a8', 's2-a9', 's2-a10', 's2-a11', 's2-a12', 's2-a13', 's2-a14', 's2-vf4', 'gen-s2-arith', 'gen-s2-sum'], 'S\'entraîner : suites arithmétiques'),
        recap([L`$u_{n+1}=u_n+r$ ; $u_n=u_0+nr$.`, L`Somme = nb de termes × (premier + dernier) / 2.`]),
      ],
    },

    // ================================================================== GÉOMÉTRIQUES
    {
      id: 'k2-geo', title: 'Suites géométriques', icon: '✖️', tag: 'Essentiel', time: 15,
      sum: L`On multiplie par $q$ : $u_n=u_0q^n$, pourcentages, somme $\frac{1-q^{n+1}}{1-q}$.`,
      blocks: [
        def('Suite géométrique', L`$(u_n)$ est géométrique de raison $q$ si $u_{n+1}=q\,u_n$ pour tout $n$ : on **multiplie** toujours par le même nombre.`),
        thm('Terme général', L`$u_n=u_0\times q^n$, et plus généralement $u_n=u_p\times q^{n-p}$.`),
        tip(L`**Pourcentages** : augmenter de $t\,\%$, c'est multiplier par $1+\dfrac t{100}$ ; baisser de $t\,\%$, c'est multiplier par $1-\dfrac t{100}$. Un capital placé à 3 % par an : $C_n=1000\times1{,}03^n$.`),
        graph({ kind: 'suite', u: 'c*q^n', n: 12, autoY: true, show: 'ratio',
          params: [{ name: 'c', label: 'u₀', value: 1, min: -3, max: 5, step: 0.5 }, { name: 'q', label: 'q', value: 1.3, min: -1.5, max: 2, step: 0.05 }],
          caption: L`Joue avec $q$ : si $q>1$ (et $u_0>0$) la suite explose, si $0<q<1$ elle tend vers 0, si $q<0$ elle change de signe à chaque terme.` }),
        method('Montrer qu\'une suite est géométrique', [L`Exprimer $u_{n+1}$ en fonction de $u_n$ et faire apparaître $u_{n+1}=q\times u_n$, avec $q$ constant.`, L`(Si les termes ne s'annulent pas : montrer que $\dfrac{u_{n+1}}{u_n}$ est constant.)`]),
        thm('Somme', L`Si $q\neq1$ : $1+q+q^2+\cdots+q^n=\dfrac{1-q^{n+1}}{1-q}$.<br>Pour des termes consécutifs : $S=\text{premier}\times\dfrac{1-q^{\text{nombre de termes}}}{1-q}$.`),
        plus('Démonstration de la formule de la somme', L`$S=1+q+\cdots+q^n$ et $qS=q+q^2+\cdots+q^{n+1}$. En soustrayant, presque tout se simplifie : $S-qS=1-q^{n+1}$, donc $S=\dfrac{1-q^{n+1}}{1-q}$.`),
        quiz(L`$u_0=5$ et $q=2$. Calculer $u_6$, puis $S=u_0+u_1+\cdots+u_6$.`, [num('u₆ =', '320'), num('S =', '635')],
          L`$u_6=5\times2^6=320$. 7 termes : $S=5\times\dfrac{1-2^7}{1-2}=5\times127=635$.`),
        quiz(L`Un capital de 1000 € est placé à 3 % par an, intérêts composés. Exprimer $C_n$ (capital après $n$ années).`,
          [fn('1000*1.03^n', 'C(n) =', [0, 10], [{ v: '1000+30n', m: L`Ça, ce sont des intérêts simples (suite arithmétique). Avec des intérêts composés, on **multiplie** par $1{,}03$ chaque année.` }])],
          L`Chaque année, le capital est multiplié par $1{,}03$ : $C_n=1000\times1{,}03^n$.`),
        go(['s2-q1', 's2-q2', 's2-q3', 's2-q4', 's2-q5', 's2-q6', 's2-q7', 's2-q8', 's2-q9', 's2-q10', 's2-q11', 's2-q12', 's2-q13', 's2-q14', 's2-q15', 's2-vf6', 'gen-s2-geo', 'gen-s2-pct'], 'S\'entraîner : suites géométriques'),
        recap([L`$u_{n+1}=q\,u_n$ ; $u_n=u_0q^n$.`, L`Somme = premier × $\dfrac{1-q^{\text{nb de termes}}}{1-q}$.`, L`Hausse de $t\,\%$ : $\times\left(1+\frac t{100}\right)$.`]),
      ],
    },

    // ================================================================== VARIATIONS
    {
      id: 'k2-variation', title: 'Sens de variation d\'une suite', icon: '📈', tag: 'Méthode', time: 12,
      sum: L`Trois méthodes : signe de $u_{n+1}-u_n$, fonction associée, quotient comparé à 1.`,
      blocks: [
        def('Suite croissante, décroissante', L`$(u_n)$ est croissante si $u_{n+1}\geq u_n$ pour tout $n$, décroissante si $u_{n+1}\leq u_n$ pour tout $n$.`),
        method('Trois méthodes', [
          L`**Différence** : étudier le signe de $u_{n+1}-u_n$.`,
          L`**Fonction** : si $u_n=f(n)$ et si $f$ est monotone sur $[0;+\infty[$, la suite a le même sens de variation (on peut dériver $f$ : lien avec le chapitre 4).`,
          L`**Quotient** (seulement si tous les termes sont **strictement positifs**) : comparer $\dfrac{u_{n+1}}{u_n}$ à 1.`,
        ]),
        ex('Méthode de la différence', L`$u_n=n^2-10n$.`,
          L`$u_{n+1}-u_n=(n+1)^2-10(n+1)-n^2+10n=2n-9$. C'est positif dès que $n\geq5$ : la suite est croissante à partir du rang 5.`),
        ex('Méthode du quotient', L`$u_n=\dfrac{2^n}{n+1}$ (tous les termes sont $>0$).`,
          L`$\dfrac{u_{n+1}}{u_n}=\dfrac{2^{n+1}}{n+2}\times\dfrac{n+1}{2^n}=\dfrac{2(n+1)}{n+2}=\dfrac{2n+2}{n+2}\geq1$ car $2n+2\geq n+2$. La suite est croissante.`),
        thm('Suites de référence', L`Arithmétique : croissante si $r>0$, décroissante si $r<0$.<br>Géométrique avec $u_0>0$ : croissante si $q>1$, décroissante si $0<q<1$.`),
        quiz(L`$u_n=2n^2-3n$. Calculer $u_{n+1}-u_n$, puis le rang à partir duquel la suite est croissante.`,
          [fn('4n-1', 'u(n+1) − u(n) ='), num('à partir du rang', '1')],
          L`$u_{n+1}-u_n=2(n+1)^2-3(n+1)-2n^2+3n=4n-1$, positif pour $n\geq1$. (Et $u_1=-1<u_0=0$ : elle commence par descendre.)`),
        warn('La méthode du quotient ne marche que si tous les termes sont strictement positifs.'),
        go(['s2-v1', 's2-v2', 's2-v3', 's2-v4', 's2-v5', 's2-v6', 's2-v7', 's2-v8', 's2-v9', 's2-vf5', 's2-vf2', 'gen-s2-var'], 'S\'entraîner : sens de variation'),
        recap([L`Signe de $u_{n+1}-u_n$ : la méthode qui marche toujours.`, L`$u_n=f(n)$ : variations de $f$.`, L`Termes $>0$ : comparer $\frac{u_{n+1}}{u_n}$ à 1.`]),
      ],
    },

    // ================================================================== ALGORITHMES
    {
      id: 'k2-algo', title: 'Algorithmes en Python', icon: '🐍', tag: 'Méthode', time: 12,
      sum: 'Les trois programmes à connaître : terme, somme, seuil.',
      blocks: [
        p('En DS, on demande souvent de compléter ou d\'expliquer un petit programme Python. Trois modèles suffisent.'),
        h(L`Calculer $u_n$ (récurrence)`),
        code(`def terme(n):
    u = 3                # u0
    for i in range(n):   # répété n fois
        u = 2*u - 1      # on passe au terme suivant
    return u`),
        h('Calculer une somme'),
        code(`def somme(n):
    u = 1
    s = u                # s contient u0
    for i in range(n):
        u = 0.5*u + 3
        s = s + u        # on ajoute chaque nouveau terme
    return s             # u0 + u1 + ... + un`),
        h('Chercher un seuil (boucle while)'),
        code(`def seuil():
    n = 0
    u = 1000
    while u >= 100:      # tant que le seuil n'est pas franchi
        u = 0.9*u
        n = n + 1
    return n`),
        ex('Le seuil', L`Que renvoie <code>seuil()</code> ? On admet que $0{,}9^{21}\approx0{,}109$ et $0{,}9^{22}\approx0{,}098$.`,
          L`$u_n=1000\times0{,}9^n$. La boucle s'arrête au premier $n$ tel que $u_n<100$, c'est-à-dire $0{,}9^n<0{,}1$ : la fonction renvoie $n=22$.`),
        warn(L`<code>range(n)</code> va de 0 à $n-1$ : la boucle tourne $n$ fois. <code>range(1, 4)</code> donne 1, 2, 3 (le 4 est exclu).`),
        quiz(`Que vaut <code>u</code> à la fin de ce programme ?<pre class="py">u = 1
for i in range(1, 4):
    u = u + 2*i</pre>`, [num('u =', '13')],
          L`$i$ prend les valeurs 1, 2, 3 : $u=1+2+4+6=13$.`, ['Écris un tableau : la valeur de i et de u à chaque tour.']),
        go(['s2-al1', 's2-al2', 's2-al3', 's2-al4', 's2-al5', 's2-al6', 's2-al7', 's2-al8', 's2-al9', 's2-al10', 's2-al11', 's2-l1', 's2-l2'], 'S\'entraîner : algorithmes'),
        recap(['Terme : une boucle for qui applique la récurrence.', 'Somme : une variable s qui accumule.', 'Seuil : while … tant que la condition n\'est pas atteinte, avec un compteur n.']),
      ],
    },

    // ================================================================== ARITHMÉTICO-GÉOMÉTRIQUES
    {
      id: 'k2-auxiliaire', title: 'Suites arithmético-géométriques', icon: '🕸️', tag: 'Méthode', time: 15,
      sum: L`$u_{n+1}=au_n+b$ : la suite auxiliaire $v_n=u_n-\ell$ est géométrique.`,
      blocks: [
        p(L`$u_{n+1}=au_n+b$ (avec $a\neq1$ et $b\neq0$) : ni arithmétique, ni géométrique. L'astuce : se ramener à une suite géométrique. C'est le « problème » classique (médicament, population, abonnements…).`),
        method('La suite auxiliaire', [
          L`Chercher le **point fixe** $\ell$ : $\ell=a\ell+b$, donc $\ell=\dfrac b{1-a}$.`,
          L`Poser $v_n=u_n-\ell$ et montrer que $v_{n+1}=a\,v_n$ : $(v_n)$ est géométrique de raison $a$.`,
          L`En déduire $v_n=v_0\,a^n$, puis $u_n=v_n+\ell$.`,
        ]),
        ex('', L`$u_0=1$ et $u_{n+1}=0{,}5u_n+3$. Exprimer $u_n$ en fonction de $n$.`,
          L`$\ell=0{,}5\ell+3\iff\ell=6$. On pose $v_n=u_n-6$ : $v_{n+1}=u_{n+1}-6=0{,}5u_n-3=0{,}5(u_n-6)=0{,}5v_n$.<br>$(v_n)$ est géométrique de raison $0{,}5$ et $v_0=1-6=-5$, donc $v_n=-5\times0{,}5^n$ et $u_n=6-5\times0{,}5^n$.`),
        graph({ kind: 'cobweb', f: '0.5x+3', a: { value: 1, min: -2, max: 12, step: 0.5 }, view: [-2, 12, -2, 10], n: 10,
          caption: L`La « toile d'araignée » : de $u_n$ on monte jusqu'à la droite $y=0{,}5x+3$, on revient horizontalement sur $y=x$, et on recommence. Les termes convergent vers le point fixe 6.` }),
        quiz(L`$u_0=0$ et $u_{n+1}=0{,}8u_n+2$. Trouver le point fixe $\ell$, puis exprimer $u_n$.`, [num('ℓ =', '10'), fn('10-10*0.8^n', 'u(n) =', [0, 10])],
          L`$\ell=0{,}8\ell+2\iff0{,}2\ell=2\iff\ell=10$. $v_n=u_n-10$ est géométrique de raison $0{,}8$ avec $v_0=-10$ : $u_n=10-10\times0{,}8^n$.`),
        go(['s2-p1', 's2-p2', 's2-p3', 's2-p4', 's2-p5', 's2-p8', 's2-p9', 's2-p10', 's2-p11', 's2-p12', 's2-p13', 's2-p14', 'gen-s2-ag'], 'S\'entraîner : suites auxiliaires et modélisation'),
        recap([L`$\ell=\dfrac b{1-a}$ ; $v_n=u_n-\ell$ est géométrique de raison $a$.`, L`$u_n=\ell+(u_0-\ell)\,a^n$.`]),
      ],
    },

    // ================================================================== PLUS LOIN
    {
      id: 'k2-plus', title: 'Pour aller plus loin', icon: '🚀', tag: 'Aller plus loin', time: 12,
      sum: 'Limites, somme des carrés, Fibonacci et nombre d\'or, suite logistique.',
      blocks: [
        plus('Limites (aperçu de terminale)', L`Si $-1<q<1$, alors $q^n\to0$ quand $n\to+\infty$. Donc $u_n=6-5\times0{,}5^n\to6$ : la suite **converge** vers 6. Une suite arithmétique de raison $r>0$ tend vers $+\infty$.`),
        plus('Somme des carrés', L`$1^2+2^2+\cdots+n^2=\dfrac{n(n+1)(2n+1)}{6}$. Par exemple $1^2+\cdots+10^2=\dfrac{10\times11\times21}{6}=385$.`),
        quiz(L`Calculer $1^2+2^2+\cdots+10^2$.`, [num('somme =', '385')], L`$\dfrac{10\times11\times21}{6}=385$.`),
        plus('Fibonacci et le nombre d\'or', L`$F_0=0$, $F_1=1$, $F_{n+2}=F_{n+1}+F_n$ : 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55… Le quotient $\dfrac{F_{n+1}}{F_n}$ tend vers le nombre d'or $\varphi=\dfrac{1+\sqrt5}{2}\approx1{,}618$.`),
        quiz(L`Calculer $F_{10}$ (avec $F_0=0$ et $F_1=1$).`, [num('F₁₀ =', '55')], 'Suite : 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55.'),
        h('La suite logistique'),
        graph({ kind: 'cobweb', f: '2.8x(1-x)', a: { value: 0.1, min: 0.02, max: 0.98, step: 0.01 }, view: [0, 1, 0, 1], n: 30,
          caption: L`$u_{n+1}=2{,}8\,u_n(1-u_n)$ : les termes tournent autour du point fixe $\ell=1-\dfrac1{2{,}8}\approx0{,}643$ en s'en rapprochant. (Avec un coefficient plus grand que 3, le comportement devient chaotique.)` }),
        go(['s2-vf1', 's2-vf3', 's2-p6', 's2-p7', 's2-p15', 's2-p16', 's2-p17', 's2-p18', 's2-p19', 's2-p20', 's2-p21', 's2-p22', 's2-b1', 's2-b2', 's2-ds1'], 'Exercices, puis le DS blanc'),
      ],
    },

    // ================================================================== FICHE
    {
      id: 'k2-fiche', title: 'Fiche résumé du chapitre', icon: '🗂️', tag: 'Résumé', time: 5,
      sum: 'Tout le chapitre sur une page.',
      blocks: [
        table(['', 'Arithmétique', 'Géométrique'], [
          ['Définition', L`$u_{n+1}=u_n+r$`, L`$u_{n+1}=q\,u_n$`],
          ['Terme général', L`$u_n=u_0+nr$`, L`$u_n=u_0\,q^n$`],
          ['Prouver', L`$u_{n+1}-u_n$ constant`, L`$u_{n+1}=q\,u_n$ (ou $\frac{u_{n+1}}{u_n}$ constant)`],
          ['Somme', L`$\text{nb}\times\dfrac{\text{premier}+\text{dernier}}2$`, L`$\text{premier}\times\dfrac{1-q^{\text{nb}}}{1-q}$`],
          ['Variations', L`signe de $r$`, L`selon $q$ (si $u_0>0$ : $q>1$ ↗, $0<q<1$ ↘)`],
        ]),
        recap([
          L`$1+2+\cdots+n=\dfrac{n(n+1)}2$ ; $1+q+\cdots+q^n=\dfrac{1-q^{n+1}}{1-q}$.`,
          L`Sens de variation : signe de $u_{n+1}-u_n$ (toujours possible).`,
          L`Arithmético-géométrique : point fixe $\ell$, puis $v_n=u_n-\ell$ géométrique.`,
          'Python : boucle for (terme, somme), boucle while (seuil).',
        ]),
        quiz(L`Vrai ou faux : la suite définie par $u_n=3\times2^n$ est arithmétique.`, [vf(false)],
          L`Faux : $u_{n+1}-u_n=3\times2^n$ n'est pas constant. Elle est **géométrique** de raison 2.`),
        quiz(L`$(u_n)$ est géométrique de raison $q=0{,}5$ avec $u_0=8$. Elle est…`, [choice('', ['croissante', 'décroissante', 'ni l\'un ni l\'autre'], 1)],
          L`$u_0>0$ et $0<q<1$ : décroissante (8, 4, 2, 1…).`),
      ],
    },
  ]);
})();
