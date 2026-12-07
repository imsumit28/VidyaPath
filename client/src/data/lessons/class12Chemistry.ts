import type { ChapterLessonMap } from './types';

export const CLASS_12_CHEMISTRY_LESSONS: ChapterLessonMap = {
  'top-12-chem-1-1': {
    topicTitle: 'Henry’s Law, Raoult’s Law, Colligative Properties & van ’t Hoff Factor',
    duration: '26 mins',
    description: 'Apply Henry’s and Raoult’s laws, compare positive vs negative deviations (azeotropes), compute four colligative properties, and correct for dissociation/association via van ’t Hoff factor i.',
    objectives: [
      'Apply Henry’s Law (p = K_H χ) and Raoult’s Law for volatile and non-volatile solute solutions.',
      'Distinguish positive (weakened A–B bonds, min-boiling azeotrope) vs negative (strengthened A–B bonds, max-boiling azeotrope) deviations.',
      'Calculate ΔT_b, ΔT_f, π = iCRT, and van ’t Hoff factor i for electrolytes and dimers.',
    ],
    prerequisites: ['Mole fraction χ and molality m from Class 11.'],
    keyFormulasOrConcepts: [
      { label: 'Gas & Vapour Laws', formulaOrRule: 'Henry: p = K_H χ  (higher K_H ⇒ lower solubility)  |  Raoult: p_total = p₁°χ₁ + p₂°χ₂' },
      { label: 'Colligative Properties (with i)', formulaOrRule: 'ΔT_b = i K_b m  |  ΔT_f = i K_f m  |  π = i C R T  |  (p° − p_s)/p° ≈ i χ_solute' },
      { label: 'van ’t Hoff Factor i', formulaOrRule: 'Dissociation: i = 1 + (n − 1)α  |  Association: i = 1 + (1/n − 1)α' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Colligative Dependence, Azeotropes & Isotonic Osmosis',
        content: [
          'Colligative properties depend strictly on the NUMBER of solute particles (× van ’t Hoff factor i) regardless of chemical identity.',
          'Ideal solutions (Δ_mix H = 0, Δ_mix V = 0; e.g. benzene + toluene) obey Raoult’s Law. Ethanol + acetone weakens H-bonds → positive deviation (min-boiling azeotrope); Chloroform + acetone forms new H-bonds → negative deviation (max-boiling azeotrope).',
          'For macromolecule molar mass (proteins, polymers), OSMOTIC PRESSURE π = CRT is preferred over ΔT_b or ΔT_f because osmotic pressures at room temperature are measurably large even for dilute high-molar-mass solutions.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Freezing Point Depression With Strong Electrolyte van ’t Hoff Factor',
        problem: 'Find the freezing point of an aqueous 0.1 m K₂SO₄ solution assuming 100% dissociation (K_f for water = 1.86 K·kg/mol).',
        steps: [
          'K₂SO₄ → 2 K⁺ + SO₄²⁻ produces n = 3 ions per formula unit; complete dissociation gives α = 1 ⇒ i = 3.',
          'ΔT_f = i · K_f · m = 3 × 1.86 × 0.1 = 0.558 K (0.558 °C).',
          'Water freezes at 0 °C, so solution freezes at 0 − 0.558 = −0.558 °C (or 272.59 K).',
        ],
        answerCheck: 'Without i, ΔT_f would underestimate by 3×; adding i = 3 matches 0.3 mol total ions/kg ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Omitting van ’t Hoff factor i for NaCl, CaCl₂, or acetic acid in benzene',
        whyItHappens: 'Using ΔT_f = K_f m blindly for electrolytes/dimers.',
        howToAvoid: 'Check solute type first: non-electrolytes (urea, glucose, sucrose) have i = 1; strong salts have i ≈ ion count; CH₃COOH in benzene dimerises so i ≈ 0.5!',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-chem-1-1',
        difficulty: 'basic',
        question: 'Why do aquatic species survive better in cold water than warm water according to Henry’s Law?',
        hint: 'How does K_H vary with temperature?',
        solution: 'As temperature decreases, Henry’s constant K_H decreases, increasing dissolved O₂ solubility in cold water.',
      },
      {
        id: 'pq-12-chem-1-2',
        difficulty: 'intermediate',
        question: 'Arrange 0.1 M solutions of urea, NaCl, and BaCl₂ in increasing order of osmotic pressure at 298 K.',
        hint: 'Compare i values for equal molarity C.',
        solution: 'Urea (i=1) < NaCl (i=2) < BaCl₂ (i=3).',
      },
      {
        id: 'pq-12-chem-1-3',
        difficulty: 'challenging',
        question: 'What is reverse osmosis, and under what pressure condition does desalination of seawater work across a semipermeable membrane?',
        hint: 'Compare applied pressure P with osmotic pressure π.',
        solution: 'Applying external pressure P GREATER than osmotic pressure π on the concentrated seawater side reverses solvent flow—pushing pure water out through the semipermeable membrane.',
      },
    ],
    recap: ['Can I relate higher K_H to lower gas solubility, classify deviations, and include van ’t Hoff factor i?'],
    verification: { source: 'NCERT Class 12 Chemistry Ch. 1 solutions', status: 'verified-core' },
  },

  '12:chemistry:electrochemistry': {
    topicTitle: 'Galvanic Cells, Nernst Equation, Conductance (Kohlrausch) & Faraday Electrolysis',
    duration: '28 mins',
    description: 'Compute E°_cell and ΔG°, apply the Nernst equation at non-standard concentrations, apply Kohlrausch’s Law to molar conductivity, and solve Faraday electrolysis problems.',
    objectives: [
      'Calculate E°_cell = E°_cathode − E°_anode and link Δ_r G° = −nFE°_cell = −2.303 RT log K_c.',
      'Use the Nernst equation at 298 K: E = E° − (0.059/n) log Q.',
      'Compare dilution behaviour of κ vs Λ_m for strong/weak electrolytes, apply Kohlrausch’s Law, and use Faraday’s laws.',
    ],
    prerequisites: ['Redox half-reactions and base-10 logarithms.'],
    keyFormulasOrConcepts: [
      { label: 'Cell EMF & Nernst (298 K)', formulaOrRule: 'E°_cell = E°_cath − E°_an  |  E_cell = E°_cell − (0.059/n) log Q  |  ΔG° = −nFE°_cell' },
      { label: 'Conductivity & Kohlrausch', formulaOrRule: 'Λ_m = (κ × 1000)/M  |  Λ°_m(A_x B_y) = x λ°_+ + y λ°_-  |  α = Λ_m / Λ°_m' },
      { label: 'Faraday’s Electrolysis', formulaOrRule: 'Q = I · t  |  m = (M · I · t) / (n · F)   (1 F ≈ 96500 C/mol)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Dilution Effects (κ vs Λ_m) & Electrolytic Product Rules',
        content: [
          'Upon dilution: specific conductivity κ ALWAYS DECREASES (fewer ions per cm³), whereas molar conductivity Λ_m ALWAYS INCREASES (for strong electrolytes due to less inter-ionic drag; steeply for weak electrolytes due to increasing degree of ionisation α!).',
          'E°_cell is an INTENSIVE quantity—NEVER multiply E° by stoichiometric coefficients when doubling/halving a half-reaction (only ΔG° is extensive and additive!).',
          'In aqueous electrolysis, compare reduction potentials: Na⁺ stays in solution while H₂O reduces to H₂ gas at cathode; Cl⁻ oxidises preferentially over O₂ at concentrated brine due to overpotential.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Nernst Equation & ΔG° for Zn–Cu Daniell Cell at 298 K',
        problem: 'For Zn(s) | Zn²⁺(0.01 M) || Cu²⁺(0.1 M) | Cu(s) at 298 K, given E°_cell = +1.10 V, find E_cell and ΔG° (F = 96500 C/mol).',
        steps: [
          'Cell reaction: Zn + Cu²⁺ → Zn²⁺ + Cu transfers n = 2 electrons.',
          'Q = [Zn²⁺] / [Cu²⁺] = 0.01 / 0.1 = 0.1 = 10⁻¹ ⇒ log Q = −1.',
          'E_cell = 1.10 − (0.059/2)(−1) = 1.10 + 0.0295 ≈ 1.13 V.',
          'ΔG° = −n F E°_cell = −2 × 96500 × 1.10 = −212,300 J = −212.3 kJ/mol.',
        ],
        answerCheck: 'Reactant [Cu²⁺] > product [Zn²⁺] shifts forward ⇒ E_cell > E°_cell (+1.13 V > 1.10 V) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Multiplying standard reduction potential E° by 2 when doubling a half-reaction',
        whyItHappens: 'Treating voltage like enthalpy ΔH.',
        howToAvoid: 'Keep E° unchanged (it is energy per coulomb); multiply n only when calculating ΔG° = −nFE°.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-chem-2-1',
        difficulty: 'basic',
        question: 'If E°(Zn²⁺/Zn) = −0.76 V and E°(Ag⁺/Ag) = +0.80 V, find E°_cell of the spontaneous galvanic cell.',
        hint: 'Higher E° acts as cathode (+0.80 V); lower E° acts as anode (−0.76 V).',
        solution: 'E°_cell = E°_cathode − E°_anode = 0.80 − (−0.76) = +1.56 V.',
      },
      {
        id: 'pq-12-chem-2-2',
        difficulty: 'intermediate',
        question: 'How many coulombs of electricity are required to deposit 1 mole of Al from molten Al₂O₃ (Al³⁺)?',
        hint: 'Al³⁺ + 3e⁻ → Al requires 3 mol electrons.',
        solution: 'Q = 3 × F = 3 × 96,500 = 289,500 C.',
      },
      {
        id: 'pq-12-chem-2-3',
        difficulty: 'challenging',
        question: 'Given Λ°_m values (S·cm²/mol): NaCl = 126.4, HCl = 425.9, CH₃COONa = 91.0. Calculate Λ°_m for CH₃COOH using Kohlrausch’s Law.',
        hint: 'Λ°(CH₃COOH) = Λ°(CH₃COONa) + Λ°(HCl) − Λ°(NaCl).',
        solution: '91.0 + 425.9 − 126.4 = 390.5 S·cm²/mol.',
      },
    ],
    recap: ['Can I apply the Nernst equation with correct Q and n, distinguish κ vs Λ_m dilution curves, and use Kohlrausch’s Law?'],
    verification: { source: 'NCERT Class 12 Chemistry Ch. 2 electrochemistry', status: 'verified-core' },
  },

  '12:chemistry:chemical kinetics': {
    topicTitle: 'Rate Laws, Zero/First-Order Integrated Kinetics, Half-Life & Arrhenius',
    duration: '26 mins',
    description: 'Distinguish order vs molecularity, apply zero- and first-order integrated rate equations and half-lives, and compute activation energy E_a from the Arrhenius equation.',
    objectives: [
      'Determine rate law exponents from initial-rate experiments and units of k (mol^{1−n} L^{n−1} s⁻¹).',
      'Distinguish order (experimental, can be 0/fractional) from molecularity (elementary step integer ≥ 1).',
      'Apply first-order integrated equation k = (2.303/t) log([R]₀/[R]), constant half-life t₁/₂ = 0.693/k, and Arrhenius E_a.',
    ],
    prerequisites: ['Natural logarithms and exponential decay intuition.'],
    keyFormulasOrConcepts: [
      { label: 'Zero vs First Order', formulaOrRule: 'Zero: [R] = [R]₀ − kt, t₁/₂ = [R]₀/(2k)  |  First: k = (2.303/t) log([R]₀/[R]), t₁/₂ = 0.693/k' },
      { label: 'Units of k (Order n)', formulaOrRule: '(mol/L)^{1−n} s⁻¹   ⇒   0th: mol L⁻¹ s⁻¹ | 1st: s⁻¹ | 2nd: L mol⁻¹ s⁻¹' },
      { label: 'Arrhenius Equation', formulaOrRule: 'k = A e^{−E_a / RT}   |   log(k₂/k₁) = (E_a / 2.303 R) (1/T₁ − 1/T₂)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Order vs Molecularity, Half-Life Constancy & Catalyst Role',
        content: [
          'For a FIRST-ORDER reaction, half-life t₁/₂ = 0.693/k is completely INDEPENDENT of initial concentration [R]₀—every 50% drop takes identical time, and t_{99.9%} ≈ 10 × t₁/₂.',
          'Order can be zero or fractional and comes strictly from experiment; molecularity applies ONLY to single elementary steps (1, 2, rarely 3) and can NEVER be zero or negative.',
          'A catalyst increases reaction rate by providing an alternative path with LOWER activation energy E_a; it NEVER changes enthalpy ΔH, Gibbs ΔG, or equilibrium constant K.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'First-Order Decay Percentage & Half-Life',
        problem: 'A first-order reaction has rate constant k = 6.93 × 10⁻³ s⁻¹. Find its half-life and the time taken for 75% completion (take log 4 = 0.602).',
        steps: [
          'Half-life t₁/₂ = 0.693 / (6.93 × 10⁻³) = 100 s.',
          'At 75% completion, 25% of [R]₀ remains ([R]₀/[R] = 100/25 = 4), which is TWO half-lives (100% → 50% → 25%).',
          'Exact check: t = (2.303 / 6.93 × 10⁻³) log 4 ≈ 200 s.',
        ],
        answerCheck: '2 half-lives = 2 × 100 s = 200 s ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Reading reaction order directly from balanced stoichiometric coefficients',
        whyItHappens: 'Assuming balanced equations represent elementary single steps.',
        howToAvoid: 'Order must come from experimental rate data or an explicitly stated elementary step.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-chem-3-1',
        difficulty: 'basic',
        question: 'Identify the reaction order from the rate constant k = 3 × 10⁻⁴ L mol⁻¹ s⁻¹.',
        hint: 'Match units (mol/L)^{1−n} s⁻¹.',
        solution: '1 − n = −1 ⇒ n = 2 (Second-order reaction).',
      },
      {
        id: 'pq-12-chem-3-2',
        difficulty: 'intermediate',
        question: 'In a reaction A + B → Products, doubling [A] leaves rate unchanged while doubling [B] quadruples the rate. Write the rate law and overall order.',
        hint: '2^a = 1 and 2^b = 4.',
        solution: 'Rate = k [A]⁰ [B]² = k [B]²; overall order = 0 + 2 = 2.',
      },
      {
        id: 'pq-12-chem-3-3',
        difficulty: 'challenging',
        question: 'Show that in a first-order reaction, the time required for 99% completion is twice the time required for 90% completion.',
        hint: 'Evaluate log(100/1) vs log(100/10).',
        solution: 't_{90%} = (2.303/k) log 10 = 2.303/k; t_{99%} = (2.303/k) log 100 = 2(2.303/k) = 2 t_{90%}.',
      },
    ],
    recap: ['Can I identify order from k units, apply t₁/₂ = 0.693/k, and verify catalysts alter E_a without altering ΔG?'],
    verification: { source: 'NCERT Class 12 Chemistry Ch. 3 chemical kinetics', status: 'verified-core' },
  },

  '12:chemistry:the d- and f-block elements': {
    topicTitle: 'Transition Metals, Variable Oxidation States, KMnO₄/K₂Cr₂O₇ & Lanthanoid Contraction',
    duration: '24 mins',
    description: 'Explain variable oxidation states, coloured ions, magnetic moments (spin-only √(n(n+2)) BM), KMnO₄/K₂Cr₂O₇ oxidising behaviour, and consequences of lanthanoid contraction.',
    objectives: [
      'Explain why Zn, Cd, Hg are d-block elements yet NOT regarded as transition elements (full d¹⁰ shells).',
      'Calculate spin-only magnetic moment μ = √(n(n + 2)) BM and explain d–d colour transitions.',
      'Explain lanthanoid contraction (poor 4f shielding) and its consequences on 4d/5d atomic radii and basicity.',
    ],
    prerequisites: ['3d orbital configurations from Class 11 and redox balancing.'],
    keyFormulasOrConcepts: [
      { label: 'Spin-Only Magnetic Moment', formulaOrRule: 'μ = √(n(n + 2)) BM   (n = number of unpaired electrons)' },
      { label: 'Dichromate pH Switch', formulaOrRule: 'CrO₄²⁻ (yellow, basic) ⇌ Cr₂O₇²⁻ (orange, acidic)  |  MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Key Transition Metal Patterns & Lanthanoid Contraction',
        content: [
          'A transition element must have incompletely filled d orbitals in its ground state OR common oxidation states—so Zn, Cd, Hg (d¹⁰ in 0 and +2 states) are d-block but NOT transition elements; Cu (d¹⁰ in Cu⁰) IS a transition metal because Cu²⁺ is d⁹!',
          'Lanthanoid contraction: steady decrease in atomic/ionic radii across La–Lu due to poor shielding by 4f electrons. Result: Zr (4d) and Hf (5d) have almost identical atomic radii (~160 pm vs 159 pm), making separation difficult, and Lu(OH)₃ is less basic than La(OH)₃.',
          'Highest oxidation state increases across 3d up to Mn (+7 in MnO₄⁻), aided by tiny electronegative O and F.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Computing Magnetic Moment & Identifying Colourless Ions',
        problem: 'Calculate the spin-only magnetic moment of Mn²⁺ (Z = 25) and explain why Sc³⁺ (Z = 21) and Zn²⁺ (Z = 30) salts are colourless.',
        steps: [
          'Mn atom: [Ar] 3d⁵ 4s² ⇒ Mn²⁺ loses two 4s electrons → [Ar] 3d⁵ (5 unpaired electrons, n = 5).',
          'μ = √(5(5 + 2)) = √35 ≈ 5.92 BM.',
          'Sc³⁺ is 3d⁰ (0 d-electrons) and Zn²⁺ is 3d¹⁰ (completely full d-subshell)—no empty d-orbitals available for d–d electronic transitions, so both are colourless.',
        ],
        answerCheck: 'Integer part of μ always equals n = 5 (5.92 BM) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Removing 3d electrons before 4s when forming transition metal cations',
        whyItHappens: 'Following Aufbau filling order in reverse blindly.',
        howToAvoid: 'Once filled, 4s lies outside 3d, so ALWAYS remove outer 4s electrons FIRST when ionising 3d metals.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-chem-4-1',
        difficulty: 'basic',
        question: 'Find the number of unpaired electrons and spin-only magnetic moment of Fe²⁺ (Z = 26).',
        hint: 'Fe²⁺ is [Ar] 3d⁶ → 4 unpaired electrons.',
        solution: 'n = 4 ⇒ μ = √(4(4+2)) = √24 ≈ 4.90 BM.',
      },
      {
        id: 'pq-12-chem-4-2',
        difficulty: 'intermediate',
        question: 'Why do Zr and Hf exhibit almost identical atomic radii despite belonging to 4d and 5d series respectively?',
        hint: 'Intervening 4f shell shielding.',
        solution: 'Due to lanthanoid contraction—poor shielding by the 14 intervening 4f electrons increases effective nuclear charge, cancelling the expected shell expansion from 4d to 5d.',
      },
      {
        id: 'pq-12-chem-4-3',
        difficulty: 'challenging',
        question: 'Write the balanced ionic equation for the oxidation of Fe²⁺ by Cr₂O₇²⁻ in acidic medium.',
        hint: 'Cr₂O₇²⁻ gains 6 e⁻ (→ 2Cr³⁺); Fe²⁺ loses 1 e⁻ (→ Fe³⁺).',
        solution: 'Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O.',
      },
    ],
    recap: ['Can I remove 4s before 3d, compute √(n(n+2)) BM, and explain lanthanoid contraction consequences?'],
    verification: { source: 'NCERT Class 12 Chemistry Ch. 4 d and f block', status: 'verified-core' },
  },

  '12:chemistry:coordination compounds': {
    topicTitle: 'Werner’s Theory, IUPAC Naming, Isomerism, VBT & Crystal Field Theory',
    duration: '28 mins',
    description: 'Determine primary/secondary valency, name coordination complexes by IUPAC rules, classify linkage/ionisation/geometrical/optical isomers, and predict high/low-spin CFT splitting.',
    objectives: [
      'Find oxidation state, coordination number, and denticity (en = 2, EDTA⁴⁻ = 6, ambidentate NO₂⁻/SCN⁻).',
      'Write IUPAC names strictly alphabetical for ligands regardless of prefix (di, tri).',
      'Compare Crystal Field splitting Δ_o vs pairing energy P to explain colour and paramagnetism vs diamagnetism.',
    ],
    prerequisites: ['3d ion configurations and Lewis acid–base coordination bonds.'],
    keyFormulasOrConcepts: [
      { label: 'Crystal Field Theory (Octahedral)', formulaOrRule: 'd-orbitals split into lower t₂g (d_xy, d_yz, d_xz) & upper e_g (d_{x²−y²}, d_{z²}) separated by Δ_o' },
      { label: 'Spectrochemical Rule', formulaOrRule: 'Weak ligands (I⁻ < Cl⁻ < F⁻ < H₂O): Δ_o < P (high-spin) | Strong (NH₃ < en < CN⁻ < CO): Δ_o > P (low-spin)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. IUPAC Naming Order & Spectrochemical Splitting',
        content: [
          'IUPAC naming rule: always name CATION before ANION; inside a complex, list ligands alphabetically (ignoring di/tri/bis prefixes!) before the central metal. If the complex is ANIONIC, the metal name ends in "-ate" (e.g., ferrate, argentate, cuprate) followed by Roman oxidation number.',
          'Neutral ligands with special names: H₂O = aqua, NH₃ = ammine (double m!), CO = carbonyl, NO = nitrosyl.',
          'Ni(CO)₄ is tetrahedral (sp³, diamagnetic, Ni⁰ 3d¹⁰ after CO pairing); [Ni(CN)₄]²⁻ is square planar (dsp², diamagnetic); [NiCl₄]²⁻ is tetrahedral (sp³, paramagnetic with 2 unpaired e⁻).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'IUPAC Naming & Hybridisation of [Fe(CN)₆]⁴⁻ vs [FeF₆]³⁻',
        problem: 'Give the IUPAC name of K₄[Fe(CN)₆] and explain why [Fe(CN)₆]⁴⁻ is diamagnetic.',
        steps: [
          'Cation K₄ → potassium (never tetrapotassium—omit count on outer simple counter-ions!).',
          'Ligand: 6 CN⁻ → hexacyanido; Fe oxidation state: 4(+1) + x + 6(−1) = 0 ⇒ x = +2. Anionic complex → ferrate(II).',
          'Full IUPAC name: potassium hexacyanidoferrate(II).',
          'Fe²⁺ is d⁶. Strong-field CN⁻ gives Δ_o > P, forcing all 6 electrons into t₂g (t₂g⁶ e_g⁰) with 0 unpaired electrons → diamagnetic (d²sp³)!',
        ],
        answerCheck: 'Charge check: +4 + (+2 − 6) = 0 ✓; alphabetising single ligand ok ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using "di/tri" prefixes when alphabetising ligands or naming counter-ions like "tetrapotassium"',
        whyItHappens: 'Forgetting IUPAC omits multiplicative prefixes in alphabetical ordering and counter-ion stoichiometry.',
        howToAvoid: 'Write "diamminedichlorido" (a before c, ignoring di-), and write "potassium", not "tetrapotassium".',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-chem-5-1',
        difficulty: 'basic',
        question: 'Find the coordination number and oxidation state of Cobalt in [Co(en)₂Cl₂]⁺.',
        hint: 'en (ethane-1,2-diamine) is neutral and bidentate (2 donor N atoms each).',
        solution: 'CN = 2(2) + 2(1) = 6; Oxidation state: x + 0 + 2(−1) = +1 ⇒ Co = +3.',
      },
      {
        id: 'pq-12-chem-5-2',
        difficulty: 'intermediate',
        question: 'Name the type of structural isomerism shown by [Co(NH₃)₅(SO₄)]Br and [Co(NH₃)₅Br]SO₄.',
        hint: 'Different ions produced in aqueous solution.',
        solution: 'Ionisation isomerism (one precipitates AgBr with AgNO₃; the other precipitates BaSO₄ with BaCl₂).',
      },
      {
        id: 'pq-12-chem-5-3',
        difficulty: 'challenging',
        question: 'Compare [CoF₆]³⁻ and [Co(NH₃)₆]³⁺ for unpaired electrons and magnetic behaviour (Co = 27).',
        hint: 'Both have Co³⁺ (3d⁶); F⁻ is weak-field while NH₃ acts strong-field with Co³⁺.',
        solution: '[CoF₆]³⁻ has Δ_o < P → t₂g⁴ e_g² (4 unpaired e⁻, paramagnetic, sp³d² outer-orbital). [Co(NH₃)₆]³⁺ has Δ_o > P → t₂g⁶ e_g⁰ (0 unpaired e⁻, diamagnetic, d²sp³ inner-orbital).',
      },
    ],
    recap: ['Can I write IUPAC complex names without counter-ion prefixes, identify isomer types, and split d⁶ into t₂g/e_g?'],
    verification: { source: 'NCERT Class 12 Chemistry Ch. 5 coordination compounds', status: 'verified-core' },
  },

  '12:chemistry:haloalkanes and haloarenes': {
    topicTitle: 'C–X Preparation, SN1 vs SN2 Mechanisms, Elimination & Haloarene Reactions',
    duration: '26 mins',
    description: 'Compare SN1 (racemisation, 3° > 2° > 1°) and SN2 (inversion, 1° > 2° > 3°) substitution, Zaitsev dehydrohalogenation, optical chirality, and low reactivity of aryl halides.',
    objectives: [
      'Contrast SN1 (two-step carbocation, racemic, polar protic) vs SN2 (single-step concerted backside attack, Walden inversion, polar aprotic).',
      'Identify chiral centres and distinguish enantiomers, racemic mixtures, and meso/retention/inversion.',
      'Explain why aryl halides resist nucleophilic substitution and undergo Wurtz–Fittig / EAS ortho-para reactions.',
    ],
    prerequisites: ['Carbocation stability and +R resonance from Class 11 Organic Chemistry.'],
    keyFormulasOrConcepts: [
      { label: 'SN2 vs SN1 Reactivity', formulaOrRule: 'SN2 (steric): CH₃X > 1° > 2° > 3°  |  SN1 (carbocation): 3° > 2° > 1° > CH₃X  (Allylic/Benzylic fast in BOTH!)' },
      { label: 'Leaving Group Reactivity', formulaOrRule: 'R–I > R–Br > R–Cl > R–F' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Substitution Mechanics & Optical Activity',
        content: [
          'KCN (ionic) yields alkyl cyanides (R–CN, C-attack), whereas AgCN (covalent) yields isocyanides (R–NC, N-attack)—two classic ambident nucleophile outcomes.',
          'Zaitsev (Saytzeff) rule in β-elimination (alc. KOH): the major alkene formed is the MORE substituted alkene (more α-hydrogens around C=C).',
          'A carbon bonded to four DIFFERENT groups is an asymmetric (chiral) carbon; non-superimposable mirror-image pairs are enantiomers, and an equimolar 1:1 d/l mixture is optically inactive (racemic mixture).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Choosing Faster SN1 vs SN2 Substrates & Zaitsev Product',
        problem: 'In each pair, predict which reacts faster: (a) 1-bromobutane vs 2-bromo-2-methylpropane in SN2, and (b) major product of heating 2-bromobutane with alcoholic KOH.',
        steps: [
          '(a) SN2 requires unhindered backside attack: 1-bromobutane (1°) reacts far faster than bulky 2-bromo-2-methylpropane (3°).',
          '(b) 2-bromobutane + alc. KOH can remove H from C-1 (but-1-ene) or C-3 (but-2-ene). By Zaitsev’s rule, the more substituted but-2-ene (6 α-H vs 2 α-H) is major.',
        ],
        answerCheck: 'Matches steric SN2 order 1° > 3° and Zaitsev stability ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing aqueous KOH (nucleophilic substitution → alcohol) with alcoholic KOH (β-elimination → alkene)',
        whyItHappens: 'Both use the same base KOH.',
        howToAvoid: 'Aq. KOH → Substitution (OH⁻ replaces X); Alc. KOH, Δ → Elimination (removes HX to form C=C).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-chem-6-1',
        difficulty: 'basic',
        question: 'Why are chloroform bottles filled up to the brim and stored in dark-coloured bottles?',
        hint: 'Prevent reaction with air + light forming toxic gas.',
        solution: 'To block light and oxygen so CHCl₃ does not slowly oxidise into poisonous phosgene (COCl₂).',
      },
      {
        id: 'pq-12-chem-6-2',
        difficulty: 'intermediate',
        question: 'Compare the stereochemical outcomes of SN1 and SN2 reactions starting from an optically active single enantiomer.',
        hint: 'Planar carbocation vs backside attack.',
        solution: 'SN1 proceeds via a planar sp² carbocation attacked from either face, giving racemisation; SN2 proceeds via concerted backside attack giving 100% inversion of configuration.',
      },
      {
        id: 'pq-12-chem-6-3',
        difficulty: 'challenging',
        question: 'How does chloroethane react differently with KCN versus AgCN?',
        hint: 'Ionic vs covalent character drives ambident CN⁻ attachment.',
        solution: 'With ionic KCN, attack occurs through C forming propanenitrile (CH₃CH₂CN); with covalent AgCN, the free N lone pair attacks forming ethyl isocyanide (CH₃CH₂NC).',
      },
    ],
    recap: ['Can I distinguish SN1 vs SN2 rates/stereochemistry, aq. vs alc. KOH, and KCN vs AgCN?'],
    verification: { source: 'NCERT Class 12 Chemistry Ch. 6 haloalkanes and haloarenes', status: 'verified-core' },
  },

  '12:chemistry:alcohols, phenols and ethers': {
    topicTitle: 'Acidity of Alcohols & Phenols, Lucas Test, Named Reactions & Williamson Ether',
    duration: '28 mins',
    description: 'Compare acidity of phenols vs alcohols, distinguish 1°/2°/3° alcohols with Lucas reagent, master Kolbe/Reimer–Tiemann phenol reactions, and predict Williamson ether cleavage.',
    objectives: [
      'Explain why phenol (stabilised phenoxide ion) is ~10⁶× more acidic than ethanol, and rank substituent effects.',
      'Apply Lucas reagent (conc. HCl + anhyd. ZnCl₂), Cu/573 K oxidation, and PCC selective oxidation.',
      'Execute Williamson ether synthesis and predict cleavage products of asymmetrical ethers with HI.',
    ],
    prerequisites: ['Resonance stabilisation and SN1/SN2 carbocation rules.'],
    keyFormulasOrConcepts: [
      { label: 'Acidity Order', formulaOrRule: '4-nitrophenol > phenol > m-cresol > H₂O > ethanol  (−NO₂ stabilises phenoxide; +CH₃ destabilises)' },
      { label: 'Alcohol Distinction', formulaOrRule: 'Lucas (conc. HCl/ZnCl₂): 3° immediate turbidity | 2° ~5 min | 1° none at room temp' },
      { label: 'Key Named Reactions', formulaOrRule: 'Reimer–Tiemann (CHCl₃/NaOH → salicylaldehyde) | Kolbe (NaOH/CO₂ → salicylic acid)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Williamson Synthesis & HI Ether Cleavage Subtlety',
        content: [
          'Williamson ether synthesis (R–O⁻ Na⁺ + R′–X → R–O–R′) proceeds via SN2! Therefore the ALKYL HALIDE (R′–X) MUST be 1° (or methyl); using a 3° alkyl halide with alkoxide fails via E2 elimination to give an alkene!',
          'To synthesise tert-butyl methyl ether, use sodium tert-butoxide + CH₃Br (NOT tert-butyl bromide + CH₃O⁻)!',
          'Cleavage of unsymmetrical ethers with HI: if one group is 3° (or benzylic), cleavage follows SN1 so I⁻ goes to the 3° carbon forming tert-alkyl iodide + 1° alcohol; for 1°/2° alkyl ethers, cleavage follows SN2 so I⁻ attacks the smaller/less hindered carbon!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Synthesising tert-Butyl Ethyl Ether & Cleaving Anisole with HI',
        problem: '(a) Choose the valid reactants for Williamson synthesis of (CH₃)₃C–O–C₂H₅. (b) Predict products when anisole (C₆H₅–O–CH₃) is heated with HI.',
        steps: [
          '(a) SN2 requires the 1° halide: react sodium tert-butoxide (CH₃)₃C–O⁻ Na⁺ with ethyl bromide CH₃CH₂Br.',
          '(b) In anisole, the C(sp²)–O bond has partial double-bond resonance character and is far stronger than O–CH₃, so I⁻ cleaves the methyl bond giving Phenol (C₆H₅OH) + CH₃I!',
        ],
        answerCheck: 'Never form iodobenzene + methanol from anisole + HI ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Picking a tertiary alkyl halide in Williamson synthesis or expecting anisole + HI to yield iodobenzene',
        whyItHappens: 'Ignoring SN2 sterics and aryl C(sp²)–O partial double-bond strength.',
        howToAvoid: 'Keep the halide 1°/methyl in Williamson; in aryl alkyl ethers + HI, phenol ALWAYS forms!',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-chem-7-1',
        difficulty: 'basic',
        question: 'Explain why o-nitrophenol is steam-volatile whereas p-nitrophenol has a much higher boiling point.',
        hint: 'Intramolecular vs intermolecular hydrogen bonding.',
        solution: 'o-nitrophenol forms intramolecular H-bonding (discrete molecules, volatile), whereas p-nitrophenol forms strong intermolecular H-bonding associating molecules together.',
      },
      {
        id: 'pq-12-chem-7-2',
        difficulty: 'intermediate',
        question: 'What happens when (a) 1°, (b) 2°, and (c) 3° alcohols are passed over heated copper at 573 K?',
        hint: 'Dehydrogenation for 1°/2°, dehydration for 3°.',
        solution: '(a) 1° → Aldehyde; (b) 2° → Ketone; (c) 3° undergoes dehydration to form an Alkene (e.g. 2-methylpropene).',
      },
      {
        id: 'pq-12-chem-7-3',
        difficulty: 'challenging',
        question: 'Predict the products when (CH₃)₃C–O–CH₃ is heated with anhydrous HI (1 equiv).',
        hint: '3° carbocation stability shifts mechanism to SN1!',
        solution: 'Because (CH₃)₃C⁺ is very stable, cleavage proceeds via SN1 giving tert-butyl iodide ((CH₃)₃CI) + methanol (CH₃OH).',
      },
    ],
    recap: ['Can I pick the 1° halide in Williamson synthesis, explain Lucas times, and predict HI ether cleavage?'],
    verification: { source: 'NCERT Class 12 Chemistry Ch. 7 alcohols, phenols, ethers', status: 'verified-core' },
  },

  '12:chemistry:aldehydes, ketones and carboxylic acids': {
    topicTitle: 'Nucleophilic Addition, Aldol, Cannizzaro, Tollens/Fehling & Acid Strength',
    duration: '30 mins',
    description: 'Compare aldehyde vs ketone reactivity, perform Aldol and Cannizzaro reactions, apply Tollens’/Fehling’s/Iodoform tests, and rank carboxylic acid strengths.',
    objectives: [
      'Explain why aldehydes are more reactive than ketones toward nucleophilic addition (steric + inductive factors).',
      'Distinguish substrates for Aldol condensation (has α-H) vs Cannizzaro disproportionation (NO α-H).',
      'Apply Tollens’, Fehling’s, and Iodoform distinction tests and rank carboxylic acids via −I/+I substituent effects.',
    ],
    prerequisites: ['Hybridisation of >C=O and inductive/resonance effects.'],
    keyFormulasOrConcepts: [
      { label: 'Aldol vs Cannizzaro', formulaOrRule: 'Has α-H (CH₃CHO, CH₃COCH₃) + dil. NaOH → Aldol (β-hydroxy) | No α-H (HCHO, C₆H₅CHO) + conc. NaOH → Cannizzaro' },
      { label: 'Key Distinction Tests', formulaOrRule: 'Tollens [Ag(NH₃)₂]⁺: +ve aldehydes (incl. aromatic) | Fehling: aliphatic aldehydes ONLY | Iodoform: CH₃CO− or CH₃CH(OH)−' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Aldehyde Distinction Tests & Carboxylic Acid Acidity',
        content: [
          'Tollens’ reagent (ammoniacal AgNO₃) oxidises BOTH aliphatic and aromatic aldehydes (like benzaldehyde) to give a silver mirror, whereas ketones do not react. Fehling’s solution reduces ONLY aliphatic aldehydes (benzaldehyde fails Fehling’s!).',
          'Iodoform test (I₂ + NaOH → yellow CHI₃ ppt) is positive for methyl ketones (CH₃−CO−R, including acetophenone and acetone), ethanal (CH₃CHO), ethanol (CH₃CH₂OH), and secondary alcohols CH₃−CH(OH)−R.',
          'Carboxylic acids are far stronger acids than phenols because the carboxylate anion (RCOO⁻) splits negative charge equally across TWO electronegative oxygens (equivalent resonance), whereas phenoxide places charge partly on less-electronegative ring carbons.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Chemical Distinction Pairs & Cannizzaro Reaction',
        problem: 'Give one simple chemical test to distinguish: (a) propanal and propanone, and (b) benzaldehyde and acetophenone.',
        steps: [
          '(a) Propanal (CH₃CH₂CHO) gives a bright silver mirror on warming with Tollens’ reagent (and red Cu₂O with Fehling’s); propanone gives neither (propanone gives yellow iodoform ppt, propanal does not).',
          '(b) Benzaldehyde gives a silver mirror with Tollens’ reagent; acetophenone (C₆H₅COCH₃) fails Tollens’ reagent yet gives yellow CHI₃ in the iodoform test.',
        ],
        answerCheck: 'Uses clean positive/negative contrast for both pairs ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Saying benzaldehyde gives a red precipitate with Fehling’s solution',
        whyItHappens: 'Assuming Tollens’ and Fehling’s behave identically.',
        howToAvoid: 'Remember aromatic aldehydes (C₆H₅CHO) pass Tollens’ test but FAIL Fehling’s test.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-chem-8-1',
        difficulty: 'basic',
        question: 'Which gives a Cannizzaro reaction with concentrated NaOH: ethanal (CH₃CHO) or methanal (HCHO)? Write the products.',
        hint: 'Check which aldehyde lacks an α-hydrogen.',
        solution: 'Methanal (HCHO) has no α-H → Cannizzaro products: methanol (CH₃OH) + sodium formate (HCOONa).',
      },
      {
        id: 'pq-12-chem-8-2',
        difficulty: 'intermediate',
        question: 'Arrange FCH₂COOH, ClCH₂COOH, CH₃COOH, and HCOOH in increasing order of acid strength.',
        hint: 'Electron-withdrawing −I groups strengthen acid; +I CH₃ weakens acid.',
        solution: 'CH₃COOH < HCOOH < ClCH₂COOH < FCH₂COOH (F has strongest −I effect).',
      },
      {
        id: 'pq-12-chem-8-3',
        difficulty: 'challenging',
        question: 'How does Hell–Volhard–Zelinsky (HVZ) reaction modify propanoic acid (CH₃CH₂COOH), and what structural feature does it require?',
        hint: 'Requires an α-hydrogen (Cl₂ or Br₂ + red P).',
        solution: 'Treatment with Br₂/red P followed by H₂O replaces an α-hydrogen to yield 2-bromopropanoic acid (CH₃CH(Br)COOH); requires at least one α-H.',
      },
    ],
    recap: ['Can I distinguish Aldol vs Cannizzaro triggers, aromatic Fehling exception, and −I carboxylic acid order?'],
    verification: { source: 'NCERT Class 12 Chemistry Ch. 8 carbonyls & carboxylic acids', status: 'verified-core' },
  },

  '12:chemistry:amines': {
    topicTitle: 'Basicity Trends, Gabriel/Hoffmann Syntheses, Hinsberg & Diazonium Salts',
    duration: '26 mins',
    description: 'Explain aqueous vs gas-phase amine basicity orders, master Gabriel phthalimide and Hoffmann bromamide degradations, distinguish 1°/2°/3° amines, and use benzenediazonium conversions.',
    objectives: [
      'Rank 1°, 2°, 3° aliphatic amines vs aniline in gas phase and aqueous solution.',
      'Apply Hoffmann bromamide (step-down −1 C), Gabriel phthalimide (pure 1° aliphatic), Carbylamine, and Hinsberg tests.',
      'Synthesise aryl halides, phenols, nitriles, and azo dyes via benzenediazonium chloride (0–5 °C).',
    ],
    prerequisites: ['Inductive +I, hydration energy, and aryl +R resonance effects.'],
    keyFormulasOrConcepts: [
      { label: 'Aqueous Basicity', formulaOrRule: 'Methyl: 2° > 1° > 3° > NH₃  |  Ethyl: 2° > 3° > 1° > NH₃  |  Gas phase: 3° > 2° > 1° > NH₃' },
      { label: 'Hinsberg Reagent (C₆H₅SO₂Cl)', formulaOrRule: '1° amine → ppt soluble in KOH | 2° amine → ppt INSOLUBLE in KOH | 3° amine → no reaction' },
      { label: 'Carbylamine Test (CHCl₃/KOH)', formulaOrRule: 'ONLY 1° amines (aliphatic & aromatic) give foul-smelling isocyanides R–NC' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why Aniline Is Weakly Basic & Fails Friedel–Crafts',
        content: [
          'In aqueous solution, amine basicity balances +I induction (favours 3°), solvation/H-bonding of conjugate ammonium ion (favours 1°), and steric hindrance—making 2° amine (e.g., (CH₃)₂NH, (C₂H₅)₂NH) ALWAYS strongest in water!',
          'Aniline is much weaker than aliphatic amines and NH₃ because N’s lone pair delocalises into the benzene ring.',
          'Aniline DOES NOT undergo Friedel–Crafts alkylation or acylation because strongly basic −NH₂ forms an insoluble salt with Lewis acid AlCl₃ (creating −NH₂⁺AlCl₃⁻, strongly deactivating meta-director!). Notice also direct nitration of aniline forms substantial meta-nitroaniline (47%) via the anilinium ion!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Step-Down Hoffmann Bromamide & Diazonium Coupling',
        problem: 'Convert (a) ethanamide (CH₃CONH₂) to methanamine (CH₃NH₂), and (b) aniline to fluorobenzene.',
        steps: [
          '(a) Treat CH₃CONH₂ with Br₂ + 4 NaOH (Hoffmann bromamide degradation) — carbonyl carbon leaves as Na₂CO₃, giving 1° amine CH₃NH₂ with one carbon fewer.',
          '(b) Diazotise aniline with NaNO₂ + HCl at 273–278 K to form C₆H₅N₂⁺Cl⁻, then add HBF₄ and heat (Balz–Schiemann) → C₆H₅F + N₂ + BF₃.',
        ],
        answerCheck: 'Hoffmann loses 1 carbon (2C amide → 1C amine) ✓; diazonium provides clean route to aryl fluoride ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Trying to prepare aniline (an aryl amine) by Gabriel phthalimide synthesis',
        whyItHappens: 'Forgetting step 2 of Gabriel is SN2 displacement of R–X.',
        howToAvoid: 'Aryl halides do NOT undergo SN2 with potassium phthalimide, so Gabriel synthesis gives ONLY 1° ALIPHATIC amines!',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-chem-9-1',
        difficulty: 'basic',
        question: 'Arrange C₆H₅NH₂, C₂H₅NH₂, (C₂H₅)₂NH, and NH₃ in increasing order of basic strength in aqueous solution.',
        hint: 'Aniline < NH₃ < 1° ethyl < 2° ethyl.',
        solution: 'C₆H₅NH₂ < NH₃ < C₂H₅NH₂ < (C₂H₅)₂NH.',
      },
      {
        id: 'pq-12-chem-9-2',
        difficulty: 'intermediate',
        question: 'Give one chemical test to distinguish ethylamine (C₂H₅NH₂) from diethylamine ((C₂H₅)₂NH).',
        hint: 'Carbylamine or Hinsberg KOH solubility.',
        solution: 'Carbylamine test (CHCl₃ + alc. KOH, Δ): ethylamine (1°) gives pungent foul smell of isocyanide while diethylamine (2°) does not react. (Or Hinsberg test: 1° product dissolves in KOH; 2° does not.)',
      },
      {
        id: 'pq-12-chem-9-3',
        difficulty: 'challenging',
        question: 'Explain why direct nitration of aniline with HNO₃/H₂SO₄ yields ~47% m-nitroaniline even though −NH₂ is ortho/para directing.',
        hint: 'Think what strongly acidic H₂SO₄ does to the −NH₂ group.',
        solution: 'In strong acid, −NH₂ gets protonated to the anilinium ion (−NH₃⁺), which is strongly electron-withdrawing and meta-directing.',
      },
    ],
    recap: ['Can I rank methyl vs ethyl aqueous basicities, explain why Gabriel excludes aniline, and use diazonium routes?'],
    verification: { source: 'NCERT Class 12 Chemistry Ch. 9 amines', status: 'verified-core' },
  },

  '12:chemistry:biomolecules': {
    topicTitle: 'Carbohydrates (D/L, Anomers), Proteins, Vitamins & DNA/RNA Chemistry',
    duration: '24 mins',
    description: 'Classify mono/di/polysaccharides (reducing vs non-reducing), understand peptide zwitterions and protein denaturation, match fat/water-soluble vitamins, and pair DNA/RNA bases.',
    objectives: [
      'Distinguish reducing sugars (glucose, fructose, maltose, lactose) from non-reducing sucrose via free hemiacetal/hemiketal carbons.',
      'Explain essential vs non-essential amino acids, peptide links, fibrous vs globular proteins, and denaturation.',
      'Compare DNA vs RNA sugar/base differences (deoxyribose/T vs ribose/U) and A=T, G≡C hydrogen bonding.',
    ],
    prerequisites: ['Aldehyde/ketone hemiacetal equilibrium and Class 11 Biomolecules basics.'],
    keyFormulasOrConcepts: [
      { label: 'Disaccharide Hydrolysis', formulaOrRule: 'Sucrose → Glucose + Fructose (non-reducing) | Maltose → 2 Glucose | Lactose → Glucose + Galactose' },
      { label: 'Fat vs Water-Soluble Vitamins', formulaOrRule: 'Fat-soluble (stored in liver/adipose): A, D, E, K  |  Water-soluble (excreted in urine): B-complex, C' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why Sucrose Is Non-Reducing & Why Fructose Reduces Tollens’',
        content: [
          'Maltose and lactose leave one anomeric aldehyde carbon free to open into a reducing group; sucrose links C-1 (α-D-glucose) directly to C-2 (β-D-fructose), locking BOTH anomeric carbons so sucrose CANNOT open and is NON-REDUCING!',
          'Inversion of cane sugar: dextrorotatory sucrose (+66.5°) hydrolyses into equimolar D-(+)-glucose (+52.5°) and D-(−)-fructose (−92.4°), yielding net laevorotatory "invert sugar".',
          'Denaturation (e.g., boiling egg white or curdling milk) unfolds secondary and tertiary structures while keeping the primary covalent peptide sequence completely intact!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Glucose Evidence Reactions & DNA Complementary Strand',
        problem: 'What does glucose’s reaction with (a) HI (Δ) and (b) Br₂ water prove about its structure?',
        steps: [
          '(a) Prolonged heating with HI gives n-hexane → proves all 6 carbons are linked in an unbranched straight chain.',
          '(b) Mild oxidation with Br₂ water gives gluconic acid (6-carbon monocarboxylic acid) → proves the carbonyl group is present as an aldehyde (−CHO) rather than a ketone.',
        ],
        answerCheck: 'Matches classical straight-chain aldohexose structure proof ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking protein denaturation breaks primary peptide bonds',
        whyItHappens: 'Forgetting coagulation destroys weak H-bonds/disulphide/hydrophobic folding rather than covalent backbones.',
        howToAvoid: 'State explicitly: denaturation disrupts 2° and 3° structures; 1° amino acid sequence stays intact.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-chem-10-1',
        difficulty: 'basic',
        question: 'Why must Vitamin C be supplied regularly in our diet whereas Vitamin A is stored in the body?',
        hint: 'Water-soluble vs fat-soluble excretion.',
        solution: 'Vitamin C is water-soluble and readily excreted in urine (not stored significantly), whereas Vitamin A is fat-soluble and stored in liver and adipose tissue.',
      },
      {
        id: 'pq-12-chem-10-2',
        difficulty: 'intermediate',
        question: 'Why does glucose fail to react with Schiff’s reagent or NaHSO₃ despite containing an aldehyde group?',
        hint: 'Open-chain aldehyde forms a cyclic hemiacetal.',
        solution: 'In solution glucose exists predominantly as a cyclic pyranose hemiacetal lacking a free −CHO group available to weak reagents like NaHSO₃ or Schiff’s.',
      },
      {
        id: 'pq-12-chem-10-3',
        difficulty: 'challenging',
        question: 'If a DNA strand has base sequence 5′–ATGCTAG–3′, write the sequence and polarity of its complementary strand.',
        hint: 'Antiparallel strands with A–T and G–C pairing.',
        solution: '3′–TACGATC–5′.',
      },
    ],
    recap: ['Can I explain non-reducing sucrose, glucose structure proofs, vitamin solubility, and antiparallel DNA pairing?'],
    verification: { source: 'NCERT Class 12 Chemistry Ch. 10 biomolecules', status: 'verified-core' },
  },
};
