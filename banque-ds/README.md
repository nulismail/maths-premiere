# Banque de DS — profil du prof et types d'exercices

Cette banque sert à **prévoir les prochains DS** et à écrire des exercices du même type.
On y ajoute chaque DS reçu (photo → transcription, barème, corrigé, types).
**Pas de nom d'élève** dans ces fichiers.

À relire avant :
- de créer des exercices « type DS » ;
- de faire une prédiction ;
- de corriger un DS blanc.

## DS enregistrés

| Fichier | Chapitre | Type | Durée | Barème |
|---|---|---|---|---|
| [ch3-formative1-versionA.md](ch3-formative1-versionA.md) | Ch. 3 Dérivation | Évaluation formative, Version A | 25 min | /10 |
| [2026-12-04-ch3-sommatif-versionB.md](2026-12-04-ch3-sommatif-versionB.md) | Ch. 3 Dérivation | Évaluation sommative, Version B | 75 min | /20 (18 + 2 rédaction) |
| [prediction-ch4-variations.md](prediction-ch4-variations.md) | Ch. 4 Variations | **Prédiction** (pas encore passé) | 75 min | /20 |

Sur le site, ces DS sont dans l'onglet **📝 Mes DS** (`public/ds.js`) :
- le corrigé du DS ;
- un exercice « même type » (Version C) pour chaque exercice ;
- le DS prédit.

## Profil du prof (d'après 2 évaluations)

### Format

- Il y a deux évaluations par chapitre :
  - une **formative** : 25 min, notée /10 ;
  - puis une **sommative** : 75 min, notée /20.
- **Plusieurs versions** (A, B…) du même sujet circulent dans la classe : même structure, nombres différents.
  - S'entraîner sur une « Version C » avec d'autres nombres est donc exactement le bon entraînement.
- **Calculatrice interdite.**
  - Les calculs sont faits pour tomber juste : racines entières, fractions simples.
  - Les approximations se font à la main, par approximation affine.
- La sommative note **2 points de rédaction** :
  - phrases de conclusion ;
  - justification des signes ;
  - notations correctes.
- Consigne explicite de la sommative : **« préciser les ensembles de dérivabilité »**.
  - Chaque calcul de dérivée doit commencer par « $f$ est dérivable sur … ».

### Plan type de la sommative (5 exercices, du plus mécanique au plus « problème »)

| N° | Type | Points | Temps conseillé | Contenu du ch. 3 |
|---|---|---|---|---|
| 1 | **Définition / calcul de base** | 4 | 12 min | Taux de variation $\frac{f(a+h)-f(a)}{h}$, nombre dérivé par la limite, interprétation (tangente horizontale), tangente, approximation affine |
| 2 | **Calcul technique en série** | 6 | 22 min | 5 dérivées a)→e) de difficulté croissante, **avec ensembles de dérivabilité** : somme, produit, quotient, $(u)^2$, $\sqrt{u}$ (la e) est un piège de domaine) |
| 3 | **Conditions sur la tangente** | 2,5 | 10 min | Tangente horizontale ($f'(x)=0$), parallèle à une droite donnée ($f'(x)=m$), équation en un point |
| 4 | **Problème guidé avec paramètre** | 2,5 | 12 min | Tangentes communes à deux paraboles : $T_a$, $U_b$, système $a+b=\dots$, $a^2+b^2=\dots$ |
| 5 | **Retrouver des paramètres** | 3 | 12 min | $F(x)=\frac{a}{x+b}$ et une tangente donnée → $F(x_0)$ et $F'(x_0)$ → système |
| — | Rédaction | 2 | — | — |

### Plan type de la formative (4 exercices courts)

| N° | Type | Points |
|---|---|---|
| 1 | Taux de variation entre deux valeurs, puis en $a+h$ → nombre dérivé | 2 |
| 2 | Lecture graphique : $f(a)$, $f'(a)$ (pente de la tangente tracée), équation | 2 |
| 3 | Nombre dérivé par la limite + tangente + « le point … est-il sur la tangente ? » | 3 |
| 4 | Approximation affine de $\sqrt x$ (ou autre) + « est-ce exact ? » | 3 |

## Taxonomie des types d'exercices (à compléter à chaque nouveau DS)

Format d'une ligne : `code` — description — DS où il est apparu — fréquence.

- `DEF-TAUX` — taux de variation, $\frac{f(a+h)-f(a)}{h}$, limite → $f'(a)$. Apparu en formative A ex. 1 et 3, et en sommative B ex. 1. **3 fois.**
- `LECT-GRAPH` — lire $f(a)$ et $f'(a)$ sur un graphique (pente de la tangente). Apparu en formative A ex. 2. 1 fois.
- `TANG-EQ` — équation de tangente $y=f'(a)(x-a)+f(a)$. Apparu en formative A ex. 2, 3, 4 et en sommative B ex. 1, 3. **5 fois : tombe toujours.**
- `APPROX-AFF` — approximation affine $f(a+h)\approx f(a)+f'(a)h$. Apparu en formative A ex. 4 et en sommative B ex. 1. 2 fois.
- `CALC-DER` — série de dérivées avec ensembles de dérivabilité. Apparu en sommative B ex. 2. 1 fois, mais 6 points.
- `DOM-DER` — ensemble de dérivabilité, avec le piège de $\sqrt{u}$ en $u=0$. Apparu en sommative B ex. 2. 1 fois.
- `TANG-COND` — tangente horizontale, ou parallèle à une droite. Apparu en sommative B ex. 3. 1 fois.
- `TANG-COMMUNE` — tangente commune à deux courbes, avec paramètres $a$ et $b$. Apparu en sommative B ex. 4. 1 fois.
- `PARAM` — retrouver $a$ et $b$ à partir de conditions sur $f$ et $f'$. Apparu en sommative B ex. 5. 1 fois.
- `POINT-SUR-T` — vérifier qu'un point appartient à une tangente. Apparu en formative A ex. 3. 1 fois.
- `EXACT?` — l'approximation est-elle exacte ? (on élève au carré). Apparu en formative A ex. 4. 1 fois.

## Comment prédire le prochain DS

1. **Garder le même squelette en 5 exercices**, transposé au nouveau chapitre :
   - 1 : définitions et calcul de base ;
   - 2 : série technique a)→e) avec piège ;
   - 3 : conditions ;
   - 4 : problème guidé avec paramètre ;
   - 5 : retrouver des paramètres.
2. **Réutiliser les types qui sont déjà tombés plusieurs fois** (`TANG-EQ`, `DEF-TAUX`) : ils reviennent sous une autre forme.
   - Exemple : au ch. 4, on étudie une fonction puis on demande sa tangente.
3. Les nombres sont choisis pour que **tout se fasse sans calculatrice** :
   - racines entières ;
   - discriminants carrés parfaits.
4. Penser à la Version A/B : la prédiction donne la structure ; l'entraînement se fait sur plusieurs jeux de nombres.

Après chaque vrai DS, comparer avec la prédiction :
- noter ce qui était juste ou faux dans `prediction-….md` ;
- mettre à jour les fréquences ci-dessus.
