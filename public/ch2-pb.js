// Chapitre 2 « Suites » : deuxième banque, pour que CHAQUE numéro du manuel (13 à 163, p. 72 à 103) ait un exercice du même type.
// Énoncés originaux (autres nombres, autres situations) : le numéro du modèle est dans « ref ». Catégories : ch2.js.
(function () {
  const { L, num, fx, set, vf, choice, D, FIG, GEO } = Lecons.h;
  // expression en n (formule explicite, somme…)
  const en = (v, label, dom = [1, 6], traps) => ({ label, type: 'expr', v, vars: ['n'], dom: { n: dom }, traps });
  const py = (code) => `<pre class="py">${code.replace(/</g, '&lt;').replace(/\n/g, '&#10;')}</pre>`;
  // feuille de calcul : sheet([['A1', 'B1'], ['A2', 'B2']…])
  const sheet = (rows) => '<div class="ctable"><table><tr><th></th>' + rows[0].map((_, j) => '<th>' + 'ABCDE'[j] + '</th>').join('') + '</tr>'
    + rows.map((r, i) => '<tr><th>' + (i + 1) + '</th>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</table></div>';
  const grid = (head, rows) => '<div class="ctable"><table><tr>' + head.map((c) => '<th>' + c + '</th>').join('') + '</tr>'
    + rows.map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</table></div>';
  const cell = (f) => '<code>' + f.replace(/\$/g, '&#36;') + '</code>';
  // petits dessins
  const sq = (x, y, s, c = '#c7d7fe') => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${c}" stroke="#3538cd" stroke-width="1.2"/>`;
  const txt = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" class="ft">${t}</text>`;
  const INC = ['croissante', 'décroissante', 'ni croissante ni décroissante'];
  const FD = ['factorisée', 'développée', "ni l'une ni l'autre"];

  const PROBS = [
    // ================================================================== RÉACTIVER (p. 72-73)
    {
      id: 's2-r1', cat: 's2-rev', kind: 'app', level: 1, time: 10, title: 'Formes factorisées, développées, et f(n − 1)', ref: 'type manuel ex. 13, 14, 15 p. 72',
      intro: L`$f(x)=16-x^2$ et $h(x)=(x-2)^2+5$ sont définies sur $\mathbb R$, et $n$ est un entier naturel.`,
      qs: [
        { q: L`Dire si chaque expression est factorisée, développée, ou ni l'une ni l'autre.`,
          ans: [choice('(x − 3)² − 25', FD, 2), choice('(2x + 1)(x − 4)', FD, 0), choice('x² − 6x − 16', FD, 1), choice('(x − 5) − 2(3 + x)', FD, 2)],
          sol: D(L`
          # La question à se poser : quelle est la DERNIÈRE opération ?
          • Dernière opération = un **produit** (ou un carré) → factorisée.
          • Une somme de termes simples, sans parenthèses → développée.
          # Appliquer
          $(x-3)^2-25$ : on finit par une soustraction, et il reste une parenthèse → ni l'une ni l'autre.
          $(2x+1)(x-4)$ : produit → factorisée. $x^2-6x-16$ : somme de termes → développée.
          $(x-5)-2(3+x)$ : on finit par une soustraction → ni l'une ni l'autre.
          ! La présence de parenthèses ne suffit pas : il faut que **toute** l'expression soit un produit.`) },
        { q: L`Exprimer $f(n-1)$ sous forme développée, puis choisir sa forme factorisée.`,
          ans: [en('-n^2+2n+15', 'f(n − 1) =', [1, 6], [{ v: '15-n^2', m: L`Ça, c'est $f(n)-1$. Il faut remplacer $x$ par $n-1$ **partout**.` }, { v: '-n^2-2n+15', m: L`Le carré de $n-1$ est $n^2-2n+1$ ; avec le « − » devant, $-2n$ devient $+2n$.` }]),
            choice('Forme factorisée', [L`$(n+3)(5-n)$`, L`$(n-3)(5+n)$`, L`$(4-n)(4+n)$`], 0)],
          sol: D(L`
          # Remplacer x par (n − 1), avec les parenthèses
          $f(n-1)=16-(n-1)^2=16-(n^2-2n+1)=-n^2+2n+15$.
          # Factoriser : différence de deux carrés
          $16-(n-1)^2=4^2-(n-1)^2=(4-(n-1))(4+(n-1))=(5-n)(n+3)$.
          ~ Pour $n=1$ : $f(0)=16$ et $(1+3)(5-1)=16$ ✓`) },
        { q: L`Exprimer $h(n+1)$, puis montrer que $h(n+1)-h(n)$ est de la forme $an+b$.`,
          ans: [en('(n-1)^2+5', 'h(n + 1) ='), en('2n-3', 'h(n + 1) − h(n) =')],
          sol: D(L`
          # Remplacer
          $h(n+1)=((n+1)-2)^2+5=(n-1)^2+5$.
          # Soustraire puis développer
          $h(n+1)-h(n)=(n-1)^2+5-(n-2)^2-5=(n^2-2n+1)-(n^2-4n+4)=2n-3$.
          ? C'est exactement le calcul $u_{n+1}-u_n$ que tu feras pour étudier le sens de variation d'une suite.`) },
      ],
    },
    {
      id: 's2-r2', cat: 's2-rev', kind: 'app', level: 1, time: 10, title: 'Exprimer f(n + 1), f(2n), g(n − 1)', ref: 'type manuel ex. 16, 17 p. 73',
      intro: L`$f(x)=2x^2-3x+1$ sur $\mathbb R$ et $g(x)=\dfrac{2x+1}{3x+4}$ sur $[0\,;+\infty[$.`,
      qs: [
        { q: L`Exprimer $f(n+1)$ et $f(2n)$ en fonction de $n$ (formes développées).`,
          ans: [en('2n^2+n', 'f(n + 1) =', [1, 6], [{ v: '2n^2-3n+2', m: L`Ça, c'est $f(n)+1$ : ce n'est pas la même chose.` }]), en('8n^2-6n+1', 'f(2n) =', [1, 6], [{ v: '4n^2-6n+1', m: L`$(2n)^2=4n^2$, et il reste le 2 devant : $2\times4n^2=8n^2$.` }])],
          sol: D(L`
          # f(n + 1)
          $f(n+1)=2(n+1)^2-3(n+1)+1=2(n^2+2n+1)-3n-3+1=2n^2+4n+2-3n-2=2n^2+n$.
          # f(2n)
          $f(2n)=2(2n)^2-3(2n)+1=2\times4n^2-6n+1=8n^2-6n+1$.
          ! $(2n)^2=4n^2$ : le carré porte aussi sur le 2.`) },
        { q: L`Pour $n\geq1$, exprimer $g(n-1)$ et $g(n+1)$ en une seule fraction simplifiée.`,
          ans: [en('(2n-1)/(3n+1)', 'g(n − 1) ='), en('(2n+3)/(3n+7)', 'g(n + 1) =')],
          sol: D(L`
          # g(n − 1)
          $g(n-1)=\dfrac{2(n-1)+1}{3(n-1)+4}=\dfrac{2n-2+1}{3n-3+4}=\dfrac{2n-1}{3n+1}$.
          # g(n + 1)
          $g(n+1)=\dfrac{2(n+1)+1}{3(n+1)+4}=\dfrac{2n+3}{3n+7}$.
          ! On remplace $x$ en haut **et** en bas, toujours avec des parenthèses.`) },
      ],
    },
    {
      id: 's2-r3', cat: 's2-rev', kind: 'app', level: 1, time: 12, title: 'Seuils et différences de fractions', ref: 'type manuel ex. 18, 19 p. 73',
      intro: L`Deux réflexes indispensables : trouver un plus petit entier $n$, et réduire une différence de fractions.`,
      qs: [
        { q: L`« Le plus petit entier $n$ tel que $3n+5\geq200$ est $66$. »`, ans: [vf(false)],
          sol: D(L`
          # Résoudre
          $3n+5\geq200\iff3n\geq195\iff n\geq65$.
          # Conclure
          Le plus petit entier est $65$ (et $3\times65+5=200$ : l'égalité est permise par « $\geq$ »). **Faux.**`) },
        { q: L`« Le plus petit entier $n$ tel que $2-7n\leq-500$ est $72$. »`, ans: [vf(true)],
          sol: D(L`
          # Résoudre
          $2-7n\leq-500\iff-7n\leq-502\iff n\geq\dfrac{502}7$.
          ! On divise par un nombre **négatif** : le sens de l'inégalité change.
          # Encadrer
          $7\times71=497$ et $7\times72=504$, donc le plus petit entier est $72$. **Vrai.**`) },
        { q: L`Calculer $\dfrac13-\dfrac15$ et son inverse.`, ans: [num('différence =', '2/15'), num('inverse =', '15/2')],
          sol: D(L`
          # Même dénominateur
          $\dfrac13-\dfrac15=\dfrac5{15}-\dfrac3{15}=\dfrac2{15}$, d'inverse $\dfrac{15}2$.
          ! L'inverse de $\frac13-\frac15$ n'est **pas** $3-5$.`) },
        { q: L`Pour $n\geq1$, écrire $\dfrac1n-\dfrac1{n+2}$ en une seule fraction, puis donner son inverse.`, ans: [en('2/(n(n+2))', 'différence ='), en('n(n+2)/2', 'inverse =')],
          sol: D(L`
          # Dénominateur commun $n(n+2)$
          $\dfrac1n-\dfrac1{n+2}=\dfrac{n+2}{n(n+2)}-\dfrac{n}{n(n+2)}=\dfrac{2}{n(n+2)}$.
          # Inverse
          On retourne la fraction : $\dfrac{n(n+2)}2$.
          ~ Pour $n=3$ on retrouve $\frac2{15}$ ✓`) },
      ],
    },
    {
      id: 's2-r4', cat: 's2-rev', kind: 'app', level: 1, time: 15, title: 'Puissances : les calculs des suites géométriques', ref: 'type manuel ex. 20, 21, 22, 23, 24, 25 p. 73',
      intro: L`$n$ est un entier naturel. Règles : $a^n\times a^p=a^{n+p}$ ; $\dfrac{a^n}{a^p}=a^{n-p}$ ; $(a^n)^p=a^{np}$ ; $a^n\times b^n=(ab)^n$.`,
      qs: [
        { q: L`Dans $5\times2^3$, quelle opération fait-on en premier ? Calculer.`, ans: [choice('En premier', ['la puissance', 'la multiplication'], 0), num('résultat =', '40', undefined)],
          sol: D(L`
          # Priorités
          La puissance passe avant la multiplication : $5\times2^3=5\times8=40$.
          ! $5\times2^3\neq10^3$ : c'est la même erreur que $3\times2^n\neq6^n$ dans les suites géométriques.`) },
        { q: L`Simplifier.`, ans: [num('7ⁿ⁺² / 7ⁿ =', '49'), en('3^(n+5)', '3ⁿ × 3⁵ ='), en('8^n', '(2³)ⁿ ='), num('10⁻⁽ⁿ⁺²⁾ × 10ⁿ =', '0.01'), en('20^n', '4ⁿ × 5ⁿ =')],
          sol: D(L`
          • $\dfrac{7^{n+2}}{7^n}=7^{n+2-n}=7^2=49$.
          • $3^n\times3^5=3^{n+5}$ (on **ajoute** les exposants).
          • $(2^3)^n=2^{3n}=8^n$ (on **multiplie** les exposants).
          • $10^{-(n+2)}\times10^n=10^{-n-2+n}=10^{-2}=0{,}01$.
          • $4^n\times5^n=(4\times5)^n=20^n$ (même exposant : on multiplie les bases).`) },
        { q: L`« Pour tout $n$, $5^{n+1}-5^n=4\times5^n$. »`, ans: [vf(true)],
          sol: D(L`
          # Factoriser par $5^n$
          $5^{n+1}-5^n=5\times5^n-1\times5^n=(5-1)\times5^n=4\times5^n$. **Vrai.**
          ? Très utile pour le sens de variation : $u_{n+1}-u_n$ se factorise par $q^n$.`) },
        { q: L`« Pour tout $n$, $2^{n+1}+2^n=2^{2n+1}$. »`, ans: [vf(false)],
          sol: D(L`
          # Un contre-exemple suffit
          Pour $n=1$ : $2^2+2^1=6$ mais $2^3=8$. **Faux.**
          La bonne simplification : $2^{n+1}+2^n=2\times2^n+2^n=3\times2^n$.
          ! Il n'y a **aucune** règle pour $a^n+a^p$ : on ne peut que factoriser.`) },
        { q: L`$f(n)=2^{3n}$ et $g(n)=3^{2n+1}$. Calculer $\dfrac{f(n+1)}{f(n)}$ et $\dfrac{g(n)}{g(n-1)}$.`, ans: [num('f(n+1)/f(n) =', '8'), num('g(n)/g(n−1) =', '9')],
          sol: D(L`
          # Premier quotient
          $f(n+1)=2^{3(n+1)}=2^{3n+3}$, donc $\dfrac{f(n+1)}{f(n)}=2^{3n+3-3n}=2^3=8$.
          # Deuxième quotient
          $g(n-1)=3^{2(n-1)+1}=3^{2n-1}$, donc $\dfrac{g(n)}{g(n-1)}=3^{2n+1-(2n-1)}=3^2=9$.
          ? Quotient constant : ces deux suites sont géométriques, de raisons $8$ et $9$.`) },
        { q: L`Pour tout $n$, le quotient $\dfrac{1-\left(\frac13\right)^n}{1-\frac13}$ est égal à :`,
          ans: [choice('', [L`$\dfrac32\left(1-\dfrac1{3^n}\right)$`, L`$\left(1-\dfrac13\right)^{n-1}$`, L`$\dfrac32-\dfrac1{3^{n}}$`, L`$\dfrac1{3^{n-1}}$`], 0)],
          sol: D(L`
          # Le dénominateur
          $1-\dfrac13=\dfrac23$, et diviser par $\dfrac23$ revient à multiplier par $\dfrac32$.
          # Conclure
          Le quotient vaut $\dfrac32\left(1-\dfrac1{3^n}\right)$.
          ! Dans la 3e proposition, le facteur $\frac32$ n'a pas été distribué sur $\frac1{3^n}$.`) },
      ],
    },
    {
      id: 's2-r5', cat: 's2-rev', kind: 'app', level: 1, time: 12, title: "Pourcentages d'évolution et coefficients", ref: 'type manuel ex. 26, 27, 28, 29, 30, 31 p. 73',
      intro: L`Une quantité passe de $V_1$ à $V_2$. Tout repose sur une idée : **évoluer de $t\,\%$, c'est multiplier par $1+\frac t{100}$.**`,
      qs: [
        { q: L`Compléter le vocabulaire.`, ans: [choice('(V₂ − V₁)/V₁ est', ["le taux d'évolution de V₁ à V₂", 'le coefficient multiplicateur de V₁ à V₂'], 0), choice('V₂/V₁ est', ['le coefficient multiplicateur de V₁ à V₂', "le taux d'évolution de V₁ à V₂"], 0)],
          sol: D(L`
          • Taux d'évolution : $t=\dfrac{V_2-V_1}{V_1}$ (on divise toujours par la valeur de **départ**).
          • Coefficient multiplicateur : $C=\dfrac{V_2}{V_1}$, et $C=1+t$.`) },
        { q: L`Donner le coefficient multiplicateur d'une baisse de 12 %, puis d'une hausse de 3,5 %. Quelle évolution (en %) correspond au coefficient $0{,}7$ ?`,
          ans: [num('baisse de 12 % : ×', '0.88'), num('hausse de 3,5 % : ×', '1.035'), num('×0,7 : évolution (%) =', '-30')],
          sol: D(L`
          • Baisse de 12 % : $1-0{,}12=0{,}88$.
          • Hausse de 3,5 % : $1+0{,}035=1{,}035$ (et non $1{,}35$ !).
          • $0{,}7-1=-0{,}3$ : baisse de 30 %, soit $-30$ %.`) },
        { q: L`Un village passe de 2500 à 2750 habitants. Taux d'évolution en % ?`, ans: [num('taux (%) =', '10')],
          sol: D(L`
          $\dfrac{2750-2500}{2500}=\dfrac{250}{2500}=0{,}1$ : hausse de 10 %.`) },
        { q: L`« Une population de 20 000 augmente de 10 % par an : au bout de 2 ans elle est de 24 000. »`, ans: [vf(false)],
          sol: D(L`
          # Multiplier deux fois
          $20\,000\times1{,}1\times1{,}1=20\,000\times1{,}21=24\,200$. **Faux.**
          ! Deux hausses de 10 % ne font pas 20 % mais 21 % : la 2e hausse porte aussi sur la 1re.`) },
        { q: L`« Une hausse de 25 % suivie d'une baisse de 20 % ramène au prix de départ. »`, ans: [vf(true)],
          sol: D(L`
          $1{,}25\times0{,}8=1$ : le prix final est exactement le prix initial. **Vrai.**
          ? L'évolution réciproque a pour coefficient l'**inverse** : $\dfrac1{1{,}25}=0{,}8$, soit $-20$ % (et non $-25$ %).`) },
        { q: L`Après une hausse de 25 %, un jeu coûte 60 €. Quel était son prix avant ?`, ans: [num('prix (€) =', '48', undefined)],
          sol: D(L`
          On **divise** par le coefficient : $60\div1{,}25=48$ €.
          ~ $48\times1{,}25=60$ ✓ (alors que $60\times0{,}75=45$ est faux.)`) },
      ],
    },

    // ================================================================== MODES DE GÉNÉRATION
    {
      id: 's2-g8', cat: 's2-gen', kind: 'app', level: 1, time: 10, title: 'Rang, indice, terme : ne plus se tromper', ref: 'type manuel ex. 32, 33, 34, 35, 64 p. 88 et p. 90',
      intro: L`Attention à la question « le 5e terme » : la réponse dépend de l'indice du **premier** terme.`,
      qs: [
        { q: L`Les huit premiers termes d'une suite, de premier terme $v_1$, sont : $5\,;9\,;2\,;7\,;9\,;0\,;-3\,;12$. Donner $v_3$, $v_6$ et les indices des termes égaux à $9$.`,
          ans: [num('v₃ =', '2'), num('v₆ =', '0'), set('indices', ['2', '5'])],
          sol: D(L`
          # Numéroter
          $v_1=5$ ; $v_2=9$ ; $v_3=2$ ; $v_4=7$ ; $v_5=9$ ; $v_6=0$…
          Le nombre $9$ est atteint pour les indices $2$ et $5$.
          ! L'**indice** est le numéro, le **terme** est la valeur.`) },
        { q: L`Le premier terme d'une suite est $u_0$. Quel est l'indice du 4e terme ? du 20e ? Et pour le 20e si le premier terme est $u_1$ ?`,
          ans: [num('4e terme :', '3'), num('20e terme :', '19'), num('20e, départ u₁ :', '20')],
          sol: D(L`
          # Compter
          1er : $u_0$, 2e : $u_1$, 3e : $u_2$, 4e : $u_3$. Il y a toujours un décalage de 1.
          > « Le premier terme est $u_0$, donc le $k$-ième terme est $u_{k-1}$. »
          Si la suite commence à $u_1$, il n'y a plus de décalage : le 20e est $u_{20}$.`) },
        { q: L`$w_0=2$ et chaque terme est le carré du précédent. Calculer $w_1$, $w_2$, $w_3$.`, ans: [num('w₁ =', '4'), num('w₂ =', '16'), num('w₃ =', '256')],
          sol: D(L`
          $w_{n+1}=w_n^2$ : $w_1=2^2=4$, $w_2=4^2=16$, $w_3=16^2=256$.`) },
        { q: L`$(m_n)$ est la suite des multiples de 4 à partir de $m_0=0$. Définir $m_n$ en fonction de $n$, puis par récurrence.`,
          ans: [en('4n', 'mₙ ='), choice('Pour n ≥ 1', [L`$m_n=m_{n-1}+4$`, L`$m_n=4m_{n-1}$`, L`$m_n=m_{n-1}+4n$`], 0), num('7e terme =', '24')],
          sol: D(L`
          # Explicite
          $0\,;4\,;8\,;12\ldots$ : $m_n=4n$.
          # Récurrence
          On passe d'un multiple au suivant en **ajoutant** 4 : $m_n=m_{n-1}+4$ avec $m_0=0$.
          # 7e terme
          Le premier est $m_0$, donc le 7e est $m_6=4\times6=24$.`) },
      ],
    },
    {
      id: 's2-g9', cat: 's2-gen', kind: 'app', level: 1, time: 12, title: "Traduire une phrase par une formule", ref: 'type manuel ex. 36, 37, 38, 39, 65, 67 p. 88 et p. 90',
      intro: L`« Chaque terme s'obtient à partir du précédent » → **récurrence**. « Le terme d'indice $n$ est égal à… » → formule **explicite**.`,
      qs: [
        { q: L`$t_0=-2$ et, en multipliant un terme par 3 puis en ajoutant 7, on obtient le suivant. Calculer $t_1$, $t_2$, $t_3$.`,
          ans: [choice('Relation', [L`$t_{n+1}=3t_n+7$`, L`$t_{n+1}=3(t_n+7)$`, L`$t_n=3n+7$`], 0), num('t₁ =', '1'), num('t₂ =', '10'), num('t₃ =', '37')],
          sol: D(L`
          # Traduire dans l'ordre
          On multiplie **d'abord** ($3t_n$), on ajoute **ensuite** : $t_{n+1}=3t_n+7$.
          # Calculer de proche en proche
          $t_1=3\times(-2)+7=1$ ; $t_2=3\times1+7=10$ ; $t_3=3\times10+7=37$.`) },
        { q: L`$z_0=4$ et $z_{n+1}=3z_n-5$. Écrire la relation pour $n=0$, $n=1$, $n=2$ et en déduire $z_1$, $z_2$, $z_3$.`, ans: [num('z₁ =', '7'), num('z₂ =', '16'), num('z₃ =', '43')],
          sol: D(L`
          • $n=0$ : $z_1=3z_0-5$, donc $z_1=3\times4-5=7$.
          • $n=1$ : $z_2=3z_1-5$, donc $z_2=3\times7-5=16$.
          • $n=2$ : $z_3=3z_2-5$, donc $z_3=3\times16-5=43$.
          ! Pour obtenir $z_3$, on prend $n=2$ (et pas $n=3$).`) },
        { q: L`Le terme d'indice $n$ est égal au cube de son indice, diminué de 2. Donner $u_n$, $u_0$ et $u_3$.`, ans: [en('n^3-2', 'uₙ ='), num('u₀ =', '-2'), num('u₃ =', '25')],
          sol: D(L`
          $u_n=n^3-2$ ; $u_0=0-2=-2$ ; $u_3=27-2=25$.
          ! « Cube de l'indice » : $n^3$, pas $3n$.`) },
        { q: L`$u_n=\dfrac n4+3$. Calculer les termes d'indices 2, 6 et 8.`, ans: [num('u₂ =', '3.5'), num('u₆ =', '4.5'), num('u₈ =', '5')],
          sol: D(L`
          $u_2=\dfrac24+3=3{,}5$ ; $u_6=\dfrac64+3=4{,}5$ ; $u_8=\dfrac84+3=5$.
          ? Formule explicite : on remplace directement $n$, sans calculer les termes d'avant.`) },
      ],
    },
    {
      id: 's2-g10', cat: 's2-gen', kind: 'pb', level: 2, time: 15, title: 'Deux motifs qui grandissent', ref: 'type manuel ex. 40, 41 p. 88',
      intro: L`**Motif A** : des boîtes empilées (une rangée de plus en bas à chaque étape). **Motif B** : un carré de carreaux auquel il manque un coin.` +
        GEO(340, 115, [1, 2, 3].map((k, i) => { let s = ''; for (let r = 0; r < k; r++) for (let j = 0; j <= r; j++) s += sq(8 + [0, 34, 92][i] + (k - 1 - r) * 8 + j * 16, 46 - (k - 1 - r) * 16, 14, '#fedf89'); return s + txt([15, 57, 123][i], 76, 'A' + '₁₂₃'[i]); }).join('')
          + [1, 2, 3].map((k, i) => { let s = ''; for (let r = 0; r <= k; r++) for (let j = 0; j <= k; j++) if (r || j < k) s += sq([175, 218, 276][i] + j * 14, 46 - (k - r) * 14 + 0, 14); return s + txt([189, 239, 304][i], 76, 'B' + '₁₂₃'[i]); }).join('')
          + '<text x="8" y="110" class="ft">Motif A : 1, 3, 6… boîtes</text><text x="175" y="110" class="ft">Motif B : 3, 8, 15… carreaux</text>'),
      qs: [
        { q: L`On note $A_n$ le nombre de boîtes du motif A n° $n$. Exprimer $A_4$ à l'aide de $A_3$, $A_5$ à l'aide de $A_4$, et calculer.`,
          ans: [num('A₄ =', '10'), num('A₅ =', '15'), choice('Pour tout n ≥ 1', [L`$A_{n+1}=A_n+n+1$`, L`$A_{n+1}=A_n+3$`, L`$A_{n+1}=2A_n+1$`], 0)],
          hints: [L`Combien de boîtes contient la rangée du bas du motif 4 ?`],
          sol: D(L`
          # Regarder ce qu'on ajoute
          Pour passer au motif 4, on ajoute une rangée de 4 boîtes : $A_4=A_3+4=6+4=10$.
          Puis une rangée de 5 : $A_5=A_4+5=10+5=15$.
          # Généraliser
          Le motif $n+1$ a une rangée de $n+1$ boîtes en plus : $A_{n+1}=A_n+n+1$.
          ! $1,3,6$ : on ajoute 2, puis 3. L'écart n'est pas constant, la suite n'est donc **pas** arithmétique.`) },
        { q: L`Calculer $A_{20}$.`, ans: [num('A₂₀ =', '210')], hints: [L`$A_n=1+2+3+\dots+n$.`],
          sol: D(L`
          # Reconnaître une somme du cours
          Le motif 20 contient $1+2+3+\dots+20$ boîtes.
          $A_{20}=\dfrac{20\times21}2=210$.`) },
        { q: L`On note $B_n$ le nombre de carreaux du motif B n° $n$. Donner $B_4$, puis conjecturer $B_n$ en fonction de $n$.`, ans: [num('B₄ =', '24'), en('(n+1)^2-1', 'Bₙ =')],
          hints: [L`Compare $3$, $8$, $15$ aux carrés $4$, $9$, $16$.`],
          sol: D(L`
          # Décrire la figure
          Le motif $n$ est un carré de côté $n+1$ privé d'un carreau.
          # Formule
          $B_n=(n+1)^2-1=n^2+2n$. Pour $n=4$ : $B_4=5^2-1=24$.
          ~ $B_1=2^2-1=3$ ; $B_2=3^2-1=8$ ; $B_3=4^2-1=15$ ✓`) },
      ],
    },
    {
      id: 's2-g12', cat: 's2-gen', kind: 'pb', level: 1, time: 12, title: 'Un tournoi à élimination directe', ref: 'type manuel ex. 68 p. 90',
      intro: L`Dans un tournoi de tennis de table, le perdant de chaque match est éliminé, et les gagnants jouent le tour suivant, jusqu'à la finale. On note $j_n$ le nombre de joueurs nécessaires pour un tournoi de $n$ tours exactement ($n\geq1$).`,
      qs: [
        { q: L`Donner $j_1$, $j_2$ et $j_3$.`, ans: [num('j₁ =', '2'), num('j₂ =', '4'), num('j₃ =', '8')],
          sol: D(L`
          # Partir de la finale
          1 tour = la finale : 2 joueurs. 2 tours : 2 demi-finales, donc 4 joueurs. 3 tours : 4 quarts de finale, donc 8 joueurs.`) },
        { q: L`Exprimer $j_{n+1}$ en fonction de $j_n$, puis $j_n$ en fonction de $n$.`, ans: [choice('Relation', [L`$j_{n+1}=2j_n$`, L`$j_{n+1}=j_n+2$`, L`$j_{n+1}=j_n^2$`], 0), en('2^n', 'jₙ =')],
          sol: D(L`
          # Un tour de plus
          Chaque joueur du tour suivant a battu un adversaire : il faut **deux fois plus** de joueurs. $j_{n+1}=2j_n$.
          # Formule
          Suite géométrique de raison 2, avec $j_1=2$ : $j_n=2\times2^{n-1}=2^n$.`) },
        { q: L`Combien de joueurs pour 6 tours ? Combien de tours pour 128 joueurs ?`, ans: [num('joueurs', '64'), num('tours', '7')],
          sol: D(L`
          $2^6=64$ joueurs. Et $128=2^7$, donc 7 tours.`) },
        { q: L`Combien de matchs sont joués **en tout** dans un tournoi de 128 joueurs ?`, ans: [num('matchs =', '127')], hints: [L`Additionne les matchs de chaque tour… ou réfléchis au nombre de joueurs éliminés.`],
          sol: D(L`
          # Méthode 1 : la somme
          $64+32+16+8+4+2+1=127$.
          # Méthode 2 : sans calcul
          Chaque match élimine exactement un joueur. Il faut en éliminer 127 pour qu'il n'en reste qu'un : 127 matchs.`) },
      ],
    },
    {
      id: 's2-g13', cat: 's2-gen', kind: 'pb', level: 2, time: 15, title: 'Branches de cubes et poignées de main', ref: 'type manuel ex. 70, 71, 138 p. 90 et p. 98',
      intro: L`**1)** Une figure est formée d'un carré central et de trois branches. À chaque étape, on allonge chaque branche d'un carré : $f_1=1$, $f_2=4$… **2)** Des amis se serrent la main, chacun une seule fois avec chaque autre : $p_n$ est le nombre de poignées de main pour $n$ amis.` +
        GEO(320, 110, [1, 2, 3, 4].map((k, i) => { const cx = [22, 80, 160, 256][i], y = 74; let s = sq(cx, y, 14, '#fdb022'); for (let j = 1; j < k; j++) s += sq(cx - 14 * j, y, 14) + sq(cx + 14 * j, y, 14) + sq(cx, y - 14 * j, 14); return s + txt(cx + 7, 104, 'figure ' + k); }).join('')),
      qs: [
        { q: L`Donner $f_5$ et $f_6$, la relation entre $f_{p+1}$ et $f_p$, puis $f_p$ en fonction de $p$ (écris $n$ à la place de $p$).`,
          ans: [num('f₅ =', '13'), num('f₆ =', '16'), choice('Relation', [L`$f_{p+1}=f_p+3$`, L`$f_{p+1}=3f_p+1$`, L`$f_{p+1}=f_p+4$`], 0), en('3n-2', 'fₙ =')],
          sol: D(L`
          # Ce qu'on ajoute
          Trois branches → 3 carrés de plus à chaque étape : $f_{p+1}=f_p+3$.
          $f_4=10$, $f_5=13$, $f_6=16$.
          # Formule
          Arithmétique de premier terme $f_1=1$ et de raison 3 : $f_p=1+3(p-1)=3p-2$.
          ! Premier terme d'indice **1** : c'est $(p-1)$ et pas $p$.`) },
        { q: L`Donner $p_1$, $p_2$, $p_3$, $p_4$.`, ans: [num('p₁ =', '0'), num('p₂ =', '1'), num('p₃ =', '3'), num('p₄ =', '6')],
          sol: D(L`
          Seul, on ne serre aucune main : $p_1=0$. À deux : 1. À trois (A, B, C) : AB, AC, BC, soit 3. À quatre : on ajoute 3 poignées, soit 6.
          ? On peut dessiner les amis par des points et les poignées par des segments.`) },
        { q: L`Un ami de plus arrive. Exprimer $p_{n+1}$ en fonction de $p_n$ et de $n$, puis calculer $p_{10}$.`,
          ans: [choice('Relation', [L`$p_{n+1}=p_n+n$`, L`$p_{n+1}=p_n+n+1$`, L`$p_{n+1}=2p_n+1$`], 0), num('p₁₀ =', '45')],
          sol: D(L`
          # Le nouveau
          Il serre la main des $n$ amis déjà là : $p_{n+1}=p_n+n$.
          # Calculer
          $p_{10}=0+1+2+\dots+9=\dfrac{9\times10}2=45$.
          ! On s'arrête à 9 : pour $p_{10}$, le dernier arrivé trouve 9 amis.`) },
        { q: L`Conjecturer $p_n$ en fonction de $n$.`, ans: [en('n(n-1)/2', 'pₙ =')],
          sol: D(L`
          $p_n=1+2+\dots+(n-1)=\dfrac{(n-1)n}2$.
          ~ $p_4=\dfrac{3\times4}2=6$ ✓`) },
      ],
    },
    {
      id: 's2-g14', cat: 's2-gen', kind: 'pb', level: 2, time: 18, title: 'Des carrés emboîtés', ref: 'type manuel activité 4 p. 75 et ex. 72, 73 p. 90 et p. 91',
      intro: L`On part d'un carré de côté 8 (n° 1). On joint les milieux de ses côtés : on obtient le carré n° 2, et on recommence. $a_n$, $c_n$, $p_n$ sont l'aire, le côté et le périmètre du carré n° $n$.` +
        GEO(190, 190, (() => { let P = [[10, 10], [180, 10], [180, 180], [10, 180]], s = ''; const col = ['#eef4ff', '#c7d7fe', '#a4bcfd', '#8098f9', '#6172f3']; for (let k = 0; k < 5; k++) { s += `<polygon points="${P.map((q) => q.join(',')).join(' ')}" fill="${col[k]}" stroke="#3538cd" stroke-width="1.3"/>`; P = P.map((q, i) => { const r = P[(i + 1) % 4]; return [(q[0] + r[0]) / 2, (q[1] + r[1]) / 2]; }); } return s; })()),
      qs: [
        { q: L`Calculer $a_1$, $a_2$ et $a_3$.`, ans: [num('a₁ =', '64'), num('a₂ =', '32'), num('a₃ =', '16')], hints: [L`Le carré n° 2 est le grand carré moins 4 triangles rectangles de côtés 4 et 4.`],
          sol: D(L`
          # Le carré de départ
          $a_1=8^2=64$.
          # Enlever les 4 coins
          Chaque coin est un triangle rectangle isocèle de côtés 4 et 4, d'aire $\dfrac{4\times4}2=8$. Donc $a_2=64-4\times8=32$.
          On recommence : l'aire est encore divisée par 2, $a_3=16$.`) },
        { q: L`Exprimer $a_{n+1}$ en fonction de $a_n$, puis $a_n$ en fonction de $n$.`, ans: [choice('Relation', [L`$a_{n+1}=\dfrac12a_n$`, L`$a_{n+1}=a_n-32$`, L`$a_{n+1}=\dfrac14a_n$`], 0), en('64*(1/2)^(n-1)', 'aₙ =', [1, 7], [{ v: '64*(1/2)^n', m: L`Premier terme $a_1$ : l'exposant est $n-1$.` }])],
          sol: D(L`
          # Relation
          L'aire est divisée par 2 à chaque étape : $a_{n+1}=\dfrac12a_n$. Suite **géométrique** de raison $\dfrac12$.
          # Formule avec un premier terme d'indice 1
          $a_n=a_1\times q^{n-1}=64\times\left(\dfrac12\right)^{n-1}$.`) },
        { q: L`Par quel nombre multiplie-t-on le **côté** d'une étape à la suivante ? Calculer $c_2$ et le périmètre $p_3$.`,
          ans: [num('coefficient =', 'sqrt(2)/2'), num('c₂ =', '4sqrt(2)'), num('p₃ =', '16')], hints: [L`Le côté est la racine carrée de l'aire.`],
          sol: D(L`
          # De l'aire au côté
          $c_{n+1}=\sqrt{a_{n+1}}=\sqrt{\dfrac{a_n}2}=\dfrac{c_n}{\sqrt2}$ : on multiplie par $\dfrac1{\sqrt2}=\dfrac{\sqrt2}2$.
          $c_2=8\times\dfrac{\sqrt2}2=4\sqrt2$ (Pythagore donne aussi $\sqrt{4^2+4^2}=\sqrt{32}=4\sqrt2$).
          # Périmètre
          $c_3=\sqrt{16}=4$, donc $p_3=4\times4=16$.
          ! Réduction de rapport $k$ : longueurs × $k$, aires × $k^2$. Ici $k^2=\frac12$.`) },
        { q: L`Même idée avec un triangle équilatéral de côté 12 : on joint les milieux, encore et encore. Périmètres des triangles n° 1, 2 et 3 ?`, ans: [num('n° 1 :', '36'), num('n° 2 :', '18'), num('n° 3 :', '9')],
          sol: D(L`
          # Théorème des milieux
          Le segment qui joint deux milieux mesure la moitié du 3e côté : réduction de rapport $\dfrac12$.
          $36$, puis $36\times\dfrac12=18$, puis $18\times\dfrac12=9$. Donc $p_{n+1}=\dfrac12p_n$.`) },
        { q: L`Autre suite de figures : le rectangle n° $n$ a pour côtés $n$ et $n+1$. Exprimer son aire $r_n$ et calculer $r_{11}$.`, ans: [en('n(n+1)', 'rₙ ='), num('r₁₁ =', '132')],
          sol: D(L`
          $r_n=n(n+1)$, donc $r_{11}=11\times12=132$.`) },
      ],
    },
    {
      id: 's2-g15', cat: 's2-gen', kind: 'pb', level: 3, time: 20, title: 'Le point qui hésite entre deux milieux', ref: 'type manuel ex. 74 p. 91',
      intro: L`Sur une droite graduée, $A_0$ a pour abscisse $0$ et $A_1$ a pour abscisse $6$. Pour $n\geq2$, $A_n$ est le **milieu** de $[A_{n-2}A_{n-1}]$. On note $x_n$ l'abscisse de $A_n$.`,
      qs: [
        { q: L`Quelle est la relation de récurrence ?`, ans: [choice('Pour n ≥ 2', [L`$x_n=\dfrac{x_{n-1}+x_{n-2}}2$`, L`$x_n=\dfrac{x_{n-1}}2$`, L`$x_n=\dfrac{x_{n-1}-x_{n-2}}2$`], 0)],
          sol: D(L`
          L'abscisse d'un milieu est la **moyenne** des abscisses : $x_n=\dfrac{x_{n-1}+x_{n-2}}2$.
          ? Il faut connaître **deux** termes pour avoir le suivant : on donne donc $x_0$ et $x_1$.`) },
        { q: L`Calculer $x_2$, $x_3$, $x_4$, $x_5$.`, ans: [num('x₂ =', '3'), num('x₃ =', '4.5'), num('x₄ =', '3.75'), num('x₅ =', '4.125')],
          sol: D(L`
          $x_2=\dfrac{6+0}2=3$ ; $x_3=\dfrac{3+6}2=4{,}5$ ; $x_4=\dfrac{4{,}5+3}2=3{,}75$ ; $x_5=\dfrac{3{,}75+4{,}5}2=4{,}125$.
          Les points se resserrent, une fois à gauche, une fois à droite.`) },
        { q: L`On pose $d_n=x_{n+1}-x_n$. Montrer que $(d_n)$ est géométrique.`, ans: [num('raison =', '-1/2'), num('d₀ =', '6')], hints: [L`Écris $d_{n+1}=x_{n+2}-x_{n+1}$ et remplace $x_{n+2}$.`],
          sol: D(L`
          # Calculer $d_{n+1}$
          $d_{n+1}=x_{n+2}-x_{n+1}$, et $x_{n+2}$ est la moyenne de $x_{n+1}$ et $x_n$.
          Donc $d_{n+1}=\dfrac{x_{n+1}+x_n}2-x_{n+1}=\dfrac{x_n-x_{n+1}}2=-\dfrac12d_n$.
          > « Pour tout $n$, $d_{n+1}=-\frac12d_n$ : $(d_n)$ est géométrique de raison $-\frac12$ et de premier terme $d_0=6-0=6$. »`) },
        { q: L`En additionnant $d_0+d_1+\dots+d_{n-1}$, on trouve $x_n=4\left(1-\left(-\frac12\right)^n\right)$. Vers quel nombre $x_n$ semble-t-il se rapprocher ?`, ans: [num('limite =', '4')],
          sol: D(L`
          # La somme se simplifie
          $d_0+d_1+\dots+d_{n-1}=x_n-x_0=x_n$ (tous les termes intermédiaires s'annulent).
          # Somme géométrique
          Elle vaut $6\times\dfrac{1-(-\frac12)^n}{1+\frac12}$, et $\dfrac{6}{1+\frac12}=4$. D'où $x_n=4\left(1-\left(-\frac12\right)^n\right)$.
          # Limite
          $\left(-\frac12\right)^n$ se rapproche de 0, donc $x_n$ se rapproche de $4$ : les deux tiers du segment.
          ~ $x_5=4{,}125$ est déjà proche de 4 ✓`) },
      ],
    },
    {
      id: 's2-g16', cat: 's2-gen', kind: 'app', level: 1, time: 10, title: 'Compter des possibilités', ref: 'type manuel ex. 135, 136 p. 98',
      intro: L`Un quiz propose, à chaque question, 4 réponses possibles. On note $r_n$ le nombre de façons différentes de remplir une grille de $n$ questions.`,
      qs: [
        { q: L`Les suites $u_n=\dfrac{3^n}{n+2}$ et « $v_0=5$, $v_{n+1}=2v_n-1$ » sont définies de façon :`,
          ans: [choice('(uₙ)', ['explicite', 'par récurrence'], 0), choice('(vₙ)', ['par récurrence', 'explicite'], 0)],
          sol: D(L`
          • $u_n$ s'obtient directement à partir de $n$ : **explicite**.
          • $v_{n+1}$ s'obtient à partir du terme précédent $v_n$ : **par récurrence**.`) },
        { q: L`Donner $r_1$, $r_2$ et $r_3$, puis $r_n$ en fonction de $n$.`, ans: [num('r₁ =', '4'), num('r₂ =', '16'), num('r₃ =', '64'), en('4^n', 'rₙ =', [1, 5], [{ v: '4n', m: L`Deux questions : pour **chacune** des 4 premières réponses, il y a 4 suites possibles, donc $4\times4=16$ et pas $8$.` }])],
          sol: D(L`
          # Penser à un arbre
          1 question : 4 possibilités. 2 questions : chacune des 4 branches en donne 4, soit $4\times4=16$. 3 questions : $16\times4=64$.
          # Formule
          On multiplie par 4 à chaque question : $r_n=4^n$.`) },
        { q: L`Combien de possibilités pour 5 questions ? Quelle est la relation de récurrence ?`, ans: [num('r₅ =', '1024'), choice('Relation', [L`$r_{n+1}=4r_n$`, L`$r_{n+1}=r_n+4$`, L`$r_{n+1}=r_n^4$`], 0)],
          sol: D(L`
          $r_5=4^5=1024$, et $r_{n+1}=4r_n$.`) },
      ],
    },
    {
      id: 's2-g17', cat: 's2-gen', kind: 'pb', calc: true, level: 3, time: 20, title: "Un placement dont on retire de l'argent", ref: 'type manuel ex. 69 p. 90',
      intro: L`On place 10 000 € à 4 % par an (intérêts composés). À la fin de chaque année, une fois les intérêts versés, on retire 500 €. $v_n$ est le capital après $n$ années et leur retrait ($v_0=10\,000$).`,
      qs: [
        { q: L`Calculer $v_1$ et $v_2$.`, ans: [num('v₁ =', '9900'), num('v₂ =', '9796')],
          sol: D(L`
          # Intérêts, puis retrait
          $v_1=10\,000\times1{,}04-500=10\,400-500=9900$.
          $v_2=9900\times1{,}04-500=10\,296-500=9796$.`) },
        { q: L`Exprimer $v_{n+1}$ en fonction de $v_n$. La suite est-elle arithmétique ? géométrique ?`,
          ans: [choice('Relation', [L`$v_{n+1}=1{,}04v_n-500$`, L`$v_{n+1}=1{,}04(v_n-500)$`, L`$v_{n+1}=v_n-100$`], 0), choice('Nature', ["ni l'une ni l'autre", 'arithmétique', 'géométrique'], 0)],
          sol: D(L`
          # Traduire dans l'ordre
          +4 % → × 1,04, puis − 500 : $v_{n+1}=1{,}04v_n-500$.
          # Nature
          $v_1-v_0=-100$ mais $v_2-v_1=-104$ : pas arithmétique. $\dfrac{9900}{10\,000}=0{,}99$ mais $\dfrac{9796}{9900}\approx0{,}9895$ : pas géométrique.`) },
        { q: L`On pose $w_n=v_n-12\,500$. Montrer que $(w_n)$ est géométrique, puis exprimer $v_n$.`, ans: [num('raison =', '1.04'), num('w₀ =', '-2500'), en('12500-2500*1.04^n', 'vₙ =', [0, 20])],
          hints: [L`$w_{n+1}=v_{n+1}-12\,500=1{,}04v_n-13\,000$ : factorise par $1{,}04$.`],
          sol: D(L`
          # Calculer $w_{n+1}$
          $w_{n+1}=v_{n+1}-12\,500=1{,}04v_n-500-12\,500=1{,}04v_n-13\,000$.
          # Factoriser par 1,04
          $\dfrac{13\,000}{1{,}04}=12\,500$, donc $w_{n+1}=1{,}04(v_n-12\,500)=1{,}04w_n$.
          # Conclure
          $w_0=10\,000-12\,500=-2500$, donc $w_n=-2500\times1{,}04^n$ et $v_n=12\,500-2500\times1{,}04^n$.
          ~ $n=1$ : $12\,500-2600=9900$ ✓`) },
        { q: L`Au bout de combien d'années le compte ne suffit-il plus (premier $n$ tel que $v_n<0$) ?`, ans: [num('n =', '42')],
          sol: D(L`
          # Inéquation
          $v_n<0\iff2500\times1{,}04^n>12\,500\iff1{,}04^n>5$.
          # Calculatrice (tableau de valeurs)
          $1{,}04^{41}\approx4{,}993$ et $1{,}04^{42}\approx5{,}193$.
          > « $v_{41}>0$ et $v_{42}<0$ : le compte ne suffit plus à la 42e année. »`) },
      ],
    },
    {
      id: 's2-g18', cat: 's2-gen', kind: 'app', level: 1, time: 12, title: 'Termes avec carrés, racines et (−1)ⁿ', ref: 'type manuel ex. 80, 81, 84 p. 91 et p. 92',
      intro: L`Calculs de termes où l'on se trompe souvent de signe ou d'ordre. Valeurs **exactes** demandées.`,
      qs: [
        { q: L`$u_0=3$ et $u_{n+1}=u_n^2-5$. Calculer $u_1$, $u_2$, $u_3$.`, ans: [num('u₁ =', '4'), num('u₂ =', '11'), num('u₃ =', '116')],
          sol: D(L`$u_1=3^2-5=4$ ; $u_2=4^2-5=11$ ; $u_3=11^2-5=121-5=116$.`) },
        { q: L`$v_0=1$ et $v_{n+1}=\sqrt{3v_n^2+1}$. Calculer $v_1$ et $v_2$.`, ans: [num('v₁ =', '2'), num('v₂ =', 'sqrt(13)')],
          sol: D(L`
          $v_1=\sqrt{3\times1^2+1}=\sqrt4=2$ ; $v_2=\sqrt{3\times2^2+1}=\sqrt{13}$.
          ! $3v_n^2$ : le carré d'abord, puis × 3 ($3\times4=12$, et pas $6^2=36$).`) },
        { q: L`$a_n=\sqrt{n^2+16}-n$. Calculer $a_0$ et $a_3$.`, ans: [num('a₀ =', '4'), num('a₃ =', '2')],
          sol: D(L`
          $a_0=\sqrt{16}-0=4$ ; $a_3=\sqrt{9+16}-3=\sqrt{25}-3=2$.
          ! $\sqrt{n^2+16}\neq n+4$ : pour $n=3$ on obtiendrait 7 au lieu de 5.`) },
        { q: L`$b_n=(-1)^n+3$. Calculer $b_0$, $b_1$ et $b_{100}$.`, ans: [num('b₀ =', '4'), num('b₁ =', '2'), num('b₁₀₀ =', '4')],
          sol: D(L`
          $(-1)^n=1$ si $n$ est pair, $-1$ si $n$ est impair. Donc $b_0=1+3=4$, $b_1=-1+3=2$, et $b_{100}=4$ car 100 est pair.`) },
        { q: L`$c_n=\dfrac{n+6}{n^2+2}$. Calculer $c_0$, $c_2$ et $c_{10}$.`, ans: [num('c₀ =', '3'), num('c₂ =', '4/3'), num('c₁₀ =', '8/51')],
          sol: D(L`
          $c_0=\dfrac62=3$ ; $c_2=\dfrac86=\dfrac43$ ; $c_{10}=\dfrac{16}{102}=\dfrac8{51}$.`) },
      ],
    },
    {
      id: 's2-g19', cat: 's2-gen', kind: 'open', level: 2, time: 10, title: 'Regarde et dis : la suite de Conway', ref: 'type manuel activité 1 p. 74',
      intro: L`Les premiers termes d'une suite sont : $1\,;\ 11\,;\ 21\,;\ 1211\,;\ 111221$. Pour trouver chaque terme, il suffit de **lire à voix haute** le précédent, chiffre par chiffre.`,
      qs: [
        { q: L`Donner le terme suivant, puis celui d'après.`, ans: [num('6e terme =', '312211'), num('7e terme =', '13112221')], hints: [L`$21$ se lit « un 2, un 1 », ce qui s'écrit $1211$.`],
          sol: D(L`
          # La règle
          On compte les chiffres identiques qui se suivent. $1$ → « un 1 » → $11$ → « deux 1 » → $21$ → « un 2, un 1 » → $1211$.
          # Appliquer
          $111221$ → « trois 1, deux 2, un 1 » → $312211$.
          $312211$ → « un 3, un 1, deux 2, deux 1 » → $13112221$.`) },
        { q: L`« Un chiffre 4 apparaîtra un jour dans cette suite. »`, ans: [vf(false)], hints: [L`Pour écrire un 4, il faudrait quatre chiffres identiques à la suite. D'où viendraient-ils ?`],
          sol: D(L`
          # Raisonner par l'absurde
          Le 1er « 4 » viendrait de quatre chiffres identiques de suite, par exemple $aaaa$, dans le terme d'avant.
          Parmi eux, deux paires se lisent « $a$ fois $a$, $a$ fois $a$ » côte à côte : mais deux groupes voisins portent toujours sur des chiffres **différents** (sinon on les aurait regroupés). Impossible. **Faux.**`) },
      ],
    },
    // ================================================================== LIMITES (conjecturer)
    {
      id: 's2-l1', cat: 's2-lim', kind: 'app', calc: true, level: 1, time: 15, title: 'Conjecturer une limite avec un tableau', ref: 'type manuel ex. 46, 47, 96 p. 89 et p. 92',
      intro: L`On observe les termes pour de **grandes** valeurs de $n$. Trois réponses possibles : un nombre, l'infini, ou pas de limite.`,
      qs: [
        { q: L`$u_n=2+\dfrac3{n^2}$ pour $n\geq1$. Calculer $u_1$, $u_{10}$, $u_{100}$ et conjecturer la limite.`, ans: [num('u₁ =', '5'), num('u₁₀ =', '2.03'), num('u₁₀₀ =', '2.0003'), choice('Limite', [L`$2$`, L`$0$`, L`$+\infty$`, 'pas de limite'], 0)],
          sol: D(L`
          # Calculer
          $u_1=2+3=5$ ; $u_{10}=2+0{,}03=2{,}03$ ; $u_{100}=2+0{,}0003=2{,}0003$.
          # Interpréter
          $\dfrac3{n^2}$ devient aussi petit que l'on veut, il reste $2$.
          > « D'après le tableau de valeurs, on conjecture que la limite de $(u_n)$ est $2$. »
          ! On écrit « on **conjecture** » : un tableau ne démontre rien.`) },
        { q: L`$v_n=n^2-20n+30$. Calculer $v_0$, $v_{10}$, $v_{100}$ et conjecturer la limite.`, ans: [num('v₀ =', '30'), num('v₁₀ =', '-70'), num('v₁₀₀ =', '8030'), choice('Limite', [L`$+\infty$`, L`$-\infty$`, L`$-70$`, 'pas de limite'], 0)],
          sol: D(L`
          $v_0=30$ ; $v_{10}=100-200+30=-70$ ; $v_{100}=10\,000-2000+30=8030$.
          Pour $n$ grand, $n^2$ l'emporte largement : on conjecture $+\infty$.
          ! Si on s'arrête à $n=10$, on croit que la suite descend. Il faut regarder **loin**.`) },
        { q: L`$w_n=(-2)^n$. Calculer les quatre premiers termes et conjecturer.`, ans: [num('w₀ =', '1'), num('w₁ =', '-2'), num('w₂ =', '4'), num('w₃ =', '-8'), choice('Limite', ['pas de limite', L`$+\infty$`, L`$-\infty$`, L`$0$`], 0)],
          sol: D(L`
          $1\,;-2\,;4\,;-8\,;16\,;-32\ldots$ Les termes sont alternativement très grands et très négatifs : ils ne se rapprochent de rien. **Pas de limite.**`) },
        { q: L`Même question pour $x_n=(-0{,}5)^n$, puis pour $y_n=(1+(-1)^n)\,n$.`, ans: [choice('(xₙ)', [L`limite $0$`, 'pas de limite', L`limite $+\infty$`], 0), choice('(yₙ)', ['pas de limite', L`limite $+\infty$`, L`limite $0$`], 0)],
          sol: D(L`
          • $x_n$ : $1\,;-0{,}5\,;0{,}25\,;-0{,}125\ldots$ Le signe alterne, mais les termes s'écrasent vers $0$ : limite $0$.
          • $y_n$ : $0\,;0\,;4\,;0\,;8\,;0\,;12\ldots$ Nul pour $n$ impair, $2n$ pour $n$ pair : pas de limite.
          ? Alterner de signe n'empêche pas d'avoir une limite, à condition qu'elle soit $0$.`) },
        { q: L`À partir de quel indice a-t-on $u_n-2<0{,}001$ (première suite) ?`, ans: [num('n =', '55')], hints: [L`$\dfrac3{n^2}<0{,}001\iff n^2>3000$.`],
          sol: D(L`
          $\dfrac3{n^2}<0{,}001\iff n^2>3000$. Or $54^2=2916$ et $55^2=3025$ : à partir de $n=55$.`) },
      ],
    },
    {
      id: 's2-l2', cat: 's2-lim', kind: 'pb', calc: true, level: 2, time: 18, title: 'Une suite avec racine et son programme', ref: 'type manuel ex. 45, 141, 143 p. 89 et p. 99',
      intro: L`$u_0=10$ et $u_{n+1}=\sqrt{u_n+6}$ pour tout $n\in\mathbb N$. On donne la fonction :` + py(`from math import *

def liste(N):
    U = 10
    L = [U]
    for i in range(1, N + 1):
        U = sqrt(U + 6)
        L.append(U)
    return L`),
      qs: [
        { q: L`Que renvoie liste(N) ? Combien de nombres contient liste(5) ?`, ans: [choice('Elle renvoie', [L`la liste des termes de $u_0$ à $u_N$`, L`le terme $u_N$`, L`la liste des termes de $u_1$ à $u_N$`, L`la somme $u_0+\dots+u_N$`], 0), num('longueur de liste(5)', '6')],
          sol: D(L`
          # Lire ligne par ligne
          • La liste commence avec $U=10=u_0$.
          • range(1, N + 1) fait $N$ tours ; à chaque tour on calcule le terme suivant et on l'ajoute.
          À la fin : $u_0,u_1,\dots,u_N$, soit $N+1$ termes. Pour $N=5$ : 6 nombres.
          ! range(1, N + 1) s'arrête à $N$ : la borne de droite n'est jamais atteinte.`) },
        { q: L`Calculer $u_1$, puis $u_2$ et $u_3$ arrondis à 0,001. Conjecturer la limite.`, ans: [num('u₁ =', '4'), num('u₂ ≈', 'sqrt(10)', 0.0002), num('u₃ ≈', 'sqrt(sqrt(10)+6)', 0.0002), num('limite =', '3')],
          sol: D(L`
          $u_1=\sqrt{16}=4$ ; $u_2=\sqrt{10}\approx3{,}162$ ; $u_3=\sqrt{\sqrt{10}+6}\approx3{,}027$ ; puis $3{,}004$ ; $3{,}001$…
          > « On conjecture que la suite $(u_n)$ a pour limite $3$. »`) },
        { q: L`Si $u_n$ se rapproche de $\ell$, alors $\ell=\sqrt{\ell+6}$. Résoudre cette équation.`, ans: [set('solution(s)', ['3'])], hints: [L`Élève au carré, puis **vérifie** les solutions trouvées.`],
          sol: D(L`
          # Élever au carré
          $\ell^2=\ell+6\iff\ell^2-\ell-6=0$. $\Delta=1+24=25$ : $\ell=\dfrac{1+5}2=3$ ou $\ell=\dfrac{1-5}2=-2$.
          # Vérifier
          $\sqrt{3+6}=3$ ✓ mais $\sqrt{-2+6}=2\neq-2$ ✗. Une racine est positive, donc $\ell=3$.
          ~ Cela confirme la conjecture.`) },
        { q: L`Comment modifier le programme pour obtenir **seulement** $u_N$ ?`, ans: [choice('', ['supprimer les deux lignes avec L et écrire return U', 'écrire return L[0]', 'remplacer append par sum'], 0)],
          sol: D(L`
          On n'a plus besoin de liste :
          ${py(`def terme(N):
    U = 10
    for i in range(1, N + 1):
        U = sqrt(U + 6)
    return U`)}`) },
      ],
    },

    // ================================================================== VARIATIONS
    {
      id: 's2-v6', cat: 's2-var', kind: 'pb', level: 2, time: 20, title: 'Cinq suites, une seule méthode : uₙ₊₁ − uₙ', ref: 'type manuel ex. 77, 78 p. 91',
      intro: L`Pour chaque suite, calculer $u_{n+1}-u_n$, trouver son **signe**, puis conclure.`,
      qs: [
        { q: L`a) $u_n=3n^2+n-2$`, ans: [en('6n+4', 'uₙ₊₁ − uₙ ='), choice('La suite est', INC, 0)],
          sol: D(L`
          # Calculer $u_{n+1}$
          $u_{n+1}=3(n+1)^2+(n+1)-2=3n^2+6n+3+n+1-2=3n^2+7n+2$.
          # Soustraire
          $u_{n+1}-u_n=3n^2+7n+2-3n^2-n+2=6n+4$.
          # Signe
          > « Pour tout $n\in\mathbb N$, $6n+4>0$ donc $(u_n)$ est strictement croissante. »`) },
        { q: L`b) $v_n=\dfrac1{3n+2}$`, ans: [en('-3/((3n+2)(3n+5))', 'vₙ₊₁ − vₙ ='), choice('La suite est', INC, 1)],
          sol: D(L`
          # Attention à $v_{n+1}$
          $3(n+1)+2=3n+5$, donc $v_{n+1}=\dfrac1{3n+5}$.
          # Même dénominateur
          $v_{n+1}-v_n=\dfrac1{3n+5}-\dfrac1{3n+2}=\dfrac{(3n+2)-(3n+5)}{(3n+5)(3n+2)}=\dfrac{-3}{(3n+2)(3n+5)}$.
          # Signe
          Le dénominateur est positif, le numérateur négatif : différence négative, $(v_n)$ est décroissante.`) },
        { q: L`c) $w_0=7$ et $w_{n+1}=w_n-(n+1)^2$`, ans: [choice('La suite est', INC, 1)],
          sol: D(L`
          La relation donne directement la différence : $w_{n+1}-w_n=-(n+1)^2<0$. Décroissante.
          ? Quand on voit « $w_{n+1}=w_n+\dots$ », il n'y a rien à calculer : il suffit d'étudier le signe de ce qu'on ajoute.`) },
        { q: L`d) $t_0=1$ et $t_{n+1}=t_n+\sqrt{t_n^2+1}$`, ans: [choice('La suite est', INC, 0)],
          sol: D(L`
          $t_{n+1}-t_n=\sqrt{t_n^2+1}$. Comme $t_n^2+1\geq1$, cette racine est strictement positive, quel que soit $t_n$. Croissante.`) },
        { q: L`e) $s_n=4n+(-1)^n$`, ans: [set('valeurs possibles de sₙ₊₁ − sₙ', ['2', '6']), choice('La suite est', INC, 0)], hints: [L`$(-1)^{n+1}=-(-1)^n$.`],
          sol: D(L`
          # Calculer
          $s_{n+1}-s_n=4(n+1)+(-1)^{n+1}-4n-(-1)^n$, et $(-1)^{n+1}=-(-1)^n$, donc la différence vaut $4-2\times(-1)^n$.
          # Deux cas
          • $n$ pair : $4-2=2$. • $n$ impair : $4+2=6$.
          Toujours positif : $(s_n)$ est croissante, malgré le $(-1)^n$.
          ! Avec $2n+3(-1)^n$, la différence vaudrait $2-6(-1)^n$, qui change de signe : pas monotone.`) },
      ],
    },
    {
      id: 's2-v7', cat: 's2-var', kind: 'app', level: 2, time: 12, title: 'Passer par la fonction f', ref: 'type manuel ex. 79 p. 91',
      intro: L`Si $u_n=f(n)$ et si $f$ est monotone sur $[0\,;+\infty[$, alors $(u_n)$ a le même sens de variation que $f$.`,
      qs: [
        { q: L`a) $u_n=5n^2-3$`, ans: [fx('10x', [0.1, 5]), choice('(uₙ) est', INC, 0)],
          sol: D(L`
          $f(x)=5x^2-3$, $f'(x)=10x\geq0$ sur $[0;+\infty[$ : $f$ est croissante, donc $(u_n)$ aussi.
          ! On se place sur $[0;+\infty[$ : sur $\mathbb R$, $f$ n'est pas monotone.`) },
        { q: L`b) $u_n=-3n+7$`, ans: [fx('-3', [0.1, 5]), choice('(uₙ) est', INC, 1)],
          sol: D(L`
          $f$ est affine de coefficient $-3<0$ : décroissante. La suite aussi (arithmétique de raison $-3$).`) },
        { q: L`c) $u_n=n^2-6n+2$ : à partir de quel rang la suite est-elle croissante ?`, ans: [fx('2x-6', [0.1, 5]), num('rang', '3')],
          sol: D(L`
          $f'(x)=2x-6=2(x-3)$ : négatif sur $[0;3]$, positif sur $[3;+\infty[$.
          > « $f$ est croissante sur $[3;+\infty[$, donc $(u_n)$ est croissante à partir du rang 3. »
          ~ $u_2=-6$, $u_3=-7$, $u_4=-6$ ✓`) },
        { q: L`« Si $f$ n'est pas croissante sur $[0;+\infty[$, alors $(u_n)$ n'est pas croissante. »`, ans: [vf(false)], hints: [L`La suite ne regarde $f$ qu'aux valeurs entières.`],
          sol: D(L`
          # Contre-exemple
          $f(x)=x^2-x$ : $f'(x)=2x-1<0$ sur $[0;0{,}5[$, donc $f$ n'est pas croissante sur $[0;+\infty[$.
          Pourtant $u_0=0$, $u_1=0$, $u_2=2$, $u_3=6$… et $u_{n+1}-u_n=2n\geq0$ : la suite est croissante. **Faux.**`) },
      ],
    },
    {
      id: 's2-v8', cat: 's2-var', kind: 'pb', level: 2, time: 18, title: 'Placer des termes et trouver un seuil', ref: 'type manuel ex. 93, 94, 95 p. 92',
      intro: L`Trois suites explicites : $u_n=n^3-6n^2+9n$, $v_n=\dfrac52n-3$ et $w_n=-n^2+4n+25$.`,
      qs: [
        { q: L`Calculer $u_0$, $u_1$, $u_2$, $u_3$, $u_4$, puis les représenter dans un repère.`, ans: [num('u₀ =', '0'), num('u₁ =', '4'), num('u₂ =', '2'), num('u₃ =', '0'), num('u₄ =', '4')],
          sol: D(L`
          $u_1=1-6+9=4$ ; $u_2=8-24+18=2$ ; $u_3=27-54+27=0$ ; $u_4=64-96+36=4$.
          ${FIG({ v: [-0.6, 5, -1, 5.4], p: [[0, 0, 'u₀', 6, -8], [1, 4, 'u₁'], [2, 2, 'u₂'], [3, 0, 'u₃', 4, -10], [4, 4, 'u₄']], cap: 'On place les points de coordonnées (n ; uₙ).' })}
          ! On ne **relie pas** les points : une suite n'est définie que pour les entiers.`) },
        { q: L`Plus petit entier $p$ tel que $v_p>400$.`, ans: [num('p =', '162', undefined)],
          sol: D(L`
          $\dfrac52p-3>400\iff\dfrac52p>403\iff p>\dfrac{806}5=161{,}2$. Donc $p=162$.
          ~ $v_{161}=399{,}5$ et $v_{162}=402$ ✓`) },
        { q: L`Plus petit entier naturel $p$ tel que $w_p<-20$.`, ans: [num('p =', '10', undefined)], hints: [L`Inéquation du second degré : tout passer du même côté.`],
          sol: D(L`
          # Se ramener à un trinôme
          $-p^2+4p+25<-20\iff p^2-4p-45>0$.
          # Racines
          $\Delta=16+180=196=14^2$ : $p=\dfrac{4-14}2=-5$ et $p=\dfrac{4+14}2=9$.
          # Signe
          $a=1>0$ : positif à l'extérieur des racines, donc pour $p>9$ (car $p\geq0$). Le plus petit entier est $10$.
          ! Pour $p=9$, $w_9=-20$ : l'inégalité stricte n'est pas vérifiée.`) },
        { q: L`« Pour tout $n\geq10$, $w_n<-20$. »`, ans: [vf(true)],
          sol: D(L`
          On a résolu l'inéquation **complète** : elle est vraie pour tous les $n>9$, pas seulement pour $10$. **Vrai.**
          ? Si on avait seulement testé $n=10$ à la calculatrice, il faudrait aussi dire que la suite est décroissante à partir du rang 2.`) },
      ],
    },
    {
      id: 's2-v9', cat: 's2-var', kind: 'pb', calc: true, level: 3, time: 22, title: 'Deux suites en course', ref: 'type manuel ex. 99 p. 93',
      intro: L`$u_n=\dfrac{6n-3}{n+1}$ et $v_0=0$, $v_{n+1}=0{,}5v_n+2{,}5$. Inès affirme : « Pour tout $n$, $u_n<v_n$. »` + py(`n = 0
u = -3
v = 0
while u < v:
    n = n + 1
    u = (6*n - 3) / (n + 1)
    v = 0.5*v + 2.5
print(n)`),
      qs: [
        { q: L`Calculer $u_{n+1}-u_n$ et donner le sens de variation de $(u_n)$.`, ans: [en('9/((n+1)(n+2))', 'uₙ₊₁ − uₙ ='), choice('(uₙ) est', INC, 0)],
          hints: [L`$u_{n+1}=\dfrac{6n+3}{n+2}$.`],
          sol: D(L`
          # Calculer $u_{n+1}$
          $6(n+1)-3=6n+3$ et $(n+1)+1=n+2$ : $u_{n+1}=\dfrac{6n+3}{n+2}$.
          # Même dénominateur
          $u_{n+1}-u_n=\dfrac{N}{(n+1)(n+2)}$ avec
          $N=(6n+3)(n+1)-(6n-3)(n+2)$.
          Numérateur : $(6n^2+9n+3)-(6n^2+9n-6)=9$.
          $u_{n+1}-u_n=\dfrac9{(n+1)(n+2)}>0$ : croissante.`) },
        { q: L`Calculer $u_1$, $v_1$, $u_2$ et $v_2$. L'affirmation semble-t-elle vraie ?`, ans: [num('u₁ =', '1.5'), num('v₁ =', '2.5'), num('u₂ =', '3'), num('v₂ =', '3.75')],
          sol: D(L`
          $u_1=\dfrac32=1{,}5$ et $v_1=2{,}5$ ; $u_2=\dfrac93=3$ et $v_2=1{,}25+2{,}5=3{,}75$.
          Sur les premiers termes, oui. Mais des exemples ne prouvent pas « pour tout $n$ ».`) },
        { q: L`Le programme affiche 8. Que peut-on en conclure ?`, ans: [choice('', [L`Inès a tort : $u_8\geq v_8$ est un contre-exemple`, L`Inès a raison pour les 8 premiers termes, donc toujours`, L`Inès a raison : $u_8<v_8$`], 0), num('u₈ =', '5')],
          sol: D(L`
          # Comprendre la boucle
          Elle tourne **tant que** $u<v$. Si elle s'arrête, c'est que $u\geq v$ : le premier indice où cela arrive est $8$.
          # Vérifier
          $u_8=\dfrac{48-3}9=5$ et $v_8\approx4{,}98$.
          > « Pour $n=8$, $u_8\geq v_8$ : c'est un contre-exemple, l'affirmation d'Inès est fausse. »
          ? Pour démolir un « pour tout », **un seul** contre-exemple suffit.`) },
        { q: L`Conjecturer la limite de chaque suite.`, ans: [num('limite de (uₙ) =', '6'), num('limite de (vₙ) =', '5')],
          sol: D(L`
          $u_{1000}=\dfrac{5997}{1001}\approx5{,}99$ : limite $6$. Et $v_n$ : $4{,}98\,;4{,}99\,;4{,}995\ldots$ : limite $5$.
          Comme $6>5$, il était inévitable que $u_n$ finisse par dépasser $v_n$.
          ~ $5=0{,}5\times5+2{,}5$ ✓`) },
      ],
    },

    // ================================================================== ARITHMÉTIQUES
    {
      id: 's2-a9', cat: 's2-arith', kind: 'app', level: 1, time: 10, title: 'Suites arithmétiques : questions flash', ref: 'type manuel ex. 48, 49, 51, 52, 54, 144 p. 89 et p. 99',
      intro: L`Objectif : répondre à chaque question en moins de 2 minutes.`,
      qs: [
        { q: L`Suite arithmétique de premier terme 3 et de raison 6 : deuxième terme ?`, ans: [num('2e terme =', '9')], sol: D(L`$3+6=9$.`) },
        { q: L`$u_0=-4$, $r=7$. Pour tout $n$ :`, ans: [choice('', [L`$u_n=-4+7n$`, L`$u_n=7-4n$`, L`$u_n=u_0+7$`, L`$u_n=-4\times7^n$`], 0)],
          sol: D(L`$u_n=u_0+n\times r=-4+7n$. Le $n$ est collé à la **raison**.`) },
        { q: L`$v_1=5$, $r=-3$. Calculer $v_2$, $v_3$, puis donner $v_n$ et $v_{10}$.`, ans: [num('v₂ =', '2'), num('v₃ =', '-1'), en('8-3n', 'vₙ =', [1, 8], [{ v: '5-3n', m: L`Le premier terme est $v_1$ : il y a $(n-1)$ pas, donc $5-3(n-1)$.` }]), num('v₁₀ =', '-22')],
          sol: D(L`
          # De proche en proche
          $v_2=5-3=2$ ; $v_3=2-3=-1$.
          # Formule avec premier terme d'indice 1
          De $v_1$ à $v_n$ il y a $n-1$ pas : $v_n=5-3(n-1)=8-3n$. Donc $v_{10}=8-30=-22$.`) },
        { q: L`$(w_n)$ est arithmétique, $w_3=6$ et $w_4=10$. Donner la raison, $w_2$ et $w_0$.`, ans: [num('r =', '4'), num('w₂ =', '2'), num('w₀ =', '-6')],
          sol: D(L`
          $r=w_4-w_3=10-6=4$. Pour **reculer**, on soustrait la raison : $w_2=6-4=2$, $w_1=-2$, $w_0=-6$.`) },
        { q: L`« À partir du deuxième, chaque terme s'obtient en retirant 0,7 au précédent. » Cette suite est :`, ans: [choice('', [L`arithmétique de raison $-0{,}7$`, L`arithmétique de raison $0{,}7$`, L`géométrique de raison $0{,}7$`, L`géométrique de raison $0{,}3$`], 0)],
          sol: D(L`Retirer 0,7, c'est **ajouter** $-0{,}7$ : arithmétique de raison $-0{,}7$.
          ! « Retirer 70 % » serait une multiplication par $0{,}3$, donc une suite géométrique.`) },
      ],
    },
    {
      id: 's2-a10', cat: 's2-arith', kind: 'app', level: 1, time: 12, title: 'QCM : reconnaître et calculer', ref: 'type manuel ex. 102, 103, 104, 146 p. 93 et p. 99',
      intro: L`$(u_n)$ est arithmétique de raison $r$, et $S_n=u_0+u_1+\dots+u_n$.`,
      qs: [
        { q: L`$u_0=5$ et $r=4$ : $u_6=$`, ans: [choice('', [L`$29$`, L`$25$`, L`$33$`, L`$34$`], 0)], sol: D(L`$u_6=5+6\times4=29$.`) },
        { q: L`$u_1=-2$ et $u_2=6$ : $r=$`, ans: [choice('', [L`$8$`, L`$4$`, L`$-8$`, L`$-3$`], 0)], sol: D(L`$r=u_2-u_1=6-(-2)=8$.`) },
        { q: L`$u_7=3$ et $u_8=7$ : $u_{10}=$`, ans: [choice('', [L`$15$`, L`$11$`, L`$14$`, L`$19$`], 0)], sol: D(L`$r=4$, et de $u_8$ à $u_{10}$ il y a 2 pas : $7+2\times4=15$.`) },
        { q: L`$u_0=4$ et $r=-2$ : $S_6=$`, ans: [choice('', [L`$-14$`, L`$-12$`, L`$-8$`, L`$-28$`], 0)],
          sol: D(L`
          $u_6=4-12=-8$ ; de $u_0$ à $u_6$ il y a **7** termes : $S_6=7\times\dfrac{4-8}2=-14$.
          ! La réponse $-12$ vient de l'oubli d'un terme ($6$ au lieu de $7$).`) },
        { q: L`$u_1=10$ et $u_{100}=40$ : $u_1+u_2+\dots+u_{100}=$`, ans: [choice('', [L`$2500$`, L`$2525$`, L`$5000$`, L`$4000$`], 0)], sol: D(L`De $u_1$ à $u_{100}$ : 100 termes. $100\times\dfrac{10+40}2=2500$.`) },
        { q: L`Ces suites sont-elles arithmétiques ?`, ans: [choice('uₙ = 2 − n/3', ['oui, de raison −1/3', 'oui, de raison 2', 'non'], 0), choice('uₙ₊₁ = 6 − uₙ, u₀ = 1', ['non', 'oui, de raison 6', 'oui, de raison −1'], 0), choice('uₙ₊₁ = uₙ + 2n, u₀ = 1', ['non', 'oui, de raison 2', 'oui, de raison 2n'], 0), choice('uₙ = (n + 2)² − n²', ['oui, de raison 4', 'non', 'oui, de raison 2'], 0)],
          sol: D(L`
          • $2-\dfrac n3$ est de la forme $an+b$ : oui, raison $-\dfrac13$.
          • $u_0=1$, $u_1=5$, $u_2=1$ : écarts $+4$ puis $-4$ : non.
          • $u_{n+1}-u_n=2n$ : dépend de $n$, donc non. Une raison est une **constante**.
          • $(n+2)^2-n^2=4n+4$ : oui, raison $4$.`) },
      ],
    },
    {
      id: 's2-a11', cat: 's2-arith', kind: 'open', level: 3, time: 12, title: 'Des nombres consécutifs bien choisis', ref: 'type manuel ex. 106 p. 94',
      intro: L`Deux questions ouvertes : à toi de choisir comment nommer les nombres.`,
      qs: [
        { q: L`Trouver 11 nombres **pairs** consécutifs dont la somme est 374. Donner le plus petit et le plus grand.`, ans: [num('plus petit =', '24'), num('plus grand =', '44')],
          hints: [L`Appelle $a$ le plus petit : les nombres sont $a$, $a+2$, …, $a+20$.`, L`Ou appelle $m$ celui du milieu : la somme vaut $11m$.`],
          sol: D(L`
          # Choisir l'inconnue
          Les 11 nombres forment une suite arithmétique de raison 2 : de $a$ à $a+20$.
          # Somme
          $11\times\dfrac{a+(a+20)}2=11(a+10)=374\iff a+10=34\iff a=24$.
          # Conclure
          $24$ est bien pair : les nombres vont de $24$ à $44$.
          ~ Le nombre du milieu est $34$ et $11\times34=374$ ✓`) },
        { q: L`« Il existe 12 nombres **impairs** consécutifs dont la somme est 1000. »`, ans: [vf(false)], hints: [L`Exprime la somme en fonction du plus petit, puis regarde si la solution est un entier impair.`],
          sol: D(L`
          # Équation
          De $a$ à $a+22$ : $12\times\dfrac{2a+22}2=12(a+11)=1000$.
          # Pas de solution entière
          $a+11=\dfrac{1000}{12}$ n'est pas un entier. **Faux** : c'est impossible.
          ? Il fallait que 1000 soit un multiple de 12.`) },
      ],
    },
    {
      id: 's2-a12', cat: 's2-arith', kind: 'pb', level: 2, time: 20, title: 'Des anneaux de dalles carrées', ref: 'type manuel ex. 113 p. 94',
      intro: L`Un paysagiste pose une dalle carrée, puis l'entoure d'un anneau de dalles (étape 1), puis d'un deuxième anneau (étape 2)… On note $u_n$ le nombre de dalles ajoutées à l'étape $n$ ($n\geq1$).` +
        GEO(170, 170, (() => { let s = ''; const c = ['#fdb022', '#84adff', '#c7d7fe', '#6172f3']; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) s += sq(75 + 22 * i, 75 + 22 * j, 21, c[Math.max(Math.abs(i), Math.abs(j))]); return s; })(), 'Après 3 étapes'),
      qs: [
        { q: L`Donner $u_1$, $u_2$ et $u_3$.`, ans: [num('u₁ =', '8'), num('u₂ =', '16'), num('u₃ =', '24')], hints: [L`Après l'étape $n$, la figure est un carré de côté $2n+1$.`],
          sol: D(L`
          # Utiliser les grands carrés
          Après l'étape 1 : carré $3\times3=9$ dalles, donc $9-1=8$ ajoutées. Étape 2 : $25-9=16$. Étape 3 : $49-25=24$.`) },
        { q: L`On admet que $(u_n)$ est arithmétique. Exprimer $u_n$. Combien de dalles ajoute-t-on à l'étape 10 ?`, ans: [en('8n', 'uₙ ='), num('u₁₀ =', '80')],
          sol: D(L`
          Raison $16-8=8$, premier terme $u_1=8$ : $u_n=8+8(n-1)=8n$, donc $u_{10}=80$.`) },
        { q: L`On pose $S_n=u_1+u_2+\dots+u_n$. Exprimer $S_n$ en fonction de $n$.`, ans: [en('4n(n+1)', 'Sₙ =')], hints: [L`Factorise par 8.`],
          sol: D(L`
          # Factoriser
          $S_n=8\times1+8\times2+\dots+8\times n=8(1+2+\dots+n)$.
          # Formule du cours
          $1+2+\dots+n=\dfrac{n(n+1)}2$, donc $S_n=8\times\dfrac{n(n+1)}2=4n(n+1)$.`) },
        { q: L`Vérifier que le nombre total de dalles (centrale comprise) est $(2n+1)^2$. Combien d'étapes pour 961 dalles ?`, ans: [num('étapes =', '15')],
          sol: D(L`
          # Total
          $4n(n+1)+1=4n^2+4n+1=(2n+1)^2$ ✓ (c'est le grand carré de côté $2n+1$).
          # Résoudre
          $(2n+1)^2=961=31^2$ et $2n+1>0$, donc $2n+1=31$ et $n=15$.`) },
      ],
    },
    {
      id: 's2-a13', cat: 's2-arith', kind: 'pb', level: 2, time: 18, title: 'Une citerne qui fuit, une ville qui économise', ref: 'type manuel ex. 111, 114 p. 94 et p. 95',
      intro: L`**A.** À 7 h, une citerne contient 60 L et perd 2,5 L par heure : $u_n$ est la quantité à $7+n$ heures. **B.** En 2025, chaque habitant d'une ville consomme 160 L d'eau par jour, et cette consommation baisse de 3 L chaque année : $c_n$ pour l'année $2025+n$.`,
      qs: [
        { q: L`**A.** Donner $u_0$, $u_1$, $u_2$ et exprimer $u_{n+1}$ en fonction de $u_n$.`, ans: [num('u₀ =', '60'), num('u₁ =', '57.5'), num('u₂ =', '55'), choice('Relation', [L`$u_{n+1}=u_n-2{,}5$`, L`$u_{n+1}=-2{,}5u_n$`, L`$u_{n+1}=60-2{,}5u_n$`], 0)],
          sol: D(L`
          $u_0=60$ ; $u_1=57{,}5$ ; $u_2=55$. On **retire** 2,5 à chaque heure : $u_{n+1}=u_n-2{,}5$.
          > « $(u_n)$ est arithmétique de premier terme $u_0=60$ et de raison $-2{,}5$. »`) },
        { q: L`**A.** Exprimer $u_n$. Il faut remplir la citerne dès qu'il reste **moins de** 20 L. À quelle heure (relevé toutes les heures) ?`, ans: [en('60-2.5n', 'uₙ =', [0, 20]), num('n =', '17'), choice('Heure', ['minuit', '23 h', '17 h', '1 h du matin'], 0)],
          sol: D(L`
          # Formule
          $u_n=60-2{,}5n$.
          # Inéquation
          $60-2{,}5n<20\iff-2{,}5n<-40\iff n>16$ (on divise par un négatif).
          Le premier entier est $n=17$ ($u_{16}=20$ : pas encore « moins de 20 »).
          # Revenir au contexte
          $7+17=24$ : à minuit.
          ! La réponse attendue est une **heure**, pas $n=17$.`) },
        { q: L`**B.** Exprimer $c_n$. Au bout de combien d'années la consommation passe-t-elle en dessous de la moyenne nationale de 148 L ?`, ans: [en('160-3n', 'cₙ =', [0, 20]), num('années', '5')],
          sol: D(L`
          $c_n=160-3n$. $160-3n<148\iff-3n<-12\iff n>4$.
          > « Au bout de 5 ans, en 2030, la consommation ($145$ L) est inférieure à la moyenne nationale. »
          ! Pour $n=4$, on a exactement $148$ : ce n'est pas **en dessous**.`) },
      ],
    },
    {
      id: 's2-a14', cat: 's2-arith', kind: 'pb', calc: true, level: 3, time: 20, title: 'Un forage et son budget', ref: 'type manuel activité 3 p. 75 et ex. 110 p. 94',
      intro: L`Pour un forage, le 1er mètre coûte 80 €, et chaque mètre coûte 15 € de plus que le précédent. $u_n$ est le prix du $n$-ième mètre ($u_1=80$).`,
      qs: [
        { q: L`Nature de $(u_n)$ et expression de $u_n$.`, ans: [choice('Nature', [L`arithmétique de raison $15$`, L`géométrique de raison $15$`, L`arithmétique de raison $80$`], 0), en('65+15n', 'uₙ =', [1, 30], [{ v: '80+15n', m: L`Le premier terme est $u_1$ : utilise $(n-1)$.` }])],
          sol: D(L`$u_{n+1}=u_n+15$ : arithmétique. $u_n=80+15(n-1)=65+15n$.`) },
        { q: L`Coût total d'un forage de 20 mètres.`, ans: [num('coût (€) =', '4450')],
          sol: D(L`
          # Dernier terme
          $u_{20}=65+300=365$.
          # Somme de 20 termes
          $u_1+\dots+u_{20}=20\times\dfrac{80+365}2=4450$ €.
          ! On demande le coût **total**, pas le prix du 20e mètre.`) },
        { q: L`Montrer que le coût total de $n$ mètres est $C_n=\dfrac{15n^2+145n}2$.`, ans: [en('(15n^2+145n)/2', 'Cₙ =', [1, 20])],
          sol: D(L`
          $C_n=n\times\dfrac{u_1+u_n}2=n\times\dfrac{80+65+15n}2=\dfrac{n(145+15n)}2=\dfrac{15n^2+145n}2$.`) },
        { q: L`Avec un budget de 10 000 €, quelle profondeur maximale peut-on atteindre ?`, ans: [num('profondeur (m) =', '32')], hints: [L`Résous $15n^2+145n-20\,000\leq0$.`],
          sol: D(L`
          # Mettre en inéquation
          $\dfrac{15n^2+145n}2\leq10\,000\iff15n^2+145n-20\,000\leq0$.
          # Discriminant
          $\Delta=145^2+4\times15\times20\,000=1\,221\,025=1105^2$.
          Racines : $\dfrac{-145+1105}{30}=32$ et $\dfrac{-145-1105}{30}\approx-41{,}67$.
          # Conclure
          Trinôme négatif entre les racines, et $n\geq1$ : $1\leq n\leq32$.
          > « On peut creuser au maximum 32 mètres. »
          ~ $C_{32}=32\times\dfrac{80+545}2=10\,000$ ✓`) },
      ],
    },
    {
      id: 's2-vf4', cat: 's2-vf', kind: 'app', level: 2, time: 12, title: 'Vrai / Faux : autour des suites arithmétiques', ref: 'type manuel ex. 107, 108, 112, 115 p. 94 et p. 95',
      intro: L`Une justification est attendue à chaque fois.`,
      qs: [
        { q: L`« La somme des 20 premiers entiers naturels non nuls est 210. »`, ans: [vf(true)], sol: D(L`$\dfrac{20\times21}2=210$. **Vrai.**`) },
        { q: L`« Si $(u_n)$ est arithmétique avec $u_0=4$ et $r=0{,}5$, alors $u_n\geq500$ pour tout $n\geq992$. »`, ans: [vf(true)],
          sol: D(L`$4+0{,}5n\geq500\iff0{,}5n\geq496\iff n\geq992$. **Vrai.**`) },
        { q: L`$u_0=5$ et $u_{n+1}=u_n+3-2n$. « $(u_n)$ est arithmétique. »`, ans: [vf(false)],
          sol: D(L`$u_1=8$, $u_2=9$, $u_3=8$ : les écarts sont $+3$, $+1$, $-1$. Ils changent : **Faux.**
          ! $u_{n+1}-u_n=3-2n$ contient un $n$ : ce n'est pas une constante.`) },
        { q: L`Même suite : « $u_4=5$ ».`, ans: [vf(true)],
          sol: D(L`$u_4=u_3+3-2\times3=8-3=5$. **Vrai.**
          ! Pour calculer $u_4$, on prend $n=3$ dans la relation.`) },
        { q: L`Même suite : « $(u_n)$ est décroissante à partir du rang 2. »`, ans: [vf(true)],
          sol: D(L`$u_{n+1}-u_n=3-2n<0\iff n>1{,}5$, donc pour tout $n\geq2$. **Vrai.**`) },
        { q: L`« Une cotisation de 50 € augmente de 4 € par an. Au bout de 12 ans, elle aura doublé. »`, ans: [vf(false)],
          sol: D(L`$50+12\times4=98$ €, et le double serait 100 €. **Faux** : il faut 13 ans ($102$ €).`) },
      ],
    },

    // ================================================================== GÉOMÉTRIQUES
    {
      id: 's2-q9', cat: 's2-geo', kind: 'app', level: 1, time: 10, title: 'Suites géométriques : questions flash', ref: 'type manuel ex. 56, 57, 60, 61, 147 p. 89 et p. 99',
      intro: L`Objectif : répondre à chaque question en moins de 2 minutes.`,
      qs: [
        { q: L`Suite géométrique de premier terme 20 et de raison 0,5 : deuxième terme ?`, ans: [num('2e terme =', '10')], sol: D(L`$20\times0{,}5=10$.`) },
        { q: L`$v_0=2$ et $q=7$. Pour tout $n$ :`, ans: [choice('', [L`$v_n=2\times7^n$`, L`$v_n=2+7n$`, L`$v_n=14^n$`, L`$v_n=2\times7n$`], 0)],
          sol: D(L`$v_n=v_0\times q^n=2\times7^n$.
          ! $2\times7^n\neq14^n$ : la puissance ne porte que sur le 7.`) },
        { q: L`$t_1=5$ et $q=-2$. Calculer $t_2$, $t_3$, $t_4$. Quelle formule donne $t_n$ ($n\geq1$) ?`, ans: [num('t₂ =', '-10'), num('t₃ =', '20'), num('t₄ =', '-40'), choice('tₙ =', [L`$5\times(-2)^{n-1}$`, L`$5\times(-2)^{n}$`, L`$5\times(-2^{n-1})$`, L`$(-10)^{n-1}$`], 0)],
          sol: D(L`
          $t_2=5\times(-2)=-10$ ; $t_3=20$ ; $t_4=-40$.
          De $t_1$ à $t_n$ on multiplie $n-1$ fois par $-2$ : $t_n=5\times(-2)^{n-1}$.
          ! Parenthèses obligatoires : $-2^{n-1}$ est toujours négatif, alors que $(-2)^{n-1}$ change de signe.`) },
        { q: L`$(u_n)$ est géométrique, $u_5=12$ et $u_6=18$. Donner la raison et $u_4$.`, ans: [num('q =', '3/2'), num('u₄ =', '8')],
          sol: D(L`$q=\dfrac{u_6}{u_5}=\dfrac{18}{12}=\dfrac32$. Pour reculer, on **divise** : $u_4=12\div\dfrac32=12\times\dfrac23=8$.`) },
        { q: L`« À partir du deuxième, chaque terme s'obtient en divisant le précédent par 4. » Cette suite est :`, ans: [choice('', [L`géométrique de raison $\dfrac14$`, L`géométrique de raison $4$`, L`géométrique de raison $-4$`, L`arithmétique de raison $\dfrac14$`], 0)],
          sol: D(L`Diviser par 4, c'est multiplier par $\dfrac14$ : géométrique de raison $\dfrac14$.`) },
      ],
    },
    {
      id: 's2-q10', cat: 's2-geo', kind: 'app', level: 2, time: 18, title: 'Sommes géométriques : tous les cas', ref: 'type manuel ex. 118, 119, 120, 121, 148 p. 95 et p. 99',
      intro: L`Pour $q\neq1$ : $\text{somme}=\text{premier terme}\times\dfrac{1-q^{\text{nombre de termes}}}{1-q}$. Tout se joue sur le **nombre de termes**.`,
      qs: [
        { q: L`a) $v_0=2$ et $q=-3$ : sens de variation, puis $S=v_0+v_1+\dots+v_6$.`, ans: [choice('(vₙ) est', INC, 2), num('S =', '1094')],
          sol: D(L`
          # Variations
          $2\,;-6\,;18\,;-54\ldots$ : les signes alternent, la suite n'est pas monotone.
          # Somme : 7 termes
          $S=2\times\dfrac{1-(-3)^7}{1-(-3)}=2\times\dfrac{1+2187}4=1094$.
          ! $(-3)^7=-2187$ donc $1-(-3)^7=1+2187$, et $1-(-3)=4$.
          ~ $2-6+18-54+162-486+1458=1094$ ✓`) },
        { q: L`b) $w_1=-\dfrac12$ et $q=2$ : $w_n$, sens de variation et $S=w_1+\dots+w_{10}$.`, ans: [en('-2^(n-2)', 'wₙ =', [1, 8]), choice('(wₙ) est', INC, 1), num('S =', '-1023/2')],
          sol: D(L`
          # Formule
          $w_n=-\dfrac12\times2^{n-1}=-2^{n-2}$.
          # Variations
          $w_{n+1}-w_n=-2^{n-1}+2^{n-2}=-2^{n-2}<0$ : décroissante.
          ! $q>1$, mais le premier terme est **négatif** : le sens est inversé.
          # Somme : de 1 à 10, il y a 10 termes
          $S=-\dfrac12\times\dfrac{1-2^{10}}{1-2}=-\dfrac12\times1023=-\dfrac{1023}2$.`) },
        { q: L`c) $u_1=4$ et $q=3$ : $S=u_1+\dots+u_6$.`, ans: [num('S =', '1456')],
          sol: D(L`6 termes : $S=4\times\dfrac{1-3^6}{1-3}=4\times\dfrac{728}2=1456$.`) },
        { q: L`d) Même suite : $S'=u_7+u_8+u_9+u_{10}$.`, ans: [num('S′ =', '116640')], hints: [L`Le premier terme de cette somme est $u_7=4\times3^6$.`],
          sol: D(L`
          # Premier terme et nombre de termes
          $u_7=4\times3^6=4\times729=2916$, et de 7 à 10 il y a $10-7+1=4$ termes.
          # Formule
          $S'=2916\times\dfrac{1-3^4}{1-3}=2916\times40=116\,640$.
          ? Autre méthode : $S'=(u_1+\dots+u_{10})-(u_1+\dots+u_6)=118\,096-1456=116\,640$.`) },
      ],
    },
    {
      id: 's2-q11', cat: 's2-geo', kind: 'app', level: 2, time: 12, title: 'QCM : géométrique ou pas ?', ref: 'type manuel ex. 122 p. 95',
      intro: L`Pour chaque suite, dire si elle est géométrique et donner sa raison.`,
      qs: [
        { q: L`a) $u_0=5$ et $u_{n+1}=-2u_n$`, ans: [choice('', [L`oui, raison $-2$`, L`oui, raison $5$`, 'non'], 0)], sol: D(L`On passe d'un terme au suivant en multipliant toujours par $-2$ : c'est la définition. Raison $-2$.`) },
        { q: L`b) $u_n=\dfrac{5^{n+1}}{2^{2n}}$`, ans: [choice('', [L`oui, raison $\dfrac54$`, L`oui, raison $\dfrac52$`, 'non'], 0)],
          sol: D(L`$\dfrac{5^{n+1}}{2^{2n}}=\dfrac{5\times5^n}{4^n}=5\times\left(\dfrac54\right)^n$ : oui, raison $\dfrac54$ et premier terme $5$.
          ! $2^{2n}=4^n$ et non $2\times2^n$.`) },
        { q: L`c) $u_n=(2n+1)^2$`, ans: [choice('', ['non', L`oui, raison $9$`, L`oui, raison $2$`], 0)], sol: D(L`$u_0=1$, $u_1=9$, $u_2=25$ : $\dfrac91=9$ mais $\dfrac{25}9\neq9$. Non.`) },
        { q: L`d) $u_0=4$ et $u_{n+1}=(n+1)u_n$`, ans: [choice('', ['non', L`oui, raison $n+1$`, L`oui, raison $4$`], 0)], sol: D(L`$4\,;4\,;8\,;24$ : on multiplie par 1, puis 2, puis 3. Le multiplicateur change : non. Une raison ne dépend **jamais** de $n$.`) },
        { q: L`e) $u_n=3^n+3^{n+1}$`, ans: [choice('', [L`oui, raison $3$`, L`oui, raison $6$`, 'non'], 0)], sol: D(L`On factorise : $3^n+3^{n+1}=3^n+3\times3^n=4\times3^n$. Oui, raison $3$.`) },
        { q: L`f) $u_n=2^n+3^n$`, ans: [choice('', ['non', L`oui, raison $5$`, L`oui, raison $6$`], 0)], sol: D(L`$u_0=2$, $u_1=5$, $u_2=13$ : $\dfrac52=2{,}5$ et $\dfrac{13}5=2{,}6$. Non.`) },
      ],
    },
    {
      id: 's2-q12', cat: 's2-geo', kind: 'pb', calc: true, level: 2, time: 15, title: 'Compresser une photo', ref: 'type manuel ex. 124 p. 95',
      intro: L`Une photo pèse 1200 ko. Chaque compression réduit sa taille de 15 %. $t_n$ est la taille en ko après $n$ compressions. On prépare la feuille :` + sheet([['n', 'tₙ'], ['0', '1200'], ['1', ''], ['2', '']]),
      qs: [
        { q: L`Quelle formule écrire en B3, à recopier vers le bas ?`, ans: [choice('', [cell('=B2*0,85'), cell('=B2*0,15'), cell('=B2-15'), cell('=$B$2*0,85')], 0), choice('et en A3 ?', [cell('=A2+1'), cell('=A2*2'), cell('=$A$2+1')], 0)],
          sol: D(L`
          # Le coefficient
          Baisse de 15 % : × $0{,}85$.
          # La formule
          En B3 : le terme du dessus × 0,85, donc ${cell('=B2*0,85')}. En recopiant, B2 devient B3, puis B4…
          ! Avec ${cell('=$B$2*0,85')}, la cellule serait bloquée : toutes les lignes afficheraient 1020.`) },
        { q: L`Exprimer $t_n$ en fonction de $n$, puis donner la taille après 8 compressions (à l'unité).`, ans: [en('1200*0.85^n', 'tₙ =', [0, 12]), num('t₈ ≈', '1200*0.85^8', 0.5 / 327)],
          sol: D(L`
          Géométrique de premier terme $1200$ et de raison $0{,}85$ : $t_n=1200\times0{,}85^n$.
          $t_8=1200\times0{,}85^8\approx327$ ko.`) },
        { q: L`Combien de compressions faut-il pour passer sous 100 ko ?`, ans: [num('n =', '16')],
          sol: D(L`
          On lit le tableau : $t_{15}\approx104{,}8$ et $t_{16}\approx89{,}1$. Il faut 16 compressions.`) },
        { q: L`Pourcentage de réduction **global** après 3 compressions (à 0,1 % près).`, ans: [num('réduction (%) ≈', '100*(1-0.85^3)', 0.05 / 38.6)],
          sol: D(L`
          $0{,}85^3=0{,}614125$ : il reste 61,4 % de la taille, la réduction est de $38{,}6$ %.
          ! Ce n'est pas $3\times15=45$ %.`) },
      ],
    },
    {
      id: 's2-q13', cat: 's2-geo', kind: 'pb', calc: true, level: 3, time: 22, title: 'La traversée impossible', ref: 'type manuel ex. 126 p. 96',
      intro: L`Une cycliste en autonomie veut parcourir 2000 km. Elle fait 40 km le 1er jour, puis, la fatigue s'accumulant, 2 % de moins chaque jour que la veille. $d_n$ est la distance du $n$-ième jour.`,
      qs: [
        { q: L`Calculer $d_2$ et $d_3$, puis exprimer $d_n$ en fonction de $n$.`, ans: [num('d₂ =', '39.2'), num('d₃ =', '38.416'), en('40*0.98^(n-1)', 'dₙ =', [1, 30], [{ v: '40*0.98^n', m: L`Le premier terme est $d_1$ : exposant $n-1$.` }])],
          sol: D(L`
          $d_2=40\times0{,}98=39{,}2$ ; $d_3=39{,}2\times0{,}98=38{,}416$.
          $d_{n+1}=0{,}98d_n$ : géométrique de raison $0{,}98$ et de premier terme $d_1=40$, donc $d_n=40\times0{,}98^{n-1}$.`) },
        { q: L`Exprimer la distance totale $L_n=d_1+d_2+\dots+d_n$.`, ans: [en('2000*(1-0.98^n)', 'Lₙ =', [1, 60])],
          sol: D(L`
          $n$ termes : $L_n=40\times\dfrac{1-0{,}98^n}{1-0{,}98}=\dfrac{40}{0{,}02}\left(1-0{,}98^n\right)=2000\left(1-0{,}98^n\right)$.`) },
        { q: L`« Elle finira par atteindre 2000 km. »`, ans: [vf(false)],
          sol: D(L`
          $0{,}98^n>0$ pour tout $n$, donc $1-0{,}98^n<1$ et $L_n<2000$.
          > « Pour tout $n$, $L_n<2000$ : elle n'atteindra jamais 2000 km. »
          ? Pourtant elle avance tous les jours ! La somme augmente sans jamais dépasser 2000, sa limite.`) },
        { q: L`Au bout de combien de jours aura-t-elle parcouru au moins 1900 km ?`, ans: [num('jours =', '149')],
          sol: D(L`
          $2000(1-0{,}98^n)\geq1900\iff0{,}98^n\leq0{,}05$.
          À la calculatrice : $0{,}98^{148}\approx0{,}0503$ et $0{,}98^{149}\approx0{,}0493$. Donc 149 jours.`) },
      ],
    },
    {
      id: 's2-q14', cat: 's2-geo', kind: 'pb', calc: true, level: 2, time: 15, title: 'Des filtres qui assombrissent', ref: 'type manuel ex. 127 p. 96',
      intro: L`Chaque filtre coloré arrête un huitième de la lumière qu'il reçoit. Une lampe émet une intensité $I_0=512$ (en lux), et $I_n$ est l'intensité après $n$ filtres.`,
      qs: [
        { q: L`Calculer $I_1$ et $I_2$.`, ans: [num('I₁ =', '448'), num('I₂ =', '392')],
          sol: D(L`
          Il reste $1-\dfrac18=\dfrac78$ de la lumière : $I_1=512\times\dfrac78=448$ et $I_2=448\times\dfrac78=392$.
          ! Le 2e filtre arrête un huitième de **448**, pas de 512.`) },
        { q: L`Exprimer $I_{n+1}$ en fonction de $I_n$, puis $I_n$ en fonction de $n$.`, ans: [choice('Relation', [L`$I_{n+1}=\dfrac78I_n$`, L`$I_{n+1}=\dfrac18I_n$`, L`$I_{n+1}=I_n-64$`], 0), en('512*(7/8)^n', 'Iₙ =', [0, 10])],
          sol: D(L`$I_{n+1}=\dfrac78I_n$ : géométrique de raison $\dfrac78$, donc $I_n=512\times\left(\dfrac78\right)^n$.`) },
        { q: L`Combien de filtres pour diviser l'intensité par plus de 2 ?`, ans: [num('filtres =', '6')],
          sol: D(L`
          On cherche $\left(\dfrac78\right)^n<\dfrac12$ : $\left(\dfrac78\right)^5\approx0{,}513$ et $\left(\dfrac78\right)^6\approx0{,}449$. Donc 6 filtres.
          ? La valeur de $I_0$ ne change rien au résultat.`) },
        { q: L`Comment appelle-t-on ce type d'évolution ?`, ans: [choice('', ['décroissance exponentielle', 'décroissance linéaire', 'croissance exponentielle'], 0)],
          sol: D(L`Suite géométrique = évolution **exponentielle** (ici décroissante, car $0<q<1$). Suite arithmétique = évolution **linéaire**.`) },
      ],
    },
    {
      id: 's2-q15', cat: 's2-geo', kind: 'pb', calc: true, level: 3, time: 22, title: 'Des emballages de plus en plus nombreux', ref: 'type manuel ex. 128, 129 p. 96',
      intro: L`Un pays a produit 500 milliers de tonnes d'emballages en 2024 et 515 en 2025. On suppose que la hausse garde le même pourcentage chaque année. $u_n$ est la production (en milliers de tonnes) de l'année $2024+n$.`,
      qs: [
        { q: L`Pourcentage d'augmentation entre 2024 et 2025 ? En déduire la nature de $(u_n)$ et $u_n$.`, ans: [num('hausse (%) =', '3'), choice('Nature', [L`géométrique de raison $1{,}03$`, L`arithmétique de raison $15$`, L`géométrique de raison $0{,}03$`], 0), en('500*1.03^n', 'uₙ =', [0, 20])],
          sol: D(L`
          # Taux
          $\dfrac{515-500}{500}=0{,}03$ : $+3$ %.
          # Nature
          $u_{n+1}=1{,}03u_n$ : géométrique de raison $1{,}03$ et de premier terme $500$. $u_n=500\times1{,}03^n$.
          ! C'est le **pourcentage** qui est constant, pas les 15 milliers de tonnes.`) },
        { q: L`Production prévue en 2050 (à l'unité).`, ans: [num('production ≈', '500*1.03^26', 0.5 / 1078)],
          sol: D(L`$2050-2024=26$, donc $u_{26}=500\times1{,}03^{26}\approx1078$ milliers de tonnes : plus du double de 2024.`) },
        { q: L`Production **totale** de 2024 à 2034 inclus (à l'unité).`, ans: [num('total ≈', '500*(1.03^11-1)/0.03', 0.5 / 6404)],
          sol: D(L`
          # Compter les termes
          De $u_0$ à $u_{10}$ : **11** termes.
          # Somme
          $500\times\dfrac{1-1{,}03^{11}}{1-1{,}03}\approx6404$ milliers de tonnes.`) },
        { q: L`On estime que 30 % de ces emballages finissent dans la nature, et que 60 % de ceux-là sont ensuite ramassés. Quelle quantité reste dans la nature (à l'unité) ?`, ans: [num('quantité ≈', '0.12*500*(1.03^11-1)/0.03', 0.5 / 768)],
          hints: [L`60 % ramassés : il en reste 40 %.`],
          sol: D(L`
          # Enchaîner les proportions
          $0{,}3\times0{,}4=0{,}12$ : 12 % du total reste dans la nature.
          # Calculer
          $0{,}12\times6403{,}9\approx768$ milliers de tonnes.
          ! On garde la valeur non arrondie du total pour le calcul.`) },
      ],
    },
    // ================================================================== LOGIQUE, VRAI / FAUX
    {
      id: 's2-vf5', cat: 's2-vf', kind: 'app', level: 2, time: 12, title: 'Logique : « si… alors », réciproque, « il existe »', ref: 'type manuel ex. 86, 87, 88, 98 p. 92 et p. 93',
      intro: L`**Pour tout** → un contre-exemple suffit à démolir. **Il existe** → un exemple suffit à prouver.`,
      qs: [
        { q: L`« Si les cinq premiers termes d'une suite sont négatifs, alors tous ses termes sont négatifs. »`, ans: [vf(false)],
          sol: D(L`
          # Contre-exemple
          $u_n=n-5$ : $-5\,;-4\,;-3\,;-2\,;-1$, puis $u_5=0$ et $u_6=1>0$. **Faux.**`) },
        { q: L`Voici sa réciproque : « Si tous les termes d'une suite sont négatifs, alors ses cinq premiers termes sont négatifs. »`, ans: [vf(true)],
          sol: D(L`
          Si c'est vrai pour tous les termes, c'est vrai en particulier pour les cinq premiers. **Vrai.**
          ? Réciproque de « si A alors B » = « si B alors A ». L'une peut être vraie et l'autre fausse.`) },
        { q: L`« Quelle que soit la suite $(u_n)$, si tous ses termes sont des entiers, alors elle est arithmétique. »`, ans: [vf(false)], sol: D(L`Contre-exemple : $u_n=n^2$, à termes entiers ($0,1,4,9$) et non arithmétique. **Faux.**`) },
        { q: L`« Il existe une suite qui n'est ni arithmétique ni géométrique. »`, ans: [vf(true)], sol: D(L`Il suffit d'en donner **une** : $u_n=n^2$ ($0,1,4$ : écarts $1$ et $3$ ; et $\frac{u_2}{u_1}=4$ alors que $\frac{u_3}{u_2}=\frac94$). **Vrai.**`) },
        { q: L`$(u_n)$ est une suite telle que le plus petit indice vérifiant $u_n\geq50$ est $10$. « Alors $u_9<50$. »`, ans: [vf(true)], sol: D(L`$10$ est le **plus petit** indice qui convient, donc $9$ ne convient pas : $u_9<50$. **Vrai.**`) },
        { q: L`Même suite. « Alors, pour tout $n\geq10$, $u_n\geq50$. »`, ans: [vf(false)],
          sol: D(L`
          # Contre-exemple
          Une suite qui monte à 50 au rang 10, puis redescend à 0. **Faux.**
          ! Ce serait vrai si on savait que $(u_n)$ est **croissante**. C'est pour cela qu'un algorithme de seuil ne suffit pas : il faut aussi citer le sens de variation.`) },
      ],
    },
    {
      id: 's2-vf6', cat: 's2-vf', kind: 'app', level: 2, time: 12, title: 'Vrai / Faux : autour des suites géométriques', ref: 'type manuel ex. 62, 123, 149 p. 89 et p. 95 et p. 99',
      intro: L`Si la suite est géométrique, précise sa raison dans ta justification.`,
      qs: [
        { q: L`« La suite définie par $u_0=1$ et $u_{n+1}=3u_n^2$ est géométrique. »`, ans: [vf(false)], sol: D(L`$u_1=3$, $u_2=3\times9=27$ : $\dfrac31=3$ mais $\dfrac{27}3=9$. **Faux** : le carré gâche tout.`) },
        { q: L`« $(v_n)$ est à termes strictement positifs et $\dfrac{v_{n+1}}{v_n}=4$ pour tout $n$ : elle est géométrique. »`, ans: [vf(true)], sol: D(L`$v_{n+1}=4v_n$ pour tout $n$ : raison $4$. **Vrai.**`) },
        { q: L`« Pour tout $n$, $v_n>0$ et $\dfrac{v_n+1}{v_n}=5$ : $(v_n)$ est géométrique. » (Lis bien l'indice !)`, ans: [vf(true)],
          sol: D(L`
          # Lire l'énoncé
          Ici c'est $v_n+1$, et pas $v_{n+1}$. On a $v_n+1=5v_n$, donc $4v_n=1$ et $v_n=\dfrac14$ pour tout $n$.
          # Conclure
          La suite est **constante** : elle est géométrique de raison $1$ (et arithmétique de raison $0$). **Vrai**, mais pas de raison 5 !`) },
        { q: L`« Si $(u_n)$ est géométrique de raison 2 avec $u_0=-5$, alors $u_n=-5\times2^n$ et la suite est croissante. »`, ans: [vf(false)],
          sol: D(L`La formule est juste, mais $-5\,;-10\,;-20$ : la suite est **décroissante**, car $u_0<0$. Une affirmation avec « et » est fausse dès qu'un morceau est faux. **Faux.**`) },
        { q: L`« $1+6+6^2+\dots+6^7=\dfrac{6^8-1}5$. »`, ans: [vf(true)], sol: D(L`8 termes : $\dfrac{1-6^8}{1-6}=\dfrac{6^8-1}5$. **Vrai.**`) },
        { q: L`Une vidéo fait 640 vues le 1er jour, puis 25 % de plus chaque jour. $v_n$ est le nombre de vues du $n$-ième jour. « Pour tout $n\geq1$, $v_n=640\times1{,}25^n$. »`, ans: [vf(false)],
          sol: D(L`Pour $n=1$ on trouverait $800$ au lieu de $640$. La bonne formule est $v_n=640\times1{,}25^{n-1}$. **Faux.**`) },
        { q: L`Même vidéo : « Elle dépasse 1000 vues par jour pour la première fois le 4e jour. »`, ans: [vf(true)], sol: D(L`$640$ ; $800$ ; $1000$ ; $1250$. Le 3e jour elle fait exactement 1000 vues, et le 4e elle **dépasse** 1000. **Vrai.**`) },
      ],
    },

    // ================================================================== TABLEUR, ALGORITHMES, PYTHON
    {
      id: 's2-al6', cat: 's2-algo', kind: 'app', level: 2, time: 15, title: 'Tableur : la bonne formule, avec ou sans $', ref: 'type manuel ex. 42, 82, 105, 142 p. 88 et p. 91 et p. 93 et p. 99',
      intro: L`$u_0=4$ et $u_{n+1}=-2u_n+3$ ; $v_n=3n-1$ ; $S_n=v_0+v_1+\dots+v_n$.` + sheet([['n', 'uₙ', 'vₙ', 'Sₙ'], ['0', '4', '−1', '−1'], ['1', '', '', ''], ['2', '', '', '']]),
      qs: [
        { q: L`Formule en B3, à recopier vers le bas ?`, ans: [choice('', [cell('=-2*B2+3'), cell('=-2*A3+3'), cell('=-2*$B$2+3'), cell('=-2*B3+3')], 0)],
          sol: D(L`
          $u_1=-2u_0+3$ et $u_0$ est dans B2, juste **au-dessus** : ${cell('=-2*B2+3')}.
          ! ${cell('=-2*B3+3')} se fait référence à elle-même : erreur de référence circulaire.`) },
        { q: L`Formule en C3 (suite explicite) ?`, ans: [choice('', [cell('=3*A3-1'), cell('=3*C2-1'), cell('=3*$A$3-1'), cell('=C2+A3')], 0)],
          sol: D(L`
          $v_n$ dépend de $n$, qui est dans la **même ligne**, colonne A : ${cell('=3*A3-1')}.
          ? Récurrence → on regarde la cellule du dessus. Explicite → on regarde la colonne de $n$.`) },
        { q: L`Formule en D3 pour obtenir les sommes $S_n$ ?`, ans: [choice('', [cell('=D2+C3'), cell('=C2+C3'), cell('=D2+C2'), cell('=SOMME(C2)')], 0)],
          sol: D(L`
          $S_1=S_0+v_1$ : la somme précédente (D2) plus le nouveau terme (C3). ${cell('=D2+C3')}.
          ! ${cell('=C2+C3')} donne la bonne valeur en D3… mais plus en D4, une fois recopiée.`) },
        { q: L`Qu'affichent B3 et B4 avec la bonne formule ? Et B4 si on a écrit ${cell('=-2*$B$2+3')} en B3 ?`, ans: [num('B3 =', '-5'), num('B4 =', '13'), num('B4 avec les $ =', '-5')],
          sol: D(L`
          $u_1=-2\times4+3=-5$ ; $u_2=-2\times(-5)+3=13$.
          Avec les symboles dollar, B2 est **figée** : toutes les lignes calculent $-2\times4+3=-5$.`) },
        { q: L`Qu'affichent D3 et D4 ?`, ans: [num('D3 =', '1'), num('D4 =', '6')],
          sol: D(L`$v_0=-1$, $v_1=2$, $v_2=5$ : $S_1=-1+2=1$ et $S_2=1+5=6$.`) },
      ],
    },
    {
      id: 's2-al7', cat: 's2-algo', kind: 'app', level: 1, time: 12, title: 'Exécuter pas à pas', ref: 'type manuel ex. 43, 44 p. 88',
      intro: L`**Programme** (A contient le premier terme de la suite) :` + py(`def terme(A, N):
    for i in range(1, N):
        A = 3*A - 4
    return A`) + L`**Algorithme** :` + py(`U ← 1
L ← [U]
Pour i variant de 1 à N
    U ← 2U + 3
    L ← L + [U]
Fin Pour`),
      qs: [
        { q: L`Exécuter terme(3, 4) pas à pas. Combien de tours ? Que renvoie-t-il ?`, ans: [num('nombre de tours', '3'), num('résultat =', '29')],
          sol: D(L`
          # Les valeurs de i
          range(1, 4) : $i=1,2,3$. Donc 3 tours.
          ${grid(['i', 'A'], [['départ', '3'], ['1', '3 × 3 − 4 = 5'], ['2', '3 × 5 − 4 = 11'], ['3', '3 × 11 − 4 = 29']])}`) },
        { q: L`Le premier terme étant 3, quel rang (1er, 2e…) a le terme obtenu ? Quel appel donne le 7e terme ?`, ans: [choice('C\'est le', ['4e terme', '3e terme', '5e terme'], 0), choice('7e terme :', ['terme(3, 7)', 'terme(3, 6)', 'terme(3, 8)', 'terme(7, 3)'], 0)],
          sol: D(L`
          1er terme : 3 (0 tour). Après 3 tours : 4e terme. Pour le 7e, il faut 6 tours : range(1, 7), donc terme(3, 7).
          ! Avec range(1, N) il y a $N-1$ tours ; avec range(1, N + 1) ou range(N), il y en a $N$.`) },
        { q: L`Contenu de L à la fin de l'algorithme pour $N=3$ ?`, ans: [choice('L =', ['[1, 5, 13, 29]', '[5, 13, 29]', '[1, 5, 13]', '[1, 5, 13, 29, 61]'], 0)],
          sol: D(L`
          ${grid(['i', 'U', 'L'], [['départ', '1', '[1]'], ['1', '2 × 1 + 3 = 5', '[1, 5]'], ['2', '2 × 5 + 3 = 13', '[1, 5, 13]'], ['3', '2 × 13 + 3 = 29', '[1, 5, 13, 29]']])}`) },
        { q: L`Quelle valeur de $N$ donne la liste des 15 premiers termes ?`, ans: [num('N =', '14')],
          sol: D(L`La liste contient déjà 1 terme avant la boucle, puis un par tour : $N+1=15$, donc $N=14$.`) },
      ],
    },
    {
      id: 's2-al8', cat: 's2-algo', kind: 'pb', level: 2, time: 18, title: 'Compléter : un terme, une somme, un seuil', ref: 'type manuel ex. 83, 85, 92 p. 91 et p. 92',
      intro: L`$u_0=2$ et $u_{n+1}=4u_n-3$. Les trois programmes à connaître par cœur, avec des trous.`,
      qs: [
        { q: L`terme(N) doit renvoyer $u_N$.` + py(`def terme(N):
    u = (a)
    for i in range((b)):
        u = (c)
    return u`), ans: [choice('(a)', ['2', '0', 'N'], 0), choice('(b)', ['1, N + 1', '1, N', '0, N + 1'], 0), choice('(c)', ['4*u - 3', '4*i - 3', 'u + 4'], 0)],
          sol: D(L`
          ${py(`def terme(N):
    u = 2
    for i in range(1, N + 1):
        u = 4*u - 3
    return u`)}
          Il faut exactement $N$ tours pour aller de $u_0$ à $u_N$ : range(1, N + 1).
          ! Écrire 4*i - 3 calculerait une suite explicite, pas la récurrence.`) },
        { q: L`somme() doit renvoyer $u_0+u_1+\dots+u_{50}$.` + py(`def somme():
    u = 2
    s = (d)
    for i in range(1, (e)):
        u = 4*u - 3
        s = (f)
    return s`), ans: [choice('(d)', ['2', '0', '1'], 0), choice('(e)', ['51', '50', '52'], 0), choice('(f)', ['s + u', 's + i', 'u + 1'], 0)],
          sol: D(L`
          # Initialiser
          Avant la boucle, $s$ contient déjà $u_0=2$.
          # Boucler
          On ajoute $u_1$ à $u_{50}$ : 50 tours, donc range(1, 51), et à chaque tour $s=s+u$.
          ! Si on avait écrit s = 0, on oublierait $u_0$.`) },
        { q: L`seuil() doit renvoyer le plus petit $n$ tel que $u_n>5000$.` + py(`def seuil():
    u = 2
    n = 0
    while (g):
        n = n + 1
        u = 4*u - 3
    return n`), ans: [choice('(g)', ['u <= 5000', 'u > 5000', 'n <= 5000'], 0), num('seuil() renvoie', '7')],
          sol: D(L`
          # La condition
          On continue **tant que le but n'est pas atteint** : contraire de $u>5000$, donc u <= 5000.
          # Faire tourner
          ${grid(['n', '0', '1', '2', '3', '4', '5', '6', '7'], [['u', '2', '5', '17', '65', '257', '1025', '4097', '16385']])}
          Premier terme supérieur à 5000 : $u_7$. Le programme renvoie 7.`) },
        { q: L`Vérifier que $u_n=4^n+1$ convient pour $n=0,1,2,3$, puis calculer $u_5$ avec cette formule.`, ans: [num('u₅ =', '1025')],
          sol: D(L`$4^0+1=2$ ; $4+1=5$ ; $16+1=17$ ; $64+1=65$ ✓. Et $u_5=4^5+1=1025$ ✓ (on retrouve le tableau).`) },
      ],
    },
    {
      id: 's2-al9', cat: 's2-algo', kind: 'pb', level: 2, time: 18, title: 'Écrire une fonction qui renvoie une liste', ref: 'type manuel ex. 89, 90, 91, 130 p. 92 et p. 96',
      intro: L`À faire **sur ta feuille** d'abord : on demande d'écrire le programme en entier, comme au DS.`,
      qs: [
        { q: L`Écrire une fonction liste(u0, q, N) qui renvoie les $N$ **premiers** termes de la suite géométrique de premier terme $u_0$ et de raison $q$. Laquelle est correcte ?`,
          ans: [choice('', [py(`L = [u0]
for i in range(1, N):
    L.append(L[-1]*q)
return L`), py(`L = [u0]
for i in range(1, N + 1):
    L.append(L[-1]*q)
return L`), py(`L = []
for i in range(1, N):
    L.append(u0*q)
return L`)], 0)],
          hints: [L`Compte les éléments de la liste pour $N=1$ : il doit y en avoir un seul.`],
          sol: D(L`
          ${py(`def liste(u0, q, N):
    u = u0
    L = [u]
    for i in range(1, N):
        u = u*q
        L.append(u)
    return L`)}
          # Compter
          1 terme au départ, puis $N-1$ tours : $N$ termes en tout. (L[-1] désigne le dernier élément de la liste.)
          ! « Les $N$ premiers termes » vont de $u_0$ à $u_{N-1}$ ; « les termes jusqu'à $u_N$ » en contiennent $N+1$.
          ? Le 3e programme ajoute toujours la même valeur $u_0\times q$.`) },
        { q: L`$a_0=1$ et $a_{n+1}=\sqrt{a_n^2+2}$. Calculer $a_1$, $a_2$, $a_3$, $a_4$ et conjecturer $a_n$.`, ans: [num('a₁ =', 'sqrt(3)'), num('a₂ =', 'sqrt(5)'), num('a₃ =', 'sqrt(7)'), num('a₄ =', '3'), en('sqrt(2n+1)', 'aₙ =')],
          sol: D(L`
          $a_1=\sqrt{1+2}=\sqrt3$ ; $a_2=\sqrt{3+2}=\sqrt5$ ; $a_3=\sqrt{5+2}=\sqrt7$ ; $a_4=\sqrt{7+2}=\sqrt9=3$.
          On conjecture $a_n=\sqrt{2n+1}$ : c'est normal, $a_n^2$ augmente de 2 à chaque étape (suite arithmétique).
          Limite conjecturée : $+\infty$ (lentement).`) },
        { q: L`$b_0=1$ et $b_{n+1}=\dfrac{b_n}{1+b_n^2}$. Calculer $b_1$ et $b_2$. La fonction Python donne $b_{100}\approx0{,}07$ et $b_{10000}\approx0{,}007$ : limite ?`, ans: [num('b₁ =', '1/2'), num('b₂ =', '2/5'), num('limite =', '0')],
          sol: D(L`
          $b_1=\dfrac1{1+1}=\dfrac12$ ; $b_2=\dfrac{\frac12}{1+\frac14}=\dfrac12\times\dfrac45=\dfrac25$.
          Les termes sont positifs, de plus en plus petits : on conjecture la limite $0$.`) },
        { q: L`$c_0=-3$ et $c_{n+1}=c_n^2-2$. Calculer $c_1$, $c_2$, $c_3$ et conjecturer la limite.`, ans: [num('c₁ =', '7'), num('c₂ =', '47'), num('c₃ =', '2207'), choice('Limite', [L`$+\infty$`, L`$-\infty$`, L`$0$`], 0)],
          sol: D(L`
          $c_1=(-3)^2-2=7$ ; $c_2=49-2=47$ ; $c_3=47^2-2=2207$. Les termes explosent : limite $+\infty$.
          ! $(-3)^2=9$ : en Python il faut écrire (-3)**2, car -3**2 vaut $-9$.`) },
      ],
    },
    {
      id: 's2-al10', cat: 's2-algo', kind: 'app', level: 2, time: 14, title: 'Algorithmes : somme et liste à compléter', ref: 'type manuel ex. 97, 116, 131 p. 92 et p. 95 et p. 96',
      intro: L`Une suite est définie par $v_0=5$ et $v_{n+1}=v_n+\dfrac2{v_n}$. On veut $S=v_0+v_1+\dots+v_N$.` + py(`V ← 5
S ← 5
Pour i variant de 1 à (1)
    V ← (2)
    S ← (3)
Fin Pour`),
      qs: [
        { q: L`Compléter.`, ans: [choice('(1)', ['N', 'N + 1', 'N − 1'], 0), choice('(2)', ['V + 2/V', 'V + 2/i', '2/V'], 0), choice('(3)', ['S + V', 'S + i', 'V + 1'], 0)],
          sol: D(L`
          • (1) $N$ : en langage naturel, « de 1 à $N$ » **inclut** $N$ (contrairement à range).
          • (2) V + 2/V : la relation de récurrence.
          • (3) S + V : on ajoute le **nouveau** terme, donc après avoir modifié V.`) },
        { q: L`Que vaut $S$ pour $N=1$ ?`, ans: [num('S =', '10.4')], sol: D(L`$v_1=5+\dfrac25=5{,}4$, donc $S=5+5{,}4=10{,}4$.`) },
        { q: L`Pour obtenir la **liste** des termes $u_0$ à $u_N$ d'une suite arithmétique de raison $r$, quelles lignes faut-il dans la boucle ?`, ans: [choice('', ['U ← U + r puis L ← L + [U]', 'U ← U × r puis L ← L + [U]', 'L ← L + [U] puis U ← U + r', 'U ← U + i × r puis L ← L + [U]'], 0)],
          sol: D(L`
          ${py(`U ← u0
L ← [u0]
Pour i variant de 1 à N
    U ← U + r
    L ← L + [U]
Fin Pour`)}
          ! Dans l'ordre inverse (3e proposition), $u_0$ serait écrit deux fois et $u_N$ manquerait.`) },
        { q: L`Le programme ci-dessous calcule la somme $u_0+\dots+u_N$ d'une suite géométrique. Que renvoie f(3) ?` + py(`def f(N):
    U = 2
    S = U
    for i in range(1, N + 1):
        U = 5*U
        S = S + U
    return S`), ans: [num('f(3) =', '312')],
          sol: D(L`
          $2+10+50+250=312$.
          ~ Formule : $2\times\dfrac{1-5^4}{1-5}=2\times156=312$ ✓`) },
      ],
    },
    {
      id: 's2-al11', cat: 's2-algo', kind: 'pb', level: 2, time: 18, title: 'Syracuse et factorielle', ref: 'type manuel algorithmes 13, 14 p. 85 à 86',
      intro: L`**Suite de Syracuse** : on choisit un entier $s_0\geq1$. Si $s_n$ est pair, $s_{n+1}=\dfrac{s_n}2$ ; sinon $s_{n+1}=3s_n+1$.` + py(`def syracuse(s):
    n = 0
    while s != 1:
        if s % 2 == 0:
            s = s // 2
        else:
            s = 3*s + 1
        n = n + 1
    return n`),
      qs: [
        { q: L`Écrire les termes en partant de $s_0=6$ jusqu'à obtenir 1. Que renvoie syracuse(6) ?`, ans: [num('syracuse(6) =', '8'), num('plus grand terme =', '16')],
          sol: D(L`
          $6\to3\to10\to5\to16\to8\to4\to2\to1$ : 8 flèches, donc 8 étapes. Le plus grand terme (« altitude maximale ») est 16.
          ? s % 2 est le reste de la division par 2 : il vaut 0 quand $s$ est pair. // est la division entière.`) },
        { q: L`Et syracuse(7) ?`, ans: [num('syracuse(7) =', '16'), num('plus grand terme =', '52')],
          sol: D(L`
          $7\to22\to11\to34\to17\to52\to26\to13\to40\to20\to10\to5\to16\to8\to4\to2\to1$ : 16 étapes, maximum 52.
          ! Compte les **flèches**, pas les nombres.`) },
        { q: L`Que se passe-t-il après avoir atteint 1 ?`, ans: [choice('', [L`la suite devient périodique : $1,4,2,1,4,2\ldots$`, 'elle reste égale à 1', L`elle tend vers $+\infty$`], 0)],
          sol: D(L`$1$ est impair : $3\times1+1=4$, puis $2$, puis $1$. Période 3.
          ? Personne n'a encore démontré qu'on atteint 1 à partir de **tous** les entiers : c'est la conjecture de Syracuse.`) },
        { q: L`On note $n!=1\times2\times3\times\dots\times n$ (factorielle). Calculer $5!$ et $6!$. Quelle relation de récurrence ?`, ans: [num('5! =', '120'), num('6! =', '720'), choice('Relation', [L`$(n+1)!=(n+1)\times n!$`, L`$(n+1)!=n!+1$`, L`$(n+1)!=n\times n!$`], 0)],
          sol: D(L`$5!=1\times2\times3\times4\times5=120$ et $6!=6\times5!=6\times120=720$. On multiplie par le nouvel entier : $(n+1)!=(n+1)\times n!$.
          ? Cette suite n'est pas géométrique : le multiplicateur change à chaque étape.`) },
        { q: L`Compléter la fonction : for i in range(1, N + 1): p = …, avec quelle valeur de départ pour p ?`, ans: [choice('Dans la boucle', ['p = p*i', 'p = p + i', 'p = i*i'], 0), choice('Départ', ['p = 1', 'p = 0'], 0)],
          sol: D(L`
          ${py(`def factorielle(N):
    p = 1
    for i in range(1, N + 1):
        p = p*i
    return p`)}
          ! Produit → on part de **1**. Avec 0, on obtiendrait toujours 0. (Somme → on part de 0.)`) },
      ],
    },

    // ================================================================== PROBLÈMES
    {
      id: 's2-p8', cat: 's2-pb', kind: 'pb', calc: true, level: 3, time: 25, title: 'Quel modèle choisir ?', ref: 'type manuel ex. 134 (synthèse) p. 97',
      intro: L`Ventes de trottinettes d'une marque, en milliers : 50 en 2021, 64 en 2022, 80 en 2023, 101 en 2024. **Modèle 1** : hausse de 26 % par an, $u_0=50$. **Modèle 2** : $v_0=50$ et $v_{n+1}=0{,}9v_n+20$. Dans les deux cas, $n$ correspond à l'année $2021+n$. Arrondir à 0,1.` +
        GEO(300, 165, [[50, '2021'], [64, '2022'], [80, '2023'], [101, '2024']].map(([v, a], i) => `<rect x="${40 + i * 62}" y="${140 - v * 1.15}" width="36" height="${v * 1.15}" fill="#6172f3"/>` + txt(58 + i * 62, 134 - v * 1.15, v) + txt(58 + i * 62, 156, a)).join('') + '<path d="M28 140H296" stroke="#475467" stroke-width="1.4"/>'),
      qs: [
        { q: L`Calculer $u_1$, $u_2$, $u_3$ et $v_1$, $v_2$, $v_3$.`,
          ans: [num('u₁ =', '63'), num('u₂ ≈', '79.38', 0.05 / 79.4), num('u₃ ≈', '100.0188', 0.0006), num('v₁ =', '65'), num('v₂ =', '78.5'), num('v₃ ≈', '90.65', 0.0006)],
          sol: D(L`
          # Modèle 1 : × 1,26
          $50\times1{,}26=63$ ; $63\times1{,}26\approx79{,}4$ ; $79{,}38\times1{,}26\approx100{,}0$.
          # Modèle 2
          $v_1=0{,}9\times50+20=65$ ; $v_2=0{,}9\times65+20=78{,}5$ ; $v_3=0{,}9\times78{,}5+20=90{,}65$.`) },
        { q: L`Quel modèle est le mieux adapté ?`, ans: [choice('', ['le modèle 1', 'le modèle 2'], 0)],
          sol: D(L`
          ${grid(['année', '2021', '2022', '2023', '2024'], [['réel', '50', '64', '80', '101'], ['modèle 1', '50', '63', '79,4', '100'], ['modèle 2', '50', '65', '78,5', '90,7']])}
          > « Les valeurs du modèle 1 sont toujours à 1 millier près des valeurs réelles, alors que le modèle 2 se trompe de plus de 10 milliers en 2024. Le modèle 1 est le mieux adapté. »
          ! Argumenter = **comparer des nombres**, pas dire « il a l'air mieux ».`) },
        { q: L`On garde le modèle 1. Nature de $(u_n)$ et expression de $u_n$ ?`, ans: [num('raison =', '1.26'), en('50*1.26^n', 'uₙ =', [0, 8])],
          sol: D(L`Géométrique de raison $1{,}26$, $u_0=50$ : $u_n=50\times1{,}26^n$.`) },
        { q: L`Que renvoie mystere() ? Interpréter.` + py(`def mystere():
    u = 50
    n = 0
    while u < 300:
        u = 1.26*u
        n = n + 1
    return n`), ans: [num('valeur', '8'), num('année', '2029')],
          sol: D(L`
          $u_7=50\times1{,}26^7\approx252{,}1$ et $u_8=50\times1{,}26^8\approx317{,}6$ : la boucle s'arrête à $n=8$.
          > « Selon ce modèle, les ventes dépasseront 300 milliers pour la première fois en 2029 ($2021+8$). »`) },
        { q: L`Avec le modèle 2, vers quel nombre les ventes se stabiliseraient-elles ?`, ans: [num('limite =', '200')], hints: [L`Cherche $\ell$ tel que $\ell=0{,}9\ell+20$.`],
          sol: D(L`$\ell=0{,}9\ell+20\iff0{,}1\ell=20\iff\ell=200$ : les ventes se stabiliseraient vers 200 milliers, alors que le modèle 1 croît sans limite.`) },
      ],
    },
    {
      id: 's2-p9', cat: 's2-pb', kind: 'pb', level: 3, time: 30, title: 'Production contre commandes (type bac)', ref: 'type manuel ex. 151 p. 101',
      intro: L`En janvier 2025, une entreprise produit 3000 bougies, exactement ce qui est commandé. Chaque mois, la production augmente de 100 bougies et les commandes de 3 %. $p_n$ et $c_n$ sont la production et les commandes $n$ mois après janvier 2025. **Aide au calcul** : $\dfrac{1-1{,}03^{12}}{0{,}03}\approx-14{,}19$ ; $14{,}19\times3000=42\,570$ ; $6\times7100=42\,600$.`,
      qs: [
        { q: L`Calculer $p_1$ et $c_1$.`, ans: [num('p₁ =', '3100'), num('c₁ =', '3090')], sol: D(L`$p_1=3000+100=3100$ ; $c_1=3000\times1{,}03=3090$.`) },
        { q: L`Nature des deux suites, puis $p_n$ et $c_n$ en fonction de $n$.`, ans: [choice('(pₙ)', [L`arithmétique, $r=100$`, L`géométrique, $q=100$`], 0), choice('(cₙ)', [L`géométrique, $q=1{,}03$`, L`arithmétique, $r=90$`, L`géométrique, $q=0{,}03$`], 0), en('3000+100n', 'pₙ =', [0, 12]), en('3000*1.03^n', 'cₙ =', [0, 12])],
          sol: D(L`
          > « Pour tout $n$, $p_{n+1}=p_n+100$ : $(p_n)$ est arithmétique de raison 100. $c_{n+1}=1{,}03c_n$ : $(c_n)$ est géométrique de raison 1,03. »
          $p_n=3000+100n$ et $c_n=3000\times1{,}03^n$.`) },
        { q: L`Compléter le programme qui renvoie le nombre de mois à attendre pour que les commandes dépassent **strictement** la production.` + py(`def bougies():
    p = 3000
    c = 3000
    n = 0
    while (1):
        p = (2)
        c = (3)
        n = n + 1
    return n`), ans: [choice('(1)', ['c <= p', 'c > p', 'c < p'], 0), choice('(2)', ['p + 100', 'p * 100', '3000 + 100'], 0), choice('(3)', ['1.03 * c', '0.03 * c', 'c + 1.03'], 0)],
          sol: D(L`
          # La condition
          On continue tant que le but ($c>p$) n'est **pas** atteint : c <= p.
          ! Avec c < p, la boucle ne démarrerait même pas, car au début $c=p$.
          # Les mises à jour
          p = p + 100 et c = 1.03*c. (Le programme renvoie 8 : $c_8\approx3800{,}3$ et $p_8=3800$.)`) },
        { q: L`Sur toute l'année 2025, la production totale dépasse-t-elle les commandes ? Donner la production totale.`, ans: [num('production totale =', '42600'), vf(true)],
          hints: [L`De janvier à décembre, il y a 12 mois : $n$ va de 0 à 11.`],
          sol: D(L`
          # Production : 12 termes
          $p_{11}=3000+1100=4100$ ; $p_0+\dots+p_{11}=12\times\dfrac{3000+4100}2=6\times7100=42\,600$.
          # Commandes : 12 termes
          $c_0+\dots+c_{11}=3000\times\dfrac{1-1{,}03^{12}}{1-1{,}03}$. Comme $1-1{,}03=-0{,}03$, cela vaut $3000\times\dfrac{1{,}03^{12}-1}{0{,}03}\approx3000\times14{,}19=42\,570$.
          # Comparer
          $42\,600>42\,570$ : oui, de justesse. (Valeur plus précise des commandes : environ $42\,576$.)
          ! Décembre correspond à $n=11$, pas $n=12$.`) },
      ],
    },
    {
      id: 's2-p10', cat: 's2-pb', kind: 'pb', calc: true, level: 3, time: 25, title: 'Ressources et population', ref: 'type manuel ex. 154 p. 102',
      intro: L`L'année 0, une île a $R_0=100$ (ressources) et $P_0=100$ (population), en indices. Les ressources augmentent de 7 **points** par an, la population de 3 **%** par an. On étudie le ratio $q_n=\dfrac{R_n}{P_n}$.`,
      qs: [
        { q: L`Calculer $R_1$, $P_1$ et $q_1$ (à 0,001 près), puis exprimer $R_n$ et $P_n$.`, ans: [num('R₁ =', '107'), num('P₁ =', '103'), num('q₁ ≈', '107/103', 0.0005), en('100+7n', 'Rₙ =', [0, 30]), en('100*1.03^n', 'Pₙ =', [0, 30])],
          sol: D(L`
          $R_1=107$ ; $P_1=103$ ; $q_1=\dfrac{107}{103}\approx1{,}039$.
          $(R_n)$ arithmétique : $R_n=100+7n$. $(P_n)$ géométrique : $P_n=100\times1{,}03^n$.`) },
        { q: L`Avec A = $n$, B = $R_n$, C = $P_n$, D = $q_n$ et les valeurs initiales en ligne 2, quelles formules en ligne 3 ?`,
          ans: [choice('B3', [cell('=B2+7'), cell('=B2*7'), cell('=B2*1,07')], 0), choice('C3', [cell('=C2*1,03'), cell('=C2+3'), cell('=C2*0,03')], 0), choice('D3', [cell('=B3/C3'), cell('=C3/B3'), cell('=D2*1,03')], 0)],
          sol: D(L`B3 : on ajoute 7. C3 : on multiplie par 1,03. D3 : quotient des deux cellules de la même ligne.`) },
        { q: L`En quelle année le ratio est-il maximal ?`, ans: [num('année', '20')], hints: [L`Tableau de valeurs de $\dfrac{100+7n}{100\times1{,}03^n}$ à la calculatrice.`],
          sol: D(L`
          # Lecture du tableau
          $q_{19}\approx1{,}3287$ ; $q_{20}\approx1{,}3288$ ; $q_{21}\approx1{,}3277$ : maximum l'année 20.
          # Par le calcul
          $q_{n+1}>q_n\iff107+7n>1{,}03(100+7n)\iff4>0{,}21n\iff n<19{,}05$ : le ratio augmente jusqu'à $q_{20}$, puis diminue.`) },
        { q: L`À partir de quelle année les ressources ne suffisent-elles plus ($q_n<1$) ? Calculer $q_{100}$ (à 0,01 près).`, ans: [num('année', '52'), num('q₁₀₀ ≈', '8/1.03^100', 0.005)],
          sol: D(L`
          $q_{51}\approx1{,}012$ et $q_{52}\approx0{,}998$ : à partir de l'année 52.
          $q_{100}=\dfrac{800}{100\times1{,}03^{100}}\approx0{,}42$ : chacun n'aurait plus que 42 % des ressources de départ.
          ? Une suite géométrique de raison $>1$ finit **toujours** par dépasser une suite arithmétique. C'est l'idée de Malthus. Mais un modèle n'est pas la réalité : les taux changent.`) },
      ],
    },
    {
      id: 's2-p11', cat: 's2-pb', kind: 'pb', calc: true, level: 3, time: 22, title: 'Les tours de Hanoï, démonstration complète', ref: 'type manuel ex. 155 p. 102',
      intro: L`$n$ disques de tailles différentes sont empilés sur un piquet, du plus grand (en bas) au plus petit. On veut les déplacer sur un autre piquet, un par un, sans jamais poser un disque sur un plus petit. Il y a trois piquets. $h_n$ est le nombre minimal de déplacements.`,
      qs: [
        { q: L`Donner $h_1$, $h_2$ et $h_3$.`, ans: [num('h₁ =', '1'), num('h₂ =', '3'), num('h₃ =', '7')],
          sol: D(L`
          1 disque : 1 déplacement. 2 disques : petit sur B, grand sur C, petit sur C : 3.
          3 disques : on déplace les 2 petits sur B (3 coups), le grand sur C (1 coup), les 2 petits sur C (3 coups) : 7.`) },
        { q: L`Justifier la relation entre $h_{n+1}$ et $h_n$.`, ans: [choice('', [L`$h_{n+1}=2h_n+1$`, L`$h_{n+1}=h_n+2^n+1$`, L`$h_{n+1}=2h_n$`], 0)],
          sol: D(L`
          # Trois phases obligatoires
          • Libérer le plus grand disque : déplacer les $n$ autres sur le piquet intermédiaire → $h_n$ coups.
          • Déplacer le plus grand → $1$ coup.
          • Remettre les $n$ autres dessus → $h_n$ coups.
          > « Donc $h_{n+1}=h_n+1+h_n=2h_n+1$. »`) },
        { q: L`On pose $u_n=h_n+1$. Montrer que $(u_n)$ est géométrique et en déduire $h_n$.`, ans: [num('raison =', '2'), num('u₁ =', '2'), en('2^n-1', 'hₙ =')],
          sol: D(L`
          # Relation
          $u_{n+1}=h_{n+1}+1=2h_n+2=2(h_n+1)=2u_n$ : géométrique de raison $2$, avec $u_1=h_1+1=2$.
          # Formule
          $u_n=2\times2^{n-1}=2^n$, donc $h_n=2^n-1$.
          ~ $h_3=8-1=7$ ✓`) },
        { q: L`Combien de coups pour 6 disques ? Combien de disques au maximum en moins de 1000 coups ?`, ans: [num('h₆ =', '63'), num('disques', '9')],
          sol: D(L`$2^6-1=63$. $2^9-1=511$ et $2^{10}-1=1023$ : 9 disques au maximum.`) },
        { q: L`La légende parle de 64 disques. À un coup par seconde, combien de **milliards d'années** faudrait-il (à l'unité ; 1 an = 31 557 600 s) ?`, ans: [num('milliards d\'années ≈', '(2^64-1)/31557600/10^9', 0.5 / 584)],
          sol: D(L`$h_{64}=2^{64}-1\approx1{,}84\times10^{19}$ secondes. On divise par $31\,557\,600$, puis par $10^9$ : environ **584 milliards d'années**.`) },
      ],
    },
    {
      id: 's2-p12', cat: 's2-pb', kind: 'pb', calc: true, level: 3, time: 28, title: 'Une forêt exploitée', ref: 'type manuel ex. 66, 137, 153 p. 90 et p. 98 et p. 101',
      intro: L`Au 1er janvier 2025, une forêt contient 2000 m³ de bois. Chaque année, le volume augmente naturellement de 4 %, puis on coupe 60 m³. $u_n$ est le volume au 1er janvier $2025+n$.`,
      qs: [
        { q: L`Expliquer pourquoi $u_1=2020$, puis exprimer $u_{n+1}$.`, ans: [num('u₂ =', '2040.8'), choice('Relation', [L`$u_{n+1}=1{,}04u_n-60$`, L`$u_{n+1}=1{,}04(u_n-60)$`, L`$u_{n+1}=u_n+20$`], 0)],
          sol: D(L`
          $u_1=2000\times1{,}04-60=2080-60=2020$.
          > « Augmenter de 4 % revient à multiplier par 1,04. On retire ensuite 60, donc $u_{n+1}=1{,}04u_n-60$. »
          $u_2=1{,}04\times2020-60=2040{,}8$.
          ! Dans la 2e proposition on couperait **avant** la croissance : l'ordre compte.`) },
        { q: L`Dans un tableur ($n$ en A, $u_n$ en B, ligne 2 pour $n=0$), quelle formule en B3 ?`, ans: [choice('', [cell('=1,04*B2-60'), cell('=1,04*A3-60'), cell('=1,04*$B$2-60'), cell('=B2+20')], 0)],
          sol: D(L`${cell('=1,04*B2-60')} : la cellule du dessus, sans dollar, pour que la référence glisse en recopiant.`) },
        { q: L`On pose $v_n=u_n-1500$. Montrer que $(v_n)$ est géométrique ; donner $v_0$ et $u_n$.`, ans: [num('raison =', '1.04'), num('v₀ =', '500'), en('1500+500*1.04^n', 'uₙ =', [0, 20])],
          hints: [L`$v_{n+1}=u_{n+1}-1500=1{,}04u_n-1560$. Remplace $u_n$ par $v_n+1500$, ou factorise.`],
          sol: D(L`
          # Exprimer $v_{n+1}$
          $v_{n+1}=u_{n+1}-1500=1{,}04u_n-60-1500=1{,}04u_n-1560$.
          # Revenir à $v_n$
          $u_n=v_n+1500$, donc $v_{n+1}=1{,}04v_n+1560-1560=1{,}04v_n$.
          # Conclure
          > « $(v_n)$ est géométrique de raison $1{,}04$ et de premier terme $v_0=2000-1500=500$, donc $v_n=500\times1{,}04^n$ et $u_n=1500+500\times1{,}04^n$. »
          ? D'où vient 1500 ? C'est la solution de $\ell=1{,}04\ell-60$.`) },
        { q: L`Volume au 1er janvier 2045 (à l'unité) ? En quelle année le volume aura-t-il augmenté de plus de 10 % par rapport à 2025 ?`, ans: [num('volume ≈', '1500+500*1.04^20', 0.5 / 2596), num('année', '2034')],
          sol: D(L`
          $u_{20}=1500+500\times1{,}04^{20}\approx2596$ m³.
          $+10$ % : $2200$ m³. $u_8\approx2184{,}3$ et $u_9\approx2211{,}7$ : au bout de 9 ans, au 1er janvier 2034.`) },
        { q: L`Quel volume faudrait-il couper chaque année pour que la forêt garde toujours 2000 m³ ?`, ans: [num('volume (m³) =', '80')], sol: D(L`Il faut couper exactement ce qui pousse : $4\,\%$ de $2000$, soit $80$ m³.`) },
      ],
    },
    {
      id: 's2-p13', cat: 's2-pb', kind: 'pb', level: 2, time: 22, title: 'Une suite quotient, de A à Z', ref: 'type manuel ex. 152 p. 101',
      intro: L`$u_n=\dfrac{2n+5}{n+1}$ pour tout $n\in\mathbb N$.` + py(`L ← [5]
Pour i variant de 1 à 3
    n ← 1000 × i
    U ← (2n + 5)/(n + 1)
    L ← L + [U]
Fin Pour`),
      qs: [
        { q: L`Calculer $u_0$, $u_1$, $u_2$ et $u_{99}$.`, ans: [num('u₀ =', '5'), num('u₁ =', '7/2'), num('u₂ =', '3'), num('u₉₉ =', '2.03')],
          sol: D(L`$u_0=5$ ; $u_1=\dfrac72$ ; $u_2=\dfrac93=3$ ; $u_{99}=\dfrac{203}{100}=2{,}03$.`) },
        { q: L`Exprimer $u_{n+1}$, puis $u_{n+1}-u_n$. En déduire le sens de variation.`, ans: [en('(2n+7)/(n+2)', 'uₙ₊₁ ='), en('-3/((n+1)(n+2))', 'uₙ₊₁ − uₙ ='), choice('(uₙ) est', INC, 1)],
          sol: D(L`
          # $u_{n+1}$
          $u_{n+1}=\dfrac{2(n+1)+5}{(n+1)+1}=\dfrac{2n+7}{n+2}$.
          # Différence
          $u_{n+1}-u_n=\dfrac{N}{(n+1)(n+2)}$ avec
          $N=(2n+7)(n+1)-(2n+5)(n+2)$.
          Numérateur : $(2n^2+9n+7)-(2n^2+9n+10)=-3$.
          # Signe
          > « Pour tout $n\in\mathbb N$, $(n+1)(n+2)>0$, donc $u_{n+1}-u_n<0$ : $(u_n)$ est strictement décroissante. »`) },
        { q: L`Que contient la liste L à la fin ? Elle s'affiche [5, 2.0030, 2.0015, 2.0010] : quelle conjecture ?`, ans: [choice('L contient', [L`$u_0$, $u_{1000}$, $u_{2000}$, $u_{3000}$`, L`$u_0$, $u_1$, $u_2$, $u_3$`, L`$u_1$, $u_2$, $u_3$`], 0), num('limite =', '2')],
          sol: D(L`À chaque tour, $n$ vaut $1000$, puis $2000$, puis $3000$ : on regarde des termes lointains. On conjecture que la limite est $2$.`) },
        { q: L`Écrire $u_n$ sous la forme $2+\dfrac a{n+1}$. À partir de quel rang a-t-on $u_n-2<0{,}01$ ?`, ans: [num('a =', '3'), num('rang', '300')],
          sol: D(L`
          # Décomposer
          $2n+5=2(n+1)+3$, donc $u_n=\dfrac{2(n+1)+3}{n+1}=2+\dfrac3{n+1}$.
          # Inéquation
          $\dfrac3{n+1}<0{,}01\iff n+1>300\iff n>299$ : à partir de $n=300$.
          ? Cette écriture montre d'un coup d'œil que $u_n>2$, que la suite décroît et que la limite est 2.`) },
      ],
    },
    {
      id: 's2-p14', cat: 's2-pb', kind: 'pb', calc: true, level: 2, time: 18, title: 'Lire et interpréter une fonction seuil', ref: 'type manuel ex. 132 p. 97',
      intro: L`Une plateforme compte 800 000 abonnés en 2025. On prévoit une hausse de 5 % par an. $u_n$ est le nombre d'abonnés en $2025+n$.` + py(`def seuil(S):
    u = 800000
    n = 0
    while u < S:
        u = u * 1.05
        n = n + 1
    return n`),
      qs: [
        { q: L`Justifier qu'il y aura 882 000 abonnés en 2027.`, ans: [num('u₁ =', '840000'), num('u₂ =', '882000')], sol: D(L`2027 correspond à $n=2$ : $800\,000\times1{,}05=840\,000$, puis $840\,000\times1{,}05=882\,000$ ✓`) },
        { q: L`Nature de $(u_n)$ et expression de $u_n$. Nombre d'abonnés en 2031 (à l'unité) ?`, ans: [num('raison =', '1.05'), en('800000*1.05^n', 'uₙ =', [0, 10]), num('en 2031 ≈', '800000*1.05^6', 0.5 / 1072077)],
          sol: D(L`Géométrique de raison $1{,}05$ : $u_n=800\,000\times1{,}05^n$. En 2031, $n=6$ : $800\,000\times1{,}05^6\approx1\,072\,077$.`) },
        { q: L`Que renvoie seuil(1200000) ? Interpréter.`, ans: [num('valeur', '9'), choice('', ['les abonnés atteindront 1 200 000 en 2034 pour la première fois', 'il y aura 9 fois plus d\'abonnés', 'les abonnés atteindront 1 200 000 en 2033'], 0)],
          sol: D(L`
          $u_8\approx1\,181\,964$ et $u_9\approx1\,241\,063$ : la boucle s'arrête à $n=9$.
          > « Selon ce modèle, le nombre d'abonnés atteindra 1,2 million pour la première fois en 2034 ($2025+9$). »
          ! Une interprétation contient toujours : le **modèle**, la **date**, et la **grandeur**.`) },
        { q: L`Que renvoie seuil(700000) ?`, ans: [num('valeur', '0')], sol: D(L`Au départ $u=800\,000\geq700\,000$ : la condition est fausse tout de suite, la boucle ne s'exécute pas. Résultat : 0.`) },
      ],
    },
    {
      id: 's2-p15', cat: 's2-ouv', kind: 'open', level: 3, time: 25, title: 'Arithmétique ET géométrique ? Et les triangles rectangles ?', ref: 'type manuel ex. 125, 161 p. 95 et p. 103',
      intro: L`Trois questions de recherche. Commence par nommer trois termes consécutifs.`,
      qs: [
        { q: L`Quelles suites (de premier terme non nul) sont à la fois arithmétiques et géométriques ?`, ans: [choice('', ['les suites constantes non nulles', 'aucune', L`les suites $u_n=n+1$`, L`les suites de raison $r=q=2$`], 0)],
          hints: [L`Écris $u_1=a+r=aq$ et $u_2=a+2r=aq^2$.`],
          sol: D(L`
          # Deux écritures des mêmes termes
          $a+r=aq$ et $a+2r=aq^2$. De la première : $r=a(q-1)$.
          # Remplacer
          $a+2a(q-1)=aq^2$, et on divise par $a\neq0$ : $1+2q-2=q^2\iff q^2-2q+1=0\iff(q-1)^2=0\iff q=1$.
          # Conclure
          $q=1$ et $r=0$ : la suite est constante. Réciproquement, une suite constante non nulle convient.`) },
        { q: L`Les côtés d'un triangle rectangle sont trois termes consécutifs d'une suite **géométrique** de raison $q>1$. Déterminer $q^2$ (valeur exacte).`, ans: [num('q² =', '(1+sqrt(5))/2')], hints: [L`Côtés $a$, $aq$, $aq^2$ : l'hypoténuse est le plus grand.`, L`Pose $X=q^2$.`],
          sol: D(L`
          # Pythagore
          $a^2+(aq)^2=(aq^2)^2$, donc en divisant par $a^2$ : $1+q^2=q^4$.
          # Poser $X=q^2$
          $X^2-X-1=0$ : $\Delta=5$, $X=\dfrac{1+\sqrt5}2$ (l'autre racine est négative).
          # Conclure
          Oui, c'est possible, avec $q=\sqrt{\dfrac{1+\sqrt5}2}\approx1{,}272$.
          ? $\dfrac{1+\sqrt5}2$ est le **nombre d'or**.`) },
        { q: L`Même question avec une suite **arithmétique**, et une hypoténuse de 20. Donner les trois côtés.`, ans: [set('côtés', ['12', '16', '20'])], hints: [L`Côtés $a-r$, $a$, $a+r$ : le choix du terme du milieu simplifie tout.`],
          sol: D(L`
          # Pythagore
          $(a-r)^2+a^2=(a+r)^2\iff a^2=(a+r)^2-(a-r)^2=4ar$, donc $a=4r$ (car $a\neq0$).
          # Les côtés
          $3r\,;4r\,;5r$ : c'est toujours un agrandissement du triangle $3$-$4$-$5$. Avec $5r=20$, $r=4$ : $12\,;16\,;20$.
          ~ $144+256=400=20^2$ ✓`) },
      ],
    },
    {
      id: 's2-p16', cat: 's2-ouv', kind: 'open', level: 3, time: 15, title: 'Une équation qui cache une somme', ref: 'type manuel ex. 157 p. 102',
      intro: L`On veut résoudre, pour $x\neq2$ : $1+\dfrac{3x}{x-2}+\left(\dfrac{3x}{x-2}\right)^2+\dots+\left(\dfrac{3x}{x-2}\right)^5=0$.`,
      qs: [
        { q: L`On pose $q=\dfrac{3x}{x-2}$. Résoudre $1+q+q^2+q^3+q^4+q^5=0$.`, ans: [set('q ∈', ['-1'])], hints: [L`Cas $q=1$ à part, puis formule de la somme.`],
          sol: D(L`
          # Cas $q=1$
          La somme vaut $6\neq0$ : $q=1$ n'est pas solution.
          # Cas $q\neq1$
          $1+q+\dots+q^5=\dfrac{1-q^6}{1-q}$. C'est nul si et seulement si $q^6=1$.
          Dans $\mathbb R$, $q^6=1\iff q=1$ ou $q=-1$. Comme $q\neq1$, il reste $q=-1$.
          ~ $1-1+1-1+1-1=0$ ✓`) },
        { q: L`En déduire la solution de l'équation de départ.`, ans: [set('x ∈', ['1/2'])],
          sol: D(L`
          $\dfrac{3x}{x-2}=-1\iff3x=-(x-2)\iff4x=2\iff x=\dfrac12$, et $\dfrac12\neq2$ : la solution est valable.
          ~ $\dfrac{3\times0{,}5}{0{,}5-2}=\dfrac{1{,}5}{-1{,}5}=-1$ ✓`) },
      ],
    },
    {
      id: 's2-p17', cat: 's2-ouv', kind: 'open', level: 2, time: 12, title: 'Empiler des tuyaux', ref: 'type manuel ex. 158 p. 103',
      intro: L`Des tuyaux sont empilés en pyramide : chaque rangée en compte un de moins que celle du dessous, jusqu'à un seul au sommet.` +
        GEO(150, 105, (() => { let s = ''; for (let r = 0; r < 5; r++) for (let j = 0; j < 5 - r; j++) s += `<circle cx="${25 + j * 24 + r * 12}" cy="${92 - r * 20}" r="11" fill="#d1e0ff" stroke="#3538cd" stroke-width="1.4"/><circle cx="${25 + j * 24 + r * 12}" cy="${92 - r * 20}" r="6" fill="#fff" stroke="#3538cd"/>`; return s; })()),
      qs: [
        { q: L`Combien de tuyaux au maximum avec 6 tuyaux au sol ?`, ans: [num('tuyaux', '21')], sol: D(L`$6+5+4+3+2+1=\dfrac{6\times7}2=21$.`) },
        { q: L`Combien de tuyaux au sol pour une pyramide complète de 120 tuyaux ?`, ans: [num('au sol', '15')],
          sol: D(L`
          $\dfrac{n(n+1)}2=120\iff n^2+n-240=0$. $\Delta=1+960=961=31^2$, $n=\dfrac{-1+31}2=15$ (l'autre racine est négative).`) },
        { q: L`Et au minimum pour ranger 200 tuyaux (pyramide pas forcément complète) ?`, ans: [num('au sol', '20')],
          sol: D(L`
          On cherche le plus petit $n$ tel que $\dfrac{n(n+1)}2\geq200$. $\dfrac{19\times20}2=190$ : pas assez. $\dfrac{20\times21}2=210$ : oui. Il faut 20 tuyaux au sol.`) },
      ],
    },
    {
      id: 's2-p18', cat: 's2-ouv', kind: 'pb', level: 3, time: 30, title: 'Calculer 1² + 2² + … + n² (sommes télescopiques)', ref: 'type manuel ex. 159 p. 103',
      intro: L`On note $P_n=1\times2+2\times3+\dots+n(n+1)$, $C_n=1^2+2^2+\dots+n^2$ et $K_n=1^3+2^3+\dots+n^3$.`,
      qs: [
        { q: L`Pour $k\geq1$, simplifier $k(k+1)(k+2)-(k-1)k(k+1)$. (Écris $n$ à la place de $k$.)`, ans: [en('3n(n+1)', 'différence =')], hints: [L`Factorise par $k(k+1)$.`],
          sol: D(L`
          On met $k(k+1)$ en facteur : $k(k+1)\left[(k+2)-(k-1)\right]=k(k+1)\times3=3k(k+1)$.`) },
        { q: L`En additionnant ces égalités pour $k=1,2,\dots,n$, montrer que $P_n=\dfrac{n(n+1)(n+2)}3$. Calculer $P_{10}$.`, ans: [num('P₁₀ =', '440')],
          hints: [L`Écris les lignes $k=1$, $k=2$, $k=3$ l'une sous l'autre : que se passe-t-il quand on additionne ?`],
          sol: D(L`
          # Écrire les lignes
          • $k=1$ : $1\times2\times3-0\times1\times2=3\times(1\times2)$
          • $k=2$ : $2\times3\times4-1\times2\times3=3\times(2\times3)$
          • …
          • $k=n$ : $n(n+1)(n+2)-(n-1)n(n+1)=3\times n(n+1)$
          # Additionner
          À gauche, chaque produit apparaît une fois avec $+$ et une fois avec $-$ : tout se simplifie sauf $n(n+1)(n+2)$ et $0$. À droite : $3P_n$.
          > « Donc $3P_n=n(n+1)(n+2)$. » Ainsi $P_{10}=\dfrac{10\times11\times12}3=440$.
          ? C'est une somme **télescopique** : elle se replie comme une longue-vue.`) },
        { q: L`Remarquer que $k(k+1)=k^2+k$ et en déduire $C_n$ en fonction de $n$, puis $C_{10}$.`, ans: [en('n(n+1)(2n+1)/6', 'Cₙ =', [1, 8]), num('C₁₀ =', '385')],
          sol: D(L`
          # Séparer
          $P_n=(1^2+\dots+n^2)+(1+\dots+n)=C_n+\dfrac{n(n+1)}2$.
          # Isoler $C_n$
          $C_n=\dfrac{n(n+1)(n+2)}3-\dfrac{n(n+1)}2=\dfrac{n(n+1)}6\left(2(n+2)-3\right)=\dfrac{n(n+1)(2n+1)}6$.
          $C_{10}=\dfrac{10\times11\times21}6=385$.
          ~ $C_3=1+4+9=14$ et $\dfrac{3\times4\times7}6=14$ ✓`) },
        { q: L`Simplifier $k^2(k+1)^2-(k-1)^2k^2$ (avec $n$ à la place de $k$), puis en déduire $K_n$.`, ans: [en('4n^3', 'différence ='), en('n^2(n+1)^2/4', 'Kₙ =', [1, 8])],
          sol: D(L`
          # Factoriser par $k^2$
          $k^2\left[(k+1)^2-(k-1)^2\right]=k^2\times4k=4k^3$.
          # Télescoper
          En additionnant de $1$ à $n$ : $n^2(n+1)^2-0=4K_n$, donc $K_n=\dfrac{n^2(n+1)^2}4$.
          ? On reconnaît $\left(\dfrac{n(n+1)}2\right)^2$ : la somme des cubes est le **carré** de la somme des entiers !
          ~ $1+8+27=36=(1+2+3)^2$ ✓`) },
      ],
    },
    {
      id: 's2-p19', cat: 's2-ouv', kind: 'pb', level: 3, time: 30, title: 'Une suite récurrente double', ref: 'type manuel ex. 160 p. 103',
      intro: L`$u_0=6$, $u_1=2$ et, pour tout $n$ : $u_{n+2}=\dfrac34u_{n+1}-\dfrac18u_n$ **(E)**.`,
      qs: [
        { q: L`Calculer $u_2$ et $u_3$.`, ans: [num('u₂ =', '3/4'), num('u₃ =', '5/16')],
          sol: D(L`
          $u_2=\dfrac34\times2-\dfrac18\times6=\dfrac32-\dfrac34=\dfrac34$.
          $u_3=\dfrac34\times\dfrac34-\dfrac18\times2=\dfrac9{16}-\dfrac4{16}=\dfrac5{16}$.`) },
        { q: L`Compléter la boucle qui renvoie la liste des $n+1$ premiers termes.` + py(`a = 6
b = 2
L = [a]
for i in range(1, n + 1):
    c = (1)
    a = (2)
    b = (3)
    L.append(a)`), ans: [choice('(1)', ['3/4*b - 1/8*a', '3/4*a - 1/8*b'], 0), choice('(2)', ['b', 'c'], 0), choice('(3)', ['c', 'a'], 0)],
          sol: D(L`
          a et b contiennent deux termes consécutifs. On calcule le suivant (c), puis on **décale** : a prend la valeur de b, b prend celle de c.
          ! Dans l'autre ordre (b = c avant a = b), on perdrait une valeur.`) },
        { q: L`On cherche les suites $v_n=q^n$ ($q\neq0$) qui vérifient (E). Quelles sont les valeurs de $q$ ?`, ans: [set('q ∈', ['1/2', '1/4'])], hints: [L`Remplace, puis divise par $q^n$.`],
          sol: D(L`
          # Remplacer
          $q^{n+2}=\dfrac34q^{n+1}-\dfrac18q^n$, et en divisant par $q^n\neq0$ : $q^2-\dfrac34q+\dfrac18=0$.
          # Résoudre
          En multipliant par 8 : $8q^2-6q+1=0$. $\Delta=36-32=4$ : $q=\dfrac{6+2}{16}=\dfrac12$ ou $q=\dfrac{6-2}{16}=\dfrac14$.`) },
        { q: L`On admet que toute suite $\alpha\left(\frac12\right)^n+\beta\left(\frac14\right)^n$ vérifie (E). Trouver $\alpha$ et $\beta$ pour que ce soit $(u_n)$.`, ans: [num('α =', '2'), num('β =', '4')],
          sol: D(L`
          # Deux conditions
          $n=0$ : $\alpha+\beta=6$. $n=1$ : $\dfrac\alpha2+\dfrac\beta4=2$, soit $2\alpha+\beta=8$.
          # Soustraire
          $\alpha=2$, puis $\beta=4$. Donc $u_n=2\left(\dfrac12\right)^n+4\left(\dfrac14\right)^n$.
          ~ $n=2$ : $\dfrac24+\dfrac4{16}=\dfrac34$ ✓`) },
        { q: L`Conjecturer la limite de $(u_n)$.`, ans: [num('limite =', '0')], sol: D(L`$\left(\frac12\right)^n$ et $\left(\frac14\right)^n$ se rapprochent de $0$ : la limite est $0$.`) },
      ],
    },
    {
      id: 's2-p20', cat: 's2-ouv', kind: 'open', level: 3, time: 15, title: 'Le partage des galettes', ref: 'type manuel ex. 162 p. 103',
      intro: L`On partage 60 galettes entre 5 personnes. Les parts, rangées dans l'ordre croissant, forment une suite arithmétique, et la somme des deux plus petites est égale au **quart** de la somme des trois plus grandes.`,
      qs: [
        { q: L`Trouver les cinq parts.`, ans: [set('parts', ['4', '8', '12', '16', '20'])], hints: [L`Appelle $m$ la part du milieu et $r$ la raison : $m-2r$, $m-r$, $m$, $m+r$, $m+2r$.`, L`La somme des cinq vaut $5m$.`],
          sol: D(L`
          # Bien choisir les inconnues
          Parts : $m-2r$, $m-r$, $m$, $m+r$, $m+2r$. La somme est $5m=60$, donc $m=12$.
          # Traduire la condition
          Deux plus petites : $24-3r$. Trois plus grandes : $36+3r$.
          $24-3r=\dfrac{36+3r}4\iff96-12r=36+3r\iff60=15r\iff r=4$.
          # Conclure
          > « Les parts sont 4, 8, 12, 16 et 20 galettes. »
          ~ $4+8=12$ et $\dfrac{12+16+20}4=12$ ✓
          ? Un problème de ce genre figure dans un papyrus égyptien vieux de 3500 ans.`) },
      ],
    },
    {
      id: 's2-p21', cat: 's2-ouv', kind: 'open', calc: true, level: 3, time: 20, title: 'Le tapis troué', ref: 'type manuel ex. 163 p. 103',
      intro: L`On partage un carré blanc en 9 carrés égaux et on noircit celui du centre (étape 1). On recommence avec chaque carré resté blanc (étape 2), et ainsi de suite.` +
        GEO(330, 115, [0, 1, 2].map((k) => { const x0 = 4 + k * 110; let s = `<rect x="${x0}" y="4" width="90" height="90" fill="#fff" stroke="#3538cd" stroke-width="1.3"/>`; const rec = (x, y, w, d) => { if (!d) return; s += `<rect x="${(x + w / 3).toFixed(1)}" y="${(y + w / 3).toFixed(1)}" width="${(w / 3).toFixed(1)}" height="${(w / 3).toFixed(1)}" fill="#3538cd"/>`; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== 1 || j !== 1) rec(x + (i * w) / 3, y + (j * w) / 3, w / 3, d - 1); }; rec(x0, 4, 90, k); return s + txt(x0 + 45, 110, 'étape ' + k); }).join('')),
      qs: [
        { q: L`Combien de carrés noirs (de toutes tailles) après l'étape 1 ? 2 ? 3 ?`, ans: [num('étape 1', '1'), num('étape 2', '9'), num('étape 3', '73')], hints: [L`Combien reste-t-il de carrés **blancs** après chaque étape ?`],
          sol: D(L`
          # Suivre les blancs
          Chaque carré blanc en donne 8 nouveaux : $1$, $8$, $64$… blancs.
          # Compter les noirs ajoutés
          À chaque étape, on noircit un carré dans chaque blanc : $+1$, puis $+8$, puis $+64$. Totaux : $1\,;9\,;73$.`) },
        { q: L`Nombre total de carrés noirs après $n$ étapes ?`, ans: [en('(8^n-1)/7', 'total =', [1, 6])],
          sol: D(L`$1+8+8^2+\dots+8^{n-1}$ : $n$ termes, donc $\dfrac{1-8^n}{1-8}=\dfrac{8^n-1}7$.
          ! Le dernier exposant est $n-1$.`) },
        { q: L`L'aire du carré de départ est 1. Exprimer l'aire restée blanche après $n$ étapes. À partir de quelle étape est-elle inférieure à la moitié ?`, ans: [en('(8/9)^n', 'aire blanche =', [0, 12]), num('étape', '6')],
          sol: D(L`
          À chaque étape il reste $\dfrac89$ du blanc : $\left(\dfrac89\right)^n$.
          $\left(\dfrac89\right)^5\approx0{,}555$ et $\left(\dfrac89\right)^6\approx0{,}493$ : à partir de l'étape 6.
          ? Cette figure s'appelle le tapis de Sierpiński. Si on continuait sans fin, il ne resterait plus de blanc du tout.`) },
      ],
    },
    {
      id: 's2-p22', cat: 's2-ouv', kind: 'pb', level: 3, time: 20, title: 'Démontrer qu\'une suite est périodique', ref: 'type manuel ex. 156 p. 102',
      intro: L`$v_0=a$ et $v_{n+1}=\dfrac{v_n-1}{v_n+1}$, où $a$ est différent de $0$, $1$ et $-1$.`,
      qs: [
        { q: L`Cas $a=3$ : calculer $v_1$, $v_2$, $v_3$, $v_4$.`, ans: [num('v₁ =', '1/2'), num('v₂ =', '-1/3'), num('v₃ =', '-2'), num('v₄ =', '3')],
          sol: D(L`
          $v_1=\dfrac{3-1}{3+1}=\dfrac12$ ; $v_2=\dfrac{\frac12-1}{\frac12+1}=\dfrac{-\frac12}{\frac32}=-\dfrac13$ ; $v_3=\dfrac{-\frac13-1}{-\frac13+1}=\dfrac{-\frac43}{\frac23}=-2$ ; $v_4=\dfrac{-2-1}{-2+1}=3$.
          On retombe sur le premier terme.`) },
        { q: L`Cas général : exprimer $v_2$ en fonction de $a$ (écris $n$ à la place de $a$).`, ans: [en('-1/n', 'v₂ =', [2, 6])], hints: [L`$v_1=\dfrac{a-1}{a+1}$. Réduis le numérateur et le dénominateur de $v_2$ au même dénominateur $a+1$.`],
          sol: D(L`
          # Numérateur et dénominateur de $v_2$
          $v_1-1=\dfrac{(a-1)-(a+1)}{a+1}=\dfrac{-2}{a+1}$ et $v_1+1=\dfrac{(a-1)+(a+1)}{a+1}=\dfrac{2a}{a+1}$.
          # Quotient
          $v_2=\dfrac{-2}{a+1}\times\dfrac{a+1}{2a}=-\dfrac1a$.`) },
        { q: L`En déduire $v_4$ sans nouveau calcul, puis la période.`, ans: [choice('v₄ =', [L`$a$`, L`$-\dfrac1a$`, L`$\dfrac1a$`], 0), num('période', '4')],
          sol: D(L`
          # Astuce
          On vient de montrer que deux étapes transforment un nombre en « moins son inverse ». Donc $v_4=-\dfrac1{v_2}=-\dfrac1{-\frac1a}=a$.
          > « $v_4=v_0$, et chaque terme ne dépend que du précédent : la suite est périodique de période 4. »`) },
        { q: L`Cas $a=3$ : donner $v_{2026}$.`, ans: [num('v₂₀₂₆ =', '-1/3')], sol: D(L`$2026=4\times506+2$, donc $v_{2026}=v_2=-\dfrac13$.`) },
      ],
    },

    // ================================================================== AUTOMATISMES DU BAC
    {
      id: 's2-b1', cat: 's2-bac', kind: 'app', level: 1, time: 10, title: 'Automatismes du bac, série 1', ref: 'type manuel ex. 150 p. 100',
      intro: L`6 questions, une seule bonne réponse, **sans calculatrice**, 10 minutes. Entraînement à la première partie de l'épreuve.`,
      qs: [
        { q: L`$P(A)=0{,}3$ ; $P_A(B)=0{,}6$ ; $P_{\overline A}(B)=0{,}2$. Alors $P(B)=$`, ans: [choice('', [L`$0{,}32$`, L`$0{,}8$`, L`$0{,}18$`, L`$0{,}4$`], 0)],
          sol: D(L`Deux chemins mènent à $B$ sur l'arbre : $0{,}3\times0{,}6+0{,}7\times0{,}2=0{,}18+0{,}14=0{,}32$.`) },
        { q: L`Le prix d'un objet passe de 250 € à 1000 €. Il augmente de :`, ans: [choice('', ['300 %', '400 %', '75 %', '750 %'], 0)],
          sol: D(L`$\dfrac{1000-250}{250}=3$, soit $+300$ %.
          ! Multiplier par 4, c'est augmenter de 300 % (et pas de 400 %).`) },
        { q: L`$F=a+\dfrac b{cd}$ avec $a=\dfrac12$, $b=3$, $c=4$, $d=-2$. Alors $F=$`, ans: [choice('', [L`$\dfrac18$`, L`$\dfrac78$`, L`$-1$`, L`$-\dfrac7{16}$`], 0)],
          sol: D(L`$cd=-8$, donc $F=\dfrac12-\dfrac38=\dfrac48-\dfrac38=\dfrac18$.`) },
        { q: L`$a=\sqrt{10}-3$ et $b=\dfrac1{\sqrt{10}+3}$. Alors :`, ans: [choice('', [L`$a=b$`, L`$a<b$`, L`$a>b$`, L`$a=-b$`], 0)],
          sol: D(L`$(\sqrt{10}-3)(\sqrt{10}+3)=10-9=1$. Le produit vaut 1 : $\sqrt{10}-3$ est l'inverse de $\sqrt{10}+3$, donc $a=b$.`) },
        { q: L`La solution de $5x-4=2x+8$ est :`, ans: [choice('', [L`$4$`, L`$\dfrac43$`, L`$\dfrac{12}7$`, L`$-4$`], 0)], sol: D(L`$5x-2x=8+4\iff3x=12\iff x=4$.`) },
        { q: L`$f(x)=3x^2-3x-6$. Une autre écriture de $f(x)$ est :`, ans: [choice('', [L`$3(x-2)(x+1)$`, L`$3(x+2)(x-1)$`, L`$(x-2)(x+1)$`, L`$3(x-2)(x-1)$`], 0)],
          sol: D(L`On développe la réponse : $3(x-2)(x+1)=3(x^2-x-2)=3x^2-3x-6$ ✓
          ? Dans un QCM, développer les propositions est souvent plus rapide que calculer $\Delta$.`) },
      ],
    },
    {
      id: 's2-b2', cat: 's2-bac', kind: 'app', level: 1, time: 10, title: 'Automatismes du bac, série 2', ref: 'type manuel ex. 150 p. 100',
      intro: L`6 questions, une seule bonne réponse, **sans calculatrice**, 10 minutes.`,
      qs: [
        { q: L`L'écriture scientifique de $47{,}3\times10^{-5}$ est :`, ans: [choice('', [L`$4{,}73\times10^{-4}$`, L`$4{,}73\times10^{-6}$`, L`$47{,}3\times10^{-5}$`, L`$0{,}473\times10^{-3}$`], 0)],
          sol: D(L`$47{,}3=4{,}73\times10^1$, donc $4{,}73\times10^{1-5}=4{,}73\times10^{-4}$. Un seul chiffre non nul avant la virgule.`) },
        { q: L`Un prix $p$ baisse de 35 %. Le nouveau prix est :`, ans: [choice('', [L`$0{,}65p$`, L`$0{,}35p$`, L`$p-0{,}35$`, L`$1{,}35p$`], 0)], sol: D(L`$p-0{,}35p=0{,}65p$.`) },
        { q: L`Dans un club, 60 % des membres sont des filles, et 25 % des filles jouent en compétition. Quelle part des membres représentent les filles qui jouent en compétition ?`, ans: [choice('', ['15 %', '35 %', '85 %', '25 %'], 0)],
          sol: D(L`Un pourcentage de pourcentage : on **multiplie**. $0{,}25\times0{,}6=0{,}15$, soit 15 %.`) },
        { q: L`Pour montrer la répartition (en %) des élèves selon leur moyen de transport, le diagramme le plus adapté est :`, ans: [choice('', ['un diagramme circulaire', 'un nuage de points', 'une courbe', 'un histogramme'], 0)],
          sol: D(L`Les parts d'un tout, pour un caractère qualitatif → diagramme **circulaire** (ou en bâtons). L'histogramme sert pour des valeurs regroupées en classes.`) },
        { q: L`L'équation $(x-5)(2x+3)^2=0$ a pour solutions :`, ans: [choice('', [L`$5$ et $-\dfrac32$`, L`$5$ et $\dfrac32$`, L`$-5$ et $\dfrac32$`, L`$5$ seulement`], 0)],
          sol: D(L`Produit nul : $x-5=0$ ou $2x+3=0$, donc $x=5$ ou $x=-\dfrac32$.`) },
        { q: L`Série : $8\,;9\,;11\,;12\,;12\,;14\,;15\,;17$. Alors :`, ans: [choice('', [L`$Q_1=9$ et $Q_3=14$`, L`$Q_1=11$ et $Q_3=15$`, L`$Q_1=10$ et $Q_3=14{,}5$`, L`$Q_1=9$ et $Q_3=15$`], 0)],
          sol: D(L`
          8 valeurs rangées. $\dfrac84=2$ : $Q_1$ est la 2e valeur, $9$. $\dfrac{3\times8}4=6$ : $Q_3$ est la 6e valeur, $14$.`) },
      ],
    },
  ];
  Lecons.add('ch2', [], PROBS);
})();
