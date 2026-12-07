import type { ChapterLessonMap } from './types';

export const CLASS_8_SCIENCE_LESSONS: ChapterLessonMap = {
  'top-8-sci-1-1': {
    topicTitle: 'Crop Production & Management: Seven Agricultural Practices',
    duration: '20 mins',
    description: 'Compare Kharif and Rabi crops and follow the seven sequential farming steps from soil preparation to safe grain storage.',
    objectives: [
      'Distinguish Kharif (rainy season: June–Sept) from Rabi (winter season: Oct–Mar) crops with examples.',
      'Follow the seven agricultural practices in order: soil preparation, sowing, adding manure/fertilisers, irrigation, weeding, harvesting, and storage.',
      'Compare manure vs chemical fertilisers and traditional vs modern irrigation (sprinkler, drip).',
    ],
    prerequisites: ['Basic plant growth needs: sunlight, water, soil minerals.'],
    keyFormulasOrConcepts: [
      { label: 'Two Main Cropping Seasons', formulaOrRule: 'Kharif (monsoon): Paddy, maize, soyabean, groundnut, cotton | Rabi (winter): Wheat, gram, pea, mustard, linseed' },
      { label: 'Modern Water-Saving Irrigation', formulaOrRule: 'Sprinkler (uneven sandy land) | Drip system (drop-by-drop at roots—minimal evaporation waste)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. From Ploughing to Safe Storage',
        content: [
          'Tilling/ploughing loosens soil so roots breathe and earthworms/microbes thrive. Healthy seeds sink in water while damaged hollow seeds float. Seed drills sow uniformly at proper depth and spacing.',
          'Manure is organic decomposed waste improving soil texture and water holding without polluting water; fertilisers (urea, NPK) supply concentrated nutrients yet overuse harms soil fertility. Drip irrigation saves scarce water for orchards and gardens.',
          'Weeds compete for water, nutrients, and light and are removed manually (khurpi) or with weedicides (2,4-D) before flowering. Harvested grains must be sun-dried before storing in jute bags/silos with dried neem leaves or chemical protection against moisture, rats, and fungi.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Paddy Cannot Grow in Winter Rabi Season',
        problem: 'Explain what would happen if a farmer sowed paddy in winter instead of the rainy season.',
        steps: [
          'Paddy requires standing water and warm humid conditions during growth.',
          'Dry, cool winter weather cannot naturally supply enough water, causing poor germination and stunted yield.',
        ],
        answerCheck: 'Connects paddy’s high water requirement to Kharif monsoon season ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing Kharif (monsoon) and Rabi (winter) crops',
        whyItHappens: 'Mixing up seasonal examples.',
        howToAvoid: 'Remember Paddy = Kharif (needs heavy monsoon rain); Wheat = Rabi (cool winter crop).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-1-1',
        difficulty: 'basic',
        question: 'Give two examples each of Kharif and Rabi crops.',
        hint: 'Monsoon vs winter staples.',
        solution: 'Kharif: Paddy and maize (also soyabean, cotton). Rabi: Wheat and gram (also mustard, pea).',
      },
      {
        id: 'pq-8-sci-1-2',
        difficulty: 'intermediate',
        question: 'Why must freshly harvested wheat grains be thoroughly sun-dried before storage?',
        hint: 'Consider moisture, insects, and fungi.',
        solution: 'Fresh grains contain high moisture that encourages attack by fungi, bacteria, and insect pests, spoiling food and ruining germination.',
      },
      {
        id: 'pq-8-sci-1-3',
        difficulty: 'challenging',
        question: 'Compare organic manure and chemical fertilisers across soil texture, nutrient concentration, and water retention.',
        hint: 'Humus vs concentrated NPK.',
        solution: 'Manure adds humus, improves soil texture, supports friendly microbes, and boosts water retention though nutrients are lower per kg. Fertilisers provide concentrated N/P/K rapidly yet add no humus and cause water pollution if overused.',
      },
    ],
    recap: ['Can I list all 7 farming practices in order and explain drip vs sprinkler irrigation?'],
    verification: { source: 'NCERT Class 8 Science Ch. 1 core agriculture', status: 'verified-core' },
  },

  '8:science:microorganisms: friend and foe': {
    topicTitle: 'Useful & Harmful Microbes, Nitrogen Cycle & Food Preservation',
    duration: '22 mins',
    description: 'Classify bacteria, fungi, protozoa, algae, and viruses; explore useful fermentation/antibiotics/vaccines; and trace food preservation and nitrogen fixation.',
    objectives: [
      'Classify the major microbe groups and explain why viruses differ (reproduce only inside host cells).',
      'Explain useful roles: Lactobacillus (curd), yeast (fermentation), Penicillin (antibiotic), vaccines, and Rhizobium nitrogen fixation.',
      'Identify common human/plant diseases and food preservation methods (pasteurisation, salting, sugar, oil/vinegar).',
    ],
    prerequisites: ['Basic cell awareness and food spoilage observations.'],
    keyFormulasOrConcepts: [
      { label: 'Nitrogen Fixation', formulaOrRule: 'Atmospheric N₂ → nitrates via Rhizobium (legume root nodules) & lightning → plants → animals → decomposers/denitrifiers → N₂' },
      { label: 'Pasteurisation', formulaOrRule: 'Heat milk to ~70 °C for 15–30 s, then suddenly chill and store—kills harmful microbes without boiling away flavour.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Friendly Microbes vs Pathogens',
        content: [
          'Friendly roles: Lactobacillus multiplies in warm milk to form curd; Yeast respires anaerobically producing CO₂ that makes bread/idli dough fluffy and ferments sugar into alcohol; Antibiotics (like penicillin discovered by Alexander Fleming) kill disease-causing BACTERIA (useless against viral colds/flu!); Vaccines introduce weakened/dead microbes so antibodies form and protect against future infection.',
          'Harmful pathogens spread via air (TB, measles, chickenpox), water/food (cholera, typhoid), or insect vectors (female Anopheles mosquito carries malaria Plasmodium; Aedes mosquito carries dengue virus).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Antibiotics Do Not Cure Viral Flu',
        problem: 'A student with a viral common cold asks for antibiotics. Explain why antibiotics will not cure it.',
        steps: [
          'Antibiotics block cell-wall or metabolic pathways specific to bacteria.',
          'Viruses lack bacterial cell walls and hijack host cells instead, so antibiotics do not kill viruses (and misusing them breeds resistant bacteria).',
        ],
        answerCheck: 'Explains bacterial vs viral mechanism clearly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Saying female Anopheles mosquito IS the malaria germ',
        whyItHappens: 'Confusing the carrier (vector) with the pathogen.',
        howToAvoid: 'Female Anopheles is the VECTOR; the malaria pathogen is the protozoan Plasmodium.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-2-1',
        difficulty: 'basic',
        question: 'Name the bacterium that turns milk into curd and the fungus used in baking bread.',
        hint: 'One starts with L, the other is a single-celled fungus.',
        solution: 'Lactobacillus turns milk into curd; Yeast helps bread rise via CO₂ gas.',
      },
      {
        id: 'pq-8-sci-2-2',
        difficulty: 'intermediate',
        question: 'How do common salt, sugar, and oil/vinegar preserve pickles and jams?',
        hint: 'Think of moisture removal and microbial growth conditions.',
        solution: 'Salt and sugar draw out moisture by osmosis, stopping bacterial growth; oil and vinegar create an air-free, acidic environment where spoilage bacteria cannot survive.',
      },
      {
        id: 'pq-8-sci-2-3',
        difficulty: 'challenging',
        question: 'Explain how a vaccine protects a child from a disease like polio or hepatitis without making them seriously ill.',
        hint: 'Think of antibodies and immune memory.',
        solution: 'A vaccine introduces dead or weakened disease microbes into a healthy body. The body produces matching antibodies to fight them, and those memory defences remain ready to destroy live microbes swiftly if exposed later.',
      },
    ],
    recap: ['Can I distinguish antibiotics vs vaccines and trace the nitrogen cycle?'],
    verification: { source: 'NCERT Class 8 Science Ch. 2 core biology', status: 'verified-core' },
  },

  '8:science:synthetic fibres and plastics': {
    topicTitle: 'Monomers, Polymers, Synthetic Fibres & Thermoplastics vs Thermosets',
    duration: '18 mins',
    description: 'Compare rayon, nylon, polyester, and acrylic; contrast thermoplastics with thermosetting plastics; and practise the 5R principle.',
    objectives: [
      'Define polymer as a long chain of repeating small units (monomers).',
      'Match rayon (wood-pulp artificial silk), nylon (strong elastic ropes/parachutes), polyester/PET (wrinkle-free), and acrylic (wool substitute).',
      'Distinguish thermoplastics (PVC, polythene—soften on heating) from thermosetting plastics (Bakelite, melamine—stay rigid).',
    ],
    prerequisites: ['Natural plant/animal fibres like cotton, jute, wool, and silk.'],
    keyFormulasOrConcepts: [
      { label: 'Thermoplastics vs Thermosetting', formulaOrRule: 'Thermoplastics: deform/remould on heating (Polythene, PVC) | Thermosetting: never soften once moulded (Bakelite, Melamine)' },
      { label: '5R Principle', formulaOrRule: 'Reduce, Reuse, Recycle, Recover, Refuse' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Synthetic Fibres & Plastics Safety',
        content: [
          'Synthetic fibres dry fast, last long, and resist wrinkles—yet melt and stick painfully to skin near fire, so never wear synthetic clothes in kitchens or labs!',
          'Bakelite (poor conductor of heat and electricity) makes electrical switches and cooker handles; Melamine resists fire and coats unbreakable kitchenware/firefighter uniforms.',
          'Because plastics are non-biodegradable and choke drains or harm cows that swallow bags, follow the 5R rule and segregate biodegradable vs non-biodegradable waste.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Cooker Handles Use Bakelite Instead of Polythene',
        problem: 'Explain why saucepan handles are made from thermosetting Bakelite rather than thermoplastic PVC.',
        steps: [
          'PVC/polythene is a thermoplastic that softens and melts when exposed to stove heat.',
          'Bakelite is a thermosetting plastic AND a poor conductor of heat—staying rigid and cool to hold even when the pan is hot.',
        ],
        answerCheck: 'Covers both thermal rigidity (thermoset) and heat insulation ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Calling rayon a purely petroleum-made fibre',
        whyItHappens: 'Grouping it blindly with nylon and polyester.',
        howToAvoid: 'Rayon is regenerated from natural wood-pulp cellulose via chemical treatment.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-3-1',
        difficulty: 'basic',
        question: 'Which synthetic fibre is used for climbing ropes and parachutes because of its high tensile strength?',
        hint: 'First fully synthetic fibre made from coal, water, and air.',
        solution: 'Nylon.',
      },
      {
        id: 'pq-8-sci-3-2',
        difficulty: 'intermediate',
        question: 'Distinguish between thermoplastics and thermosetting plastics with one example and use for each.',
        hint: 'Behaviour on reheating.',
        solution: 'Thermoplastics soften easily on heating and can be bent/remoulded (e.g., polythene/PVC for bottles, pipes). Thermosetting plastics remain hard and never soften on reheating once moulded (e.g., Bakelite for switches/handles, melamine for floor tiles/fireproof coatings).',
      },
      {
        id: 'pq-8-sci-3-3',
        difficulty: 'challenging',
        question: 'Why are plastics preferred for storing chemicals in laboratories yet harmful when dumped into soil and drains?',
        hint: 'Chemical non-reactivity vs non-biodegradability.',
        solution: 'Plastics do not react with water, air, or corrosive chemicals and are light and durable; however, that same chemical stability makes them non-biodegradable, so they persist for centuries, clog drains, and injure animals.',
      },
    ],
    recap: ['Can I distinguish thermoplastics from thermosets and explain synthetic fire hazards?'],
    verification: { source: 'NCERT Class 8 Science Ch. 3 (classic) chemistry', status: 'verified-core' },
  },

  '8:science:materials: metals and non-metals': {
    topicTitle: 'Physical & Chemical Properties of Metals vs Non-Metals',
    duration: '20 mins',
    description: 'Compare malleability, ductility, conductivity, oxide nature (basic vs acidic), and reactions with water and acids.',
    objectives: [
      'Compare physical properties and common exceptions (mercury, sodium/potassium, graphite, diamond).',
      'Distinguish basic metallic oxides (turn red litmus blue) from acidic non-metallic oxides (turn blue litmus red).',
      'Predict single displacement reactions using metal reactivity.',
    ],
    prerequisites: ['Litmus acid/base colour changes (Class 7).'],
    keyFormulasOrConcepts: [
      { label: 'Oxide Nature', formulaOrRule: 'Metal + O₂ → Basic oxide (turns red litmus blue) | Non-metal + O₂ → Acidic oxide (turns blue litmus red)' },
      { label: 'Metal + Dilute Acid', formulaOrRule: 'Reactive Metal + Acid → Salt + H₂ gas (burns with a "pop" sound)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Properties, Exceptions & Chemical Reactions',
        content: [
          'Metals are usually lustrous, hard, malleable (hammered into sheets), ductile (drawn into wires), sonorous, and good conductors. Exceptions: Mercury is liquid; Sodium and Potassium are soft enough to cut with a knife. Non-metal exceptions: Graphite conducts electricity; Iodine is lustrous; Diamond is the hardest natural substance.',
          'Sodium reacts violently with water/oxygen (stored in kerosene); Phosphorus catches fire in air (stored under water!). Copper reacts with moist CO₂/H₂O slowly to form a green basic carbonate coat, whereas iron forms rust.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Identifying Gas & Oxide Nature',
        problem: 'Sulphur burns in air to form gas X, which dissolves in water to form solution Y. What colour change does Y show with litmus?',
        steps: [
          'S + O₂ → SO₂ (gas X, sulphur dioxide).',
          'SO₂ + H₂O → H₂SO₃ (sulphurous acid, solution Y).',
          'Being acidic, Y turns blue litmus red (non-metallic oxides are acidic).',
        ],
        answerCheck: 'Non-metal → acidic oxide → blue litmus turns red ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking copper displaces zinc from ZnSO₄',
        whyItHappens: 'Forgetting reactivity order.',
        howToAvoid: 'Zinc is more reactive than iron, and iron is more reactive than copper (Zn > Fe > Cu)—so zinc displaces copper, never vice versa.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-4-1',
        difficulty: 'basic',
        question: 'Define malleability and ductility with one metal example each.',
        hint: 'Sheets vs wires.',
        solution: 'Malleability is the property of metals to be beaten into thin sheets (e.g., aluminium foil); ductility is the property to be drawn into thin wires (e.g., copper wires).',
      },
      {
        id: 'pq-8-sci-4-2',
        difficulty: 'intermediate',
        question: 'Why is phosphorus stored in water whereas sodium is stored in kerosene?',
        hint: 'Compare reactivity with water vs oxygen in air.',
        solution: 'Phosphorus is a reactive non-metal that catches fire in air yet does not react with water, so water shields it from oxygen. Sodium reacts violently with BOTH air and water, so it must be stored under kerosene.',
      },
      {
        id: 'pq-8-sci-4-3',
        difficulty: 'challenging',
        question: 'Can you store lemon pickle in an aluminium utensil? Explain chemically.',
        hint: 'Lemon contains citric acid.',
        solution: 'No! Lemon pickle contains acids that react with aluminium metal to form harmful metal salts and hydrogen gas, spoiling the food and corroding the vessel.',
      },
    ],
    recap: ['Can I contrast metallic basic oxides vs non-metallic acidic oxides and displacement rules?'],
    verification: { source: 'NCERT Class 8 Science Ch. 4 (classic) chemistry', status: 'verified-core' },
  },

  '8:science:coal and petroleum': {
    topicTitle: 'Fossil Fuels: Coal Products, Petroleum Refining & Conservation',
    duration: '18 mins',
    description: 'Distinguish exhaustible vs inexhaustible resources, explain carbonisation and petroleum fractional refining, and apply PCRA conservation tips.',
    objectives: [
      'Classify inexhaustible (sunlight, air) vs exhaustible (coal, petroleum, natural gas) resources.',
      'Compare coal products: coke (steel making), coal tar (dyes/drugs/naphthalene), and coal gas.',
      'Explain petroleum formation, refining fractions (LPG, petrol, diesel, kerosene, bitumen), and CNG benefits.',
    ],
    prerequisites: ['Basic fossil concepts and states of matter.'],
    keyFormulasOrConcepts: [
      { label: 'Coal Processing', formulaOrRule: 'Coal --heating without air→ Coke (almost pure carbon) + Coal Tar (~200 substances) + Coal Gas' },
      { label: 'CNG Advantage', formulaOrRule: 'Compressed Natural Gas burns cleanly with fewer pollutants and travels easily via pipelines.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Formation, Refining & PCRA Conservation',
        content: [
          'Coal formed over ~300 million years from buried dense forests compressed under high temperature and pressure (carbonisation). Petroleum and natural gas formed from buried marine organisms under layers of sand/clay without air.',
          'At a petroleum refinery, crude oil separates into LPG (cooking), petrol (cars), kerosene (stoves/jet fuel), diesel (heavy vehicles/generators), lubricating oil, paraffin wax (candles/ointments), and bitumen (road surfacing).',
          'PCRA fuel-saving habits: drive at moderate steady speed, switch off engines at red lights, check tyre pressure, and maintain vehicles regularly.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Fossil Fuels Are Exhaustible',
        problem: 'If coal and petroleum come from plants and marine organisms, why can’t we renew them quickly?',
        steps: [
          'Biological remains require millions of years under deep geological pressure and heat to turn into coal or oil.',
          'Human consumption burns centuries of stored reserves in decades, far faster than nature can replenish them.',
        ],
        answerCheck: 'Contrasts geological timescale with rapid human consumption ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing coal tar with bitumen for modern road surfacing',
        whyItHappens: 'Both are thick dark mixtures.',
        howToAvoid: 'Coal tar (from coal) was used traditionally; today, petroleum product BITUMEN is mainly used for metalling roads.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-5-1',
        difficulty: 'basic',
        question: 'Name three useful products obtained by processing coal, and state one use of coke.',
        hint: 'Coke, tar, gas.',
        solution: 'Coke, coal tar, and coal gas. Coke is almost pure carbon used in manufacturing steel and extracting metals.',
      },
      {
        id: 'pq-8-sci-5-2',
        difficulty: 'intermediate',
        question: 'Why is petroleum often called "black gold"?',
        hint: 'Consider its appearance and huge commercial/industrial value.',
        solution: 'Crude petroleum is a dark oily liquid whose refined products (petrol, diesel, LPG, kerosene, petrochemicals for plastics/fibres) have immense commercial importance.',
      },
      {
        id: 'pq-8-sci-5-3',
        difficulty: 'challenging',
        question: 'Why is CNG considered a cleaner transport fuel than petrol or diesel, and what other habits does PCRA advise to save fuel?',
        hint: 'Emissions + driving/traffic habits.',
        solution: 'CNG leaves far less unburnt carbon and smoke pollutants than petrol or diesel. PCRA advises driving at constant moderate speed, switching off engines at traffic lights/waiting, maintaining correct tyre pressure, and regular vehicle servicing.',
      },
    ],
    recap: ['Can I name the coal products, petroleum fractions, and PCRA fuel-saving practices?'],
    verification: { source: 'NCERT Class 8 Science Ch. 3/5 core energy', status: 'verified-core' },
  },

  '8:science:combustion and flame': {
    topicTitle: 'Fire Triangle, Ignition Temperature, Flame Zones & Calorific Value',
    duration: '20 mins',
    description: 'Explain the three conditions for combustion, how fire extinguishers work, the three zones of a candle flame, and fuel efficiency.',
    objectives: [
      'State the three requirements for combustion: fuel, air/oxygen, and heat above ignition temperature.',
      'Explain why water works on wood/paper fires yet is dangerous on oil or electrical fires (use CO₂ instead).',
      'Compare the three zones of a candle flame and calculate/compare fuel calorific value (kJ/kg).',
    ],
    prerequisites: ['States of matter and basic heat transfer.'],
    keyFormulasOrConcepts: [
      { label: 'Fire Triangle', formulaOrRule: 'Combustion stops if you remove ANY ONE of: Fuel | Oxygen/Air | Temperature ≥ Ignition Temp' },
      { label: 'Calorific Value', formulaOrRule: 'Heat energy produced by complete combustion of 1 kg of fuel (unit: kJ/kg)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Ignition Temperature, Fire Control & Flame Zones',
        content: [
          'A matchstick doesn’t light itself at room temperature until friction raises it to its ignition temperature. A paper cup holding water doesn’t burn over a flame because water absorbs the heat before paper reaches ignition temperature!',
          'Never throw water on electrical fires (conducts electricity → shock) or petrol/oil fires (water sinks below lighter oil, which keeps burning on top!). CO₂ extinguishers work cleanly because dense CO₂ blankets the fire, cuts oxygen, and cools it without damaging electrical gear.',
          'Candle flame zones: Outermost blue zone (complete combustion, hottest—used by goldsmiths with a blowpipe); Middle yellow luminous zone (partial combustion, unburnt glowing carbon particles, moderately hot); Innermost dark zone (unburnt wax vapours, least hot).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Fuel Calorific Value',
        problem: 'In an experiment, 4.5 kg of a fuel was completely burnt and produced 180,000 kJ of heat. Calculate its calorific value.',
        steps: [
          'Calorific value = Total heat produced / Mass of fuel burnt.',
          'Calorific value = 180,000 kJ / 4.5 kg = 40,000 kJ/kg.',
        ],
        answerCheck: '40,000 × 4.5 = 180,000 kJ ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking the bright yellow middle zone of a candle is the hottest part',
        whyItHappens: 'Associating bright light with highest heat.',
        howToAvoid: 'The almost invisible BLUE outermost zone has full oxygen access for complete combustion and is the hottest.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-6-1',
        difficulty: 'basic',
        question: 'Why does a paper cup containing water not catch fire when heated over a candle flame?',
        hint: 'Where does the candle’s heat go?',
        solution: 'Heat supplied to the paper cup transfers by conduction to the water inside, so the paper never reaches its ignition temperature.',
      },
      {
        id: 'pq-8-sci-6-2',
        difficulty: 'intermediate',
        question: 'Why is CO₂ preferred over water for extinguishing electrical equipment and oil fires?',
        hint: 'Consider electrical conductivity and density of oil vs water.',
        solution: 'Water conducts electricity (risking electrocution) and sinks under burning oil/petrol. CO₂ is heavier than oxygen, forms a non-conducting blanket cutting off oxygen, and cools the fuel without harming equipment.',
      },
      {
        id: 'pq-8-sci-6-3',
        difficulty: 'challenging',
        question: 'Distinguish between rapid combustion, spontaneous combustion, and explosion, and explain why burning coal in a closed room is fatal.',
        hint: 'Incomplete combustion produces an invisible toxic gas.',
        solution: 'Rapid combustion burns quickly on lighting (LPG stove); spontaneous combustion bursts into flame without external spark (white phosphorus); explosion releases sudden heat, light, sound, and gas (firecrackers). Burning coal in a closed room lacks oxygen, producing toxic carbon monoxide (CO) that binds haemoglobin and can suffocate sleepers.',
      },
    ],
    recap: ['Can I label the 3 candle flame zones and calculate calorific value in kJ/kg?'],
    verification: { source: 'NCERT Class 8 Science Ch. 4/6 core chemistry', status: 'verified-core' },
  },

  '8:science:conservation of plants and animals': {
    topicTitle: 'Deforestation, Protected Areas, Endemic Species & Red Data Book',
    duration: '18 mins',
    description: 'Link deforestation to floods, droughts, and desertification; distinguish biosphere reserves, wildlife sanctuaries, and national parks; and protect biodiversity.',
    objectives: [
      'Explain how deforestation drives global warming, soil erosion/desertification, and disturbed water cycles.',
      'Distinguish Wildlife Sanctuary, National Park, and Biosphere Reserve.',
      'Define endemic species, endangered species, Red Data Book, migration, and reforestation.',
    ],
    prerequisites: ['Basic ecosystem roles of forests and trees.'],
    keyFormulasOrConcepts: [
      { label: 'Protected Area Types', formulaOrRule: 'Sanctuary: protects animals (limited local grazing/wood) | National Park: preserves full ecosystem/landscape | Biosphere Reserve: large area conserving biodiversity + tribal culture' },
      { label: 'Endemic vs Endangered', formulaOrRule: 'Endemic: found ONLY in one particular region (e.g., Pachmarhi giant squirrel) | Endangered: numbers falling toward extinction' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Deforestation Impacts & Conservation Tools',
        content: [
          'Cutting forests reduces CO₂ absorption (worsening global warming), lowers transpiration/rainfall (droughts), strips root-bound topsoil exposing infertile rocky layers (desertification), and reduces soil water-holding capacity (causing floods).',
          'Red Data Book keeps an international/national record of endangered plants and animals. Recycling 1 tonne of paper saves roughly 17 full-grown trees, water, and energy—while reforestation restores degraded forest cover naturally or by planting native species.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'How Deforestation Causes BOTH Droughts and Floods',
        problem: 'Explain the seeming paradox of how deforestation increases BOTH drought risk and flood risk.',
        steps: [
          'Drought: Fewer trees mean less transpiration into the atmosphere, disrupting rainfall, and higher CO₂ warming.',
          'Flood: Without tree roots and humus holding soil porous, rainwater cannot infiltrate downward fast enough—rushing off the bare surface into rivers as muddy flash floods.',
        ],
        answerCheck: 'Explains atmospheric rainfall loss vs reduced soil infiltration clearly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing endemic species with endangered species',
        whyItHappens: 'Both words start with "end-".',
        howToAvoid: 'Endemic = geographically exclusive to one place (like Sal/wild mango in Pachmarhi); Endangered = at risk of disappearing permanently.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-7-1',
        difficulty: 'basic',
        question: 'What is the Red Data Book, and why do some birds migrate thousands of kilometres seasonally?',
        hint: 'Record of threatened species; winter cold and breeding.',
        solution: 'The Red Data Book records all endangered animals and plants. Migratory birds travel to warmer regions when winter makes their home habitat too cold and scarce in food, returning after breeding.',
      },
      {
        id: 'pq-8-sci-7-2',
        difficulty: 'intermediate',
        question: 'Explain why destroying habitats threatens endemic species even more severely than widespread species.',
        hint: 'Where else can an endemic species live?',
        solution: 'Endemic species exist naturally ONLY within one restricted zone; destroying or altering that single habitat (or introducing competing exotic species) leaves them nowhere else to survive.',
      },
      {
        id: 'pq-8-sci-7-3',
        difficulty: 'challenging',
        question: 'How does recycling paper directly help conserve forests, water, and energy?',
        hint: 'Paper is made from wood pulp (~17 trees per tonne).',
        solution: 'Since paper can be recycled 5–7 times, reusing/recycling paper reduces demand to fell ~17 trees per tonne, cuts chemical bleach/water usage in papermaking, and saves energy.',
      },
    ],
    recap: ['Can I distinguish sanctuary, national park, and biosphere reserve, and endemic vs endangered?'],
    verification: { source: 'NCERT Class 8 Science Ch. 5/7 core ecology', status: 'verified-core' },
  },

  '8:science:cell: structure and functions': {
    topicTitle: 'Cell Discovery, Organelles, Unicellular vs Multicellular & Plant vs Animal Cells',
    duration: '18 mins',
    description: 'Understand the cell as the structural and functional unit of life, compare cell shapes/sizes, and contrast plant and animal cells.',
    objectives: [
      'Relate cell shape (nerve branched, RBC disc, muscle spindle, Amoeba pseudopodia) to function.',
      'Identify core cell parts: cell membrane, cytoplasm, nucleus (nuclear membrane, nucleolus, chromosomes/genes), plastids, vacuole.',
      'Distinguish plant cells (cell wall + chloroplasts + large central vacuole) from animal cells, and prokaryotes from eukaryotes.',
    ],
    prerequisites: ['Basic awareness of living organisms and microscopes.'],
    keyFormulasOrConcepts: [
      { label: 'Protoplasm', formulaOrRule: 'Living substance of the cell = Cytoplasm + Nucleus' },
      { label: 'Plant vs Animal Cell', formulaOrRule: 'Plant has cellulose cell wall, chloroplasts, and a single large vacuole; Animal cell lacks cell wall and plastids.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Cell Size, Shape & Parts',
        content: [
          'Cell size relates to function, NOT the size of the animal—an elephant’s nerve cell and a rat’s nerve cell are both long and branched to transmit messages across distance!',
          'Robert Hooke observed cork cells (1665). Inside a cell, the plasma membrane gives shape and controls entry/exit; cytoplasm holds organelles; and the nucleus controls activities and carries genes (units of inheritance) on chromosomes.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Plant Cells Need a Rigid Cell Wall While Animal Cells Don’t',
        problem: 'Why do plant cells possess an outer cell wall outside the plasma membrane whereas animal cells do not?',
        steps: [
          'Plants cannot move indoors to escape heat, high winds, or rain.',
          'The rigid cellulose cell wall protects plant cells against mechanical stress and prevents bursting when absorbing rainwater.',
        ],
        answerCheck: 'Links immobility + environmental exposure directly to cell wall structure ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking larger animals have larger cells rather than more cells',
        whyItHappens: 'Equating body size with cell size.',
        howToAvoid: 'Body size depends on the NUMBER of cells (billions/trillions), while cell size depends on specialised function.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-8-1',
        difficulty: 'basic',
        question: 'Where are chromosomes found in a cell, and what is their function?',
        hint: 'Inside the control centre of the cell.',
        solution: 'Chromosomes are thread-like structures inside the nucleus carrying genes that transfer hereditary traits from parents to offspring.',
      },
      {
        id: 'pq-8-sci-8-2',
        difficulty: 'intermediate',
        question: 'State three differences between plant cells and animal cells.',
        hint: 'Cell wall, plastids, and vacuoles.',
        solution: '(1) Plant cells have a rigid cell wall outside the plasma membrane (absent in animal cells); (2) plant cells contain plastids such as chloroplasts (absent in animals); (3) plant cells usually have one large central vacuole while animal cells have small or absent vacuoles.',
      },
      {
        id: 'pq-8-sci-8-3',
        difficulty: 'challenging',
        question: 'Explain why nerve cells are long and branched while Amoeba keeps changing shape.',
        hint: 'Structure matches role.',
        solution: 'Nerve cells receive and transmit messages over long distances across the body, so branching extensions connect tissues rapidly. Amoeba uses changing finger-like pseudopodia to move and engulf food.',
      },
    ],
    recap: ['Can I distinguish plant vs animal cells and prokaryotes vs eukaryotes?'],
    verification: { source: 'NCERT Class 8 Science Ch. 8 (classic) biology', status: 'verified-core' },
  },

  '8:science:reproduction in animals': {
    topicTitle: 'Sexual & Asexual Reproduction, Fertilisation & Metamorphosis',
    duration: '18 mins',
    description: 'Compare internal and external fertilisation, oviparous vs viviparous animals, frog metamorphosis, and asexual budding/binary fission.',
    objectives: [
      'Trace human male/female gametes (sperm + ovum) → zygote → embryo → foetus.',
      'Compare internal fertilisation (humans, birds, cows) with external fertilisation (frogs, fish) and oviparous vs viviparous animals.',
      'Explain metamorphosis (tadpole → adult frog) and asexual reproduction in Hydra (budding) and Amoeba (binary fission).',
    ],
    prerequisites: ['Cell nucleus and basic animal life cycles.'],
    keyFormulasOrConcepts: [
      { label: 'Fertilisation Types', formulaOrRule: 'Internal (inside female body) vs External (in water—hundreds of eggs laid to offset predation)' },
      { label: 'Metamorphosis', formulaOrRule: 'Drastic transformation of larva into adult (e.g., caterpillar → pupa → moth; tadpole → adult frog)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Sexual, Viviparous/Oviparous & Asexual Modes',
        content: [
          'Fertilisation fuses a haploid sperm and ovum to form a single-celled zygote, which divides repeatedly into a ball of cells (embryo) that embeds in the uterus wall and develops body parts (foetus). Test-tube babies (IVF) fertilise egg and sperm outside the body and transfer the ~1-week zygote/embryo into the mother’s uterus.',
          'Viviparous animals give birth to live young (humans, dogs, cows); oviparous animals lay eggs (hens, frogs, butterflies).',
          'Asexual reproduction needs only one parent: Hydra grows new buds from bulges; Amoeba splits its nucleus first, then cytoplasm into two daughter cells (binary fission).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Frogs Lay Hundreds of Eggs While Hens Lay Few',
        problem: 'Why do frogs and fish lay hundreds of eggs at once, whereas a hen lays only one at a time?',
        steps: [
          'Frogs undergo external fertilisation in open water, where currents, predators, and weather destroy many unprotected eggs and sperm.',
          'Hens undergo internal fertilisation and lay hard-shelled eggs in safe nests, giving each egg a much higher survival chance.',
        ],
        answerCheck: 'Connects external exposure risk to large egg output ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking "test-tube babies" grow inside glass tubes for nine months',
        whyItHappens: 'Misreading the nickname for IVF.',
        howToAvoid: 'In IVF (In Vitro Fertilisation), only fertilisation happens in a dish; after ~1 week, the embryo is placed in the mother’s uterus where normal pregnancy develops.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-9-1',
        difficulty: 'basic',
        question: 'Distinguish between internal fertilisation and external fertilisation with one example each.',
        hint: 'Inside female body vs outside in water.',
        solution: 'Internal fertilisation takes place inside the female’s body (e.g., humans, cows, hens). External fertilisation takes place outside the female’s body, usually in water (e.g., frogs, fish, starfish).',
      },
      {
        id: 'pq-8-sci-9-2',
        difficulty: 'intermediate',
        question: 'Describe binary fission in Amoeba and budding in Hydra.',
        hint: 'Single parent splits vs small outgrowth detaches.',
        solution: 'In Amoeba, the nucleus divides into two first, followed by division of the cytoplasm into two separate Amoebae (binary fission). In Hydra, bulges called buds grow on the parent body and detach as new individuals.',
      },
      {
        id: 'pq-8-sci-9-3',
        difficulty: 'challenging',
        question: 'Why is the transformation of a tadpole into an adult frog called metamorphosis, whereas a puppy growing into a dog is not?',
        hint: 'Compare body form changes.',
        solution: 'A puppy already resembles a small adult dog and simply grows larger. A tadpole has gills and a tail for aquatic life and undergoes drastic structural changes (losing tail/gills, growing lungs/legs) to become an adult frog—called metamorphosis.',
      },
    ],
    recap: ['Can I distinguish internal/external fertilisation, oviparous/viviparous, and budding/fission?'],
    verification: { source: 'NCERT Class 8 Science Ch. 6/9 core biology', status: 'verified-core' },
  },

  '8:science:reaching the age of adolescence': {
    topicTitle: 'Puberty, Endocrine Hormones, Sex Determination & Adolescent Health',
    duration: '18 mins',
    description: 'Understand physical/emotional changes at puberty, the role of endocrine hormones, human XX/XY sex determination, and adolescent nutrition/hygiene.',
    objectives: [
      'Identify puberty changes (height spurt, voice box/Adam’s apple, sweat/sebaceous glands, secondary sexual characters).',
      'Match hormones and glands: Pituitary (master), Testes (testosterone), Ovaries (oestrogen), Thyroid (thyroxine), Pancreas (insulin), Adrenal (adrenaline).',
      'Explain XX/XY sex determination and why balanced meals, personal hygiene, and saying no to drugs matter.',
    ],
    prerequisites: ['Reproduction basics (Ch. 9).'],
    keyFormulasOrConcepts: [
      { label: 'Endocrine Glands', formulaOrRule: 'Ductless glands releasing hormones directly into the bloodstream to act on target sites.' },
      { label: 'Sex Chromosomes', formulaOrRule: 'Female = XX | Male = XY (father’s X or Y sperm determines child’s sex)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Puberty, Hormones & Myths Debunked',
        content: [
          'Adolescence (~11–19 years) brings puberty: pituitary hormones trigger testes (testosterone) and ovaries (oestrogen). Boys’ larger larynx creates Adam’s apple and hoarse/deep voice; active sweat/oil glands often cause acne.',
          'Menarche marks first menstruation; menopause ends reproductive phase (~45–50 yrs). In frogs, thyroxine (needing iodine in pond water) controls tadpole metamorphosis!',
          'Father’s sperm carries either X or Y chromosome (mother’s egg always carries X), so blaming mothers for a baby’s sex is scientifically false and unjust.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Iodine in Pond Water Matters for Tadpoles',
        problem: 'What happens if tadpoles live in pond water completely lacking iodine?',
        steps: [
          'Amphibian metamorphosis from tadpole to adult frog is controlled by the hormone thyroxine.',
          'Thyroxine cannot be produced without iodine, so tadpoles fail to metamorphose into adult frogs.',
        ],
        answerCheck: 'Links iodine → thyroxine → metamorphosis accurately ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking mothers determine a baby’s sex',
        whyItHappens: 'Social myths overriding genetics.',
        howToAvoid: 'Every egg carries X; sperm carry X (50%) or Y (50%)—so XX vs XY depends purely on which sperm fertilises the egg.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-10-1',
        difficulty: 'basic',
        question: 'Why are endocrine glands called "ductless glands"?',
        hint: 'Where do they release hormones?',
        solution: 'They lack ducts and secrete hormones directly into the bloodstream to reach target organs.',
      },
      {
        id: 'pq-8-sci-10-2',
        difficulty: 'intermediate',
        question: 'Explain why many adolescents experience pimples and acne during puberty.',
        hint: 'Sweat and sebaceous (oil) glands.',
        solution: 'Increased activity of sweat and sebaceous (oil) glands in the skin during puberty produces excess oil that can clog pores and cause acne.',
      },
      {
        id: 'pq-8-sci-10-3',
        difficulty: 'challenging',
        question: 'Why are chips and packed snacks poor substitutes for balanced meals during adolescence?',
        hint: 'Think of rapid bone, muscle, and blood growth.',
        solution: 'Adolescence is a stage of rapid physical growth requiring proteins, iron (for red blood cells), calcium, and vitamins from balanced meals (roti/rice, dal, vegetables, milk, fruits)—whereas packaged snacks provide mostly fats/salt/calories without body-building nutrients.',
      },
    ],
    recap: ['Can I match endocrine glands to hormones and explain XX/XY sex determination?'],
    verification: { source: 'NCERT Class 8 Science Ch. 7/10 core biology', status: 'verified-core' },
  },

  '8:science:force and pressure': {
    topicTitle: 'Contact & Non-Contact Forces, Pressure & Atmospheric Pressure',
    duration: '20 mins',
    description: 'Explore pushes/pulls, combine same/opposite forces, calculate solid pressure P = F/A, and explain liquid/atmospheric pressure.',
    objectives: [
      'Distinguish contact forces (muscular, friction) from non-contact forces (magnetic, electrostatic, gravitational).',
      'Compute net force when forces act in the same vs opposite directions.',
      'Calculate Pressure = Force / Area (Pa) and explain why liquid pressure depends on depth and atmospheric pressure acts all around us.',
    ],
    prerequisites: ['Basic division and surface area of simple rectangles.'],
    keyFormulasOrConcepts: [
      { label: 'Net Force', formulaOrRule: 'Same direction: F₁ + F₂  |  Opposite directions: |F₁ − F₂| (along larger force)' },
      { label: 'Pressure', formulaOrRule: 'P = Force / Area  (SI unit: N/m² = Pascal, Pa)', note: 'Smaller area → larger pressure for the same force.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Forces & Pressure in Solids, Liquids & Air',
        content: [
          'A force can start/stop motion, change speed or direction, or change an object’s shape. Equal opposite forces cancel (net force = 0).',
          'Because P = F/A, sharp knives/needles concentrate force onto tiny areas (high pressure), whereas wide porter turbans, wide tank tracks, and wide school-bag straps spread weight over larger areas (lower pressure).',
          'Liquids exert pressure on vessel walls and bottoms—increasing with DEPTH! Atmospheric air exerts ~10⁵ Pa pressure around us, balanced internally by blood/body pressure.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Net Force and Pressure',
        problem: 'Two friends push a heavy box eastward with 60 N and 40 N while friction resists westward with 25 N. Find the net force. If the box base has area 0.5 m² and weighs 200 N, find pressure on the floor.',
        steps: [
          'Net eastward push = 60 + 40 = 100 N. Subtract opposing 25 N friction: Net force = 100 − 25 = 75 N East.',
          'Floor pressure P = Weight / Area = 200 / 0.5 = 400 Pa.',
        ],
        answerCheck: '75 N East accelerates the box; 400 × 0.5 = 200 N ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking liquid pressure at the bottom depends on the width of the container',
        whyItHappens: 'Confusing total weight of water with pressure.',
        howToAvoid: 'Liquid pressure depends on DEPTH (height of liquid column) and liquid density, NOT container width.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-11-1',
        difficulty: 'basic',
        question: 'Classify as contact or non-contact force: (i) kicking a football, (ii) magnet pulling iron nails, (iii) charged comb attracting paper bits.',
        hint: 'Check whether objects physically touch.',
        solution: '(i) Contact (muscular); (ii) Non-contact (magnetic); (iii) Non-contact (electrostatic).',
      },
      {
        id: 'pq-8-sci-11-2',
        difficulty: 'intermediate',
        question: 'Why do school bags have wide straps instead of thin strings?',
        hint: 'Relate contact area to pressure on shoulders.',
        solution: 'Wide straps spread the bag’s weight over a larger shoulder area, reducing pressure (P = F/A) and making the bag more comfortable to carry.',
      },
      {
        id: 'pq-8-sci-11-3',
        difficulty: 'challenging',
        question: 'If holes are pierced at three different heights on the side of a water-filled plastic bottle, which hole shoots water farthest horizontally, and why?',
        hint: 'Liquid pressure increases with depth.',
        solution: 'The lowest hole shoots water farthest horizontally because liquid pressure increases with depth below the free surface.',
      },
    ],
    recap: ['Can I distinguish contact/non-contact forces and compute P = F/A?'],
    verification: { source: 'NCERT Class 8 Science Ch. 8/11 core physics', status: 'verified-core' },
  },

  '8:science:friction': {
    topicTitle: 'Causes of Friction, Static/Sliding/Rolling Friction & Drag',
    duration: '18 mins',
    description: 'Explain microscopic interlocking as the cause of friction, rank static > sliding > rolling friction, and weigh when to increase or reduce friction.',
    objectives: [
      'Explain why friction opposes relative motion between surfaces (interlocking irregularities + normal pressing force).',
      'Rank Static Friction > Sliding Friction > Rolling Friction.',
      'Explain lubricants, ball bearings, treaded tyres, and streamlined shapes against fluid drag.',
    ],
    prerequisites: ['Contact forces (Ch. 11).'],
    keyFormulasOrConcepts: [
      { label: 'Friction Ranking', formulaOrRule: 'Static Friction (starting) > Sliding Friction (moving) > Rolling Friction (wheels/bearings)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Necessary Evil: Increasing vs Reducing Friction',
        content: [
          'Friction is a "necessary evil": without it, we could not walk, write with chalk/pencil, strike a match, or brake cars—yet it wears out shoe soles and machine parts and wastes energy as heat.',
          'To INCREASE friction: treaded tyres, grooved shoe soles, gymnasts using coarse powder, brake pads. To REDUCE friction: fine carrom powder, oil/grease lubricants, air cushions, and ball bearings (converting sliding into much smaller rolling friction).',
          'Fluids (liquids and gases) exert drag; birds, fish, boats, and aeroplanes use streamlined shapes to cut fluid friction.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Pushing a Stationary Box Is Harder Than Keeping It Sliding',
        problem: 'Iqbal has to push a lighter box and Seema pushes a heavier box on the same floor; also, why is starting a box harder than keeping it moving?',
        steps: [
          'Heavier box presses harder onto floor irregularities → Seema needs more force.',
          'At rest, surface irregularities interlock deeply (static friction); once sliding, contact points have less time to lock fully (sliding friction < static friction).',
        ],
        answerCheck: 'Connects normal pressing force and interlocking time cleanly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking friction increases when contact area increases on the same flat block',
        whyItHappens: 'Confusing friction with pressure.',
        howToAvoid: 'On dry flat surfaces, sliding friction depends primarily on surface roughness and how hard the two surfaces press together (weight).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-12-1',
        difficulty: 'basic',
        question: 'Arrange rolling, static, and sliding friction in decreasing order of magnitude.',
        hint: 'Hardest to start → moving flat → wheels.',
        solution: 'Static friction > Sliding friction > Rolling friction.',
      },
      {
        id: 'pq-8-sci-12-2',
        difficulty: 'intermediate',
        question: 'Why are ball bearings fitted inside bicycle axles and ceiling fans?',
        hint: 'What kind of friction replaces sliding?',
        solution: 'Ball bearings convert high sliding friction into much smaller rolling friction, reducing wear and energy loss.',
      },
      {
        id: 'pq-8-sci-12-3',
        difficulty: 'challenging',
        question: 'Give two examples where friction is intentionally increased and two where it is intentionally reduced.',
        hint: 'Think of tyres, chalk, carrom board, and oil.',
        solution: 'Increased: treaded vehicle tyres for road grip; gymnasts rubbing coarse chalk powder on hands. Reduced: sprinkling fine powder on a carrom board; applying oil/grease on machine hinges.',
      },
    ],
    recap: ['Can I rank static, sliding, and rolling friction and explain streamlining?'],
    verification: { source: 'NCERT Class 8 Science Ch. 9/12 core physics', status: 'verified-core' },
  },

  '8:science:sound': {
    topicTitle: 'Vibration, Amplitude/Loudness, Frequency/Pitch & Noise Pollution',
    duration: '18 mins',
    description: 'Connect sound production to vibrations, relate amplitude to loudness and frequency to pitch, and compare music vs noise pollution.',
    objectives: [
      'Demonstrate that vibrating objects produce sound and sound needs a medium (solid, liquid, gas—never vacuum).',
      'Relate Amplitude → Loudness (dB) and Frequency (Hz = oscillations/s) → Pitch (shrillness).',
      'Understand the human larynx/ear basics, audible range (20 Hz–20 kHz), and noise pollution remedies.',
    ],
    prerequisites: ['Oscillation/to-and-fro motion basics.'],
    keyFormulasOrConcepts: [
      { label: 'Frequency & Time Period', formulaOrRule: 'Frequency f = Oscillations / Time (Hz)  |  T = 1 / f' },
      { label: 'Sound Qualities', formulaOrRule: 'Larger Amplitude → Louder (∝ A²) | Higher Frequency → Higher Pitch (shriller)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Loudness vs Pitch & Hearing Safely',
        content: [
          'A drum has a large amplitude and low frequency → loud, low-pitched sound. A whistle or mosquito buzz has high frequency → high-pitched (shrill) sound, even at small amplitude!',
          'Humans hear ~20 Hz to 20,000 Hz. Dogs hear higher frequencies (>20 kHz). Unwanted loud sounds (traffic horns, loud speakers, factory machinery >80 dB) cause noise pollution, sleeplessness, hypertension, and hearing damage—reduced by silencers, residential zoning, and planting roadside trees.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Computing Frequency and Time Period',
        problem: 'A pendulum oscillates 40 times in 4 seconds. Find its time period and frequency.',
        steps: [
          'Frequency f = Number of oscillations / Time = 40 / 4 = 10 Hz.',
          'Time period T = 1 / f = 1 / 10 = 0.1 s.',
        ],
        answerCheck: '10 oscillations/s × 4 s = 40 oscillations ✓; below 20 Hz, so inaudible.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing loudness (amplitude) with pitch (frequency)',
        whyItHappens: 'Using "high sound" for both loud and shrill.',
        howToAvoid: 'Loudness depends on AMPLITUDE (how big the vibration is); Pitch depends on FREQUENCY (how fast it vibrates per second).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-13-1',
        difficulty: 'basic',
        question: 'Sound from a mosquito makes 500 vibrations per second. What is its frequency and time period?',
        hint: 'f = 500 Hz, T = 1/f.',
        solution: 'Frequency = 500 Hz; Time period = 1 / 500 = 0.002 s.',
      },
      {
        id: 'pq-8-sci-13-2',
        difficulty: 'intermediate',
        question: 'Why can’t astronauts on the Moon hear each other talking directly without radio communication?',
        hint: 'What does sound need to travel?',
        solution: 'Sound requires a material medium (solid, liquid, or gas) to propagate. The Moon has no atmosphere (vacuum), so sound waves cannot travel through it.',
      },
      {
        id: 'pq-8-sci-13-3',
        difficulty: 'challenging',
        question: 'If lightning and thunder occur at the same time in a cloud, why do we see the flash several seconds before hearing the thunder?',
        hint: 'Compare the speed of light (~3 × 10⁸ m/s) with the speed of sound (~340 m/s).',
        solution: 'Light travels ~300,000,000 m/s (reaching our eyes almost instantaneously), whereas sound travels only ~340 m/s in air—so thunder arrives noticeably later.',
      },
    ],
    recap: ['Can I calculate frequency/time period and distinguish loudness from pitch?'],
    verification: { source: 'NCERT Class 8 Science Ch. 10/13 core physics', status: 'verified-core' },
  },

  '8:science:chemical effects of electric current': {
    topicTitle: 'Conduction in Liquids, LED Testers & Electroplating',
    duration: '18 mins',
    description: 'Test liquid conductivity safely with LED/magnetic testers, identify chemical effects of current (gas bubbles, colour change, metal deposit), and explain electroplating.',
    objectives: [
      'Explain why tap water, lemon juice, and salt/acid/base solutions conduct electricity while distilled water does not.',
      'Explain why an LED or magnetic compass tester detects weak currents better than a filament bulb.',
      'Explain electroplating (e.g., copper plating, chromium on car parts, tin on iron cans) and its industrial uses.',
    ],
    prerequisites: ['Simple electric circuits with cell, switch, and bulb (Class 7).'],
    keyFormulasOrConcepts: [
      { label: 'Chemical Effects of Current', formulaOrRule: 'Passing current through a conducting solution causes gas bubbles at electrodes, metal deposits, or colour shifts.' },
      { label: 'Electroplating Setup', formulaOrRule: 'Object to be plated → Cathode (−) | Plating metal → Anode (+) | Salt solution of plating metal' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Liquid Conductors & Electroplating',
        content: [
          'A weak liquid current may not heat a regular bulb’s filament enough to glow—yet WILL light a low-current LED (longer lead = +, shorter lead = −) or deflect a magnetic compass needle nearby!',
          'Electroplating coats a cheaper metal with a thin layer of desired metal: shiny scratch-resistant chromium on taps/bicycle handlebars, tin onto iron food cans (since tin is less reactive than iron so food doesn’t spoil), or zinc onto bridges/iron to prevent rusting.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Copper Electroplating Setup',
        problem: 'To coat an iron key with copper using copper sulphate solution, which electrode connects to the negative terminal and why does the solution stay blue?',
        steps: [
          'Connect the iron key to the NEGATIVE terminal (cathode) so Cu²⁺ ions deposit onto it.',
          'Connect a pure copper plate to the POSITIVE terminal (anode): as Cu²⁺ leaves solution onto the key, an equal amount of copper dissolves from the anode into the solution, keeping concentration steady.',
        ],
        answerCheck: 'Key on (−) cathode receives Cu; copper (+) anode replenishes Cu²⁺ ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking pure distilled water conducts electricity well',
        whyItHappens: 'Seeing real wet hands/tap water conduct dangerously.',
        howToAvoid: 'Pure distilled water is a poor conductor; everyday tap/rain water conducts because of dissolved mineral salts and acids.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-14-1',
        difficulty: 'basic',
        question: 'Why should firemen shut off the main electrical supply before using water hoses on a burning building?',
        hint: 'Tap/hose water contains dissolved salts.',
        solution: 'Ordinary tap water contains dissolved mineral salts making it a good conductor of electricity, which could electrocute firemen holding wet hoses near live wires.',
      },
      {
        id: 'pq-8-sci-14-2',
        difficulty: 'intermediate',
        question: 'Why does a magnetic compass needle deflect when placed near wires dipped in lemon juice even if a torch bulb fails to glow?',
        hint: 'Compare current needed to heat a filament vs create a magnetic field.',
        solution: 'Lemon juice conducts only a weak electric current—too small to heat a bulb filament to glow, yet strong enough to create a magnetic effect that deflects the sensitive compass needle.',
      },
      {
        id: 'pq-8-sci-14-3',
        difficulty: 'challenging',
        question: 'Why are iron cans used for storing food electroplated with tin instead of making solid tin cans or leaving bare iron?',
        hint: 'Cost/strength of iron + chemical reactivity of tin.',
        solution: 'Iron is strong and cheap yet reacts with food acids and rusts; tin is less reactive and protects food, though solid tin is expensive—so a thin electroplated tin coat gives both strength and safety.',
      },
    ],
    recap: ['Can I explain LED/compass testers and identify cathode vs anode in electroplating?'],
    verification: { source: 'NCERT Class 8 Science Ch. 11/14 core physics/chemistry', status: 'verified-core' },
  },

  '8:science:some natural phenomena': {
    topicTitle: 'Static Electricity, Electroscope, Lightning & Earthquake Safety',
    duration: '18 mins',
    description: 'Explain charging by rubbing, like-charge repulsion in an electroscope, lightning conductors, and earthquake causes/safety.',
    objectives: [
      'State charge rules (like charges repel, unlike charges attract) and explain an aluminium-strip electroscope.',
      'Explain how cloud charge separation causes lightning and how lightning conductors protect buildings.',
      'Explain tectonic plates, Richter scale (logarithmic!), and indoor/outdoor earthquake safety.',
    ],
    prerequisites: ['Basic awareness of sparks in dry winter clothes and Earth’s crust.'],
    keyFormulasOrConcepts: [
      { label: 'Charge Laws', formulaOrRule: 'Like charges repel (+ vs + or − vs −) | Unlike charges attract (+ vs −)' },
      { label: 'Earthing', formulaOrRule: 'Transferring electric charge safely from a charged body into the Earth.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Electrostatics, Lightning & Earthquakes',
        content: [
          'By convention, rubbing a glass rod with silk makes the glass rod POSITIVE (and silk negative); rubbing a plastic straw/comb with hair/polythene charges them negatively. An electroscope’s two foil strips repel and diverge when given identical charge—and collapse when touched by hand (earthing through your body!).',
          'During thunderstorms, vigorous air/water currents separate positive charges near cloud tops and negative charges near cloud bottoms, inducing positive charge near the ground until electric discharge jumps as lightning. A metal lightning rod higher than the building safely conducts strokes straight underground.',
          'Earthquakes occur along tectonic plate boundaries (fault zones); seismographs record seismic waves, and the Richter scale is non-linear: an increase of 2 on the scale means 1000× more destructive energy! During a quake, drop under a sturdy table away from glass/tall shelves indoors, or stay in clear open ground away from buildings and power lines outdoors.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Electroscope Strips Collapse When Touched',
        problem: 'Two charged foil strips in an electroscope diverge widely, then collapse immediately when you touch the metal cap with your bare finger. Why?',
        steps: [
          'Your human body conducts electricity and touches the ground/floor.',
          'Charge flows off the strips through your body into the Earth (earthing), leaving the strips uncharged so they fall back together.',
        ],
        answerCheck: 'Explains earthing cleanly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking magnitude 6 on the Richter scale is only slightly stronger than magnitude 4',
        whyItHappens: 'Assuming a linear scale.',
        howToAvoid: 'Every +2 step in Richter magnitude represents ~1000 times more destructive energy.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-15-1',
        difficulty: 'basic',
        question: 'Why does a charged balloon repel another similarly charged balloon, yet attract an uncharged paper bit or unlike-charged refill?',
        hint: 'Like vs unlike/induced charges.',
        solution: 'Like charges repel each other, whereas unlike charges attract (and a charged balloon induces opposite charge on nearby neutral paper).',
      },
      {
        id: 'pq-8-sci-15-2',
        difficulty: 'intermediate',
        question: 'Why is standing under a tall tree or carrying an umbrella with a metallic tip dangerous during a thunderstorm?',
        hint: 'Pointed high conductors attract lightning discharge.',
        solution: 'Lightning strikes the tallest nearby point or good conductor; standing under tall trees or holding metal-tipped umbrellas makes you an easy discharge path.',
      },
      {
        id: 'pq-8-sci-15-3',
        difficulty: 'challenging',
        question: 'State three practical safety actions to take if an earthquake hits while you are indoors at home.',
        hint: 'Table shelter, heavy objects, and bed protection.',
        solution: '(1) Take shelter under a sturdy table until shaking stops; (2) stay away from tall heavy shelves, mirrors, and glass windows that could fall; (3) if in bed, do not get up—protect your head with a pillow.',
      },
    ],
    recap: ['Can I explain electroscope divergence/earthing, lightning rods, and earthquake precautions?'],
    verification: { source: 'NCERT Class 8 Science Ch. 12/15 core physics', status: 'verified-core' },
  },

  '8:science:light': {
    topicTitle: 'Laws of Reflection, Multiple Images, Dispersion & Human Eye',
    duration: '22 mins',
    description: 'Apply both laws of reflection, compare regular vs diffused reflection, calculate kaleidoscope multiple images, and understand the human eye and Braille.',
    objectives: [
      'State both laws of reflection (∠i = ∠r; incident ray, normal, reflected ray lie in one plane).',
      'Distinguish regular (smooth mirror) vs diffused (rough paper) reflection—noting BOTH obey the laws of reflection.',
      'Calculate multiple images at angle θ and identify human eye parts (cornea, iris, pupil, lens, retina rods/cones, blind spot).',
    ],
    prerequisites: ['Plane mirror lateral inversion basics (Class 7).'],
    keyFormulasOrConcepts: [
      { label: 'Laws of Reflection', formulaOrRule: '∠i = ∠r  (measured from the NORMAL, not the mirror surface!)' },
      { label: 'Multiple Images (Angle θ)', formulaOrRule: 'Number of images ≈ (360° / θ) − 1  (for symmetric divisors like 90°→3, 60°→5)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Reflection, Dispersion & Human Eye Care',
        content: [
          'Diffused reflection off rough surfaces does NOT mean the laws of reflection fail—each microscopic ray still obeys ∠i = ∠r, simply bouncing in different directions because surface normals point differently!',
          'Human eye: Cornea (transparent front window); Iris (coloured diaphragm controlling pupil size—expands pupil in dim light, shrinks it in bright light); Lens focuses light onto Retina (Cones detect bright light and colour; Rods detect dim light); Blind spot at optic nerve junction has NO sensory cells; Persistence of vision (~1/16 s) creates smooth cinema animation.',
          'Eat Vitamin A-rich foods (carrots, spinach, papaya, mango) to protect night vision, never look straight at the Sun or lasers, and use Braille (Louis Braille’s 6-dot tactile system) for visually impaired readers.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Finding Angle of Incidence from Mirror Surface Angle',
        problem: 'A light ray strikes a plane mirror making an angle of 35° with the MIRROR SURFACE. Find the angle of incidence and angle of reflection.',
        steps: [
          'The normal is perpendicular (90°) to the mirror surface.',
          'Angle of incidence i = 90° − 35° = 55°.',
          'By law of reflection, angle of reflection r = i = 55°.',
        ],
        answerCheck: 'Total angle between incident and reflected ray = 55° + 55° = 110° ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Measuring angle of incidence from the mirror surface instead of the normal',
        whyItHappens: 'Forgetting the normal is 90° to the mirror.',
        howToAvoid: 'Draw the perpendicular dashed NORMAL line first and measure both ∠i and ∠r from that line.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-16-1',
        difficulty: 'basic',
        question: 'If the angle between the incident ray and reflected ray is 80°, what is the angle of incidence?',
        hint: 'i = r and i + r = 80°.',
        solution: '2i = 80° ⇒ i = 40°.',
      },
      {
        id: 'pq-8-sci-16-2',
        difficulty: 'intermediate',
        question: 'How many images of a candle are seen when it is placed between two plane mirrors inclined at 90°?',
        hint: 'Use (360° / 90°) − 1.',
        solution: '(360 / 90) − 1 = 4 − 1 = 3 images.',
      },
      {
        id: 'pq-8-sci-16-3',
        difficulty: 'challenging',
        question: 'Explain why an owl sees very well at night whereas an eagle sees sharply during bright daylight.',
        hint: 'Compare rod cells vs cone cells on the retina.',
        solution: 'An owl’s retina has a large number of rod cells (sensitive to dim light) and a large cornea/pupil, whereas a day bird like an eagle has more cone cells (sensitive to bright light and detail/colour) and fewer rods.',
      },
    ],
    recap: ['Can I measure ∠i and ∠r from the normal and distinguish rods, cones, iris, and blind spot?'],
    verification: { source: 'NCERT Class 8 Science Ch. 13/16 core optics', status: 'verified-core' },
  },

  '8:science:stars and the solar system': {
    topicTitle: 'Moon Phases, Constellations, Planets & Artificial Satellites',
    duration: '18 mins',
    description: 'Explain why Moon phases occur, identify major constellations (Ursa Major, Orion) and the Pole Star, and compare inner vs outer planets.',
    objectives: [
      'Explain why we see changing Moon phases (relative Sun–Moon–Earth geometry) and always the same side of the Moon.',
      'Use Ursa Major (Saptarishi) to locate Polaris (Pole Star) and distinguish stars from planets.',
      'Compare inner terrestrial planets (Mercury–Mars) with outer gas giants (Jupiter–Neptune), comets, asteroids, and artificial satellites.',
    ],
    prerequisites: ['Day/night Earth rotation and basic gravity.'],
    keyFormulasOrConcepts: [
      { label: 'Light-Year', formulaOrRule: 'Distance travelled by light in one year (unit of DISTANCE, not time! ≈ 9.46 × 10¹² km)' },
      { label: 'Inner vs Outer Planets', formulaOrRule: 'Inner (rocky, few/no moons): Mercury, Venus, Earth, Mars | Outer (gaseous, rings, many moons): Jupiter, Saturn, Uranus, Neptune' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Moon, Stars & Solar System',
        content: [
          'The Moon reflects sunlight; as it orbits Earth every ~29.5 days, we see varying fractions of its sunlit half (New Moon → Crescent → Half → Full Moon). Its rotation time equals its orbital period, keeping one side facing Earth.',
          'Pole Star (Dhruva Tara) appears stationary because it lies nearly along Earth’s northern rotation axis; trace the two pointer stars at the front of Ursa Major’s ladle straight north ~5× their spacing to find it. Venus and Uranus rotate east-to-west (opposite Earth).',
          'Artificial satellites (INSAT, IRS, EDUSAT) orbit close to Earth for weather forecasting, telecommunications, remote sensing, and GPS.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Stars Appear to Move East-to-West While Polaris Stays Still',
        problem: 'Explain why constellations appear to drift east-to-west overnight while the Pole Star barely moves.',
        steps: [
          'Earth rotates on its axis from WEST to EAST, making the whole sky appear to turn opposite (east to west).',
          'Polaris sits directly above Earth’s North Pole along that rotation axis, so it stays in the same spot.',
        ],
        answerCheck: 'Links Earth’s W→E spin to apparent sky drift and polar axis alignment ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking a "light-year" measures time or that a shooting star is a real star falling',
        whyItHappens: 'Literal words "year" and "star".',
        howToAvoid: 'A light-year measures cosmic DISTANCE; a shooting star (meteor) is a small rocky fragment burning up by friction in Earth’s atmosphere.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-17-1',
        difficulty: 'basic',
        question: 'Why does Venus appear brightest in the sky even though it is not the largest planet?',
        hint: 'Consider its distance from Earth and thick reflective clouds.',
        solution: 'Venus is Earth’s closest planetary neighbour and is wrapped in dense clouds that reflect ~70% of sunlight.',
      },
      {
        id: 'pq-8-sci-17-2',
        difficulty: 'intermediate',
        question: 'Distinguish between a meteor (shooting star) and a meteorite.',
        hint: 'Burns up completely vs reaches the ground.',
        solution: 'A meteor burns up completely from atmospheric friction, leaving a bright streak in the sky; a larger fragment that survives and lands on Earth’s surface is called a meteorite.',
      },
      {
        id: 'pq-8-sci-17-3',
        difficulty: 'challenging',
        question: 'If a star is 8 light-years away from Earth, what does that distance mean in terms of time for its light to reach us?',
        hint: 'Light travels 1 light-year in 1 year.',
        solution: 'Its light takes 8 years to reach Earth—meaning when we see that star tonight, we are seeing light that left the star 8 years ago.',
      },
    ],
    recap: ['Can I distinguish stars vs planets, meteors vs meteorites, and locate the Pole Star?'],
    verification: { source: 'NCERT Class 8 Science Ch. 17 (classic) astronomy', status: 'verified-core' },
  },

  '8:science:pollution of air and water': {
    topicTitle: 'Air & Water Pollutants, Greenhouse Effect, Acid Rain & Potable Water',
    duration: '18 mins',
    description: 'Identify major air and water pollutants, explain acid rain ("marble cancer") and greenhouse warming, and outline safe water purification.',
    objectives: [
      'Identify CO, SO₂, NO₂, CFCs, and SPM as air pollutants and explain Taj Mahal’s "marble cancer".',
      'Distinguish the natural greenhouse effect (essential for life) from enhanced global warming.',
      'Explain eutrophication from fertilisers, industrial/sewage water pollution, and potable water treatment (filtration, boiling, chlorination).',
    ],
    prerequisites: ['Basic atmospheric gases (N₂, O₂, CO₂) and states of water.'],
    keyFormulasOrConcepts: [
      { label: 'Acid Rain', formulaOrRule: 'SO₂ and NO₂ react with atmospheric water vapour → H₂SO₄ & HNO₃ rain → corrodes marble (CaCO₃)' },
      { label: 'Carbon Monoxide Hazard', formulaOrRule: 'CO from incomplete combustion reduces blood’s oxygen-carrying capacity.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Air & Water Protection',
        content: [
          'Pollutants around Agra (Mathura refinery, rubber/auto factories) released SO₂ and NO₂, forming acid rain that pitted Taj Mahal’s white marble ("marble cancer")—prompting CNG/LPG switches and clean-fuel zones.',
          'Greenhouse gases (CO₂, CH₄, N₂O, water vapour) trap outgoing infrared heat; excessive fossil fuel burning + deforestation raises global temperatures, melting glaciers.',
          'Water eutrophication: excess farm nitrates/phosphates wash into ponds, triggering dense algal blooms whose decay consumes dissolved oxygen and suffocates fish. Make water potable by filtration, boiling, or measured chlorination, and follow Reduce–Reuse–Recycle.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Excessive Fertilisers Kill Pond Fish',
        problem: 'How can washing chemical fertilisers off a farm field end up suffocating fish in a nearby pond?',
        steps: [
          'Nitrates and phosphates nourish rapid overgrowth of algae on the pond surface.',
          'When algae die, decomposers multiply and consume dissolved oxygen in the water, suffocating fish and aquatic animals.',
        ],
        answerCheck: 'Traces nutrient runoff → algal bloom → oxygen depletion cleanly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Calling the greenhouse effect purely bad',
        whyItHappens: 'Confusing natural warming with runaway global warming.',
        howToAvoid: 'Without the natural greenhouse effect, Earth would be frozen and uninhabitable; the problem is ENHANCED greenhouse warming from excess CO₂/methane.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sci-18-1',
        difficulty: 'basic',
        question: 'Why does clear, transparent river water not automatically mean it is safe (potable) to drink?',
        hint: 'Think of invisible dissolved salts and microbes.',
        solution: 'Water that looks clear may still contain invisible disease-causing microorganisms and dissolved toxic chemicals; potable water must be filtered and disinfected (e.g., boiled or chlorinated).',
      },
      {
        id: 'pq-8-sci-18-2',
        difficulty: 'intermediate',
        question: 'How does acid rain cause "marble cancer" on monuments like the Taj Mahal?',
        hint: 'Sulphuric/nitric acid reacts with calcium carbonate marble.',
        solution: 'Industrial SO₂ and NO₂ mix with rain moisture to form sulphuric and nitric acids, which react chemically with calcium carbonate marble and corrode the surface.',
      },
      {
        id: 'pq-8-sci-18-3',
        difficulty: 'challenging',
        question: 'Suggest two household and two industrial steps to cut both air and water pollution.',
        hint: 'Public transport/CNG, tree planting, sewage treatment, water reuse.',
        solution: 'Household: switch to LPG/CNG or public transport/carpooling, and save/reuse household water (e.g., vegetable-rinse water for plants). Industrial: fit smokestack scrubbers and treat chemical effluents thoroughly before releasing into rivers.',
      },
    ],
    recap: ['Can I explain acid rain, greenhouse warming, eutrophication, and water purification?'],
    verification: { source: 'NCERT Class 8 Science Ch. 18 (classic) environmental science', status: 'verified-core' },
  },
};
