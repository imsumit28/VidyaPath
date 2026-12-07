import type { ChapterLessonMap } from './types';

export const CLASS_10_SCIENCE_LESSONS: ChapterLessonMap = {
  '10:science:acids, bases and salts': {
    topicTitle: 'Acids, Bases, pH Scale & Important Salts',
    duration: '25 mins',
    description: 'Understand indicators, chemical reactions of acids and bases, the pH scale in daily life, and preparation/uses of common salts.',
    objectives: [
      'Distinguish acids and bases using litmus, phenolphthalein, methyl orange, and olfactory indicators.',
      'Write balanced chemical equations for reactions with metals, metal carbonates/hydrogencarbonates, and neutralisation.',
      'Interpret pH values (0–14) in digestion, soil, tooth decay, and rain.',
      'Explain preparation and uses of NaOH (chlor-alkali), bleaching powder, baking soda, washing soda, and Plaster of Paris.',
    ],
    prerequisites: [
      'Writing and balancing chemical equations with state symbols (s), (l), (g), (aq).',
      'Basic idea of ions (H⁺ and OH⁻) in aqueous solutions.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Neutralisation',
        formulaOrRule: 'Acid + Base → Salt + Water  (e.g., HCl + NaOH → NaCl + H₂O)',
        note: 'Exothermic reaction between H⁺(aq) and OH⁻(aq).',
      },
      {
        label: 'pH Scale (0 to 14)',
        formulaOrRule: 'pH < 7: Acidic | pH = 7: Neutral | pH > 7: Basic (Alkaline)',
        note: 'Higher H₃O⁺ concentration gives a LOWER pH.',
      },
      {
        label: 'Plaster of Paris & Gypsum',
        formulaOrRule: 'CaSO₄·2H₂O (Gypsum) --373 K→ CaSO₄·½H₂O (PoP) + 1½ H₂O',
        note: 'Adding water reverses PoP back into hard gypsum.',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why Acids and Bases Act Only in Water',
        content: [
          'Acids produce H⁺(aq) (hydronium H₃O⁺) ions only in aqueous solution. Dry HCl gas does NOT turn dry blue litmus red, because without water H⁺ ions do not separate.',
          'When diluting a concentrated acid, ALWAYS add acid slowly to water with constant stirring—never water to acid—because dilution is highly exothermic and adding water to concentrated acid can splash acid out.',
        ],
        calloutBox: {
          type: 'warning',
          title: 'Dilution safety rule',
          text: 'Acid into water, slowly and with stirring. Never pour water into concentrated acid.',
        },
      },
      {
        sectionTitle: '2. Common Salts from Sodium Chloride (Brine)',
        content: [
          'Chlor-alkali process: 2NaCl(aq) + 2H₂O(l) --electricity→ 2NaOH(aq) + Cl₂(g) [anode] + H₂(g) [cathode].',
          'Bleaching powder: Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O (used for disinfecting water and bleaching cotton/linen).',
          'Baking soda (NaHCO₃) releases CO₂ on heating or reacting with mild acid, making cakes spongy and acting as an antacid. Washing soda (Na₂CO₃·10H₂O) removes permanent hardness of water.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Testing Gas Evolved from Metal Carbonate & Acid',
        problem: 'A white compound X reacts with dilute HCl to produce brisk effervescence of a gas Y that turns lime water milky. Identify Y and write the equations.',
        steps: [
          'Brisk effervescence turning lime water milky is the standard test for carbon dioxide (CO₂).',
          'Metal carbonates/hydrogencarbonates react with acids to give Salt + Water + CO₂.',
          'If X is calcium carbonate: CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g).',
          'Passing CO₂ through lime water forms insoluble white CaCO₃: Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s) + H₂O(l).',
        ],
        answerCheck: 'Atom counts in CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂: Ca 1=1, C 1=1, O 3=1+2, H 2=2, Cl 2=2 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking pH 1 is weaker than pH 5',
        whyItHappens: 'Associating larger numbers with stronger acidity.',
        howToAvoid: 'On the pH scale, 7 is neutral; moving DOWN toward 0 increases acidity (H⁺), moving UP toward 14 increases basicity.',
      },
      {
        mistake: 'Thinking ½H₂O in CaSO₄·½H₂O means half a molecule exists alone',
        whyItHappens: 'Reading the formula literally without understanding crystal stoichiometry.',
        howToAvoid: 'CaSO₄·½H₂O means two formula units of CaSO₄ share one water molecule.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-sci-2-1',
        difficulty: 'basic',
        question: 'Why does distilled water not conduct electricity, whereas rain water does?',
        hint: 'Conduction in liquids requires mobile ions.',
        solution: 'Distilled water is pure H₂O with negligible ions. Rain water dissolves atmospheric gases such as CO₂ forming weak carbonic acid (H₂CO₃), which produces H⁺ and HCO₃⁻ ions that carry electric current.',
      },
      {
        id: 'pq-10-sci-2-2',
        difficulty: 'intermediate',
        question: 'Tooth enamel starts corroding when mouth pH falls below 5.5. Explain why and how toothpaste helps.',
        hint: 'Bacteria produce acids from food sugars.',
        solution: 'Bacteria in the mouth break down leftover sugars to produce acids, dropping mouth pH below 5.5 and corroding calcium hydroxyapatite enamel. Toothpastes are basic, so they neutralise excess acid and protect teeth.',
      },
      {
        id: 'pq-10-sci-2-3',
        difficulty: 'challenging',
        question: 'A baker forgot to add baking powder and only added baking soda (NaHCO₃) to cake batter. Why might the cake taste bitter, and how does baking powder avoid this?',
        hint: 'Look at the solid product formed when NaHCO₃ is heated alone.',
        solution: 'On heating, 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂. Sodium carbonate (Na₂CO₃) is alkaline and tastes bitter. Baking powder contains baking soda mixed with a mild edible acid (like tartaric acid) that neutralises Na₂CO₃ into a neutral salt.',
      },
    ],
    recap: [
      'Can I predict the products of Acid + Metal, Acid + Carbonate, and Acid + Base?',
      'Do I remember why dry HCl does not change dry litmus?',
      'Can I write the equations for chlor-alkali, baking soda heating, and Plaster of Paris?',
    ],
    verification: { source: 'NCERT Class 10 Science Ch. 2 core chemistry', status: 'verified-core' },
  },

  '10:science:metals and non-metals': {
    topicTitle: 'Properties, Reactivity Series, Ionic Bonding & Metallurgy',
    duration: '26 mins',
    description: 'Compare physical and chemical properties of metals and non-metals, explain ionic compound formation, and trace extraction of metals from ores.',
    objectives: [
      'Compare metals and non-metals (malleability, ductility, conductivity, and notable exceptions like mercury, graphite, sodium).',
      'Predict reactions of metals with oxygen, water, dilute acids, and salt solutions using the reactivity series.',
      'Draw electron-dot transfers for ionic compounds (NaCl, MgCl₂) and explain their properties.',
      'Outline extraction methods for low-, medium-, and high-reactivity metals (roasting, calcination, thermit, electrolysis).',
    ],
    prerequisites: [
      'Atomic number, valence electrons, and octet rule (Class 9).',
      'Single displacement reactions (Chapter 1).',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Amphoteric Oxides',
        formulaOrRule: 'Al₂O₃ and ZnO react with BOTH acids and bases to form salt and water',
        note: 'Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O; Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O.',
      },
      {
        label: 'Roasting vs Calcination',
        formulaOrRule: 'Roasting: Sulphide ore + O₂ (excess air) | Calcination: Carbonate ore (limited air)',
        note: 'Both convert ores into metal oxides before reduction.',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Reactivity Series & Reactions with Water/Acids',
        content: [
          'Reactivity order (high to low): K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au.',
          'K and Na react violently with cold water releasing H₂ that catches fire. Ca reacts less violently (bubbles lift Ca so it floats). Mg reacts with hot water. Al, Zn, Fe react only with steam. Cu, Ag, Au do not react with water or dilute HCl.',
          'With dilute HNO₃, most metals do NOT evolve H₂ because HNO₃ is a strong oxidising agent and oxidises H₂ to H₂O (except very dilute HNO₃ with Mg and Mn).',
        ],
      },
      {
        sectionTitle: '2. Ionic Compounds & Extraction by Reactivity',
        content: [
          'Metals lose valence electrons to form cations; non-metals gain electrons to form anions. Strong electrostatic attraction between opposite ions gives ionic solids high melting points, hardness/brittleness, solubility in water, and electrical conductivity ONLY when molten or dissolved in water (ions can move).',
          'Extraction: High-reactivity metals (Na, Mg, Al) are extracted by electrolytic reduction of molten chlorides/oxides. Medium-reactivity metals (Zn, Fe, Pb) are converted to oxides by roasting (sulphides) or calcination (carbonates) and reduced with carbon or aluminium (thermit). Low-reactivity metals (Hg, Cu) are reduced by heating their sulphide/oxide ores.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Identifying Extraction Method from Reactivity',
        problem: 'Ore A gives CO₂ on heating, while ore B gives SO₂ on heating. Name the thermal step needed to convert each to its metal oxide.',
        steps: [
          'Ore A releases CO₂ on heating, meaning A is a carbonate ore (MCO₃).',
          'Carbonate ores are converted to oxides by CALCINATION (heating strongly in limited air): MCO₃ → MO + CO₂.',
          'Ore B releases SO₂ on heating, meaning B is a sulphide ore (MS).',
          'Sulphide ores are converted to oxides by ROASTING (heating strongly in excess air): 2MS + 3O₂ → 2MO + 2SO₂.',
        ],
        answerCheck: 'Carbonate → CO₂ → Calcination; Sulphide → SO₂ → Roasting ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking solid NaCl conducts electricity',
        whyItHappens: 'Forgetting that ions in a crystal lattice are locked in fixed positions.',
        howToAvoid: 'Ionic compounds conduct ONLY in molten state or aqueous solution when ions are free to move.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-sci-3-1',
        difficulty: 'basic',
        question: 'Name one metal that is liquid at room temperature and one non-metal that conducts electricity.',
        hint: 'Think of thermometers and pencil leads.',
        solution: 'Mercury (Hg) is a metal that is liquid at room temperature; graphite (an allotrope of carbon) is a non-metal that conducts electricity.',
      },
      {
        id: 'pq-10-sci-3-2',
        difficulty: 'intermediate',
        question: 'Show the formation of MgCl₂ by electron transfer (Atomic numbers: Mg = 12, Cl = 17).',
        hint: 'Mg (2, 8, 2) loses 2 electrons; each Cl (2, 8, 7) accepts 1 electron.',
        solution: 'Mg → Mg²⁺ + 2e⁻. Two Cl atoms each accept 1 electron: 2Cl + 2e⁻ → 2Cl⁻. Electrostatic attraction between Mg²⁺ and two Cl⁻ ions forms the ionic compound MgCl₂.',
      },
      {
        id: 'pq-10-sci-3-3',
        difficulty: 'challenging',
        question: 'Why cannot carbon reduce Na₂O or Al₂O₃ to the respective metals?',
        hint: 'Compare the affinity of Na and Al for oxygen versus carbon.',
        solution: 'Sodium and aluminium are above carbon in affinity for oxygen; their oxides are very stable and cannot be reduced by carbon. They must be extracted by electrolytic reduction of their molten salts/oxides.',
      },
    ],
    recap: [
      'Can I explain why ionic solids conduct only when molten or aqueous?',
      'Do I know when to use roasting vs calcination vs electrolysis?',
    ],
    verification: { source: 'NCERT Class 10 Science Ch. 3 core chemistry', status: 'verified-core' },
  },

  '10:science:carbon and its compounds': {
    topicTitle: 'Covalent Bonding, Homologous Series, Ethanol, Ethanoic Acid & Soaps',
    duration: '28 mins',
    description: 'Explain carbon’s tetravalency and catenation, name functional groups, and compare reactions of ethanol, ethanoic acid, and soap micelles.',
    objectives: [
      'Explain why carbon forms covalent bonds instead of C⁴⁺ or C⁴⁻ ions.',
      'Identify alkanes, alkenes, alkynes, and common functional groups (−OH, −CHO, >C=O, −COOH, −Cl/−Br).',
      'Explain homologous series trends and structural isomers.',
      'Write equations for combustion, oxidation, addition, substitution, esterification, and saponification.',
    ],
    prerequisites: [
      'Electronic configuration of carbon (2, 4) and covalent sharing.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'General Formulae',
        formulaOrRule: 'Alkanes: CₙH₂ₙ₊₂ | Alkenes: CₙH₂ₙ | Alkynes: CₙH₂ₙ₋₂',
        note: 'Adjacent members of a homologous series differ by −CH₂− (14 u).',
      },
      {
        label: 'Esterification',
        formulaOrRule: 'CH₃COOH + C₂H₅OH --acid→ CH₃COOC₂H₅ (ethyl ethanoate) + H₂O',
        note: 'Sweet-smelling ester; reversed by NaOH (saponification).',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why Carbon Forms Millions of Compounds',
        content: [
          'Catenation: Carbon forms strong covalent bonds with other carbon atoms to make straight chains, branched chains, and rings.',
          'Tetravalency: With 4 valence electrons, carbon shares 4 pairs of electrons with H, O, N, S, Cl, etc. Because carbon’s nucleus is small, the shared electron pairs are held tightly, making C–C bonds very stable.',
        ],
      },
      {
        sectionTitle: '2. Key Reactions & Soap Micelles',
        content: [
          'Saturated hydrocarbons (alkanes) usually burn with a clean blue flame and undergo substitution (e.g., CH₄ + Cl₂ --sunlight→ CH₃Cl + HCl). Unsaturated hydrocarbons (alkenes/alkynes) undergo addition of H₂ with Ni/Pd catalyst (used in hydrogenating vegetable oils).',
          'Soaps are sodium/potassium salts of long-chain carboxylic acids. Each soap molecule has a hydrophilic (water-loving) ionic head and a hydrophobic (oil-loving) hydrocarbon tail. In water, tails trap oily dirt inside spherical micelles while ionic heads face outward, washing dirt away.',
          'In hard water (containing Ca²⁺ and Mg²⁺), soap forms insoluble scum; detergents (sulphonate/ammonium salts) do not form scum.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Identifying Unknown Carbon Compound from Reactions',
        problem: 'An organic compound A (C₂H₆O) reacts with sodium to evolve H₂ gas, and on heating with excess conc. H₂SO₄ at 443 K gives an unsaturated hydrocarbon B. Identify A and B.',
        steps: [
          'Formula C₂H₆O with sodium evolution of H₂ indicates an alcohol (−OH): ethanol, CH₃CH₂OH (A).',
          'Reaction with Na: 2CH₃CH₂OH + 2Na → 2CH₃CH₂ONa + H₂↑.',
          'Heating ethanol with excess conc. H₂SO₄ at 443 K dehydrates it to ethene (B): CH₃CH₂OH --conc. H₂SO₄, 443 K→ CH₂=CH₂ + H₂O.',
        ],
        answerCheck: 'B (CH₂=CH₂, C₂H₄) has a double bond and decolourises bromine water, confirming it is unsaturated ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Drawing an aldehyde group (−CHO) with a single bond to O instead of C=O',
        whyItHappens: 'Miscounting carbon’s 4 bonds.',
        howToAvoid: 'Always verify every carbon atom has exactly 4 covalent bonds total.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-sci-4-1',
        difficulty: 'basic',
        question: 'Write the molecular formula of the next two homologues after CH₃OH (methanol).',
        hint: 'Add −CH₂− each step.',
        solution: 'C₂H₅OH (ethanol) and C₃H₇OH (propanol).',
      },
      {
        id: 'pq-10-sci-4-2',
        difficulty: 'intermediate',
        question: 'How would you distinguish ethanol from ethanoic acid using sodium carbonate or litmus?',
        hint: 'Acids react with metal carbonates to evolve CO₂.',
        solution: 'Ethanoic acid turns blue litmus red and reacts with Na₂CO₃ (or NaHCO₃) to give brisk effervescence of CO₂, whereas ethanol is neutral to litmus and does not react with Na₂CO₃.',
      },
      {
        id: 'pq-10-sci-4-3',
        difficulty: 'challenging',
        question: 'Why are carbon-based compounds poor conductors of electricity and why do they have low melting points compared to ionic compounds?',
        hint: 'Consider bonding type and intermolecular forces.',
        solution: 'Covalent compounds share electrons and do not form free ions in solution or molten state, so they do not conduct electricity. Their molecules are held together by weak intermolecular forces, requiring little heat to separate, giving low melting/boiling points.',
      },
    ],
    recap: [
      'Can I name functional groups and check that every carbon has 4 bonds?',
      'Can I write balanced equations for ethanol oxidation, dehydration, and esterification?',
    ],
    verification: { source: 'NCERT Class 10 Science Ch. 4 core organic chemistry', status: 'verified-core' },
  },

  'top-10-sci-5-1': {
    topicTitle: 'Life Processes: Nutrition, Respiration, Transport & Excretion',
    duration: '28 mins',
    description: 'Trace how autotrophs and humans obtain energy, exchange gases, circulate nutrients, and excrete nitrogenous waste.',
    objectives: [
      'Explain autotrophic photosynthesis (6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O) and stomatal regulation.',
      'Trace human digestion enzymes (salivary amylase, pepsin, trypsin, lipase) and villi absorption.',
      'Compare aerobic vs anaerobic respiration pathways of pyruvate breakdown.',
      'Explain double circulation in the human heart and urine formation in a nephron.',
    ],
    prerequisites: [
      'Cell structure (chloroplasts, mitochondria) and diffusion.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Photosynthesis Equation',
        formulaOrRule: '6CO₂ + 12H₂O --(chlorophyll, sunlight)→ C₆H₁₂O₆ + 6O₂ + 6H₂O',
        note: 'Three events: light absorption, conversion to chemical energy + splitting of water, reduction of CO₂ to carbohydrates.',
      },
      {
        label: 'Three Pathways of Pyruvate (3-C)',
        formulaOrRule: 'Yeast (no O₂): Ethanol + CO₂ + 2 ATP | Muscle (lack O₂): Lactic acid + 2 ATP | Mitochondria (O₂): CO₂ + H₂O + ~38 ATP',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Nutrition & Respiration',
        content: [
          'In human digestion: salivary amylase breaks starch into simple sugars in the mouth; stomach HCl creates an acidic medium for pepsin (proteins) and kills germs; bile from the liver emulsifies large fat globules and makes chyme alkaline so pancreatic trypsin (proteins) and lipase (fats) work in the small intestine. Villi maximise surface area for absorption.',
          'Respiration breaks 6-carbon glucose into 3-carbon pyruvate in the cytoplasm. Only aerobic respiration in mitochondria completely oxidises pyruvate into CO₂ + H₂O, releasing much more energy than anaerobic pathways.',
        ],
      },
      {
        sectionTitle: '2. Double Circulation & Excretion',
        content: [
          'Humans have a 4-chambered heart keeping oxygenated (left side) and deoxygenated (right side) blood completely separate—essential for high energy demand in warm-blooded mammals.',
          'Blood passes through the heart TWICE per full circuit (pulmonary circulation to lungs + systemic circulation to body) = double circulation.',
          'In plants, xylem transports water/minerals upward (driven by root pressure and transpiration pull), whereas phloem translocates sugars bidirectionally using ATP.',
          'In kidneys, each nephron filters blood at Bowman’s capsule/glomerulus, selectively reabsorbs useful glucose, amino acids, salts, and water along the tubule, and passes urea-rich urine to the collecting duct.',
        ],
        calloutBox: {
          type: 'remember',
          title: 'Diagram tip',
          text: 'When sketching the nephron or heart, always show flow direction with arrows: Right atrium → Right ventricle → Lungs → Left atrium → Left ventricle → Body.',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Tracing Oxygenated Blood vs Deoxygenated Blood',
        problem: 'Explain why amphibians and reptiles tolerate a 3-chambered heart whereas birds and mammals need 4 chambers.',
        steps: [
          'Birds and mammals are warm-blooded (endothermic) and expend constant energy to maintain body temperature.',
          'That high metabolic rate requires maximum oxygen delivery to tissues.',
          'A complete septum dividing the heart into 4 chambers prevents oxygenated and deoxygenated blood from mixing, unlike a 3-chambered heart where some mixing occurs.',
        ],
        answerCheck: 'Left side carries only oxygenated blood; right side carries only deoxygenated blood ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing breathing (physical gas exchange) with cellular respiration',
        whyItHappens: 'Using "respiration" casually for inhaling/exhaling.',
        howToAvoid: 'State clearly: breathing is mechanical ventilation of lungs; cellular respiration oxidises food inside cells to release ATP.',
      },
      {
        mistake: 'Writing that arteries always carry oxygenated blood and veins always carry deoxygenated blood',
        whyItHappens: 'Forgetting the pulmonary vessels.',
        howToAvoid: 'Arteries carry blood AWAY from the heart (pulmonary artery carries deoxygenated blood to lungs); veins carry blood TOWARD the heart (pulmonary vein carries oxygenated blood from lungs).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-sci-5-1',
        difficulty: 'basic',
        question: 'What is the role of HCl in the human stomach?',
        hint: 'Think of enzyme activation and protection against microbes.',
        solution: 'HCl creates an acidic medium (pH ~1.5–2) needed for pepsin to digest proteins, and kills bacteria entering with food.',
      },
      {
        id: 'pq-10-sci-5-2',
        difficulty: 'intermediate',
        question: 'Why do muscle cramps occur during sudden vigorous exercise?',
        hint: 'Check what happens to pyruvate when oxygen supply lags behind demand.',
        solution: 'When oxygen is insufficient in muscle cells, pyruvate is converted anaerobically into lactic acid. Accumulation of lactic acid causes muscle cramps.',
      },
      {
        id: 'pq-10-sci-5-3',
        difficulty: 'challenging',
        question: 'Compare xylem and phloem transport in plants across direction, energy requirement, and tissue status.',
        hint: 'Xylem uses physical transpiration pull; phloem uses ATP.',
        solution: 'Xylem transports water and minerals unidirectionally (roots to leaves) through dead vessels/tracheids driven by transpiration pull and root pressure without ATP. Phloem translocates sucrose and amino acids bidirectionally through living sieve tubes + companion cells using ATP to create osmotic pressure.',
      },
    ],
    recap: [
      'Can I trace food, air, blood, and urine through their respective organ systems in sequence?',
      'Can I distinguish xylem vs phloem and aerobic vs anaerobic respiration?',
    ],
    verification: { source: 'NCERT Class 10 Science Ch. 5 core biology', status: 'verified-core' },
  },

  '10:science:control and coordination': {
    topicTitle: 'Nervous System, Reflex Arc, Brain & Plant/Animal Hormones',
    duration: '24 mins',
    description: 'Explain neuron impulse transmission, reflex arcs, human brain regions, plant tropisms, and endocrine hormones.',
    objectives: [
      'Trace an electrical-chemical nerve impulse across a neuron and synapse.',
      'Draw/trace a reflex arc pathway from receptor to effector.',
      'Match forebrain, midbrain, and hindbrain (cerebellum, pons, medulla) to their functions.',
      'Compare plant hormones (auxin, gibberellin, cytokinin, abscisic acid) and human endocrine glands.',
    ],
    prerequisites: [
      'Basic awareness of stimuli, sense organs, and cell communication.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Reflex Arc Sequence',
        formulaOrRule: 'Stimulus → Receptor → Sensory neuron → Spinal cord (relay neuron) → Motor neuron → Effector (muscle/gland)',
        note: 'Bypasses conscious thinking in the forebrain for speed; brain is notified simultaneously.',
      },
      {
        label: 'Key Plant Hormones',
        formulaOrRule: 'Growth promoters: Auxin, Gibberellin, Cytokinin | Growth inhibitor: Abscisic acid (ABA)',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Neurons, Synapses & Human Brain',
        content: [
          'Information enters at dendrites, travels as an electrical impulse down the axon to nerve endings, where chemicals (neurotransmitters) cross the tiny synapse gap to trigger an electrical impulse in the next neuron.',
          'Forebrain (cerebrum): thinking, memory, voluntary action, sensation, hunger centre. Hindbrain: Cerebellum coordinates posture, balance, and precision (e.g., riding a bicycle); Medulla controls involuntary actions like blood pressure, salivation, and vomiting.',
        ],
      },
      {
        sectionTitle: '2. Plant Coordination & Endocrine Feedback',
        content: [
          'Plants lack nerves. Mimosa pudica folds leaves via rapid water-turgor change (nastic, growth-independent). Tropisms (phototropism, geotropism, hydrotropism, chemotropism) are directional growth movements mediated by auxin diffusing to the shaded side of shoots, making shaded cells elongate faster so the stem bends toward light.',
          'Animal hormones (endocrine glands → blood): Thyroxine (thyroid; needs iodine), Growth hormone (pituitary), Insulin (pancreas; lowers blood sugar via negative feedback), Adrenaline (adrenal; fight-or-flight).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Feedback Mechanism for Blood Sugar',
        problem: 'How does the pancreas regulate blood sugar automatically after a meal?',
        steps: [
          'After a meal, blood glucose rises.',
          'Cells in the pancreas detect the elevated glucose and secrete more insulin into the blood.',
          'Insulin signals body cells and the liver to absorb glucose and store excess as glycogen, lowering blood sugar.',
          'As blood sugar returns to normal, insulin secretion decreases—this is negative feedback.',
        ],
        answerCheck: 'Rise in glucose → more insulin → glucose drops → less insulin ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing cerebrum (thinking/voluntary) with cerebellum (balance/posture)',
        whyItHappens: 'Similar-sounding Latin names.',
        howToAvoid: 'Remember: Cerebellum = Balance & Coordination; Medulla = Involuntary vitals; Cerebrum = Conscious thinking.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-sci-6-1',
        difficulty: 'basic',
        question: 'Which part of the brain maintains body posture and balance?',
        hint: 'It lies in the hindbrain.',
        solution: 'The cerebellum (hindbrain).',
      },
      {
        id: 'pq-10-sci-6-2',
        difficulty: 'intermediate',
        question: 'Why is the use of iodised salt advised?',
        hint: 'Iodine is needed by the thyroid gland.',
        solution: 'Iodine is essential for the thyroid gland to synthesise thyroxine, which regulates carbohydrate, protein, and fat metabolism. Iodine deficiency causes goitre (swollen neck).',
      },
      {
        id: 'pq-10-sci-6-3',
        difficulty: 'challenging',
        question: 'Explain how auxin causes a plant shoot to bend toward unilateral light.',
        hint: 'Compare auxin concentration on the illuminated vs shaded side.',
        solution: 'When light hits a shoot tip from one side, auxin diffuses toward the shaded side. Higher auxin concentration stimulates faster cell elongation on the shaded side than on the lit side, causing the shoot to bend toward the light.',
      },
    ],
    recap: [
      'Can I trace a reflex arc from receptor to effector?',
      'Can I distinguish cerebrum, cerebellum, and medulla?',
      'Do I know the roles of auxin, ABA, insulin, thyroxine, and adrenaline?',
    ],
    verification: { source: 'NCERT Class 10 Science Ch. 6 core biology', status: 'verified-core' },
  },

  '10:science:how do organisms reproduce?': {
    topicTitle: 'Asexual Modes, Flowering Plant Reproduction & Human Reproductive Health',
    duration: '26 mins',
    description: 'Understand DNA copying and variation, compare asexual reproduction methods, trace pollination/fertilisation in flowers, and learn human reproduction and contraception.',
    objectives: [
      'Explain why DNA copying and slight variations are important for species survival.',
      'Compare fission, fragmentation, regeneration, budding, vegetative propagation, and spore formation.',
      'Trace pollen germination, double/seed formation in angiosperms, and human fertilisation vs menstruation.',
      'Identify contraceptive categories (barrier, hormonal, IUCD, surgical) and STDs.',
    ],
    prerequisites: [
      'Mitosis vs meiosis (overview of diploid vs haploid cells).',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Flower Reproductive Parts',
        formulaOrRule: 'Stamen (male): Anther + Filament | Pistil/Carpel (female): Stigma + Style + Ovary (ovules)',
        note: 'Post-fertilisation: Ovule → Seed; Ovary → Fruit; Zygote → Embryo.',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Asexual vs Sexual Reproduction',
        content: [
          'Asexual reproduction involves a single parent with no gamete fusion: binary fission (Amoeba, Leishmania), multiple fission (Plasmodium), fragmentation (Spirogyra), regeneration (Planaria), budding (Hydra, Yeast), spore formation (Rhizopus), and vegetative propagation (Bryophyllum leaves, potato tubers, grafting).',
          'Sexual reproduction combines haploid gametes from two parents, restoring the diploid chromosome number in the zygote and generating genetic variation for long-term adaptation.',
        ],
      },
      {
        sectionTitle: '2. Flowering Plants & Human Reproduction',
        content: [
          'In flowers, pollination transfers pollen from anther to stigma (self or cross). A pollen tube grows down the style to the ovule, where fertilisation forms a zygote → embryo; the ovule develops a tough coat to become a seed, while the ovary ripens into a fruit.',
          'In humans: testes produce sperm (and testosterone); ovaries release eggs (and oestrogen/progesterone). Fertilisation occurs in the oviduct (fallopian tube). The embryo implants in the thick uterine lining and receives oxygen/nutrients via the placenta. If no fertilisation occurs, the lining sheds as menstruation.',
          'Contraception: barrier (condoms—also reduce STD transmission), oral pills (hormonal balance), Copper-T (IUCD), and surgical (vasectomy/tubectomy).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Regeneration Is Not the Same as Reproduction',
        problem: 'If a lizard regrows a lost tail, is that reproduction? Compare with Planaria.',
        steps: [
          'Regrowth of a lost body part (like a lizard’s tail) does not produce a new individual organism.',
          'In Planaria, if the body is cut into pieces, specialised cells proliferate to build complete new individuals from fragments.',
          'Even in Planaria, organisms do not wait to be cut in order to reproduce, though fragmenting creates new organisms.',
        ],
        answerCheck: 'Reproduction must produce new independent individuals, not merely repair a damaged part ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing pollination with fertilisation',
        whyItHappens: 'Treating pollen landing on the stigma as the fusion of gametes.',
        howToAvoid: 'Pollination is ONLY transfer of pollen to stigma; fertilisation is fusion of male and female gametes inside the ovule.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-sci-7-1',
        difficulty: 'basic',
        question: 'Which parts of a flower develop into (i) the seed and (ii) the fruit after fertilisation?',
        hint: 'The ovule sits inside the ovary.',
        solution: '(i) Ovule develops into the seed; (ii) Ovary develops into the fruit.',
      },
      {
        id: 'pq-10-sci-7-2',
        difficulty: 'intermediate',
        question: 'State two functions of the placenta during human pregnancy.',
        hint: 'Think of supply to the embryo and removal of wastes.',
        solution: 'The placenta transfers glucose and oxygen from the mother’s blood to the embryo, and removes metabolic wastes (like CO₂ and urea) from the embryo back into the mother’s blood.',
      },
      {
        id: 'pq-10-sci-7-3',
        difficulty: 'challenging',
        question: 'Why does DNA copying during reproduction produce slight variations, and why are they beneficial to a species?',
        hint: 'No biochemical copying reaction is 100% error-free.',
        solution: 'Biochemical DNA copying introduces minor inaccuracies, creating variations in the population. If the environment changes abruptly (e.g., temperature shift or disease), some individuals carrying helpful variants survive and keep the species going.',
      },
    ],
    recap: [
      'Can I name and give one organism for each asexual reproduction mode?',
      'Do I know the difference between pollination and fertilisation, and ovule vs ovary fates?',
    ],
    verification: { source: 'NCERT Class 10 Science Ch. 7 core biology', status: 'verified-core' },
  },

  '10:science:heredity': {
    topicTitle: 'Mendelian Inheritance & Sex Determination in Humans',
    duration: '22 mins',
    description: 'Apply Mendel’s laws of dominance, segregation, and independent assortment using Punnett squares, and explain human XX/XY sex determination.',
    objectives: [
      'Distinguish genotype vs phenotype and dominant vs recessive alleles.',
      'Work out F₁ and F₂ ratios for monohybrid (3:1 / 1:2:1) and dihybrid (9:3:3:1) crosses.',
      'Explain why traits are inherited independently in dihybrid crosses.',
      'Explain how sex chromosomes determine biological sex in humans (50% probability).',
    ],
    prerequisites: [
      'Sexual reproduction, gametes (haploid), and genes on chromosomes.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Monohybrid F₂ Ratios (TT × tt → Tt × Tt)',
        formulaOrRule: 'Phenotypic: 3 Tall : 1 Dwarf | Genotypic: 1 TT : 2 Tt : 1 tt',
      },
      {
        label: 'Dihybrid F₂ Ratio (RRYY × rryy)',
        formulaOrRule: 'Phenotypic: 9 Round-Yellow : 3 Round-Green : 3 Wrinkled-Yellow : 1 Wrinkled-Green',
        note: 'Shows independent assortment of seed shape and seed colour.',
      },
      {
        label: 'Human Sex Chromosomes',
        formulaOrRule: 'Female: XX (all ova carry X) | Male: XY (50% sperm carry X, 50% carry Y)',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Mendel’s Pea Experiments & Independent Assortment',
        content: [
          'Crossing pure tall (TT) and pure dwarf (tt) pea plants gives all tall F₁ plants (Tt), showing Tall (T) is dominant over dwarf (t). Selfing F₁ gives TT, Tt, Tt, tt in F₂: 3 tall : 1 dwarf.',
          'In a dihybrid cross (Round-Yellow RRYY × Wrinkled-Green rryy), F₁ plants are RrYy (all Round-Yellow). Selfing RrYy creates four gamete types (RY, Ry, rY, ry), yielding new combinations (Round-Green and Wrinkled-Yellow) in the 9:3:3:1 ratio—proving different traits assort independently.',
        ],
      },
      {
        sectionTitle: '2. Sex Determination in Humans',
        content: [
          'Humans have 23 pairs of chromosomes: 22 pairs of autosomes + 1 sex pair. Females are XX and produce only X-bearing eggs. Males are XY and produce half X-bearing and half Y-bearing sperm.',
          'Therefore, the father’s sperm determines whether the zygote becomes XX (female) or XY (male), with equal 50% probability each pregnancy.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Punnett Square for Monohybrid Cross',
        problem: 'If a pea plant with genotype Tt is crossed with tt, what percentage of offspring will be dwarf?',
        steps: [
          'Parent 1 (Tt) produces gametes: 50% T and 50% t.',
          'Parent 2 (tt) produces gametes: 100% t.',
          'Combine gametes: T × t → Tt (tall); t × t → tt (dwarf).',
          'Offspring ratio: 1 Tt : 1 tt = 50% tall, 50% dwarf.',
        ],
        answerCheck: 'Out of 2 equally likely outcomes (Tt, tt), 1 is dwarf = 50% ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing phenotypic ratio (3:1) with genotypic ratio (1:2:1)',
        whyItHappens: 'Forgetting that TT and Tt look identical (tall) even though their genotypes differ.',
        howToAvoid: 'Write phenotypes ("Tall : Dwarf") separately from genotypes ("TT : Tt : tt").',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-sci-8-1',
        difficulty: 'basic',
        question: 'In a monohybrid cross between pure tall (TT) and pure dwarf (tt) pea plants, what is the genotype and phenotype of all F₁ plants?',
        hint: 'Each parent contributes one allele.',
        solution: 'Genotype: Tt (heterozygous). Phenotype: All Tall, because T is dominant over t.',
      },
      {
        id: 'pq-10-sci-8-2',
        difficulty: 'intermediate',
        question: 'Why did Mendel observe Round-Green and Wrinkled-Yellow seeds in the F₂ generation when he started with only Round-Yellow and Wrinkled-Green parents?',
        hint: 'Think of how alleles of different genes pass into gametes.',
        solution: 'Genes for seed shape (R/r) and seed colour (Y/y) are inherited independently (Law of Independent Assortment), producing gametes Ry and rY that recombine into new phenotypes.',
      },
      {
        id: 'pq-10-sci-8-3',
        difficulty: 'challenging',
        question: 'A man with blood group A marries a woman with blood group O and their daughter has blood group O. Is this information enough to tell which allele (A or O) is dominant? Why?',
        hint: 'Consider what the father’s genotype must be if the daughter is O (ii).',
        solution: 'Not by itself from this single family without knowing ABO rules, though if the father is heterozygous I^A i and the mother is ii, the daughter can inherit i from both to be ii (O). If I^A were recessive, the daughter could still only get i from an ii mother; wait—if O were dominant, an A father could not carry a dominant O without showing O! Thus, A (I^A) must be dominant over O (i) for an A-phenotype parent to pass an O allele to an O child.',
      },
    ],
    recap: [
      'Can I draw Punnett squares for monohybrid and dihybrid crosses?',
      'Can I explain why the father’s gamete (X or Y) determines a baby’s biological sex?',
    ],
    verification: { source: 'NCERT Class 10 Science Ch. 8 core genetics', status: 'verified-core' },
  },

  'top-10-sci-9-1': {
    topicTitle: 'Reflection, Refraction, Mirror & Lens Formulae',
    duration: '30 mins',
    description: 'Master spherical mirror and lens ray diagrams, New Cartesian sign convention, mirror/lens formulae, magnification, Snell’s law, and lens power.',
    objectives: [
      'Draw image-formation ray diagrams for concave/convex mirrors and convex/concave lenses.',
      'Apply the New Cartesian sign convention consistently to u, v, f, and magnification m.',
      'Solve numerical problems using mirror formula (1/v + 1/u = 1/f), lens formula (1/v − 1/u = 1/f), Snell’s law, and power P = 1/f (m).',
    ],
    prerequisites: [
      'Laws of reflection (∠i = ∠r) and plane mirror virtual image properties.',
      'Adding fractions and handling negative signs.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Mirror Formula & Magnification',
        formulaOrRule: '1/v + 1/u = 1/f  |  m = h′/h = −v/u',
        note: 'f = R/2; Concave mirror f < 0; Convex mirror f > 0; u is always negative.',
      },
      {
        label: 'Lens Formula & Magnification',
        formulaOrRule: '1/v − 1/u = 1/f  |  m = h′/h = v/u',
        note: 'Convex lens f > 0; Concave lens f < 0.',
      },
      {
        label: 'Refractive Index & Lens Power',
        formulaOrRule: 'n = c / v = sin i / sin r (Snell’s law)  |  P = 1 / f (in metres), unit: dioptre (D)',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Sign Convention (Never Guess Signs)',
        content: [
          'Place the object on the LEFT of the mirror or lens, so incident light travels left-to-right (+x direction).',
          'Measure all distances from the pole (mirror) or optical centre (lens): distances against incident light (left) are NEGATIVE (so u < 0 always); distances along incident light (right) are POSITIVE.',
          'Heights upward (+y) are positive; inverted downward heights (−y) are negative. Therefore, a REAL inverted image has m < 0, and a VIRTUAL erect image has m > 0.',
        ],
        calloutBox: {
          type: 'warning',
          title: 'Watch the minus sign difference!',
          text: 'Mirror formula has PLUS (1/v + 1/u = 1/f) and m = −v/u. Lens formula has MINUS (1/v − 1/u = 1/f) and m = +v/u.',
        },
      },
      {
        sectionTitle: '2. Refraction & Snell’s Law',
        content: [
          'When light travels from a rarer medium (air) to a denser medium (glass/water), it slows down and bends TOWARD the normal (i > r). From denser to rarer, it speeds up and bends AWAY from the normal (i < r).',
          'Power of a convex lens is positive (+D) and concave lens is negative (−D). Always convert focal length to METRES before computing P = 1/f.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Concave Mirror Numerical with Sign Check',
        problem: 'An object 4 cm tall is placed 25 cm in front of a concave mirror of focal length 15 cm. Find the image position, nature, and height.',
        steps: [
          'Apply sign convention: u = −25 cm, f = −15 cm (concave mirror), h = +4 cm.',
          'Use mirror formula: 1/v + 1/u = 1/f ⇒ 1/v = 1/f − 1/u = 1/(−15) − 1/(−25) = −1/15 + 1/25.',
          'Common denominator 75: (−5 + 3) / 75 = −2 / 75 ⇒ v = −37.5 cm (in front of the mirror, so REAL).',
          'Magnification m = −v / u = −(−37.5) / (−25) = −1.5.',
          'Image height h′ = m × h = −1.5 × 4 = −6 cm (inverted and enlarged).',
        ],
        answerCheck: 'Object at −25 cm is between F (−15 cm) and C (−30 cm), so ray diagrams predict a real, inverted, enlarged image beyond C (|v| = 37.5 > 30) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using +15 cm as focal length for a concave mirror or concave lens',
        whyItHappens: 'Forgetting to assign signs before plugging into 1/v ± 1/u = 1/f.',
        howToAvoid: 'Write a "Given with Signs" list first: Concave → f < 0, Convex → f > 0, Object → u < 0.',
      },
      {
        mistake: 'Calculating lens power P = 1/f with f in centimetres',
        whyItHappens: 'Giving P = 1/20 = 0.05 D instead of 1/0.20 = 5 D.',
        howToAvoid: 'Divide f(cm) by 100 first, or compute P = 100 / f(cm).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-sci-9-1',
        difficulty: 'basic',
        question: 'Find the power of a concave lens of focal length 2 m.',
        hint: 'Concave lens has a negative focal length.',
        solution: 'f = −2 m. P = 1 / (−2) = −0.5 D.',
      },
      {
        id: 'pq-10-sci-9-2',
        difficulty: 'intermediate',
        question: 'Light enters from air into glass having refractive index 1.50. What is the speed of light in the glass? (c = 3 × 10⁸ m/s)',
        hint: 'n = c / v.',
        solution: 'v = c / n = (3 × 10⁸) / 1.50 = 2 × 10⁸ m/s.',
      },
      {
        id: 'pq-10-sci-9-3',
        difficulty: 'challenging',
        question: 'A convex lens forms a real and inverted image of a needle at a distance of 50 cm from it. Where is the needle placed in front of the convex lens if the image size equals the object size? Also find the power of the lens.',
        hint: 'Same-size real inverted image means m = −1, so v = −u = 2f.',
        solution: 'Since image is real, inverted, and equal in size, m = −1 ⇒ v/u = −1 ⇒ u = −v = −50 cm (object is at 2F₁, 50 cm in front). Using 1/v − 1/u = 1/f: 1/50 − 1/(−50) = 2/50 = 1/25 ⇒ f = +25 cm = +0.25 m. Power P = 1 / 0.25 = +4.0 D.',
      },
    ],
    recap: [
      'Can I state all signs for concave/convex mirrors and lenses without guessing?',
      'Do I keep mirror (1/v + 1/u, m = −v/u) distinct from lens (1/v − 1/u, m = +v/u)?',
    ],
    verification: { source: 'NCERT Class 10 Science Ch. 9 core optics', status: 'verified-core' },
  },

  '10:science:the human eye and the colourful world': {
    topicTitle: 'Eye Accommodation, Vision Defects, Dispersion & Atmospheric Scattering',
    duration: '22 mins',
    description: 'Explain power of accommodation, correct myopia/hypermetropia/presbyopia with lenses, and account for rainbows, twinkling stars, and sky colour.',
    objectives: [
      'Describe how ciliary muscles adjust focal length of the eye lens (near point 25 cm, far point ∞).',
      'Diagnose and correct myopia, hypermetropia, and presbyopia.',
      'Explain prism dispersion, rainbow formation, atmospheric refraction, and Tyndall scattering.',
    ],
    prerequisites: [
      'Refraction through glass slabs and lenses; converging vs diverging lenses.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Normal Eye Range',
        formulaOrRule: 'Near point = 25 cm | Far point = Infinity (∞)',
      },
      {
        label: 'Correction Lenses',
        formulaOrRule: 'Myopia (nearsightedness): Concave (−D) | Hypermetropia (farsightedness): Convex (+D)',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Accommodation & Defects of Vision',
        content: [
          'Ciliary muscles relax to make the eye lens thin (longer focal length) for distant objects, and contract to thicken the lens (shorter focal length) for nearby objects.',
          'Myopia (short-sightedness): distant objects focus IN FRONT of the retina (eyeball too long or lens too curved). Corrected with a concave lens that diverges rays so they reach the retina.',
          'Hypermetropia (long-sightedness): nearby objects focus BEHIND the retina (focal length too long or eyeball too short). Corrected with a convex lens. Presbyopia occurs in ageing eyes due to weakened ciliary muscles and stiffened lens (often needing bifocal lenses).',
        ],
      },
      {
        sectionTitle: '2. Dispersion, Refraction & Scattering',
        content: [
          'White light splits in a glass prism (VIBGYOR) because different wavelengths travel at slightly different speeds in glass—violet bends most, red bends least. Rainbows form via refraction, dispersion, internal reflection, and refraction in water droplets.',
          'Stars twinkle due to changing atmospheric refraction of point-like starlight; planets appear as extended discs whose variations average out.',
          'Rayleigh/fine-particle scattering scatters shorter blue wavelengths strongly, making clear daytime skies blue, while danger signals use red (longest visible wavelength, least scattered by fog/smoke).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Corrective Lens Power for Myopia',
        problem: 'The far point of a myopic person is 80 cm in front of the eye. What is the nature and power of the lens required to see distant objects clearly?',
        steps: [
          'To see a distant object (u = −∞) clearly, the corrective lens must form its virtual image at the person’s far point (v = −80 cm).',
          'Use lens formula: 1/f = 1/v − 1/u = 1/(−80) − 1/(−∞) = −1/80 − 0 = −1/80.',
          'Thus f = −80 cm = −0.80 m (negative → concave lens).',
          'Power P = 1 / (−0.80) = −1.25 D.',
        ],
        answerCheck: 'A myopic eye needs a diverging (negative) lens; f = −0.8 m gives P = −1.25 D ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Swapping concave and convex lenses for myopia and hypermetropia',
        whyItHappens: 'Memorising without picturing where the rays focus.',
        howToAvoid: 'In myopia, rays converge TOO SOON (in front of retina) → diverge them with a concave lens. In hypermetropia, they converge TOO LATE (behind retina) → converge more with a convex lens.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-sci-10-1',
        difficulty: 'basic',
        question: 'Why does the sky appear dark instead of blue to an astronaut in space?',
        hint: 'What causes blue light to spread across the sky on Earth?',
        solution: 'In outer space there is no atmosphere to scatter sunlight, so no scattered blue light enters the astronaut’s eyes and the sky looks black.',
      },
      {
        id: 'pq-10-sci-10-2',
        difficulty: 'intermediate',
        question: 'Why do stars twinkle while planets do not?',
        hint: 'Compare their apparent angular sizes as seen from Earth.',
        solution: 'Stars act as point sources of light, so fluctuating atmospheric refractive indices continually shift their apparent position and brightness. Planets are much closer and act as extended collections of many point sources whose fluctuations average to zero.',
      },
      {
        id: 'pq-10-sci-10-3',
        difficulty: 'challenging',
        question: 'The near point of a hypermetropic eye is 1 m. What is the power of the lens required to read a book at 25 cm?',
        hint: 'Set u = −25 cm and v = −100 cm in the lens formula.',
        solution: '1/f = 1/v − 1/u = 1/(−100) − 1/(−25) = −1/100 + 4/100 = +3/100 ⇒ f = +100/3 cm = +1/3 m. Power P = 1 / (1/3) = +3.0 D (convex lens).',
      },
    ],
    recap: [
      'Can I solve corrective lens power questions for both myopia (u = −∞) and hypermetropia (u = −25 cm)?',
      'Can I distinguish prism dispersion, atmospheric refraction, and scattering?',
    ],
    verification: { source: 'NCERT Class 10 Science Ch. 10 core optics', status: 'verified-core' },
  },

  '10:science:electricity': {
    topicTitle: 'Ohm’s Law, Resistance, Series/Parallel Circuits & Electric Power',
    duration: '28 mins',
    description: 'Relate charge, current, potential difference, resistance, resistivity, series/parallel combinations, Joule’s heating, and electrical energy.',
    objectives: [
      'Calculate current I = Q/t and potential difference V = W/Q with proper SI units.',
      'Apply Ohm’s law V = IR and resistivity R = ρl/A.',
      'Find equivalent resistance, branch currents, and voltage drops in series and parallel circuits.',
      'Calculate electrical power (P = VI = I²R = V²/R), heat (H = I²Rt), and commercial units (kWh).',
    ],
    prerequisites: [
      'Rearranging linear equations and adding fractions (1/R₁ + 1/R₂).',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Current, Potential & Ohm’s Law',
        formulaOrRule: 'I = Q/t (A) | V = W/Q (V) | V = IR (Ω) | R = ρ(l/A)',
        note: '1 A = 1 C/s; 1 V = 1 J/C; e = 1.6 × 10⁻¹⁹ C.',
      },
      {
        label: 'Series vs Parallel Resistance',
        formulaOrRule: 'Series: Rₛ = R₁ + R₂ + ... (same I) | Parallel: 1/Rₚ = 1/R₁ + 1/R₂ + ... (same V)',
      },
      {
        label: 'Heating & Electric Power',
        formulaOrRule: 'H = I²Rt = VIt | P = VI = I²R = V²/R | 1 kWh = 3.6 × 10⁶ J',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Series vs Parallel Circuits',
        content: [
          'In series: same current I flows through every resistor; voltages add (V = V₁ + V₂); equivalent resistance is larger than any single resistor.',
          'In parallel: same potential difference V sits across every branch; branch currents add (I = I₁ + I₂); equivalent resistance Rₚ is SMALLER than the smallest individual resistor. Household wiring uses parallel circuits so appliances get full 220 V and operate independently.',
        ],
      },
      {
        sectionTitle: '2. Resistivity & Heating Effect',
        content: [
          'Resistivity ρ (unit: Ω·m) depends ONLY on the material and temperature—stretching a wire changes length l and area A (making R change), NOT ρ!',
          'If a wire of length l is stretched to double its length (2l) at constant volume, its area halves (A/2), so R becomes ρ(2l)/(A/2) = 4R.',
        ],
        calloutBox: {
          type: 'warning',
          title: 'Do not forget to invert 1/Rₚ!',
          text: 'After computing 1/Rₚ = 1/2 + 1/3 = 5/6, remember Rₚ = 6/5 = 1.2 Ω, NOT 5/6 Ω!',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Parallel-Series Network & Power Check',
        problem: 'Two resistors 4 Ω and 12 Ω are connected in parallel, and this combination is connected in series with a 3 Ω resistor across a 12 V battery. Find total current and power dissipated.',
        steps: [
          'Parallel pair: 1/Rₚ = 1/4 + 1/12 = 3/12 + 1/12 = 4/12 = 1/3 ⇒ Rₚ = 3 Ω.',
          'Total resistance in series with 3 Ω: R_total = 3 + 3 = 6 Ω.',
          'Total current I = V / R_total = 12 / 6 = 2 A.',
          'Power P = V × I = 12 × 2 = 24 W.',
        ],
        answerCheck: 'P = I²R_total = 2² × 6 = 24 W ✓, and P = V²/R_total = 144/6 = 24 W ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to take the reciprocal of 1/Rₚ',
        whyItHappens: 'Stopping right after adding the fractions.',
        howToAvoid: 'Write "⇒ Rₚ = ..." on the very next line and check that Rₚ < smallest branch resistor.',
      },
      {
        mistake: 'Multiplying Watts × hours directly without converting to kW for kWh',
        whyItHappens: 'Reporting Wh as kWh (off by 1000).',
        howToAvoid: 'Divide Watt-hours by 1000 to get kWh (units).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-sci-11-1',
        difficulty: 'basic',
        question: 'A current of 0.5 A is drawn by a filament of an electric bulb for 10 minutes. Find the amount of electric charge that flows through the circuit.',
        hint: 'Convert 10 minutes to seconds first: t = 10 × 60 = 600 s.',
        solution: 'Q = I × t = 0.5 × 600 = 300 C.',
      },
      {
        id: 'pq-10-sci-11-2',
        difficulty: 'intermediate',
        question: 'A wire of given material having length l and area of cross-section A has a resistance of 4 Ω. What would be the resistance of another wire of the same material having length l/2 and area 2A?',
        hint: 'Use R = ρl/A with the same ρ.',
        solution: 'R′ = ρ(l/2)/(2A) = (1/4)(ρl/A) = (1/4) × 4 Ω = 1 Ω.',
      },
      {
        id: 'pq-10-sci-11-3',
        difficulty: 'challenging',
        question: 'An electric refrigerator rated 400 W operates 8 hours/day. What is the cost of the energy to operate it for 30 days at ₹3.00 per kWh?',
        hint: 'Convert 400 W to 0.4 kW, multiply by total hours, then multiply by ₹3.00.',
        solution: 'Total energy = 0.4 kW × (8 × 30) h = 0.4 × 240 = 96 kWh. Cost = 96 × 3 = ₹288.',
      },
    ],
    recap: [
      'Can I solve combined series-parallel circuits and check total power with P = VI = I²R = V²/R?',
      'Do I convert time to seconds for Q = It / H = I²Rt, and power to kW for kWh?',
    ],
    verification: { source: 'NCERT Class 10 Science Ch. 11 core electricity', status: 'verified-core' },
  },

  '10:science:magnetic effects of electric current': {
    topicTitle: 'Magnetic Fields, Right-Hand Rules & Domestic Electric Circuits',
    duration: '24 mins',
    description: 'Understand magnetic field lines around straight conductors and solenoids, force on a current-carrying conductor (Fleming’s Left-Hand Rule), and household circuit safety.',
    objectives: [
      'Describe properties of magnetic field lines (closed loops, never intersect, spacing shows strength).',
      'Apply the Right-Hand Thumb Rule to straight wires and circular loops, and describe a solenoid’s field.',
      'Use Fleming’s Left-Hand Rule to find the force direction on a current-carrying wire in a magnetic field.',
      'Explain domestic wiring (live, neutral, earth wires), overloading, short-circuiting, and fuses.',
    ],
    prerequisites: [
      'Electric current direction (conventional current + to −) and basic bar magnet poles.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Right-Hand Thumb Rule',
        formulaOrRule: 'Thumb = Current (I) → Curled fingers = Magnetic field direction (B)',
      },
      {
        label: 'Fleming’s Left-Hand Rule',
        formulaOrRule: 'Thumb = Force/Motion (F) | Forefinger = Magnetic Field (B) | Centre finger = Current (I)',
        note: 'All three mutually perpendicular; remember FBI (Force–B field–I current).',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Electromagnetism & Rules of Direction',
        content: [
          'Magnetic field lines emerge from North and enter South outside a magnet, continuing from South to North inside to form closed loops. Two field lines NEVER intersect, because at any point a compass needle can point in only one unique direction.',
          'A solenoid (coil of many circular turns) produces a uniform magnetic field inside it, behaving like a bar magnet. Inserting soft iron inside creates an electromagnet.',
          'Force on a current-carrying conductor in a magnetic field is maximum when current is perpendicular to the field and zero when parallel. Remember: conventional current is opposite to electron flow.',
        ],
      },
      {
        sectionTitle: '2. Domestic Circuits & Safety',
        content: [
          'Indian mains supply operates at 220 V, 50 Hz AC: Live wire (red/brown insulation), Neutral wire (black/blue), and Earth wire (green).',
          'Earthing connects metallic appliance bodies to the ground, providing a low-resistance path so any leakage current trips the fuse instead of shocking the user.',
          'Short-circuiting occurs when live and neutral touch directly (resistance drops near zero, current spikes). A fuse (or MCB) melts/trips to break the circuit before fire starts.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Applying Fleming’s Left-Hand Rule to Electron Beam',
        problem: 'A horizontal power line carries current east to west. What is the direction of magnetic field directly below it? Also, if an electron enters vertically downward into a magnetic field pointing north, which way is it deflected?',
        steps: [
          'Part 1 (Right-Hand Thumb Rule): Point right thumb West (current). Below the wire, curled fingers point South.',
          'Part 2: An electron moving downward means CONVENTIONAL CURRENT (I) points UPWARD.',
          'Apply Fleming’s Left-Hand Rule: Forefinger North (B), Centre finger Upward (I) → Thumb points West.',
        ],
        answerCheck: 'Negative charge reverses current direction relative to particle motion; thumb points West ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using particle velocity instead of conventional current for electrons/alpha particles',
        whyItHappens: 'Forgetting electrons carry negative charge.',
        howToAvoid: 'For positively charged protons/alpha particles, I is along motion; for electrons, reverse I opposite to motion before using Fleming’s Left-Hand Rule.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-sci-12-1',
        difficulty: 'basic',
        question: 'Why don’t two magnetic field lines ever intersect each other?',
        hint: 'Think about what a compass needle would do at an intersection.',
        solution: 'If two magnetic field lines intersected, a compass needle placed at the intersection would have to point in two different directions at once, which is impossible.',
      },
      {
        id: 'pq-10-sci-12-2',
        difficulty: 'intermediate',
        question: 'How does the magnetic field inside a current-carrying solenoid behave, and how can you increase its strength?',
        hint: 'Consider field uniformity, current, turns, and core material.',
        solution: 'Inside a solenoid, the field lines are parallel and straight, meaning the magnetic field is uniform. Strength increases by increasing current, increasing turns per unit length, or inserting a soft iron core.',
      },
      {
        id: 'pq-10-sci-12-3',
        difficulty: 'challenging',
        question: 'Explain the difference between overloading and short-circuiting, and why a fuse is always connected in the live wire in series.',
        hint: 'If the fuse were in the neutral wire, the appliance would remain live even after the fuse blew.',
        solution: 'Overloading happens when too many high-power appliances draw more current than the wire/socket rating; short-circuiting happens when bare live and neutral wires touch directly. A fuse is placed in series on the live wire so that when excessive current melts the fuse, the appliance is completely disconnected from the high-voltage live supply.',
      },
    ],
    recap: [
      'Can I use the Right-Hand Thumb Rule and Fleming’s Left-Hand Rule (with electron sign check)?',
      'Can I explain the roles of live, neutral, earth wires, and a fuse?',
    ],
    verification: { source: 'NCERT Class 10 Science Ch. 12 core electromagnetism', status: 'verified-core' },
  },

  '10:science:our environment': {
    topicTitle: 'Ecosystems, Food Chains, 10% Energy Law & Ozone Depletion',
    duration: '18 mins',
    description: 'Explain biotic/abiotic ecosystem components, 10% energy transfer across trophic levels, biological magnification, and ozone/waste management.',
    objectives: [
      'Distinguish producers, consumers, and decomposers in an ecosystem.',
      'Calculate energy available across trophic levels using Lindeman’s 10% law.',
      'Explain biological magnification of non-biodegradable pesticides (like DDT) along food chains.',
      'Explain stratospheric ozone formation, CFC depletion, and biodegradable vs non-biodegradable waste.',
    ],
    prerequisites: [
      'Photosynthesis by plants and basic food web terminology.',
    ],
    keyFormulasOrConcepts: [
      {
        label: '10% Energy Law',
        formulaOrRule: 'Only ~10% of energy at one trophic level passes to the next higher level',
        note: 'Green plants capture ~1% of incident sunlight; energy flow is unidirectional.',
      },
      {
        label: 'Stratospheric Ozone',
        formulaOrRule: 'O₂ --UV→ O + O;  O + O₂ → O₃ (shields Earth from harmful UV radiation)',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Food Chains, Energy Loss & Biomagnification',
        content: [
          'Because ~90% of energy is lost at every trophic step (respiration, heat, digestion, growth), food chains rarely exceed 3 or 4 steps.',
          'Unlike energy—which decreases upward—non-biodegradable chemicals (pesticides) cannot be broken down or excreted easily, so their concentration INCREASES at each trophic level (biological magnification), hitting top carnivores and humans hardest.',
        ],
      },
      {
        sectionTitle: '2. Ozone Layer & Waste Management',
        content: [
          'In the upper atmosphere, O₃ absorbs damaging UV rays that cause skin cancer and cataracts. Chlorofluorocarbons (CFCs) used in older refrigerators and aerosols damaged the ozone layer, leading to the 1987 Montreal Protocol phase-out.',
          'Separating biodegradable (vegetable peels, paper) from non-biodegradable waste (plastics, metals) enables composting and recycling.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Applying the 10% Law & 1% Solar Capture',
        problem: 'In the food chain Grass → Grasshopper → Frog → Snake, if 20,000 J of solar energy falls on the grass, how much energy reaches the snake?',
        steps: [
          'Green plants capture ~1% of solar energy: 1% of 20,000 J = 200 J in Grass.',
          'Grasshopper gets 10% of 200 J = 20 J.',
          'Frog gets 10% of 20 J = 2 J.',
          'Snake gets 10% of 2 J = 0.2 J.',
        ],
        answerCheck: '200 → 20 → 2 → 0.2 J (each step divides by 10 after the 1% plant capture) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Applying 10% instead of 1% to sunlight falling on plants',
        whyItHappens: 'Mixing up solar capture (1%) with trophic-to-trophic transfer (10%).',
        howToAvoid: 'Use 1% for Sun → Plant, and 10% for Plant → Herbivore → Carnivore.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-sci-13-1',
        difficulty: 'basic',
        question: 'If 5,000 J of energy is available at the producer (plant) level, how much energy will be available to the secondary consumer?',
        hint: 'Producer → Primary consumer (10%) → Secondary consumer (10%).',
        solution: 'Primary consumer = 10% of 5,000 = 500 J. Secondary consumer = 10% of 500 = 50 J.',
      },
      {
        id: 'pq-10-sci-13-2',
        difficulty: 'intermediate',
        question: 'What is the role of decomposers in an ecosystem, and what would happen without them?',
        hint: 'Think of dead organic matter and nutrient recycling.',
        solution: 'Decomposers (bacteria and fungi) break down dead remains and waste into simple inorganic nutrients that return to the soil for plants. Without them, waste would pile up and mineral nutrient cycles would halt.',
      },
      {
        id: 'pq-10-sci-13-3',
        difficulty: 'challenging',
        question: 'Why does biological magnification affect organisms at the top of a food chain most severely, and why does energy flow only in one direction?',
        hint: 'Contrast persistent toxins with heat-dissipating energy.',
        solution: 'Non-biodegradable chemicals accumulate in body tissues across all eaten prey, multiplying concentration at higher levels. Energy is unidirectional because energy lost as heat at each trophic level cannot be recaptured by plants or passed backward down the chain.',
      },
    ],
    recap: [
      'Can I distinguish 1% solar capture from 10% trophic transfer?',
      'Can I explain why energy decreases up a food chain while toxic magnification increases?',
    ],
    verification: { source: 'NCERT Class 10 Science Ch. 13 core ecology', status: 'verified-core' },
  },
};
