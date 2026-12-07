import type { ChapterLessonMap } from './types';

export const CLASS_9_SCIENCE_LESSONS: ChapterLessonMap = {
  '9:science:matter in our surroundings': {
    topicTitle: 'States of Matter, Particle Nature & Evaporation',
    duration: '22 mins',
    description: 'Explain solid, liquid, and gas properties using particle spacing and kinetic energy, trace phase changes, and analyse factors affecting evaporation.',
    objectives: [
      'Describe particle properties of matter (space, continuous motion, inter-particle attraction).',
      'Compare solids, liquids, and gases across shape, volume, compressibility, and diffusion.',
      'Explain latent heat of fusion and vaporisation (why temperature stays constant during melting/boiling).',
      'Explain how temperature, surface area, humidity, and wind speed affect evaporation cooling.',
    ],
    prerequisites: ['Celsius and Kelvin basics; everyday melting/boiling observations.'],
    keyFormulasOrConcepts: [
      { label: 'Temperature Conversion', formulaOrRule: 'T(K) = t(°C) + 273.15  (≈ t + 273)', note: '0 °C = 273 K; 100 °C = 373 K.' },
      { label: 'Latent Heat', formulaOrRule: 'Heat absorbed during phase change overcomes inter-particle forces without raising temperature.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Phase Changes & Latent Heat',
        content: [
          'Increasing temperature raises particle kinetic energy; increasing pressure pushes gas particles closer so gases liquefy (like LPG or CO₂ becoming dry ice).',
          'At 0 °C, ice absorbs latent heat of fusion just to break solid lattice bonds—so water at 0 °C has more energy than ice at 0 °C. Similarly, steam at 100 °C carries latent heat of vaporisation, causing harsher burns than boiling water at 100 °C.',
        ],
      },
      {
        sectionTitle: '2. Evaporation Cooling',
        content: [
          'Evaporation is a SURFACE phenomenon occurring below boiling point when high-energy surface particles escape as vapour, absorbing heat from surroundings (cotton clothes, desert coolers, earthen matka pots). Faster with higher temperature, larger surface area, stronger wind, and LOWER humidity.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Kelvin-Celsius Conversion & Energy Comparison',
        problem: 'Convert 300 K and 573 K to °C, and explain why ice at 273 K cools a drink more effectively than water at 273 K.',
        steps: [
          '300 K − 273 = 27 °C; 573 K − 273 = 300 °C.',
          'At 273 K, ice must first absorb latent heat of fusion from the drink to melt into 273 K water, extracting extra thermal energy.',
        ],
        answerCheck: '27 + 273 = 300 K and 300 + 273 = 573 K ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing evaporation (surface, any temperature) with boiling (bulk, fixed temperature)',
        whyItHappens: 'Both convert liquid to gas.',
        howToAvoid: 'Specify boiling occurs throughout the liquid at a fixed boiling point; evaporation happens only at the surface at all temperatures.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sci-1-1',
        difficulty: 'basic',
        question: 'Convert 25 °C and 373 °C into the Kelvin scale.',
        hint: 'Add 273.',
        solution: '25 + 273 = 298 K; 373 + 273 = 646 K.',
      },
      {
        id: 'pq-9-sci-1-2',
        difficulty: 'intermediate',
        question: 'Why does a desert cooler cool better on a hot, dry day than on a humid rainy day?',
        hint: 'Consider how humidity affects evaporation rate.',
        solution: 'High temperature and low humidity on a hot, dry day speed up evaporation of water from the cooler pads, absorbing more latent heat from the air and cooling it effectively.',
      },
      {
        id: 'pq-9-sci-1-3',
        difficulty: 'challenging',
        question: 'Why does the thermometer reading stay fixed at 100 °C while water boils steadily on a burner?',
        hint: 'Where is the supplied heat going if kinetic energy isn’t rising?',
        solution: 'All supplied heat (latent heat of vaporisation) is used up in overcoming the attractive forces between liquid water molecules to convert liquid into steam, so average kinetic energy (temperature) stays constant until all water boils.',
      },
    ],
    recap: ['Can I convert between °C and K and explain latent heat and evaporation?'],
    verification: { source: 'NCERT Class 9 Science Ch. 1 core chemistry/physics', status: 'verified-core' },
  },

  '9:science:is matter around us pure?': {
    topicTitle: 'Pure Substances, Mixtures, Solutions, Colloids & Physical vs Chemical Change',
    duration: '24 mins',
    description: 'Distinguish elements, compounds, and mixtures; compare true solutions, suspensions, and colloids; compute concentration %.',
    objectives: [
      'Contrast pure substances (elements, compounds) with homogeneous and heterogeneous mixtures.',
      'Compare true solutions, colloids (Tyndall effect), and suspensions by particle size, stability, and filtration.',
      'Calculate mass-by-mass and mass-by-volume percentage concentrations.',
      'Classify physical vs chemical changes.',
    ],
    prerequisites: ['States of matter and basic percentage arithmetic.'],
    keyFormulasOrConcepts: [
      { label: 'Concentration (Mass %)', formulaOrRule: 'Mass % = (Mass of solute / Mass of solution) × 100', note: 'Mass of solution = Mass of solute + Mass of solvent.' },
      { label: 'Tyndall Effect', formulaOrRule: 'Scattering of a light beam by colloidal particles (milk, fog, smoke); NOT seen in true salt/sugar solutions.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Solutions, Colloids & Suspensions',
        content: [
          'True solution (particles < 1 nm): homogeneous, clear, passes through filter paper, no Tyndall effect, never settles.',
          'Colloid (1–1000 nm, e.g., milk, blood, fog): looks homogeneous to the eye yet is actually heterogeneous; scatters light (Tyndall effect), does not settle on standing, cannot be separated by ordinary filter paper.',
          'Suspension (chalk in water): visible particles, heterogeneous, scatters light until particles settle out under gravity, separated by filtration.',
        ],
      },
      {
        sectionTitle: '2. Compounds vs Mixtures & Physical/Chemical Change',
        content: [
          'A mixture retains component properties and has variable composition; a compound (like FeS heated from Fe + S) has fixed proportions and totally new properties.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Mass-by-Mass Concentration',
        problem: 'A solution contains 40 g of common salt in 320 g of water. Calculate the concentration in terms of mass-by-mass percentage.',
        steps: [
          'Mass of solute (salt) = 40 g; Mass of solvent (water) = 320 g.',
          'Mass of solution = 40 + 320 = 360 g.',
          'Mass % = (40 / 360) × 100 = 100 / 9 ≈ 11.1%.',
        ],
        answerCheck: '11.1% of 360 g = 40 g solute ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Dividing solute mass by solvent mass instead of total solution mass',
        whyItHappens: 'Forgetting to add solute + solvent for the denominator.',
        howToAvoid: 'Always write Solution Mass = Solute + Solvent on its own line first.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sci-2-1',
        difficulty: 'basic',
        question: 'Which of these show the Tyndall effect: salt solution, milk, copper sulphate solution, starch solution?',
        hint: 'Pick the colloids, not true solutions.',
        solution: 'Milk and starch solution (both are colloids). Salt and copper sulphate form true solutions.',
      },
      {
        id: 'pq-9-sci-2-2',
        difficulty: 'intermediate',
        question: 'Classify as physical or chemical change: (i) cutting of trees, (ii) rusting of almirah, (iii) dissolving salt in water, (iv) burning of paper.',
        hint: 'Check whether a new substance is formed.',
        solution: 'Physical: (i) cutting trees, (iii) dissolving salt. Chemical: (ii) rusting, (iv) burning paper.',
      },
      {
        id: 'pq-9-sci-2-3',
        difficulty: 'challenging',
        question: 'How many grams of sugar must be dissolved in 150 g of water to prepare a 25% (w/w) sugar solution?',
        hint: 'Let sugar mass be x, so x / (x + 150) = 0.25.',
        solution: 'x / (x + 150) = 1/4 ⇒ 4x = x + 150 ⇒ 3x = 150 ⇒ x = 50 g. Check: 50 / (50 + 150) = 50/200 = 25% ✓.',
      },
    ],
    recap: ['Can I distinguish true solutions, colloids, and suspensions and calculate mass %?'],
    verification: { source: 'NCERT Class 9 Science Ch. 2 rationalised chemistry', status: 'verified-core' },
  },

  '9:science:atoms and molecules': {
    topicTitle: 'Laws of Chemical Combination, Dalton’s Theory & Chemical Formulae',
    duration: '24 mins',
    description: 'Apply conservation of mass and constant proportions, write ionic/molecular chemical formulae using valency, and compute molecular/formula unit masses.',
    objectives: [
      'State and apply Law of Conservation of Mass and Law of Constant Proportions.',
      'Write chemical formulae by criss-crossing cation and anion valencies.',
      'Calculate molecular mass and formula unit mass in unified atomic mass units (u).',
    ],
    prerequisites: ['Element symbols and basic arithmetic ratios.'],
    keyFormulasOrConcepts: [
      { label: 'Conservation of Mass', formulaOrRule: 'Total mass of reactants = Total mass of products in a chemical reaction' },
      { label: 'Constant Proportions', formulaOrRule: 'In a pure chemical compound, elements are always present in definite proportions by mass (e.g., H₂O is 1 : 8).' },
      { label: 'Criss-Cross Formula Rule', formulaOrRule: 'Swap and simplify ionic charges (e.g., Al³⁺ and SO₄²⁻ → Al₂(SO₄)₃).' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Chemical Laws & Writing Formulae',
        content: [
          'Dalton’s atomic theory explained mass conservation (atoms are neither created nor destroyed) and constant proportions (compounds combine atoms in fixed whole-number ratios).',
          'To write a formula: write metal/cation symbol left, non-metal/polyatomic anion right; write valencies below; criss-cross; wrap polyatomic ions (OH⁻, NO₃⁻, SO₄²⁻, CO₃²⁻, NH₄⁺) in parentheses whenever subscript > 1; divide subscripts by any common factor (e.g., Ca²⁺ + O²⁻ → CaO, not Ca₂O₂).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Formula & Molecular/Formula Unit Mass',
        problem: 'Write the chemical formula of aluminium sulphate and calculate its formula unit mass (Al = 27 u, S = 32 u, O = 16 u).',
        steps: [
          'Ions: Al³⁺ (valency 3) and SO₄²⁻ (valency 2).',
          'Criss-cross with parentheses around polyatomic SO₄: Al₂(SO₄)₃.',
          'Formula unit mass = 2(27) + 3[32 + 4(16)] = 54 + 3(32 + 64) = 54 + 3(96) = 54 + 288 = 342 u.',
        ],
        answerCheck: 'Net charge: 2(+3) + 3(−2) = +6 − 6 = 0 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Omitting parentheses around polyatomic ions like Ca(OH)₂ → CaOH₂',
        whyItHappens: 'Forgetting subscript applies to the entire OH⁻ group.',
        howToAvoid: 'Always bracket polyatomic ions whenever their subscript is 2 or more.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sci-3-1',
        difficulty: 'basic',
        question: 'Write the chemical formulae of: (i) magnesium chloride, (ii) calcium oxide, (iii) sodium carbonate.',
        hint: 'Mg²⁺, Cl⁻; Ca²⁺, O²⁻; Na⁺, CO₃²⁻.',
        solution: '(i) MgCl₂, (ii) CaO, (iii) Na₂CO₃.',
      },
      {
        id: 'pq-9-sci-3-2',
        difficulty: 'intermediate',
        question: 'When 5.3 g of sodium carbonate reacts with 6 g of acetic acid, 2.2 g of CO₂, 0.9 g of water, and 8.2 g of sodium acetate are formed. Verify the Law of Conservation of Mass.',
        hint: 'Compare reactant total mass with product total mass.',
        solution: 'Total reactants = 5.3 + 6.0 = 11.3 g. Total products = 2.2 + 0.9 + 8.2 = 11.3 g. Mass is conserved.',
      },
      {
        id: 'pq-9-sci-3-3',
        difficulty: 'challenging',
        question: 'Hydrogen and oxygen combine in the ratio 1 : 8 by mass to form water. What mass of oxygen gas would be required to react completely with 3 g of hydrogen gas?',
        hint: 'Multiply both parts of 1 : 8 by 3.',
        solution: '1 g H needs 8 g O, so 3 g H needs 3 × 8 = 24 g of oxygen gas.',
      },
    ],
    recap: ['Can I criss-cross valencies with parentheses and verify mass conservation?'],
    verification: { source: 'NCERT Class 9 Science Ch. 3 rationalised chemistry', status: 'verified-core' },
  },

  '9:science:structure of the atom': {
    topicTitle: 'Atomic Models, Bohr Shells, Valency, Isotopes & Isobars',
    duration: '24 mins',
    description: 'Trace atomic models from Thomson and Rutherford to Bohr, write 2n² electron distributions, find valency, and distinguish isotopes and isobars.',
    objectives: [
      'Compare Thomson’s, Rutherford’s gold-foil nuclear model, and Bohr’s discrete-orbit model.',
      'Distribute electrons in K, L, M, N shells using 2n² and outermost-shell ≤ 8 rules.',
      'Compute atomic number Z, mass number A, neutrons (A − Z), and valency.',
      'Distinguish isotopes (same Z, different A) from isobars (same A, different Z).',
    ],
    prerequisites: ['Atoms and molecules basics (Ch. 3).'],
    keyFormulasOrConcepts: [
      { label: 'Bohr Shell Capacity', formulaOrRule: 'Max electrons in shell n = 2n²  (K=2, L=8, M=18, N=32); outermost shell ≤ 8' },
      { label: 'Mass Number & Neutrons', formulaOrRule: 'A = Z + n  (Protons + Neutrons)  ⇒  Neutrons = A − Z' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. From Rutherford’s Gold Foil to Bohr Orbits',
        content: [
          'Rutherford fired fast alpha particles at thin gold foil: most passed straight through (atom is mostly empty space), a few deflected slightly, and ~1 in 12,000 bounced back—proving positive charge and nearly all mass sit in a tiny dense nucleus.',
          'Bohr solved Rutherford’s stability problem by proposing electrons revolve only in discrete energy shells (K, L, M, N) without radiating energy.',
          'Valency = number of electrons lost, gained, or shared to reach a stable octet (or duplet in K shell): if outer electrons ≤ 4, valency = outer electrons; if > 4, valency = 8 − outer electrons.',
        ],
      },
      {
        sectionTitle: '2. Isotopes & Average Atomic Mass',
        content: [
          'Isotopes share the same atomic number Z (identical chemical properties) but differ in neutron count/mass number A—such as ³⁵Cl (75%) and ³⁷Cl (25%), giving Cl’s average mass 35(0.75) + 37(0.25) = 35.5 u.',
          'Isobars have different Z yet the same mass number A (e.g., ⁴⁰Ar and ⁴⁰Ca).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Electron Configuration, Neutrons & Valency',
        problem: 'An element has Z = 17 and A = 35. Find its protons, electrons, neutrons, shell configuration, and valency.',
        steps: [
          'Protons = Z = 17; neutral atom electrons = 17.',
          'Neutrons = A − Z = 35 − 17 = 18.',
          'Shell distribution: K = 2, L = 8, M = 7 (2, 8, 7).',
          'Since outermost M shell has 7 (> 4), it needs 8 − 7 = 1 electron → Valency = 1 (Chlorine).',
        ],
        answerCheck: '2 + 8 + 7 = 17 electrons; 17 + 18 = 35 mass number ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing Potassium (Z = 19) as 2, 8, 9 instead of 2, 8, 8, 1',
        whyItHappens: 'Using 2n² = 18 for shell M without applying the outermost-shell ≤ 8 rule.',
        howToAvoid: 'Remember: the outermost shell cannot hold more than 8 electrons, so the 19th electron goes into the N shell (2, 8, 8, 1).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sci-4-1',
        difficulty: 'basic',
        question: 'If K and L shells of an atom are completely filled, what is its atomic number and valency?',
        hint: 'K holds 2, L holds 8.',
        solution: 'Total electrons = 2 + 8 = 10 (Neon). Since the outer L shell has a full octet (8), valency = 0.',
      },
      {
        id: 'pq-9-sci-4-2',
        difficulty: 'intermediate',
        question: 'Calculate the average atomic mass of chlorine if ³⁵Cl (35 u) occurs at 75% and ³⁷Cl (37 u) at 25%.',
        hint: 'Weighted average = 35 × (75/100) + 37 × (25/100).',
        solution: '35(3/4) + 37(1/4) = 105/4 + 37/4 = 142/4 = 35.5 u.',
      },
      {
        id: 'pq-9-sci-4-3',
        difficulty: 'challenging',
        question: 'Why did Rutherford choose gold foil for his alpha-scattering experiment, and what did the ~1 in 12,000 rebound prove?',
        hint: 'Gold’s malleability and heavy compact nucleus.',
        solution: 'Gold could be hammered into an ultra-thin ~1000-atom-thick foil. The rare ~180° rebound proved all positive charge and almost all mass of the atom are concentrated in a tiny, dense central nucleus.',
      },
    ],
    recap: ['Can I write configurations up to Z = 20 and distinguish isotopes from isobars?'],
    verification: { source: 'NCERT Class 9 Science Ch. 4 core atomic structure', status: 'verified-core' },
  },

  '9:science:the fundamental unit of life': {
    topicTitle: 'Cell Organelles, Osmosis & Plant vs Animal Cells',
    duration: '22 mins',
    description: 'Explain plasma membrane selective permeability (osmosis/diffusion), compare prokaryotic and eukaryotic cells, and map organelle functions.',
    objectives: [
      'Predict what happens to a cell in hypotonic, isotonic, and hypertonic solutions.',
      'Compare prokaryotic (nucleoid, no membrane-bound organelles) and eukaryotic cells.',
      'Explain structure and function of ER, Golgi apparatus, lysosomes, mitochondria, plastids, and vacuoles.',
      'Contrast cell division by mitosis (growth/repair) vs meiosis (gametes).',
    ],
    prerequisites: ['Basic microscope idea and cell as living structural unit.'],
    keyFormulasOrConcepts: [
      { label: 'Osmosis Cases', formulaOrRule: 'Hypotonic → water enters (swells) | Isotonic → no net change | Hypertonic → water leaves (shrinks/plasmolysis)' },
      { label: 'Semi-Autonomous Organelles', formulaOrRule: 'Mitochondria & Plastids have their OWN circular DNA and 70S ribosomes.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Membranes, Osmosis & Organelles',
        content: [
          'The plasma membrane (lipids + proteins) lets CO₂ and O₂ cross by diffusion and water cross by osmosis (from higher to lower water concentration across a selectively permeable membrane). Plant/fungal/bacterial cells have a rigid cellulose/chitin cell wall that prevents bursting in hypotonic solutions.',
          'Endomembrane & energy organelles: RER (ribosomes → proteins), SER (lipids + liver detoxification), Golgi (modifies, packages, forms lysosomes), Lysosomes ("suicide bags" containing digestive enzymes), Mitochondria (ATP powerhouse with folded cristae), Plastids (chloroplasts for photosynthesis, chromoplasts, leucoplasts), Large central vacuole (turgidity in plants).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Predicting Raisin Osmosis Behaviour',
        problem: 'Dried raisins are placed in plain water for a few hours and then moved into a concentrated sugar solution. Describe and explain both changes.',
        steps: [
          'In plain water (hypotonic to raisin interior): water enters by endosmosis, so raisins swell.',
          'In concentrated sugar solution (hypertonic): external water concentration is lower, so water exits by exosmosis and raisins shrink.',
        ],
        answerCheck: 'Water always moves toward the more concentrated solute (lower water potential) side ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing cell wall (fully permeable, dead/rigid cellulose in plants) with plasma membrane (selectively permeable, living)',
        whyItHappens: 'Seeing both as "outer layers".',
        howToAvoid: 'Cell wall provides structural strength outside the membrane in plants/fungi/bacteria; plasma membrane controls molecular entry/exit in all cells.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sci-5-1',
        difficulty: 'basic',
        question: 'Why are lysosomes known as "suicide bags" of the cell?',
        hint: 'What happens if the cell gets severely damaged and lysosomes burst?',
        solution: 'Lysosomes contain powerful digestive enzymes. When a cell is damaged or old, lysosomes may burst and their enzymes digest the cell itself.',
      },
      {
        id: 'pq-9-sci-5-2',
        difficulty: 'intermediate',
        question: 'State two structural differences between prokaryotic and eukaryotic cells.',
        hint: 'Compare nuclear membrane and membrane-bound organelles.',
        solution: 'Prokaryotic cells lack a nuclear membrane (genetic material lies in a nucleoid) and lack membrane-bound organelles, whereas eukaryotic cells possess a membrane-bound nucleus and organelles such as mitochondria, ER, and Golgi.',
      },
      {
        id: 'pq-9-sci-5-3',
        difficulty: 'challenging',
        question: 'Contrast mitosis and meiosis in terms of daughter cell count, chromosome number, and biological role.',
        hint: 'Growth/repair vs gamete formation.',
        solution: 'Mitosis produces 2 identical diploid (2n) daughter cells for growth and tissue repair. Meiosis involves two divisions producing 4 haploid (n) gametes with half the chromosome number for sexual reproduction.',
      },
    ],
    recap: ['Can I predict osmosis direction and match every organelle to its function?'],
    verification: { source: 'NCERT Class 9 Science Ch. 5 rationalised biology', status: 'verified-core' },
  },

  '9:science:tissues': {
    topicTitle: 'Plant Tissues (Meristematic & Permanent) and Animal Tissues',
    duration: '24 mins',
    description: 'Classify plant meristems, simple/complex permanent tissues, and animal epithelial, connective, muscular, and nervous tissues.',
    objectives: [
      'Distinguish dividing meristematic tissues (apical, lateral, intercalary) from differentiated permanent tissues.',
      'Compare parenchyma, collenchyma, and sclerenchyma plus xylem and phloem.',
      'Classify animal tissues: epithelial, connective (blood, bone, cartilage, ligament, tendon), muscular (striated, smooth, cardiac), and nervous.',
    ],
    prerequisites: ['Cell structure (Ch. 5).'],
    keyFormulasOrConcepts: [
      { label: 'Simple Plant Tissues', formulaOrRule: 'Parenchyma (living, storage/chlorenchyma) | Collenchyma (flexible bending) | Sclerenchyma (dead, lignified, rigid)' },
      { label: 'Tendon vs Ligament', formulaOrRule: 'Tendon joins Muscle to Bone (inelastic strength) | Ligament joins Bone to Bone (elasticity)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Plant Tissues',
        content: [
          'Meristematic cells have dense cytoplasm, thin cellulose walls, prominent nuclei, and NO vacuoles (because they divide actively): Apical (tip elongation), Lateral/cambium (girth increase), Intercalary (base of leaves/internodes).',
          'Permanent tissues: Parenchyma stores food (aerenchyma helps aquatic plants float); Collenchyma gives flexibility without breaking (corners thickened); Sclerenchyma (coconut husk, seed coats) has dead thick lignified walls. Xylem conducts water/minerals; Phloem transports food.',
        ],
      },
      {
        sectionTitle: '2. Animal Tissues',
        content: [
          'Epithelial tissues cover surfaces/cavities (squamous lining alveoli/blood vessels, cuboidal kidney tubules, columnar/ciliated respiratory tract).',
          'Connective tissues share cells embedded in a matrix: blood (fluid plasma), bone (rigid Ca/P matrix), cartilage (flexible nose/ear/joints), areolar, adipose.',
          'Muscular tissues: Skeletal/striated (voluntary, multinucleated), Smooth/unstriated (involuntary, spindle-shaped uninucleate, gut/iris), Cardiac (involuntary, branched, uninucleate, rhythmic heart). Nervous tissue (neurons) conducts rapid impulses.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Matching Tissue Structure to Function',
        problem: 'Why do skeletal muscles tire when sprinting while cardiac muscles beat continuously for a lifetime?',
        steps: [
          'Skeletal muscles are voluntary, cylindrical, and work intensely during bursts, accumulating lactic acid when oxygen lags.',
          'Cardiac muscles are involuntary, branched, and uniquely adapted with abundant mitochondria and rhythmic rest-recovery cycles inside every heartbeat.',
        ],
        answerCheck: 'Links cellular structure (branched, involuntary) to physiological endurance ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Swapping Tendon and Ligament',
        whyItHappens: 'Both connect skeletal structures.',
        howToAvoid: 'Remember: B-L-B (Bone–Ligament–Bone) and M-T-B (Muscle–Tendon–Bone).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sci-6-1',
        difficulty: 'basic',
        question: 'Which plant tissue increases the girth (thickness) of a stem or root?',
        hint: 'Located along the sides of stems.',
        solution: 'Lateral meristem (cambium).',
      },
      {
        id: 'pq-9-sci-6-2',
        difficulty: 'intermediate',
        question: 'Compare parenchyma, collenchyma, and sclerenchyma on cell wall, living status, and main function.',
        hint: 'Thin living vs corner-thickened flexible vs thick dead lignified.',
        solution: 'Parenchyma: thin-walled living cells with intercellular spaces for storage/photosynthesis. Collenchyma: living cells irregularly thickened at corners for mechanical support and flexibility. Sclerenchyma: dead cells with thick lignified walls providing rigidity and strength.',
      },
      {
        id: 'pq-9-sci-6-3',
        difficulty: 'challenging',
        question: 'How do striated, smooth, and cardiac muscle fibres differ in shape, nuclei, and voluntary control?',
        hint: 'Compare cylinders vs spindles vs branched cylinders.',
        solution: 'Striated: long unbranched cylinders, multinucleate, voluntary. Smooth: spindle-shaped (tapered ends), uninucleate, involuntary. Cardiac: cylindrical and branched, uninucleate, involuntary with faint striations.',
      },
    ],
    recap: ['Can I classify all plant meristems/permanent tissues and animal tissues by structure and role?'],
    verification: { source: 'NCERT Class 9 Science Ch. 6 core biology', status: 'verified-core' },
  },

  'top-9-sci-1-1': {
    topicTitle: 'Describing Motion: Distance vs Displacement',
    duration: '18 mins',
    description: 'Distinguish reference points, scalar path length (distance), and vector straight-line change in position (displacement).',
    objectives: [
      'Explain why motion is relative to a chosen reference point (origin).',
      'Calculate distance and magnitude of displacement along straight, turning, and circular paths.',
      'Explain when displacement equals distance vs when displacement is zero while distance > 0.',
    ],
    prerequisites: ['Circle circumference (2πr) and Pythagoras theorem.'],
    keyFormulasOrConcepts: [
      { label: 'Distance vs Displacement', formulaOrRule: 'Distance ≥ |Displacement| always', note: 'Equality holds ONLY for straight-line motion without reversing direction.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Path Length vs Shortest Directed Separation',
        content: [
          'Distance is the total path length actually travelled (scalar, always positive if motion occurs). Displacement is the shortest straight-line distance from initial position to final position WITH direction (vector).',
          'If a runner completes one full circular lap of radius r, distance = 2πr, while displacement = 0 because start and finish coincide! For a half-circle lap, distance = πr and displacement = 2r (diameter).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Square Field Perimeter vs Diagonal Displacement',
        problem: 'A farmer walks along the boundary of a square field of side 10 m in 40 s. What is the distance and magnitude of displacement after 2 min 20 s?',
        steps: [
          'Total time = 2 × 60 + 20 = 140 s.',
          'Perimeter = 4 × 10 = 40 m (1 round in 40 s), so rounds completed = 140 / 40 = 3.5 rounds.',
          'Distance = 3.5 × 40 = 140 m.',
          'After 3.5 rounds from corner A, the farmer reaches the diagonally opposite corner C.',
          'Displacement = AC = √(10² + 10²) = √200 = 10√2 ≈ 14.14 m.',
        ],
        answerCheck: '3 full rounds return to A (displacement 0); remaining 0.5 round reaches opposite corner ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Adding distances backward when a body reverses direction to report displacement',
        whyItHappens: 'Forgetting displacement depends ONLY on final minus initial position.',
        howToAvoid: 'Mark Start and Finish points on a sketch and measure ONLY the straight arrow between them.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sci-motion-1-1',
        difficulty: 'basic',
        question: 'An object travels 16 m east and then 12 m north. Find its total distance and magnitude of displacement.',
        hint: 'Use Pythagoras theorem for the right-angled turn.',
        solution: 'Distance = 16 + 12 = 28 m. Displacement = √(16² + 12²) = √(256 + 144) = √400 = 20 m.',
      },
      {
        id: 'pq-9-sci-motion-1-2',
        difficulty: 'intermediate',
        question: 'Can an object have zero displacement even when it has moved a non-zero distance? Give an example.',
        hint: 'Any round trip returning to the starting point.',
        solution: 'Yes. If an athlete runs one complete 400 m lap on a circular track and finishes at the starting line, distance = 400 m whereas displacement = 0 m.',
      },
      {
        id: 'pq-9-sci-motion-1-3',
        difficulty: 'challenging',
        question: 'A particle moves along a circular track of radius 7 m. Find the distance and displacement after three-quarters of a revolution (π = 22/7).',
        hint: '3/4 of circumference, and radii at 90° form a right triangle for the chord.',
        solution: 'Distance = (3/4) × 2 × (22/7) × 7 = 33 m. Start and end radii meet at 90°, so displacement = √(7² + 7²) = 7√2 ≈ 9.9 m.',
      },
    ],
    recap: ['Can I distinguish scalar distance from vector displacement in turns and circular tracks?'],
    verification: { source: 'NCERT Class 9 Science Ch. 7 Motion', status: 'verified-core' },
  },

  'top-9-sci-1-2': {
    topicTitle: 'Speed, Velocity & Uniform Acceleration',
    duration: '18 mins',
    description: 'Compute average speed and average velocity, convert km/h to m/s, and calculate positive/negative acceleration.',
    objectives: [
      'Calculate average speed = Total distance / Total time (never blindly average two speeds!).',
      'Distinguish speed (scalar) from velocity (vector) and convert km/h ↔ m/s via 5/18.',
      'Calculate acceleration a = (v − u) / t with SI unit m/s² and interpret retardation.',
    ],
    prerequisites: ['Distance vs displacement (Topic 1).'],
    keyFormulasOrConcepts: [
      { label: 'Average Speed & Velocity', formulaOrRule: 'v_avg = Total Distance / Total Time | Velocity_avg = Displacement / Time (or (u + v)/2 for uniform acceleration)' },
      { label: 'Acceleration', formulaOrRule: 'a = (v − u) / t  (SI unit: m/s²)', note: '1 km/h = 5/18 m/s.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Average Speed & Acceleration Signs',
        content: [
          'If a car travels from A to B at 40 km/h and returns from B to A at 60 km/h, average speed is NOT (40 + 60)/2 = 50 km/h—because it spends MORE time at the slower speed! Always compute Total Distance / Total Time.',
          'When velocity increases in the direction of motion, a > 0; when brakes slow a vehicle, v < u so a < 0 (retardation/deceleration).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Bus Deceleration Calculation',
        problem: 'A bus decreases its speed from 80 km/h to 60 km/h in 5 s. Find the acceleration of the bus.',
        steps: [
          'Convert speeds to m/s: u = 80 × (5/18) = 200/9 ≈ 22.22 m/s; v = 60 × (5/18) = 150/9 ≈ 16.67 m/s.',
          'Compute a = (v − u) / t = (16.67 − 22.22) / 5 = −5.55 / 5 = −1.11 m/s².',
        ],
        answerCheck: 'Negative sign matches deceleration from 80 to 60 km/h ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Reporting acceleration in m/s instead of m/s²',
        whyItHappens: 'Forgetting division by time a second time.',
        howToAvoid: 'Write unit step explicitly: (m/s) / s = m/s².',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sci-motion-2-1',
        difficulty: 'basic',
        question: 'Convert 54 km/h into m/s.',
        hint: 'Multiply by 5/18.',
        solution: '54 × (5/18) = 3 × 5 = 15 m/s.',
      },
      {
        id: 'pq-9-sci-motion-2-2',
        difficulty: 'intermediate',
        question: 'Starting from rest, a train attains a velocity of 72 km/h in 5 minutes. Assuming uniform acceleration, find the acceleration.',
        hint: 'u = 0, v = 72 × 5/18 = 20 m/s, t = 5 × 60 = 300 s.',
        solution: 'a = (20 − 0) / 300 = 1/15 ≈ 0.067 m/s².',
      },
      {
        id: 'pq-9-sci-motion-2-3',
        difficulty: 'challenging',
        question: 'Abdul drives to school at an average speed of 20 km/h and returns along the same route at 30 km/h. What is his average speed for the whole trip?',
        hint: 'Let one-way distance be d, find t₁ = d/20 and t₂ = d/30, then take 2d / (t₁ + t₂).',
        solution: 'Total distance = 2d. Total time = d/20 + d/30 = (3d + 2d)/60 = 5d/60 = d/12. Average speed = 2d / (d/12) = 24 km/h (note: NOT 25 km/h!).',
      },
    ],
    recap: ['Do I convert km/h to m/s and seconds before applying a = (v − u)/t?'],
    verification: { source: 'NCERT Class 9 Science Ch. 7 Motion', status: 'verified-core' },
  },

  'top-9-sci-1-3': {
    topicTitle: 'Motion Graphs & Three Equations of Uniformly Accelerated Motion',
    duration: '24 mins',
    description: 'Interpret s–t and v–t graphs, derive the three kinematic equations graphically, and solve numericals plus uniform circular motion.',
    objectives: [
      'Read velocity from the slope of a distance-time graph, and acceleration & displacement from the slope and area of a velocity-time graph.',
      'Apply v = u + at, s = ut + ½at², and v² − u² = 2as to uniformly accelerated motion.',
      'Calculate speed in uniform circular motion v = 2πr / t and explain why it is accelerated motion.',
    ],
    prerequisites: ['Velocity, acceleration, and area of trapezium/triangle.'],
    keyFormulasOrConcepts: [
      { label: 'Equation 1 (Velocity–Time)', formulaOrRule: 'v = u + at' },
      { label: 'Equation 2 (Position–Time)', formulaOrRule: 's = ut + ½at²' },
      { label: 'Equation 3 (Position–Velocity)', formulaOrRule: 'v² − u² = 2as', note: 'Uniform circular speed: v = 2πr / t.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Reading Graphs & Choosing the Right Equation',
        content: [
          'On a velocity–time (v–t) graph: SLOPE = acceleration; AREA under the curve = displacement/distance. Uniform velocity gives a horizontal line (slope = 0); uniform acceleration gives a straight inclined line.',
          'Pick the equation missing the quantity you neither know nor need: no s → v = u + at; no v → s = ut + ½at²; no t → v² − u² = 2as.',
          'Uniform circular motion has constant speed, yet velocity changes continuously because direction changes at every point—making it accelerated motion.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Braking Stopping Distance',
        problem: 'Brakes applied to a car produce an acceleration of −6 m/s² opposite to motion. If the car takes 2 s to stop, calculate the distance it travels during this time.',
        steps: [
          'Given: a = −6 m/s², t = 2 s, final velocity v = 0 (stops).',
          'Find initial velocity u using v = u + at: 0 = u + (−6)(2) ⇒ u = 12 m/s.',
          'Find stopping distance s = ut + ½at² = 12(2) + ½(−6)(2²) = 24 − 12 = 12 m.',
        ],
        answerCheck: 'Using v² − u² = 2as: 0 − 12² = 2(−6)(12) ⇒ −144 = −144 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using +6 m/s² instead of −6 m/s² for braking',
        whyItHappens: 'Forgetting deceleration opposes velocity.',
        howToAvoid: 'Write "a = −..." whenever a body slows down.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sci-motion-3-1',
        difficulty: 'basic',
        question: 'A body starts from rest and accelerates uniformly at 2 m/s² for 5 s. Find its final velocity and distance covered.',
        hint: 'u = 0.',
        solution: 'v = 0 + 2(5) = 10 m/s; s = 0 + ½(2)(5²) = 25 m.',
      },
      {
        id: 'pq-9-sci-motion-3-2',
        difficulty: 'intermediate',
        question: 'A stone is thrown vertically upward with velocity 20 m/s. Taking g = 10 m/s² downward (a = −10 m/s²), find the maximum height reached.',
        hint: 'At maximum height, v = 0; use v² − u² = 2as.',
        solution: '0 − 20² = 2(−10)h ⇒ −400 = −20h ⇒ h = 20 m.',
      },
      {
        id: 'pq-9-sci-motion-3-3',
        difficulty: 'challenging',
        question: 'An artificial satellite orbits in a circular path of radius 42,250 km once every 24 hours. Calculate its linear speed in km/s (π = 22/7).',
        hint: 'Use v = 2πr / t with t = 24 × 3600 s.',
        solution: 'v = [2 × (22/7) × 42250] / (24 × 3600) ≈ 265,571.4 / 86400 ≈ 3.07 km/s.',
      },
    ],
    recap: ['Can I select the right kinematic equation and check answers using a second equation?'],
    verification: { source: 'NCERT Class 9 Science Ch. 7 Motion', status: 'verified-core' },
  },

  '9:science:force and laws of motion': {
    topicTitle: 'Newton’s Three Laws of Motion & Inertia',
    duration: '24 mins',
    description: 'Understand balanced vs unbalanced forces, inertia and mass, F = ma from momentum rate of change, and action-reaction pairs.',
    objectives: [
      'Distinguish balanced forces (zero net force, no change in motion) from unbalanced forces.',
      'State Newton’s First Law (inertia) and relate inertia to mass.',
      'Derive and apply F = ma = (mv − mu)/t with unit Newton (kg·m/s²).',
      'Apply Newton’s Third Law (equal and opposite forces on DIFFERENT bodies).',
    ],
    prerequisites: ['Velocity and acceleration (Ch. 7).'],
    keyFormulasOrConcepts: [
      { label: 'Momentum', formulaOrRule: 'p = mv  (SI unit: kg·m/s)' },
      { label: 'Newton’s Second Law', formulaOrRule: 'F = ma = m(v − u) / t  (1 N = 1 kg·m/s²)' },
      { label: 'Newton’s Third Law', formulaOrRule: 'F_AB = −F_BA  (equal magnitude, opposite direction, acting on TWO DIFFERENT objects)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Inertia, Momentum & Three Laws',
        content: [
          'First Law: An object stays at rest or uniform straight-line velocity unless an external unbalanced force acts. Mass measures inertia (a train has far more inertia than a bicycle).',
          'Second Law: Force equals rate of change of momentum. That explains why a cricketer pulls hands backward while catching a fast ball—increasing catch time t reduces the impact force F = Δp / t!',
          'Third Law: Action and reaction NEVER cancel each other because they act on DIFFERENT objects (e.g., gun pushes bullet forward; bullet pushes gun backward).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Force from Acceleration',
        problem: 'A constant force acts on a 5 kg object for 2 s, increasing its velocity from 3 m/s to 7 m/s. Find the force magnitude, and what its velocity would become if applied for 5 s.',
        steps: [
          'Compute F = m(v − u) / t = 5(7 − 3) / 2 = 20 / 2 = 10 N.',
          'For 5 s from u = 3 m/s: a = F/m = 10/5 = 2 m/s².',
          'v = u + at = 3 + 2(5) = 13 m/s.',
        ],
        answerCheck: 'In 2 s speed rises +4 m/s (2 m/s per s); in 5 s it rises +10 m/s → 3 + 10 = 13 m/s ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking action and reaction cancel to zero',
        whyItHappens: 'Forgetting they act on two separate bodies.',
        howToAvoid: 'Only forces acting on the SAME body can cancel out.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sci-8-1',
        difficulty: 'basic',
        question: 'Which has more inertia: a rubber ball or a stone of the same size? Why?',
        hint: 'Inertia depends on mass.',
        solution: 'The stone has more inertia because its mass is much greater than that of the rubber ball.',
      },
      {
        id: 'pq-9-sci-8-2',
        difficulty: 'intermediate',
        question: 'Why does a passenger fall forward when a moving bus brakes suddenly?',
        hint: 'Compare the passenger’s feet and upper body.',
        solution: 'When brakes stop the bus and the passenger’s feet in contact with the floor, the upper body tends to stay in forward motion due to inertia of motion, lurching forward.',
      },
      {
        id: 'pq-9-sci-8-3',
        difficulty: 'challenging',
        question: 'A motorcar of mass 1200 kg moves at 90 km/h and slows uniformly to 18 km/h in 4 s. Calculate its acceleration, change in momentum, and braking force.',
        hint: 'Convert 90 km/h → 25 m/s and 18 km/h → 5 m/s.',
        solution: 'u = 25 m/s, v = 5 m/s, t = 4 s. a = (5 − 25)/4 = −5 m/s². Δp = 1200(5 − 25) = −24,000 kg·m/s. F = 1200 × (−5) = −6000 N (magnitude 6000 N opposing motion).',
      },
    ],
    recap: ['Can I explain everyday inertia examples and solve F = m(v − u)/t problems?'],
    verification: { source: 'NCERT Class 9 Science Ch. 8 rationalised physics', status: 'verified-core' },
  },

  '9:science:gravitation': {
    topicTitle: 'Universal Law of Gravitation, Free Fall, Mass vs Weight & Buoyancy',
    duration: '26 mins',
    description: 'Apply Newton’s universal law of gravitation, relate g = GM/R², distinguish mass from weight, and apply pressure, buoyancy, and Archimedes’ principle.',
    objectives: [
      'Calculate gravitational force F = GMm/d² and predict inverse-square changes when distance changes.',
      'Explain free fall (g ≈ 9.8 m/s² independent of object mass) and distinguish mass (kg) from weight (N).',
      'Apply pressure = thrust/area and Archimedes’ principle of buoyant upthrust.',
    ],
    prerequisites: ['Newton’s second law F = ma and kinematic equations.'],
    keyFormulasOrConcepts: [
      { label: 'Universal Gravitation', formulaOrRule: 'F = G(Mm) / d²  (G = 6.67 × 10⁻¹¹ N·m²/kg²)' },
      { label: 'Weight & Acceleration g', formulaOrRule: 'g = GM / R² (≈ 9.8 m/s² on Earth) | W = mg  |  W_moon = (1/6) W_earth' },
      { label: 'Pressure & Buoyancy', formulaOrRule: 'P = Thrust / Area (Pa) | Upthrust = Weight of displaced fluid' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Gravitation, Free Fall & Mass vs Weight',
        content: [
          'Because F = GMm/R² = mg, the falling object’s mass m cancels out—giving g = GM/R²! Thus in vacuum, a stone and a feather fall with identical acceleration (air resistance is what slows a feather in air).',
          'Mass (kg) is constant everywhere; Weight W = mg (N) changes with g (on the Moon, weight is ~1/6 of Earth weight).',
        ],
      },
      {
        sectionTitle: '2. Pressure in Fluids & Archimedes’ Principle',
        content: [
          'Sharp knives and pointed nails exert high pressure because a small contact area concentrates thrust. Wide camel feet or wide school-bag straps lower pressure.',
          'Archimedes’ Principle: A body immersed fully or partially in a fluid experiences an upward buoyant force equal to the weight of fluid it displaces. An object floats if its density ≤ fluid density (upthrust ≥ weight) and sinks if its density > fluid density.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Inverse-Square Gravity & Weight on Moon',
        problem: 'If the distance between two masses is doubled, how does the gravitational force change? Also, if an object weighs 60 N on Earth, what are its mass and weight on the Moon (g_earth = 10 m/s²)?',
        steps: [
          'F ∝ 1/d². Doubling d makes F′ = F / 2² = F / 4 (becomes one-fourth).',
          'Mass on Earth = W / g = 60 / 10 = 6 kg (remains 6 kg on the Moon!).',
          'Weight on Moon = (1/6) × 60 = 10 N.',
        ],
        answerCheck: 'Mass stays 6 kg everywhere; weight scales by 1/6 on the Moon ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Saying an astronaut’s MASS changes on the Moon',
        whyItHappens: 'Confusing mass (amount of matter) with weight (gravitational pull).',
        howToAvoid: 'Mass (kg) is invariant; ONLY Weight (N) changes with g.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sci-9-1',
        difficulty: 'basic',
        question: 'Why does a sheet of paper fall slower than one crumpled into a ball?',
        hint: 'Think of air resistance and surface area.',
        solution: 'Gravity accelerates both equally, but the flat sheet has a large surface area experiencing much greater upward air resistance than the compact crumpled ball.',
      },
      {
        id: 'pq-9-sci-9-2',
        difficulty: 'intermediate',
        question: 'A block of wood weighs 120 N and rests on a table on a face of area 0.04 m². Find the pressure exerted.',
        hint: 'P = Thrust / Area.',
        solution: 'P = 120 / 0.04 = 3000 Pa (N/m²).',
      },
      {
        id: 'pq-9-sci-9-3',
        difficulty: 'challenging',
        question: 'A ball is thrown vertically upwards with a velocity of 49 m/s. Calculate (i) the maximum height to which it rises, and (ii) the total time it takes to return to the surface (g = 9.8 m/s²).',
        hint: 'Time up equals time down; at max height v = 0.',
        solution: 'Using a = −9.8 m/s²: (i) 0 − 49² = 2(−9.8)h ⇒ h = 2401 / 19.6 = 122.5 m. (ii) Time up: 0 = 49 − 9.8t ⇒ t = 5 s. Total time up and down = 5 + 5 = 10 s.',
      },
    ],
    recap: ['Can I distinguish G vs g, mass vs weight, and floatation density rules?'],
    verification: { source: 'NCERT Class 9 Science Ch. 9 core physics', status: 'verified-core' },
  },

  '9:science:work and energy': {
    topicTitle: 'Scientific Work, Kinetic & Potential Energy, Conservation & Power',
    duration: '24 mins',
    description: 'Define mechanical work W = Fs, calculate kinetic and gravitational potential energy, apply conservation of mechanical energy, and compute power.',
    objectives: [
      'Identify when work is positive, negative, or zero (force perpendicular to displacement, or zero displacement).',
      'Calculate Kinetic Energy (½mv²) and Potential Energy (mgh) in Joules.',
      'Apply mechanical energy conservation (KE + PE = constant) in free fall.',
      'Calculate Power P = W/t (Watts) and commercial electrical energy (kWh).',
    ],
    prerequisites: ['Force F = ma and kinematic equations.'],
    keyFormulasOrConcepts: [
      { label: 'Work Done', formulaOrRule: 'W = F · s  (when F is along s; 0 when F ⊥ s; unit: Joule = N·m)' },
      { label: 'Kinetic & Potential Energy', formulaOrRule: 'Eₖ = ½mv²  |  Eₚ = mgh' },
      { label: 'Power & Commercial Unit', formulaOrRule: 'P = W / t (1 W = 1 J/s) | 1 kWh = 3.6 × 10⁶ J' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Scientific Meaning of Work & Energy Conservation',
        content: [
          'Scientifically, work requires BOTH a force AND displacement along/against that force. A porter carrying a heavy trunk horizontally on a level platform does ZERO work against gravity because gravity acts vertically downward while displacement is horizontal (90°).',
          'As an object falls freely from height h, potential energy mgh converts smoothly into kinetic energy ½mv² so total mechanical energy (mgh + ½mv²) remains constant at every height.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Work Required to Change Car Speed',
        problem: 'Calculate the work required to stop a car of 1500 kg moving at a velocity of 60 km/h.',
        steps: [
          'Convert velocity: u = 60 × (5/18) = 50/3 m/s; final v = 0.',
          'Initial KE = ½mu² = ½ × 1500 × (50/3)² = 750 × (2500 / 9) = 18,75,000 / 9 ≈ 2,08,333.3 J.',
          'By work–energy relation, work required to stop the car = 208.33 kJ (negative work −208.33 kJ done by brakes).',
        ],
        answerCheck: 'Matches ΔKE = 0 − ½mu² ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing Power (Watts, J/s) with Energy (Joules or kWh)',
        whyItHappens: 'Mixing up rate of work with total work done.',
        howToAvoid: 'Power = how FAST energy is used (W); Energy = total work done (J or kWh = kW × h).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sci-10-1',
        difficulty: 'basic',
        question: 'A pair of bullocks exerts a force of 140 N on a plough. The field being ploughed is 15 m long. How much work is done in ploughing the length of the field?',
        hint: 'W = F × s.',
        solution: 'W = 140 × 15 = 2100 J.',
      },
      {
        id: 'pq-9-sci-10-2',
        difficulty: 'intermediate',
        question: 'An object of mass 12 kg is at a certain height above the ground. If its potential energy is 480 J, find the height (g = 10 m/s²).',
        hint: 'Use Eₚ = mgh.',
        solution: '480 = 12 × 10 × h ⇒ h = 480 / 120 = 4 m.',
      },
      {
        id: 'pq-9-sci-10-3',
        difficulty: 'challenging',
        question: 'An electric heater is rated 1500 W. How much energy does it use in 10 hours in kWh and in Joules?',
        hint: '1500 W = 1.5 kW; 1 kWh = 3.6 × 10⁶ J.',
        solution: 'Energy = 1.5 kW × 10 h = 15 kWh. In Joules: 15 × 3.6 × 10⁶ = 5.4 × 10⁷ J.',
      },
    ],
    recap: ['Can I identify zero-work cases and apply ½mv² = mgh conservation?'],
    verification: { source: 'NCERT Class 9 Science Ch. 10 rationalised physics', status: 'verified-core' },
  },

  '9:science:sound': {
    topicTitle: 'Sound Waves, Speed, Echoes, Reverberation & Ultrasound',
    duration: '22 mins',
    description: 'Explain longitudinal sound propagation, relate frequency/wavelength/speed (v = λν), calculate echo distances, and explore ultrasound applications.',
    objectives: [
      'Explain how vibrating sources produce longitudinal compressions and rarefactions needing a material medium.',
      'Connect amplitude → loudness, frequency → pitch, and calculate v = λν.',
      'Compute minimum echo distance (17.2 m at 344 m/s) and distinguish echo vs reverberation.',
      'Explain human audible range (20 Hz–20 kHz) and medical/industrial ultrasound uses.',
    ],
    prerequisites: ['Frequency (Hz = 1/T) and basic wave idea.'],
    keyFormulasOrConcepts: [
      { label: 'Wave Speed Relation', formulaOrRule: 'v = λ ν = λ / T', note: 'v = speed (m/s), λ = wavelength (m), ν = frequency (Hz).' },
      { label: 'Echo Round-Trip Formula', formulaOrRule: '2d = v × t  ⇒  d = (v × t) / 2', note: 'Minimum echo time in air is 0.1 s → d_min = (344 × 0.1)/2 = 17.2 m.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Sound Propagation, Echo & Ultrasound',
        content: [
          'Sound is a mechanical longitudinal wave (particles oscillate parallel to wave travel) and CANNOT travel through vacuum. Speed is fastest in solids, slower in liquids, slowest in gases.',
          'Because human persistence of hearing is ~0.1 s, a distinct echo requires sound to travel to the reflector and back (2d) in ≥ 0.1 s (≥ 17.2 m at 22 °C). Repeated overlapping reflections in a large hall cause excessive reverberation, reduced using porous sound-absorbing panels and heavy curtains.',
          'Ultrasound (> 20 kHz) detects cracks in metal blocks, cleans hard-to-reach parts, and creates medical ultrasonography / echocardiography images.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Wave Frequency & Echo Depth',
        problem: 'A sound wave has frequency 2 kHz and wavelength 35 cm. How long will it take to travel 1.5 km?',
        steps: [
          'Convert to SI units: ν = 2000 Hz, λ = 0.35 m, distance d = 1500 m.',
          'Speed v = λ ν = 0.35 × 2000 = 700 m/s.',
          'Time t = d / v = 1500 / 700 ≈ 2.14 s.',
        ],
        answerCheck: '700 m/s × 2.14 s ≈ 1500 m ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting the factor of 2 in echo/SONAR round-trip distance',
        whyItHappens: 'Using d = v × t instead of 2d = v × t.',
        howToAvoid: 'Remember echo/SONAR sound goes TO the obstacle and BACK to the receiver: total path = 2d.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sci-11-1',
        difficulty: 'basic',
        question: 'What is the audible range of frequency for an average human ear?',
        hint: 'From tens of Hz to tens of kHz.',
        solution: '20 Hz to 20,000 Hz (20 kHz). Below 20 Hz is infrasound; above 20 kHz is ultrasound.',
      },
      {
        id: 'pq-9-sci-11-2',
        difficulty: 'intermediate',
        question: 'Calculate the wavelength of a sound wave whose frequency is 220 Hz and speed is 440 m/s in a given medium.',
        hint: 'λ = v / ν.',
        solution: 'λ = 440 / 220 = 2 m.',
      },
      {
        id: 'pq-9-sci-11-3',
        difficulty: 'challenging',
        question: 'A person claps near a cliff and hears the echo after 3 s. If the speed of sound is 346 m/s, what is the distance of the cliff from the person?',
        hint: 'Sound travels 2d in 3 s.',
        solution: '2d = 346 × 3 = 1038 m ⇒ d = 1038 / 2 = 519 m.',
      },
    ],
    recap: ['Can I solve v = λν and 2d = vt problems with consistent SI units?'],
    verification: { source: 'NCERT Class 9 Science Ch. 11 rationalised physics', status: 'verified-core' },
  },

  '9:science:improvement in food resources': {
    topicTitle: 'Crop Yield Improvement, Nutrient/Irrigation Management & Animal Husbandry',
    duration: '20 mins',
    description: 'Understand crop variety improvement, manure vs fertilisers, mixed/inter-cropping, and scientific cattle, poultry, fish, and bee farming.',
    objectives: [
      'Explain crop variety goals (higher yield, biotic/abiotic resistance, shorter maturity, wider adaptability).',
      'Compare organic manure with chemical fertilisers, and distinguish mixed cropping, inter-cropping, and crop rotation.',
      'Outline sustainable practices in dairy cattle, poultry (layers vs broilers), composite fish culture, and bee-keeping.',
    ],
    prerequisites: ['Kharif/Rabi crops and basic agricultural steps (Class 8).'],
    keyFormulasOrConcepts: [
      { label: 'Three Cropping Patterns', formulaOrRule: 'Mixed cropping (2+ crops mixed together) | Inter-cropping (alternating rows) | Crop rotation (planned seasonal sequence)' },
      { label: 'Composite Fish Culture', formulaOrRule: 'Surface feeders (Catla) + Middle-zone (Rohu) + Bottom feeders (Mrigal/Common Carp) + Weed feeders (Grass Carp)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Crop Improvement & Nutrient Care',
        content: [
          'Raising food production without degrading soil relies on three pillars: Crop Variety Improvement (hybridisation/desirable traits), Crop Production Management (macronutrients N, P, K, Ca, Mg, S + micronutrients; manure builds humus/water retention while excessive fertiliser harms soil microbes and causes water pollution), and Crop Protection (controlling weeds like Xanthium/Parthenium, pests, and storage moisture/fungi).',
          'Inter-cropping in definite row patterns (e.g., soyabean + maize) prevents pest spread across the entire field and lets each crop use nutrients differently.',
        ],
      },
      {
        sectionTitle: '2. Animal Husbandry',
        content: [
          'Cross-breeding cattle (e.g., Jersey/Brown Swiss long lactation + Red Sindhi/Sahiwal disease resistance) boosts milk yield. Poultry separates egg layers from meat broilers. Composite fish culture stocks 5–6 non-competing fish species across pond depths; Apis mellifera boosts honey yield.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Designing Non-Competing Composite Fish Culture',
        problem: 'Why does stocking Catla, Rohu, and Mrigal together in one pond yield more fish than stocking a single species?',
        steps: [
          'Catla feeds near the water surface, Rohu feeds in the middle zone, and Mrigal feeds on the pond bottom.',
          'Because their feeding zones do not overlap, all food resources in the pond are utilised without competition.',
        ],
        answerCheck: 'Maps each species to its distinct feeding niche ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Treating mixed cropping and inter-cropping as identical',
        whyItHappens: 'Both grow two or more crops simultaneously.',
        howToAvoid: 'Mixed cropping sows seeds together with no row pattern (insurance against crop failure); inter-cropping uses specific alternating rows (e.g., 1:1 or 2:1) for easy harvesting and pest control.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sci-12-1',
        difficulty: 'basic',
        question: 'List three macronutrients and two micronutrients required by plants.',
        hint: 'NPK + Ca, Mg, S are macro; Fe, Mn, B, Zn, Cu, Mo, Cl are micro.',
        solution: 'Macronutrients (any three): Nitrogen, Phosphorus, Potassium (also Calcium, Magnesium, Sulphur). Micronutrients (any two): Iron, Zinc (also Manganese, Boron, Copper, Molybdenum, Chlorine).',
      },
      {
        id: 'pq-9-sci-12-2',
        difficulty: 'intermediate',
        question: 'Compare the advantages of organic manure over chemical fertilisers for long-term soil health.',
        hint: 'Consider soil structure, humus, and water microbes.',
        solution: 'Manure enriches soil with organic humus, improves water-holding capacity in sandy soil and drainage in clay, and recycles farm waste without killing beneficial soil organisms or polluting runoff like overuse of chemical fertilisers.',
      },
      {
        id: 'pq-9-sci-12-3',
        difficulty: 'challenging',
        question: 'What are the differences in housing, feed, and management between poultry layers and broilers?',
        hint: 'Egg production vs rapid meat growth.',
        solution: 'Broilers are raised for meat and fed protein- and fat-rich rations (high Vitamin A and K) for rapid growth and low mortality, whereas layers are maintained for egg production with adequate space, lighting, and balanced calcium/mineral feed.',
      },
    ],
    recap: ['Can I distinguish mixed cropping, inter-cropping, and crop rotation, plus composite fish zones?'],
    verification: { source: 'NCERT Class 9 Science Ch. 12 core biology', status: 'verified-core' },
  },
};
