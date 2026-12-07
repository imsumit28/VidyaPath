import type { ChapterLessonMap } from './types';

export const CLASS_11_CHEMISTRY_LESSONS: ChapterLessonMap = {
  'top-11-chem-1-1': {
    topicTitle: 'Mole Concept, Molarity/Molality & Stoichiometry',
    duration: '24 mins',
    description: 'Connect Avogadro number, molar mass, empirical/molecular formulas, limiting reagents, and solution concentration terms cleanly.',
    objectives: [
      'Convert fluently between mass, moles, number of particles (N_A = 6.022 × 10²³), and STP gas volume.',
      'Determine empirical and molecular formulas from percentage composition.',
      'Identify the limiting reagent in balanced reactions and calculate molarity M vs molality m.',
    ],
    prerequisites: ['Atomic masses, chemical formulas, and balancing chemical equations.'],
    keyFormulasOrConcepts: [
      { label: 'Mole Relations', formulaOrRule: 'n = m / M = N / N_A   (N_A = 6.022 × 10²³ mol⁻¹)' },
      { label: 'Concentration Terms', formulaOrRule: 'Molarity M = n_solute / V_sol(L)  |  Molality m = n_solute / W_solvent(kg)' },
      { label: 'Dilution Formula', formulaOrRule: 'M₁V₁ = M₂V₂' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Temperature Independence & Limiting Reagent Strategy',
        content: [
          'Molality (m) and mole fraction (χ) depend strictly on masses, so they DO NOT change with temperature; Molarity (M) depends on solution volume, so it decreases slightly as temperature rises.',
          'To find the limiting reagent, convert ALL given reactant masses to moles and divide each by its stoichiometric coefficient in the balanced equation; the SMALLEST quotient identifies the limiting reagent.',
          'Empirical formula shows the simplest whole-number atomic ratio; Molecular formula = n × (Empirical formula) where n = (Molar mass) / (Empirical formula mass).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Empirical Formula & Limiting Reagent Calculation',
        problem: 'In 2H₂ + O₂ → 2H₂O, 10 g of H₂ (M = 2 g/mol) reacts with 64 g of O₂ (M = 32 g/mol). Find the limiting reagent and mass of H₂O formed (M = 18 g/mol).',
        steps: [
          'Moles: n(H₂) = 10 / 2 = 5 mol; n(O₂) = 64 / 32 = 2 mol.',
          'Divide by coefficients: H₂ → 5/2 = 2.5; O₂ → 2/1 = 2.0 (smaller ⇒ O₂ is limiting reagent!).',
          'From 2 mol O₂, moles of H₂O formed = 2 × 2 = 4 mol.',
          'Mass of H₂O = 4 × 18 = 72 g (with 1 mol = 2 g H₂ left over).',
        ],
        answerCheck: 'Total initial mass = 10 + 64 = 74 g; final mass = 72 g H₂O + 2 g unreacted H₂ = 74 g ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Picking the smaller mass in grams as the limiting reagent',
        whyItHappens: 'Forgetting stoichiometry works in moles divided by coefficients, not grams.',
        howToAvoid: 'Always convert grams → moles → divide by stoichiometric coefficient.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-chem-1-1',
        difficulty: 'basic',
        question: 'How many moles and molecules are present in 44 g of CO₂ (M = 44 g/mol)?',
        hint: 'n = m/M and N = n × N_A.',
        solution: 'n = 44/44 = 1 mol; molecules = 6.022 × 10²³.',
      },
      {
        id: 'pq-11-chem-1-2',
        difficulty: 'intermediate',
        question: 'Calculate the molarity of a solution prepared by dissolving 4 g of NaOH (M = 40 g/mol) in water to make 250 mL of solution.',
        hint: 'Convert 250 mL to 0.25 L.',
        solution: 'n = 4/40 = 0.1 mol; M = 0.1 / 0.25 = 0.4 mol/L (0.4 M).',
      },
      {
        id: 'pq-11-chem-1-3',
        difficulty: 'challenging',
        question: 'An organic compound contains 40% C, 6.67% H, and 53.33% O by mass, with molar mass 180 g/mol. Find its empirical and molecular formulas.',
        hint: 'Divide percentages by 12, 1, and 16 respectively to get molar ratio.',
        solution: 'C: 40/12 = 3.33; H: 6.67/1 = 6.67; O: 53.33/16 = 3.33 ⇒ ratio 1:2:1 ⇒ Empirical CH₂O (mass 30). n = 180/30 = 6 ⇒ C₆H₁₂O₆.',
      },
    ],
    recap: ['Can I identify limiting reagents cleanly, convert empirical to molecular formulas, and compute M vs m?'],
    verification: { source: 'NCERT Class 11 Chemistry Ch. 1 stoichiometry', status: 'verified-core' },
  },

  '11:chemistry:structure of atom': {
    topicTitle: 'Bohr Model, de Broglie Wavelength, Uncertainty & Quantum Numbers',
    duration: '26 mins',
    description: 'Quantise hydrogen atom energies and radii, apply de Broglie and Heisenberg principles, assign four quantum numbers, and write electronic configurations.',
    objectives: [
      'Calculate photon energy E = hν = hc/λ and hydrogen transition energy ΔE = −13.6(1/n_f² − 1/nᵢ²) eV.',
      'Apply de Broglie wavelength λ = h/(mv) and Heisenberg uncertainty Δx·Δp ≥ h/(4π).',
      'Assign allowed (n, l, m_l, m_s) quantum numbers and fill orbitals using Aufbau, Pauli, and Hund rules.',
    ],
    prerequisites: ['Protons, neutrons, electrons, and basic exponents.'],
    keyFormulasOrConcepts: [
      { label: 'Bohr Hydrogen Atom', formulaOrRule: 'rₙ = 0.529 n² Å (for H)  |  Eₙ = −13.6 / n² eV' },
      { label: 'Wave–Particle Duality', formulaOrRule: 'λ = h / (mv)  |  Δx · Δp ≥ h / (4π)' },
      { label: 'Orbital Nodes & Rules', formulaOrRule: 'Radial nodes = n − l − 1 | Angular nodes = l | Total nodes = n − 1' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Quantum Numbers & Configuration Exceptions',
        content: [
          'Valid ranges: n = 1, 2, 3…; l = 0 to n−1 (0=s, 1=p, 2=d, 3=f); m_l = −l to +l; m_s = +½ or −½.',
          'Aufbau filling order follows (n + l) rule: lower (n + l) fills first; if tied, lower n fills first (so 4s with 4+0=4 fills before 3d with 3+2=5).',
          'Half-filled and completely filled d-subshells gain extra exchange stability: Cr (Z=24) is [Ar] 3d⁵ 4s¹ and Cu (Z=29) is [Ar] 3d¹⁰ 4s¹.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Counting Nodes & Checking Quantum Number Validity',
        problem: 'For a 4p orbital, determine (n, l), number of radial nodes, angular nodes, and total nodes.',
        steps: [
          'In 4p: principal quantum number n = 4, p-subshell means azimuthal quantum number l = 1.',
          'Angular nodes = l = 1 (one nodal plane).',
          'Radial nodes = n − l − 1 = 4 − 1 − 1 = 2.',
          'Total nodes = n − 1 = 4 − 1 = 3.',
        ],
        answerCheck: 'Radial (2) + Angular (1) = 3 = n − 1 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assigning l = n or m_l > l',
        whyItHappens: 'Forgetting l ranges strictly from 0 to n − 1.',
        howToAvoid: 'Always test: 0 ≤ l ≤ n−1 and |m_l| ≤ l.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-chem-2-1',
        difficulty: 'basic',
        question: 'Which of the following orbitals is NOT possible: 1p, 2s, 3d, 4f?',
        hint: 'Check l < n.',
        solution: '1p is impossible because n = 1 allows only l = 0 (1s), never l = 1 (p).',
      },
      {
        id: 'pq-11-chem-2-2',
        difficulty: 'intermediate',
        question: 'Write the ground-state electronic configuration of Cr (Z = 24) and Cu²⁺ (Z = 29).',
        hint: 'Remember extra stability of 3d⁵ and remove outer 4s electrons first when forming cations.',
        solution: 'Cr: [Ar] 3d⁵ 4s¹. Cu is [Ar] 3d¹⁰ 4s¹, so Cu²⁺ removes 4s¹ and one 3d electron → [Ar] 3d⁹.',
      },
      {
        id: 'pq-11-chem-2-3',
        difficulty: 'challenging',
        question: 'Calculate the energy (in eV) of the photon emitted when an electron in a hydrogen atom jumps from n = 3 to n = 2.',
        hint: 'Eₙ = −13.6/n² eV; compute E₃ − E₂.',
        solution: 'E₃ = −13.6/9 = −1.51 eV; E₂ = −13.6/4 = −3.40 eV ⇒ ΔE = −1.51 − (−3.40) = 1.89 eV.',
      },
    ],
    recap: ['Can I assign valid quantum numbers, count nodes, and write transition-metal ion configurations accurately?'],
    verification: { source: 'NCERT Class 11 Chemistry Ch. 2 atomic structure', status: 'verified-core' },
  },

  '11:chemistry:classification of elements and periodicity in properties': {
    topicTitle: 'Periodic Blocks, Effective Nuclear Charge & Periodic Trends',
    duration: '22 mins',
    description: 'Locate elements by (s, p, d, f) block and explain trends in atomic/ionic radii, ionisation enthalpy, electron gain enthalpy, and electronegativity.',
    objectives: [
      'Predict group and period from electronic configuration (last electron determines block).',
      'Explain periodic trends across periods (increasing Z_eff) and down groups (more shells).',
      'Account for key exceptions in ionisation enthalpy (Be > B, N > O) and electron gain enthalpy (Cl > F).',
    ],
    prerequisites: ['Aufbau electronic configurations up to Z = 36.'],
    keyFormulasOrConcepts: [
      { label: 'Across a Period (L → R)', formulaOrRule: 'Atomic radius ↓ | Ionisation enthalpy ↑ | Electronegativity ↑' },
      { label: 'Down a Group (T → B)', formulaOrRule: 'Atomic radius ↑ | Ionisation enthalpy ↓ | Metallic character ↑' },
      { label: 'Key Anomalies', formulaOrRule: 'IE₁: Be > B and N > O  |  |Δ_eg H|: Cl > F and S > O' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Understanding Key Periodic Exceptions',
        content: [
          'Isoelectronic ions (same number of electrons, e.g., N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺ all have 10 e⁻): higher nuclear charge Z pulls shells closer, so radius decreases: N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺.',
          'IE₁(N) > IE₁(O) because N has a stable half-filled 2p³ configuration; IE₁(Be) > IE₁(B) because removing a penetrating 2s electron from Be costs more energy than removing a 2p electron from B.',
          'Chlorine releases MORE energy upon gaining an electron than Fluorine because F’s tiny 2p subshell experiences stronger inter-electronic repulsion than Cl’s spacious 3p subshell.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Ordering Isoelectronic Radius & First Ionisation Enthalpy',
        problem: 'Arrange B, C, N, O in increasing order of first ionisation enthalpy (IE₁).',
        steps: [
          'General across Period 2 (L → R) trend increases IE₁ as Z_eff rises.',
          'However, N (2s² 2p³) has a half-filled p-subshell while O (2s² 2p⁴) gains relief from electron–electron repulsion upon losing one electron.',
          'Thus N has higher IE₁ than O, giving order: B < C < O < N.',
        ],
        answerCheck: 'Matches half-filled stability anomaly N > O while general trend rises from B to C to N ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Stating fluorine has the most negative electron gain enthalpy',
        whyItHappens: 'Confusing electronegativity (F is highest) with electron gain enthalpy (Cl is most negative).',
        howToAvoid: 'Electronegativity: F > O > N ≈ Cl; Negative Electron Gain Enthalpy: Cl > F > Br > I.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-chem-3-1',
        difficulty: 'basic',
        question: 'Arrange Mg²⁺, O²⁻, Na⁺, and F⁻ in decreasing order of ionic radius.',
        hint: 'All four are 10-electron isoelectronic species; larger Z means smaller radius.',
        solution: 'Z values: O(8), F(9), Na(11), Mg(12) ⇒ decreasing radius: O²⁻ > F⁻ > Na⁺ > Mg²⁺.',
      },
      {
        id: 'pq-11-chem-3-2',
        difficulty: 'intermediate',
        question: 'Explain why cations are always smaller than their parent neutral atoms, whereas anions are larger.',
        hint: 'Compare proton-to-electron attraction and shell count.',
        solution: 'Cations have fewer electrons (often losing an outer shell) for the same nuclear charge → higher Z_eff and contraction. Anions add electrons → greater inter-electronic repulsion and lower Z_eff per electron → expansion.',
      },
      {
        id: 'pq-11-chem-3-3',
        difficulty: 'challenging',
        question: 'An element has configuration [Ar] 3d¹⁰ 4s² 4p⁵. Identify its atomic number, group, period, and block.',
        hint: 'Period = highest n (4); p-block group = 12 + p-electrons (or 10 + valence s + p).',
        solution: 'Z = 18 + 10 + 2 + 5 = 35 (Bromine); Period 4; p-block; Group 17.',
      },
    ],
    recap: ['Can I order isoelectronic radii and explain the N > O, Be > B, and Cl > F anomalies?'],
    verification: { source: 'NCERT Class 11 Chemistry Ch. 3 periodicity', status: 'verified-core' },
  },

  '11:chemistry:chemical bonding and molecular structure': {
    topicTitle: 'VSEPR Shapes, Hybridisation, Polarity, MOT & H-Bonding',
    duration: '28 mins',
    description: 'Predict molecular geometries using VSEPR, determine sp/sp²/sp³/sp³d/sp³d² hybridisation, build diatomic MO diagrams, and compare hydrogen bonding.',
    objectives: [
      'Use VSEPR steric number (bp + lp) to predict exact shapes and bond-angle distortions.',
      'Assign hybridisation and count σ vs π bonds in organic and inorganic species.',
      'Calculate bond order and magnetic character from Molecular Orbital Theory (MOT) for B₂–Ne₂.',
    ],
    prerequisites: ['Lewis dot structures and valence electron counts.'],
    keyFormulasOrConcepts: [
      { label: 'Hybridisation Steric Number', formulaOrRule: 'SN = ½(V + M − C + A)   [2→sp, 3→sp², 4→sp³, 5→sp³d, 6→sp³d²]' },
      { label: 'MOT Bond Order', formulaOrRule: 'BO = ½(N_b − N_a)  |  If BO = 0, molecule does not exist (e.g., He₂).' },
      { label: 'Repulsion Order', formulaOrRule: 'lp–lp > lp–bp > bp–bp' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. VSEPR Geometry vs Shape & MOT Ordering Switch',
        content: [
          'SN = 4 gives tetrahedral electron geometry, but lone pairs change molecular shape and compress angles: CH₄ (0 lp, 109.5°), NH₃ (1 lp, trigonal pyramidal, 107°), H₂O (2 lp, bent, 104.5°).',
          'In MOT: up to N₂ (≤14 electrons), σ2p_z lies ABOVE π2p_x = π2p_y due to s–p mixing; from O₂ onward (>14 electrons), σ2p_z lies BELOW π2p_x = π2p_y.',
          'O₂ has 16 electrons with 2 unpaired electrons in π*2p orbitals, explaining its paramagnetism (which Lewis structures fail to show!).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Predicting Hybridisation, Shape, and Polarity of SF₄ and XeF₄',
        problem: 'Determine hybridisation and shape of XeF₄ and state whether it is polar.',
        steps: [
          'Central atom Xe has V = 8 valence electrons, M = 4 monovalent F atoms, charge 0.',
          'SN = ½(8 + 4) = 6 ⇒ sp³d² hybridisation (octahedral electron geometry).',
          '4 bond pairs + 2 lone pairs occupy opposite axial positions to minimise repulsion ⇒ square planar molecular shape.',
          'All four Xe–F bond dipoles cancel symmetrically ⇒ net dipole moment μ = 0 (non-polar).',
        ],
        answerCheck: 'Used 4 e⁻ in 4 bonds + 4 e⁻ in 2 lone pairs = 8 valence electrons of Xe ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Calling NH₃ tetrahedral or calling CO₂ polar',
        whyItHappens: 'Confusing electron-pair geometry with molecular shape, or ignoring bond-dipole cancellation.',
        howToAvoid: 'State shape from bonded atoms only; add bond dipoles vectorially.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-chem-4-1',
        difficulty: 'basic',
        question: 'Count the number of σ and π bonds in ethene (CH₂=CH₂) and ethyne (HC≡CH).',
        hint: 'Every single bond is 1σ; double = 1σ+1π; triple = 1σ+2π.',
        solution: 'Ethene: 5σ, 1π. Ethyne: 3σ, 2π.',
      },
      {
        id: 'pq-11-chem-4-2',
        difficulty: 'intermediate',
        question: 'Use MOT to find the bond order and magnetic behaviour of O₂ and O₂⁺.',
        hint: 'O₂ has 10 bonding and 6 antibonding electrons; O₂⁺ loses 1 antibonding π* electron.',
        solution: 'O₂: BO = (10−6)/2 = 2, paramagnetic (2 unpaired e⁻). O₂⁺: BO = (10−5)/2 = 2.5, paramagnetic (1 unpaired e⁻).',
      },
      {
        id: 'pq-11-chem-4-3',
        difficulty: 'challenging',
        question: 'Why does NH₃ have a larger dipole moment than NF₃ even though F is more electronegative than H?',
        hint: 'Compare the direction of the nitrogen lone-pair dipole with the three N–H vs N–F bond dipoles.',
        solution: 'In NH₃, lone-pair orbital dipole and resultant N–H bond dipoles point in the SAME direction (reinforcing). In NF₃, N–F bond dipoles point opposite to the lone-pair dipole, partly cancelling.',
      },
    ],
    recap: ['Can I compute steric numbers, explain VSEPR angle compression, and find MOT bond orders?'],
    verification: { source: 'NCERT Class 11 Chemistry Ch. 4 chemical bonding', status: 'verified-core' },
  },

  '11:chemistry:chemical thermodynamics': {
    topicTitle: 'First Law (Chemistry Sign), Enthalpy, Hess’s Law & Gibbs Free Energy',
    duration: '26 mins',
    description: 'Distinguish ΔU and ΔH, apply Hess’s Law and bond enthalpies, predict entropy changes, and determine reaction spontaneity from ΔG = ΔH − TΔS.',
    objectives: [
      'Apply Chemistry First Law ΔU = q + w and relate ΔH = ΔU + Δn_g RT.',
      'Calculate reaction enthalpy from formation enthalpies, Hess’s Law cycles, or bond dissociation enthalpies.',
      'Predict spontaneity under all temperature regimes using ΔG = ΔH − TΔS.',
    ],
    prerequisites: ['Mole stoichiometry and balancing gas-phase equations.'],
    keyFormulasOrConcepts: [
      { label: 'First Law & Enthalpy', formulaOrRule: 'ΔU = q + w  (w = −P_ext ΔV)  |  ΔH = ΔU + Δn_g RT' },
      { label: 'Reaction Enthalpy', formulaOrRule: 'Δ_r H° = Σ Δ_f H°(products) − Σ Δ_f H°(reactants) = Σ BDE(reactants) − Σ BDE(products)' },
      { label: 'Gibbs Free Energy', formulaOrRule: 'ΔG = ΔH − TΔS  (< 0 spontaneous, = 0 equilibrium, > 0 non-spontaneous)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Crucial Sign Conventions in Chemical Thermodynamics',
        content: [
          'Chemistry uses IUPAC work convention: w = +ve when work is done ON the system (compression) and w = −P_ext ΔV is −ve on expansion.',
          'Standard enthalpy of formation Δ_f H° of any pure element in its most stable reference state (O₂(g), H₂(g), C(graphite)) is ZERO.',
          'Note the sign flip when using bond enthalpies: breaking bonds is endothermic (+), forming bonds is exothermic (−), so Δ_r H ≈ Σ BE(reactants) − Σ BE(products), the reverse of Δ_f H°!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Relating ΔH and ΔU for Combustion of Methane',
        problem: 'For CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l) at 298 K, ΔH = −890 kJ/mol. Find ΔU using R = 8.314 J/(mol·K).',
        steps: [
          'Count gaseous moles ONLY (ignore liquid H₂O): Δn_g = 1 − (1 + 2) = −2 mol.',
          'Convert R = 8.314 × 10⁻³ kJ/(mol·K), so Δn_g RT = −2 × 8.314 × 10⁻³ × 298 ≈ −4.955 kJ.',
          'ΔU = ΔH − Δn_g RT = −890 − (−4.955) ≈ −885.05 kJ.',
        ],
        answerCheck: 'ΔH = −885.05 + (−4.95) = −890.0 kJ ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Including liquids or solids in Δn_g',
        whyItHappens: 'Forgetting their molar volumes are negligible compared to gases.',
        howToAvoid: 'Count ONLY coefficients of species marked (g) in Δn_g = n_p(g) − n_r(g).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-chem-5-1',
        difficulty: 'basic',
        question: 'If a system absorbs 300 J of heat and does 120 J of work on the surroundings, find ΔU in IUPAC convention.',
        hint: 'q = +300 J; work done BY system means w = −120 J.',
        solution: 'ΔU = q + w = 300 + (−120) = +180 J.',
      },
      {
        id: 'pq-11-chem-5-2',
        difficulty: 'intermediate',
        question: 'Under what temperature conditions is an endothermic reaction (ΔH > 0) with ΔS > 0 spontaneous?',
        hint: 'Analyse ΔG = ΔH − TΔS < 0.',
        solution: 'Spontaneous at HIGH temperatures where TΔS > ΔH (i.e., T > ΔH/ΔS).',
      },
      {
        id: 'pq-11-chem-5-3',
        difficulty: 'challenging',
        question: 'For a reaction at 300 K, ΔH = −10 kJ/mol and ΔS = −40 J/(mol·K). Is the reaction spontaneous at 300 K?',
        hint: 'Convert ΔH and TΔS to the same unit (kJ or J) before subtracting.',
        solution: 'TΔS = 300 × (−0.040) = −12 kJ/mol. ΔG = −10 − (−12) = +2 kJ/mol > 0 ⇒ Non-spontaneous at 300 K.',
      },
    ],
    recap: ['Can I count Δn_g cleanly, keep BDE vs Δ_f H° signs straight, and evaluate ΔG = ΔH − TΔS?'],
    verification: { source: 'NCERT Class 11 Chemistry Ch. 5 chemical thermodynamics', status: 'verified-core' },
  },

  '11:chemistry:equilibrium': {
    topicTitle: 'Kc, Kp, Le Chatelier’s Principle, pH, Buffers & Solubility Product',
    duration: '28 mins',
    description: 'Relate Kc and Kp, predict equilibrium shifts, calculate pH of strong/weak acids and buffers, and determine common-ion precipitation with Ksp.',
    objectives: [
      'Write equilibrium expressions for homogeneous/heterogeneous systems and use Q vs K.',
      'Apply Le Chatelier’s principle to concentration, pressure, and temperature shifts.',
      'Calculate pH, degree of ionisation α (Ostwald dilution), Henderson–Hasselbalch buffers, and Ksp.',
    ],
    prerequisites: ['Logarithms base 10 and stoichiometry.'],
    keyFormulasOrConcepts: [
      { label: 'Equilibrium Constants', formulaOrRule: 'K_p = K_c (RT)^Δn_g   (K depends ONLY on temperature)' },
      { label: 'Ionic Equilibrium & pH', formulaOrRule: 'pH = −log[H⁺]  |  pH + pOH = 14 (25 °C)  |  [H⁺] ≈ √(K_a C) for weak acid' },
      { label: 'Buffers & Solubility', formulaOrRule: 'pH = pK_a + log([Salt]/[Acid])  |  K_sp(A_x B_y) = x^x y^y s^(x+y)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Pure Solids/Liquids, Q vs K, and Buffer Action',
        content: [
          'Activities of pure solids and pure liquids are taken as 1, so they NEVER appear in Kc or Kp expressions.',
          'Reaction quotient Q has the same form as K: if Q < K reaction goes forward; if Q > K reaction goes reverse; if Q = K equilibrium is reached.',
          'At 25 °C, pure water has K_w = 10⁻¹⁴, pH = 7. Beware extreme dilution: 10⁻⁸ M HCl does NOT have pH 8—adding water’s 10⁻⁷ M H⁺ gives pH slightly below 7 (≈ 6.98).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Buffer pH and Salt Precipitation Check',
        problem: 'Calculate the pH of a buffer containing 0.1 M CH₃COOH (K_a = 1.8 × 10⁻⁵, pK_a = 4.74) and 0.2 M CH₃COONa (log 2 ≈ 0.30).',
        steps: [
          'Use Henderson–Hasselbalch equation for acidic buffer: pH = pK_a + log([Salt]/[Acid]).',
          'pH = 4.74 + log(0.2 / 0.1) = 4.74 + log(2).',
          'pH = 4.74 + 0.30 = 5.04.',
        ],
        answerCheck: 'Salt > Acid so pH should exceed pK_a (4.74) slightly → 5.04 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Changing equilibrium constant K when concentration or pressure changes',
        whyItHappens: 'Confusing an equilibrium shift (Q changing, position moving) with a change in K itself.',
        howToAvoid: 'Only TEMPERATURE changes the numerical value of K.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-chem-6-1',
        difficulty: 'basic',
        question: 'Calculate the pH of a 0.001 M H₂SO₄ solution assuming complete dissociation of both protons.',
        hint: '[H⁺] = 2 × 0.001 = 2 × 10⁻³ M; use log 2 ≈ 0.30.',
        solution: 'pH = −log(2 × 10⁻³) = 3 − log 2 = 2.70.',
      },
      {
        id: 'pq-11-chem-6-2',
        difficulty: 'intermediate',
        question: 'For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92 kJ, state how increasing pressure and increasing temperature affect NH₃ yield.',
        hint: 'Fewer gas moles on right (4 → 2); forward reaction is exothermic.',
        solution: 'Increasing pressure shifts right (fewer moles) → more NH₃; increasing temperature shifts left (endothermic reverse) → less NH₃.',
      },
      {
        id: 'pq-11-chem-6-3',
        difficulty: 'challenging',
        question: 'The solubility of Ag₂CrO₄ in pure water at 298 K is 1 × 10⁻⁴ mol/L. Find its K_sp.',
        hint: 'Ag₂CrO₄(s) ⇌ 2Ag⁺ + CrO₄²⁻ ⇒ [Ag⁺] = 2s, [CrO₄²⁻] = s.',
        solution: 'K_sp = (2s)²(s) = 4s³ = 4(10⁻⁴)³ = 4 × 10⁻¹².',
      },
    ],
    recap: ['Can I predict Le Chatelier shifts, compute buffer pH, and relate s to K_sp?'],
    verification: { source: 'NCERT Class 11 Chemistry Ch. 6 equilibrium', status: 'verified-core' },
  },

  '11:chemistry:redox reactions': {
    topicTitle: 'Oxidation Numbers, Disproportionation & Balancing Redox Equations',
    duration: '22 mins',
    description: 'Assign oxidation states (including peroxide/superoxide exceptions), spot oxidising/reducing agents and disproportionation, and balance equations in acidic/basic media.',
    objectives: [
      'Determine oxidation numbers accurately (remembering F = −1 always, peroxides O = −1, metal hydrides H = −1).',
      'Identify oxidation, reduction, oxidising agent, reducing agent, and disproportionation reactions.',
      'Balance ionic redox equations using half-reaction or oxidation-number methods.',
    ],
    prerequisites: ['Ionic charges and equation balancing.'],
    keyFormulasOrConcepts: [
      { label: 'Mnemonic (OIL RIG)', formulaOrRule: 'Oxidation Is Loss of e⁻ (ON ↑) | Reduction Is Gain of e⁻ (ON ↓)' },
      { label: 'Agents', formulaOrRule: 'Species oxidised = Reducing agent | Species reduced = Oxidising agent' },
      { label: 'Key Exceptions', formulaOrRule: 'H₂O₂: O = −1 | KO₂: O = −½ | OF₂: O = +2 | CrO₅: Cr = +6 (4 peroxo O at −1)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Step-by-Step Half-Reaction Balancing (Acidic Medium)',
        content: [
          '1) Split into oxidation and reduction half-reactions. 2) Balance atoms other than O and H. 3) Balance O by adding H₂O.',
          '4) Balance H by adding H⁺ (in basic medium, add one OH⁻ to BOTH sides for every H⁺, turning H⁺ + OH⁻ → H₂O).',
          '5) Balance charge using electrons e⁻, equalise electrons transferred, and add the half-reactions.',
          'In disproportionation, the SAME element in an intermediate oxidation state simultaneously increases and decreases in oxidation number (e.g., Cl₂ → Cl⁻ + ClO⁻).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Balancing MnO₄⁻ + Fe²⁺ in Acidic Medium',
        problem: 'Balance: MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺ (acidic medium).',
        steps: [
          'Oxidation half: Fe²⁺ → Fe³⁺ + e⁻.',
          'Reduction half: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O (Mn goes +7 → +2).',
          'Multiply oxidation half by 5 and add: MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.',
        ],
        answerCheck: 'Atoms: 1 Mn, 4 O, 5 Fe, 8 H each side. Charge: −1 + 10 + 8 = +17 LHS = +2 + 15 = +17 RHS ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Calculating Cr oxidation state in CrO₅ mechanically as +10',
        whyItHappens: 'Forgetting Cr’s maximum group oxidation state is +6 and CrO₅ has a butterfly peroxide structure.',
        howToAvoid: 'Draw peroxide linkages when formula arithmetic exceeds the group maximum: CrO₅ has one O²⁻ and four peroxo O⁻¹ ⇒ Cr = +6.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-chem-7-1',
        difficulty: 'basic',
        question: 'Find the oxidation number of S in H₂SO₄ and Mn in KMnO₄.',
        hint: 'H = +1, K = +1, O = −2.',
        solution: 'In H₂SO₄: 2(+1) + x + 4(−2) = 0 ⇒ S = +6. In KMnO₄: +1 + x + 4(−2) = 0 ⇒ Mn = +7.',
      },
      {
        id: 'pq-11-chem-7-2',
        difficulty: 'intermediate',
        question: 'Identify whether P₄ + 3OH⁻ + 3H₂O → PH₃ + 3H₂PO₂⁻ is a disproportionation reaction, and justify using oxidation numbers.',
        hint: 'Find oxidation number of P in P₄, PH₃, and H₂PO₂⁻.',
        solution: 'Yes: P goes from 0 in P₄ to −3 in PH₃ (reduction) and +1 in H₂PO₂⁻ (oxidation) simultaneously.',
      },
      {
        id: 'pq-11-chem-7-3',
        difficulty: 'challenging',
        question: 'Balance Cr₂O₇²⁻ + C₂O₄²⁻ → Cr³⁺ + CO₂ in acidic medium and state the number of H⁺ ions required per Cr₂O₇²⁻.',
        hint: 'Cr goes +6 → +3 (3 e⁻ per Cr, 6 e⁻ total); C goes +3 → +4 (2 e⁻ per C₂O₄²⁻).',
        solution: 'Cr₂O₇²⁻ + 3C₂O₄²⁻ + 14H⁺ → 2Cr³⁺ + 6CO₂ + 7H₂O; 14 H⁺ ions are required.',
      },
    ],
    recap: ['Can I spot peroxide exceptions, balance half-reactions by atom and charge, and identify disproportionation?'],
    verification: { source: 'NCERT Class 11 Chemistry Ch. 7 redox reactions', status: 'verified-core' },
  },

  '11:chemistry:organic chemistry: some basic principles and techniques': {
    topicTitle: 'IUPAC Nomenclature, Isomerism & Electronic Effects',
    duration: '28 mins',
    description: 'Apply IUPAC priority rules, classify structural and stereoisomers, understand inductive/resonance/hyperconjugation effects, and compare carbocation/carbanion stability.',
    objectives: [
      'Name polyfunctional organic compounds systematically using IUPAC rules.',
      'Distinguish chain, position, functional, metameric, and tautomeric structural isomers.',
      'Compare reactive intermediate stability using +I/−I, +M/−M resonance, and hyperconjugation.',
    ],
    prerequisites: ['Tetravalency of carbon and σ/π covalent bonding.'],
    keyFormulasOrConcepts: [
      { label: 'Functional Group Priority', formulaOrRule: '−COOH > −SO₃H > −COOR > −COCl > −CONH₂ > −CN > −CHO > >C=O > −OH > −NH₂ > C=C > C≡C' },
      { label: 'Carbocation Stability', formulaOrRule: '3° > 2° > 1° > CH₃⁺  (stabilised by +I and hyperconjugation; resonance strongest)' },
      { label: 'Hyperconjugation', formulaOrRule: 'More α-hydrogens adjacent to C⁺ or C=C ⇒ greater stability ("no-bond resonance")' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Nucleophiles, Electrophiles & Resonance vs Inductive Effects',
        content: [
          'Electrophiles are electron-deficient species seeking electron pairs (BF₃, AlCl₃, R⁺, NO₂⁺); nucleophiles are electron-rich donors (OH⁻, CN⁻, NH₃, H₂O).',
          'Inductive effect (−I / +I) operates along σ bonds and fades quickly after 3–4 carbons. Resonance (+R / −R) operates across conjugated π systems with uniform strength regardless of chain length.',
          'Qualitative detection (Lassaigne’s test): converts covalent N, S, halogens into ionic NaCN, Na₂S, NaX in sodium fusion extract.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Carbocation Stability & IUPAC Naming of Polyfunctional Chain',
        problem: 'Give the IUPAC name of CH₃−CO−CH₂−CH₂−COOH and explain why (CH₃)₃C⁺ is more stable than CH₃CH₂⁺.',
        steps: [
          'Highest priority group is −COOH (carboxylic acid), so numbering starts at the −COOH carbon as C-1: HOOC¹−C²H₂−C³H₂−C⁴O−C⁵H₃.',
          'The ketone at C-4 is treated as a prefix ("oxo"), giving: 4-oxopentanoic acid (5 carbons = pentanoic).',
          '(CH₃)₃C⁺ (tert-butyl, 3°) has 9 α-hydrogens for hyperconjugation and three +I methyl groups, vs only 3 α-hydrogens in CH₃CH₂⁺ (1°).',
        ],
        answerCheck: 'Substituent locant 4 vs 2 checked from −COOH end: C1 is −COOH, C4 is >C=O ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Numbering from the end closest to a ketone/double bond instead of −COOH',
        whyItHappens: 'Forgetting IUPAC gives priority suffix to the highest-ranking functional group.',
        howToAvoid: 'Always assign C-1 (or lowest locant) to the principal functional group first.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-chem-8-1',
        difficulty: 'basic',
        question: 'Write the IUPAC name of CH₃−CH(OH)−CH₂−CH₃.',
        hint: 'Number from the end nearest to −OH.',
        solution: 'Butan-2-ol (or 2-butanol).',
      },
      {
        id: 'pq-11-chem-8-2',
        difficulty: 'intermediate',
        question: 'How many α-hydrogens stabilise (a) (CH₃)₂CH⁺ and (b) CH₃−CH=CH₂?',
        hint: 'Count hydrogens on sp³ carbons directly attached to the C⁺ or C=C carbon.',
        solution: '(a) 6 α-hydrogens (two CH₃ groups). (b) 3 α-hydrogens (one CH₃ group).',
      },
      {
        id: 'pq-11-chem-8-3',
        difficulty: 'challenging',
        question: 'Why is chlorobenzene’s C–Cl bond shorter and less reactive toward nucleophilic substitution than chloroethane’s C–Cl bond?',
        hint: 'Consider +R lone-pair resonance from Cl into the benzene ring.',
        solution: 'Cl lone pairs delocalise into the benzene ring via +R resonance, giving partial double-bond character to C–Cl (and sp² carbon is more electronegative).',
      },
    ],
    recap: ['Can I follow IUPAC principal-group numbering and rank stability via +I, hyperconjugation, and resonance?'],
    verification: { source: 'NCERT Class 11 Chemistry Ch. 8 general organic chemistry', status: 'verified-core' },
  },

  '11:chemistry:hydrocarbons': {
    topicTitle: 'Alkanes, Alkenes (Markovnikov & Ozonolysis), Alkynes & Aromaticity',
    duration: '28 mins',
    description: 'Compare alkane conformations and free-radical halogenation, alkene Markovnikov/peroxide additions and ozonolysis, acidic terminal alkynes, and Hückel aromaticity + EAS.',
    objectives: [
      'Write Wurtz synthesis and conformational stability of ethane (staggered > eclipsed).',
      'Predict products of HX addition (Markovnikov vs Kharasch peroxide effect with HBr) and reductive ozonolysis.',
      'Apply Hückel’s (4n + 2)π rule for aromaticity and orienting effects in benzene electrophilic substitution.',
    ],
    prerequisites: ['Carbocation stability and +I/+R effects from GOC.'],
    keyFormulasOrConcepts: [
      { label: 'Markovnikov vs Peroxide', formulaOrRule: 'HX alone: H⁺ → more H carbon (via stable carbocation) | HBr + peroxide: Br• → less stable C• (anti-Markovnikov)' },
      { label: 'Hückel Aromaticity', formulaOrRule: 'Cyclic, planar, fully conjugated, and (4n + 2) π electrons (n = 0, 1, 2…)' },
      { label: 'Ortho/Para vs Meta Directors', formulaOrRule: 'o/p: −OH, −NH₂, −OCH₃, −R, −X | m: −NO₂, −CN, −CHO, −COOH, −SO₃H' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Ozonolysis Shortcut & Anti-Markovnikov Scope',
        content: [
          'Reductive ozonolysis (1. O₃, 2. Zn/H₂O) cleaves every C=C double bond completely and attaches =O to both sp² carbons, giving aldehydes/ketones; working backward removes the two =O atoms and joins the carbons with =.',
          'The peroxide anti-Markovnikov effect works ONLY with HBr (NOT with HCl or HI, for thermodynamic chain-propagation reasons).',
          'Terminal alkynes (R−C≡C−H) are weakly acidic (unlike alkenes/alkanes) because sp-hybridised carbon has 50% s-character, stabilising the conjugate base carbanion.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Reductive Ozonolysis & Alkene Prediction',
        problem: 'An alkene on reductive ozonolysis gives propanal (CH₃CH₂CHO) and propanone ((CH₃)₂C=O) in equal moles. Identify the alkene and give its IUPAC name.',
        steps: [
          'Write both carbonyl fragments facing each other at their =O groups: CH₃−CH₂−CH=O + O=C(CH₃)₂.',
          'Remove both oxygen atoms and join the double-bonded carbons: CH₃−CH₂−CH=C(CH₃)₂.',
          'Longest chain containing C=C has 5 carbons numbered from the C=C end: 2-methylpent-2-ene.',
        ],
        answerCheck: 'Cleaving C2=C3 of CH₃CH₂CH=C(CH₃)₂ yields CH₃CH₂CHO (propanal) and (CH₃)₂CO (propanone) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Applying anti-Markovnikov peroxide rule to HCl or HI',
        whyItHappens: 'Overgeneralising HBr + peroxide to all hydrogen halides.',
        howToAvoid: 'Use peroxide anti-Markovnikov reversal ONLY for HBr.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-chem-9-1',
        difficulty: 'basic',
        question: 'Predict the major product when propene (CH₃−CH=CH₂) reacts with (a) HBr alone and (b) HBr in presence of benzoyl peroxide.',
        hint: 'Markovnikov gives 2-bromo; peroxide reverses for HBr only.',
        solution: '(a) 2-bromopropane; (b) 1-bromopropane.',
      },
      {
        id: 'pq-11-chem-9-2',
        difficulty: 'intermediate',
        question: 'Explain why benzene undergoes electrophilic substitution readily rather than addition, and check whether cyclopentadienyl anion (C₅H₅⁻) is aromatic.',
        hint: 'Substitution preserves the stable 6π aromatic ring; count π electrons in C₅H₅⁻.',
        solution: 'Substitution preserves aromatic sextet stability. C₅H₅⁻ is cyclic, planar, conjugated with 6π electrons (4(1)+2 = 6), so it IS aromatic.',
      },
      {
        id: 'pq-11-chem-9-3',
        difficulty: 'challenging',
        question: 'Starting from ethyne (acetylene), how is benzene prepared in one step, and what product forms on Friedel–Crafts alkylation of benzene with CH₃Cl / anhydrous AlCl₃?',
        hint: 'Cyclic polymerisation over red-hot iron tube.',
        solution: '3 HC≡CH (red-hot Fe tube, 873 K) → C₆H₆ (benzene). Benzene + CH₃Cl (anhyd. AlCl₃) → toluene (methylbenzene).',
      },
    ],
    recap: ['Can I predict Markovnikov vs HBr-peroxide products, work ozonolysis both ways, and apply Hückel’s rule?'],
    verification: { source: 'NCERT Class 11 Chemistry Ch. 9 hydrocarbons', status: 'verified-core' },
  },
};
