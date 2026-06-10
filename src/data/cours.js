export const matieres = [
  {
    id: "electricite",
    nom: "Électricité & Circuits",
    icon: "⚡",
    couleur: "from-yellow-500 to-orange-500",
    description: "Lois fondamentales, circuits AC/DC, puissance",
    chapitres: [
      {
        id: "lois-fondamentales",
        titre: "Lois fondamentales",
        contenu: `## Loi d'Ohm
La loi d'Ohm relie la tension, le courant et la résistance :

**U = R × I**

- U : tension en Volts (V)
- R : résistance en Ohms (Ω)
- I : courant en Ampères (A)

## Lois de Kirchhoff

### Loi des nœuds (courants)
La somme algébrique des courants entrants et sortants d'un nœud est nulle :
**ΣI = 0**

### Loi des mailles (tensions)
La somme algébrique des tensions dans une maille fermée est nulle :
**ΣU = 0**

## Puissance électrique
- **P = U × I** (puissance apparente en W)
- **P = R × I²** (par la loi d'Ohm)
- **P = U²/R** (par la loi d'Ohm)

## Énergie électrique
**W = P × t** (en Joules ou Wh)`,
        formules: [
          { nom: "Loi d'Ohm", formule: "U = R × I" },
          { nom: "Puissance", formule: "P = U × I = R × I² = U²/R" },
          { nom: "Énergie", formule: "W = P × t" },
        ],
      },
      {
        id: "circuits-ac",
        titre: "Circuits en régime sinusoïdal (AC)",
        contenu: `## Signal sinusoïdal
Un signal sinusoïdal est défini par :
**u(t) = U_max × sin(ωt + φ)**

- U_max : amplitude maximale (V)
- ω = 2πf : pulsation (rad/s)
- f : fréquence (Hz), en France f = 50 Hz
- φ : phase initiale (rad)

## Valeur efficace (RMS)
**U_eff = U_max / √2 ≈ 0,707 × U_max**

En France, 230 V efficace → U_max ≈ 325 V

## Impédances

### Résistance (R)
- Z_R = R
- Pas de déphasage : φ = 0°

### Inductance (L)
- Z_L = jLω = jX_L
- X_L = Lω = 2πfL
- Courant en retard de 90° : φ = +90°

### Condensateur (C)
- Z_C = 1/(jCω) = -jX_C
- X_C = 1/(Cω) = 1/(2πfC)
- Courant en avance de 90° : φ = -90°

## Circuit RLC série
**Z = √(R² + (X_L - X_C)²)**
**φ = arctan((X_L - X_C)/R)**

## Résonance série
À la résonance : X_L = X_C
**f_r = 1/(2π√(LC))**`,
        formules: [
          { nom: "Pulsation", formule: "ω = 2πf" },
          { nom: "Valeur efficace", formule: "U_eff = U_max / √2" },
          { nom: "Réactance inductive", formule: "X_L = Lω = 2πfL" },
          { nom: "Réactance capacitive", formule: "X_C = 1/(Cω)" },
          { nom: "Impédance RLC", formule: "Z = √(R² + (X_L - X_C)²)" },
          { nom: "Résonance", formule: "f_r = 1/(2π√(LC))" },
        ],
      },
      {
        id: "puissance-ac",
        titre: "Puissance en régime AC",
        contenu: `## Triangle des puissances

### Puissance active P (W)
Puissance réellement consommée :
**P = U × I × cos(φ)**

### Puissance réactive Q (VAR)
Puissance échangée sans être consommée :
**Q = U × I × sin(φ)**

### Puissance apparente S (VA)
**S = U × I**
**S = √(P² + Q²)**

## Facteur de puissance
**cos(φ) = P/S**

Un facteur de puissance proche de 1 est idéal (moins de pertes).

## Compensation de l'énergie réactive
Pour améliorer le cos(φ), on installe des condensateurs en parallèle :
**Q_C = P × (tan φ₁ - tan φ₂)**

## Système triphasé
- Tension simple : U_s (tension entre une phase et le neutre)
- Tension composée : U_c = U_s × √3 (tension entre deux phases)
- En France : U_s = 230 V, U_c = 400 V

**P = 3 × U_s × I × cos(φ) = √3 × U_c × I × cos(φ)**`,
        formules: [
          { nom: "Puissance active", formule: "P = U × I × cos(φ)" },
          { nom: "Puissance réactive", formule: "Q = U × I × sin(φ)" },
          { nom: "Puissance apparente", formule: "S = U × I = √(P² + Q²)" },
          { nom: "Facteur de puissance", formule: "cos(φ) = P/S" },
          { nom: "Triphasé", formule: "P = √3 × Uc × I × cos(φ)" },
        ],
      },
    ],
  },
  {
    id: "machines-electriques",
    nom: "Machines Électriques",
    icon: "⚙️",
    couleur: "from-blue-500 to-cyan-500",
    description: "Transformateurs, moteurs AC/DC, alternateurs",
    chapitres: [
      {
        id: "transformateur",
        titre: "Transformateur",
        contenu: `## Principe de fonctionnement
Le transformateur utilise l'induction électromagnétique pour transférer de l'énergie entre deux circuits.

## Rapport de transformation
**m = U₂/U₁ = N₂/N₁ = I₁/I₂**

- N₁ : nombre de spires au primaire
- N₂ : nombre de spires au secondaire
- U₁, U₂ : tensions primaire/secondaire
- I₁, I₂ : courants primaire/secondaire

## Transformateur idéal
- Pas de pertes : P₁ = P₂
- U₁ × I₁ = U₂ × I₂

## Pertes réelles

### Pertes Joule (cuivre)
Dues à la résistance des bobinages :
**P_J = R₁ × I₁² + R₂ × I₂²**
Mesurées par l'essai en court-circuit.

### Pertes fer (magnétiques)
Dues à l'hystérésis et aux courants de Foucault :
Mesurées par l'essai à vide.

## Rendement
**η = P₂/P₁ = P₂/(P₂ + pertes)**

## Essai à vide
Mesure les pertes fer P₀ et le courant magnétisant I₀.

## Essai en court-circuit
Mesure les pertes Joule à pleine charge et l'impédance de court-circuit.`,
        formules: [
          { nom: "Rapport de transformation", formule: "m = U₂/U₁ = N₂/N₁ = I₁/I₂" },
          { nom: "Conservation puissance", formule: "U₁I₁ = U₂I₂ (idéal)" },
          { nom: "Rendement", formule: "η = P₂/(P₂ + P_fer + P_Joule)" },
        ],
      },
      {
        id: "moteur-asynchrone",
        titre: "Moteur Asynchrone Triphasé",
        contenu: `## Principe
Le moteur asynchrone (ou moteur à induction) est le moteur industriel le plus répandu.
Le champ tournant créé par le stator induit des courants dans le rotor.

## Vitesse de synchronisme
**n_s = 60f/p** (tr/min) ou **n_s = f/p** (tr/s)

- f : fréquence du réseau (50 Hz)
- p : nombre de paires de pôles

## Glissement
Le rotor tourne légèrement moins vite que le champ tournant :
**g = (n_s - n)/n_s**

- g ≈ 0,02 à 0,08 (2 à 8%) en fonctionnement normal
- g = 1 : rotor bloqué (démarrage)
- g = 0 : vitesse synchrone (impossible en charge)

## Vitesse de rotation
**n = n_s × (1 - g)**

## Fréquence des courants rotoriques
**f_r = g × f**

## Puissance et couple

### Puissance absorbée (stator)
P₁ = √3 × U × I × cos(φ)

### Puissance transmise au rotor (Ptr)
Ptr = P₁ - pertes stator

### Puissance mécanique
**P_mec = Ptr × (1 - g)**

### Couple utile
**T = P_mec / Ω** avec Ω = 2πn/60 (rad/s)

## Couplage étoile/triangle
- **Étoile (Y)** : démarrage (courant réduit)
- **Triangle (Δ)** : fonctionnement normal`,
        formules: [
          { nom: "Vitesse synchronisme", formule: "ns = 60f/p (tr/min)" },
          { nom: "Glissement", formule: "g = (ns - n)/ns" },
          { nom: "Vitesse rotor", formule: "n = ns(1-g)" },
          { nom: "Puissance mécanique", formule: "Pmec = Ptr × (1-g)" },
          { nom: "Couple", formule: "T = Pmec/Ω" },
        ],
      },
      {
        id: "moteur-dc",
        titre: "Machine à Courant Continu",
        contenu: `## Principe
La machine DC utilise un commutateur (collecteur + balais) pour redresser le courant.

## Force électromotrice (FEM)
**E = k × Φ × n**

- k : constante de la machine
- Φ : flux inducteur (Wb)
- n : vitesse de rotation (tr/s ou tr/min)

## Équation électrique
**U = E + R_a × I_a** (moteur)
**E = U + R_a × I_a** (génératrice)

- R_a : résistance d'induit
- I_a : courant d'induit

## Couple électromagnétique
**T = k × Φ × I_a**

## Types d'excitation

### Excitation séparée / aimants permanents
Flux constant → n proportionnelle à U, T proportionnel à I

### Excitation shunt (dérivation)
Bobinage excitateur en parallèle avec l'induit.
Vitesse quasi-constante sous charge.

### Excitation série
Bobinage excitateur en série avec l'induit.
Fort couple au démarrage, vitesse variable.

## Variation de vitesse
**n = (U - R_a × I_a) / (k × Φ)**

On peut varier la vitesse en changeant U ou Φ.`,
        formules: [
          { nom: "FEM", formule: "E = k × Φ × n" },
          { nom: "Équation moteur", formule: "U = E + Ra × Ia" },
          { nom: "Couple", formule: "T = k × Φ × Ia" },
          { nom: "Vitesse", formule: "n = (U - Ra×Ia)/(k×Φ)" },
        ],
      },
    ],
  },
  {
    id: "electronique-puissance",
    nom: "Électronique de Puissance",
    icon: "🔌",
    couleur: "from-purple-500 to-pink-500",
    description: "Redresseurs, onduleurs, hacheurs, thyristors",
    chapitres: [
      {
        id: "redresseurs",
        titre: "Redresseurs",
        contenu: `## Redresseur monophasé non commandé

### Mono-alternance (1 diode)
- Valeur moyenne : **U_moy = U_max/π ≈ 0,318 × U_max**
- Valeur efficace : **U_eff = U_max/2**
- Taux d'ondulation élevé

### Double alternance (pont de Graetz - 4 diodes)
- Valeur moyenne : **U_moy = 2×U_max/π ≈ 0,637 × U_max**
- Taux d'ondulation plus faible
- Fréquence d'ondulation : 2×f

## Redresseur triphasé

### Simple alternance (3 diodes)
- U_moy ≈ 1,17 × U_s_max

### Double alternance (6 diodes - PD3)
- **U_moy ≈ 2,34 × U_s = 1,35 × U_c**
- Très faible ondulation

## Redresseur commandé (thyristors)
L'angle d'amorçage α permet de régler la tension de sortie :
**U_moy = U₀ × cos(α)**
avec U₀ = valeur moyenne à α = 0°

## Filtrage
- Condensateur en parallèle : lisse la tension
- Inductance en série : lisse le courant`,
        formules: [
          { nom: "Pont de Graetz", formule: "Umoy = 2Umax/π ≈ 0,637 Umax" },
          { nom: "Triphasé 6 diodes", formule: "Umoy ≈ 2,34 × Us = 1,35 × Uc" },
          { nom: "Redresseur commandé", formule: "Umoy = U₀ × cos(α)" },
        ],
      },
      {
        id: "hacheurs",
        titre: "Hacheurs (Convertisseurs DC-DC)",
        contenu: `## Principe
Un hacheur convertit une tension continue en une autre tension continue à l'aide d'un interrupteur commandé (IGBT, MOSFET).

## Rapport cyclique
**α = t_on / T** avec T = période de commutation

## Hacheur série (Buck - abaisseur)
Tension de sortie inférieure à l'entrée :
**U_s = α × U_e**

- α < 1 → U_s < U_e
- Courant de sortie lissé par inductance L
- Condensateur C pour filtrer la tension

## Hacheur parallèle (Boost - élévateur)
Tension de sortie supérieure à l'entrée :
**U_s = U_e / (1 - α)**

## Hacheur 4 quadrants
Permet la variation de vitesse et le freinage des moteurs DC.

## Fréquence de commutation
Typiquement de quelques kHz à plusieurs centaines de kHz.
Une fréquence élevée permet d'utiliser des composants de filtrage plus petits.

## Composants de puissance
- **MOSFET** : rapide, faibles tensions (<600V)
- **IGBT** : moyennes fréquences, hautes tensions
- **Thyristor** : haute puissance, basse fréquence`,
        formules: [
          { nom: "Rapport cyclique", formule: "α = ton/T" },
          { nom: "Hacheur Buck", formule: "Us = α × Ue" },
          { nom: "Hacheur Boost", formule: "Us = Ue/(1-α)" },
        ],
      },
      {
        id: "onduleurs",
        titre: "Onduleurs et Variateurs",
        contenu: `## Onduleur
Convertit une tension continue (DC) en tension alternative (AC).

## Principe de la MLI (Modulation de Largeur d'Impulsion)
La MLI (ou PWM) génère une tension alternative en modulant la largeur des impulsions.
- Signal porteur triangulaire haute fréquence
- Signal modulant sinusoïdal (fréquence désirée)

## Variateur de fréquence (VFD)
Composition :
1. **Redresseur** : AC → DC
2. **Bus DC** : condensateur de filtrage
3. **Onduleur MLI** : DC → AC variable

Permet de contrôler la vitesse d'un moteur asynchrone :
**n = 60f/p** → en variant f, on varie n

## Loi U/f constante
Pour maintenir le flux constant dans le moteur :
**U/f = constante**

## Avantages du variateur
- Économies d'énergie (pompes, ventilateurs)
- Démarrage progressif (pas de pic de courant)
- Contrôle précis de la vitesse`,
        formules: [
          { nom: "Vitesse moteur", formule: "n = 60f/p" },
          { nom: "Loi U/f", formule: "U/f = constante (flux constant)" },
        ],
      },
    ],
  },
  {
    id: "automatismes",
    nom: "Automatismes Industriels",
    icon: "🤖",
    couleur: "from-green-500 to-teal-500",
    description: "GRAFCET, API/PLC, schémas électriques",
    chapitres: [
      {
        id: "grafcet",
        titre: "GRAFCET",
        contenu: `## Définition
Le GRAFCET (Graphe Fonctionnel de Commande Étape/Transition) est un outil graphique pour décrire le comportement d'un automatisme séquentiel.

## Éléments de base

### Étape
- Représentée par un carré numéroté
- Étape initiale : double carré
- Une étape est active ou inactive

### Transition
- Représentée par une barre horizontale
- La transition est valide si toutes les étapes précédentes sont actives
- La transition est franchissable si elle est valide ET la réceptivité est vraie

### Réceptivité
- Condition logique associée à une transition
- Peut être : capteur, temporisation, entrée opérateur...

### Action
- Associée à une étape (dans un rectangle à droite)
- Active tant que l'étape est active

## Règles d'évolution
1. L'initialisation active les étapes initiales
2. Une transition franchissable → désactivation des étapes amont, activation des étapes aval
3. Si plusieurs transitions simultanées : toutes franchies en même temps

## Structures de base

### Séquence simple
Étapes en série : 1 → 2 → 3 → ...

### Divergence EN OU
Plusieurs séquences alternatives (choix exclusif)

### Divergence EN ET
Plusieurs séquences parallèles (simultanées)

### Convergence EN OU / EN ET
Rejoindre des séquences`,
        formules: [],
      },
      {
        id: "logique-combinatoire",
        titre: "Logique Combinatoire & Algèbre de Boole",
        contenu: `## Algèbre de Boole
Algèbre à deux états : 0 (faux/ouvert) et 1 (vrai/fermé)

## Opérateurs de base

### ET (AND) : A.B ou A∧B
| A | B | A.B |
|---|---|-----|
| 0 | 0 |  0  |
| 0 | 1 |  0  |
| 1 | 0 |  0  |
| 1 | 1 |  1  |

### OU (OR) : A+B ou A∨B
| A | B | A+B |
|---|---|-----|
| 0 | 0 |  0  |
| 0 | 1 |  1  |
| 1 | 0 |  1  |
| 1 | 1 |  1  |

### NON (NOT) : Ā ou ¬A
| A | Ā |
|---|---|
| 0 | 1 |
| 1 | 0 |

## Théorèmes de De Morgan
**(A.B) = Ā + B̄**
**(A+B) = Ā . B̄**

## Portes logiques NAND et NOR
- **NAND** = NON ET : S = (A.B)
- **NOR** = NON OU : S = (A+B)
- Ces deux portes sont universelles

## Simplification de Karnaugh
Tableau à 2, 3 ou 4 variables pour minimiser les fonctions logiques.
Règle : regrouper les "1" par puissances de 2 (1, 2, 4, 8...)`,
        formules: [
          { nom: "De Morgan 1", formule: "NOT(A AND B) = NOT A OR NOT B" },
          { nom: "De Morgan 2", formule: "NOT(A OR B) = NOT A AND NOT B" },
        ],
      },
      {
        id: "schemas-electriques",
        titre: "Schémas Électriques Industriels",
        contenu: `## Schéma de puissance
Représente les circuits de forte puissance :
- Alimentation (réseau)
- Appareils de protection (disjoncteurs, fusibles)
- Appareils de commutation (contacteurs)
- Récepteurs (moteurs, résistances...)

## Schéma de commande
Représente les circuits de faible puissance :
- Boutons poussoirs (BP)
- Relais
- Contacteurs auxiliaires
- Voyants

## Symboles normalisés (CEI 60617)

### Contacts
- **Contact NF** (normalement fermé) : ---/---
- **Contact NO** (normalement ouvert) : ------

### Appareils
- **Contacteur KM** : bobine + contacts
- **Disjoncteur** : protection magnéto-thermique
- **Fusible** : protection court-circuit
- **Relais thermique FR** : protection surcharge moteur

## Démarrage direct d'un moteur
Schéma de puissance : Q1 (disjoncteur) + KM1 (contacteur) + FR (relais thermique) + M (moteur)

Schéma de commande :
- BP marche (NO) en série avec bobine KM1
- Contact KM1 (NO) en parallèle avec BP marche (auto-maintien)
- BP arrêt (NF) + contact FR (NF) en série

## Démarrage étoile-triangle
Réduit le courant de démarrage d'un facteur 3 :
1. Contacteur KM1 (ligne) + KM3 (étoile) → démarrage
2. Après temporisation : KM3 ouvert → KM2 (triangle) fermé`,
        formules: [],
      },
    ],
  },
  {
    id: "mathematiques",
    nom: "Mathématiques Appliquées",
    icon: "📐",
    couleur: "from-red-500 to-rose-500",
    description: "Complexes, trigonométrie, intégrales, matrices",
    chapitres: [
      {
        id: "nombres-complexes",
        titre: "Nombres Complexes",
        contenu: `## Définition
Un nombre complexe : **z = a + jb**
- a : partie réelle (Re(z))
- b : partie imaginaire (Im(z))
- j² = -1 (notation électrotechnique : j au lieu de i)

## Représentation
- **Forme algébrique** : z = a + jb
- **Forme trigonométrique** : z = r(cos θ + j sin θ)
- **Forme exponentielle** : z = r × e^(jθ)

## Module et argument
- **r = |z| = √(a² + b²)**
- **θ = arg(z) = arctan(b/a)**

## Opérations

### Addition/Soustraction
(a₁+jb₁) ± (a₂+jb₂) = (a₁±a₂) + j(b₁±b₂)

### Multiplication
r₁e^(jθ₁) × r₂e^(jθ₂) = r₁r₂ × e^(j(θ₁+θ₂))

### Division
r₁e^(jθ₁) / r₂e^(jθ₂) = (r₁/r₂) × e^(j(θ₁-θ₂))

### Conjugué
z* = a - jb → |z|² = z × z*

## Application en électrotechnique
Les impédances complexes :
- **Z_R = R**
- **Z_L = jLω**
- **Z_C = 1/(jCω) = -j/(Cω)**

Loi d'Ohm complexe : **U = Z × I** (en notation complexe)`,
        formules: [
          { nom: "Module", formule: "|z| = √(a² + b²)" },
          { nom: "Argument", formule: "arg(z) = arctan(b/a)" },
          { nom: "Multiplication", formule: "r₁ejθ₁ × r₂ejθ₂ = r₁r₂ × ej(θ₁+θ₂)" },
          { nom: "Impédance inductive", formule: "ZL = jLω" },
          { nom: "Impédance capacitive", formule: "ZC = 1/(jCω)" },
        ],
      },
      {
        id: "trigonometrie",
        titre: "Trigonométrie & Signaux",
        contenu: `## Formules trigonométriques essentielles

### Valeurs remarquables
| Angle | sin | cos | tan |
|-------|-----|-----|-----|
| 0°    |  0  |  1  |  0  |
| 30°   | 1/2 | √3/2 | 1/√3 |
| 45°   | √2/2 | √2/2 | 1 |
| 60°   | √3/2 | 1/2 | √3 |
| 90°   |  1  |  0  |  ∞  |

### Formules d'addition
- sin(a+b) = sin a cos b + cos a sin b
- cos(a+b) = cos a cos b - sin a sin b
- tan(a+b) = (tan a + tan b)/(1 - tan a tan b)

### Formules de duplication
- sin(2a) = 2 sin a cos a
- cos(2a) = cos²a - sin²a = 2cos²a - 1 = 1 - 2sin²a

### Identités fondamentales
- **sin²a + cos²a = 1**
- **1 + tan²a = 1/cos²a**

## Transformée de Fourier (notions)
Un signal périodique peut se décomposer en harmoniques :
**f(t) = a₀ + Σ(aₙcos(nωt) + bₙsin(nωt))**

## Valeurs efficaces avec harmoniques
**I_eff = √(I₁² + I₂² + I₃² + ...)**

## Taux de distorsion harmonique (THD)
**THD = √(I₂² + I₃² + ...) / I₁**`,
        formules: [
          { nom: "Identité fondamentale", formule: "sin²a + cos²a = 1" },
          { nom: "sin double", formule: "sin(2a) = 2 sin a cos a" },
          { nom: "cos double", formule: "cos(2a) = 2cos²a - 1" },
        ],
      },
    ],
  },
  {
    id: "electrotechnique-industrielle",
    nom: "Installations Industrielles",
    icon: "🏭",
    couleur: "from-indigo-500 to-blue-600",
    description: "Protection, câblage, normes, sécurité électrique",
    chapitres: [
      {
        id: "protection-electrique",
        titre: "Protection Électrique",
        contenu: `## Types de protection

### Protection contre les courts-circuits
- **Fusibles** : fondent et coupent le circuit
- **Disjoncteur magnétique** : déclenche instantanément (>10×In)

### Protection contre les surcharges
- **Relais thermique** : protection moteur (1,05 à 1,2×In)
- **Disjoncteur thermique** : protection câbles et appareils

### Protection contre les défauts d'isolement
- **Disjoncteur différentiel** : détecte les fuites à la terre
  - Haute sensibilité : 30 mA (protection personnes)
  - Moyenne sensibilité : 300 mA, 500 mA
  - Basse sensibilité : 1 A, 3 A, 30 A (protection installation)

## Schémas de liaison à la terre (SLT/régimes de neutre)

### TT (Terre-Terre)
- Neutre du transformateur relié directement à la terre
- Masses reliées à une prise de terre distincte
- Protection par DDR obligatoire
- Réseau public en France

### TN-S (Terre-Neutre Séparé)
- Neutre et PE séparés sur toute l'installation
- Protection par disjoncteur ou fusible possible
- Courant de défaut élevé → déclenchement rapide

### TN-C
- Neutre et PE confondus (conducteur PEN)
- Interdit dans les locaux à risque, circuits <16A, locaux mouillés

### IT (Isolé-Terre)
- Neutre non relié à la terre ou relié via haute impédance
- Premier défaut : pas de coupure (continuité de service)
- Obligatoire en milieu hospitalier, salles d'opération

## Sélectivité des protections
Les protections doivent être coordonnées pour qu'en cas de défaut, seul le dispositif le plus proche du défaut déclenche.`,
        formules: [],
      },
      {
        id: "dimensionnement-cables",
        titre: "Dimensionnement des Câbles",
        contenu: `## Critères de dimensionnement
Un câble doit être dimensionné selon :
1. **L'échauffement** (courant admissible Iz)
2. **La chute de tension** (< 3% BT, < 5% pour récepteurs)
3. **Le courant de court-circuit** (Icc)

## Courant admissible Iz
Dépend de :
- La section du conducteur (mm²)
- La nature du câble (cuivre/aluminium)
- Le mode de pose (sous conduit, en câble libre, enterré...)
- La température ambiante
- Le nombre de câbles (facteur de déclassement)

**I_z ≥ I_B** (courant d'emploi)

## Chute de tension

### Monophasé
**ΔU = 2 × ρ × L × I / S**

### Triphasé
**ΔU = √3 × ρ × L × I × cos φ / S**

- ρ : résistivité (cuivre ≈ 22,5 × 10⁻³ Ω.mm²/m)
- L : longueur en mètres
- I : courant en Ampères
- S : section en mm²

## Résistivité des conducteurs
- Cuivre (Cu) : ρ = 1,7 × 10⁻² Ω.mm²/m (à 20°C)
- Aluminium (Al) : ρ = 2,7 × 10⁻² Ω.mm²/m

## Sections standardisées (mm²)
1,5 – 2,5 – 4 – 6 – 10 – 16 – 25 – 35 – 50 – 70 – 95 – 120 – 150 – 185 – 240 – 300`,
        formules: [
          { nom: "Chute de tension mono", formule: "ΔU = 2×ρ×L×I/S" },
          { nom: "Chute de tension tri", formule: "ΔU = √3×ρ×L×I×cosφ/S" },
          { nom: "Section minimale", formule: "S ≥ ρ×L×I/(ΔU_max/2)" },
        ],
      },
    ],
  },
];

export const getMatiere = (id) => matieres.find((m) => m.id === id);
export const getChapitre = (matiereId, chapitreId) => {
  const matiere = getMatiere(matiereId);
  return matiere?.chapitres.find((c) => c.id === chapitreId);
};
