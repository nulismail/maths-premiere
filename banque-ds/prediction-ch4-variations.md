# Prédiction — DS du chapitre 4 « Variations et courbes représentatives »

- Faite le 2026-12-04, à partir du profil du prof (voir README) et du manuel (p. 150 à 164).
- Sur le site : onglet 📝 Mes DS → « 🔮 DS prédit — Ch. 4 Variations ». Il peut être lancé en DS blanc de 75 min.

## Raisonnement

Le prof garde le même squelette en 5 exercices, du plus mécanique au plus « problème ».
Pour le ch. 4, chaque exercice prend la forme suivante :

| N° | Type attendu | Pourquoi |
|---|---|---|
| 1 | Étude complète d'un polynôme de degré 3 + tangente + extremums sur un intervalle | Équivalent de l'ex. 1 du ch. 3 ; `TANG-EQ` tombe à chaque fois |
| 2 | Série a)→e) : variations de 5 fonctions, de difficulté croissante (quotient, $\sqrt x$, bicarrée, $x+\frac{c}{x-1}$) | Équivalent de la série de dérivées (6 pts) |
| 3 | Démontrer une inégalité, ou la position d'une courbe par rapport à sa tangente | « Conditions » : signe de $f-g$, fonction auxiliaire |
| 4 | Optimisation guidée (aire, volume, coût) | « Problème avec paramètre » |
| 5 | Retrouver $a$ et $b$ à partir d'un extremum donné ($f'(x_0)=0$ et $f(x_0)$ connu) | Équivalent exact de l'ex. 5 du ch. 3 (`PARAM`) |

## Le DS prédit (corrigé sur le site)

### Ex. 1 — étude d'un polynôme

Énoncé : $f(x)=x^3-3x^2-9x+5$.

Corrigé :
- $f'(x)=3(x-3)(x+1)$.
- Maximum local : $f(-1)=10$.
- Minimum local : $f(3)=-22$.
- Tangente en 0 : $y=-9x+5$.
- Sur $[0;5]$ : le minimum est $-22$, le maximum est $10$.

### Ex. 2 — variations de cinq fonctions

**a)** $\frac{2x-1}{x+3}$
- $f'(x)=\frac{7}{(x+3)^2}$.
- La fonction est croissante.

**b)** $\frac{x^2+5}{x-2}$ sur $]2;+\infty[$
- $f'(x)=\frac{(x-5)(x+1)}{(x-2)^2}$.
- Minimum : 10, atteint en 5.

**c)** $x-2\sqrt x$
- Minimum : $-1$, atteint en 1.

**d)** $x^4-2x^2+3$
- Minimum : 2, atteint en $\pm1$.
- Maximum local : 3, atteint en 0.

**e)** $x+1+\frac4{x-1}$ sur $]1;+\infty[$
- Minimum : 6, atteint en 3.

### Ex. 3 — inégalité

Énoncé : montrer que $x^3\geq3x-2$ pour tout $x\geq0$.

Corrigé :
- On pose $h(x)=x^3-3x+2$.
- Le minimum de $h$ sur $[0;+\infty[$ est $h(1)=0$.
- Autre méthode : $h(x)=(x-1)^2(x+2)$.

### Ex. 4 — optimisation

Énoncé : rectangle sous la parabole $y=12-x^2$.

Corrigé :
- Aire : $A(x)=24x-2x^3$.
- Maximum : 32, atteint en $x=2$.
- Le rectangle mesure $4\times8$.

### Ex. 5 — retrouver des paramètres

Énoncé : $f(x)=\frac{ax+b}{x^2+1}$ admet un extremum égal à 2 en $x=1$.

Corrigé :
- $b=0$ et $a=4$.
- C'est un maximum.

## Après le vrai DS

Comparer avec la prédiction :
- quels types sont tombés ;
- ce qui n'était pas prévu ;
- le barème réel.

Puis mettre à jour le README (fréquences, plan type).
