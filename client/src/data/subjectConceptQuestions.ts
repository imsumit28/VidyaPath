import type { ClassId, QuizQuestion } from '../types';

export interface SubjectQuestionEntry {
  keywords: string[];
  question: Omit<QuizQuestion, 'id'>;
}

/**
 * Curated, subject-accurate NCERT questions indexed by `${classId}-${subjectId}` (and subject fallbacks)
 * with chapter/topic keyword tags so chapter quizzes and PYQ/Mock papers always test real subject matter.
 */
export const SUBJECT_CONCEPT_BANK: Record<string, SubjectQuestionEntry[]> = {
  '8-mathematics': [
    {
      keywords: ['rational'],
      question: {
        questionText: 'Which rational number is its own reciprocal?',
        options: ['0', '1 and −1', '1/2', 'Only 0 and 1'],
        correctIndex: 1,
        explanation: 'The reciprocal of 1 is 1/1 = 1 and of −1 is 1/(−1) = −1. Zero has no reciprocal.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Rational Numbers (Reciprocal)',
      },
    },
    {
      keywords: ['linear', 'equation'],
      question: {
        questionText: 'Solve for x: (2x − 1)/3 = (x + 2)/2.',
        options: ['x = 4', 'x = 8', 'x = 2', 'x = −4'],
        correctIndex: 1,
        explanation: 'Cross-multiplying gives 2(2x − 1) = 3(x + 2) ⇒ 4x − 2 = 3x + 6 ⇒ x = 8.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Linear Equations in One Variable',
      },
    },
    {
      keywords: ['quadrilateral', 'polygon'],
      question: {
        questionText: 'What is the measure of each exterior angle of a regular octagon?',
        options: ['45°', '60°', '135°', '36°'],
        correctIndex: 0,
        explanation: 'Sum of exterior angles of any convex polygon is 360°. For 8 sides, 360° / 8 = 45°.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Exterior Angles of Polygons',
      },
    },
    {
      keywords: ['square', 'root'],
      question: {
        questionText: 'What is the smallest natural number by which 180 must be multiplied to make it a perfect square?',
        options: ['2', '3', '5', '6'],
        correctIndex: 2,
        explanation: '180 = 2² × 3² × 5¹. Multiplying by 5 pairs the remaining factor 5 to give 900 = 30².',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Prime Factorisation & Squares',
      },
    },
    {
      keywords: ['cube', 'root'],
      question: {
        questionText: 'The cube root of 13824 is:',
        options: ['22', '24', '26', '28'],
        correctIndex: 1,
        explanation: '13824 = 2⁹ × 3³ = (2³ × 3)³ = 24³.',
        difficulty: 'medium',
        questionType: 'MCQ',
        keyConcept: 'Cubes and Cube Roots',
      },
    },
    {
      keywords: ['comparing', 'quantities', 'interest', 'discount'],
      question: {
        questionText: 'Find the compound interest on ₹10,000 for 2 years at 10% per annum compounded annually.',
        options: ['₹2,000', '₹2,100', '₹1,210', '₹2,200'],
        correctIndex: 1,
        explanation: 'A = 10000(1 + 10/100)² = 10000 × 1.21 = ₹12,100. CI = 12,100 − 10,000 = ₹2,100.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Compound Interest',
      },
    },
    {
      keywords: ['algebraic', 'identity', 'factorisation'],
      question: {
        questionText: 'Factorising x² − 10x + 25 gives:',
        options: ['(x + 5)²', '(x − 5)²', '(x − 5)(x + 5)', '(x − 25)(x − 1)'],
        correctIndex: 1,
        explanation: 'Using (a − b)² = a² − 2ab + b², x² − 2(x)(5) + 5² = (x − 5)².',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Algebraic Identities & Factorisation',
      },
    },
    {
      keywords: ['mensuration', 'area', 'volume'],
      question: {
        questionText: 'The curved surface area of a cylinder of radius 7 cm and height 10 cm (π = 22/7) is:',
        options: ['220 cm²', '440 cm²', '748 cm²', '1540 cm²'],
        correctIndex: 1,
        explanation: 'CSA = 2πrh = 2 × (22/7) × 7 × 10 = 440 cm².',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Mensuration of Cylinder',
      },
    },
    {
      keywords: ['exponent', 'power'],
      question: {
        questionText: 'Evaluate (3⁻¹ + 4⁻¹) × 12:',
        options: ['7', '1', '12', '5'],
        correctIndex: 0,
        explanation: '(1/3 + 1/4) × 12 = (7/12) × 12 = 7.',
        difficulty: 'hard',
        questionType: 'Competency',
        keyConcept: 'Negative Exponents',
      },
    },
    {
      keywords: ['proportion', 'graph', 'data', 'playing'],
      question: {
        questionText: 'If 15 workers can build a wall in 48 hours, how many workers are needed to finish the same wall in 30 hours?',
        options: ['20 workers', '24 workers', '25 workers', '30 workers'],
        correctIndex: 1,
        explanation: 'Inverse proportion: x₁y₁ = x₂y₂ ⇒ 15 × 48 = w × 30 ⇒ w = 720 / 30 = 24 workers.',
        difficulty: 'hard',
        questionType: 'Case-Study',
        keyConcept: 'Inverse Proportion',
      },
    },
  ],
  '8-science': [
    {
      keywords: ['crop', 'microorganism'],
      question: {
        questionText: 'Which bacterium fixes atmospheric nitrogen in the root nodules of leguminous plants?',
        options: ['Lactobacillus', 'Rhizobium', 'Vibrio cholerae', 'Streptococcus'],
        correctIndex: 1,
        explanation: 'Rhizobium lives symbiotically in root nodules of legumes and converts atmospheric nitrogen into usable compounds.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Nitrogen Fixation (Microorganisms)',
      },
    },
    {
      keywords: ['metal', 'non-metal', 'material'],
      question: {
        questionText: 'Why is sodium stored immersed in kerosene oil?',
        options: [
          'It is a soft metal that melts in air',
          'It reacts vigorously with oxygen and moisture in air',
          'Kerosene increases its electrical conductivity',
          'It dissolves in water without reaction',
        ],
        correctIndex: 1,
        explanation: 'Sodium is highly reactive and catches fire on exposure to air and water, so it is stored under kerosene.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Reactivity of Metals',
      },
    },
    {
      keywords: ['combustion', 'flame', 'coal', 'petroleum'],
      question: {
        questionText: 'Which zone of a candle flame is the hottest and appears blue?',
        options: [
          'Outermost zone of complete combustion',
          'Middle yellow luminous zone',
          'Innermost dark zone of unburnt wax vapours',
          'Lower wick base',
        ],
        correctIndex: 0,
        explanation: 'Complete combustion occurs in the outermost zone due to full oxygen availability, making it the hottest.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Zones of a Flame',
      },
    },
    {
      keywords: ['cell', 'reproduction', 'adolescence'],
      question: {
        questionText: 'Which organelle contains chlorophyll and performs photosynthesis in plant cells?',
        options: ['Mitochondria', 'Chloroplast (plastid)', 'Golgi body', 'Ribosome'],
        correctIndex: 1,
        explanation: 'Chloroplasts are green plastids containing chlorophyll that trap light energy for photosynthesis.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Plant Cell Organelles',
      },
    },
    {
      keywords: ['force', 'pressure', 'friction'],
      question: {
        questionText: 'If a force of 120 N acts uniformly over an area of 0.4 m², what is the pressure exerted?',
        options: ['48 Pa', '300 Pa', '120 Pa', '30 Pa'],
        correctIndex: 1,
        explanation: 'Pressure P = Force / Area = 120 / 0.4 = 300 Pa.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Force and Pressure (P = F/A)',
      },
    },
    {
      keywords: ['sound', 'light', 'electric', 'phenomena'],
      question: {
        questionText: 'Assertion (A): In electroplating, the object to be coated is connected to the cathode (negative electrode).\nReason (R): Positively charged metal ions in the electrolyte migrate toward the negative cathode and deposit there.',
        options: [
          'Both A and R are true, and R is the correct explanation of A',
          'Both A and R are true, but R is not the correct explanation of A',
          'A is true, but R is false',
          'A is false, but R is true',
        ],
        correctIndex: 0,
        explanation: 'Metal cations carry positive charge and gain electrons at the cathode, forming a uniform coating.',
        difficulty: 'hard',
        questionType: 'Assertion-Reasoning',
        keyConcept: 'Electroplating (Chemical Effects)',
      },
    },
    {
      keywords: ['light', 'stars', 'solar', 'air', 'water', 'conservation'],
      question: {
        questionText: 'An incident ray strikes a plane mirror making an angle of 35° with the mirror surface. What is the angle of reflection?',
        options: ['35°', '55°', '70°', '90°'],
        correctIndex: 1,
        explanation: 'Angle of incidence i = 90° − 35° = 55° (measured from the normal). By laws of reflection, r = i = 55°.',
        difficulty: 'hard',
        questionType: 'Competency',
        keyConcept: 'Laws of Reflection',
      },
    },
  ],
  '8-english': [
    {
      keywords: ['christmas', 'tsunami', 'glimpses', 'bepin', 'summit', 'jody', 'cambridge', 'monsoon', 'stone'],
      question: {
        questionText: 'In "The Best Christmas Present in the World", what did the tin box inside the roll-top desk contain?',
        options: [
          'Jim Macpherson’s last letter to Connie describing the 1914 Christmas truce',
          'A deed to a house in Bridport',
          'A gold watch from Hans Wolf',
          'A military medal and passport',
        ],
        correctIndex: 0,
        explanation: 'The narrator found a black tin box holding Jim Macpherson’s 1914 letter to Connie.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'The Best Christmas Present',
      },
    },
    {
      keywords: ['tsunami', 'jody', 'summit', 'cambridge', 'monsoon'],
      question: {
        questionText: 'Why did Jody insist on bringing the fawn home in "This is Jody’s Fawn"?',
        options: [
          'Because the doe had been killed to save Penny’s life, leaving the fawn helpless',
          'Because he wanted to sell the fawn at the town fair',
          'Because Mill-wheel ordered him to catch it',
          'Because the fawn was destroying crops',
        ],
        correctIndex: 0,
        explanation: 'Jody felt morally responsible because the doe’s heart and liver saved his father from snakebite.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Responsibility & Empathy (Jody’s Fawn)',
      },
    },
    {
      keywords: ['grammar', 'present', 'past', 'letter', 'stone', 'bepin', 'glimpses'],
      question: {
        questionText: 'Choose the correct passive-voice transformation of: "The students cleaned the science laboratory."',
        options: [
          'The science laboratory was cleaned by the students.',
          'The science laboratory is cleaned by the students.',
          'The science laboratory has been cleaned by the students.',
          'The students were cleaned by the science laboratory.',
        ],
        correctIndex: 0,
        explanation: 'Simple past active ("cleaned") transforms to "was/were + past participle" ("was cleaned").',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Active & Passive Voice',
      },
    },
    {
      keywords: ['cambridge', 'summit', 'tsunami', 'monsoon', 'christmas'],
      question: {
        questionText: 'Convert into indirect speech: Riya said to me, "Have you completed the assignment?"',
        options: [
          'Riya asked me if I had completed the assignment.',
          'Riya asked me that have I completed the assignment.',
          'Riya told me whether I complete the assignment.',
          'Riya asked me if I have completed the assignment.',
        ],
        correctIndex: 0,
        explanation: 'Yes/no direct questions use "if/whether" and backshift present perfect ("have completed") to past perfect ("had completed").',
        difficulty: 'hard',
        questionType: 'Competency',
        keyConcept: 'Reported Speech',
      },
    },
  ],
  '8-social-science': [
    {
      keywords: ['trade', 'territory', 'ruling', 'countryside', 'rebel', '1857', 'national', 'independence'],
      question: {
        questionText: 'Who introduced the Permanent Settlement in Bengal in 1793?',
        options: ['Lord Dalhousie', 'Lord Cornwallis', 'Warren Hastings', 'Robert Clive'],
        correctIndex: 1,
        explanation: 'Charles Cornwallis introduced the Permanent Settlement in 1793, fixing land revenue with zamindars.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Colonial Revenue Systems',
      },
    },
    {
      keywords: ['rebel', '1857', 'tribal', 'dikus', 'birsa'],
      question: {
        questionText: 'Which immediate military cause triggered the Revolt of 1857 among sepoys at Meerut?',
        options: [
          'Introduction of Enfield rifle cartridges rumoured to be greased with cow and pig fat',
          'Abolition of salt tax across Bengal',
          'Opening of the first railway line in Bombay',
          'Introduction of English medium schools',
        ],
        correctIndex: 0,
        explanation: 'Sepoys had to bite the greased cartridges before loading, offending both Hindu and Muslim religious beliefs.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Revolt of 1857',
      },
    },
    {
      keywords: ['constitution', 'secularism', 'parliament', 'law', 'judiciary', 'marginalisation', 'public'],
      question: {
        questionText: 'Which Fundamental Right guarantees citizens the right to move the Supreme Court or High Court if their rights are violated?',
        options: [
          'Right to Equality',
          'Right to Constitutional Remedies (Article 32)',
          'Right against Exploitation',
          'Cultural and Educational Rights',
        ],
        correctIndex: 1,
        explanation: 'Dr. B.R. Ambedkar called the Right to Constitutional Remedies the "heart and soul" of the Constitution.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Indian Constitution & Fundamental Rights',
      },
    },
    {
      keywords: ['resource', 'soil', 'water', 'mineral', 'agriculture', 'industr', 'human'],
      question: {
        questionText: 'Which farming method involves growing crops on stepped slopes of hills to reduce soil erosion by surface runoff?',
        options: ['Shifting cultivation', 'Terrace farming', 'Overgrazing', 'Monoculture'],
        correctIndex: 1,
        explanation: 'Terrace farming creates flat steps on steep slopes, slowing water flow and preventing soil erosion.',
        difficulty: 'medium',
        questionType: 'MCQ',
        keyConcept: 'Soil Conservation Methods',
      },
    },
  ],
  '9-mathematics': [
    {
      keywords: ['number', 'system'],
      question: {
        questionText: 'Rationalising the denominator of 1 / (√7 − √6) gives:',
        options: ['√7 − √6', '√7 + √6', '(√7 + √6)/13', '√42'],
        correctIndex: 1,
        explanation: 'Multiply numerator and denominator by (√7 + √6): (√7 + √6) / (7 − 6) = √7 + √6.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Rationalising the Denominator',
      },
    },
    {
      keywords: ['polynomial'],
      question: {
        questionText: 'If x + 1 is a factor of 2x² + kx, then the value of k is:',
        options: ['−2', '2', '0', '4'],
        correctIndex: 1,
        explanation: 'By Factor Theorem, p(−1) = 0 ⇒ 2(−1)² + k(−1) = 0 ⇒ k = 2.',
        difficulty: 'medium',
        questionType: 'PYQ',
        keyConcept: 'Factor Theorem',
      },
    },
    {
      keywords: ['coordinate', 'linear'],
      question: {
        questionText: 'If (2, 0) is a solution of the linear equation 2x + 3y = k, then k equals:',
        options: ['2', '4', '5', '6'],
        correctIndex: 1,
        explanation: 'Substituting x = 2, y = 0 gives 2(2) + 3(0) = k ⇒ k = 4.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Linear Equations in Two Variables',
      },
    },
    {
      keywords: ['euclid', 'line', 'angle', 'triangle', 'quadrilateral', 'circle'],
      question: {
        questionText: 'Two angles are supplementary and one is 36° more than the other. What is the measure of the larger angle?',
        options: ['72°', '108°', '98°', '126°'],
        correctIndex: 1,
        explanation: 'x + (x + 36) = 180° ⇒ 2x = 144° ⇒ x = 72°, so larger angle = 108°.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Lines and Angles',
      },
    },
    {
      keywords: ['heron', 'surface', 'volume'],
      question: {
        questionText: 'What is the total surface area of a solid hemisphere of radius 7 cm (π = 22/7)?',
        options: ['308 cm²', '462 cm²', '616 cm²', '154 cm²'],
        correctIndex: 1,
        explanation: 'TSA of solid hemisphere = 3πr² = 3 × (22/7) × 7 × 7 = 462 cm².',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Surface Area of Hemisphere',
      },
    },
    {
      keywords: ['statistic', 'data'],
      question: {
        questionText: 'In a histogram with unequal class widths, the heights of rectangles are proportional to:',
        options: [
          'Class marks',
          'Adjusted frequency (frequency density = frequency / class width × min width)',
          'Cumulative frequency',
          'Upper class limit',
        ],
        correctIndex: 1,
        explanation: 'When class sizes vary, area must stay proportional to frequency, so heights use adjusted frequency.',
        difficulty: 'hard',
        questionType: 'Competency',
        keyConcept: 'Histograms with Varying Widths',
      },
    },
  ],
  '9-science': [
    {
      keywords: ['matter', 'pure', 'atom', 'molecule'],
      question: {
        questionText: 'What is the molar mass of calcium carbonate (CaCO₃)? (Ca = 40, C = 12, O = 16 u)',
        options: ['84 g/mol', '100 g/mol', '116 g/mol', '68 g/mol'],
        correctIndex: 1,
        explanation: '40 + 12 + (3 × 16) = 40 + 12 + 48 = 100 g/mol.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Molecular & Molar Mass',
      },
    },
    {
      keywords: ['atom', 'structure'],
      question: {
        questionText: 'An element X has atomic number 13 and mass number 27. How many neutrons and valence electrons does it have?',
        options: [
          '14 neutrons, 3 valence electrons',
          '13 neutrons, 3 valence electrons',
          '14 neutrons, 5 valence electrons',
          '27 neutrons, 1 valence electron',
        ],
        correctIndex: 0,
        explanation: 'Neutrons = 27 − 13 = 14. Configuration is 2, 8, 3, so valence electrons = 3.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Atomic Number, Mass & Valency',
      },
    },
    {
      keywords: ['cell', 'life', 'tissue', 'food'],
      question: {
        questionText: 'Which plant tissue provides flexibility without breaking to tendrils and young stems?',
        options: ['Parenchyma', 'Collenchyma', 'Sclerenchyma', 'Xylem vessels'],
        correctIndex: 1,
        explanation: 'Collenchyma has thickened corners with living cells that confer mechanical flexibility.',
        difficulty: 'medium',
        questionType: 'MCQ',
        keyConcept: 'Simple Permanent Plant Tissues',
      },
    },
    {
      keywords: ['motion', 'force', 'gravitation', 'work', 'energy', 'sound'],
      question: {
        questionText: 'A body starting from rest accelerates uniformly at 2 m/s² for 5 seconds. What distance does it cover?',
        options: ['10 m', '25 m', '50 m', '12.5 m'],
        correctIndex: 1,
        explanation: 'Using s = ut + ½at² with u = 0: s = 0 + ½ × 2 × 5² = 25 m.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Equations of Motion',
      },
    },
    {
      keywords: ['gravitation', 'work', 'energy', 'sound'],
      question: {
        questionText: 'Assertion (A): An object of mass 10 kg weighs less on the Moon than on Earth.\nReason (R): Acceleration due to gravity on the Moon is roughly 1/6th of that on Earth, while mass remains invariant.',
        options: [
          'Both A and R are true, and R is the correct explanation of A',
          'Both A and R are true, but R is not the correct explanation of A',
          'A is true, but R is false',
          'A is false, but R is true',
        ],
        correctIndex: 0,
        explanation: 'Weight W = mg depends on local g (~1/6 on Moon), whereas mass m is constant.',
        difficulty: 'hard',
        questionType: 'Assertion-Reasoning',
        keyConcept: 'Mass vs Weight (Gravitation)',
      },
    },
  ],
  '9-english': [
    {
      keywords: ['fun', 'sound', 'little', 'mind', 'snake', 'childhood', 'packing', 'reach', 'bond', 'kathmandu'],
      question: {
        questionText: 'In "The Fun They Had", why was Margie disappointed after the County Inspector repaired her mechanical teacher?',
        options: [
          'He finished quickly and reassembled it so she had to resume tests immediately',
          'He deleted all her history lessons',
          'He transferred her to Tommy’s house',
          'He made the geography sector much harder',
        ],
        correctIndex: 0,
        explanation: 'Margie had hoped the Inspector would take her mechanical teacher away for a month as had happened to Tommy.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'The Fun They Had',
      },
    },
    {
      keywords: ['sound', 'glennie', 'bismillah', 'reach', 'santosh'],
      question: {
        questionText: 'How did Evelyn Glennie perceive musical notes despite being profoundly deaf?',
        options: [
          'By sensing sound vibrations through different parts of her body and bare feet',
          'By reading sheet music from across the stage only',
          'By using an amplified electronic cochlear implant',
          'By following the conductor’s lip movements exclusively',
        ],
        correctIndex: 0,
        explanation: 'Percussionist Ron Forbes tuned two drums to different notes and taught Evelyn to feel vibrations across her body.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'The Sound of Music (Evelyn Glennie)',
      },
    },
    {
      keywords: ['mind', 'einstein', 'childhood', 'kalam'],
      question: {
        questionText: 'Which values did A.P.J. Abdul Kalam inherit from his parents in "My Childhood"?',
        options: [
          'Honesty, self-discipline, faith in goodness, and deep kindness',
          'Political ambition and strict isolation from neighbours',
          'Desire for commercial wealth above education',
          'Refusal to study science outside Rameswaram',
        ],
        correctIndex: 0,
        explanation: 'Kalam explicitly credits his father Jainulabdeen for honesty/self-discipline and his mother Ashiamma for kindness.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'My Childhood',
      },
    },
    {
      keywords: ['grammar', 'diary', 'road', 'snake', 'kathmandu', 'bond'],
      question: {
        questionText: 'Select the grammatically correct sentence using subject–verb agreement:',
        options: [
          'Neither the teacher nor the students were present in the hall.',
          'Neither the teacher nor the students was present in the hall.',
          'Each of the participants have submitted their entries.',
          'The quality of these textbooks are very good.',
        ],
        correctIndex: 0,
        explanation: 'With "neither...nor", the verb agrees with the nearer subject ("students" → plural "were").',
        difficulty: 'hard',
        questionType: 'Competency',
        keyConcept: 'Subject–Verb Agreement',
      },
    },
  ],
  '9-social-science': [
    {
      keywords: ['french', 'revolution', 'socialism', 'russian', 'nazism', 'hitler', 'forest', 'pastoral'],
      question: {
        questionText: 'In 18th-century France, which social estate bore the entire burden of direct taxes like taille?',
        options: ['The First Estate (Clergy)', 'The Second Estate (Nobility)', 'The Third Estate', 'Only the Monarch’s court'],
        correctIndex: 2,
        explanation: 'The Clergy and Nobility enjoyed tax exemptions; the Third Estate paid both feudal dues and state taxes.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'The French Revolution (Three Estates)',
      },
    },
    {
      keywords: ['nazism', 'hitler', 'russian', 'socialism'],
      question: {
        questionText: 'Which treaty imposed harsh territorial and economic reparations on Germany after World War I, fuelling resentment exploited by Hitler?',
        options: ['Treaty of Vienna', 'Treaty of Versailles', 'Pact of Steel', 'Treaty of Brest-Litovsk'],
        correctIndex: 1,
        explanation: 'The Treaty of Versailles (1919) forced Germany to pay £6 billion reparations and lose colonies and Rhineland demilitarisation.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Treaty of Versailles & Rise of Nazism',
      },
    },
    {
      keywords: ['india', 'size', 'physical', 'drainage', 'climate', 'vegetation', 'population'],
      question: {
        questionText: 'Which meridian (longitude) is taken as the Standard Meridian of India for Indian Standard Time (IST)?',
        options: ['68°7′ E', '82°30′ E', '97°25′ E', '77°30′ E'],
        correctIndex: 1,
        explanation: '82°30′ E passes through Mirzapur (Uttar Pradesh) and sets IST (UTC +5:30).',
        difficulty: 'medium',
        questionType: 'MCQ',
        keyConcept: 'India – Size and Location',
      },
    },
    {
      keywords: ['democracy', 'constitutional', 'electoral', 'institution', 'rights', 'palampur', 'poverty', 'food'],
      question: {
        questionText: 'Which body in India is responsible for conducting free and fair parliamentary and state assembly elections independently of the government?',
        options: ['NITI Aayog', 'Election Commission of India', 'Finance Commission', 'Parliamentary Secretariat'],
        correctIndex: 1,
        explanation: 'The Election Commission (CEC appointed under constitutional safeguards) conducts, supervises, and enforces the Model Code of Conduct.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Electoral Politics',
      },
    },
  ],
  '10-mathematics': [
    {
      keywords: ['linear', 'pair'],
      question: {
        questionText: 'For what value of k will the pair of equations 3x + y = 1 and (2k − 1)x + (k − 1)y = 2k + 1 have no solution?',
        options: ['k = 2', 'k = −2', 'k = 1', 'k = 0'],
        correctIndex: 0,
        explanation: 'No solution requires a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ⇒ 3/(2k − 1) = 1/(k − 1) ⇒ 3k − 3 = 2k − 1 ⇒ k = 2.',
        difficulty: 'medium',
        questionType: 'PYQ',
        keyConcept: 'Consistency of Linear Pairs',
      },
    },
    {
      keywords: ['arithmetic', 'progression'],
      question: {
        questionText: 'Which term of the AP 3, 8, 13, 18, ... is 78?',
        options: ['14th term', '16th term', '18th term', '15th term'],
        correctIndex: 1,
        explanation: 'a = 3, d = 5. aₙ = 3 + (n − 1)5 = 78 ⇒ 5(n − 1) = 75 ⇒ n − 1 = 15 ⇒ n = 16.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'nth Term of an AP',
      },
    },
    {
      keywords: ['triangle', 'bpt'],
      question: {
        questionText: 'In △ABC, DE ∥ BC with AD = 2 cm, DB = 3 cm, and AE = 4 cm. The length of AC is:',
        options: ['6 cm', '8 cm', '10 cm', '12 cm'],
        correctIndex: 2,
        explanation: 'By BPT, AD/DB = AE/EC ⇒ 2/3 = 4/EC ⇒ EC = 6 cm, so AC = 4 + 6 = 10 cm.',
        difficulty: 'medium',
        questionType: 'PYQ',
        keyConcept: 'Basic Proportionality Theorem',
      },
    },
    {
      keywords: ['coordinate', 'distance', 'section'],
      question: {
        questionText: 'What is the distance of point P(−6, 8) from the origin O(0, 0)?',
        options: ['2 units', '10 units', '14 units', '√28 units'],
        correctIndex: 1,
        explanation: 'OP = √((−6)² + 8²) = √(36 + 64) = √100 = 10 units.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Distance Formula',
      },
    },
    {
      keywords: ['trigonometry', 'application', 'height'],
      question: {
        questionText: 'If sin θ + cos θ = √2 cos θ (θ acute), what is the value of tan θ?',
        options: ['√2 − 1', '√2 + 1', '1/√2', '1'],
        correctIndex: 0,
        explanation: 'Divide both sides by cos θ: tan θ + 1 = √2 ⇒ tan θ = √2 − 1.',
        difficulty: 'hard',
        questionType: 'Competency',
        keyConcept: 'Trigonometric Ratios & Identities',
      },
    },
    {
      keywords: ['circle', 'tangent', 'area', 'sector'],
      question: {
        questionText: 'Two tangents PA and PB from external point P to circle with centre O make ∠APB = 70°. What is ∠OAB?',
        options: ['35°', '40°', '55°', '70°'],
        correctIndex: 0,
        explanation: '∠AOB = 180° − 70° = 110°. In isosceles △OAB, ∠OAB = (180° − 110°)/2 = 35°.',
        difficulty: 'medium',
        questionType: 'PYQ',
        keyConcept: 'Tangents to a Circle',
      },
    },
    {
      keywords: ['surface', 'volume', 'statistic', 'probability'],
      question: {
        questionText: 'For a distribution with Mean = 24 and Median = 26, what is the Mode using the empirical relation?',
        options: ['25', '28', '30', '32'],
        correctIndex: 2,
        explanation: 'Mode = 3 Median − 2 Mean = 3(26) − 2(24) = 78 − 48 = 30.',
        difficulty: 'easy',
        questionType: 'PYQ',
        keyConcept: 'Empirical Formula (Statistics)',
      },
    },
  ],
  '10-science': [
    {
      keywords: ['acid', 'base', 'salt', 'ph'],
      question: {
        questionText: 'Which chemical compound is Plaster of Paris, used by doctors to support fractured bones?',
        options: ['CaSO₄ · 2H₂O', 'CaSO₄ · ½H₂O', 'CaCO₃', 'NaHCO₃'],
        correctIndex: 1,
        explanation: 'Heating gypsum (CaSO₄·2H₂O) at 373 K yields Plaster of Paris (calcium sulphate hemihydrate, CaSO₄·½H₂O).',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Common Salts & Formulas',
      },
    },
    {
      keywords: ['metal', 'non-metal', 'carbon', 'compound'],
      question: {
        questionText: 'Ethanol heated with excess concentrated H₂SO₄ at 443 K undergoes dehydration to form:',
        options: ['Ethane', 'Ethene', 'Ethanoic acid', 'Methane'],
        correctIndex: 1,
        explanation: 'Conc. H₂SO₄ acts as a dehydrating agent, removing H₂O from CH₃CH₂OH to form CH₂=CH₂ (ethene).',
        difficulty: 'medium',
        questionType: 'PYQ',
        keyConcept: 'Reactions of Ethanol',
      },
    },
    {
      keywords: ['control', 'coordination', 'reproduc', 'heredity', 'environment'],
      question: {
        questionText: 'Which plant hormone promotes cell elongation and phototropism, while abscisic acid inhibits growth?',
        options: ['Gibberellin', 'Auxin', 'Cytokinin', 'Ethylene'],
        correctIndex: 1,
        explanation: 'Auxin accumulates on the shaded side of shoots, stimulating faster cell elongation toward light.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Plant Hormones (Coordination)',
      },
    },
    {
      keywords: ['eye', 'colourful', 'electric', 'magnetic'],
      question: {
        questionText: 'A wire of resistance 16 Ω is stretched to double its length at constant volume. What is its new resistance?',
        options: ['8 Ω', '32 Ω', '64 Ω', '4 Ω'],
        correctIndex: 2,
        explanation: 'Doubling length halves area (A′ = A/2), so R′ = ρ(2l)/(A/2) = 4R = 64 Ω.',
        difficulty: 'hard',
        questionType: 'Competency',
        keyConcept: 'Resistance & Resistivity',
      },
    },
  ],
  '10-english': [
    {
      keywords: ['nelson', 'mandela', 'flying', 'anne', 'glimpses', 'mijbil', 'valli', 'sermon', 'proposal'],
      question: {
        questionText: 'In "Nelson Mandela: Long Walk to Freedom", what did Mandela describe as the "twin obligations" every person has?',
        options: [
          'Obligations to one’s family and obligations to one’s people, community, and country',
          'Obligations to wealth and obligations to military power',
          'Obligations to foreign allies and local courts',
          'Obligations to education and taxation',
        ],
        correctIndex: 0,
        explanation: 'Mandela explained that apartheid made it nearly impossible for a Black South African to fulfil both family and civic obligations.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Nelson Mandela: Long Walk to Freedom',
      },
    },
    {
      keywords: ['triumph', 'thief', 'midnight', 'trust', 'footprints', 'scientist', 'necklace', 'bholi', 'book'],
      question: {
        questionText: 'In "Bholi", why did Sulekha (Bholi) finally refuse to marry Bishamber Nath?',
        options: [
          'Because he humiliated her father by demanding ₹5,000 dowry after seeing her pockmarks',
          'Because her elder sister Champa objected to the wedding',
          'Because she wanted to move to a big city immediately',
          'Because her teacher advised her never to marry',
        ],
        correctIndex: 0,
        explanation: 'Education gave Bholi self-respect and courage to reject a greedy, heartless groom and care for her parents.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Character Transformation in Bholi',
      },
    },
    {
      keywords: ['diary', 'anne', 'frank', 'letter', 'lencho'],
      question: {
        questionText: 'In "From the Diary of Anne Frank", why did Anne decide to name her diary "Kitty"?',
        options: [
          'She wanted a true confidant she could trust completely since she felt unable to share deep thoughts with casual friends',
          'Because Kitty was the name of her pet cat in Amsterdam',
          'Her teacher Mr Keesing asked the entire class to keep pet diaries',
          'It was a traditional Dutch surname',
        ],
        correctIndex: 0,
        explanation: 'Despite having loving family and acquaintances, Anne felt lonely inside and treated Kitty as a loyal personal friend.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'From the Diary of Anne Frank',
      },
    },
    {
      keywords: ['valli', 'madam', 'bus', 'sermon', 'benares', 'kisa'],
      question: {
        questionText: 'In "The Sermon at Benares", why did Gautama Buddha ask Kisa Gotami to bring mustard seeds from a house untouched by death?',
        options: [
          'To help her realise gently through lived experience that death is universal and inevitable for all mortals',
          'To prepare a medicinal potion in the monastery',
          'Because mustard seeds were rare in Benares',
          'To test whether her neighbours were hospitable',
        ],
        correctIndex: 0,
        explanation: 'Every household had lost someone beloved, leading Kisa Gotami to overcome selfish grief and understand mortality.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Universality of Death (Sermon at Benares)',
      },
    },
  ],
  '10-social-science': [
    {
      keywords: ['europe', 'nationalism', 'print', 'global'],
      question: {
        questionText: 'Who was the chief architect of German unification using the policy of "Blood and Iron"?',
        options: ['Giuseppe Garibaldi', 'Otto von Bismarck', 'Count Cavour', 'Duke Metternich'],
        correctIndex: 1,
        explanation: 'Prussian Chief Minister Otto von Bismarck led three wars (Denmark, Austria, France) to unify Germany in 1871.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Unification of Germany',
      },
    },
    {
      keywords: ['resource', 'forest', 'water', 'agriculture', 'mineral', 'manufactur', 'lifelines'],
      question: {
        questionText: 'Which type of soil, also called regur soil, is ideal for growing cotton in the Deccan plateau?',
        options: ['Alluvial soil', 'Black soil', 'Laterite soil', 'Arid soil'],
        correctIndex: 1,
        explanation: 'Black (regur) soil has high moisture-retaining capacity and is rich in calcium carbonate, magnesium, and lime.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Soil Types in India',
      },
    },
    {
      keywords: ['power', 'federalism', 'gender', 'political', 'outcome', 'development', 'sector', 'money', 'globalisation'],
      question: {
        questionText: 'Which constitutional amendment (1992) made Panchayati Raj / local self-government constitutionally mandatory in India?',
        options: ['42nd Amendment', '73rd & 74th Amendments', '86th Amendment', '44th Amendment'],
        correctIndex: 1,
        explanation: 'The 73rd (rural Panchayats) and 74th (urban Municipalities) Amendments strengthened India’s third tier of federalism.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Decentralisation & Federalism',
      },
    },
    {
      keywords: ['money', 'credit', 'sector', 'development', 'globalisation'],
      question: {
        questionText: 'In Economics, what does "collateral" mean when taking a formal bank loan?',
        options: [
          'An asset owned by the borrower (such as land, building, or deposits) pledged to the lender until the loan is repaid',
          'The monthly interest paid in advance to the borrower',
          'A government subsidy given exclusively to SHGs',
          'The paper currency issued by commercial banks',
        ],
        correctIndex: 0,
        explanation: 'Banks require collateral as security against default; lack of collateral often pushes poorer households toward informal moneylenders.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Terms of Credit & Collateral',
      },
    },
  ],
  '11-mathematics': [
    {
      keywords: ['set', 'relation', 'function'],
      question: {
        questionText: 'If set A has 4 elements, how many total subsets (elements in power set P(A)) does A have?',
        options: ['8', '16', '12', '4'],
        correctIndex: 1,
        explanation: 'For n(A) = m, number of subsets = 2ᵐ = 2⁴ = 16.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Power Set & Subsets',
      },
    },
    {
      keywords: ['trigonometr'],
      question: {
        questionText: 'What is the exact value of tan 15°?',
        options: ['2 − √3', '2 + √3', '√3 − 1', '1 / √3'],
        correctIndex: 0,
        explanation: 'tan(45° − 30°) = (1 − 1/√3)/(1 + 1/√3) = (√3 − 1)/(√3 + 1) = 2 − √3.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Compound Angle Formulas',
      },
    },
    {
      keywords: ['complex', 'quadratic', 'inequalit'],
      question: {
        questionText: 'Find the multiplicative inverse of the complex number z = 4 − 3i:',
        options: ['(4 + 3i) / 25', '(4 − 3i) / 25', '(4 + 3i) / 7', '(3 + 4i) / 25'],
        correctIndex: 0,
        explanation: 'z⁻¹ = z̄ / |z|² = (4 + 3i) / (4² + 3²) = (4 + 3i) / 25.',
        difficulty: 'medium',
        questionType: 'PYQ',
        keyConcept: 'Complex Numbers (Inverse)',
      },
    },
    {
      keywords: ['permutation', 'combination', 'binomial', 'sequence', 'series'],
      question: {
        questionText: 'In how many distinct ways can the letters of the word "APPLE" be arranged?',
        options: ['120', '60', '24', '30'],
        correctIndex: 1,
        explanation: 'Total letters = 5, with P repeated twice: 5! / 2! = 120 / 2 = 60.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Permutations with Repetition',
      },
    },
    {
      keywords: ['straight', 'conic', 'three', 'limit', 'derivative', 'statistic', 'probability'],
      question: {
        questionText: 'Evaluate lim(x → 0) (sin 5x) / x:',
        options: ['0', '1', '5', '1/5'],
        correctIndex: 2,
        explanation: 'Write as 5 · lim(x→0) (sin 5x)/(5x) = 5 × 1 = 5.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Standard Trigonometric Limits',
      },
    },
  ],
  '11-physics': [
    {
      keywords: ['unit', 'measurement', 'motion', 'plane'],
      question: {
        questionText: 'A projectile is launched with speed u at angle θ. At what angle is its horizontal range maximum?',
        options: ['30°', '45°', '60°', '90°'],
        correctIndex: 1,
        explanation: 'Range R = (u² sin 2θ)/g is maximum when sin 2θ = 1 ⇒ 2θ = 90° ⇒ θ = 45°.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Projectile Motion Range',
      },
    },
    {
      keywords: ['law', 'work', 'energy', 'power', 'system', 'rotational'],
      question: {
        questionText: 'What is the moment of inertia of a uniform solid sphere of mass M and radius R about its diameter?',
        options: ['(1/2)MR²', '(2/5)MR²', '(2/3)MR²', 'MR²'],
        correctIndex: 1,
        explanation: 'Standard NCERT result: I_diameter = (2/5)MR² for a solid sphere (vs (2/3)MR² for hollow spherical shell).',
        difficulty: 'medium',
        questionType: 'MCQ',
        keyConcept: 'Moment of Inertia',
      },
    },
    {
      keywords: ['gravitation', 'solid', 'fluid', 'thermal', 'thermodynamics', 'kinetic', 'oscillation', 'wave'],
      question: {
        questionText: 'Assertion (A): In an adiabatic expansion of an ideal gas, the temperature of the gas decreases.\nReason (R): No heat enters or leaves the system (ΔQ = 0), so positive work done by the gas decreases its internal energy (ΔU = −ΔW).',
        options: [
          'Both A and R are true, and R is the correct explanation of A',
          'Both A and R are true, but R is not the correct explanation of A',
          'A is true, but R is false',
          'A is false, but R is true',
        ],
        correctIndex: 0,
        explanation: 'By First Law ΔQ = ΔU + ΔW with ΔQ = 0, positive expansion work makes ΔU negative, lowering temperature.',
        difficulty: 'hard',
        questionType: 'Assertion-Reasoning',
        keyConcept: 'First Law & Adiabatic Process',
      },
    },
    {
      keywords: ['gravitation', 'oscillation', 'wave', 'pendulum'],
      question: {
        questionText: 'For a satellite in a circular orbit near Earth’s surface, how does its escape speed v_e compare with its orbital speed v_o?',
        options: ['v_e = v_o', 'v_e = √2 v_o', 'v_e = 2 v_o', 'v_e = v_o / √2'],
        correctIndex: 1,
        explanation: 'Near Earth’s surface, v_o = √(gR) and v_e = √(2gR), so v_e = √2 v_o.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Escape vs Orbital Velocity',
      },
    },
  ],
  '11-chemistry': [
    {
      keywords: ['basic', 'mole', 'atom', 'classification', 'periodic'],
      question: {
        questionText: 'For an electron in the 3d orbital, what are the principal (n) and azimuthal (l) quantum numbers?',
        options: ['n = 3, l = 0', 'n = 3, l = 1', 'n = 3, l = 2', 'n = 3, l = 3'],
        correctIndex: 2,
        explanation: 'Shell number gives n = 3; s, p, d, f correspond to l = 0, 1, 2, 3 respectively.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Quantum Numbers',
      },
    },
    {
      keywords: ['bonding', 'molecular', 'structure'],
      question: {
        questionText: 'According to VSEPR theory, what is the hybridisation and molecular geometry of SF₆?',
        options: ['sp³d, Trigonal bipyramidal', 'sp³d², Octahedral', 'sp³, Tetrahedral', 'sp²d, Square planar'],
        correctIndex: 1,
        explanation: 'Sulphur has 6 bond pairs and 0 lone pairs in SF₆, giving sp³d² hybridisation and symmetrical octahedral shape.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'VSEPR & Hybridisation',
      },
    },
    {
      keywords: ['thermodynamics', 'equilibrium', 'redox', 'organic', 'hydrocarbon'],
      question: {
        questionText: 'A chemical process is spontaneous at constant temperature and pressure whenever:',
        options: ['ΔG > 0', 'ΔG = 0', 'ΔG < 0', 'ΔH > 0 and ΔS < 0'],
        correctIndex: 2,
        explanation: 'Gibbs free energy change ΔG = ΔH − TΔS must be negative (ΔG < 0) for spontaneity.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Gibbs Free Energy & Spontaneity',
      },
    },
    {
      keywords: ['organic', 'hydrocarbon'],
      question: {
        questionText: 'According to Markovnikov’s rule, addition of HBr to propene (CH₃–CH=CH₂) predominantly yields:',
        options: ['1-Bromopropane', '2-Bromopropane', '1,2-Dibromopropane', 'Propane'],
        correctIndex: 1,
        explanation: 'H⁺ adds to the less substituted carbon (=CH₂) forming the more stable 2° carbocation, yielding 2-bromopropane.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Markovnikov Addition',
      },
    },
  ],
  '11-biology': [
    {
      keywords: ['living', 'classification', 'plant', 'animal', 'morphology', 'anatomy'],
      question: {
        questionText: 'In Whittaker’s Five Kingdom classification, organisms with prokaryotic cell structure and peptidoglycan cell walls belong to:',
        options: ['Protista', 'Monera', 'Fungi', 'Plantae'],
        correctIndex: 1,
        explanation: 'Kingdom Monera exclusively comprises prokaryotic bacteria and cyanobacteria.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Five Kingdom Classification',
      },
    },
    {
      keywords: ['cell', 'biomolecule', 'cycle', 'division'],
      question: {
        questionText: 'During which substage of Prophase I of meiosis does crossing over (genetic recombination) occur between homologous chromosomes?',
        options: ['Leptotene', 'Zygotene', 'Pachytene', 'Diakinesis'],
        correctIndex: 2,
        explanation: 'Synapsis occurs in zygotene; crossing over mediated by recombinase takes place in pachytene.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Meiosis I (Prophase I Substages)',
      },
    },
    {
      keywords: ['photosynthesis', 'respiration', 'plant', 'breathing', 'body', 'excretory', 'locomotion', 'neural', 'chemical'],
      question: {
        questionText: 'In C₄ plants (such as maize and sugarcane), what is the first stable product of CO₂ fixation in mesophyll cells?',
        options: [
          '3-Phosphoglyceric acid (3-PGA)',
          'Oxaloacetic acid (OAA, 4-carbon)',
          'Ribulose-1,5-bisphosphate (RuBP)',
          'Pyruvic acid',
        ],
        correctIndex: 1,
        explanation: 'PEP carboxylase fixes CO₂ into 3-carbon PEP to form 4-carbon OAA in mesophyll cells.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'C₄ Pathway (Hatch–Slack Cycle)',
      },
    },
    {
      keywords: ['breathing', 'body', 'excretory', 'locomotion', 'neural', 'chemical'],
      question: {
        questionText: 'During muscle contraction under the sliding filament model, which band of the sarcomere stays completely constant in width?',
        options: ['I-band', 'H-zone', 'A-band', 'Sarcomere Z–Z distance'],
        correctIndex: 2,
        explanation: 'Thin actin filaments slide over thick myosin filaments without shrinking them, so the myosin A-band length remains unchanged.',
        difficulty: 'medium',
        questionType: 'MCQ',
        keyConcept: 'Sliding Filament Theory',
      },
    },
  ],
  '11-english': [
    {
      keywords: ['portrait', 'afraid', 'tut', 'adventure', 'silk', 'photograph', 'laburnum', 'voice', 'summer', 'address', 'mother', 'birth', 'melon'],
      question: {
        questionText: 'In "The Portrait of a Lady", how did the sparrows express their grief when the grandmother passed away?',
        options: [
          'Thousands of sparrows sat silently around her body without chirping or eating the bread crumbs',
          'They chirped loudly on the verandah roof all morning',
          'They pecked at the window glass until evening',
          'They flew away before the funeral procession arrived',
        ],
        correctIndex: 0,
        explanation: 'The sparrows paid silent homage, ignoring the bread crumbs scattered by the narrator’s mother.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'The Portrait of a Lady',
      },
    },
    {
      keywords: ['afraid', 'tut', 'silk', 'note', 'debate', 'speech'],
      question: {
        questionText: 'In "We’re Not Afraid to Die... if We Can All Be Together", what remark by 6-year-old Jon gave the narrator renewed courage?',
        options: [
          '"We aren’t afraid of dying if we can all be together — you and Mummy, Sue and I."',
          '"Turn the Wavewalker back toward Cape Town immediately."',
          '"I have fixed the starboard pump myself."',
          '"We will reach Amsterdam island before sunrise."',
        ],
        correctIndex: 0,
        explanation: 'Jon’s calm courage during the storm inspired the narrator to fight for survival and recalculate navigation.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'We’re Not Afraid to Die',
      },
    },
    {
      keywords: ['note', 'making', 'summary', 'classified', 'advertisement', 'poster', 'speech', 'debate'],
      question: {
        questionText: 'In CBSE Class 11 Note-Making, which elements are mandatory alongside the indented headings and sub-headings?',
        options: [
          'A concise Title, standard Abbreviations (4–6) inside a Key box, and an 80-word Summary',
          'Full paragraphs copied verbatim without numbering',
          'Sender and receiver postal addresses',
          'Rhyme scheme and stanza labels',
        ],
        correctIndex: 0,
        explanation: 'CBSE awards separate marks for Title, Numbering/Indentation, Key to Abbreviations, and the Summary.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Note-Making & Summary Format',
      },
    },
    {
      keywords: ['photograph', 'laburnum', 'voice', 'childhood', 'father', 'melon'],
      question: {
        questionText: 'In Walt Whitman’s "The Voice of the Rain", why does the rain compare itself to a song?',
        options: [
          'Both rise from an origin, wander and transform, nourish/uplift the world, and return with love whether praised or unnoticed',
          'Both happen only during the monsoon season',
          'Both stop permanently once heard once',
          'Both represent noisy ocean storms',
        ],
        correctIndex: 0,
        explanation: 'Rain’s cyclical journey from Earth to sky and back mirrors creative poetry returning enriched to its singer.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'The Voice of the Rain',
      },
    },
  ],
  '12-mathematics': [
    {
      keywords: ['relation', 'function', 'inverse'],
      question: {
        questionText: 'What is the principal value of sin⁻¹(−1/2)?',
        options: ['π / 6', '−π / 6', 'π / 3', '5π / 6'],
        correctIndex: 1,
        explanation: 'Principal branch of sin⁻¹ is [−π/2, π/2], and sin(−π/6) = −1/2.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Principal Value Branch',
      },
    },
    {
      keywords: ['continuity', 'differentiability', 'application', 'derivative', 'integral', 'differential'],
      question: {
        questionText: 'Evaluate ∫₀^(π/2) [√sin x / (√sin x + √cos x)] dx:',
        options: ['π / 2', 'π / 4', 'π', '0'],
        correctIndex: 1,
        explanation: 'Using ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a − x)dx, 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4.',
        difficulty: 'medium',
        questionType: 'PYQ',
        keyConcept: 'Definite Integral Properties',
      },
    },
    {
      keywords: ['vector', 'three', 'linear', 'probability'],
      question: {
        questionText: 'If two events A and B are independent with P(A) = 0.3 and P(B) = 0.4, then P(A ∩ B) is:',
        options: ['0.70', '0.12', '0.10', '0.58'],
        correctIndex: 1,
        explanation: 'For independent events, P(A ∩ B) = P(A) · P(B) = 0.3 × 0.4 = 0.12.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Independent Events (Probability)',
      },
    },
    {
      keywords: ['integral', 'differential', 'vector', 'three', 'linear'],
      question: {
        questionText: 'What is the value of ∫₋₁¹ sin⁵ x cos⁴ x dx?',
        options: ['1', '0', '2/5', 'π/2'],
        correctIndex: 1,
        explanation: 'Since f(−x) = −sin⁵ x cos⁴ x = −f(x) is an odd function on symmetric limits [−1, 1], the definite integral is 0.',
        difficulty: 'medium',
        questionType: 'PYQ',
        keyConcept: 'Definite Integral Symmetry',
      },
    },
  ],
  '12-physics': [
    {
      keywords: ['electric', 'charge', 'potential', 'capacitance', 'current'],
      question: {
        questionText: 'A parallel plate capacitor has capacitance C in air. If a dielectric slab of dielectric constant K = 4 completely fills the space between plates, the new capacitance becomes:',
        options: ['C / 4', '4C', '2C', 'C'],
        correctIndex: 1,
        explanation: 'With dielectric filling the gap, C′ = Kε₀A/d = KC = 4C.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Dielectric in Capacitor',
      },
    },
    {
      keywords: ['magnet', 'induction', 'alternating', 'electromagnetic'],
      question: {
        questionText: 'At resonance in a series LCR circuit (X_L = X_C), what is the power factor cos φ?',
        options: ['0', '0.5', '1', '1/√2'],
        correctIndex: 2,
        explanation: 'At resonance Z = R, so phase angle φ = 0° and cos φ = R/Z = 1.',
        difficulty: 'medium',
        questionType: 'PYQ',
        keyConcept: 'Series LCR Resonance',
      },
    },
    {
      keywords: ['optic', 'dual', 'atom', 'nuclei', 'semiconductor'],
      question: {
        questionText: 'In a p–n junction diode under forward bias, the width of the depletion layer:',
        options: ['Increases', 'Decreases', 'Remains unchanged', 'Becomes infinite'],
        correctIndex: 1,
        explanation: 'Forward bias opposes the built-in potential barrier, narrowing the depletion region and allowing current flow.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'p–n Junction Forward Bias',
      },
    },
    {
      keywords: ['optic', 'dual', 'atom', 'nuclei', 'wave'],
      question: {
        questionText: 'How does the nuclear density of ²⁷Al compare with the nuclear density of ⁶⁴Cu?',
        options: ['Ratio 27 : 64', 'Ratio 3 : 4', 'Ratio 1 : 1 (nearly constant)', 'Ratio 4 : 3'],
        correctIndex: 2,
        explanation: 'Nuclear radius R = R₀ A^(1/3) makes nuclear volume proportional to mass number A, so nuclear density is independent of A.',
        difficulty: 'medium',
        questionType: 'MCQ',
        keyConcept: 'Constant Nuclear Density',
      },
    },
  ],
  '12-chemistry': [
    {
      keywords: ['solution', 'electrochemistry', 'kinetic'],
      question: {
        questionText: 'For a first-order reaction, 75% of reactant reacts in 40 min. What is its half-life (t₁/₂)?',
        options: ['10 min', '20 min', '30 min', '40 min'],
        correctIndex: 1,
        explanation: '75% completion equals 2 half-lives (100% → 50% → 25%), so t₁/₂ = 40/2 = 20 min.',
        difficulty: 'medium',
        questionType: 'PYQ',
        keyConcept: 'First-Order Half-Life',
      },
    },
    {
      keywords: ['d', 'f', 'coordination'],
      question: {
        questionText: 'Why do transition metals exhibit variable oxidation states?',
        options: [
          'Because (n−1)d and ns orbitals have very similar energies and both can participate in bonding',
          'Because they have completely filled valence p-orbitals',
          'Because their atomic radii increase sharply down a period',
          'Because they form only ionic compounds',
        ],
        correctIndex: 0,
        explanation: 'Small energy difference between (n−1)d and ns subshells allows both sets of electrons to participate in bond formation.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Transition Metal Oxidation States',
      },
    },
    {
      keywords: ['haloalkane', 'alcohol', 'aldehyde', 'ketone', 'amine', 'biomolecule'],
      question: {
        questionText: 'Which test distinguishes ethanal (CH₃CHO) from propanone (CH₃COCH₃)?',
        options: ['Iodoform test', 'Tollens’ silver-mirror test', '2,4-DNP test', 'Litmus test'],
        correctIndex: 1,
        explanation: 'Both give iodoform and 2,4-DNP tests, but only aldehydes reduce Tollens’ reagent to metallic silver.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Distinguishing Aldehydes & Ketones',
      },
    },
    {
      keywords: ['amine', 'biomolecule', 'solution', 'alcohol'],
      question: {
        questionText: 'Why is sucrose a non-reducing sugar even though glucose and fructose are both reducing?',
        options: [
          'The anomeric glycosidic linkage connects C-1 of glucose and C-2 of fructose, leaving no free hemiacetal or hemiketal group',
          'Sucrose contains only five carbon atoms',
          'Sucrose does not dissolve in water',
          'Sucrose lacks hydroxyl groups',
        ],
        correctIndex: 0,
        explanation: 'With both reducing carbonyl carbons locked in the glycosidic bond, sucrose cannot open into a free aldehyde/ketone form.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Non-Reducing Disaccharide (Sucrose)',
      },
    },
  ],
  '12-biology': [
    {
      keywords: ['reproduction', 'plant', 'human', 'health'],
      question: {
        questionText: 'In angiosperms, double fertilisation involves syngamy (forming diploid zygote) and triple fusion, which forms:',
        options: ['Diploid embryo', 'Triploid Primary Endosperm Nucleus (PEN)', 'Haploid antipodals', 'Seed coat'],
        correctIndex: 1,
        explanation: 'One male gamete fuses with the diploid secondary nucleus (two polar nuclei) to produce the 3n PEN.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Double Fertilisation',
      },
    },
    {
      keywords: ['inheritance', 'molecular', 'evolution', 'lac'],
      question: {
        questionText: 'In the lac operon of E. coli, lactose acts as an inducer by binding to:',
        options: [
          'RNA polymerase',
          'The repressor protein encoded by the i gene',
          'The promoter sequence',
          'β-galactosidase',
        ],
        correctIndex: 1,
        explanation: 'Inducer binds and inactivates the repressor protein so RNA polymerase can transcribe structural genes.',
        difficulty: 'medium',
        questionType: 'PYQ',
        keyConcept: 'Lac Operon Regulation',
      },
    },
    {
      keywords: ['human', 'welfare', 'microbe', 'biotechnology', 'organism', 'ecosystem', 'biodiversity'],
      question: {
        questionText: 'Which enzyme is used in Polymerase Chain Reaction (PCR) because it remains active at high denaturation temperatures (~94 °C)?',
        options: ['EcoRI', 'Taq DNA polymerase', 'DNA ligase', 'Reverse transcriptase'],
        correctIndex: 1,
        explanation: 'Thermostable Taq polymerase isolated from Thermus aquaticus drives high-temperature primer extension.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'PCR & Taq Polymerase',
      },
    },
    {
      keywords: ['organism', 'ecosystem', 'biodiversity', 'population'],
      question: {
        questionText: 'In an open marine ecosystem, the pyramid of biomass is typically inverted because:',
        options: [
          'Phytoplankton have small standing biomass at any instant yet high turnover rate supporting larger fish biomass',
          'Fish carry out photosynthesis faster than phytoplankton',
          'Energy increases at higher trophic levels in water',
          'Decomposers are absent in oceans',
        ],
        correctIndex: 0,
        explanation: 'Fast-reproducing phytoplankton sustain a heavier standing biomass of zooplankton and fishes (while the pyramid of energy stays upright).',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Marine Inverted Biomass Pyramid',
      },
    },
  ],
  '12-english': [
    {
      keywords: ['last', 'lesson', 'lost', 'spring', 'deep', 'water', 'rattrap', 'indigo', 'poets', 'interview', 'going'],
      question: {
        questionText: 'In "Lost Spring", what does the title "Lost Spring" symbolise?',
        options: [
          'Lost childhood and stolen innocence of poor children forced into labour',
          'A dry summer season in Firozabad',
          'A broken clock spring in Seemapuri',
          'Seasonal migration of birds',
        ],
        correctIndex: 0,
        explanation: 'Spring symbolises childhood; poverty and exploitation rob Saheb and Mukesh of their carefree childhood.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Lost Spring (Symbolism)',
      },
    },
    {
      keywords: ['indigo', 'tiger', 'enemy', 'third', 'journey', 'memories', 'keeping', 'mother', 'aunt'],
      question: {
        questionText: 'In "Indigo", why did Gandhi consider the Champaran episode a turning point in his life?',
        options: [
          'It showed Indians they could challenge British authority using fearless non-violent civil disobedience and self-reliance',
          'It immediately ended British rule across India in 1917',
          'It established the first textile mill in Motihari',
          'It resulted in Gandhi becoming the Governor of Bihar',
        ],
        correctIndex: 0,
        explanation: 'Champaran united peasants, lawyers, and reformers and proved peasants could stand up for their rights without fear.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Indigo (Champaran Turning Point)',
      },
    },
    {
      keywords: ['keeping', 'mother', 'thing', 'roadside', 'aunt', 'jennifer'],
      question: {
        questionText: 'In Adrienne Rich’s "Aunt Jennifer’s Tigers", what contrast appears between Aunt Jennifer and the tigers she embroiders?',
        options: [
          'Aunt Jennifer is frightened and burdened by marital oppression, while her embroidered tigers stride proudly and fearlessly forever',
          'Both Aunt Jennifer and the tigers live happily in a forest',
          'The tigers hide indoors while Aunt Jennifer hunts in the jungle',
          'She dislikes embroidery and refuses to use wool',
        ],
        correctIndex: 0,
        explanation: 'Her tapestry art expresses the fearless freedom denied to her in life and outlives her struggles.',
        difficulty: 'medium',
        questionType: 'Competency',
        keyConcept: 'Art vs Oppression (Aunt Jennifer)',
      },
    },
    {
      keywords: ['evans', 'third', 'enemy', 'tiger', 'face', 'memories'],
      question: {
        questionText: 'In "The Enemy", why did Dr Sadao Hoki operate on the wounded American POW despite knowing the personal risk in wartime Japan?',
        options: [
          'His ethical commitment as a doctor to save human life outweighed wartime prejudice',
          'The General ordered him secretly to befriend the prisoner',
          'He hoped to sail back to America with the soldier',
          'He was unaware of the ongoing war',
        ],
        correctIndex: 0,
        explanation: 'Sadao’s humanitarian conscience and medical training prevented him from letting an injured human die before him.',
        difficulty: 'easy',
        questionType: 'MCQ',
        keyConcept: 'Medical Ethics & Humanism (The Enemy)',
      },
    },
  ],
};

export function getQuestionsForChapterAndSubject(
  classId: ClassId,
  subjectId: string,
  chapterTitle: string,
  concepts: string[],
): QuizQuestion[] {
  const key = `${classId}-${subjectId}`;
  const pool = SUBJECT_CONCEPT_BANK[key] || [];
  if (pool.length === 0) return [];

  const titleLower = `${chapterTitle} ${concepts.join(' ')}`.toLowerCase();

  const matched: SubjectQuestionEntry[] = [];
  const rest: SubjectQuestionEntry[] = [];

  for (const entry of pool) {
    if (entry.keywords.some((kw) => titleLower.includes(kw))) {
      matched.push(entry);
    } else {
      rest.push(entry);
    }
  }

  // Prioritize chapter-matched real questions, then round out with other real subject MCQs
  const ordered = [...matched, ...rest];
  return ordered.map((entry, idx) => ({
    ...entry.question,
    id: `scb-${classId}-${subjectId}-${chapterTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 18)}-${idx + 1}`,
  }));
}
