# Évaluation sommative — Chapitre Dérivation — Version B

- Date : 2026-12-04.
- Durée : 75 min.
- Note : /20, soit 18 points d'exercices + 2 points de rédaction.
- Calculatrice interdite.
- Consigne : préciser les ensembles de dérivabilité.
- Sur le site : onglet 📝 Mes DS → « DS sommatif — Dérivation (Version B) ».
  - Les exercices du même type sont dans « Version C ».

## Ex. 1 (4 pts) — `DEF-TAUX`, `TANG-EQ`, `APPROX-AFF`

Énoncé : $f(x)=x^2+2x+2$.
1. Taux de variation entre $-1$ et $-1+h$.
2. Dérivabilité en $-1$, $f'(-1)$, interprétation.
3. Tangente au point d'abscisse 1.
4. Valeur approchée de $f(1{,}02)$.

Corrigé :
- $f(-1)=1$ et $f(-1+h)=h^2+1$, donc le taux vaut $h$.
- La limite est finie : $f'(-1)=0$. La tangente est **horizontale** (sommet de la parabole).
- $f(1)=5$ et $f'(1)=4$, donc la tangente est $y=4x+1$.
- $f(1{,}02)\approx5{,}08$ (valeur exacte : $5{,}0804$).

## Ex. 2 (6 pts) — `CALC-DER`, `DOM-DER`

**a)** $u(x)=2x^5-\frac4{x^3}+3\sqrt x$
- Dérivable sur $]0;+\infty[$.
- $u'(x)=10x^4+\frac{12}{x^4}+\frac{3}{2\sqrt x}$.

**b)** $v(x)=(x^2+2)(3x-1)$
- Dérivable sur $\mathbb R$.
- $v'(x)=9x^2-2x+6$.

**c)** $w(x)=\frac{x^2-4}{x+1}$
- Dérivable sur $\mathbb R\setminus\{-1\}$.
- $w'(x)=\frac{x^2+2x+4}{(x+1)^2}$.

**d)** $r(x)=(2\sqrt x-x)^2$
- Dérivable sur $]0;+\infty[$.
- $r'(x)=4-6\sqrt x+2x$.

**e)** $s(x)=\sqrt{\frac{x}{x-1}}$
- Dérivable sur $]-\infty;0[\cup]1;+\infty[$.
- Piège : $s$ est définie en 0 mais pas dérivable en 0.
- $s'(x)=\frac{-1}{2(x-1)^2\sqrt{x/(x-1)}}$.

Pièges notés :
- signe de $\left(\frac{1}{x^3}\right)'$ ;
- $(uv)'\neq u'v'$ ;
- dérivabilité de $\sqrt{u}$ seulement quand $u>0$.

## Ex. 3 (2,5 pts) — `TANG-COND`, `TANG-EQ`

Énoncé : $g(x)=x^3+3x^2-1$, donc $g'(x)=3x(x+2)$.

Corrigé :
- Tangentes horizontales en $x=0$ et $x=-2$.
- Tangentes parallèles à $y=9x+1$ : on résout $g'(x)=9$, d'où $x=1$ ou $x=-3$.
- Tangente en $-1$ : $y=-3x-2$.

## Ex. 4 (2,5 pts) — `TANG-COMMUNE`

Énoncé : $p(x)=(x-1)^2$ et $q(x)=-(x-1)^2-18$.

Corrigé :
- $T_a : y=2(a-1)x+1-a^2$.
- $U_b : y=-2(b-1)x+b^2-19$.
- On a $T_a=U_b$ si et seulement si $a+b=2$ et $a^2+b^2=20$.
- Donc $(a,b)=(4,-2)$ ou $(-2,4)$.
- Tangentes communes : $y=6x-15$ et $y=-6x-3$.

## Ex. 5 (3 pts) — `PARAM`

Énoncé : $F(x)=\frac{a}{x+b}$. La droite $y=-3x+3$ est tangente à la courbe de $F$ en 3.

Corrigé :
- $F(3)=-6$ et $F'(3)=-3$.
- On obtient $\frac{a}{3+b}=-6$ et $\frac{a}{(3+b)^2}=3$.
- En divisant : $3+b=-2$, donc $b=-5$ et $a=12$.

## Exercices du même type (Version C, sur le site)

- **C1** : $f(x)=2x^2-3x+1$.
  - Taux $2h+1$ et $f'(1)=1$.
  - Sommet $\left(\frac34;-\frac18\right)$.
  - Tangente en 2 : $y=5x-7$.
  - $f(1{,}98)\approx2{,}9$.
- **C2** :
  - a) $3x^4-\frac2{x^2}+5\sqrt x$.
  - b) $(2x^2-1)(x+3)$.
  - c) $\frac{x^2+3}{x-2}$.
  - d) $(\sqrt x+2x)^2$.
  - e) $\sqrt{\frac{x}{x+1}}$ sur $]-\infty;-1[\cup]0;+\infty[$.
- **C3** : $g(x)=x^3-3x^2+2$.
  - Tangentes horizontales en 0 et 2.
  - Tangentes parallèles à $y=9x-4$ en 3 et $-1$.
  - Tangente en 1 : $y=-3x+3$.
- **C4** : $p(x)=(x+1)^2$ et $q(x)=-(x+1)^2-8$.
  - $a=1$ ou $a=-3$.
  - Tangentes communes $y=4x$ et $y=-4x-8$.
- **C5** : $F(x)=\frac{a}{x+b}$, tangente $y=2x-6$ en 1.
  - $b=1$ et $a=-8$.
