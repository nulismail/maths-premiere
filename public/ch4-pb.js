// Chapitre 4 « Variations » : PROBLÈMES guidés et non guidés, et DS blanc n° 2. (Catégories et applications : ch4.js.)
// Énoncés originaux du même type que les exercices du manuel p. 162 à 167 : le numéro du modèle est dans « ref ».
(function () {
  const { L, line, num, fx, set, vf, choice, tab, TR, D, TV, FIG, GEO } = Lecons.h;
  const fn = (v, label, dom, traps) => fx(v, dom, traps, label);
  const ex = (v, label, dom) => ({ label, type: 'expr', v, vars: Object.keys(dom), dom });
  const py = (code) => `<pre class="py">${code.replace(/\n/g, '&#10;')}</pre>`;

  const PROBS = [
    // ================================================================== INÉGALITÉS ET POSITIONS RELATIVES
    {
      id: 'v4-i3', cat: 'v4-pos', kind: 'pb', level: 2, time: 20, title: 'Une fonction, sa tangente et leur différence', ref: 'même type que n° 137 p. 163',
      intro: L`$f(x)=x^3-12x+5$ sur $[-3\,;4]$. On note $\mathcal C$ sa courbe et $T$ sa tangente au point d'abscisse $-1$.`,
      qs: [
        { q: L`Dresser le tableau de variations de $f$ sur $[-3;4]$.`, ans: [fx('3(x-2)(x+2)', null, null, "f'(x) ="), tab('Variations de f', '-3|-2|2|4', 'var', 'udu')],
          sol: D(L`
          # Dériver et factoriser
          $f'(x)=3x^2-12=3(x^2-4)=3(x-2)(x+2)$.
          # Signe : trinôme avec $a=3>0$
          Positif à l'extérieur des racines $-2$ et $2$, négatif entre les deux.
          # Valeurs
          $f(-3)=-27+36+5=14$ ; $f(-2)=-8+24+5=21$ ; $f(2)=8-24+5=-11$ ; $f(4)=64-48+5=21$.
          ${TV('-3|-2|2|4', [['x-2', '- | - 0 +'], ['x+2', '- 0 + | +'], [L`f'(x)`, '+ 0 - 0 +'], ['var', 'f', '14~u~21~d~-11~u~21']])}`) },
        { q: L`Maximum et minimum de $f$ sur $[-3;4]$.`, ans: [num('maximum =', '21'), set('atteint en x ∈', ['-2', '4']), num('minimum =', '-11')],
          sol: D(L`
          # Comparer toutes les valeurs du tableau
          $14$ ; $21$ ; $-11$ ; $21$. La plus grande est $21$ : elle est atteinte **deux fois**, en $-2$ et à la borne $4$.
          La plus petite est $-11$, atteinte en $2$.
          > « Pour tout $x\in[-3;4]$, $-11\leq f(x)\leq21$. »`) },
        { q: L`Déterminer une équation de $T$.`, ans: [line('-9x+7')],
          sol: D(L`
          # Deux nombres à calculer
          $f(-1)=(-1)^3-12\times(-1)+5=-1+12+5=16$ et $f'(-1)=3-12=-9$.
          # Formule $y=f'(a)(x-a)+f(a)$
          $y=-9(x-(-1))+16=-9(x+1)+16=-9x-9+16=-9x+7$.
          ! $x-(-1)=x+1$ : l'erreur de signe la plus fréquente sur les tangentes.`) },
        { q: L`On pose $g(x)=f(x)-(-9x+7)$. Montrer que $g(x)=(x+1)^2(x-2)$.`, ans: [fn('(x+1)^2(x-2)', 'g(x) =')],
          hints: [L`Calcule d'abord $g(x)$ sous forme développée, puis développe $(x+1)^2(x-2)$ et compare.`],
          sol: D(L`
          # Développer $g$
          $g(x)=x^3-12x+5+9x-7=x^3-3x-2$.
          # Développer la forme proposée
          $(x+1)^2(x-2)=(x^2+2x+1)(x-2)=x^3-2x^2+2x^2-4x+x-2=x^3-3x-2$ ✓
          ? Le facteur $(x+1)^2$ était prévisible : $T$ touche $\mathcal C$ en $x=-1$, donc $-1$ est racine double de la différence.`) },
        { q: L`En déduire la position de $\mathcal C$ par rapport à $T$ sur $[-3;4]$.`,
          ans: [choice('', [L`$\mathcal C$ en dessous de $T$ sur $[-3;2]$ (contact en $-1$), au-dessus sur $[2;4]$`, L`$\mathcal C$ en dessous de $T$ sur $[-3;-1]$, au-dessus sur $[-1;4]$`, L`$\mathcal C$ au-dessus de $T$ sur $[-3;2]$, en dessous sur $[2;4]$`], 0)],
          sol: D(L`
          # Signe de $g(x)$
          $(x+1)^2\geq0$, donc $g(x)$ a le signe de $x-2$.
          ${TV('-3|-1|2|4', [['(x+1)^2', '+ 0 + | +'], ['x-2', '- | - 0 +'], ['g(x)', '- 0 - 0 +']])}
          # Traduire
          $g(x)=f(x)-(\text{tangente})$ : négatif → $\mathcal C$ en dessous, positif → $\mathcal C$ au-dessus.
          > « $\mathcal C$ est en dessous de $T$ sur $[-3;2]$, avec un point de contact en $x=-1$, et au-dessus sur $[2;4]$. »
          ! En $-1$, $g$ s'annule **sans changer de signe** : la courbe touche la tangente mais ne la traverse pas.`) },
      ],
    },
    {
      id: 'v4-i4', cat: 'v4-pos', kind: 'pb', level: 3, time: 20, title: 'Une inégalité démontrée de deux façons', ref: 'même type que n° 144 p. 165',
      intro: L`$f(x)=\dfrac{\sqrt x}{x+4}$ sur $[0\,;+\infty[$. On veut montrer que $4\sqrt x\leq x+4$ pour tout $x\geq0$.`,
      qs: [
        { q: L`Montrer que, pour $x>0$, $f'(x)=\dfrac{4-x}{2\sqrt x\,(x+4)^2}$.`, ans: [fx('(4-x)/(2sqrt(x)(x+4)^2)', [0.3, 9], [TR.inv('(x-4)/(2sqrt(x)(x+4)^2)')])],
          hints: [L`$\dfrac uv$ avec $u=\sqrt x$ et $v=x+4$.`, L`Au numérateur, mets $\dfrac{x+4}{2\sqrt x}-\sqrt x$ sur le dénominateur $2\sqrt x$.`],
          sol: D(L`
          # Poser $u$ et $v$
          $u=\sqrt x$, $u'=\dfrac1{2\sqrt x}$ ; $v=x+4$, $v'=1$.
          # Calculer $u'v-uv'$
          $\dfrac{x+4}{2\sqrt x}-\sqrt x=\dfrac{x+4}{2\sqrt x}-\dfrac{2x}{2\sqrt x}=\dfrac{4-x}{2\sqrt x}$, car $\sqrt x\times2\sqrt x=2x$.
          # Diviser par $v^2$
          $f'(x)=\dfrac{4-x}{2\sqrt x}\times\dfrac1{(x+4)^2}=\dfrac{4-x}{2\sqrt x\,(x+4)^2}$.
          ? Une fraction dans une fraction : diviser par $(x+4)^2$, c'est multiplier par $\dfrac1{(x+4)^2}$. Le $2\sqrt x$ « descend » donc en bas.`) },
        { q: L`Variations et maximum de $f$ sur $[0;+\infty[$.`, ans: [tab('Variations de f', L`0|4|+\infty`, 'var', 'ud'), num('maximum =', '1/4')],
          sol: D(L`
          # Signe
          $2\sqrt x>0$ et $(x+4)^2>0$ : $f'(x)$ a le signe de $4-x$.
          ${TV(L`0|4|+\infty`, [['4-x', '. + 0 - .'], [L`f'(x)`, 'B + 0 - .'], ['var', 'f', L`0~u~\frac14~d~`]])}
          # Maximum
          $f(4)=\dfrac{\sqrt4}{4+4}=\dfrac28=\dfrac14$.`) },
        { q: L`En déduire l'inégalité. Pour quelle valeur de $x$ y a-t-il égalité ?`, ans: [choice('Comme le maximum de f est 1/4, pour tout x ≥ 0 :', [L`$\dfrac{\sqrt x}{x+4}\leq\dfrac14$, donc $4\sqrt x\leq x+4$`, L`$\dfrac{\sqrt x}{x+4}\geq\dfrac14$, donc $4\sqrt x\geq x+4$`, L`$\sqrt x\leq\dfrac14$`], 0), num('égalité pour x =', '4')],
          sol: D(L`
          # Utiliser la définition du maximum
          Pour tout $x\geq0$, $f(x)\leq f(4)$, c'est-à-dire $\dfrac{\sqrt x}{x+4}\leq\dfrac14$.
          # Multiplier par des nombres positifs
          $x+4>0$ et $4>0$, donc l'ordre est conservé : $4\sqrt x\leq x+4$.
          Égalité quand le maximum est atteint : $x=4$ (on vérifie : $4\times2=8=4+4$ ✓).`) },
        { q: L`**Sans dérivée** : développer $(\sqrt x-2)^2$ et retrouver l'inégalité.`, ans: [fn('x-4sqrt(x)+4', '(√x − 2)² =', [0.2, 9])],
          sol: D(L`
          # Identité remarquable
          $(\sqrt x-2)^2=(\sqrt x)^2-2\times2\sqrt x+2^2=x-4\sqrt x+4$.
          # Un carré est positif
          $x-4\sqrt x+4\geq0\iff x+4\geq4\sqrt x$. C'est l'inégalité cherchée, en deux lignes !
          ? Les deux méthodes sont à connaître : l'étude de fonction marche presque toujours, l'astuce du carré est plus rapide quand on la voit.`) },
        { q: L`Montrer que $f(x)\leq\dfrac1{\sqrt x}$ pour $x>0$. À partir de quelle valeur $A$ est-on sûr, grâce à cette inégalité, que $f(x)\leq10^{-2}$ ?`, ans: [num('A =', '10000')],
          hints: [L`$x+4\geq x$, donc $\dfrac{\sqrt x}{x+4}\leq\dfrac{\sqrt x}x$. Simplifie.`],
          sol: D(L`
          # Majorer
          $x+4>x>0$ : diviser par un nombre plus grand donne un résultat plus petit. Donc $\dfrac{\sqrt x}{x+4}\leq\dfrac{\sqrt x}{x}=\dfrac1{\sqrt x}$.
          # Résoudre $\dfrac1{\sqrt x}\leq\dfrac1{100}$
          $\iff\sqrt x\geq100\iff x\geq100^2=10\,000$.
          > « Pour $x\geq10\,000$, $f(x)\leq\dfrac1{\sqrt x}\leq10^{-2}$. »`) },
      ],
    },
    {
      id: 'v4-i5', cat: 'v4-pos', kind: 'pb', level: 3, time: 20, title: 'Démonstration : comparer deux fonctions par leurs dérivées', ref: 'même type que n° 150 p. 166',
      intro: L`**Partie A.** $f$ et $g$ sont dérivables sur $[a\,;b]$, avec $f(a)=g(a)$ et $f'(x)\leq g'(x)$ pour tout $x\in[a;b]$. On veut montrer que $f\leq g$ sur $[a;b]$. On pose $h=g-f$. **Partie B.** Deux applications.`,
      qs: [
        { q: L`A. Quel est le signe de $h'$ ? Que vaut $h(a)$ ?`, ans: [choice("Sur [a;b], h'(x) est", ['positif ou nul', 'négatif ou nul', 'de signe inconnu'], 0), num('h(a) =', '0')],
          sol: D(L`
          # Dériver la différence
          $h'(x)=g'(x)-f'(x)$. Comme $f'(x)\leq g'(x)$, on a $h'(x)\geq0$.
          # Valeur en $a$
          $h(a)=g(a)-f(a)=0$ puisque $f(a)=g(a)$.
          ? Comparer $f$ et $g$, c'est étudier le **signe de leur différence**. C'est le réflexe à avoir à chaque fois.`) },
        { q: L`A. Conclure.`, ans: [choice('', [L`$h$ est croissante et $h(a)=0$, donc $h(x)\geq0$, donc $f(x)\leq g(x)$`, L`$h$ est décroissante, donc $f(x)\leq g(x)$`, L`$h'\geq0$ donc $h\geq0$, sans autre condition`], 0)],
          sol: D(L`
          # Utiliser la croissance de $h$
          $h'\geq0$ sur l'intervalle $[a;b]$, donc $h$ est croissante. Pour $x\geq a$ : $h(x)\geq h(a)=0$.
          Donc $g(x)-f(x)\geq0$, c'est-à-dire $f(x)\leq g(x)$.
          ! « $h'\geq0$ donc $h\geq0$ » est **faux** en général : $h(x)=x-5$ est croissante mais négative en 0. C'est $h(a)=0$ qui permet de conclure.`) },
        { q: L`B1. $f(x)=\sqrt{1+x}$ et $g(x)=1+\dfrac x2$ sur $[0;+\infty[$. Calculer $f(0)$, $g(0)$, $f'(x)$ et $g'(x)$.`, ans: [num('f(0) =', '1'), num('g(0) =', '1'), fn('1/(2sqrt(1+x))', "f'(x) =", [0, 6]), num("g'(x) =", '1/2')],
          sol: D(L`
          # Point de départ commun
          $f(0)=\sqrt1=1$ et $g(0)=1+0=1$ ✓
          # Dérivées
          $x\mapsto\sqrt{ax+b}$ a pour dérivée $\dfrac{a}{2\sqrt{ax+b}}$ ; ici $a=1$ : $f'(x)=\dfrac1{2\sqrt{1+x}}$. Et $g'(x)=\dfrac12$.`) },
        { q: L`B1. En déduire une inégalité vraie pour tout $x\geq0$, puis un majorant de $\sqrt{1{,}1}$.`, ans: [choice('', [L`$\sqrt{1+x}\leq1+\dfrac x2$`, L`$\sqrt{1+x}\geq1+\dfrac x2$`], 0), num('√1,1 ≤', '1.05')],
          sol: D(L`
          # Vérifier $f'\leq g'$
          Pour $x\geq0$ : $\sqrt{1+x}\geq1$, donc $\dfrac1{2\sqrt{1+x}}\leq\dfrac12$, soit $f'(x)\leq g'(x)$.
          # Appliquer la partie A
          $f(0)=g(0)$ et $f'\leq g'$ : donc $\sqrt{1+x}\leq1+\dfrac x2$ pour tout $x\geq0$.
          Avec $x=0{,}1$ : $\sqrt{1{,}1}\leq1+0{,}05=1{,}05$.
          ~ En vrai $\sqrt{1{,}1}\approx1{,}0488$ : le majorant est excellent.`) },
        { q: L`B2. Montrer que $(1+x)^3\geq1+3x$ pour $x\geq0$ : on pose $k(x)=(1+x)^3-(1+3x)$. Calculer et factoriser $k'(x)$, donner le minimum de $k$.`, ans: [fn('3x(x+2)', "k'(x) ="), num('minimum de k sur [0;+∞[ =', '0')],
          hints: [L`$\big((1+x)^3\big)'=3(1+x)^2$.`, L`$3(1+x)^2-3=3\left[(1+x)^2-1^2\right]$ : différence de deux carrés.`],
          sol: D(L`
          # Dériver
          $k'(x)=3(1+x)^2-3=3\left[(1+x)^2-1\right]=3(1+x-1)(1+x+1)=3x(x+2)$.
          # Signe sur $[0;+\infty[$
          $x\geq0$ et $x+2>0$, donc $k'(x)\geq0$ : $k$ est croissante sur $[0;+\infty[$.
          # Conclure
          $k(x)\geq k(0)=1-1=0$, donc $(1+x)^3\geq1+3x$.
          ~ En développant : $(1+x)^3=1+3x+3x^2+x^3$, et $3x^2+x^3\geq0$ ✓`) },
      ],
    },
    {
      id: 'v4-i6', cat: 'v4-pos', kind: 'pb', level: 3, time: 18, title: 'Démonstration : dérivée croissante et tangentes', ref: 'même type que n° 151 p. 166',
      intro: L`**Partie A.** $f$ est dérivable sur un intervalle $I$ et sa dérivée $f'$ est **croissante** sur $I$. Soit $a\in I$. On pose $d(x)=f(x)-\left[f'(a)(x-a)+f(a)\right]$ : c'est l'écart entre la courbe et sa tangente en $a$. **Partie B.** Applications.`,
      qs: [
        { q: L`A. Donner $d'(x)$ et son signe.`, ans: [choice("d'(x) =", [L`$f'(x)-f'(a)$`, L`$f'(x)-f'(a)(x-a)$`, L`$f'(x)-f(a)$`], 0), choice("Signe de d'(x)", [L`négatif si $x\leq a$, positif si $x\geq a$`, L`positif si $x\leq a$, négatif si $x\geq a$`, 'toujours positif'], 0)],
          hints: [L`$a$ est fixé : $f(a)$ et $f'(a)$ sont des **nombres**. La dérivée de $x\mapsto f'(a)(x-a)+f(a)$ est donc $f'(a)$.`],
          sol: D(L`
          # Repérer les constantes
          $f'(a)$ et $f(a)$ ne dépendent pas de $x$. La tangente est une fonction affine de coefficient directeur $f'(a)$ : sa dérivée est $f'(a)$.
          Donc $d'(x)=f'(x)-f'(a)$.
          # Utiliser « $f'$ croissante »
          • Si $x\leq a$ : $f'(x)\leq f'(a)$, donc $d'(x)\leq0$. • Si $x\geq a$ : $f'(x)\geq f'(a)$, donc $d'(x)\geq0$.`) },
        { q: L`A. Minimum de $d$, et conclusion.`, ans: [num('min de d =', '0'), choice('La courbe de f est', ['au-dessus de toutes ses tangentes', 'en dessous de toutes ses tangentes', 'confondue avec ses tangentes'], 0)],
          sol: D(L`
          # Variations de $d$
          $d$ décroît avant $a$ et croît après : elle a un minimum en $a$.
          $d(a)=f(a)-\left[f'(a)\times0+f(a)\right]=0$.
          # Conclure
          $d(x)\geq d(a)=0$ pour tout $x\in I$ : la courbe est au-dessus de sa tangente en $a$. Comme $a$ est quelconque, c'est vrai pour **toutes** les tangentes.
          ? Image : si les pentes augmentent sans arrêt, la courbe se « redresse » et s'éloigne de la tangente par le haut, comme la parabole $y=x^2$.`) },
        { q: L`B1. $f(x)=x^4$ : tangente en $1$, et inégalité obtenue.`, ans: [line('4x-3'), choice('Pour tout réel x :', [L`$x^4\geq4x-3$`, L`$x^4\leq4x-3$`, L`$x^4\geq4x-3$ seulement si $x\geq1$`], 0)],
          sol: D(L`
          # Vérifier l'hypothèse
          $f'(x)=4x^3$, et la dérivée de $x\mapsto4x^3$ est $12x^2\geq0$ : $f'$ est bien croissante sur $\mathbb R$.
          # Tangente en 1
          $f(1)=1$, $f'(1)=4$ : $y=4(x-1)+1=4x-3$.
          # Conclure
          La courbe est au-dessus de cette tangente : $x^4\geq4x-3$ pour tout réel $x$, avec égalité en $x=1$.`) },
        { q: L`B2. $f(x)=\dfrac1x$ sur $]0;+\infty[$ : tangente en 1, puis écrire $\dfrac1x-(2-x)$ sous la forme d'une seule fraction.`, ans: [line('-x+2'), fn('(x-1)^2/x', '1/x − (2 − x) =', [0.2, 5])],
          sol: D(L`
          # Tangente en 1
          $f(1)=1$ et $f'(1)=-1$ : $y=-(x-1)+1=-x+2$.
          # Écart
          $\dfrac1x-2+x=\dfrac{1-2x+x^2}{x}=\dfrac{(x-1)^2}{x}$.
          Pour $x>0$, cet écart est $\geq0$ : $\dfrac1x\geq2-x$ ✓
          ~ C'est conforme au théorème : $f'(x)=-\dfrac1{x^2}$ est croissante sur $]0;+\infty[$.`) },
        { q: L`B3. Pour $x\mapsto\sqrt x$ sur $]0;+\infty[$, la dérivée $\dfrac1{2\sqrt x}$ est décroissante. La courbe est donc…`, ans: [choice('', ['en dessous de ses tangentes', 'au-dessus de ses tangentes', 'tantôt au-dessus, tantôt en dessous'], 0)],
          sol: D(L`
          # Refaire le raisonnement avec « décroissante »
          Tous les sens s'inversent : $d'$ est positive avant $a$ et négative après, donc $d$ a un **maximum** égal à 0 en $a$.
          $d(x)\leq0$ : la courbe est **en dessous** de ses tangentes.
          ~ Exemple : tangente en 1, $y=\dfrac12x+\dfrac12$. En $x=4$ : $\sqrt4=2\leq2{,}5$ ✓`) },
      ],
    },

    // ================================================================== RETROUVER UNE FONCTION, PARAMÈTRES
    {
      id: 'v4-p1', cat: 'v4-param', kind: 'pb', level: 3, time: 25, title: 'Trouver a, b, c, puis une fonction auxiliaire', ref: 'même type que n° 138 p. 163',
      intro: L`**Partie A.** $f(x)=ax^3+bx+c$. Sa courbe passe par $A(-1;-8)$ et $B(0;-4)$, et sa tangente en $A$ a pour équation $y=6x-2$. **Partie B.** $g(x)=\dfrac{x^3-3x+2}{x^2}$ sur $]0;+\infty[$.`,
      qs: [
        { q: L`A. Traduire les trois informations par des égalités, puis trouver $a$, $b$ et $c$.`, ans: [num('a =', '1'), num('b =', '3'), num('c =', '-4')],
          hints: [L`$B\in\mathcal C$ donne $f(0)=-4$. $A\in\mathcal C$ donne $f(-1)=-8$.`, L`La pente de la tangente en $A$ est $6$ : $f'(-1)=6$, avec $f'(x)=3ax^2+b$.`],
          sol: D(L`
          # Le point $B$ donne $c$
          $f(0)=c$, donc $c=-4$.
          # Le point $A$
          $f(-1)=-a-b+c=-8$, donc $-a-b=-4$, soit $a+b=4$.
          # La tangente en $A$
          $f'(x)=3ax^2+b$ et la pente de $y=6x-2$ est $6$ : $f'(-1)=3a+b=6$.
          # Résoudre le système
          On soustrait les deux équations : $(3a+b)-(a+b)=6-4$, donc $2a=2$ et $a=1$. Puis $b=4-1=3$.
          $f(x)=x^3+3x-4$.
          ~ $f(-1)=-1-3-4=-8$ ✓ et $f'(-1)=3+3=6$ ✓
          ? Méthode à retenir : **un point** donne une équation sur $f$, **une tangente** donne une équation sur $f'$. Trois inconnues, trois équations.`) },
        { q: L`A. Variations de $f$, valeur de $f(1)$, puis signe de $f(x)$.`, ans: [choice('f est', [L`strictement croissante sur $\mathbb R$`, L`strictement décroissante sur $\mathbb R$`, 'croissante puis décroissante'], 0), num('f(1) =', '0'), tab('Signe de f(x)', L`-\infty|1|+\infty`, 'sign', '-+', 'f(x)')],
          sol: D(L`
          # Variations
          $f'(x)=3x^2+3$. Un carré est positif, donc $f'(x)\geq3>0$ : $f$ est strictement croissante sur $\mathbb R$.
          # Signe
          $f(1)=1+3-4=0$. Comme $f$ est croissante : avant 1, $f(x)<f(1)=0$ ; après 1, $f(x)>0$.
          ${TV(L`-\infty|1|+\infty`, [[L`f'(x)`, '+ | +'], ['var', 'f', '~u~0~u~'], ['f(x)', '- 0 +']])}
          ! Ne confonds pas le signe de $f'$ (toujours $+$) et le signe de $f$ ($-$ puis $+$).`) },
        { q: L`B. Montrer que $g'(x)=\dfrac{f(x)}{x^3}$.`, ans: [fn('(x^3+3x-4)/x^3', "g'(x) =", [0.4, 5])],
          hints: [L`Numérateur : $(3x^2-3)x^2-(x^3-3x+2)\times2x$. Mets $x$ en facteur avant de simplifier.`],
          sol: D(L`
          # Dériver le quotient
          $u=x^3-3x+2$, $u'=3x^2-3$ ; $v=x^2$, $v'=2x$.
          $g'(x)=\dfrac{(3x^2-3)x^2-(x^3-3x+2)\times2x}{x^4}$.
          # Factoriser par $x$, puis simplifier
          $=\dfrac{x\left[(3x^2-3)x-2(x^3-3x+2)\right]}{x^4}=\dfrac{3x^3-3x-2x^3+6x-4}{x^3}=\dfrac{x^3+3x-4}{x^3}$.
          On reconnaît $f(x)$ au numérateur : $g'(x)=\dfrac{f(x)}{x^3}$.`) },
        { q: L`B. Tableau de variations et minimum de $g$.`, ans: [tab('Variations de g', L`0|1|+\infty`, 'var', 'du', 'g', [0]), num('minimum =', '0')],
          sol: D(L`
          # Signe de $g'$ grâce à la partie A
          Pour $x>0$, $x^3>0$ : $g'(x)$ a le signe de $f(x)$, négatif sur $]0;1[$, positif sur $]1;+\infty[$.
          ${TV(L`0|1|+\infty`, [['f(x)', '. - 0 + .'], ['x^3', '0 + | + .'], [L`g'(x)`, 'B - 0 + .'], ['var', 'g', 'B~d~0~u~']])}
          $g(1)=\dfrac{1-3+2}{1}=0$ : minimum 0, donc $g(x)\geq0$ sur $]0;+\infty[$.
          ? La partie A n'était pas là par hasard : dans un problème, demande-toi toujours « à quoi sert le résultat précédent ? ».`) },
        { q: L`B. En quel point la tangente à la courbe de $g$ est-elle parallèle à la droite $y=x+7$ ?`, ans: [num('abscisse =', '4/3'), num('ordonnée =', '5/24')],
          hints: [L`Parallèles = même coefficient directeur : résous $g'(x)=1$.`],
          sol: D(L`
          # Traduire « parallèle »
          Même coefficient directeur : $g'(x)=1\iff\dfrac{x^3+3x-4}{x^3}=1\iff x^3+3x-4=x^3\iff3x=4\iff x=\dfrac43$.
          # Ordonnée du point
          Numérateur : $\left(\dfrac43\right)^3-3\times\dfrac43+2=\dfrac{64}{27}-4+2=\dfrac{64}{27}-\dfrac{54}{27}=\dfrac{10}{27}$.
          Dénominateur : $\left(\dfrac43\right)^2=\dfrac{16}9$. Donc $g\left(\dfrac43\right)=\dfrac{10}{27}\times\dfrac9{16}=\dfrac{10}{48}=\dfrac5{24}$.`) },
      ],
    },
    {
      id: 'v4-p2', cat: 'v4-param', kind: 'pb', level: 3, time: 18, title: 'Combien de solutions selon m ?', ref: 'type classique de DS, avec paramètre',
      intro: L`$f(x)=x^3-12x$ sur $\mathbb R$. Pour un réel $m$, on cherche le nombre de solutions de l'équation $f(x)=m$.` +
        FIG({ v: [-5, 5, -24, 24], gy: 4, ny: 8, h: 260, f: [{ e: 'x^3-12x', c: '#0f766e' }], l: [[-5, 16, 5, 16, '#ea580c', 1], [-5, -16, 5, -16, '#ea580c', 1]], p: [[-2, 16], [2, -16]], alt: 'Courbe de x^3-12x avec ses deux tangentes horizontales' }),
      qs: [
        { q: L`Dresser le tableau de variations de $f$ et donner ses extremums locaux.`, ans: [tab('Variations de f', L`-\infty|-2|2|+\infty`, 'var', 'udu'), num('max local =', '16'), num('min local =', '-16')],
          sol: D(L`
          # Dériver
          $f'(x)=3x^2-12=3(x-2)(x+2)$, positif à l'extérieur de $-2$ et $2$.
          ${TV(L`-\infty|-2|2|+\infty`, [[L`f'(x)`, '+ 0 - 0 +'], ['var', 'f', '~u~16~d~-16~u~']])}
          $f(-2)=-8+24=16$ et $f(2)=8-24=-16$.`) },
        { q: L`Nombre de solutions de $f(x)=m$ pour $m=0$, $m=16$ et $m=20$.`, ans: [num('m = 0 :', '3'), num('m = 16 :', '2'), num('m = 20 :', '1')],
          hints: [L`Trace la droite horizontale $y=m$ et compte les points communs avec la courbe.`],
          sol: D(L`
          # Lire avec la droite $y=m$
          • $m=0$ : la droite est entre $-16$ et $16$, elle coupe chacune des trois branches : **3** solutions.
          • $m=16$ : elle touche le sommet en $x=-2$ et recoupe la dernière branche : **2** solutions.
          • $m=20$ : elle passe au-dessus de la bosse, seule la dernière branche l'atteint : **1** solution.
          ? Sur chaque branche, $f$ est strictement monotone : elle prend chaque valeur au plus une fois. On compte donc les branches concernées.`) },
        { q: L`Pour quelles valeurs de $m$ l'équation a-t-elle exactement 3 solutions ?`, ans: [choice('', [L`$-16<m<16$`, L`$-16\leq m\leq16$`, L`$m>16$ ou $m<-16$`, L`$m=16$ ou $m=-16$`], 0)],
          sol: D(L`
          # Faire bouger la droite
          • $m<-16$ ou $m>16$ : 1 solution. • $m=-16$ ou $m=16$ : 2 solutions. • $-16<m<16$ : **3 solutions**.
          ! Les inégalités sont **strictes** : pour $m=\pm16$, deux solutions se confondent.`) },
        { q: L`Résoudre exactement $f(x)=0$, puis $f(x)=16$ (en admettant que $x^3-12x-16=(x+2)^2(x-4)$).`, ans: [set('f(x) = 0 : x ∈', ['0', '2sqrt(3)', '-2sqrt(3)']), set('f(x) = 16 : x ∈', ['-2', '4'])],
          sol: D(L`
          # $f(x)=0$ : factoriser par $x$
          $x^3-12x=x(x^2-12)=0\iff x=0$ ou $x^2=12\iff x=0$, $x=2\sqrt3$ ou $x=-2\sqrt3$ (car $\sqrt{12}=\sqrt{4\times3}=2\sqrt3$).
          # $f(x)=16$
          $x^3-12x-16=0\iff(x+2)^2(x-4)=0\iff x=-2$ ou $x=4$.
          ~ On retrouve bien 3 solutions pour $m=0$ et 2 pour $m=16$ ✓
          ! Dans $x(x^2-12)=0$, ne divise jamais par $x$ : tu perdrais la solution 0.`) },
      ],
    },
    {
      id: 'v4-p3', cat: 'v4-param', kind: 'pb', level: 3, time: 18, title: 'Retrouver f à partir de son tableau', ref: 'même type que le DS, paramètres et extremum',
      intro: L`$f(x)=\dfrac{ax+b}{x^2+3}$ sur $\mathbb R$. On sait que $f$ admet un **maximum égal à 1, atteint en $x=1$**.`,
      qs: [
        { q: L`Exprimer $f'(x)$ en fonction de $a$, $b$ et $x$.`, ans: [ex('(-a x^2-2b x+3a)/(x^2+3)^2', "f'(x) =", { x: [-3, 3], a: [-3, 3], b: [-3, 3] })],
          hints: [L`$a$ et $b$ sont des nombres : la dérivée de $ax+b$ est $a$.`],
          sol: D(L`
          # Quotient
          $u=ax+b$, $u'=a$ ; $v=x^2+3$, $v'=2x$.
          $f'(x)=\dfrac{a(x^2+3)-(ax+b)\times2x}{(x^2+3)^2}=\dfrac{ax^2+3a-2ax^2-2bx}{(x^2+3)^2}=\dfrac{-ax^2-2bx+3a}{(x^2+3)^2}$.`) },
        { q: L`Traduire l'énoncé par deux équations et trouver $a$ et $b$.`, ans: [num('a =', '2'), num('b =', '2')],
          hints: [L`« Vaut 1 en $x=1$ » : $f(1)=1$. « Extremum en 1 » : $f'(1)=0$.`],
          sol: D(L`
          # La valeur
          $f(1)=\dfrac{a+b}{4}=1\iff a+b=4$.
          # L'extremum
          $f'(1)=0$ : le numérateur est nul, $-a-2b+3a=0\iff2a=2b\iff a=b$.
          # Conclure
          $a+a=4$, donc $a=2$ et $b=2$ : $f(x)=\dfrac{2x+2}{x^2+3}$.
          ! « Extremum égal à 1 en $x=1$ » contient **deux** informations : une sur $f$, une sur $f'$.`) },
        { q: L`Vérifier en dressant le tableau complet de $f$ et donner son minimum.`, ans: [fn('-2(x-1)(x+3)/(x^2+3)^2', "f'(x) ="), tab('Variations de f', L`-\infty|-3|1|+\infty`, 'var', 'dud'), num('minimum =', '-1/3')],
          sol: D(L`
          # Remplacer $a$ et $b$
          $f'(x)=\dfrac{-2x^2-4x+6}{(x^2+3)^2}=\dfrac{-2(x^2+2x-3)}{(x^2+3)^2}=\dfrac{-2(x-1)(x+3)}{(x^2+3)^2}$.
          # Signe : $-2<0$, négatif à l'extérieur des racines
          ${TV(L`-\infty|-3|1|+\infty`, [[L`f'(x)`, '- 0 + 0 -'], ['var', 'f', L`~d~-\frac13~u~1~d~`]])}
          $f(-3)=\dfrac{-6+2}{9+3}=-\dfrac4{12}=-\dfrac13$.
          ? Cette vérification est **obligatoire** : $f'(1)=0$ ne prouve pas qu'il y a un extremum. Ici $f'$ passe de $+$ à $-$ en 1 : c'est bien un maximum.`) },
        { q: L`Pour quelles valeurs de $x$ a-t-on $f(x)\geq0$ ?`, ans: [choice('', [L`$x\geq-1$`, L`$x\geq1$`, L`$-3\leq x\leq1$`, L`$x\leq-1$`], 0)],
          sol: D(L`
          # Signe du quotient
          $x^2+3>0$, donc $f(x)$ a le signe de $2x+2$, positif ou nul quand $x\geq-1$.`) },
      ],
    },

    // ================================================================== OPTIMISATION
    {
      id: 'v4-o4', cat: 'v4-optim', kind: 'pb', level: 3, time: 22, title: 'Deux triangles dans un carré', ref: 'même type que n° 140 p. 164',
      intro: L`$ABCD$ est un carré de côté 6. $M$ est un point de $[AB]$, $AM=x$ avec $x\in[0;6]$. Les droites $(DM)$ et $(AC)$ se coupent en $P$. On cherche $x$ pour que la somme $f(x)$ des aires des triangles $AMP$ et $CDP$ soit minimale.` +
        GEO(205, 195, L`<rect x="30" y="25" width="140" height="140" fill="#fff" stroke="#344054" stroke-width="1.7"/><polygon points="30,165 93,165 73.4,121.6" fill="#fde3cf" stroke="#c2410c" stroke-width="1.6"/><polygon points="30,25 170,25 73.4,121.6" fill="#ccebe5" stroke="#0f766e" stroke-width="1.6"/><path d="M73.4 165V25" stroke="#475467" stroke-dasharray="4 4"/>
          <text x="14" y="180" class="fp">A</text><text x="174" y="180" class="fp">B</text><text x="174" y="22" class="fp">C</text><text x="14" y="22" class="fp">D</text><text x="89" y="181" class="fp">M</text><text x="82" y="130" class="fp">P</text><text x="52" y="179" class="fp" fill="#c2410c">x</text><text x="58" y="150" class="fp" fill="#475467">h</text><text x="80" y="78" class="fp" fill="#475467">k</text>`),
      qs: [
        { q: L`On note $h$ et $k$ les hauteurs issues de $P$ dans $AMP$ et $CDP$. Les triangles sont semblables : $\dfrac hk=\dfrac x6$, et $h+k=6$. Exprimer $k$ puis $h$ en fonction de $x$.`, ans: [fn('36/(x+6)', 'k =', [0, 6]), fn('6x/(x+6)', 'h =', [0, 6])],
          hints: [L`De $\dfrac hk=\dfrac x6$ on tire $h=\dfrac{xk}6$. Remplace dans $h+k=6$.`],
          sol: D(L`
          # Pourquoi $\frac hk=\frac x6$ ?
          $(AM)$ et $(DC)$ sont parallèles : d'après Thalès, les triangles $AMP$ et $CDP$ ont la même forme, et toutes les longueurs sont dans le rapport $\dfrac{AM}{CD}=\dfrac x6$, hauteurs comprises.
          # Résoudre
          $h=\dfrac{xk}6$, donc $\dfrac{xk}6+k=6$, soit $k\times\dfrac{x+6}6=6$ et $k=\dfrac{36}{x+6}$.
          Puis $h=\dfrac x6\times\dfrac{36}{x+6}=\dfrac{6x}{x+6}$.
          ~ $h+k=\dfrac{6x+36}{x+6}=\dfrac{6(x+6)}{x+6}=6$ ✓`) },
        { q: L`Montrer que $f(x)=\dfrac{3(x^2+36)}{x+6}$.`, ans: [fn('3(x^2+36)/(x+6)', 'f(x) =', [0, 6])],
          sol: D(L`
          # Aire d'un triangle : base × hauteur ÷ 2
          Aire de $AMP=\dfrac{x\times h}2=\dfrac{x}{2}\times\dfrac{6x}{x+6}=\dfrac{3x^2}{x+6}$.
          Aire de $CDP=\dfrac{6\times k}2=3\times\dfrac{36}{x+6}=\dfrac{108}{x+6}$.
          # Additionner
          $f(x)=\dfrac{3x^2+108}{x+6}=\dfrac{3(x^2+36)}{x+6}$.`) },
        { q: L`Calculer $f'(x)$.`, ans: [fx('3(x^2+12x-36)/(x+6)^2', [0, 6])],
          sol: D(L`
          # Garder le 3 en facteur
          $f=3\times\dfrac uv$ avec $u=x^2+36$, $u'=2x$, $v=x+6$, $v'=1$.
          $f'(x)=3\times\dfrac{2x(x+6)-(x^2+36)}{(x+6)^2}=3\times\dfrac{2x^2+12x-x^2-36}{(x+6)^2}=\dfrac{3(x^2+12x-36)}{(x+6)^2}$.`) },
        { q: L`Pour quelle valeur exacte de $x$ la somme est-elle minimale ? Dresser le tableau.`, ans: [num('x =', '6sqrt(2)-6'), tab('Variations de f', L`0|6\sqrt2-6|6`, 'var', 'du')],
          hints: [L`$\Delta=12^2+4\times36=288=144\times2$, donc $\sqrt\Delta=12\sqrt2$.`],
          sol: D(L`
          # Racines de $x^2+12x-36$
          $\Delta=144+144=288$, $\sqrt{288}=\sqrt{144\times2}=12\sqrt2$.
          $x_1=\dfrac{-12-12\sqrt2}2=-6-6\sqrt2<0$ (hors de $[0;6]$) et $x_2=\dfrac{-12+12\sqrt2}2=-6+6\sqrt2\approx2{,}49$.
          # Signe
          $a=1>0$ : négatif entre les racines, donc sur $[0;x_2[$, positif ensuite.
          ${TV(L`0|6\sqrt2-6|6`, [[L`f'(x)`, '- 0 +'], ['var', 'f', L`18~d~36\sqrt2-36~u~18`]])}
          ! Vérifie toujours si les racines sont dans l'intervalle de l'énoncé : ici, une seule compte.`) },
        { q: L`Valeur minimale exacte de la somme des aires.`, ans: [num('minimum =', '36sqrt(2)-36')],
          hints: [L`Astuce : pour $x=x_2$, $x^2+12x-36=0$, donc $x^2=36-12x$. Et $x+6=6\sqrt2$.`],
          sol: D(L`
          # Utiliser l'équation pour simplifier
          $x_2$ vérifie $x^2=36-12x$, donc $x^2+36=72-12x$. Avec $x=6\sqrt2-6$ : $72-72\sqrt2+72=144-72\sqrt2$.
          # Remplacer
          $f(x_2)=\dfrac{3(144-72\sqrt2)}{6\sqrt2}=\dfrac{144-72\sqrt2}{2\sqrt2}=\dfrac{72}{\sqrt2}-36=36\sqrt2-36\approx14{,}9$.
          ~ C'est bien plus petit que les valeurs aux bornes $f(0)=f(6)=18$ ✓`) },
      ],
    },
    {
      id: 'v4-o5', cat: 'v4-optim', kind: 'pb', level: 2, time: 15, title: 'La poutre la plus résistante', ref: 'même type que n° 141 p. 164',
      intro: L`On taille une poutre à section rectangulaire dans un tronc cylindrique de 6 dm de diamètre. La résistance de la poutre est proportionnelle à $L\times H^2$, où $L$ est la largeur et $H$ la hauteur de la section.` +
        GEO(195, 185, L`<circle cx="97" cy="90" r="75" fill="#f5e3cb" stroke="#92612b" stroke-width="2"/><rect x="53.7" y="28.8" width="86.6" height="122.4" fill="#fff" stroke="#0f766e" stroke-width="2"/><path d="M53.7 151.2L140.3 28.8" stroke="#c2410c" stroke-width="1.6" stroke-dasharray="5 4"/><text x="92" y="166" class="fp">L</text><text x="145" y="94" class="fp">H</text><text x="74" y="84" class="fp" fill="#c2410c">6</text>`),
      qs: [
        { q: L`Exprimer $H^2$ en fonction de $L$, puis $R(x)=L\times H^2$ avec $x=L$.`, ans: [ex('36-L^2', 'H² =', { L: [0.2, 5.8] }), fn('x(36-x^2)', 'R(x) =', [0.2, 5.8])],
          hints: [L`Les sommets du rectangle sont sur le cercle : sa diagonale est un diamètre. Pense à Pythagore.`],
          sol: D(L`
          # Pythagore dans la section
          La diagonale du rectangle mesure 6 : $L^2+H^2=6^2=36$, donc $H^2=36-L^2$.
          # Une seule variable
          $R(x)=x(36-x^2)=36x-x^3$, avec $x\in]0;6[$.
          ? On garde $H^2$ sans calculer $H$ : la résistance utilise $H^2$, donc on évite une racine carrée.`) },
        { q: L`Étudier $R$ sur $]0;6[$ : largeur et hauteur de la poutre la plus résistante.`, ans: [fn('36-3x^2', "R'(x) ="), num('L (dm) =', '2sqrt(3)'), num('H (dm) =', '2sqrt(6)')],
          sol: D(L`
          # Dériver
          $R'(x)=36-3x^2=3(12-x^2)=3(2\sqrt3-x)(2\sqrt3+x)$.
          # Signe sur $]0;6[$
          ${TV(L`0|2\sqrt3|6`, [[L`R'(x)`, '+ 0 -'], ['var', 'R', L`0~u~48\sqrt3~d~0`]])}
          # Dimensions
          $L=2\sqrt3\approx3{,}46$ dm. $H^2=36-12=24$, donc $H=\sqrt{24}=2\sqrt6\approx4{,}90$ dm.`) },
        { q: L`Valeur maximale de $R$, et rapport $\dfrac HL$.`, ans: [num('R max =', '48sqrt(3)'), num('H / L =', 'sqrt(2)')],
          sol: D(L`
          # Maximum
          $R(2\sqrt3)=2\sqrt3\times24=48\sqrt3$.
          # Rapport
          $\dfrac HL=\dfrac{2\sqrt6}{2\sqrt3}=\sqrt{\dfrac63}=\sqrt2$.
          ~ C'est la règle des charpentiers : une bonne poutre est environ 1,4 fois plus haute que large.`) },
      ],
    },
    {
      id: 'v4-o6', cat: 'v4-optim', kind: 'pb', level: 2, time: 18, title: 'Un emballage économique', ref: 'même type que n° 142 p. 164',
      intro: L`Une boîte fermée est un pavé droit de largeur $x$, de longueur $3x$ et de hauteur $y$ (en dm), avec $x\in[1;4]$. Son volume est de 36 dm³. On veut utiliser le moins de carton possible.` +
        GEO(230, 130, L`<polygon points="20,60 155,60 200,25 65,25" fill="#e6f4f1" stroke="#0f766e" stroke-width="1.7"/><polygon points="20,60 155,60 155,110 20,110" fill="#fff" stroke="#0f766e" stroke-width="1.7"/><polygon points="155,60 200,25 200,75 155,110" fill="#ccebe5" stroke="#0f766e" stroke-width="1.7"/><text x="78" y="126" class="fp">3x</text><text x="184" y="102" class="fp">x</text><text x="205" y="54" class="fp">y</text>`),
      qs: [
        { q: L`Exprimer $y$ en fonction de $x$.`, ans: [fn('12/x^2', 'y =', [1, 4])],
          sol: D(L`
          # Utiliser le volume
          $V=x\times3x\times y=3x^2y=36$, donc $y=\dfrac{36}{3x^2}=\dfrac{12}{x^2}$.
          ? Deux inconnues $x$ et $y$, mais une contrainte (le volume) : elle sert à **éliminer** $y$. C'est la première étape de tout problème d'optimisation.`) },
        { q: L`Montrer que la surface de carton est $S(x)=6x^2+\dfrac{96}x$.`, ans: [fn('6x^2+96/x', 'S(x) =', [1, 4])],
          hints: [L`Six faces : 2 de $x\times3x$, 2 de $x\times y$, 2 de $3x\times y$.`],
          sol: D(L`
          # Compter les six faces
          • dessus et dessous : $2\times3x^2=6x^2$ • petits côtés : $2\times xy$ • grands côtés : $2\times3xy=6xy$.
          $S=6x^2+8xy$.
          # Remplacer $y$
          $8x\times\dfrac{12}{x^2}=\dfrac{96}{x}$, donc $S(x)=6x^2+\dfrac{96}x$.`) },
        { q: L`Montrer que $S'(x)=\dfrac{12(x-2)(x^2+2x+4)}{x^2}$.`, ans: [fn('12(x-2)(x^2+2x+4)/x^2', "S'(x) =", [1, 4])],
          sol: D(L`
          # Dériver
          $S'(x)=12x-\dfrac{96}{x^2}=\dfrac{12x^3-96}{x^2}=\dfrac{12(x^3-8)}{x^2}$.
          # Vérifier la factorisation
          $(x-2)(x^2+2x+4)=x^3+2x^2+4x-2x^2-4x-8=x^3-8$ ✓
          ? Les termes en $x^2$ et en $x$ se compensent : c'est l'identité $a^3-b^3=(a-b)(a^2+ab+b^2)$.`) },
        { q: L`Signe de $x^2+2x+4$, tableau de $S$ sur $[1;4]$, dimensions et surface minimale.`, ans: [choice(L`$x^2+2x+4$ est`, ['toujours strictement positif', 'négatif entre ses racines', 'nul en 2'], 0), tab('Variations de S', '1|2|4', 'var', 'du', 'S'), num('x =', '2'), num('y =', '3'), num('S min (dm²) =', '72')],
          sol: D(L`
          # Le trinôme
          $\Delta=2^2-4\times4=4-16=-12<0$ et $a=1>0$ : $x^2+2x+4>0$ pour tout $x$.
          # Signe de $S'$
          $S'(x)$ a donc le signe de $x-2$.
          ${TV('1|2|4', [['x-2', '- 0 +'], ['x^2+2x+4', '+ | +'], [L`S'(x)`, '- 0 +'], ['var', 'S', '102~d~72~u~120']])}
          # Conclure
          $S(2)=24+48=72$ et $y=\dfrac{12}4=3$.
          > « La boîte la plus économique mesure 2 dm sur 6 dm sur 3 dm ; elle demande 72 dm² de carton. »
          ~ Volume : $2\times6\times3=36$ ✓`) },
      ],
    },
    {
      id: 'v4-o7', cat: 'v4-optim', kind: 'pb', level: 3, time: 20, title: 'Le câble le moins cher', ref: 'type classique, dérivée avec racine carrée',
      intro: L`Une île $I$ est à 3 km d'une côte rectiligne, en face du point $H$. On la relie par un câble à une ville $V$ située sur la côte, à 10 km de $H$. Le câble coûte 5 milliers d'euros par km en mer et 4 milliers par km sur terre. Il arrive sur la côte en $P$, avec $HP=x$ et $x\in[0;10]$.` +
        GEO(290, 130, L`<rect x="0" y="0" width="290" height="92" fill="#e0f2fe"/><rect x="0" y="92" width="290" height="38" fill="#fef3c7"/><path d="M30 92H270" stroke="#344054" stroke-width="1.8"/><path d="M30 20V92" stroke="#667085" stroke-dasharray="4 4"/><path d="M30 20L126 92" stroke="#0369a1" stroke-width="2.6"/><path d="M126 92H270" stroke="#c2410c" stroke-width="2.6"/><circle cx="30" cy="20" r="4"/><circle cx="126" cy="92" r="4"/><circle cx="270" cy="92" r="4"/><text x="38" y="20" class="fp">I</text><text x="24" y="110" class="fp">H</text><text x="122" y="110" class="fp">P</text><text x="265" y="110" class="fp">V</text><text x="14" y="62" class="fp">3</text><text x="74" y="108" class="fp">x</text><text x="180" y="110" class="fp" fill="#c2410c">10 − x</text>`),
      qs: [
        { q: L`Exprimer $IP$, puis le coût total $C(x)$ en milliers d'euros.`, ans: [fn('sqrt(x^2+9)', 'IP =', [0, 10]), fn('5sqrt(x^2+9)+4(10-x)', 'C(x) =', [0, 10])],
          sol: D(L`
          # Pythagore dans le triangle $IHP$
          $IP^2=IH^2+HP^2=9+x^2$, donc $IP=\sqrt{x^2+9}$ (une longueur est positive).
          # Coût = longueur × prix au km
          En mer : $5\sqrt{x^2+9}$. Sur terre : $PV=10-x$, donc $4(10-x)$.
          $C(x)=5\sqrt{x^2+9}+4(10-x)$.
          ! $\sqrt{x^2+9}$ n'est **pas** égal à $x+3$.`) },
        { q: L`On admet que $(\sqrt u)'=\dfrac{u'}{2\sqrt u}$. Montrer que $C'(x)=\dfrac{5x-4\sqrt{x^2+9}}{\sqrt{x^2+9}}$.`, ans: [fn('(5x-4sqrt(x^2+9))/sqrt(x^2+9)', "C'(x) =", [0, 10])],
          sol: D(L`
          # Dériver la racine
          $u=x^2+9$, $u'=2x$ : $(\sqrt{x^2+9})'=\dfrac{2x}{2\sqrt{x^2+9}}=\dfrac x{\sqrt{x^2+9}}$.
          # Assembler
          $C'(x)=\dfrac{5x}{\sqrt{x^2+9}}-4=\dfrac{5x-4\sqrt{x^2+9}}{\sqrt{x^2+9}}$.`) },
        { q: L`Pour $x\geq0$, résoudre $5x>4\sqrt{x^2+9}$. En déduire $x$ qui rend le coût minimal et le coût minimal.`, ans: [choice('Solutions', [L`$x>4$`, L`$x>3$`, L`$x>\dfrac{36}5$`, L`$x<4$`], 0), num('x (km) =', '4'), num('coût min (k€) =', '49')],
          hints: [L`Les deux membres sont positifs : on peut comparer leurs **carrés**.`],
          sol: D(L`
          # Élever au carré (les deux membres sont positifs)
          $5x>4\sqrt{x^2+9}\iff25x^2>16(x^2+9)\iff9x^2>144\iff x^2>16\iff x>4$ (car $x\geq0$).
          # Tableau
          ${TV('0|4|10', [[L`C'(x)`, '- 0 +'], ['var', 'C', L`55~d~49~u~5\sqrt{109}`]])}
          # Coût minimal
          $C(4)=5\sqrt{16+9}+4\times6=5\times5+24=49$, soit 49 000 €.
          ? On peut élever au carré une inégalité seulement si les deux membres sont positifs, car la fonction carré est croissante sur $[0;+\infty[$.`) },
        { q: L`Quelle solution coûte le moins cher ?`, ans: [choice('', [L`Passer par $P$ à 4 km de $H$`, L`Aller tout droit de $I$ à $V$ en mer`, L`Aller en $H$, puis longer la côte`], 0)],
          sol: D(L`
          # Comparer avec les bornes
          • $x=0$ (passer par $H$) : $15+40=55$. • $x=10$ (tout droit) : $5\sqrt{109}$, et $\sqrt{109}>10$ donc plus de 50.
          Le minimum $49$ est bien plus petit que les deux.`) },
      ],
    },

    // ================================================================== ÉCONOMIE, SVT, PHYSIQUE
    {
      id: 'v4-c1', cat: 'v4-conc', kind: 'pb', calc: true, level: 2, time: 22, title: 'Courbe de Lorenz : répartition des salaires', ref: 'même type que n° 145 p. 165',
      intro: L`Dans une entreprise, on classe les salariés du moins payé au mieux payé. Pour $x\in[0;1]$, $f(x)$ est la part de la masse salariale reçue par la proportion $x$ des salariés **les moins payés**. On modélise : $f(x)=\dfrac{x^2(x+1)}2$. Par exemple $f(0{,}4)$ est la part reçue par les 40 % les moins payés.`,
      qs: [
        { q: L`Vérifier que $f(0)=0$ et $f(1)=1$, calculer $f'(x)$ et donner le sens de variation de $f$ sur $[0;1]$.`, ans: [fx('(3x^2+2x)/2', [0, 1]), choice('Sur [0;1], f est', ['croissante', 'décroissante', 'décroissante puis croissante'], 0)],
          sol: D(L`
          # Bornes
          $f(0)=0$ : 0 % des salariés reçoivent 0 %. $f(1)=\dfrac{1\times2}2=1$ : tous les salariés reçoivent tout ✓
          # Dériver
          $f(x)=\dfrac12(x^3+x^2)$, donc $f'(x)=\dfrac12(3x^2+2x)=\dfrac{x(3x+2)}2$.
          # Signe sur $[0;1]$
          $x\geq0$ et $3x+2>0$ : $f'(x)\geq0$, $f$ est croissante.
          ~ C'est logique : plus on prend de salariés, plus leur part totale est grande.`) },
        { q: L`Montrer que $f(x)-x=\dfrac{x(x-1)(x+2)}2$ et comparer $f(x)$ et $x$.`, ans: [fn('x(x-1)(x+2)/2', 'f(x) − x ='), choice('Sur [0;1]', [L`$f(x)\leq x$`, L`$f(x)\geq x$`], 0)],
          sol: D(L`
          # Différence
          $f(x)-x=\dfrac{x^3+x^2-2x}2=\dfrac{x(x^2+x-2)}2$.
          # Factoriser le trinôme
          $\Delta=1+8=9$ ; racines $\dfrac{-1-3}2=-2$ et $\dfrac{-1+3}2=1$ : $x^2+x-2=(x-1)(x+2)$.
          # Signe sur $[0;1]$
          $x\geq0$, $x+2>0$, $x-1\leq0$ : le produit est négatif, donc $f(x)\leq x$.
          ? Interprétation : $y=x$ serait l'**égalité parfaite** (40 % des gens reçoivent 40 % de l'argent). La courbe est toujours en dessous : il y a des inégalités.`) },
        { q: L`Quelle part (en %) reçoivent les 50 % les moins payés ? les 20 % **les mieux** payés ?`, ans: [num('50 % les moins payés (%) :', '18.75'), num('20 % les mieux payés (%) :', '42.4')],
          hints: [L`Les 20 % les mieux payés sont ceux qui restent après les 80 % les moins payés.`],
          sol: D(L`
          # Les 50 % les moins payés
          $f(0{,}5)=\dfrac{0{,}25\times1{,}5}2=0{,}1875$, soit $18{,}75\,\%$.
          # Les 20 % les mieux payés
          Les 80 % les moins payés reçoivent $f(0{,}8)=\dfrac{0{,}64\times1{,}8}2=0{,}576$. Il reste $1-0{,}576=0{,}424$, soit $42{,}4\,\%$.
          ! $f(0{,}2)$ donnerait la part des 20 % les **moins** payés : ce n'est pas la question.`) },
        { q: L`Avec la calculatrice (onglet Tableau), trouver une valeur approchée à $0{,}01$ près de la solution de $f(x)=0{,}6$.`, ans: [num('x ≈', '0.81', 0.013)],
          hints: [L`Tableau de $x^2(x+1)/2$ : début 0,8 et pas 0,01. Cherche où on dépasse 0,6.`],
          sol: D(L`
          # Balayage
          Tableau de valeurs avec un pas de $0{,}01$ : $f(0{,}81)\approx0{,}594$ et $f(0{,}82)\approx0{,}612$.
          $0{,}6$ est entre les deux, et $f$ est croissante : $0{,}81<x<0{,}82$.
          # Interpréter
          Environ 81 % des salariés les moins payés se partagent 60 % de la masse salariale.`) },
        { q: L`Que renvoie ce programme ?` + py('x = 0\nwhile x**2*(x+1)/2 &lt; 0.6:\n    x = x + 0.01\nprint(x)'), ans: [choice('Il affiche environ', ['0,82', '0,81', '0,6', '1'], 0)],
          sol: D(L`
          # Lire la boucle
          Tant que $f(x)<0{,}6$, on avance de $0{,}01$. On s'arrête à la **première** valeur où $f(x)\geq0{,}6$.
          $f(0{,}81)<0{,}6$ : on continue. $f(0{,}82)\geq0{,}6$ : on s'arrête. Il affiche environ $0{,}82$.`) },
      ],
    },
    {
      id: 'v4-c2', cat: 'v4-conc', kind: 'pb', calc: true, level: 3, time: 35, title: 'Coût moyen, coût marginal et bénéfice', ref: 'même type que le TP 2 p. 167',
      intro: L`Une entreprise fabrique $x$ centaines d'objets par jour, $x\in[1;60]$. Le coût total (en centaines d'euros) est $C(x)=0{,}5x^2+4x+200$. Le **coût moyen** est $C_M(x)=\dfrac{C(x)}x$. Le **coût marginal** est le coût d'une unité de plus : $C_m(x)=C(x+1)-C(x)$.` +
        FIG({ v: [0, 60, 0, 70], gx: 10, gy: 10, h: 230, f: [{ e: '0.5x+4+200/x', d: [3, 60], c: '#0f766e' }, { e: 'x+4.5', c: '#c2410c' }], t: [[41, 19, 'coût moyen', '#0f766e'], [33, 56, 'coût marginal', '#c2410c']], alt: 'Courbes du coût moyen et du coût marginal' }),
      qs: [
        { q: L`Exprimer $C_M(x)$ et calculer $C_M'(x)$.`, ans: [fn('0.5x+4+200/x', 'coût moyen =', [1, 60]), fn('(x^2-400)/(2x^2)', 'dérivée du coût moyen =', [1, 60])],
          sol: D(L`
          # Diviser chaque terme par $x$
          $C_M(x)=\dfrac{0{,}5x^2}x+\dfrac{4x}x+\dfrac{200}x=0{,}5x+4+\dfrac{200}x$.
          # Dériver
          $C_M'(x)=0{,}5-\dfrac{200}{x^2}=\dfrac{0{,}5x^2-200}{x^2}=\dfrac{x^2-400}{2x^2}$ (on multiplie en haut et en bas par 2).`) },
        { q: L`Dresser le tableau de $C_M$ sur $[1;60]$. Pour quelle production le coût moyen est-il minimal ?`, ans: [tab('Variations du coût moyen', '1|20|60', 'var', 'du', 'C_M'), num('x =', '20'), num('coût moyen minimal =', '24')],
          sol: D(L`
          # Signe
          $x^2-400=(x-20)(x+20)$ et $x+20>0$ : signe de $x-20$.
          ${TV('1|20|60', [[L`C_M'(x)`, '- 0 +'], ['var', 'C_M', L`204{,}5~d~24~u~\frac{112}3`]])}
          $C_M(20)=10+4+10=24$.
          > « Le coût moyen est minimal pour 20 centaines d'objets ; il vaut alors 24 €  par objet. »
          ? Des centaines d'euros divisées par des centaines d'objets donnent des euros par objet.`) },
        { q: L`Montrer que $C_m(x)=x+4{,}5$ et comparer avec $C'(x)$.`, ans: [fn('x+4.5', 'coût marginal =', [1, 60]), fn('x+4', "C'(x) =", [1, 60])],
          sol: D(L`
          # Développer $C(x+1)$
          $C(x+1)=0{,}5(x^2+2x+1)+4x+4+200=0{,}5x^2+5x+204{,}5$.
          # Soustraire $C(x)$
          $C_m(x)=0{,}5x^2+5x+204{,}5-0{,}5x^2-4x-200=x+4{,}5$.
          # Comparer
          $C'(x)=x+4$ : l'écart n'est que de $0{,}5$. C'est pour ça qu'en économie on remplace souvent le coût marginal par la dérivée du coût.
          ? $C_m(x)=\dfrac{C(x+1)-C(x)}{1}$ est un taux de variation avec $h=1$ : il est proche du nombre dérivé.`) },
        { q: L`Résoudre $C_M(x)=C_m(x)$ (arrondir au dixième), puis $C_M(x)=C'(x)$ (valeur exacte).`, ans: [num('moyen = marginal : x ≈', '19.5', 0.003), num("coût moyen = C' : x =", '20')],
          hints: [L`Multiplie par $x$ : tu obtiens $x^2+x-400=0$.`],
          sol: D(L`
          # Première équation
          $0{,}5x+4+\dfrac{200}x=x+4{,}5\iff\dfrac{200}x=0{,}5x+0{,}5\iff200=0{,}5x^2+0{,}5x\iff x^2+x-400=0$.
          $\Delta=1+1600=1601$, $x=\dfrac{-1+\sqrt{1601}}2\approx19{,}5$ (l'autre racine est négative).
          # Deuxième équation
          $0{,}5x+4+\dfrac{200}x=x+4\iff\dfrac{200}x=0{,}5x\iff x^2=400\iff x=20$.
          ? Résultat célèbre : le coût moyen est minimal là où il est **égal au coût marginal**. En effet $C_M'=\dfrac{xC'-C}{x^2}=0\iff C'=\dfrac Cx$.`) },
        { q: L`Chaque objet est vendu 34 €. Exprimer le bénéfice $B(x)$, puis trouver son maximum.`, ans: [fn('-0.5x^2+30x-200', 'B(x) =', [1, 60]), num('x =', '30'), num('bénéfice max (centaines d\'€) =', '250')],
          sol: D(L`
          # Bénéfice = recette − coût
          $B(x)=34x-(0{,}5x^2+4x+200)=-0{,}5x^2+30x-200$.
          ! La parenthèse change les **trois** signes du coût.
          # Dériver
          $B'(x)=-x+30$, positif avant 30, négatif après.
          ${TV('1|30|60', [[L`B'(x)`, '+ 0 -'], ['var', 'B', '-170{,}5~u~250~d~-200']])}
          $B(30)=-450+900-200=250$, soit 25 000 €.`) },
        { q: L`Que vaut $C'(30)$ ? Interpréter.`, ans: [num("C'(30) =", '34'), choice('', ['Le bénéfice est maximal quand le coût d\'un objet de plus est égal à son prix de vente', 'Le bénéfice est maximal quand le coût moyen est minimal', 'Le bénéfice est maximal quand le coût est nul'], 0)],
          sol: D(L`
          # Calculer
          $C'(30)=30+4=34$ : c'est exactement le prix de vente.
          # Comprendre
          Avant 30, fabriquer un objet de plus coûte moins de 34 € : on y gagne. Après 30, il coûte plus de 34 € : on y perd.
          ! Le bénéfice maximal (30) n'est pas atteint au coût moyen minimal (20).`) },
        { q: L`Pour quelles productions (nombres **entiers** de centaines) l'entreprise est-elle bénéficiaire ?`, ans: [num('de x =', '8'), num('à x =', '52')],
          sol: D(L`
          # Résoudre $B(x)\geq0$
          $-0{,}5x^2+30x-200=0\iff x^2-60x+400=0$ (on multiplie par $-2$).
          $\Delta=3600-1600=2000$ ; $x_1=\dfrac{60-\sqrt{2000}}2\approx7{,}64$ et $x_2\approx52{,}36$.
          $B$ est positif entre ses racines ($a=-0{,}5<0$) : les entiers de **8 à 52**.`) },
      ],
    },
    {
      id: 'v4-c3', cat: 'v4-conc', kind: 'pb', level: 2, time: 15, title: 'Concentration d\'un médicament', ref: 'type bac, contexte SVT',
      intro: L`$t$ heures après la prise d'un médicament, sa concentration dans le sang (en mg/L) est $C(t)=\dfrac{20t}{t^2+4}$, pour $t\in[0;12]$.`,
      qs: [
        { q: L`Calculer $C'(t)$.`, ans: [ex('20(4-t^2)/(t^2+4)^2', "C'(t) =", { t: [0, 12] })],
          sol: D(L`
          # Quotient, la variable s'appelle $t$
          $u=20t$, $u'=20$ ; $v=t^2+4$, $v'=2t$.
          $C'(t)=\dfrac{20(t^2+4)-20t\times2t}{(t^2+4)^2}=\dfrac{20t^2+80-40t^2}{(t^2+4)^2}=\dfrac{80-20t^2}{(t^2+4)^2}=\dfrac{20(4-t^2)}{(t^2+4)^2}$.`) },
        { q: L`Au bout de combien de temps la concentration est-elle maximale ? Que vaut-elle ?`, ans: [num('t (h) =', '2'), num('maximum (mg/L) =', '5')],
          sol: D(L`
          # Signe sur $[0;12]$
          $4-t^2=(2-t)(2+t)$ et $2+t>0$ : signe de $2-t$.
          ${TV('0|2|12', [['2-t', '+ 0 -'], [L`C'(t)`, '+ 0 -'], ['var', 'C', L`0~u~5~d~\frac{60}{37}`]])}
          $C(2)=\dfrac{40}{8}=5$ mg/L.`) },
        { q: L`Le médicament est efficace quand $C(t)\geq4$. Pendant combien de temps est-il efficace ?`, ans: [num('de t =', '1'), num('à t =', '4'), num('durée (h) =', '3')],
          hints: [L`$t^2+4>0$ : multiplie les deux membres, puis tout à gauche.`],
          sol: D(L`
          # Se ramener à un trinôme
          $\dfrac{20t}{t^2+4}\geq4\iff20t\geq4t^2+16\iff0\geq4t^2-20t+16\iff t^2-5t+4\leq0$.
          ? On peut multiplier par $t^2+4$ sans changer le sens, car c'est un nombre strictement positif.
          # Résoudre
          $\Delta=25-16=9$ ; racines $\dfrac{5-3}2=1$ et $\dfrac{5+3}2=4$. $a=1>0$ : négatif **entre** les racines.
          $C(t)\geq4\iff1\leq t\leq4$. Durée : $4-1=3$ heures.`) },
        { q: L`Calculer $C'(4)$ et l'interpréter.`, ans: [num("C'(4) =", '-0.6'), choice('À t = 4 h, la concentration', ['baisse d\'environ 0,6 mg/L par heure', 'vaut −0,6 mg/L', 'augmente de 0,6 mg/L par heure'], 0)],
          sol: D(L`
          # Calculer
          $C'(4)=\dfrac{20(4-16)}{(16+4)^2}=\dfrac{-240}{400}=-0{,}6$.
          # Interpréter
          $C'(t)$ est une **vitesse de variation**, en mg/L par heure. Négative : la concentration baisse, d'environ $0{,}6$ mg/L par heure à cet instant.
          ! $C'(4)$ n'est pas la concentration, qui vaut $C(4)=\dfrac{80}{20}=4$ mg/L.`) },
      ],
    },

    // ================================================================== SYNTHÈSE ET PROBLÈMES TRANSVERSAUX
    {
      id: 'v4-s3', cat: 'v4-synth', kind: 'pb', level: 3, time: 22, title: 'Lecture, calcul, puis f devient une dérivée', ref: 'même type que n° 139 p. 163',
      intro: L`Voici la courbe de $f(x)=\dfrac{4-4x}{x^2+8}$ sur $\mathbb R$. Les tangentes aux points d'abscisses $-2$ et $4$ sont horizontales.` +
        FIG({ v: [-9, 11, -1, 1.5], gx: 1, nx: 2, gy: 0.5, h: 180, f: [{ e: '(4-4x)/(x^2+8)', c: '#0f766e' }], p: [[-2, 1], [1, 0], [4, -0.5]], alt: 'Courbe de f : maximum 1 en -2, passe par (1;0), minimum -1/2 en 4' }),
      qs: [
        { q: L`**Par lecture** : $f(1)$, $f'(-2)$, $f'(4)$, et signe de $f(x)$.`, ans: [num('f(1) =', '0'), num("f'(-2) =", '0'), num("f'(4) =", '0'), tab('Signe de f(x)', L`-\infty|1|+\infty`, 'sign', '+-', 'f(x)')],
          sol: D(L`
          # Lire une image et des pentes
          La courbe coupe l'axe des abscisses en 1 : $f(1)=0$. Tangentes horizontales en $-2$ et $4$ : $f'(-2)=f'(4)=0$.
          # Signe de $f$
          La courbe est au-dessus de l'axe avant 1, en dessous après : $f(x)>0$ sur $]-\infty;1[$, $f(x)<0$ sur $]1;+\infty[$.`) },
        { q: L`**Par le calcul** : montrer que $f'(x)=\dfrac{4(x-4)(x+2)}{(x^2+8)^2}$.`, ans: [fx('4(x-4)(x+2)/(x^2+8)^2')],
          sol: D(L`
          # Quotient
          $u=4-4x$, $u'=-4$ ; $v=x^2+8$, $v'=2x$.
          $u'v-uv'=-4(x^2+8)-(4-4x)\times2x=-4x^2-32-8x+8x^2=4x^2-8x-32$.
          # Factoriser
          $4(x^2-2x-8)$, $\Delta=4+32=36$, racines $\dfrac{2-6}2=-2$ et $\dfrac{2+6}2=4$ : $4(x-4)(x+2)$.
          ~ On retrouve les deux tangentes horizontales lues sur le graphique ✓`) },
        { q: L`Tableau de variations et extremums.`, ans: [tab('Variations de f', L`-\infty|-2|4|+\infty`, 'var', 'udu'), num('maximum local =', '1'), num('minimum local =', '-1/2')],
          sol: D(L`
          # Tableau
          ${TV(L`-\infty|-2|4|+\infty`, [['x-4', '- | - 0 +'], ['x+2', '- 0 + | +'], [L`f'(x)`, '+ 0 - 0 +'], ['var', 'f', L`~u~1~d~-\frac12~u~`]])}
          $f(-2)=\dfrac{4+8}{4+8}=1$ et $f(4)=\dfrac{4-16}{16+8}=-\dfrac{12}{24}=-\dfrac12$.`) },
        { q: L`Équation de la tangente au point d'abscisse 1.`, ans: [line('-4/9 x+4/9')],
          sol: D(L`
          # Calculer la pente
          $f'(1)=\dfrac{4\times(-3)\times3}{(1+8)^2}=\dfrac{-36}{81}=-\dfrac49$.
          # Équation
          $y=-\dfrac49(x-1)+0=-\dfrac49x+\dfrac49$.`) },
        { q: L`Soit $g$ une fonction dérivable sur $\mathbb R$ telle que $g'=f$. Donner les variations de $g$ et l'abscisse de son extremum.`, ans: [tab('Variations de g', L`-\infty|1|+\infty`, 'var', 'ud', 'g'), num('extremum en x =', '1'), choice('C\'est un', ['maximum', 'minimum'], 0)],
          hints: [L`$f$ joue maintenant le rôle de la dérivée : c'est le **signe** de $f$ qui compte, plus ses variations.`],
          sol: D(L`
          # Changer de point de vue
          $g'(x)=f(x)$. Les variations de $g$ dépendent du signe de $f$, trouvé à la question 1.
          ${TV(L`-\infty|1|+\infty`, [[L`g'(x)=f(x)`, '+ 0 -'], ['var', 'g', '~u~~d~']])}
          $g'$ passe de $+$ à $-$ en 1 : $g$ a un **maximum** en $x=1$.
          ! N'utilise pas le tableau de variations de $f$ ici : en $-2$, $f$ a un maximum, mais $g$ continue de monter.`) },
        { q: L`Quelle est la plus grande pente possible d'une tangente à la courbe de $g$ ?`, ans: [num('pente maximale =', '1'), num('atteinte en x =', '-2')],
          sol: D(L`
          # La pente de $g$, c'est $f$
          La pente de la tangente à la courbe de $g$ en $x$ est $g'(x)=f(x)$. Sa plus grande valeur est le maximum de $f$, soit $1$, en $x=-2$.
          ? C'est bien le maximum sur $\mathbb R$ entier : pour $x\geq1$, $f(x)\leq0$, et avant 1 le plus haut point est 1.`) },
      ],
    },
    {
      id: 'v4-s4', cat: 'v4-synth', kind: 'pb', level: 3, time: 25, title: 'Un cercle, une droite mobile et une courbe', ref: 'même type que n° 146 p. 165 (Agnesi)',
      intro: L`On donne $A(0;4)$ et le cercle $\Gamma$ de diamètre $[OA]$. Une droite passant par $A$, de coefficient directeur $m\neq0$, recoupe $\Gamma$ en $K$ et coupe l'axe des abscisses en $N$. $M$ est le point qui a **l'abscisse de $N$ et l'ordonnée de $K$**. On cherche la courbe décrite par $M$ quand $m$ varie.` +
        GEO(300, 175, L`<path d="M10 150H290M90 165V10" stroke="#475467" stroke-width="1.4"/><circle cx="90" cy="95" r="55" fill="none" stroke="#0f766e" stroke-width="2"/><path d="M90 40L250 157.3" stroke="#c2410c" stroke-width="1.8"/><path d="M143.6 79.3H240V150" stroke="#667085" stroke-dasharray="4 4" fill="none"/><circle cx="90" cy="40" r="3.6"/><circle cx="143.6" cy="79.3" r="3.6"/><circle cx="240" cy="150" r="3.6"/><circle cx="240" cy="79.3" r="4.4" fill="#c2410c"/><text x="72" y="36" class="fp">A</text><text x="74" y="166" class="fp">O</text><text x="146" y="72" class="fp">K</text><text x="236" y="168" class="fp">N</text><text x="247" y="78" class="fp" fill="#c2410c">M</text>`),
      qs: [
        { q: L`Le centre de $\Gamma$ est $(0;2)$ et son rayon 2. Laquelle est une équation de $\Gamma$ ?`, ans: [choice('', [L`$x^2+y^2-4y=0$`, L`$x^2+y^2-4x=0$`, L`$x^2+y^2=4$`, L`$x^2+y^2+4y=0$`], 0)],
          sol: D(L`
          # Équation d'un cercle
          $(x-0)^2+(y-2)^2=2^2\iff x^2+y^2-4y+4=4\iff x^2+y^2-4y=0$.
          ~ $O(0;0)$ : $0=0$ ✓ ; $A(0;4)$ : $16-16=0$ ✓`) },
        { q: L`Équation réduite de la droite $(AK)$, puis abscisse de $N$ en fonction de $m$.`, ans: [choice('(AK) :', [L`$y=mx+4$`, L`$y=4x+m$`, L`$y=mx-4$`], 0), ex('-4/m', 'abscisse de N =', { m: [0.4, 4] })],
          sol: D(L`
          # La droite
          Coefficient directeur $m$, passe par $A(0;4)$ : l'ordonnée à l'origine est 4, donc $y=mx+4$.
          # Le point $N$
          $N$ est sur l'axe des abscisses : $y=0\iff mx=-4\iff x_N=-\dfrac4m$ (possible car $m\neq0$).`) },
        { q: L`Montrer que l'ordonnée de $K$ est $\dfrac4{1+m^2}$.`, ans: [ex('-4m/(1+m^2)', 'abscisse de K =', { m: [0.3, 4] }), ex('4/(1+m^2)', 'ordonnée de K =', { m: [0.3, 4] })],
          hints: [L`Remplace $y$ par $mx+4$ dans $x^2+y^2-4y=0$, puis factorise par $x$ : la solution $x=0$ correspond à $A$.`],
          sol: D(L`
          # Intersection droite-cercle
          $x^2+(mx+4)^2-4(mx+4)=0\iff x^2+m^2x^2+8mx+16-4mx-16=0\iff(1+m^2)x^2+4mx=0$.
          # Factoriser
          $x\left[(1+m^2)x+4m\right]=0$ : $x=0$ (c'est $A$) ou $x_K=-\dfrac{4m}{1+m^2}$.
          # Ordonnée
          $y_K=mx_K+4=\dfrac{-4m^2}{1+m^2}+\dfrac{4+4m^2}{1+m^2}=\dfrac4{1+m^2}$.`) },
        { q: L`En déduire l'ordonnée $y$ de $M$ en fonction de son abscisse $x$ : montrer que $y=\dfrac{4x^2}{x^2+16}$.`, ans: [fn('4x^2/(x^2+16)', 'y =', [0.5, 9])],
          hints: [L`$x=-\dfrac4m$, donc $m=-\dfrac4x$ et $m^2=\dfrac{16}{x^2}$.`],
          sol: D(L`
          # Éliminer $m$
          $x=-\dfrac4m\iff m=-\dfrac4x$, donc $m^2=\dfrac{16}{x^2}$.
          # Remplacer
          $y=\dfrac4{1+\frac{16}{x^2}}=\dfrac4{\frac{x^2+16}{x^2}}=\dfrac{4x^2}{x^2+16}$.
          ? Quand un point dépend d'un paramètre, on trouve sa courbe en **éliminant le paramètre** entre $x$ et $y$.`) },
        { q: L`Étudier les variations de $\varphi(x)=\dfrac{4x^2}{x^2+16}$ sur $\mathbb R$.`, ans: [fn('128x/(x^2+16)^2', "φ'(x) ="), tab('Variations de φ', L`-\infty|0|+\infty`, 'var', 'du', L`\varphi`), num('minimum =', '0')],
          sol: D(L`
          # Dériver
          $\varphi'(x)=\dfrac{8x(x^2+16)-4x^2\times2x}{(x^2+16)^2}=\dfrac{8x^3+128x-8x^3}{(x^2+16)^2}=\dfrac{128x}{(x^2+16)^2}$, du signe de $x$.
          ${TV(L`-\infty|0|+\infty`, [[L`\varphi'(x)`, '- 0 +'], ['var', L`\varphi`, '~d~0~u~']])}`) },
        { q: L`Tangente à cette courbe au point d'abscisse 4. Que remarque-t-on ?`, ans: [line('x/2'), choice('Cette tangente', ['passe par l\'origine', 'est horizontale', 'passe par A'], 0)],
          sol: D(L`
          # Deux nombres
          $\varphi(4)=\dfrac{64}{32}=2$ et $\varphi'(4)=\dfrac{512}{32^2}=\dfrac{512}{1024}=\dfrac12$.
          # Équation
          $y=\dfrac12(x-4)+2=\dfrac12x$ : pas de terme constant, la droite passe par l'origine.`) },
      ],
    },
    {
      id: 'v4-s5', cat: 'v4-synth', kind: 'pb', level: 2, time: 22, title: 'Une parabole au service d\'une boîte', ref: 'même type que n° 147 p. 165',
      intro: L`**Partie A.** $p(x)=x^2+4x+16$. **Partie B.** Une boîte **sans couvercle** a une base carrée de côté $x$ (en dm, $x>0$), une hauteur $h$ et un volume de 32 dm³.`,
      qs: [
        { q: L`A. Sommet de la parabole, et signe de $p(x)$.`, ans: [num('abscisse du sommet =', '-2'), num('ordonnée du sommet =', '12'), choice('p(x) est', ['toujours strictement positif', 'négatif entre ses racines', 'toujours négatif'], 0)],
          sol: D(L`
          # Sommet
          $x_S=-\dfrac b{2a}=-\dfrac42=-2$ et $p(-2)=4-8+16=12$.
          # Signe
          $\Delta=16-64=-48<0$ et $a=1>0$ : $p(x)>0$ pour tout $x$.
          ~ Autre preuve : la parabole est tournée vers le haut et son point le plus bas est à la hauteur $12>0$ ✓`) },
        { q: L`A. Tangente à la parabole au point d'abscisse 0, et position de la parabole par rapport à elle.`, ans: [line('4x+16'), choice('La parabole est', ['au-dessus de sa tangente partout', 'en dessous de sa tangente partout', L`au-dessus seulement pour $x>0$`], 0)],
          sol: D(L`
          # Tangente
          $p(0)=16$, $p'(x)=2x+4$, $p'(0)=4$ : $y=4x+16$.
          # Position
          $p(x)-(4x+16)=x^2\geq0$ : la parabole est au-dessus de sa tangente.`) },
        { q: L`B. Montrer que la surface de la boîte est $S(x)=x^2+\dfrac{128}x$.`, ans: [fn('32/x^2', 'h =', [1, 9]), fn('x^2+128/x', 'S(x) =', [1, 9])],
          sol: D(L`
          # Hauteur
          $x^2h=32$, donc $h=\dfrac{32}{x^2}$.
          # Cinq faces seulement
          Le fond ($x^2$) et 4 côtés ($x\times h$) : $S(x)=x^2+4x\times\dfrac{32}{x^2}=x^2+\dfrac{128}x$.
          ! Sans couvercle : un seul carré, pas deux. Lis bien l'énoncé.`) },
        { q: L`B. Montrer que $S'(x)=\dfrac{2(x-4)\,p(x)}{x^2}$ et dresser le tableau de $S$.`, ans: [fn('2(x-4)(x^2+4x+16)/x^2', "S'(x) =", [1, 9]), tab('Variations de S', L`0|4|+\infty`, 'var', 'du', 'S', [0])],
          sol: D(L`
          # Dériver
          $S'(x)=2x-\dfrac{128}{x^2}=\dfrac{2x^3-128}{x^2}=\dfrac{2(x^3-64)}{x^2}$.
          # Factoriser
          $(x-4)(x^2+4x+16)=x^3+4x^2+16x-4x^2-16x-64=x^3-64$ ✓
          # Signe
          D'après la partie A, $p(x)>0$ : $S'(x)$ a le signe de $x-4$.
          ${TV(L`0|4|+\infty`, [['x-4', '. - 0 + .'], ['p(x)', '. + | + .'], [L`S'(x)`, 'B - 0 + .'], ['var', 'S', 'B~d~48~u~']])}`) },
        { q: L`B. Dimensions et surface de la boîte la plus économique.`, ans: [num('x (dm) =', '4'), num('h (dm) =', '2'), num('S min (dm²) =', '48')],
          sol: D(L`
          # Lire et calculer
          Minimum en $x=4$ : $h=\dfrac{32}{16}=2$ et $S(4)=16+\dfrac{128}4=16+32=48$.
          > « La boîte la plus économique a une base de 4 dm de côté, une hauteur de 2 dm, et une surface de 48 dm². »`) },
      ],
    },
    {
      id: 'v4-s6', cat: 'v4-synth', kind: 'pb', level: 3, time: 28, title: 'Une suite étudiée avec une fonction', ref: 'même type que n° 148 p. 165',
      intro: L`$(u_n)$ est définie par $u_0=3$ et $u_{n+1}=4-\dfrac4{u_n}$. On admet que $u_n\neq2$ et $u_n\neq0$ pour tout $n$. On pose $v_n=\dfrac1{u_n-2}$.`,
      qs: [
        { q: L`Calculer $u_1$, $u_2$ et $u_3$ (fractions).`, ans: [num('u₁ =', '8/3'), num('u₂ =', '5/2'), num('u₃ =', '12/5')],
          sol: D(L`
          # Remplacer pas à pas
          $u_1=4-\dfrac43=\dfrac{12-4}3=\dfrac83$.
          $u_2=4-\dfrac4{8/3}=4-4\times\dfrac38=4-\dfrac32=\dfrac52$.
          $u_3=4-\dfrac4{5/2}=4-\dfrac85=\dfrac{12}5$.
          ! Diviser par une fraction, c'est multiplier par son inverse : $\dfrac4{8/3}=4\times\dfrac38$.`) },
        { q: L`Compléter la fonction Python récursive :` + py('def u(n):\n    if n == 0:\n        return 3\n    else:\n        return ............'), ans: [choice('', ['4 - 4/u(n-1)', '4 - 4/u(n)', '4 - 4/n', 'u(n-1) - 4'], 0)],
          sol: D(L`
          # Traduire la relation
          Pour calculer $u_n$, on utilise le terme précédent $u_{n-1}$ : $u_n=4-\dfrac4{u_{n-1}}$, donc <code>return 4 - 4/u(n-1)</code>.
          ? Une fonction récursive s'appelle elle-même. Il faut un cas d'arrêt : ici $n=0$.
          ! Avec <code>u(n)</code>, la fonction s'appellerait sans fin.`) },
        { q: L`Montrer que $(v_n)$ est arithmétique : donner $v_0$ et la raison.`, ans: [num('v₀ =', '1'), num('r =', '1/2')],
          hints: [L`$u_{n+1}-2=2-\dfrac4{u_n}=\dfrac{2(u_n-2)}{u_n}$.`],
          sol: D(L`
          # Calculer $u_{n+1}-2$
          $u_{n+1}-2=2-\dfrac4{u_n}=\dfrac{2u_n-4}{u_n}=\dfrac{2(u_n-2)}{u_n}$, donc $v_{n+1}=\dfrac{u_n}{2(u_n-2)}$.
          # Calculer la différence
          $v_{n+1}-v_n=\dfrac{u_n}{2(u_n-2)}-\dfrac2{2(u_n-2)}=\dfrac{u_n-2}{2(u_n-2)}=\dfrac12$.
          C'est une constante : $(v_n)$ est arithmétique de raison $\dfrac12$, avec $v_0=\dfrac1{3-2}=1$.`) },
        { q: L`En déduire $v_n$ puis $u_n$ en fonction de $n$.`, ans: [ex('1+n/2', 'vₙ =', { n: [0, 12] }), ex('(2n+6)/(n+2)', 'uₙ =', { n: [0, 12] })],
          sol: D(L`
          # Formule d'une suite arithmétique
          $v_n=v_0+nr=1+\dfrac n2=\dfrac{n+2}2$.
          # Revenir à $u_n$
          $v_n=\dfrac1{u_n-2}\iff u_n-2=\dfrac1{v_n}=\dfrac2{n+2}$.
          $u_n=2+\dfrac2{n+2}=\dfrac{2n+4+2}{n+2}=\dfrac{2n+6}{n+2}$.
          ~ $n=1$ : $\dfrac83$ ✓ ; $n=3$ : $\dfrac{12}5$ ✓`) },
        { q: L`Soit $f(x)=\dfrac{2x+6}{x+2}$ sur $[0;+\infty[$. Calculer $f'(x)$ et en déduire le sens de variation de $(u_n)$.`, ans: [fx('-2/(x+2)^2', [0, 8]), choice('(uₙ) est', ['strictement décroissante', 'strictement croissante', 'constante'], 0)],
          sol: D(L`
          # Dériver
          $f'(x)=\dfrac{2(x+2)-(2x+6)}{(x+2)^2}=\dfrac{-2}{(x+2)^2}<0$.
          # Relier à la suite
          $u_n=f(n)$ et $f$ est strictement décroissante sur $[0;+\infty[$, donc $(u_n)$ est strictement décroissante.
          ! Cela marche parce que $u_n=f(n)$ (forme **explicite**). Avec $u_{n+1}=f(u_n)$, les variations de $f$ ne suffisent pas.`) },
        { q: L`À partir de quel rang a-t-on $u_n<2{,}01$ ?`, ans: [num('n =', '199')],
          sol: D(L`
          # Résoudre
          $2+\dfrac2{n+2}<2{,}01\iff\dfrac2{n+2}<0{,}01\iff2<0{,}01(n+2)\iff n+2>200\iff n>198$.
          Le premier entier est $n=199$.
          ~ $u_{198}=2+\dfrac2{200}=2{,}01$ exactement : l'inégalité est stricte, donc 198 ne convient pas.`) },
      ],
    },
    {
      id: 'v4-s7', cat: 'v4-synth', kind: 'pb', level: 3, time: 25, title: 'Plus courte distance d\'un point à une parabole', ref: 'même type que le TP 1 p. 167',
      intro: L`$\mathcal P$ est la parabole $y=x^2$ et $A$ le point $\left(0;\dfrac92\right)$. Pour un réel $x$, $M$ est le point de $\mathcal P$ d'abscisse $x$. On cherche la plus petite distance $AM$.` +
        FIG({ v: [-4, 4, -1, 8], w: 290, h: 300, f: [{ e: 'x^2', c: '#0f766e' }], l: [[0, 4.5, 1.3, 1.69, '#c2410c']], p: [[0, 4.5, 'A', -18, 0], [1.3, 1.69, 'M', 10, 8]], alt: 'Parabole, point A(0;4,5) et un point M de la parabole' }),
      qs: [
        { q: L`Montrer que $AM^2=x^4-8x^2+\dfrac{81}4$.`, ans: [fn('x^4-8x^2+81/4', 'AM² =')],
          hints: [L`$M(x;x^2)$ et $AM^2=(x_M-x_A)^2+(y_M-y_A)^2$.`],
          sol: D(L`
          # Formule de la distance
          $AM^2=(x-0)^2+\left(x^2-\dfrac92\right)^2=x^2+x^4-9x^2+\dfrac{81}4=x^4-8x^2+\dfrac{81}4$.
          ! $\left(x^2-\dfrac92\right)^2$ a un double produit : $2\times x^2\times\dfrac92=9x^2$.`) },
        { q: L`On pose $f(x)=AM^2$. Étudier les variations de $f$ sur $\mathbb R$.`, ans: [fx('4x(x-2)(x+2)'), tab('Variations de f', L`-\infty|-2|0|2|+\infty`, 'var', 'dudu'), num('minimum de f =', '17/4')],
          sol: D(L`
          # Dériver et factoriser
          $f'(x)=4x^3-16x=4x(x^2-4)=4x(x-2)(x+2)$.
          ${TV(L`-\infty|-2|0|2|+\infty`, [['4x', '- | - 0 + | +'], ['x-2', '- | - | - 0 +'], ['x+2', '- 0 + | + | +'], [L`f'(x)`, '- 0 + 0 - 0 +'], ['var', 'f', L`~d~\frac{17}4~u~\frac{81}4~d~\frac{17}4~u~`]])}
          $f(2)=16-32+\dfrac{81}4=-16+\dfrac{81}4=\dfrac{17}4$.`) },
        { q: L`En déduire la distance minimale et les points $M$ correspondants.`, ans: [num('AM minimale =', 'sqrt(17)/2'), set('abscisses de M ∈', ['-2', '2'])],
          sol: D(L`
          # De $AM^2$ à $AM$
          $AM=\sqrt{f(x)}$. La fonction racine est croissante : $AM$ est minimale quand $AM^2$ l'est.
          $AM=\sqrt{\dfrac{17}4}=\dfrac{\sqrt{17}}2\approx2{,}06$, pour $M(2;4)$ et $M'(-2;4)$.
          ? On travaille avec $AM^2$ pour éviter de dériver une racine. C'est l'astuce classique des problèmes de distance.
          ! Le point de $\mathcal P$ le plus proche n'est pas l'origine : $OA=4{,}5$.`) },
        { q: L`Tangente à $\mathcal P$ en $M(2;4)$, et ordonnée du point $B$ où elle coupe l'axe des ordonnées.`, ans: [line('4x-4'), num('ordonnée de B =', '-4')],
          sol: D(L`
          # Tangente
          $(x^2)'=2x$, pente $4$ en $x=2$ : $y=4(x-2)+4=4x-4$.
          # Point $B$
          $x=0$ donne $y=-4$ : $B(0;-4)$.`) },
        { q: L`Calculer $AM^2$, $BM^2$ et $AB^2$. Quelle est la nature du triangle $ABM$ ?`, ans: [num('AM² =', '17/4'), num('BM² =', '68'), num('AB² =', '289/4'), choice('ABM est', ['rectangle en M', 'rectangle en A', 'isocèle en M'], 0)],
          sol: D(L`
          # Trois distances
          $AM^2=\dfrac{17}4$ ; $BM^2=2^2+8^2=68$ ; $AB=4{,}5+4=\dfrac{17}2$ donc $AB^2=\dfrac{289}4$.
          # Réciproque de Pythagore
          $AM^2+BM^2=\dfrac{17}4+\dfrac{272}4=\dfrac{289}4=AB^2$ : le triangle est rectangle en $M$.
          ? C'est une propriété générale : au point le plus proche, le segment $[AM]$ est **perpendiculaire à la tangente**.`) },
      ],
    },

    // ================================================================== PROBLÈMES NON GUIDÉS
    {
      id: 'v4-n1', cat: 'v4-open', kind: 'open', level: 2, time: 15, title: 'Le champion des rectangles', ref: 'même type que n° 143 p. 164',
      intro: L`**a)** Parmi tous les rectangles de périmètre $p$ donné, lequel a la plus grande aire ? **b)** Parmi tous les rectangles d'aire $S$ donnée, lequel a le plus petit périmètre ?`,
      qs: [
        { q: L`a) Donner le côté $x$ du rectangle optimal et son aire, en fonction de $p$.`, ans: [ex('p/4', 'x =', { p: [4, 40] }), ex('p^2/16', 'aire max =', { p: [4, 40] }), choice('C\'est', ['un carré', 'un rectangle deux fois plus long que large', 'cela dépend de p'], 0)],
          hints: ['Choisis la variable : un côté $x$. L\'autre côté s\'exprime avec le demi-périmètre.', L`L'autre côté est $\dfrac p2-x$, donc $A(x)=x\left(\dfrac p2-x\right)$. Ici $p$ est un nombre fixé.`],
          sol: D(L`
          # Choisir la variable
          Soit $x$ un côté. Demi-périmètre : $\dfrac p2$, donc l'autre côté est $\dfrac p2-x$, avec $x\in\left]0;\dfrac p2\right[$.
          # Écrire la fonction
          $A(x)=x\left(\dfrac p2-x\right)=\dfrac p2x-x^2$.
          # Étudier ($p$ est une constante)
          $A'(x)=\dfrac p2-2x$, nul en $x=\dfrac p4$, positif avant, négatif après : maximum.
          # Interpréter
          L'autre côté vaut $\dfrac p2-\dfrac p4=\dfrac p4$ : c'est un **carré**, d'aire $\left(\dfrac p4\right)^2=\dfrac{p^2}{16}$.
          ! On dérive par rapport à $x$ : $p$ se comporte comme un nombre, par exemple 20.`) },
        { q: L`b) Donner le côté $x$ et le périmètre minimal, en fonction de $S$.`, ans: [ex('sqrt(S)', 'x =', { S: [1, 30] }), ex('4sqrt(S)', 'périmètre min =', { S: [1, 30] })],
          hints: [L`L'autre côté est $\dfrac Sx$.`, L`$P(x)=2x+\dfrac{2S}x$ et $P'(x)=\dfrac{2(x^2-S)}{x^2}$.`],
          sol: D(L`
          # Écrire la fonction
          Côtés $x$ et $\dfrac Sx$ : $P(x)=2x+\dfrac{2S}x$ sur $]0;+\infty[$.
          # Étudier
          $P'(x)=2-\dfrac{2S}{x^2}=\dfrac{2(x^2-S)}{x^2}=\dfrac{2(x-\sqrt S)(x+\sqrt S)}{x^2}$, du signe de $x-\sqrt S$ : négatif puis positif.
          Minimum en $x=\sqrt S$.
          # Conclure
          L'autre côté est $\dfrac S{\sqrt S}=\sqrt S$ : encore un **carré**. $P=2\sqrt S+2\sqrt S=4\sqrt S$.
          ~ Exemple : $S=25$ donne un carré de côté 5 et de périmètre 20 ✓`) },
      ],
    },
    {
      id: 'v4-n2', cat: 'v4-open', kind: 'open', level: 3, time: 20, title: 'Le plus gros cylindre dans un cône', ref: 'type classique, volumes',
      intro: L`Un cône a pour rayon 6 cm et pour hauteur 12 cm. On place à l'intérieur un cylindre de même axe, posé sur la base du cône et dont le bord supérieur touche le cône. Vue en coupe :` +
        GEO(200, 165, L`<polygon points="100,15 40,135 160,135" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><rect x="60" y="95" width="80" height="40" fill="#ccebe5" stroke="#0f766e" stroke-width="2"/><path d="M100 15V135" stroke="#475467" stroke-dasharray="4 4"/><text x="114" y="91" class="fp">r</text><text x="145" y="118" class="fp">h</text><text x="105" y="60" class="fp">12</text><text x="126" y="151" class="fp">6</text>`),
      qs: [
        { q: L`Quelles sont les dimensions du cylindre de volume maximal, et quel est ce volume ?`, ans: [num('rayon r (cm) =', '4'), num('hauteur h (cm) =', '4'), num('volume max (cm³) =', '64pi')],
          hints: [L`Variable : le rayon $r\in]0;6[$. Cherche d'abord $h$ en fonction de $r$.`, L`Thalès dans la coupe : le petit triangle au-dessus du cylindre a pour hauteur $12-h$ et pour demi-base $r$, donc $\dfrac{12-h}{12}=\dfrac r6$.`, L`$h=12-2r$ et $V(r)=\pi r^2(12-2r)$.`],
          sol: D(L`
          # Choisir la variable et relier $h$ à $r$
          Coupe du cône : triangles semblables (Thalès). $\dfrac{12-h}{12}=\dfrac r6\iff12-h=2r\iff h=12-2r$, avec $r\in]0;6[$.
          # Écrire le volume
          $V(r)=\pi r^2h=\pi r^2(12-2r)=\pi(12r^2-2r^3)$.
          # Dériver
          $V'(r)=\pi(24r-6r^2)=6\pi r(4-r)$, du signe de $4-r$ sur $]0;6[$.
          ${TV('0|4|6', [['4-r', '+ 0 -'], [L`V'(r)`, '+ 0 -'], ['var', 'V', L`0~u~64\pi~d~0`]])}
          # Conclure
          $r=4$, $h=12-8=4$ et $V=\pi\times16\times4=64\pi\approx201$ cm³.
          ? $\pi$ est une constante positive : il reste en facteur et ne change pas le signe.`) },
      ],
    },
    {
      id: 'v4-n3', cat: 'v4-open', kind: 'open', level: 3, time: 22, title: 'Le plus gros cylindre dans une boule', ref: 'même type que n° 149 p. 166',
      intro: L`On inscrit un cylindre dans une sphère de rayon 9 cm : ses deux cercles de base sont sur la sphère. Vue en coupe :` +
        GEO(180, 170, L`<circle cx="90" cy="85" r="72" fill="#eef4ff" stroke="#1d4ed8" stroke-width="2"/><rect x="31.2" y="43.4" width="117.6" height="83.2" fill="#ccebe5" stroke="#0f766e" stroke-width="2"/><path d="M90 85L148.8 43.4M90 85V43.4" stroke="#c2410c" stroke-width="1.6"/><circle cx="90" cy="85" r="3"/><text x="116" y="80" class="fp" fill="#c2410c">9</text><text x="114" y="38" class="fp">r</text><text x="64" y="70" class="fp">h/2</text>`),
      qs: [
        { q: L`Déterminer la hauteur, le rayon et le volume du plus grand cylindre possible (valeurs exactes).`, ans: [num('hauteur h (cm) =', '6sqrt(3)'), num('rayon r (cm) =', '3sqrt(6)'), num('volume max (cm³) =', '324sqrt(3)*pi')],
          hints: [L`Pythagore dans le triangle rectangle de la figure : $r^2+\left(\dfrac h2\right)^2=81$.`, L`Choisis la variable $h$ plutôt que $r$ : $r^2=81-\dfrac{h^2}4$ se remplace directement dans $V=\pi r^2h$, sans racine.`, L`$V(h)=\pi\left(81h-\dfrac{h^3}4\right)$ sur $]0;18[$.`],
          sol: D(L`
          # Relier $r$ et $h$
          Pythagore : $r^2+\left(\dfrac h2\right)^2=9^2$, donc $r^2=81-\dfrac{h^2}4$, avec $h\in]0;18[$.
          # Choisir la bonne variable
          $V=\pi r^2h=\pi\left(81-\dfrac{h^2}4\right)h=\pi\left(81h-\dfrac{h^3}4\right)$.
          ? Avec $r$ comme variable, il faudrait $h=2\sqrt{81-r^2}$ : une racine à dériver. Comme la formule contient $r^2$, on élimine $r$.
          # Dériver
          $V'(h)=\pi\left(81-\dfrac{3h^2}4\right)$, nul quand $h^2=81\times\dfrac43=108$, soit $h=\sqrt{108}=\sqrt{36\times3}=6\sqrt3$.
          ${TV(L`0|6\sqrt3|18`, [[L`V'(h)`, '+ 0 -'], ['var', 'V', L`0~u~324\pi\sqrt3~d~0`]])}
          # Conclure
          $r^2=81-\dfrac{108}4=81-27=54$, donc $r=\sqrt{54}=3\sqrt6$.
          $V=\pi\times54\times6\sqrt3=324\pi\sqrt3\approx1763$ cm³.`) },
      ],
    },
    {
      id: 'v4-n4', cat: 'v4-open', kind: 'open', level: 2, time: 18, title: 'La boîte découpée dans une feuille', ref: 'type classique, volume d\'une boîte',
      intro: L`Dans une feuille de carton de 16 cm sur 10 cm, on découpe quatre carrés identiques aux coins, puis on plie pour former une boîte sans couvercle.` +
        GEO(268, 172, L`<rect x="12" y="12" width="224" height="140" fill="#fff" stroke="#344054" stroke-width="1.8"/><g fill="#fde3cf" stroke="#c2410c" stroke-width="1.5"><rect x="12" y="12" width="28" height="28"/><rect x="208" y="12" width="28" height="28"/><rect x="12" y="124" width="28" height="28"/><rect x="208" y="124" width="28" height="28"/></g><rect x="40" y="40" width="168" height="84" fill="#e6f4f1" stroke="#0f766e" stroke-dasharray="5 4"/><text x="22" y="31" class="fp" fill="#c2410c">x</text><text x="116" y="167" class="fp">16</text><text x="238" y="86" class="fp" style="font-size:12px">10</text>`),
      qs: [
        { q: L`Quelle taille de carrés faut-il découper pour que la boîte ait le plus grand volume ? Quel est ce volume ?`, ans: [num('côté des carrés (cm) =', '2'), num('volume max (cm³) =', '144')],
          hints: [L`Variable : le côté $x$ des carrés. La hauteur de la boîte est $x$.`, L`Le fond mesure $16-2x$ sur $10-2x$. Attention au domaine : $10-2x>0$.`, L`$V(x)=4x^3-52x^2+160x$ et $V'(x)=4(3x^2-26x+40)$.`],
          sol: D(L`
          # Dimensions de la boîte
          On enlève un carré de chaque côté : fond de $(16-2x)$ sur $(10-2x)$, hauteur $x$. Il faut $x>0$ et $10-2x>0$ : $x\in]0;5[$.
          # Volume développé
          $V(x)=x(16-2x)(10-2x)=x(160-32x-20x+4x^2)=4x^3-52x^2+160x$.
          # Dériver et factoriser
          $V'(x)=12x^2-104x+160=4(3x^2-26x+40)$ ; $\Delta=676-480=196=14^2$ ; racines $\dfrac{26-14}6=2$ et $\dfrac{26+14}6=\dfrac{20}3\approx6{,}7$.
          # Tableau sur $]0;5[$
          $\dfrac{20}3>5$ : cette racine ne compte pas. $a=3>0$ : positif avant 2, négatif entre 2 et $\dfrac{20}3$.
          ${TV('0|2|5', [[L`V'(x)`, '+ 0 -'], ['var', 'V', '0~u~144~d~0']])}
          $V(2)=2\times12\times6=144$ cm³.
          ! Le domaine fait partie du problème : sans lui, tu garderais une valeur impossible (des carrés de 6,7 cm dans une feuille de 10 cm).`) },
      ],
    },
    {
      id: 'v4-n5', cat: 'v4-open', kind: 'open', level: 3, time: 25, title: 'Le plus petit triangle formé par une tangente', ref: 'type prise d\'initiative du bac',
      intro: L`$\mathcal P$ est la parabole $y=4-x^2$. Pour $a\in]0;2]$, la tangente à $\mathcal P$ au point d'abscisse $a$ forme un triangle avec les deux axes du repère.` +
        FIG({ v: [-1, 4, -1, 7], w: 250, h: 300, f: [{ e: '4-x^2', c: '#0f766e' }], l: [[-0.3, 5.6, 2.9, -0.8, '#c2410c']], p: [[1, 3, 'M', 8, -6], [0, 5], [2.5, 0]], alt: 'Parabole 4-x^2 et sa tangente au point d\'abscisse 1' }),
      qs: [
        { q: L`Pour quelle valeur de $a$ l'aire de ce triangle est-elle minimale ? Quelle est cette aire ?`, ans: [num('a =', '2/sqrt(3)'), num('aire minimale =', '32sqrt(3)/9')],
          hints: [L`Commence par l'équation de la tangente en $a$ : $y=-2ax+a^2+4$.`, L`Le triangle est rectangle en $O$. Ses côtés sont $a^2+4$ (sur l'axe des ordonnées) et $\dfrac{a^2+4}{2a}$ (sur l'axe des abscisses).`, L`$A(a)=\dfrac{(a^2+4)^2}{4a}$. Mets $(a^2+4)$ en facteur au numérateur de $A'(a)$.`],
          sol: D(L`
          # Tangente au point d'abscisse $a$
          $f(x)=4-x^2$, $f'(a)=-2a$ : $y=-2a(x-a)+4-a^2=-2ax+2a^2+4-a^2=-2ax+a^2+4$.
          # Points sur les axes
          $x=0$ : $y=a^2+4$. $\;y=0$ : $x=\dfrac{a^2+4}{2a}$.
          # Aire du triangle rectangle
          $A(a)=\dfrac12\times(a^2+4)\times\dfrac{a^2+4}{2a}=\dfrac{(a^2+4)^2}{4a}$.
          # Dériver sans tout développer
          $u=(a^2+4)^2=a^4+8a^2+16$, donc $u'=4a^3+16a=4a(a^2+4)$ ; $v=4a$, $v'=4$.
          $A'(a)=\dfrac{4a(a^2+4)\times4a-4(a^2+4)^2}{16a^2}=\dfrac{4(a^2+4)\left[4a^2-(a^2+4)\right]}{16a^2}=\dfrac{(a^2+4)(3a^2-4)}{4a^2}$.
          # Signe
          Tout est positif sauf $3a^2-4$, qui s'annule pour $a^2=\dfrac43$, soit $a=\dfrac2{\sqrt3}=\dfrac{2\sqrt3}3\approx1{,}15$.
          ${TV(L`0|\frac2{\sqrt3}|2`, [['3a^2-4', '. - 0 + .'], [L`A'(a)`, 'B - 0 + .'], ['var', 'A', L`B~d~\frac{32\sqrt3}9~u~8`]])}
          # Aire minimale
          $a^2+4=\dfrac{16}3$, donc $A=\dfrac{256}9\div\dfrac8{\sqrt3}=\dfrac{256\sqrt3}{72}=\dfrac{32\sqrt3}9\approx6{,}16$.
          ~ Pour $a=1$ : $A=\dfrac{25}4=6{,}25$, un peu plus grand ✓`) },
      ],
    },

    // ================================================================== TYPES REPÉRÉS DANS DES DS ET SUJETS DE BAC (déc. 2026)
    {
      id: 'v4-e8', cat: 'v4-etude', kind: 'app', level: 2, time: 14, title: 'Quotient et tangente impossible', ref: 'type épreuve anticipée du bac 2026',
      intro: L`$f(x)=\dfrac{x^2+3x+16}{x}$ sur $]0;+\infty[$.`,
      qs: [
        { q: L`Montrer que $f'(x)=\dfrac{(x-4)(x+4)}{x^2}$.`, ans: [fn('(x-4)(x+4)/x^2', "f'(x) =", [0.5, 8])],
          hints: [L`Utilise la formule du quotient, ou écris d'abord $f(x)=x+3+\dfrac{16}x$.`],
          sol: D(L`
          # Formule du quotient
          $u=x^2+3x+16$, $u'=2x+3$ ; $v=x$, $v'=1$.
          $f'(x)=\dfrac{(2x+3)x-(x^2+3x+16)}{x^2}=\dfrac{2x^2+3x-x^2-3x-16}{x^2}=\dfrac{x^2-16}{x^2}$.
          # Factoriser
          $x^2-16=x^2-4^2=(x-4)(x+4)$, d'où le résultat.
          ! Garde les parenthèses autour de $x^2+3x+16$ : le signe moins change **tous** les signes.`) },
        { q: L`Variations et minimum de $f$ sur $]0;+\infty[$.`, ans: [tab('Variations de f', L`0|4|+\infty`, 'var', 'du'), num('minimum =', '11'), num('atteint en x =', '4')],
          sol: D(L`
          # Signe de $f'(x)$
          Sur $]0;+\infty[$, $x^2>0$ et $x+4>0$ : $f'(x)$ a le signe de $x-4$.
          ${TV(L`0|4|+\infty`, [[L`f'(x)`, 'B - 0 + .'], ['var', 'f', 'B~d~11~u~']])}
          $f(4)=\dfrac{16+12+16}4=\dfrac{44}4=11$.
          > « $f$ admet un minimum égal à 11, atteint en $x=4$. »`) },
        { q: L`Existe-t-il une tangente à la courbe parallèle à la droite $y=2x+1$ ?`, ans: [choice('', ['Non, aucune', 'Oui, une seule', 'Oui, deux'], 0)],
          hints: [L`Parallèle = même pente : résous $f'(x)=2$.`],
          sol: D(L`
          # Traduire
          On cherche $x>0$ tel que $f'(x)=2$.
          # Résoudre
          $\dfrac{x^2-16}{x^2}=2\iff x^2-16=2x^2\iff x^2=-16$ : impossible, un carré n'est jamais négatif.
          > « L'équation $f'(x)=2$ n'a pas de solution, donc il n'existe aucune tangente parallèle à cette droite. »`) },
        { q: L`Et une tangente parallèle à la droite $y=-3x$ ? Donner le point de contact.`, ans: [num('abscisse =', '2'), num('ordonnée =', '13')],
          sol: D(L`
          # Résoudre $f'(x)=-3$
          $\dfrac{x^2-16}{x^2}=-3\iff x^2-16=-3x^2\iff 4x^2=16\iff x^2=4$.
          Comme $x>0$, on garde seulement $x=2$.
          # Ordonnée
          $f(2)=\dfrac{4+6+16}2=\dfrac{26}2=13$.
          ! La solution $-2$ est **à rejeter** : elle n'est pas dans $]0;+\infty[$.`) },
      ],
    },
    {
      id: 'v4-s8', cat: 'v4-synth', kind: 'pb', level: 2, time: 18, title: 'Étudier une fonction impaire', ref: 'type DS classique : parité et variations',
      intro: L`$f(x)=\dfrac{6x}{x^2+9}$ sur $\mathbb R$, de courbe $\mathcal C$.<br>Rappel : $f$ est **paire** si $f(-x)=f(x)$ pour tout $x$ (symétrie par rapport à l'axe des ordonnées), **impaire** si $f(-x)=-f(x)$ (symétrie par rapport à l'origine).`,
      qs: [
        { q: L`$f$ est-elle paire ou impaire ?`, ans: [choice('f est', ['impaire', 'paire', 'ni paire ni impaire'], 0)],
          sol: D(L`
          # Remplacer $x$ par $-x$
          $\mathbb R$ est symétrique par rapport à 0, et $(-x)^2=x^2$, donc :
          $f(-x)=\dfrac{6\times(-x)}{(-x)^2+9}=-\dfrac{6x}{x^2+9}=-f(x)$.
          > « Pour tout réel $x$, $f(-x)=-f(x)$, donc $f$ est impaire et $\mathcal C$ est symétrique par rapport à l'origine. »
          ! Tester une seule valeur ne suffit pas pour démontrer : il faut le calcul avec $x$.`) },
        { q: L`Calculer $f'(x)$ et dresser le tableau de variations.`, ans: [fn('6(9-x^2)/(x^2+9)^2', "f'(x) ="), tab('Variations de f', L`-\infty|-3|3|+\infty`, 'var', 'dud')],
          sol: D(L`
          # Quotient
          $f'(x)=\dfrac{6(x^2+9)-6x\times2x}{(x^2+9)^2}=\dfrac{54-6x^2}{(x^2+9)^2}=\dfrac{6(9-x^2)}{(x^2+9)^2}$.
          # Signe
          Le dénominateur est strictement positif. $9-x^2$ est un trinôme avec $a=-1<0$ et de racines $-3$ et $3$ : positif **entre** les racines.
          ${TV(L`-\infty|-3|3|+\infty`, [[L`f'(x)`, '- 0 + 0 -'], ['var', 'f', '~d~-1~u~1~d~']])}
          $f(3)=\dfrac{18}{18}=1$, et $f(-3)=-1$ sans calcul, car $f$ est impaire.
          ~ Le tableau est bien symétrique : même sens de variation de chaque côté de 0.`) },
        { q: L`Équation de la tangente $T$ à $\mathcal C$ à l'origine.`, ans: [line('2x/3')],
          sol: D(L`
          # Deux nombres
          $f(0)=0$ et $f'(0)=\dfrac{54}{81}=\dfrac23$.
          $T$ a pour équation $y=\dfrac23x$.`) },
        { q: L`Position de $\mathcal C$ par rapport à $T$.`, ans: [choice('', [L`$\mathcal C$ au-dessus de $T$ pour $x<0$, en dessous pour $x>0$`, L`$\mathcal C$ en dessous de $T$ pour $x<0$, au-dessus pour $x>0$`, L`$\mathcal C$ toujours en dessous de $T$`], 0)],
          hints: [L`Mets $\dfrac{6x}{x^2+9}-\dfrac{2x}3$ au même dénominateur $3(x^2+9)$.`],
          sol: D(L`
          # Calculer la différence
          $\dfrac{6x}{x^2+9}-\dfrac{2x}3=\dfrac{18x-2x(x^2+9)}{3(x^2+9)}=\dfrac{-2x^3}{3(x^2+9)}$.
          # Signe
          Le dénominateur est positif et $x^3$ a le signe de $x$ : la différence est positive si $x<0$, négative si $x>0$.
          > « $\mathcal C$ est au-dessus de $T$ sur $]-\infty;0[$ et en dessous sur $]0;+\infty[$. Elle **traverse** sa tangente à l'origine. »`) },
      ],
    },
    {
      id: 'v4-s9', cat: 'v4-synth', kind: 'pb', level: 2, time: 15, title: 'Deux courbes : laquelle est la dérivée ?', ref: 'type épreuve anticipée du bac 2026',
      intro: L`On a tracé une fonction $f$ et sa dérivée $f'$, mais on a oublié de dire laquelle est laquelle.` +
        FIG({ v: [-3, 3, -4, 5], f: [{ e: '3x^2-3', c: '#ea580c' }, { e: 'x^3-3x+1', c: '#2563eb' }], p: [[-1, 3], [1, -1], [0, 1], [0, -3]], t: [[-2.2, 4.2, 'Γ₁', '#ea580c'], [-1.9, -2.6, 'Γ₂', '#2563eb']], alt: 'Courbe Γ₁ : parabole coupant l\'axe des abscisses en -1 et 1. Courbe Γ₂ : monte jusqu\'à 3 en -1, descend jusqu\'à -1 en 1, puis remonte.' }),
      qs: [
        { q: L`Quelle courbe représente $f'$ ?`, ans: [choice('', [L`$\Gamma_1$ (la parabole)`, L`$\Gamma_2$`], 0)],
          hints: [L`Regarde où $\Gamma_2$ a ses sommets : que vaut l'autre courbe à ces endroits ?`],
          sol: D(L`
          # Tester une hypothèse
          $\Gamma_2$ monte, descend entre $-1$ et $1$, puis remonte. Sa dérivée doit donc être positive, négative entre $-1$ et $1$, puis positive.
          C'est exactement le signe de $\Gamma_1$, qui coupe l'axe en $-1$ et $1$.
          # Éliminer l'autre cas
          Si $\Gamma_2$ était la dérivée, $\Gamma_1$ devrait monter là où $\Gamma_2$ est positive, par exemple autour de $-1$. Or $\Gamma_1$ descend à cet endroit.
          > « $\Gamma_1$ est négative exactement là où $\Gamma_2$ descend, donc $\Gamma_1$ représente $f'$ et $\Gamma_2$ représente $f$. »
          ! On compare le **signe** d'une courbe avec le **sens de variation** de l'autre.`) },
        { q: L`Lire $f(0)$ et $f'(0)$, puis donner la tangente à la courbe de $f$ au point d'abscisse 0.`, ans: [num('f(0) =', '1'), num("f'(0) =", '-3'), line('-3x+1')],
          sol: D(L`
          # Bien choisir la courbe
          $f(0)$ se lit sur $\Gamma_2$ : $f(0)=1$. $f'(0)$ se lit sur $\Gamma_1$ : $f'(0)=-3$.
          # Tangente
          $y=-3(x-0)+1=-3x+1$.`) },
        { q: L`On donne $f(x)=x^3+ax+b$. Retrouver $a$ et $b$ avec la question précédente.`, ans: [num('a =', '-3'), num('b =', '1')],
          sol: D(L`
          # Utiliser $f(0)$
          $f(0)=b$, donc $b=1$.
          # Utiliser $f'(0)$
          $f'(x)=3x^2+a$, donc $f'(0)=a$ et $a=-3$.
          ~ $f'(x)=3x^2-3$ s'annule bien en $-1$ et $1$, comme sur le graphique.`) },
        { q: L`En quels points la courbe de $f$ a-t-elle une tangente de pente 9 ?`, ans: [set('x ∈', ['-2', '2'])],
          sol: D(L`
          # Résoudre $f'(x)=9$
          $3x^2-3=9\iff3x^2=12\iff x^2=4\iff x=-2$ ou $x=2$.
          ! Ne perds pas la solution négative.`) },
      ],
    },
    {
      id: 'v4-s10', cat: 'v4-synth', kind: 'pb', level: 3, time: 22, title: 'Les tangentes qui passent par l\'origine', ref: 'type DS de fin de chapitre',
      intro: L`On cherche les tangentes qui passent par $O(0;0)$. Attention : $O$ n'est **pas** sur les courbes étudiées.<br>Partie A : $f(x)=x^2-2x+4$. Partie B : $g(x)=x^3+3x^2+5$.`,
      qs: [
        { q: L`A. Donner l'équation réduite de la tangente $T_a$ à la courbe de $f$ au point d'abscisse $a$.`, ans: [ex('(2a-2)x-a^2+4', 'y =', { x: [-3, 3], a: [-3, 3] })],
          sol: D(L`
          # Formule avec la lettre $a$
          $f'(x)=2x-2$, donc $y=(2a-2)(x-a)+a^2-2a+4$.
          # Développer
          $y=(2a-2)x-2a^2+2a+a^2-2a+4=(2a-2)x-a^2+4$.
          ? $a$ est un nombre fixé, $x$ est la variable de la droite : on ne les mélange pas.`) },
        { q: L`A. Pour quelles valeurs de $a$ la tangente $T_a$ passe-t-elle par $O$ ?`, ans: [set('a ∈', ['-2', '2'])],
          hints: [L`Une droite passe par $O$ quand son ordonnée à l'origine est nulle.`],
          sol: D(L`
          # Traduire
          $O(0;0)\in T_a$ signifie que l'équation est vraie pour $x=0$ et $y=0$ : $-a^2+4=0$.
          $a^2=4\iff a=-2$ ou $a=2$. Il y a **deux** tangentes : $y=-6x$ et $y=2x$.
          ! Erreur classique : calculer la tangente **au point** d'abscisse 0. Ici, on veut qu'elle **passe par** $O$, en touchant la courbe ailleurs.`) },
        { q: L`B. Montrer que la tangente à la courbe de $g$ au point d'abscisse $a$ passe par $O$ si et seulement si $\varphi(a)=0$, avec $\varphi(a)=g(a)-a\,g'(a)$. Exprimer $\varphi(a)$.`, ans: [ex('-2a^3-3a^2+5', 'φ(a) =', { a: [-3, 3] })],
          sol: D(L`
          # Remplacer par les coordonnées de $O$
          Tangente : $y=g'(a)(x-a)+g(a)$. Pour $x=0$ et $y=0$ : $0=-a\,g'(a)+g(a)$.
          # Calculer
          $g'(a)=3a^2+6a$, donc $a\,g'(a)=3a^3+6a^2$.
          $a^3+3a^2+5-(3a^3+6a^2)=-2a^3-3a^2+5$.`) },
        { q: L`B. Dresser le tableau de variations de $\varphi$ sur $\mathbb R$ et donner ses extremums locaux.`, ans: [tab('Variations de φ', L`-\infty|-1|0|+\infty`, 'var', 'dud', 'φ'), num('minimum local =', '4'), num('maximum local =', '5')],
          sol: D(L`
          # Dériver
          $\varphi'(a)=-6a^2-6a=-6a(a+1)$ : trinôme de racines $-1$ et $0$, avec un coefficient $-6<0$. Il est positif entre les racines.
          ${TV(L`-\infty|-1|0|+\infty`, [[L`\varphi'(a)`, '- 0 + 0 -'], ['var', L`\varphi`, '~d~4~u~5~d~']])}
          $\varphi(-1)=2-3+5=4$ et $\varphi(0)=5$.`) },
        { q: L`B. Calculer $\varphi(1)$, puis conclure : combien de tangentes à la courbe de $g$ passent par $O$ ? Donner l'équation.`, ans: [num('φ(1) =', '0'), num('nombre de tangentes =', '1'), line('9x')],
          sol: D(L`
          # Une solution visible
          $\varphi(1)=-2-3+5=0$ : $a=1$ convient.
          # Il n'y en a pas d'autre
          • Sur $]-\infty;0]$, le minimum de $\varphi$ est 4 : $\varphi(a)\geq4>0$, donc aucune solution.
          • Sur $[0;+\infty[$, $\varphi$ est strictement décroissante : elle ne prend la valeur 0 qu'une seule fois, en $a=1$.
          # Équation
          $g(1)=9$ et $g'(1)=3+6=9$ : $y=9(x-1)+9=9x$.
          > « Une seule tangente à la courbe de $g$ passe par l'origine : la droite d'équation $y=9x$. »`) },
      ],
    },
    {
      id: 'v4-p4', cat: 'v4-param', kind: 'pb', level: 3, time: 18, title: 'Pour quelles valeurs de m est-elle croissante ?', ref: 'type DS classique, famille de fonctions',
      intro: L`Pour tout réel $m$, on pose $f_m(x)=x^3+3x^2+mx+1$ sur $\mathbb R$.`,
      qs: [
        { q: L`Calculer $f_m'(x)$ et le discriminant $\Delta$ de ce trinôme en fonction de $m$.`, ans: [ex('3x^2+6x+m', "f'ₘ(x) =", { x: [-3, 3], m: [-3, 3] }), ex('36-12m', 'Δ =', { m: [-3, 6] })],
          sol: D(L`
          # Dériver ($m$ est un nombre fixé)
          La dérivée de $mx$ est $m$, donc on obtient $3x^2+6x+m$.
          # Discriminant
          $\Delta=6^2-4\times3\times m=36-12m$.`) },
        { q: L`Pour quelles valeurs de $m$ la fonction $f_m$ est-elle croissante sur $\mathbb R$ ?`, ans: [choice('', [L`$m\geq3$`, L`$m\leq3$`, L`$m\geq0$`, L`$m=3$ seulement`], 0)],
          hints: [L`Il faut que la dérivée soit positive ou nulle **partout**. Qu'est-ce que cela impose à $\Delta$ ?`],
          sol: D(L`
          # Traduire
          $f_m$ est croissante sur $\mathbb R$ si et seulement si $3x^2+6x+m\geq0$ pour tout $x$.
          # Trinôme de signe constant
          Le coefficient $3$ est positif : le trinôme reste positif ou nul quand $\Delta\leq0$.
          $36-12m\leq0\iff36\leq12m\iff m\geq3$.
          ! Pour $m=3$, la dérivée vaut $3(x+1)^2$ : elle s'annule une seule fois sans changer de signe, donc la fonction est bien croissante.`) },
        { q: L`On prend $m=-9$. Donner le maximum local et le minimum local.`, ans: [num('maximum local =', '28'), num('atteint en x =', '-3'), num('minimum local =', '-4'), num('atteint en x =', '1')],
          sol: D(L`
          # Factoriser la dérivée
          $3x^2+6x-9=3(x^2+2x-3)=3(x-1)(x+3)$.
          ${TV(L`-\infty|-3|1|+\infty`, [['x-1', '- | - 0 +'], ['x+3', '- 0 + | +'], [L`f'(x)`, '+ 0 - 0 +'], ['var', 'f', '~u~28~d~-4~u~']])}
          En $-3$ : $-27+27+27+1=28$. En $1$ : $1+3-9+1=-4$.`) },
        { q: L`Pour quelle valeur de $m$ la fonction a-t-elle un extremum local en $-2$ ? En quelle autre valeur y a-t-il alors un extremum ?`, ans: [num('m =', '0'), num('autre extremum en x =', '0')],
          sol: D(L`
          # Condition nécessaire
          La dérivée doit s'annuler en $-2$ : $3\times4+6\times(-2)+m=0\iff m=0$.
          # Vérifier le changement de signe
          Pour $m=0$, la dérivée vaut $3x^2+6x=3x(x+2)$ : elle change de signe en $-2$ **et** en $0$.
          ! La vérification est obligatoire : une dérivée nulle ne suffit pas pour avoir un extremum.`) },
        { q: L`Montrer que toutes les courbes passent par un même point. Lequel ?`, ans: [num('abscisse =', '0'), num('ordonnée =', '1')],
          hints: [L`Pour quelle valeur de $x$ le terme $mx$ disparaît-il ?`],
          sol: D(L`
          # Faire disparaître $m$
          Pour $x=0$, le terme $mx$ vaut 0 quel que soit $m$, et l'image est 1.
          Pour un autre $x$, l'image change quand $m$ change : il n'y a pas d'autre point commun.
          > « Toutes les courbes passent par le point de coordonnées $(0;1)$. »`) },
      ],
    },
    {
      id: 'v4-n6', cat: 'v4-open', kind: 'open', level: 2, time: 15, title: 'Le plus grand rectangle sous une parabole', ref: 'type DS classique, optimisation',
      intro: L`On place un rectangle sous la parabole d'équation $y=12-x^2$ : deux sommets sont sur l'axe des abscisses, les deux autres sur la parabole, au-dessus de l'axe. La figure est symétrique par rapport à l'axe des ordonnées.` +
        FIG({ v: [-4, 4, -2, 13], gy: 2, w: 300, h: 300, f: [{ e: '12-x^2' }], l: [[-1.5, 0, -1.5, 9.75], [-1.5, 9.75, 1.5, 9.75], [1.5, 9.75, 1.5, 0]], alt: 'Rectangle symétrique inscrit sous la parabole y = 12 - x²' }),
      qs: [
        { q: L`Quelle est l'aire maximale de ce rectangle, et quelles sont alors ses dimensions ?`, ans: [num('aire maximale =', '32'), num('largeur =', '4'), num('hauteur =', '8')],
          hints: [L`Appelle $x$ l'abscisse du sommet de droite. Quelle est la largeur ? la hauteur ?`, L`$\mathcal A(x)=2x(12-x^2)$. Dérive et factorise.`],
          sol: D(L`
          # Choisir la variable
          Soit $x$ l'abscisse du sommet de droite. La largeur est $2x$ et la hauteur $12-x^2$. Il faut $x>0$ et $12-x^2>0$, donc $x\in]0;2\sqrt3[$.
          # Fonction à maximiser
          $A(x)=2x(12-x^2)=24x-2x^3$.
          # Dériver
          $A'(x)=24-6x^2=6(4-x^2)=6(2-x)(2+x)$. Sur l'intervalle, $2+x>0$ : signe de $2-x$.
          ${TV(L`0|2|2\sqrt3`, [[L`A'(x)`, '+ 0 -'], ['var', 'A', '0~u~32~d~0']])}
          # Conclure
          $A(2)=48-16=32$ ; largeur $2\times2=4$ ; hauteur $12-4=8$.
          > « L'aire est maximale pour un rectangle de largeur 4 et de hauteur 8 : elle vaut 32 unités d'aire. »
          ! La largeur est $2x$, pas $x$ : c'est le piège de cet exercice.
          ~ $4\times8=32$ ✓`) },
      ],
    },

    // ================================================================== DS BLANC N° 2
    {
      id: 'v4-ds-1', cat: 'v4-ds', kind: 'pb', level: 1, time: 14, title: 'DS blanc — Ex. 1 : étude d\'un polynôme', ref: '≈ 4 points',
      intro: L`$f(x)=2x^3+3x^2-12x+1$ sur $[-3\,;2]$.`,
      qs: [
        { q: L`Calculer $f'(x)$ et le factoriser.`, ans: [fx('6(x-1)(x+2)')], sol: D(L`
          # Dériver
          $f'(x)=6x^2+6x-12=6(x^2+x-2)$.
          # Factoriser
          $\Delta=1+8=9$ ; racines $\dfrac{-1-3}2=-2$ et $\dfrac{-1+3}2=1$ : $f'(x)=6(x-1)(x+2)$.
          > « $f$ est un polynôme, donc dérivable sur $[-3;2]$. »`) },
        { q: L`Tableau de signes de $f'$ et tableau de variations de $f$.`, ans: [tab("Signe de f'(x)", '-3|-2|1|2', 'sign', '+-+'), tab('Variations de f', '-3|-2|1|2', 'var', 'udu')],
          sol: D(L`
          # Trinôme avec $a=6>0$ : positif à l'extérieur des racines
          ${TV('-3|-2|1|2', [['x-1', '- | - 0 +'], ['x+2', '- 0 + | +'], [L`f'(x)`, '+ 0 - 0 +'], ['var', 'f', '10~u~21~d~-6~u~5']])}`) },
        { q: L`Maximum et minimum de $f$ sur $[-3;2]$.`, ans: [num('maximum =', '21'), num('minimum =', '-6')],
          sol: D(L`
          # Quatre valeurs
          $f(-3)=-54+27+36+1=10$ ; $f(-2)=-16+12+24+1=21$ ; $f(1)=2+3-12+1=-6$ ; $f(2)=16+12-24+1=5$.
          Maximum $21$ (en $-2$), minimum $-6$ (en 1).`) },
        { q: L`Tangente à la courbe au point d'abscisse 0.`, ans: [line('-12x+1')],
          sol: D(L`
          # Formule
          $f(0)=1$, $f'(0)=-12$ : $y=-12x+1$.
          ~ En 0, la tangente d'un polynôme se lit directement : ce sont les termes $-12x+1$ de $f(x)$.`) },
      ],
    },
    {
      id: 'v4-ds-2', cat: 'v4-ds', kind: 'pb', level: 2, time: 24, title: 'DS blanc — Ex. 2 : variations de 5 fonctions', ref: '≈ 6 points',
      intro: L`Pour chaque fonction, préciser l'ensemble de dérivabilité, calculer la dérivée, étudier son signe et dresser le tableau de variations.`,
      qs: [
        { q: L`a) $f(x)=\dfrac{3x+1}{x-2}$ sur $]2;+\infty[$`, ans: [fx('-7/(x-2)^2', [2.4, 9]), choice('f est', ['strictement décroissante', 'strictement croissante', 'décroissante puis croissante'], 0)],
          sol: D(L`
          # Quotient
          $f'(x)=\dfrac{3(x-2)-(3x+1)\times1}{(x-2)^2}=\dfrac{3x-6-3x-1}{(x-2)^2}=\dfrac{-7}{(x-2)^2}$.
          # Signe
          $-7<0$ et $(x-2)^2>0$ : $f'(x)<0$, $f$ est strictement décroissante sur $]2;+\infty[$.
          > « $f$ est une fonction rationnelle, dérivable sur $]2;+\infty[$ car $x-2\neq0$. »`) },
        { q: L`b) $f(x)=\dfrac{x^2+8}{x-1}$ sur $]1;+\infty[$`, ans: [fx('(x-4)(x+2)/(x-1)^2', [1.3, 8]), tab('Variations', L`1|4|+\infty`, 'var', 'du', 'f', [0]), num('minimum =', '8')],
          sol: D(L`
          # Quotient
          $f'(x)=\dfrac{2x(x-1)-(x^2+8)}{(x-1)^2}=\dfrac{x^2-2x-8}{(x-1)^2}$. $\Delta=4+32=36$, racines $-2$ et $4$ : $f'(x)=\dfrac{(x-4)(x+2)}{(x-1)^2}$.
          # Signe sur $]1;+\infty[$
          $x+2>0$ et $(x-1)^2>0$ : signe de $x-4$.
          ${TV(L`1|4|+\infty`, [['x-4', '. - 0 + .'], [L`f'(x)`, 'B - 0 + .'], ['var', 'f', 'B~d~8~u~']])}
          $f(4)=\dfrac{16+8}3=8$.`) },
        { q: L`c) $f(x)=4\sqrt x-x$ sur $[0;+\infty[$`, ans: [fx('(2-sqrt(x))/sqrt(x)', [0.3, 9]), tab('Variations', L`0|4|+\infty`, 'var', 'ud'), num('maximum =', '4')],
          sol: D(L`
          # Dérivable sur $]0;+\infty[$ seulement
          $f'(x)=\dfrac4{2\sqrt x}-1=\dfrac2{\sqrt x}-1=\dfrac{2-\sqrt x}{\sqrt x}$.
          # Signe
          $2-\sqrt x>0\iff\sqrt x<2\iff x<4$.
          ${TV(L`0|4|+\infty`, [[L`f'(x)`, 'B + 0 - .'], ['var', 'f', '0~u~4~d~']])}
          $f(4)=8-4=4$.
          ! Le piège du domaine : $f$ est **définie** en 0 mais pas **dérivable** en 0. Écris-le, c'est un point facile.`) },
        { q: L`d) $f(x)=-x^4+2x^2+1$ sur $\mathbb R$`, ans: [fx('-4x(x-1)(x+1)'), tab("Signe de f'(x)", L`-\infty|-1|0|1|+\infty`, 'sign', '+-+-'), num('maximum =', '2')],
          sol: D(L`
          # Dériver et factoriser
          $f'(x)=-4x^3+4x=-4x(x^2-1)=-4x(x-1)(x+1)$.
          ${TV(L`-\infty|-1|0|1|+\infty`, [['-4x', '+ | + 0 - | -'], ['x-1', '- | - | - 0 +'], ['x+1', '- 0 + | + | +'], [L`f'(x)`, '+ 0 - 0 + 0 -'], ['var', 'f', '~u~2~d~1~u~2~d~']])}
          $f(1)=f(-1)=-1+2+1=2$ et $f(0)=1$ (minimum local).
          ! $-4x$ est positif **avant** 0 : sa ligne commence par $+$.`) },
        { q: L`e) $f(x)=\sqrt{6x-x^2}$ sur $[0;6]$ (on rappelle que $(\sqrt u)'=\dfrac{u'}{2\sqrt u}$)`, ans: [fx('(3-x)/sqrt(6x-x^2)', [0.3, 5.7]), tab('Variations', '0|3|6', 'var', 'ud'), num('maximum =', '3')],
          sol: D(L`
          # Ensemble de dérivabilité
          $6x-x^2=x(6-x)>0$ sur $]0;6[$ : $f$ est dérivable sur $]0;6[$ (pas aux bornes, où la racine s'annule).
          # Dériver
          $f'(x)=\dfrac{6-2x}{2\sqrt{6x-x^2}}=\dfrac{3-x}{\sqrt{6x-x^2}}$, du signe de $3-x$.
          ${TV('0|3|6', [[L`f'(x)`, 'B + 0 - B'], ['var', 'f', '0~u~3~d~0']])}
          $f(3)=\sqrt{18-9}=\sqrt9=3$.`) },
      ],
    },
    {
      id: 'v4-ds-3', cat: 'v4-ds', kind: 'pb', level: 2, time: 12, title: 'DS blanc — Ex. 3 : démontrer une inégalité', ref: '≈ 2,5 points',
      intro: L`On veut montrer que, pour tout $x\geq0$, $x^3\geq12x-16$. On pose $h(x)=x^3-12x+16$.`,
      qs: [
        { q: L`Étudier les variations de $h$ sur $[0;+\infty[$ et donner son minimum.`, ans: [fx('3(x-2)(x+2)', null, null, "h'(x) ="), tab('Variations de h', L`0|2|+\infty`, 'var', 'du', 'h'), num('minimum =', '0')],
          sol: D(L`
          # Dériver
          $h'(x)=3x^2-12=3(x-2)(x+2)$. Sur $[0;+\infty[$, $x+2>0$ : signe de $x-2$.
          ${TV(L`0|2|+\infty`, [['x-2', '- 0 +'], ['x+2', '+ | +'], [L`h'(x)`, '- 0 +'], ['var', 'h', '16~d~0~u~']])}
          $h(2)=8-24+16=0$.`) },
        { q: L`Conclure. Pour quelle valeur de $x$ y a-t-il égalité ?`, ans: [choice('Pour tout x ≥ 0 :', [L`$h(x)\geq h(2)=0$, donc $x^3\geq12x-16$`, L`$h(x)\leq h(0)=16$, donc $x^3\leq12x$`, L`$h'(x)\geq0$, donc $x^3\geq12x-16$`], 0), num('égalité pour x =', '2')],
          sol: D(L`
          # Utiliser le minimum
          Le minimum de $h$ sur $[0;+\infty[$ est 0, donc $h(x)\geq0$ : $x^3-12x+16\geq0$, soit $x^3\geq12x-16$.
          Égalité quand le minimum est atteint : $x=2$ ($8=24-16$ ✓).
          > « Pour tout $x\geq0$, $h(x)\geq h(2)=0$, donc $x^3\geq12x-16$. »`) },
        { q: L`Montrer que $h(x)=(x-2)^2(x+4)$. L'inégalité est-elle encore vraie pour $x=-5$ ?`, ans: [fn('(x-2)^2(x+4)', 'h(x) ='), vf(false)],
          sol: D(L`
          # Développer
          $(x^2-4x+4)(x+4)=x^3+4x^2-4x^2-16x+4x+16=x^3-12x+16$ ✓
          # Tester
          $h(-5)=(-7)^2\times(-1)=-49<0$ : l'inégalité est **fausse** en $-5$. Elle est vraie exactement pour $x\geq-4$.`) },
      ],
    },
    {
      id: 'v4-ds-4', cat: 'v4-ds', kind: 'pb', level: 3, time: 14, title: 'DS blanc — Ex. 4 : la canette économique', ref: '≈ 3 points',
      intro: L`Une canette cylindrique fermée, de rayon $r$ et de hauteur $h$ (en cm), a un volume de $16\pi$ cm³. On veut une surface de métal minimale.`,
      qs: [
        { q: L`Exprimer $h$ en fonction de $r$, puis montrer que $S(r)=2\pi r^2+\dfrac{32\pi}r$.`, ans: [ex('16/r^2', 'h =', { r: [0.5, 6] }), ex('2pi r^2+32pi/r', 'S(r) =', { r: [0.5, 6] })],
          hints: [L`Volume : $\pi r^2h$. Surface : deux disques $\pi r^2$ et un rectangle enroulé de $2\pi r$ sur $h$.`],
          sol: D(L`
          # Volume
          $\pi r^2h=16\pi\iff h=\dfrac{16}{r^2}$.
          # Surface
          Deux disques : $2\pi r^2$. Le côté, déroulé, est un rectangle $2\pi r\times h$ : $2\pi r\times\dfrac{16}{r^2}=\dfrac{32\pi}r$.
          $S(r)=2\pi r^2+\dfrac{32\pi}r$.`) },
        { q: L`Montrer que $S'(r)=\dfrac{4\pi(r^3-8)}{r^2}$ et dresser le tableau de $S$ sur $]0;+\infty[$.`, ans: [ex('4pi(r^3-8)/r^2', "S'(r) =", { r: [0.5, 6] }), tab('Variations de S', L`0|2|+\infty`, 'var', 'du', 'S', [0], 'r')],
          sol: D(L`
          # Dériver
          $S'(r)=4\pi r-\dfrac{32\pi}{r^2}=\dfrac{4\pi r^3-32\pi}{r^2}=\dfrac{4\pi(r^3-8)}{r^2}$.
          # Signe
          $r^3>8\iff r>2$, car la fonction cube est croissante et $2^3=8$.
          ${TV(L`0|2|+\infty`, [['r^3-8', '. - 0 + .'], [L`S'(r)`, 'B - 0 + .'], ['var', 'S', L`B~d~24\pi~u~`]])}`) },
        { q: L`Dimensions et surface minimale.`, ans: [num('r (cm) =', '2'), num('h (cm) =', '4'), num('S min (cm²) =', '24pi')],
          sol: D(L`
          # Calculer
          $r=2$, $h=\dfrac{16}4=4$, $S(2)=8\pi+16\pi=24\pi$.
          > « La surface est minimale pour un rayon de 2 cm et une hauteur de 4 cm : elle vaut $24\pi$ cm². »
          ~ La hauteur est égale au diamètre : c'est toujours le cas pour une boîte cylindrique optimale.`) },
      ],
    },
    {
      id: 'v4-ds-5', cat: 'v4-ds', kind: 'pb', level: 3, time: 11, title: 'DS blanc — Ex. 5 : retrouver les paramètres', ref: '≈ 2,5 points',
      intro: L`$f(x)=ax+\dfrac bx$ sur $]0;+\infty[$. On sait que $f$ admet en $x=3$ un minimum égal à 12.`,
      qs: [
        { q: L`Exprimer $f'(x)$, puis traduire l'énoncé par deux équations pour trouver $a$ et $b$.`, ans: [ex('a-b/x^2', "f'(x) =", { x: [0.5, 5], a: [-3, 3], b: [-3, 3] }), num('a =', '2'), num('b =', '18')],
          sol: D(L`
          # Dériver
          $f'(x)=a-\dfrac b{x^2}$.
          # Deux informations
          Extremum en 3 : $f'(3)=0\iff a-\dfrac b9=0\iff b=9a$.
          Valeur 12 : $f(3)=3a+\dfrac b3=12$. On remplace $b$ : $3a+3a=12$, donc $a=2$ et $b=18$.`) },
        { q: L`Vérifier que c'est bien un minimum.`, ans: [fx('2(x-3)(x+3)/x^2', [0.4, 8]), tab('Variations de f', L`0|3|+\infty`, 'var', 'du', 'f', [0])],
          sol: D(L`
          # Étudier $f(x)=2x+\dfrac{18}x$
          $f'(x)=2-\dfrac{18}{x^2}=\dfrac{2(x^2-9)}{x^2}=\dfrac{2(x-3)(x+3)}{x^2}$, du signe de $x-3$ sur $]0;+\infty[$.
          ${TV(L`0|3|+\infty`, [['x-3', '. - 0 + .'], [L`f'(x)`, 'B - 0 + .'], ['var', 'f', 'B~d~12~u~']])}
          $f(3)=6+6=12$ ✓ : $f'$ passe de $-$ à $+$, c'est bien un minimum.
          ! Cette étape compte dans le barème : $f'(3)=0$ seul ne prouve pas l'extremum.`) },
      ],
    },
  ];

  Lecons.add('ch4', [], PROBS);
})();
