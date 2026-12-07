import type { ChapterLessonMap } from './types';

export const CLASS_12_PHYSICS_LESSONS: ChapterLessonMap = {
  'top-12-phy-1-1': {
    topicTitle: 'Coulomb’s Law, Electric Field, Dipoles & Gauss’s Law',
    duration: '26 mins',
    description: 'Compute vector electrostatic forces, analyse electric field lines and dipole torque/fields, and apply Gauss’s Law to symmetric charge distributions.',
    objectives: [
      'Apply charge quantisation (q = ne), conservation, and vector superposition in Coulomb’s Law.',
      'Compute axial and equatorial electric fields and torque τ = p × E on an electric dipole.',
      'Derive E for an infinite charged wire, plane sheet, and spherical shell using Gauss’s Law Φ = q_in / ε₀.',
    ],
    prerequisites: ['Vector resolution and 3D surface areas (sphere, cylinder).'],
    keyFormulasOrConcepts: [
      { label: 'Coulomb & Dipole', formulaOrRule: 'F = k q₁q₂ / r²  (k = 9 × 10⁹ N·m²/C²)  |  p = q(2a)  |  τ = pE sin θ' },
      { label: 'Dipole Fields (far: r ≫ a)', formulaOrRule: 'Axial: E_ax = 2kp / r³ (along p)  |  Equatorial: E_eq = kp / r³ (opposite to p)' },
      { label: 'Gauss’s Law Results', formulaOrRule: 'Φ = q_in/ε₀ | Wire: λ/(2πε₀r) | Infinite sheet: σ/(2ε₀) | Shell inside (r<R): E = 0' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Dipole Geometry & Gaussian Surface Logic',
        content: [
          'Electric dipole moment p points from −q to +q. On the axis it produces E = 2kp/r³ along p; on the perpendicular bisector it produces half that magnitude, E = kp/r³, directed OPPOSITE to p.',
          'In Gauss’s Law Φ = q_enclosed / ε₀, flux depends ONLY on charges strictly INSIDE the closed Gaussian surface, though electric field E on the surface reflects all charges inside and outside.',
          'Electric field inside a uniformly charged spherical shell is identically ZERO; outside (r ≥ R), the shell acts as if all charge sits at its centre.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Flux Through a Cube & Torque on an Electric Dipole',
        problem: 'An electric dipole with dipole moment 4 × 10⁻⁹ C·m makes a 30° angle with a uniform electric field of 5 × 10⁴ N/C. Find the torque magnitude acting on it.',
        steps: [
          'τ = p E sin θ = (4 × 10⁻⁹) × (5 × 10⁴) × sin 30°.',
          'τ = (20 × 10⁻⁵) × 0.5 = 10 × 10⁻⁵ = 1.0 × 10⁻⁴ N·m.',
        ],
        answerCheck: 'Units: (C·m)(N/C) = N·m ✓; maximum torque at 90° would be 2 × 10⁻⁴ N·m, half at 30° ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Putting σ/ε₀ instead of σ/(2ε₀) for a single non-conducting infinite plane sheet',
        whyItHappens: 'Confusing a single charged sheet (two faces sharing flux 2EA) with a conducting surface.',
        howToAvoid: 'Single thin sheet: E = σ/(2ε₀); near a charged conductor surface (field inside = 0): E = σ/ε₀.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-phy-1-1',
        difficulty: 'basic',
        question: 'How many electrons must be removed from a neutral conductor to give it a positive charge of +1.6 μC (e = 1.6 × 10⁻¹⁹ C)?',
        hint: 'q = ne ⇒ n = q/e.',
        solution: 'n = (1.6 × 10⁻⁶) / (1.6 × 10⁻¹⁹) = 10¹³ electrons.',
      },
      {
        id: 'pq-12-phy-1-2',
        difficulty: 'intermediate',
        question: 'A point charge +10 μC sits at the centre of a spherical Gaussian surface of radius 10 cm. What happens to the total outward electric flux if the radius is doubled to 20 cm?',
        hint: 'Check whether q_enclosed changed.',
        solution: 'Total flux Φ = q_in / ε₀ remains completely UNCHANGED because enclosed charge stays +10 μC.',
      },
      {
        id: 'pq-12-phy-1-3',
        difficulty: 'challenging',
        question: 'Two large parallel thin sheets carry surface charge densities +σ and −σ. Find electric field E (a) in the region between them and (b) outside both sheets.',
        hint: 'Superpose E = σ/(2ε₀) away from +σ and toward −σ.',
        solution: '(a) Between sheets, both fields add in the same direction → E = σ/ε₀. (b) Outside, fields are equal and opposite → E = 0.',
      },
    ],
    recap: ['Can I distinguish dipole axial vs equatorial directions, apply Gauss’s law, and track σ/(2ε₀) vs σ/ε₀?'],
    verification: { source: 'NCERT Class 12 Physics Ch. 1 electrostatics', status: 'verified-core' },
  },

  '12:physics:electrostatic potential and capacitance': {
    topicTitle: 'Electric Potential, Equipotentials, Dielectrics & Capacitors',
    duration: '26 mins',
    description: 'Relate potential V and field E, sketch equipotential surfaces, calculate parallel-plate capacitance with/without dielectrics, and compute stored energy.',
    objectives: [
      'Compute potential V = kq/r, potential energy U = kq₁q₂/r, and E = −dV/dr.',
      'Combine capacitors in series and parallel cleanly and compute U = ½CV² = ½Q²/C.',
      'Analyse effect of inserting a dielectric slab K with battery connected vs battery disconnected.',
    ],
    prerequisites: ['Electrostatic field and conservative work–energy theorem.'],
    keyFormulasOrConcepts: [
      { label: 'Potential & Field', formulaOrRule: 'V = kq/r (scalar!)  |  E = −dV/dr  |  U_system = Σ kqᵢqⱼ/rᵢⱼ' },
      { label: 'Capacitor Combinations', formulaOrRule: 'Parallel: C_eq = C₁ + C₂  |  Series: 1/C_eq = 1/C₁ + 1/C₂  |  U = ½CV²' },
      { label: 'Dielectric Insertion (K)', formulaOrRule: 'C = K ε₀ A / d  (Battery disconnected: Q fixed, V/K, U/K | Battery connected: V fixed, KQ, KU)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Series/Parallel Reversal & Battery Connected vs Disconnected Trap',
        content: [
          'Capacitor combination formulas are the OPPOSITE of resistor formulas: parallel adds directly (C₁ + C₂, increasing plate area), while series combines by reciprocals (1/C₁ + 1/C₂, increasing effective plate spacing).',
          'Equipotential surfaces are always perpendicular to electric field lines; work done moving any charge between two points on the same equipotential surface is ZERO.',
          'Inserting a dielectric slab of constant K between isolated plates (battery disconnected) leaves Q fixed, cuts V to V/K, and drops energy U to U/K (field pulls the slab inward!). If battery stays connected, V stays fixed so Q rises to KQ and energy rises to KU.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Sharing Charge Between Two Capacitors & Energy Loss',
        problem: 'A 4 μF capacitor charged to 100 V is disconnected and connected in parallel to an uncharged 4 μF capacitor. Find the common voltage and electrostatic energy lost.',
        steps: [
          'Initial charge Q = C₁V₁ = 4 μF × 100 V = 400 μC; initial energy Uᵢ = ½(4 × 10⁻⁶)(100²) = 0.02 J.',
          'When connected in parallel, total charge 400 μC is conserved across C_eq = 4 + 4 = 8 μF.',
          'Common potential V = 400 μC / 8 μF = 50 V; final energy U_f = ½(8 × 10⁻⁶)(50²) = 0.01 J.',
          'Energy lost as heat/spark = 0.02 − 0.01 = 0.01 J (half the initial energy!).',
        ],
        answerCheck: 'General loss formula ½[C₁C₂/(C₁+C₂)](V₁−V₂)² = ½(16/8 × 10⁻⁶)(100²) = 0.01 J ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Saying electric potential zero implies electric field is zero',
        whyItHappens: 'Forgetting V is a scalar sum while E is a vector sum.',
        howToAvoid: 'At the midpoint between +q and −q, V = 0 yet E ≠ 0! Conversely inside a charged shell, E = 0 yet V = kq/R ≠ 0.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-phy-2-1',
        difficulty: 'basic',
        question: 'Three capacitors of 2 μF, 3 μF, and 6 μF are connected in series. Find their equivalent capacitance.',
        hint: '1/C_eq = 1/2 + 1/3 + 1/6.',
        solution: '1/C_eq = (3 + 2 + 1)/6 = 6/6 = 1 ⇒ C_eq = 1 μF.',
      },
      {
        id: 'pq-12-phy-2-2',
        difficulty: 'intermediate',
        question: 'Find the work done in moving a +5 μC charge between two points on an equipotential surface at 20 V.',
        hint: 'W = q ΔV.',
        solution: 'Since ΔV = 20 − 20 = 0, work done W = 0 J.',
      },
      {
        id: 'pq-12-phy-2-3',
        difficulty: 'challenging',
        question: 'A parallel-plate capacitor charged to V₀ is disconnected from its battery, and a dielectric slab (K = 4) fills the gap. By what factor do C, V, and stored energy U change?',
        hint: 'Q stays constant when disconnected; C becomes KC.',
        solution: 'C increases 4×; V = Q/C drops to V₀/4; U = Q²/(2C) drops to U₀/4.',
      },
    ],
    recap: ['Can I distinguish V = 0 vs E = 0, use series/parallel capacitor laws, and track battery connected/disconnected dielectric cases?'],
    verification: { source: 'NCERT Class 12 Physics Ch. 2 potential and capacitance', status: 'verified-core' },
  },

  '12:physics:current electricity': {
    topicTitle: 'Drift Velocity, Ohm’s Law, EMF–Internal Resistance, Kirchhoff & Bridge',
    duration: '26 mins',
    description: 'Relate microscopic drift velocity to current, compute cell terminal voltage, solve multi-loop DC circuits with Kirchhoff’s Laws, and balance a Wheatstone bridge.',
    objectives: [
      'Derive I = neAv_d and understand temperature dependence of resistivity in conductors vs semiconductors.',
      'Distinguish EMF E from terminal potential difference V = E − Ir (discharging) vs E + Ir (charging).',
      'Apply Kirchhoff’s Junction Rule (ΣI = 0) and Loop Rule (ΣΔV = 0) plus Wheatstone balance R₁/R₂ = R₃/R₄.',
    ],
    prerequisites: ['Basic series/parallel resistance from Class 10.'],
    keyFormulasOrConcepts: [
      { label: 'Drift & Current', formulaOrRule: 'I = n e A v_d  |  v_d = (eE/m)τ  |  J = σE' },
      { label: 'Cell Terminal Voltage', formulaOrRule: 'Discharging: V = E − Ir  |  Charging: V = E + Ir  |  Open circuit: V = E' },
      { label: 'Wheatstone Balance', formulaOrRule: 'No galvanometer current (I_g = 0) ⇔ R₁/R₂ = R₃/R₄' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Temperature Resistivity & Kirchhoff Loop Discipline',
        content: [
          'For metals (Cu, Al), raising temperature increases lattice vibrations, cutting relaxation time τ and INCREASING resistivity ρ (+ve α). For semiconductors (Si, Ge), raising T liberates exponentially more charge carriers n, DECREASING ρ (−ve α).',
          'Kirchhoff’s Junction Rule expresses conservation of CHARGE; Kirchhoff’s Loop Rule expresses conservation of ENERGY.',
          'Note a cell’s internal resistance r causes terminal voltage V to be LESS than EMF when supplying current (V = E − Ir), and GREATER than EMF while being charged.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Internal Resistance & Multi-Loop Current Check',
        problem: 'A battery of EMF 12 V and internal resistance 0.5 Ω is connected across a 5.5 Ω external resistor. Find the current I and terminal voltage V.',
        steps: [
          'Total circuit resistance R_total = R + r = 5.5 + 0.5 = 6.0 Ω.',
          'Current I = E / (R + r) = 12 / 6.0 = 2.0 A.',
          'Terminal potential difference V = E − Ir = 12 − (2.0)(0.5) = 11 V.',
        ],
        answerCheck: 'Across external resistor V = IR = 2.0 × 5.5 = 11 V ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assuming terminal voltage is always equal to EMF regardless of current',
        whyItHappens: 'Ignoring the internal potential drop Ir inside real cells.',
        howToAvoid: 'Remember V = E ONLY when I = 0 (open circuit) or r = 0 (ideal battery).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-phy-3-1',
        difficulty: 'basic',
        question: 'In a balanced Wheatstone bridge, three resistances in cyclic order are P = 10 Ω, Q = 20 Ω, and S = 30 Ω (with P/Q = R/S). Find the fourth unknown resistance R.',
        hint: 'P/Q = R/S ⇒ 10/20 = R/30.',
        solution: 'R = (10/20) × 30 = 15 Ω.',
      },
      {
        id: 'pq-12-phy-3-2',
        difficulty: 'intermediate',
        question: 'Why do heating elements use alloys like Nichrome while connecting wires use copper?',
        hint: 'Compare resistivity and oxidation resistance.',
        solution: 'Copper has very low resistivity so connecting wires waste negligible heat; Nichrome has high resistivity (and resists oxidation at high temperatures) to generate heat efficiently.',
      },
      {
        id: 'pq-12-phy-3-3',
        difficulty: 'challenging',
        question: 'A copper wire is stretched to double its original length while keeping volume constant. How many times does its electrical resistance increase?',
        hint: 'If L → 2L at constant V = A·L, then area A → A/2.',
        solution: 'R′ = ρ(2L)/(A/2) = 4 (ρL/A) = 4R (increases 4 times!).',
      },
    ],
    recap: ['Can I compute V = E − Ir, distinguish metal vs semiconductor α, and solve balanced bridge problems?'],
    verification: { source: 'NCERT Class 12 Physics Ch. 3 current electricity', status: 'verified-core' },
  },

  '12:physics:moving charges and magnetism': {
    topicTitle: 'Lorentz Force, Biot–Savart & Ampere’s Laws, Forces & Galvanometer Conversion',
    duration: '28 mins',
    description: 'Compute magnetic force q(v × B) and circular/helical trajectories, derive B via Biot–Savart and Ampere’s laws, force between parallel currents, and convert galvanometers into ammeters/voltmeters.',
    objectives: [
      'Analyse circular cyclotron motion r = mv/(qB), T = 2πm/(qB) (independent of speed!), and crossed E–B velocity selector.',
      'Apply Biot–Savart (circular loop centre μ₀I/(2R)) and Ampere’s Law (long solenoid B = μ₀nI).',
      'Calculate force per unit length between parallel wires and shunt/series resistances for ammeter/voltmeter conversion.',
    ],
    prerequisites: ['Right-hand cross product and uniform circular motion.'],
    keyFormulasOrConcepts: [
      { label: 'Lorentz & Circular Radius', formulaOrRule: 'F = q(E + v × B)  |  r = mv / (qB)  |  T = 2πm / (qB)' },
      { label: 'Key Magnetic Fields', formulaOrRule: 'Loop centre: μ₀I/(2R)  |  Long wire: μ₀I/(2πr)  |  Solenoid: μ₀nI  (n = N/L)' },
      { label: 'Meters & Parallel Wires', formulaOrRule: 'F/L = μ₀I₁I₂/(2πd)  |  Ammeter shunt: S = I_g G / (I − I_g)  |  Voltmeter: R = V/I_g − G' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Magnetic Work = 0 & Shunt vs Series Meter Conversion',
        content: [
          'Because magnetic force q(v × B) is ALWAYS perpendicular to instantaneous velocity v, it changes direction ONLY and performs ZERO work (speed and kinetic energy remain unchanged!).',
          'Two parallel conductors carrying currents in the SAME direction ATTRACT each other; currents in OPPOSITE directions REPEL (used to define the SI Ampere).',
          'Converting a moving-coil galvanometer (resistance G, full-scale current I_g): attach a TINY resistor S in PARALLEL for an ammeter (low overall resistance), and a LARGE resistor R in SERIES for a voltmeter (high overall resistance).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Converting a Galvanometer Into an Ammeter & Voltmeter',
        problem: 'A galvanometer of resistance G = 15 Ω gives full-scale deflection for I_g = 4 mA. How do you convert it into an ammeter of range 0–6 A?',
        steps: [
          'Connect a small shunt resistance S in PARALLEL so excess current (I − I_g) bypasses the coil.',
          'I_g G = (I − I_g) S ⇒ S = (0.004 × 15) / (6 − 0.004) = 0.06 / 5.996 ≈ 0.010 Ω (10 mΩ).',
        ],
        answerCheck: 'Total parallel drop = 0.004 × 15 = 0.06 V ≈ 5.996 × 0.010 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Swapping parallel/series rules when converting galvanometers',
        whyItHappens: 'Forgetting how current divides vs voltage divides.',
        howToAvoid: 'Ammeter needs low resistance in series with circuit → parallel SHUNT; Voltmeter draws negligible current → huge SERIES resistor.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-phy-4-1',
        difficulty: 'basic',
        question: 'An electron and a proton enter a uniform perpendicular magnetic field with equal speeds. Which traces a circle of smaller radius, and why?',
        hint: 'Check r = mv/(qB) for equal v, B, and |q|.',
        solution: 'The electron traces a much smaller circle because r ∝ m and m_e ≪ m_p (same speed, charge magnitude, and B).',
      },
      {
        id: 'pq-12-phy-4-2',
        difficulty: 'intermediate',
        question: 'Calculate the magnetic field inside a long solenoid of length 0.5 m having 500 turns carrying a current of 2 A (μ₀ = 4π × 10⁻⁷ T·m/A).',
        hint: 'Turn density n = N/L = 500/0.5 = 1000 turns/m; B = μ₀nI.',
        solution: 'B = (4π × 10⁻⁷) × 1000 × 2 = 8π × 10⁻⁴ ≈ 2.51 × 10⁻³ T.',
      },
      {
        id: 'pq-12-phy-4-3',
        difficulty: 'challenging',
        question: 'Two long parallel wires 10 cm apart carry 5 A each in opposite directions. Find the force per metre between them and state whether it is attractive or repulsive (μ₀ = 4π × 10⁻⁷).',
        hint: 'F/L = μ₀I₁I₂/(2πd); opposite currents repel.',
        solution: 'F/L = (4π × 10⁻⁷ × 25) / (2π × 0.1) = 5 × 10⁻⁵ N/m, repulsive.',
      },
    ],
    recap: ['Can I remember magnetic work = 0, use T = 2πm/(qB), and compute ammeter shunts vs voltmeter series resistors?'],
    verification: { source: 'NCERT Class 12 Physics Ch. 4 moving charges', status: 'verified-core' },
  },

  '12:physics:magnetism and matter': {
    topicTitle: 'Bar Magnet Dipole, Gauss’s Law for Magnetism & Magnetic Materials',
    duration: '20 mins',
    description: 'Compare bar magnets to current solenoids, apply Gauss’s Law for Magnetism (Φ_B = 0), and classify diamagnetic, paramagnetic, and ferromagnetic materials.',
    objectives: [
      'Compare electrostatic dipole formulas with magnetic bar dipole torque and potential energy U = −m·B.',
      'Explain why Gauss’s Law for Magnetism gives ∮ B·dA = 0 (non-existence of magnetic monopoles).',
      'Classify diamagnetic (χ < 0), paramagnetic (small χ > 0, Curie Law), and ferromagnetic (huge χ ≫ 1) substances.',
    ],
    prerequisites: ['Magnetic dipole moment of a loop m = NIA and Gauss’s electric flux.'],
    keyFormulasOrConcepts: [
      { label: 'Dipole Torque & Energy', formulaOrRule: 'τ = m × B  |  U = −m·B = −mB cos θ' },
      { label: 'Gauss’s Law (Magnetism)', formulaOrRule: '∮ B · dA = 0  (magnetic field lines always form closed loops; no isolated poles)' },
      { label: 'Susceptibility & Permeability', formulaOrRule: 'μ_r = 1 + χ  |  Curie Law (paramagnet): χ = C / T' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Comparing Diamagnetic, Paramagnetic & Ferromagnetic Behaviour',
        content: [
          'Diamagnetic (Bi, Cu, water, superconductors): weakly repelled by magnets, move from stronger to weaker B, −1 ≤ χ < 0, μ_r < 1, independent of temperature.',
          'Paramagnetic (Al, Na, O₂, CuCl₂): weakly attracted, move toward stronger B, small positive χ ∝ 1/T (Curie’s Law).',
          'Ferromagnetic (Fe, Co, Ni, Alnico): strongly attracted due to cooperative magnetic domains, huge χ ≫ 1, drops into paramagnetic behaviour above Curie temperature T_c.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Equilibrium Stability of a Magnetic Needle',
        problem: 'A bar magnet of moment m = 0.4 J/T lies in a uniform field B = 0.2 T. Find work done rotating it from stable equilibrium (θ = 0°) to unstable equilibrium (θ = 180°).',
        steps: [
          'U(0°) = −mB cos 0° = −mB; U(180°) = −mB cos 180° = +mB.',
          'Work done W = U_f − Uᵢ = mB − (−mB) = 2mB = 2(0.4)(0.2) = 0.16 J.',
        ],
        answerCheck: 'At θ = 180°, any tiny nudge generates torque restoring it back to θ = 0° (unstable vs stable) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Stating soft iron needs high coercivity for electromagnets',
        whyItHappens: 'Mixing up electromagnets with permanent magnets.',
        howToAvoid: 'Electromagnets/transformer cores need SOFT iron (high permeability, LOW hysteresis loss/retentivity/coercivity). Permanent magnets need high retentivity and coercivity.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-phy-5-1',
        difficulty: 'basic',
        question: 'What physical fact is signified by Gauss’s Law for Magnetism: ∮ B·dA = 0?',
        hint: 'Can you isolate a single North or South pole?',
        solution: 'Isolated magnetic monopoles do not exist; magnetic field lines form closed continuous loops with equal flux entering and leaving any closed surface.',
      },
      {
        id: 'pq-12-phy-5-2',
        difficulty: 'intermediate',
        question: 'A material has magnetic susceptibility χ = −2.4 × 10⁻⁵. Identify its class and state how it behaves in a non-uniform magnetic field.',
        hint: 'Negative χ.',
        solution: 'Diamagnetic material; it tends to move weakly from stronger to weaker regions of a non-uniform magnetic field.',
      },
      {
        id: 'pq-12-phy-5-3',
        difficulty: 'challenging',
        question: 'Why does the magnetisation of a paramagnetic sample decrease when heated, whereas diamagnetic susceptibility stays temperature-independent?',
        hint: 'Thermal agitation disrupts dipole alignment.',
        solution: 'Paramagnets rely on aligning permanent atomic dipoles against thermal motion (Curie’s Law χ ∝ 1/T); diamagnetism arises from induced orbital current shifts unaffected by thermal agitation.',
      },
    ],
    recap: ['Can I distinguish dia-, para-, and ferromagnetic χ signs and explain Curie’s Law and ∮ B·dA = 0?'],
    verification: { source: 'NCERT Class 12 Physics Ch. 5 magnetism and matter', status: 'verified-core' },
  },

  '12:physics:electromagnetic induction': {
    topicTitle: 'Faraday’s & Lenz’s Laws, Motional EMF, Eddy Currents & Inductance',
    duration: '26 mins',
    description: 'Compute magnetic flux, determine induced EMF magnitude via Faraday’s Law and polarity via Lenz’s Law, solve motional EMF BLv, and compute self/mutual inductance.',
    objectives: [
      'Calculate magnetic flux Φ_B = B·A = BA cos θ (note θ is angle with surface NORMAL!).',
      'Apply ε = −dΦ_B/dt and explain Lenz’s Law as direct energy conservation.',
      'Calculate motional EMF ε = Blv, solenoid self-inductance L = μ₀n²Al, and inductor energy U = ½LI².',
    ],
    prerequisites: ['Magnetic flux dot product and Kirchhoff’s loop rule.'],
    keyFormulasOrConcepts: [
      { label: 'Faraday–Lenz Law', formulaOrRule: 'Φ_B = BA cos θ  |  ε = −N dΦ_B/dt  |  Induced charge q = ΔΦ_B / R (time-independent!)' },
      { label: 'Motional & Rotational EMF', formulaOrRule: 'Rod translating: ε = Blv  |  Rod rotating about one end: ε = ½Bωl²' },
      { label: 'Inductance & Energy', formulaOrRule: 'ε = −L dI/dt  |  Solenoid: L = μ₀n²Al  |  U = ½LI²' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Flux Angle Caution & Time-Independent Induced Charge',
        content: [
          'Be careful with angles: θ in Φ_B = BA cos θ is ALWAYS between B and the area vector (NORMAL to the plane), NOT between B and the plane itself!',
          'Induced EMF depends on how FAST flux changes (dΦ/dt), whereas total induced charge q = ∫ I dt = (N/R) ΔΦ depends ONLY on total flux change and circuit resistance, NOT how quickly it occurred.',
          'Lenz’s Law states induced effects always oppose the CHANGE producing them—not the magnetic field itself (if flux decreases, induced current creates B IN THE SAME direction to resist the drop!).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Induced EMF and Rotating Spoke EMF',
        problem: 'A 1 m conducting rod rotates perpendicular to a uniform 0.5 T magnetic field at angular speed ω = 40 rad/s about one end. Find the EMF between its ends.',
        steps: [
          'Midpoint speed v_avg = ½ωl, or integrate dε = B (ωr) dr from 0 to l: ε = ½ B ω l².',
          'ε = 0.5 × 0.5 × 40 × (1)² = 10 V.',
        ],
        answerCheck: 'Area swept per sec = ½ωl², so dΦ/dt = ½Bωl² = 10 Wb/s = 10 V ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using sin θ vs cos θ carelessly in Φ_B = BA cos θ',
        whyItHappens: 'Using "angle with the plane" directly inside cos θ.',
        howToAvoid: 'Draw the surface normal first: if B is parallel to the plane, θ_normal = 90° so flux = 0!',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-phy-6-1',
        difficulty: 'basic',
        question: 'Current in a coil drops from 5 A to 1 A in 0.1 s, inducing an average EMF of 10 V. Find its self-inductance L.',
        hint: 'Use |ε| = L |ΔI/Δt|.',
        solution: '10 = L (4 / 0.1) = 40L ⇒ L = 0.25 H.',
      },
      {
        id: 'pq-12-phy-6-2',
        difficulty: 'intermediate',
        question: 'A metallic bar drops vertically through Earth’s horizontal magnetic field along East–West vs North–South orientation. In which orientation is EMF induced across its ends?',
        hint: 'Check v × B perpendicular to rod length.',
        solution: 'East–West orientation: falling vertically crosses horizontal North–South field lines perpendicular to the East–West bar, inducing motional EMF Blv; along North–South, v×B points East–West across the bar’s negligible thickness.',
      },
      {
        id: 'pq-12-phy-6-3',
        difficulty: 'challenging',
        question: 'A 10-turn circular coil (area 0.02 m², resistance 4 Ω) has B perpendicular to its plane reduced steadily from 0.8 T to 0 in 0.2 s. Find induced EMF and total charge circulated.',
        hint: '|ε| = N ΔΦ/Δt and q = N ΔΦ/R.',
        solution: 'ΔΦ = 0.8 × 0.02 = 0.016 Wb. |ε| = 10(0.016)/0.2 = 0.8 V; q = 10(0.016)/4 = 0.04 C.',
      },
    ],
    recap: ['Can I keep angle-to-normal straight, apply Lenz’s law against flux CHANGE, and use ε = ½Bωl²?'],
    verification: { source: 'NCERT Class 12 Physics Ch. 6 electromagnetic induction', status: 'verified-core' },
  },

  '12:physics:alternating current': {
    topicTitle: 'RMS Values, Phasors, Series LCR Resonance, Power Factor & Transformers',
    duration: '28 mins',
    description: 'Relate peak and RMS AC values, build phasor diagrams for pure R/L/C and series LCR circuits, compute resonant frequency and power factor, and analyse transformers.',
    objectives: [
      'Convert between peak and RMS currents/voltages (I_rms = I₀/√2) and understand phase leads/lags.',
      'Calculate inductive/capacitive reactance (X_L = ωL, X_C = 1/(ωC)), impedance Z = √(R² + (X_L − X_C)²), and resonance ω₀ = 1/√(LC).',
      'Compute average AC power P = V_rms I_rms cos φ ("wattless current" at φ = 90°) and transformer turns ratios.',
    ],
    prerequisites: ['Sinusoidal functions and right-triangle trigonometry.'],
    keyFormulasOrConcepts: [
      { label: 'Reactance & Impedance', formulaOrRule: 'X_L = 2πfL  |  X_C = 1/(2πfC)  |  Z = √(R² + (X_L − X_C)²)' },
      { label: 'LCR Resonance & Power', formulaOrRule: 'ω₀ = 1/√(LC) ⇒ Z_min = R, cos φ = 1  |  P_avg = V_rms I_rms cos φ  (cos φ = R/Z)' },
      { label: 'Ideal Transformer', formulaOrRule: 'V_s / V_p = N_s / N_p = I_p / I_s' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Phasor Phase Discipline ("CIVIL") & Scalar Sum Trap',
        content: [
          'Remember CIVIL: in a Capacitor, Current leads Voltage by 90°; in an Inductor, Voltage leads Current by 90°.',
          'NEVER add V_R + V_L + V_C arithmetically in AC! Because V_L and V_C are 180° out of phase and 90° out of phase with V_R, total RMS voltage satisfies V = √(V_R² + (V_L − V_C)²).',
          'At series resonance (X_L = X_C), individual drops V_L and V_C can each exceed the applied source voltage, yet cancel each other out so V = V_R and current peaks at V/R!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Series LCR Impedance, Phase & Average Power',
        problem: 'A series LCR circuit connected to a 200 V (RMS), 50 Hz AC source has R = 30 Ω, X_L = 60 Ω, and X_C = 20 Ω. Find impedance Z, RMS current, power factor, and power dissipated.',
        steps: [
          'Z = √(R² + (X_L − X_C)²) = √(30² + (60 − 20)²) = √(900 + 1600) = √2500 = 50 Ω.',
          'I_rms = V_rms / Z = 200 / 50 = 4 A.',
          'Power factor cos φ = R / Z = 30 / 50 = 0.6.',
          'Average power P = V_rms I_rms cos φ = 200 × 4 × 0.6 = 480 W.',
        ],
        answerCheck: 'Power check via resistor heat I_rms² R = 4² × 30 = 16 × 30 = 480 W ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing AC source voltage V = V_R + V_L + V_C directly',
        whyItHappens: 'Forgetting phasor phase differences in AC circuits.',
        howToAvoid: 'Always combine voltages orthogonally: V = √(V_R² + (V_L − V_C)²).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-phy-7-1',
        difficulty: 'basic',
        question: 'If domestic AC mains is specified as 220 V (RMS), what is its peak voltage V₀?',
        hint: 'V₀ = √2 V_rms.',
        solution: 'V₀ = 220 × √2 ≈ 311 V.',
      },
      {
        id: 'pq-12-phy-7-2',
        difficulty: 'intermediate',
        question: 'A pure inductor of inductance L is connected to an AC supply. What is the average power consumed over a full cycle, and why?',
        hint: 'Check phase angle φ between V and I.',
        solution: 'Zero watt (wattless current), because voltage leads current by 90° so power factor cos 90° = 0.',
      },
      {
        id: 'pq-12-phy-7-3',
        difficulty: 'challenging',
        question: 'A step-down transformer reduces 2200 V to 220 V. If the primary has 4000 turns and draws 2 A at 100% efficiency, find secondary turns and secondary current.',
        hint: 'Use V_s/V_p = N_s/N_p = I_p/I_s.',
        solution: 'Ratio = 220/2200 = 1/10 ⇒ N_s = 4000/10 = 400 turns; I_s = 2 × 10 = 20 A.',
      },
    ],
    recap: ['Can I apply phasor vector sum V = √(V_R² + (V_L − V_C)²), resonance condition X_L = X_C, and transformer ratios?'],
    verification: { source: 'NCERT Class 12 Physics Ch. 7 alternating current', status: 'verified-core' },
  },

  '12:physics:electromagnetic waves': {
    topicTitle: 'Displacement Current, Transverse EM Waves & Electromagnetic Spectrum',
    duration: '20 mins',
    description: 'Explain Maxwell’s displacement current consistency correction, transverse mutually orthogonal E and B waves, speed c = 1/√(μ₀ε₀), and uses across the EM spectrum.',
    objectives: [
      'Write Maxwell’s displacement current I_d = ε₀ dΦ_E/dt resolving Ampere’s Law inconsistency inside a charging capacitor.',
      'Relate E, B, propagation direction (E × B), and speed c = E₀/B₀ = 1/√(μ₀ε₀) in vacuum.',
      'Order the electromagnetic spectrum by wavelength/frequency and link each band to real applications.',
    ],
    prerequisites: ['Electric flux and Ampere’s circuital law.'],
    keyFormulasOrConcepts: [
      { label: 'Displacement Current & Wave Speed', formulaOrRule: 'I_d = ε₀ dΦ_E/dt  |  c = 1/√(μ₀ε₀) = E₀ / B₀ ≈ 3 × 10⁸ m/s' },
      { label: 'Spectrum (λ ↓ , ν ↑)', formulaOrRule: 'Radio → Micro → Infrared → Visible (V I B G Y O R) → UV → X-rays → Gamma' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Transverse Orthogonality & Momentum Transfer',
        content: [
          'In an electromagnetic wave, E and B oscillate IN PHASE (reaching peaks and zeros together!), mutually perpendicular to each other and to the propagation direction (along E × B).',
          'Because E₀ = c B₀, even a huge electric field amplitude corresponds to a numerically tiny magnetic field amplitude in SI units (e.g., E₀ = 300 V/m ⇒ B₀ = 10⁻⁶ T), yet both carry equal average energy density!',
          'EM waves carry both energy and linear momentum p = U/c, exerting radiation pressure.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Extracting Direction, Frequency & B₀ From a Plane EM Wave',
        problem: 'A plane EM wave in vacuum has E_y = 60 cos(1.5x − 4.5 × 10⁸ t) V/m. Find (a) direction of propagation, (b) wavelength λ, and (c) B₀ amplitude and direction.',
        steps: [
          '(a) Phase (kx − ωt) propagates along +x direction.',
          '(b) k = 1.5 rad/m ⇒ λ = 2π / 1.5 = 4π/3 ≈ 4.19 m.',
          '(c) B₀ = E₀ / c = 60 / (3 × 10⁸) = 2 × 10⁻⁷ T; since E is along +y and E × B must point along +x, B oscillates along +z (ĵ × k̂ = +î)!',
        ],
        answerCheck: 'ω/k = (4.5 × 10⁸)/1.5 = 3 × 10⁸ m/s = c ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking E and B are 90° out of phase in a travelling EM wave',
        whyItHappens: 'Mixing up AC inductor/capacitor phase lags with EM wave fields.',
        howToAvoid: 'In a vacuum plane EM wave, E and B reach crests and zero nodes simultaneously (phase difference 0°).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-phy-8-1',
        difficulty: 'basic',
        question: 'While a parallel-plate capacitor is charging at 2 A, what is the value of displacement current between its plates?',
        hint: 'By continuity I_c + I_d stays constant across the gap.',
        solution: '2 A (equal to the conduction current feeding the plates).',
      },
      {
        id: 'pq-12-phy-8-2',
        difficulty: 'intermediate',
        question: 'Order the following in increasing frequency: Infrared, X-rays, Microwaves, Ultraviolet.',
        hint: 'Longer wavelength means lower frequency.',
        solution: 'Microwaves < Infrared < Ultraviolet < X-rays.',
      },
      {
        id: 'pq-12-phy-8-3',
        difficulty: 'challenging',
        question: 'If E points along +ẑ and a plane EM wave travels along +ŷ, along which axis does magnetic field B point at that instant?',
        hint: 'Direction of propagation matches E × B.',
        solution: 'We need k̂ × B̂ = +ĵ. Since k̂ × î = +ĵ, B points along +x̂.',
      },
    ],
    recap: ['Can I verify propagation via E × B, compute B₀ = E₀/c, and match EM bands to wavelengths?'],
    verification: { source: 'NCERT Class 12 Physics Ch. 8 EM waves', status: 'verified-core' },
  },

  '12:physics:ray optics and optical instruments': {
    topicTitle: 'Mirrors, Total Internal Reflection, Lens Maker’s Formula, Prisms & Instruments',
    duration: '30 mins',
    description: 'Apply Cartesian sign convention to spherical mirrors and thin lenses, total internal reflection, Lens Maker’s formula, prism minimum deviation, and compound microscopes/telescopes.',
    objectives: [
      'Apply mirror, refraction at curved surface, thin lens, and combined focal power (P = P₁ + P₂) formulas.',
      'Calculate critical angle sin i_c = n₂/n₁ for Total Internal Reflection (TIR) in prisms and optical fibres.',
      'Find minimum deviation in a prism and magnifying powers of compound microscope and astronomical telescope.',
    ],
    prerequisites: ['Snell’s Law and New Cartesian sign convention from Class 10.'],
    keyFormulasOrConcepts: [
      { label: 'Curved Surface & Lens Maker', formulaOrRule: 'n₂/v − n₁/u = (n₂−n₁)/R  |  1/f = (n₂₁ − 1)(1/R₁ − 1/R₂)' },
      { label: 'TIR & Prism', formulaOrRule: 'sin i_c = 1/n  |  δ_m: n = sin((A+δ_m)/2) / sin(A/2)' },
      { label: 'Instruments (normal adj.)', formulaOrRule: 'Microscope: m = (L/f_o)(D/f_e)  |  Telescope: m = f_o/f_e, tube length L = f_o + f_e' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Sign Convention Traps in Lens Maker’s Formula',
        content: [
          'For a standard double convex (biconvex) glass lens in air: R₁ > 0 (curved right from left pole) and R₂ < 0 (centre of curvature to the left) ⇒ (1/R₁ − 1/R₂) = +2/R.',
          'Total Internal Reflection occurs ONLY when light travels from DENSER to RARER medium at angle of incidence i > i_c (sin i_c = n_rarer / n_denser).',
          'Immersing a glass lens (n_g = 1.5) in liquid of refractive index n_l > 1.5 flips (n_g/n_l − 1) negative—making a converging shape behave as a DIVERGING lens!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Lens Maker’s Formula in Air vs Liquid',
        problem: 'An equiconvex glass lens (n_g = 1.5) has radius of curvature magnitude 20 cm for both faces. Find its focal length in air.',
        steps: [
          'Cartesian signs: R₁ = +20 cm, R₂ = −20 cm.',
          '1/f = (1.5 − 1)[1/20 − 1/(−20)] = 0.5 × (2/20) = 1/20 cm⁻¹.',
          'Focal length f = +20 cm (converging).',
        ],
        answerCheck: 'Standard equiconvex n=1.5 shortcut gives f = R = 20 cm ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Setting R₁ = +20 and R₂ = +20 in an equiconvex lens',
        whyItHappens: 'Neglecting Cartesian sign convention on the second curved face.',
        howToAvoid: 'Trace where each sphere’s centre lies relative to the lens: convex R₁ > 0, R₂ < 0; concave R₁ < 0, R₂ > 0.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-phy-9-1',
        difficulty: 'basic',
        question: 'Two thin lenses of power +5 D and −2 D are kept in contact. Find the focal length of the combination.',
        hint: 'P = P₁ + P₂ and f = 1/P (in metres).',
        solution: 'P = +5 − 2 = +3 D ⇒ f = 1/3 m ≈ +33.3 cm (converging).',
      },
      {
        id: 'pq-12-phy-9-2',
        difficulty: 'intermediate',
        question: 'A prism of angle A = 60° produces minimum deviation δ_m = 30°. Calculate the refractive index of the prism material.',
        hint: 'Use n = sin((A + δ_m)/2) / sin(A/2).',
        solution: 'n = sin(45°) / sin(30°) = (1/√2) / (1/2) = √2 ≈ 1.414.',
      },
      {
        id: 'pq-12-phy-9-3',
        difficulty: 'challenging',
        question: 'An astronomical telescope in normal adjustment has objective focal length 100 cm and eyepiece focal length 5 cm. Find its angular magnification and tube length.',
        hint: 'Normal adjustment places intermediate image at shared focus.',
        solution: 'm = f_o / f_e = 100 / 5 = 20; Tube length L = f_o + f_e = 105 cm.',
      },
    ],
    recap: ['Can I keep signs right in Lens Maker’s formula, check TIR denser→rarer condition, and apply prism/telescope equations?'],
    verification: { source: 'NCERT Class 12 Physics Ch. 9 ray optics', status: 'verified-core' },
  },

  '12:physics:wave optics': {
    topicTitle: 'Huygens’ Principle, Young’s Double-Slit Interference, Diffraction & Polarisation',
    duration: '26 mins',
    description: 'Use Huygens’ wavelets to verify reflection/refraction, calculate YDSE fringe width and coherent intensity, distinguish single-slit diffraction, and apply Malus’s Law.',
    objectives: [
      'State coherent-source conditions and YDSE fringe width β = λD/d along with resultant intensity I = 4I₀ cos²(φ/2).',
      'Contrast uniform-brightness YDSE fringes with central-bright-dominant single-slit diffraction (angular width 2λ/a).',
      'Apply Malus’s Law I = I₀ cos² θ and Brewster’s Law μ = tan i_p.',
    ],
    prerequisites: ['Phase difference Δφ = (2π/λ)Δx and wave superposition.'],
    keyFormulasOrConcepts: [
      { label: 'YDSE Interference', formulaOrRule: 'β = λD / d  |  Max: Δx = nλ  |  Min: Δx = (n − ½)λ  |  I_max/I_min = (√I₁ + √I₂)² / (√I₁ − √I₂)²' },
      { label: 'Single-Slit Diffraction', formulaOrRule: 'Minima: a sin θ = nλ  |  Central max width (linear) = 2λD / a' },
      { label: 'Polarisation', formulaOrRule: 'Unpolarised → Polariser: I = I₀/2  |  Malus: I = I₁ cos² θ  |  Brewster: n = tan i_B' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Interference vs Diffraction Minima Condition Swap!',
        content: [
          'CAREFUL: In YDSE two-slit interference, path difference Δx = nλ gives MAXIMA (bright); in single-slit diffraction, path difference a sin θ = nλ gives MINIMA (dark)!',
          'Because diffraction splits the single slit into n even zones cancelling pairwise when a sin θ = nλ, the central bright maximum spans θ from −λ/a to +λ/a—TWICE as wide (2λD/a) as secondary maxima!',
          'When unpolarised light of intensity I₀ enters an ideal polariser, outgoing linearly polarised intensity is ALWAYS I₀/2 (average of cos² θ), BEFORE applying Malus’s Law at a second analyser!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'YDSE Fringe Width & Intensity Ratio',
        problem: 'In YDSE, slit separation d = 1 mm, screen distance D = 1 m, and wavelength λ = 600 nm. Find fringe width β and ratio I_max : I_min if slit intensities are in ratio 9 : 1.',
        steps: [
          'β = λD / d = (600 × 10⁻⁹ × 1) / (1 × 10⁻³) = 6 × 10⁻⁴ m = 0.6 mm.',
          'Intensity ratio I₁/I₂ = 9/1 ⇒ amplitude ratio a₁/a₂ = 3/1.',
          'I_max / I_min = (3 + 1)² / (3 − 1)² = 16 / 4 = 4 : 1.',
        ],
        answerCheck: 'I_max = (a₁+a₂)² = 16a², I_min = (a₁−a₂)² = 4a² ⇒ 4 : 1 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Mixing up single-slit diffraction minima condition (a sin θ = nλ) with YDSE bright fringe condition',
        whyItHappens: 'Both contain nλ on the right side.',
        howToAvoid: 'Write side-by-side: YDSE Bright = nλ; Single-slit Dark = nλ.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-phy-10-1',
        difficulty: 'basic',
        question: 'In YDSE, how does fringe width β change when the entire apparatus is immersed in water (refractive index 4/3)?',
        hint: 'Wavelength inside medium becomes λ′ = λ / n.',
        solution: 'Fringe width shrinks to β′ = β / n = (3/4)β because wavelength decreases by factor n.',
      },
      {
        id: 'pq-12-phy-10-2',
        difficulty: 'intermediate',
        question: 'Calculate the linear width of the central diffraction maximum on a screen 2 m away when λ = 500 nm illuminates a single slit of width 0.5 mm.',
        hint: 'Width = 2λD/a.',
        solution: 'Width = 2 × (500 × 10⁻⁹) × 2 / (0.5 × 10⁻³) = 4 × 10⁻³ m = 4 mm.',
      },
      {
        id: 'pq-12-phy-10-3',
        difficulty: 'challenging',
        question: 'Unpolarised light of intensity I₀ passes through two polaroids P₁ and P₂ oriented at 60° to each other. Find the transmitted intensity.',
        hint: 'First polaroid gives I₀/2; second applies cos² 60°.',
        solution: 'After P₁: I₁ = I₀/2. After P₂: I₂ = (I₀/2) cos² 60° = (I₀/2)(1/4) = I₀ / 8.',
      },
    ],
    recap: ['Can I distinguish YDSE vs single-slit nλ meanings, halve unpolarised light at P₁, and scale β = λD/d?'],
    verification: { source: 'NCERT Class 12 Physics Ch. 10 wave optics', status: 'verified-core' },
  },

  '12:physics:dual nature of radiation and matter': {
    topicTitle: 'Photoelectric Effect, Einstein’s Equation & de Broglie Matter Waves',
    duration: '24 mins',
    description: 'Explain experimental photoelectric laws that defeat classical wave theory, apply Einstein’s K_max = hν − φ₀ equation, and calculate de Broglie wavelengths for electrons.',
    objectives: [
      'Distinguish how intensity controls photocurrent while frequency controls stopping potential V₀ and K_max.',
      'Apply Einstein’s photoelectric equation hν = φ₀ + eV₀ and read Planck’s constant h from V₀ vs ν slopes.',
      'Calculate de Broglie wavelength λ = h/p and the accelerated-electron shortcut λ = 1.227 / √V nm.',
    ],
    prerequisites: ['Electron-volt energy conversion (1 eV = 1.6 × 10⁻¹⁹ J) and photon energy hc/λ.'],
    keyFormulasOrConcepts: [
      { label: 'Einstein’s Photoelectric Equation', formulaOrRule: 'K_max = e V₀ = hν − φ₀ = hc/λ − hc/λ₀' },
      { label: 'Useful Photon Shortcut', formulaOrRule: 'hc ≈ 1240 eV·nm   ⇒   E (eV) ≈ 1240 / λ (nm)' },
      { label: 'de Broglie Wavelength', formulaOrRule: 'λ = h / (mv) = h / √(2mK)   |   Electron through V volts: λ ≈ 1.227 / √V nm' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why Wave Theory Fails & Intensity vs Frequency Control',
        content: [
          'Classical wave theory falsely predicts (1) higher intensity should increase photoelectron kinetic energy, (2) any frequency could eject electrons given enough time, and (3) noticeable time delay before emission.',
          'Experiments confirm instantaneous emission above threshold ν₀ (no emission at all if ν < ν₀ regardless of brightness!). Above ν₀, increasing INTENSITY increases photon count → larger saturation photocurrent, while K_max stays FIXED; increasing FREQUENCY raises K_max and stopping potential V₀.',
          'Graph of stopping potential V₀ vs frequency ν is a straight line with slope h/e (same for ALL metals!) and y-intercept −φ₀/e.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Photoelectric Stopping Potential & Electron de Broglie Wavelength',
        problem: 'Monochromatic light of wavelength 310 nm strikes a metal of work function φ₀ = 2.2 eV (use hc ≈ 1240 eV·nm). Find K_max (in eV) and stopping potential V₀.',
        steps: [
          'Photon energy E = hc / λ = 1240 / 310 = 4.0 eV.',
          'K_max = E − φ₀ = 4.0 − 2.2 = 1.8 eV.',
          'Since K_max = e V₀, stopping potential V₀ = 1.8 V.',
        ],
        answerCheck: 'E (4.0 eV) > φ₀ (2.2 eV), so emission occurs with 1.8 eV excess kinetic energy ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Expecting brighter light below threshold frequency to eject electrons slowly',
        whyItHappens: 'Thinking photon energies add up gradually over time.',
        howToAvoid: 'One electron absorbs ONE photon at a time: if hν < φ₀, zero electrons escape regardless of intensity.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-phy-11-1',
        difficulty: 'basic',
        question: 'Calculate the de Broglie wavelength (in nm) of an electron accelerated from rest through a potential difference of 100 V.',
        hint: 'Use λ = 1.227 / √V nm.',
        solution: 'λ ≈ 1.227 / √100 = 1.227 / 10 = 0.1227 nm (1.227 Å).',
      },
      {
        id: 'pq-12-phy-11-2',
        difficulty: 'intermediate',
        question: 'A proton and an α-particle are accelerated through the same potential difference V. Find the ratio of their de Broglie wavelengths λ_p : λ_α (take m_α ≈ 4m_p, q_α = 2q_p).',
        hint: 'λ = h / √(2mqV).',
        solution: 'λ_p / λ_α = √[(m_α q_α)/(m_p q_p)] = √(4 × 2) = √8 = 2√2 : 1.',
      },
      {
        id: 'pq-12-phy-11-3',
        difficulty: 'challenging',
        question: 'In a photoelectric experiment, doubling light intensity above threshold frequency increases saturation current twofold. Does the stopping potential change?',
        hint: 'Does photon energy hν depend on intensity?',
        solution: 'No—stopping potential depends only on frequency and work function (eV₀ = hν − φ₀), so doubling intensity leaves V₀ unchanged while doubling photocurrent.',
      },
    ],
    recap: ['Can I separate intensity vs frequency effects, apply hc ≈ 1240 eV·nm, and compute λ = h/√(2mqV)?'],
    verification: { source: 'NCERT Class 12 Physics Ch. 11 dual nature', status: 'verified-core' },
  },

  '12:physics:atoms': {
    topicTitle: 'Rutherford Scattering, Bohr Quantisation & Hydrogen Spectral Series',
    duration: '24 mins',
    description: 'Interpret α-particle scattering, derive Bohr orbit radii, speeds, and energies, explain hydrogen emission lines (Lyman–Pfund), and link Bohr quantisation to de Broglie standing waves.',
    objectives: [
      'Calculate distance of closest approach in Rutherford α-scattering using energy conservation.',
      'Use Bohr’s three postulates to find rₙ, vₙ, and Eₙ = −13.6/n² eV for hydrogen.',
      'Calculate wavelengths/photon counts in Lyman, Balmer, Paschen, Brackett, and Pfund series.',
    ],
    prerequisites: ['Electrostatic potential energy and circular centripetal force.'],
    keyFormulasOrConcepts: [
      { label: 'Bohr Hydrogen Results', formulaOrRule: 'L = mvr = nh/(2π)  |  rₙ = 0.529 n² Å  |  Eₙ = −13.6/n² eV  |  K = −E, U = 2E' },
      { label: 'Rydberg Formula', formulaOrRule: '1/λ = R (1/n_f² − 1/n_i²)   (R ≈ 1.097 × 10⁷ m⁻¹)' },
      { label: 'Total Emission Lines from n', formulaOrRule: 'Number of distinct spectral lines from level n down to 1 = n(n − 1) / 2' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Hydrogen Spectral Series & Energy Ratios',
        content: [
          'Series destinations (n_f): Lyman → n_f = 1 (UV); Balmer → n_f = 2 (Visible); Paschen → n_f = 3 (IR); Brackett → n_f = 4 (IR); Pfund → n_f = 5 (IR).',
          'For every bound Bohr orbit: Kinetic energy K = +|E| > 0, Potential energy U = −2|E| < 0, and Total energy E = −|E| < 0. Note as n increases, K decreases while U and E increase (become less negative!).',
          'de Broglie explained Bohr’s angular momentum quantisation 2πr = nλ: an orbit stays stationary only when an integer number of standing matter wavelengths fit seamlessly around its circumference.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Energy Relations & Distinct Emission Lines from n = 4',
        problem: 'An electron in a hydrogen atom is excited to the n = 4 state. Find (a) total energy E₄, (b) kinetic energy K₄, and (c) maximum number of distinct emission wavelengths possible as it drops back to ground state.',
        steps: [
          '(a) E₄ = −13.6 / 4² = −13.6 / 16 = −0.85 eV.',
          '(b) Kinetic energy K₄ = −E₄ = +0.85 eV (and potential energy U₄ = 2E₄ = −1.70 eV).',
          '(c) Distinct transitions among 4 levels: 4(4 − 1)/2 = 6 spectral lines.',
        ],
        answerCheck: 'K₄ + U₄ = +0.85 − 1.70 = −0.85 eV = E₄ ✓; pairs (4→3, 4→2, 4→1, 3→2, 3→1, 2→1) = 6 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking total energy decreases as the electron moves to higher orbits',
        whyItHappens: 'Ignoring the minus sign in −13.6/n² eV.',
        howToAvoid: 'Compare −13.6 eV (n=1) vs −3.4 eV (n=2): −3.4 is HIGHER (less negative) than −13.6!',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-phy-12-1',
        difficulty: 'basic',
        question: 'Which spectral series of hydrogen lies in the visible region, and what is its lower energy level n_f?',
        hint: 'Second level destination.',
        solution: 'Balmer series, ending at n_f = 2.',
      },
      {
        id: 'pq-12-phy-12-2',
        difficulty: 'intermediate',
        question: 'What is the ratio of the radii of the 1st, 2nd, and 3rd Bohr orbits of a hydrogen atom?',
        hint: 'rₙ ∝ n².',
        solution: '1² : 2² : 3² = 1 : 4 : 9.',
      },
      {
        id: 'pq-12-phy-12-3',
        difficulty: 'challenging',
        question: 'Find the shortest wavelength transition energy (series limit) in the Lyman series of hydrogen.',
        hint: 'Shortest wavelength means maximum ΔE: transition from n = ∞ to n = 1.',
        solution: 'ΔE = E_∞ − E₁ = 0 − (−13.6 eV) = 13.6 eV (corresponding to λ ≈ 1240/13.6 ≈ 91.2 nm in UV).',
      },
    ],
    recap: ['Can I keep negative energy trends right, map K = −E and U = 2E, and count n(n−1)/2 emission lines?'],
    verification: { source: 'NCERT Class 12 Physics Ch. 12 atoms', status: 'verified-core' },
  },

  '12:physics:nuclei': {
    topicTitle: 'Nuclear Size/Density, Mass Defect, Binding Energy, Fission & Fusion',
    duration: '22 mins',
    description: 'Show nuclear density is constant across nuclei, calculate mass defect and binding energy per nucleon (using 1 u = 931.5 MeV), and explain energy release in both fission and fusion.',
    objectives: [
      'Use R = R₀ A^(1/3) to prove nuclear density is independent of mass number A.',
      'Calculate mass defect Δm and binding energy per nucleon ΔE_b / A.',
      'Interpret the Binding Energy per Nucleon curve to explain why heavy fission and light fusion both release energy.',
    ],
    prerequisites: ['Atomic mass unit u, mass–energy equivalence E = mc², and isotope notation ᴬ_Z X.'],
    keyFormulasOrConcepts: [
      { label: 'Nuclear Radius & Density', formulaOrRule: 'R = R₀ A^(1/3)  (R₀ ≈ 1.2 fm)   ⇒   Volume ∝ A ⇒ Density = constant (~2.3 × 10¹⁷ kg/m³)' },
      { label: 'Mass Defect & Binding Energy', formulaOrRule: 'Δm = [Z m_p + (A − Z)m_n] − M_nucleus   |   1 u ≡ 931.5 MeV' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why Both Splitting Heavy Nuclei & Joining Light Nuclei Release Energy',
        content: [
          'The binding energy per nucleon (BE/A) curve peaks near A ≈ 56 (⁵⁶Fe at ~8.75 MeV/nucleon) and is roughly flat (~8 MeV) across medium nuclei (A = 30–170), indicating saturation of short-range strong nuclear force.',
          'Light nuclei (²H, ³H) have low BE/A (~1–3 MeV); fusing them into ⁴He (~7.07 MeV/nucleon) moves UP the curve to tighter binding—releasing the excess energy.',
          'Very heavy nuclei (²³⁵U at ~7.6 MeV/nucleon) splitting into two medium fragments (~8.5 MeV/nucleon) ALSO move UP the curve to higher stability—releasing ~200 MeV per fission!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Binding Energy From Mass Defect',
        problem: 'If a nucleus has mass number A = 16 and mass defect Δm = 0.1369 u, calculate its total binding energy and binding energy per nucleon (1 u = 931.5 MeV).',
        steps: [
          'Total Binding Energy E_b = Δm × 931.5 = 0.1369 × 931.5 ≈ 127.5 MeV.',
          'Binding Energy per nucleon = E_b / A = 127.5 / 16 ≈ 7.97 MeV/nucleon.',
        ],
        answerCheck: 'Matches typical medium-light nucleus value near 8 MeV/nucleon ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking nuclear fission and fusion move in opposite directions on the BE/A curve',
        whyItHappens: 'Seeing mass number move left (fission) vs right (fusion) without checking vertical BE/A.',
        howToAvoid: 'Both fission of A > 170 and fusion of A < 30 move UPWARD toward the stability peak around iron (greater BE/A of products!).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-phy-13-1',
        difficulty: 'basic',
        question: 'Find the ratio of the nuclear radii of ²⁷Al and ⁶⁴Cu.',
        hint: 'R ∝ A^(1/3).',
        solution: 'R_Al / R_Cu = (27 / 64)^(1/3) = 3 / 4 (3 : 4).',
      },
      {
        id: 'pq-12-phy-13-2',
        difficulty: 'intermediate',
        question: 'What is the ratio of the nuclear densities of ²⁷Al and ⁶⁴Cu?',
        hint: 'Nuclear volume ∝ R³ ∝ A.',
        solution: '1 : 1 (nuclear density is independent of mass number A).',
      },
      {
        id: 'pq-12-phy-13-3',
        difficulty: 'challenging',
        question: 'Why does nuclear fusion require temperatures around 10⁷ K whereas fission of ²³⁵U can occur with slow thermal neutrons at room temperature?',
        hint: 'Compare electrostatic Coulomb repulsion between positively charged nuclei vs uncharged neutrons.',
        solution: 'Fusing two positively charged nuclei requires extreme kinetic energy to overcome Coulomb repulsion; neutrons are electrically neutral so they enter ²³⁵U nuclei without Coulomb barrier.',
      },
    ],
    recap: ['Can I prove constant nuclear density, convert mass defect using 931.5 MeV/u, and explain the BE/A peak?'],
    verification: { source: 'NCERT Class 12 Physics Ch. 13 nuclei', status: 'verified-core' },
  },

  '12:physics:semiconductor electronics': {
    topicTitle: 'Energy Bands, Intrinsic/Extrinsic Semiconductors, p-n Junction & Rectifiers',
    duration: '26 mins',
    description: 'Distinguish conductors, semiconductors, and insulators by band gap, compare n-type vs p-type doping, trace p-n depletion layer bias, and analyse half-wave vs full-wave rectifiers.',
    objectives: [
      'Compare energy band gaps E_g in metals (overlapping), semiconductors (~0.7–1.1 eV), and insulators (> 3 eV).',
      'Distinguish n-type (pentavalent P, As, Sb; n_e ≫ n_h) from p-type (trivalent B, Al, In; n_h ≫ n_e) with overall electrical neutrality.',
      'Explain forward vs reverse biasing of a p-n diode and half-wave vs full-wave AC rectification.',
    ],
    prerequisites: ['Covalent bonding in Silicon (Group 14) and basic AC wave shapes.'],
    keyFormulasOrConcepts: [
      { label: 'Mass-Action Law & Band Gaps', formulaOrRule: 'n_e · n_h = n_i²  |  Si E_g ≈ 1.1 eV, Ge E_g ≈ 0.7 eV' },
      { label: 'p-n Diode Biasing', formulaOrRule: 'Forward (p→+, n→−): barrier ↓, depletion narrows, conducts | Reverse: barrier ↑, depletion widens, tiny leakage' },
      { label: 'Rectifier Frequencies', formulaOrRule: 'Half-wave output ripple = f_in  |  Full-wave (centre-tap/bridge) output ripple = 2 f_in' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Charge Neutrality Trap & Half vs Full Wave Rectifiers',
        content: [
          'CRITICAL: Neither n-type nor p-type semiconductors carry any net electrostatic charge! Every pentavalent donor atom has 5 protons matching its 5 valence electrons—an n-type semiconductor is electrically NEUTRAL.',
          'In an intrinsic semiconductor, n_e = n_h = n_i and conductivity rises sharply with temperature as covalent bonds break.',
          'A full-wave rectifier uses two diodes with a centre-tapped transformer (or four in a bridge) so BOTH positive and negative AC half-cycles produce unidirectional DC pulses, doubling ripple frequency from 50 Hz to 100 Hz (easier to smooth with a shunt capacitor filter!).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Using Mass-Action Law & Identifying Diode Conduction State',
        problem: 'Pure silicon at 300 K has n_i = 1.5 × 10¹⁶ m⁻³. Doping with Indium increases hole concentration to n_h = 4.5 × 10²² m⁻³. Identify the semiconductor type and calculate electron concentration n_e.',
        steps: [
          'Indium is trivalent (Group 13 acceptor) and n_h ≫ n_i ⇒ p-type semiconductor.',
          'Apply n_e · n_h = n_i² ⇒ n_e = (1.5 × 10¹⁶)² / (4.5 × 10²²) = (2.25 × 10³²) / (4.5 × 10²²) = 5 × 10⁹ m⁻³.',
        ],
        answerCheck: 'n_e × n_h = (5 × 10⁹)(4.5 × 10²²) = 2.25 × 10³² = (1.5 × 10¹⁶)² ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Stating that an n-type semiconductor is negatively charged',
        whyItHappens: 'Thinking "excess electrons" means net negative charge.',
        howToAvoid: 'Remember donor nuclei carry an extra positive proton matching every donated electron → net charge = 0.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-phy-14-1',
        difficulty: 'basic',
        question: 'Which impurity group (trivalent or pentavalent) produces an n-type semiconductor in Silicon, and what are its majority carriers?',
        hint: '5 valence electrons vs 4 in Si.',
        solution: 'Pentavalent Group 15 elements (e.g., Phosphorus, Arsenic, Antimony) produce n-type semiconductors with electrons as majority carriers.',
      },
      {
        id: 'pq-12-phy-14-2',
        difficulty: 'intermediate',
        question: 'Explain what happens to the width of the depletion layer and potential barrier when a p-n junction is (a) forward-biased and (b) reverse-biased.',
        hint: 'External field opposes vs reinforces built-in barrier.',
        solution: '(a) Forward bias lowers the barrier height and narrows the depletion layer, allowing majority-carrier diffusion current. (b) Reverse bias raises the barrier and widens the depletion layer, blocking majority flow.',
      },
      {
        id: 'pq-12-phy-14-3',
        difficulty: 'challenging',
        question: 'If a 50 Hz AC mains feeds (a) a half-wave rectifier and (b) a full-wave rectifier, what is the fundamental output ripple frequency in each case?',
        hint: 'Count output pulses per input AC cycle.',
        solution: '(a) Half-wave: 50 Hz (1 pulse per cycle); (b) Full-wave: 100 Hz (2 pulses per cycle).',
      },
    ],
    recap: ['Can I verify doped neutrality, compute n_e from n_e n_h = n_i², and distinguish half vs full-wave ripple?'],
    verification: { source: 'NCERT Class 12 Physics Ch. 14 semiconductor electronics', status: 'verified-core' },
  },
};
