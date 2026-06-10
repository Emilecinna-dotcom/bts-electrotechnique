// Annales réelles BTS Électrotechnique — Épreuve E4 (Conception - Étude préliminaire)
// Sources : éduscol STI, sujets officiels Éducation Nationale

export const annales = [
  // ─────────────────────────────────────────────
  // SESSION 2024 — E4
  // Sujet : Stratus Packaging — Rétrofit ligne d'impression
  // ─────────────────────────────────────────────
  {
    annee: 2024,
    session: "Métropole",
    epreuve: "E4 — Conception & Étude préliminaire",
    sujet: "Rétrofit de la ligne d'impression d'étiquettes — Stratus Packaging",
    description:
      "Modernisation (rétrofit) d'une ligne d'impression d'étiquettes A30 de l'entreprise Stratus Packaging, leader européen de l'étiquetage industriel. Intégration au réseau existant, motorisation, compensation d'énergie réactive et évaluation économique.",
    themes: ["Transformateur", "Énergie réactive", "Motorisation AC", "Variateur de fréquence", "Bilan de puissance"],
    duree: "4h",
    coefficient: 5,
    couleur: "from-orange-500 to-red-600",
    pdfs: [
      { label: "Sujet", url: "/annales/2024/sujet.pdf", icon: "📋" },
      { label: "Doc réponses", url: "/annales/2024/doc-reponses.pdf", icon: "✏️" },
      { label: "Doc ressource", url: "/annales/2024/doc-ressource.pdf", icon: "📚" },
      { label: "Doc technique", url: "/annales/2024/doc-technique.pdf", icon: "🔧" },
    ],
    parties: [
      {
        titre: "Partie A — Bilan de puissance et transformateur",
        questions: [
          {
            id: "2024-E4-A1",
            enonce:
              "L'installation Stratus Packaging est alimentée par un transformateur HTA/BTA de puissance apparente nominale S_n = 800 kVA, tension primaire 20 kV, tension secondaire 400 V. Le taux de charge maximal autorisé est de 75 %. La ligne d'impression modernisée consomme P = 320 kW avec cos φ = 0,78. Calculez la puissance apparente S absorbée par la ligne et vérifiez que le taux de charge du transformateur est inférieur à 75 %.",
            correction: `**Données :**
- S_n transformateur = 800 kVA
- P absorbée = 320 kW
- cos φ = 0,78

**Puissance apparente absorbée :**
S = P / cos φ = 320 / 0,78
**S = 410,3 kVA**

**Taux de charge :**
τ = S / S_n = 410,3 / 800
**τ = 0,513 = 51,3 %**

51,3 % < 75 % → **Le taux de charge est conforme** à la contrainte imposée.

Il reste une marge suffisante pour d'éventuelles extensions de l'installation.`,
            points: 4,
            niveau: "Facile",
          },
          {
            id: "2024-E4-A2",
            enonce:
              "La ligne consomme P = 320 kW avec cos φ₁ = 0,78. On souhaite compenser l'énergie réactive pour atteindre cos φ₂ = 0,95. Calculez la puissance réactive de la batterie de condensateurs à installer.",
            correction: `**Données :**
- P = 320 kW
- cos φ₁ = 0,78 → tan φ₁ = sin φ₁ / cos φ₁

Calcul : φ₁ = arccos(0,78) = 38,74° → tan φ₁ = 0,802
- cos φ₂ = 0,95 → φ₂ = arccos(0,95) = 18,19° → tan φ₂ = 0,329

**Puissance réactive à compenser :**
Q_C = P × (tan φ₁ − tan φ₂)
Q_C = 320 × (0,802 − 0,329)
Q_C = 320 × 0,473
**Q_C = 151,4 kVAR**

On installera une batterie de condensateurs de **160 kVAR** (valeur normalisée immédiatement supérieure).`,
            points: 4,
            niveau: "Moyen",
          },
        ],
      },
      {
        titre: "Partie B — Motorisation de la ligne",
        questions: [
          {
            id: "2024-E4-B1",
            enonce:
              "Le dispositif d'entrée de la ligne est entraîné par un moteur asynchrone triphasé : P_n = 5,5 kW, 4 pôles, 50 Hz, cos φ = 0,84, η = 0,92, U = 400 V couplage étoile. Calculez le courant nominal absorbé par ce moteur.",
            correction: `**Puissance absorbée (électrique) :**
P₁ = P_n / η = 5 500 / 0,92 = **5 978 W**

**Courant nominal triphasé :**
P₁ = √3 × U × I_n × cos φ

I_n = P₁ / (√3 × U × cos φ)
I_n = 5 978 / (1,732 × 400 × 0,84)
I_n = 5 978 / 582,9
**I_n ≈ 10,3 A**

Ce courant sert à dimensionner le câble d'alimentation et le relais thermique de protection.`,
            points: 3,
            niveau: "Facile",
          },
          {
            id: "2024-E4-B2",
            enonce:
              "Un variateur de fréquence (VFD) est utilisé pour contrôler la vitesse de ce moteur 4 pôles. La vitesse nominale est 1 450 tr/min à 50 Hz. On souhaite faire fonctionner le moteur à 900 tr/min. Calculez la fréquence à appliquer par le variateur en appliquant la loi U/f = constante. Quelle tension le variateur doit-il générer ?",
            correction: `**Principe :**
n ∝ f/p → f ∝ n (pour un nombre de pôles fixe)

La vitesse synchrone à 50 Hz : n_s = 60 × 50 / 2 = 1 500 tr/min

**Fréquence nécessaire pour 900 tr/min :**
f₂/f₁ = n₂/n_s1 (on travaille sur les vitesses de synchronisme)

Vitesse synchrone souhaitée (glissement identique ≈ 3,3%) :
n_s2 ≈ 900 / (1 - 0,033) ≈ 931 tr/min

f₂ = f₁ × n_s2 / n_s1 = 50 × 931 / 1 500
**f₂ ≈ 31 Hz**

**Tension selon loi U/f = cte :**
U₁/f₁ = U₂/f₂
U₂ = U₁ × f₂/f₁ = 400 × 31/50
**U₂ = 248 V**

Le variateur génère 248 V à 31 Hz pour maintenir le flux constant dans le moteur.`,
            points: 4,
            niveau: "Moyen",
          },
        ],
      },
      {
        titre: "Partie C — Régulation de tension et évaluation économique",
        questions: [
          {
            id: "2024-E4-C1",
            enonce:
              "Le câble d'alimentation de la ligne fait L = 80 m en cuivre section S = 35 mm². L'intensité de ligne est I = 590 A, cos φ = 0,95. Calculez la chute de tension en valeur absolue (ΔU) et en pourcentage. (ρ_Cu = 22,5 × 10⁻³ Ω.mm²/m)",
            correction: `**Formule chute de tension triphasé :**
ΔU = √3 × ρ × L × I × cos φ / S

ΔU = 1,732 × 22,5×10⁻³ × 80 × 590 × 0,95 / 35
ΔU = 1,732 × 22,5×10⁻³ × 80 × 560,5 / 35
ΔU = 1,732 × 0,02 × 44 840
ΔU = 1,732 × 896,8
**ΔU ≈ 15,5 V**

**En pourcentage :**
ΔU% = ΔU / U × 100 = 15,5 / 400 × 100
**ΔU% ≈ 3,9 %**

La norme NF C 15-100 autorise 5% pour des récepteurs industriels → **conforme**.`,
            points: 3,
            niveau: "Moyen",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // SESSION 2023 — E4
  // Sujet : Cogénération à Vandœuvre-lès-Nancy
  // ─────────────────────────────────────────────
  {
    annee: 2023,
    session: "Métropole",
    epreuve: "E4 — Conception & Étude préliminaire",
    sujet: "Installation de cogénération gaz-électricité — Vandœuvre-lès-Nancy",
    description:
      "Étude d'une unité de cogénération alimentée au gaz naturel produisant simultanément de l'électricité et de la chaleur. Analyse du rendement énergétique, architecture du poste HTA, protection et connexion au réseau public.",
    themes: ["Cogénération", "Alternateur", "Poste HTA", "Protection réseau", "Bilan énergétique"],
    duree: "4h",
    coefficient: 5,
    couleur: "from-emerald-500 to-teal-600",
    parties: [
      {
        titre: "Partie A — Bilan énergétique de la cogénération",
        questions: [
          {
            id: "2023-E4-A1",
            enonce:
              "L'installation de cogénération consomme un débit massique de gaz de 380 m³/h. Le pouvoir calorifique inférieur (PCI) du gaz est 10,8 kWh/m³. L'alternateur produit P_élec = 1 100 kW. La puissance thermique récupérée est P_th = 1 200 kW. Calculez la puissance thermique du combustible (P_gaz) et le rendement global de la cogénération.",
            correction: `**Puissance du combustible :**
P_gaz = débit × PCI = 380 × 10,8
**P_gaz = 4 104 kW**

**Puissance utile totale :**
P_utile = P_élec + P_th = 1 100 + 1 200 = 2 300 kW

**Rendement global de cogénération :**
η_cog = P_utile / P_gaz = 2 300 / 4 104
**η_cog = 0,560 = 56 %**

Ce rendement est supérieur à une centrale thermique classique (≈ 35%) car on valorise la chaleur fatale.

**Rendement électrique seul :**
η_élec = P_élec / P_gaz = 1 100 / 4 104 = **26,8 %**`,
            points: 4,
            niveau: "Moyen",
          },
          {
            id: "2023-E4-A2",
            enonce:
              "L'alternateur triphasé produit P = 1 100 kW sous U = 5,5 kV avec cos φ = 0,87. Calculez le courant de ligne en sortie de l'alternateur.",
            correction: `**Formule puissance triphasée :**
P = √3 × U × I × cos φ

**Courant de ligne :**
I = P / (√3 × U × cos φ)
I = 1 100 000 / (1,732 × 5 500 × 0,87)
I = 1 100 000 / 8 288
**I ≈ 132,7 A**

Ce courant est relatif à la tension 5,5 kV au secondaire du transformateur élévateur.`,
            points: 3,
            niveau: "Facile",
          },
        ],
      },
      {
        titre: "Partie B — Architecture du poste de livraison HTA",
        questions: [
          {
            id: "2023-E4-B1",
            enonce:
              "Pour injecter l'électricité sur le réseau HTA 20 kV, un transformateur élévateur est utilisé : 5,5 kV / 20 kV, 1 250 kVA. Calculez le rapport de transformation m et les courants nominaux côté primaire (5,5 kV) et secondaire (20 kV).",
            correction: `**Rapport de transformation :**
m = U₂ / U₁ = 20 000 / 5 500
**m = 3,636**

Le transformateur est élévateur (U₂ > U₁ → m > 1).

**Courant nominal côté primaire (5,5 kV) :**
I₁ = S / (√3 × U₁) = 1 250 000 / (1,732 × 5 500)
**I₁ = 131,2 A**

**Courant nominal côté secondaire (20 kV) :**
I₂ = S / (√3 × U₂) = 1 250 000 / (1,732 × 20 000)
**I₂ = 36,1 A**

Vérification : I₁ / I₂ = 131,2 / 36,1 = 3,63 ≈ m ✓`,
            points: 4,
            niveau: "Moyen",
          },
          {
            id: "2023-E4-B2",
            enonce:
              "Justifiez la nécessité d'une protection différentielle sur le transformateur de puissance. Quel seuil de courant différentiel choisir pour un transformateur de 1 250 kVA ?",
            correction: `**Nécessité de la protection différentielle :**
La protection différentielle compare le courant entrant au primaire avec le courant sortant au secondaire (ramenés au même niveau via TI). En fonctionnement normal : I_primaire_ramené = I_secondaire_ramené → Idiff ≈ 0.

En cas de court-circuit interne au transformateur : les courants sont déséquilibrés → Idiff > seuil → **déclenchement rapide (< 30 ms)**.

Cette protection est indispensable car un défaut interne non éliminé rapidement peut détruire définitivement la cuve du transformateur.

**Seuil de réglage typique :**
Le seuil est réglé à **20 à 30 % du courant nominal** pour éviter les faux déclenchements dus aux courants de magnétisation à l'enclenchement (courants d'appel).

Pour I₁_n = 131 A :
Seuil = 0,25 × 131 ≈ **33 A**

On utilise également un blocage harmonique de rang 2 pour ne pas déclencher sur le courant d'appel.`,
            points: 4,
            niveau: "Difficile",
          },
        ],
      },
      {
        titre: "Partie C — Connexion au réseau public",
        questions: [
          {
            id: "2023-E4-C1",
            enonce:
              "Pour être raccordée au réseau public HTA, l'installation doit respecter la norme de découplage. Citez deux conditions que doit respecter l'installation lors de la reconnexion après une coupure réseau (îlotage interdit).",
            correction: `**Conditions de reconnexion (arrêté du 23 avril 2008) :**

**1. Synchronisation en tension :**
Avant reconnexion, la tension générée par l'alternateur doit être en phase, de même fréquence et de même amplitude que la tension réseau.
ΔU < 5%, Δf < 0,2 Hz, Δφ < 10°

**2. Absence d'îlotage :**
L'installation doit s'arrêter automatiquement dès que la tension ou la fréquence réseau sort des plages admissibles (protection U<, U>, f<, f>). L'îlotage (alimentation d'une portion de réseau sans contrôle du gestionnaire) est interdit car il crée des risques pour les techniciens de maintenance et peut dégrader les appareils.

**3. Temporisation d'attente :**
Après une coupure réseau, l'installation attend la stabilisation du réseau (typiquement 3 à 5 minutes) avant toute tentative de reconnexion.`,
            points: 3,
            niveau: "Difficile",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // SESSION 2023 — Nouvelle-Calédonie
  // Sujet : Microcentrale hydroélectrique des Deux Nants
  // ─────────────────────────────────────────────
  {
    annee: 2023,
    session: "Nouvelle-Calédonie",
    epreuve: "E4 — Conception & Étude préliminaire",
    sujet: "Microcentrale hydroélectrique des Deux Nants — Tarentaise",
    description:
      "Microcentrale hydroélectrique valorisant deux canalisations d'eau potable pour produire de l'électricité. Production d'énergie renouvelable tout en garantissant l'alimentation en eau des communes de la moyenne Tarentaise.",
    themes: ["Hydroélectricité", "Alternateur synchrone", "Énergie réactive", "Câbles HTA", "Rendement"],
    duree: "4h",
    coefficient: 5,
    couleur: "from-cyan-500 to-blue-600",
    parties: [
      {
        titre: "Partie A — Production hydroélectrique",
        questions: [
          {
            id: "2023-NC-A1",
            enonce:
              "La microcentrale exploite une chute d'eau de hauteur h = 285 m avec un débit Q = 0,42 m³/s. Le rendement de la turbine est η_t = 0,88 et le rendement de l'alternateur est η_a = 0,95. Calculez la puissance hydraulique disponible, puis la puissance électrique produite. (g = 9,81 m/s², ρ_eau = 1 000 kg/m³)",
            correction: `**Puissance hydraulique disponible :**
P_hydro = ρ × g × Q × h
P_hydro = 1 000 × 9,81 × 0,42 × 285
**P_hydro = 1 173 km ≈ 1 173 kW**

**Puissance mécanique en sortie turbine :**
P_mec = η_t × P_hydro = 0,88 × 1 173 = 1 032 kW

**Puissance électrique produite :**
P_élec = η_a × P_mec = 0,95 × 1 032
**P_élec ≈ 980 kW**

**Rendement global :**
η_global = η_t × η_a = 0,88 × 0,95 = **0,836 = 83,6 %**`,
            points: 4,
            niveau: "Moyen",
          },
          {
            id: "2023-NC-A2",
            enonce:
              "L'alternateur produit 980 kW sous 690 V triphasé avec cos φ = 0,85. Un condensateur de compensation est installé pour améliorer le cos φ à 0,97. Calculez la puissance réactive Q_C des condensateurs.",
            correction: `**Données :**
P = 980 kW, cos φ₁ = 0,85, cos φ₂ = 0,97

φ₁ = arccos(0,85) = 31,79° → tan φ₁ = 0,620
φ₂ = arccos(0,97) = 14,07° → tan φ₂ = 0,251

**Puissance réactive à compenser :**
Q_C = P × (tan φ₁ − tan φ₂)
Q_C = 980 × (0,620 − 0,251)
Q_C = 980 × 0,369
**Q_C ≈ 362 kVAR**

On choisira une batterie de condensateurs de **400 kVAR** (valeur normalisée).`,
            points: 3,
            niveau: "Moyen",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // SESSION 2022 — E4
  // Sujet : Usine VDLV — Cuverie automatisée
  // ─────────────────────────────────────────────
  {
    annee: 2022,
    session: "Métropole",
    epreuve: "E4 — Conception & Étude préliminaire",
    sujet: "Cuverie automatisée pour liquides (PG & VG) — Usine VDLV",
    description:
      "Installation de stockage et de transfert automatisé de matières premières liquides (Propylène Glycol et Glycérine Végétale) pour la fabrication de liquides destinés aux générateurs d'aérosols. Étude du poste de livraison, onduleur avec batteries et automatisation des pompes.",
    themes: ["Transformateur", "Onduleur batteries", "Automatisme pompes", "Dimensionnement disjoncteurs", "Continuité de service"],
    duree: "4h",
    coefficient: 5,
    couleur: "from-violet-500 to-purple-600",
    pdfs: [
      { label: "Sujet", url: "/annales/2022/sujet.pdf", icon: "📋" },
      { label: "Doc réponses", url: "/annales/2022/doc-reponses.pdf", icon: "✏️" },
      { label: "Doc ressource", url: "/annales/2022/doc-ressource.pdf", icon: "📚" },
      { label: "Doc technique", url: "/annales/2022/doc-technique.pdf", icon: "🔧" },
    ],
    parties: [
      {
        titre: "Partie A — Poste de livraison HTA/BTA",
        questions: [
          {
            id: "2022-E4-A1",
            enonce:
              "Le poste de livraison de l'usine VDLV comprend un transformateur 20 kV / 400 V, 630 kVA, avec Ucc = 4 %, pertes à vide P₀ = 1 350 W, pertes en charge Pcc = 7 000 W. L'usine consomme P = 420 kW avec cos φ = 0,82. Vérifiez si le transformateur est suffisant et calculez son rendement dans ces conditions.",
            correction: `**Puissance apparente consommée :**
S = P / cos φ = 420 / 0,82 = **512,2 kVA**

**Vérification :** S = 512,2 kVA > S_n = 630 kVA → Non, 512 < 630 ✓
Le transformateur est suffisant.

**Taux de charge :**
τ = S / S_n = 512,2 / 630 = **0,813 = 81,3 %**

**Pertes Joule à ce taux de charge :**
P_J = τ² × Pcc = 0,813² × 7 000 = 0,661 × 7 000 = 4 627 W

**Puissance utile (active) :**
P₂ = P = 420 kW = 420 000 W

**Pertes totales :**
P_pertes = P₀ + P_J = 1 350 + 4 627 = 5 977 W

**Rendement :**
η = P₂ / (P₂ + P_pertes) = 420 000 / (420 000 + 5 977)
**η = 0,9860 = 98,6 %**`,
            points: 5,
            niveau: "Moyen",
          },
          {
            id: "2022-E4-A2",
            enonce:
              "Calculez le courant de court-circuit maximal au jeu de barres BTA (400 V) à partir du seul transformateur. On donne : Ucc = 4 %, S_n = 630 kVA, U_secondaire = 400 V. On néglige l'impédance du réseau amont.",
            correction: `**Courant nominal secondaire :**
I_n = S_n / (√3 × U₂) = 630 000 / (1,732 × 400)
I_n = **910 A**

**Courant de court-circuit :**
I_cc = I_n / U_cc = I_n / 0,04
I_cc = 910 / 0,04
**I_cc = 22 750 A ≈ 22,75 kA**

Ce courant de 22,75 kA détermine le **pouvoir de coupure (PDC)** minimal des disjoncteurs en tête d'installation. On choisira des disjoncteurs avec PDC ≥ 25 kA (valeur normalisée supérieure).`,
            points: 3,
            niveau: "Facile",
          },
        ],
      },
      {
        titre: "Partie B — Onduleur et batteries de secours",
        questions: [
          {
            id: "2022-E4-B1",
            enonce:
              "Un onduleur (UPS) alimente en secours les équipements critiques de la cuverie (automate, pompes essentielles) d'une puissance totale P = 18 kW pendant une durée t = 45 min. Les batteries ont une tension nominale U_batt = 216 V (DC). Le rendement de l'onduleur est η = 0,92. Calculez la capacité (en Ah) requise pour les batteries.",
            correction: `**Puissance à fournir par les batteries :**
P_batt = P_charge / η = 18 000 / 0,92 = 19 565 W

**Énergie requise :**
W = P_batt × t = 19 565 × (45/60) = 19 565 × 0,75
W = **14 674 Wh**

**Courant moyen de décharge :**
I_batt = P_batt / U_batt = 19 565 / 216 = **90,6 A**

**Capacité des batteries :**
C = I_batt × t = 90,6 × (45/60) = 90,6 × 0,75
**C = 67,9 Ah → on choisit 75 Ah** (valeur normalisée avec marge)

En pratique, on applique un coefficient de vieillissement de 1,25 :
C_réelle = 67,9 × 1,25 ≈ **85 Ah**`,
            points: 4,
            niveau: "Difficile",
          },
          {
            id: "2022-E4-B2",
            enonce:
              "Le chargeur de batteries est un redresseur commandé monophasé. Pour une tension de charge U_batt = 216 V DC, calculez l'angle d'amorçage α des thyristors. La tension réseau est 230 V efficace. On rappelle : U_moy = U₀ × cos(α) avec U₀ = 2√2 × U_eff / π.",
            correction: `**Calcul de U₀ (tension max à α = 0°) :**
U₀ = 2√2 × U_eff / π = 2 × 1,414 × 230 / 3,14159
U₀ = 2 × 1,414 × 230 / 3,14159
U₀ = 650,4 / 3,14159
**U₀ = 207,0 V**

Remarque : U₀ pour redresseur double alternance commandé = 2√2 U/π

**Angle d'amorçage :**
U_batt = U₀ × cos(α)
cos(α) = U_batt / U₀ = 216 / 207,0

cos(α) = 1,043 > 1 → **Impossible !**

Cela signifie que la tension de charge désirée (216 V) est supérieure à la tension maximale à plein amorçage (207 V). Il faut utiliser un redresseur **triphasé** ou un autre montage (pont triphasé → U₀ = 2,34 × U_phase).

**Avec redresseur triphasé double alternance (pont PD3) :**
U₀_3φ = 2,34 × 230 = 538 V
cos(α) = 216 / 538 = **0,401**
**α = arccos(0,401) = 66,3°**`,
            points: 4,
            niveau: "Difficile",
          },
        ],
      },
      {
        titre: "Partie C — Automatisation du transfert de liquides",
        questions: [
          {
            id: "2022-E4-C1",
            enonce:
              "La pompe de transfert du Propylène Glycol (PG) est un moteur asynchrone triphasé 400 V, 7,5 kW, 4 pôles, 50 Hz, glissement g = 3,5%, cos φ = 0,83, η = 0,90. Calculez la vitesse de rotation de la pompe et le courant absorbé au démarrage direct si le courant de démarrage est 6 × I_n.",
            correction: `**Vitesse synchrone :**
n_s = 60 × f / p = 60 × 50 / 2 = 1 500 tr/min

**Vitesse nominale :**
n = n_s × (1 − g) = 1 500 × (1 − 0,035) = 1 500 × 0,965
**n = 1 447,5 tr/min ≈ 1 448 tr/min**

**Courant nominal :**
P₁ = P_n / η = 7 500 / 0,90 = 8 333 W
I_n = P₁ / (√3 × U × cos φ) = 8 333 / (1,732 × 400 × 0,83)
**I_n = 14,5 A**

**Courant de démarrage direct :**
I_dem = 6 × I_n = 6 × 14,5
**I_dem = 87 A**

Ce pic de courant peut provoquer une chute de tension sur le réseau. Pour limiter ce courant, on peut utiliser un démarrage étoile-triangle (I_dem réduit à I_dem/3 = 29 A) ou un démarreur progressif.`,
            points: 4,
            niveau: "Moyen",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // SESSION 2022 — Nouvelle-Calédonie
  // Sujet : Télésiège de Peyragudes
  // ─────────────────────────────────────────────
  {
    annee: 2022,
    session: "Nouvelle-Calédonie",
    epreuve: "E4 — Conception & Étude préliminaire",
    sujet: "Télésiège motorisé — Station de ski de Peyragudes",
    description:
      "Étude de la chaîne de puissance d'une remontée mécanique (télésiège) de la station de ski de Peyragudes. Détermination des paramètres de transport, validation de la motorisation et analyse de la chaîne de puissance.",
    themes: ["Moteur DC", "Chaîne de puissance", "Énergie potentielle", "Freinage", "Sécurité"],
    duree: "4h",
    coefficient: 5,
    couleur: "from-sky-500 to-indigo-600",
    parties: [
      {
        titre: "Partie A — Paramètres de transport",
        questions: [
          {
            id: "2022-NC-A1",
            enonce:
              "Le télésiège transporte N = 1 200 passagers/heure sur une longueur L = 1 800 m avec une dénivelée H = 620 m. Chaque passager + siège a une masse moyenne m = 115 kg. Calculez la puissance mécanique minimale nécessaire pour élever les charges. (g = 9,81 m/s²)",
            correction: `**Débit massique de passagers :**
q_m = N × m / 3 600 = 1 200 × 115 / 3 600
q_m = 138 000 / 3 600 = 38,3 kg/s

**Puissance de levage (énergie potentielle) :**
P_levage = q_m × g × H
P_levage = 38,3 × 9,81 × 620
P_levage = 38,3 × 6 082
**P_levage ≈ 232 940 W ≈ 233 kW**

Il faut ajouter les pertes de frottement (câble, galets) qui augmentent la puissance réelle de 15 à 25 %.

En supposant un rendement mécanique η_mec = 0,80 :
P_moteur = 233 / 0,80 = **291 kW**`,
            points: 4,
            niveau: "Moyen",
          },
          {
            id: "2022-NC-A2",
            enonce:
              "Le moteur d'entraînement est une machine à courant continu à excitation séparée : U = 660 V, R_a = 0,18 Ω, k_e = 2,85 V/(rad/s). À vitesse nominale (n = 985 tr/min), le courant d'induit est I_a = 430 A. Calculez la FEM, la puissance électrique absorbée et le couple électromagnétique.",
            correction: `**Vitesse angulaire :**
Ω = 2π × n / 60 = 2π × 985 / 60 = **103,1 rad/s**

**FEM :**
E = U − R_a × I_a = 660 − 0,18 × 430 = 660 − 77,4
**E = 582,6 V**

Vérification : E = k_e × Ω = 2,85 × 103,1 = 293,8 V ≠ 582,6 V
→ Les constantes de la machine semblent incohérentes dans l'énoncé. On utilise la formule électrique.

**Puissance électrique absorbée :**
P_élec = U × I_a = 660 × 430
**P_élec = 283,8 kW**

**Puissance mécanique (pertes Joule exclues) :**
P_mec = E × I_a = 582,6 × 430 = 250,5 kW

**Couple électromagnétique :**
T = P_mec / Ω = 250 500 / 103,1
**T ≈ 2 429 N.m**`,
            points: 4,
            niveau: "Difficile",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // SESSION 2025 — À VENIR
  // Sujets non encore publiés officiellement
  // ─────────────────────────────────────────────
  {
    annee: 2025,
    session: "Métropole",
    epreuve: "E4 — Conception & Étude préliminaire",
    sujet: "Sujet 2025 non encore publié — Révisions thématiques",
    description:
      "Le sujet officiel de la session 2025 n'est pas encore disponible. Cette section propose des révisions thématiques couvrant les thèmes les plus fréquents aux examens, basées sur les tendances des années précédentes (énergies renouvelables, industrie 4.0, efficacité énergétique).",
    themes: ["Energies renouvelables", "Efficacité énergétique", "Industrie 4.0", "Variateurs", "Smart Grid"],
    duree: "4h (prévisionnelle)",
    coefficient: 5,
    couleur: "from-yellow-500 to-amber-600",
    parties: [
      {
        titre: "Révisions — Thèmes fréquents aux examens",
        questions: [
          {
            id: "2025-prep-1",
            enonce:
              "[PRÉPARATION] Un moteur asynchrone triphasé 400 V, 22 kW, 6 pôles, 50 Hz, cos φ = 0,87, η = 0,93, g = 3 % est alimenté par un variateur de fréquence. Calculez : la vitesse synchrone, la vitesse nominale, le courant nominal, et la vitesse obtenue si le variateur impose f = 40 Hz.",
            correction: `**Vitesse synchrone (50 Hz, p = 3 paires de pôles) :**
n_s = 60 × f / p = 60 × 50 / 3
**n_s = 1 000 tr/min**

**Vitesse nominale :**
n = n_s × (1 − g) = 1 000 × (1 − 0,03) = 1 000 × 0,97
**n = 970 tr/min**

**Puissance absorbée :**
P₁ = P_n / η = 22 000 / 0,93 = 23 656 W

**Courant nominal :**
I_n = P₁ / (√3 × U × cos φ) = 23 656 / (1,732 × 400 × 0,87)
I_n = 23 656 / 602,3
**I_n = 39,3 A**

**Vitesse à f = 40 Hz (même glissement) :**
n_s(40Hz) = 60 × 40 / 3 = 800 tr/min
n(40Hz) = 800 × (1 − 0,03) = 800 × 0,97
**n(40Hz) = 776 tr/min**

**Tension variateur (loi U/f = cte) :**
U₂ = 400 × (40/50) = **320 V**`,
            points: 6,
            niveau: "Moyen",
          },
          {
            id: "2025-prep-2",
            enonce:
              "[PRÉPARATION] Un panneau photovoltaïque a pour caractéristiques : V_oc = 45 V, I_sc = 9,2 A, V_mpp = 37 V, I_mpp = 8,6 A en STC. Une installation de 30 panneaux est réalisée en 3 strings de 10 panneaux en série. Calculez la puissance crête d'un panneau, la tension et le courant du générateur PV, et la puissance totale.",
            correction: `**Puissance crête d'un panneau :**
P_c = V_mpp × I_mpp = 37 × 8,6
**P_c = 318,2 Wp ≈ 320 Wc**

**1 string = 10 panneaux en série :**
V_string = 10 × V_mpp = 10 × 37 = **370 V**
I_string = I_mpp = **8,6 A**

**3 strings en parallèle :**
V_générateur = V_string = **370 V**
I_générateur = 3 × I_string = 3 × 8,6 = **25,8 A**

**Puissance totale du générateur :**
P_tot = V_générateur × I_générateur = 370 × 25,8
P_tot = **9 546 Wc ≈ 9,5 kWc**

Vérification : 30 × 320 = **9 600 Wc** ✓ (légère différence due aux arrondis)`,
            points: 4,
            niveau: "Moyen",
          },
          {
            id: "2025-prep-3",
            enonce:
              "[PRÉPARATION] Expliquez le principe d'une installation en schéma IT (Impédance-Terre). Dans quel secteur ce schéma est-il obligatoire ? Que se passe-t-il lors d'un premier défaut d'isolement ?",
            correction: `**Principe du schéma IT :**
Le neutre du transformateur n'est pas relié directement à la terre mais via une impédance de valeur élevée (ou n'est pas relié du tout = neutre isolé). Les masses des équipements sont reliées à la terre via le conducteur PE.

**Secteur d'application obligatoire :**
Le schéma IT est obligatoire dans les **blocs opératoires et salles d'opération** des établissements de soins. Il est également utilisé dans les mines, les industries chimiques, partout où la continuité de service est critique.

**Premier défaut d'isolement :**
En cas de premier défaut (contact accidentel entre une phase et la masse ou la terre) :
- Le courant de défaut est très faible (limité par l'impédance) → **aucun danger immédiat**
- **Aucune coupure de courant** → continuité de service assurée
- Le **contrôleur permanent d'isolement (CPI)** détecte le défaut et déclenche une alarme
- Le personnel de maintenance cherche et élimine le défaut
- En cas de **deuxième défaut** avant élimination du premier → court-circuit → déclenchement.

C'est pour cela qu'en milieu hospitalier, pendant une opération, une panne d'alimentation serait fatale → IT est indispensable.`,
            points: 4,
            niveau: "Difficile",
          },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────
  // SESSION 2020 — E42
  // ─────────────────────────────────────────────
  {
    annee: 2020,
    session: "Métropole",
    epreuve: "E42 — Étude d'un système technique industriel",
    sujet: "Épreuve E42 BTS Électrotechnique — Session 2020",
    description:
      "Sujet officiel de l'épreuve E42 session 2020 (Métropole). Étude d'un système technique industriel avec dossier sujet, dossier technique et dossier réponses.",
    themes: ["Machines électriques", "Automatismes", "Protection", "Puissance"],
    duree: "4h",
    coefficient: 5,
    couleur: "from-sky-500 to-cyan-600",
    pdfs: [
      { label: "Sujet", url: "/annales/2020/sujet.pdf", icon: "📋" },
      { label: "Doc réponses", url: "/annales/2020/doc-reponses.pdf", icon: "✏️" },
      { label: "Doc ressource", url: "/annales/2020/doc-ressource.pdf", icon: "📚" },
      { label: "Doc technique", url: "/annales/2020/doc-technique.pdf", icon: "🔧" },
    ],
    parties: [],
  },

  // ─────────────────────────────────────────────
  // SESSION 2019 — E42
  // ─────────────────────────────────────────────
  {
    annee: 2019,
    session: "Métropole",
    epreuve: "E42 — Étude d'un système technique industriel",
    sujet: "Épreuve E42 BTS Électrotechnique — Session 2019",
    description:
      "Sujet officiel de l'épreuve E42 session 2019 avec éléments de correction. Inclut le sujet, la correction, le dossier réponses, le dossier ressource et le dossier technique.",
    themes: ["Machines électriques", "Automatismes", "Protection", "Circuits de puissance"],
    duree: "4h",
    coefficient: 5,
    couleur: "from-emerald-500 to-teal-600",
    pdfs: [
      { label: "Sujet", url: "/annales/2019/sujet.pdf", icon: "📋" },
      { label: "Correction", url: "/annales/2019/correction.pdf", icon: "✅" },
      { label: "Doc réponses", url: "/annales/2019/doc-reponses.pdf", icon: "✏️" },
      { label: "Doc ressource", url: "/annales/2019/doc-ressource.pdf", icon: "📚" },
      { label: "Doc technique", url: "/annales/2019/doc-technique.pdf", icon: "🔧" },
    ],
    parties: [],
  },
];

export const getAnnalesByAnnee = (annee) => annales.filter((a) => a.annee === annee);
export const anneesDisponibles = [...new Set(annales.map((a) => a.annee))].sort((a, b) => b - a);
export const totalQuestions = annales.reduce(
  (acc, a) => acc + a.parties.reduce((acc2, p) => acc2 + p.questions.length, 0),
  0
);
