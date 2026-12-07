import type { CommonMistake, PracticeQuestion, TopicVerification, WorkedExample } from '../../types';

export interface ExistingTopicEnrichment {
  prerequisites: string[];
  workedExamples: WorkedExample[];
  commonMistakes: CommonMistake[];
  practiceQuestions?: PracticeQuestion[];
  recap: string[];
  verification: TopicVerification;
}

export const EXISTING_TOPIC_ENRICHMENTS: Record<string, ExistingTopicEnrichment> = {
  'top-10-math-1-1': {
    prerequisites: ['Distinguishing integers, fractions, and non-terminating decimals (Class 9).'],
    workedExamples: [
      {
        title: 'Expressing a Composite Number as Prime Powers',
        problem: 'Express 140 as a product of its prime factors in ascending order.',
        steps: ['Divide 140 by 2: 140 = 2 × 70.', 'Divide 70 by 2: 70 = 2 × 35.', 'Factor 35 = 5 × 7.', 'Combine in ascending prime order: 140 = 2² × 5 × 7.'],
        answerCheck: '4 × 5 × 7 = 20 × 7 = 140 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Treating 1 as a prime number',
        whyItHappens: 'Forgetting that primes require exactly two distinct positive factors.',
        howToAvoid: 'Remember 2 is the smallest prime; 1 is neither prime nor composite.',
      },
    ],
    recap: ['Can I write any positive integer as p/q or classify it as rational vs irrational?', 'Can I express composite numbers in ascending prime powers?'],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 1 core concepts', status: 'verified-core' },
  },
  'top-10-math-1-2': {
    prerequisites: ['Long division of positive integers with quotient and remainder.'],
    workedExamples: [
      {
        title: 'HCF(135, 225) via Division Algorithm',
        problem: 'Compute HCF(135, 225) using a = bq + r.',
        steps: ['225 = 135 × 1 + 90 (r ≠ 0).', '135 = 90 × 1 + 45 (r ≠ 0).', '90 = 45 × 2 + 0 (r = 0, stop).', 'The divisor at r = 0 is 45.'],
        answerCheck: '225 = 45 × 5 and 135 = 45 × 3; gcd(5, 3) = 1 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Allowing remainder r ≥ b in a = bq + r',
        whyItHappens: 'Stopping division too early.',
        howToAvoid: 'Always verify 0 ≤ r < b at every step.',
      },
    ],
    recap: ['Do I write every division step as a = bq + r with 0 ≤ r < b until r = 0?'],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 1 Euclidean division', status: 'verified-core' },
  },
  'top-10-math-1-3': {
    prerequisites: ['Prime numbers and exponent notation.'],
    workedExamples: [
      {
        title: 'Checking if 6ⁿ Can End in Digit 0',
        problem: 'Prove whether 6ⁿ can end with 0 for any natural number n.',
        steps: ['Any number ending in 0 is divisible by 10 = 2 × 5.', 'Factor 6ⁿ = (2 × 3)ⁿ = 2ⁿ × 3ⁿ.', 'By uniqueness of prime factorisation, 5 cannot appear as a prime factor of 6ⁿ.', 'Hence 6ⁿ never ends in 0.'],
        answerCheck: '6¹ = 6, 6² = 36, 6³ = 216 — always ends in 6 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Stopping factorisation at composite factors like 2² × 15',
        whyItHappens: 'Forgetting to split 15 into 3 × 5.',
        howToAvoid: 'Check every factor in the final product is prime.',
      },
    ],
    recap: ['Can I use unique prime factorisation to test ending-in-zero problems?'],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 1 Theorem 1.1', status: 'verified-core' },
  },
  'top-10-math-1-4': {
    prerequisites: ['Prime factorisation of composite integers.'],
    workedExamples: [
      {
        title: 'Finding LCM from HCF',
        problem: 'Given HCF(96, 404) = 4, find LCM(96, 404).',
        steps: ['Use HCF(a, b) × LCM(a, b) = a × b.', 'LCM = (96 × 404) / 4 = 96 × 101 = 9696.'],
        answerCheck: '4 × 9696 = 38,784 and 96 × 404 = 38,784 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using HCF × LCM = a × b × c for three numbers',
        whyItHappens: 'Extending the two-number rule blindly.',
        howToAvoid: 'For three or more numbers, compute HCF (min common powers) and LCM (max all powers) directly from prime factors.',
      },
    ],
    recap: ['Do I take smallest common powers for HCF and greatest all powers for LCM?'],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 1 HCF/LCM', status: 'verified-core' },
  },
  'top-10-math-1-5': {
    prerequisites: ['Fundamental Theorem of Arithmetic and rational p/q form with gcd(p, q) = 1.'],
    workedExamples: [
      {
        title: 'Contradiction Proof for 3 + 2√5',
        problem: 'Prove that 3 + 2√5 is irrational (given √5 is irrational).',
        steps: ['Assume 3 + 2√5 = a/b with integers a, b (b ≠ 0).', 'Rearrange: 2√5 = a/b − 3 = (a − 3b)/b.', 'Divide by 2: √5 = (a − 3b)/(2b).', 'RHS is rational since a, b are integers (2b ≠ 0), contradicting that √5 is irrational.'],
        answerCheck: 'Contradiction proves 3 + 2√5 is irrational ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Omitting "a and b are co-prime" in the √p proof',
        whyItHappens: 'Skipping the assumption gcd(a, b) = 1 at line 1.',
        howToAvoid: 'Always declare a and b co-prime first so finding common factor p creates a clear contradiction.',
      },
    ],
    recap: ['Can I write the full contradiction proof for √2, √3, √5, and linear combinations?'],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 1 irrationality proofs', status: 'verified-core' },
  },
  'top-10-math-1-6': {
    prerequisites: ['Reducing fractions to lowest terms and prime factorisation.'],
    workedExamples: [
      {
        title: 'Converting 13/125 to Decimal Without Long Division',
        problem: 'Write 13/125 as a decimal by making the denominator a power of 10.',
        steps: ['125 = 5³.', 'Multiply top and bottom by 2³ = 8: (13 × 8) / (5³ × 2³) = 104 / 1000 = 0.104.'],
        answerCheck: '104 / 1000 = 0.104; 0.104 × 125 = 13 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Testing the denominator BEFORE cancelling common factors with the numerator',
        whyItHappens: 'Forgetting gcd(p, q) = 1.',
        howToAvoid: 'Always reduce p/q to lowest terms first (e.g., 6/15 = 2/5 terminates!).',
      },
    ],
    recap: ['Do I reduce p/q first before checking whether q = 2ⁿ5ᵐ?'],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 1 decimal criterion', status: 'verified-core' },
  },
  'top-10-math-1-7': {
    prerequisites: ['Topics 1.1 through 1.6 of Real Numbers.'],
    workedExamples: [
      {
        title: 'Mixed Review Check: HCF, LCM & Prime Factors',
        problem: 'If two numbers are 18 and 24, compute their HCF, LCM, and verify the product relation.',
        steps: ['18 = 2¹ × 3² and 24 = 2³ × 3¹.', 'HCF = 2¹ × 3¹ = 6.', 'LCM = 2³ × 3² = 72.', 'Product check: 6 × 72 = 432 and 18 × 24 = 432.'],
        answerCheck: '432 = 432 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Mixing up HCF and LCM definitions',
        whyItHappens: 'Taking max powers for HCF.',
        howToAvoid: 'HCF divides BOTH numbers (so take minimum common exponents); LCM is a multiple of BOTH (so take maximum exponents).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-math-1-7-1',
        difficulty: 'basic',
        question: 'Find HCF(26, 91) and LCM(26, 91) by prime factorisation and verify HCF × LCM = 26 × 91.',
        hint: '26 = 2 × 13 and 91 = 7 × 13.',
        solution: 'HCF = 13; LCM = 2 × 7 × 13 = 182. Check: 13 × 182 = 2366 = 26 × 91.',
      },
      {
        id: 'pq-10-math-1-7-2',
        difficulty: 'intermediate',
        question: 'Explain why 7 × 11 × 13 + 13 is a composite number.',
        hint: 'Factor out 13 cleanly.',
        solution: '7 × 11 × 13 + 13 = 13 × (77 + 1) = 13 × 78 = 2 × 3 × 13², which has more than two positive factors, so it is composite.',
      },
      {
        id: 'pq-10-math-1-7-3',
        difficulty: 'challenging',
        question: 'Without long division, determine whether 29/343 has a terminating or non-terminating repeating decimal expansion.',
        hint: 'Factor 343 = 7³; 29 is prime so fraction is already in lowest terms.',
        solution: 'Since denominator 343 = 7³ has prime factor 7 other than 2 and 5, 29/343 is non-terminating repeating.',
      },
    ],
    recap: ['Can I complete FTA factorisations, HCF/LCM problems, and irrationality proofs independently?'],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 1 synthesis', status: 'verified-core' },
  },
  'top-10-math-2-1': {
    prerequisites: ['Cartesian coordinates and plotting y = f(x) graphs.'],
    workedExamples: [
      {
        title: 'Counting Real Zeroes from a Graph',
        problem: 'If a parabola y = p(x) touches the x-axis at exactly one point (3, 0) and opens upward, how many real zeroes does p(x) have?',
        steps: ['Every x-intercept corresponds to a real zero where y = p(x) = 0.', 'Since the curve touches the x-axis at just one point x = 3, p(x) has 1 distinct real zero (two equal zeroes at x = 3).'],
        answerCheck: 'Matches y = (x − 3)² ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Counting y-axis intercepts as zeroes of p(x)',
        whyItHappens: 'Mixing up x-intercept (y = 0) and y-intercept (x = 0).',
        howToAvoid: 'Zeroes of y = p(x) are ONLY the points where the curve cuts or touches the horizontal x-axis.',
      },
    ],
    recap: ['Do I count ONLY x-axis intersections to find real zeroes of y = p(x)?'],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 2 geometric zeroes', status: 'verified-core' },
  },
  'top-10-math-2-2': {
    prerequisites: ['Factorising quadratics ax² + bx + c.'],
    workedExamples: [
      {
        title: 'Forming a Quadratic from Sum & Product',
        problem: 'Find a quadratic polynomial whose zeroes have sum −3 and product 2.',
        steps: ['Use p(x) = k[x² − (α + β)x + αβ].', 'Substitute sum = −3 and product = 2: x² − (−3)x + 2 = x² + 3x + 2 (for k = 1).'],
        answerCheck: 'x² + 3x + 2 = (x + 1)(x + 2) → zeroes −1, −2; sum = −3, product = 2 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Dropping the minus sign in −b/a when b is already negative',
        whyItHappens: 'Writing α + β = −7 instead of −(−7)/a = +7/a.',
        howToAvoid: 'Write α + β = −(b)/a with parentheses around b.',
      },
    ],
    recap: ['Can I verify α + β = −b/a and αβ = c/a and form quadratics from given zeroes?'],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 2 quadratic relations', status: 'verified-core' },
  },
  'top-10-sci-1-1': {
    prerequisites: ['Chemical symbols and basic valencies (Class 9).'],
    workedExamples: [
      {
        title: 'Identifying Reaction Evidence',
        problem: 'When zinc granules are added to dilute sulphuric acid, state two observations proving a chemical reaction occurred.',
        steps: ['Observation 1: Bubbles of hydrogen gas evolve around the zinc granules.', 'Observation 2: The conical flask becomes warm (exothermic temperature rise).'],
        answerCheck: 'Gas evolution and temperature change are two of the four NCERT indicators ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Calling melting of ice or boiling of water a chemical reaction',
        whyItHappens: 'Seeing a state change alone.',
        howToAvoid: 'State change is a chemical reaction only when new substances with different chemical properties form.',
      },
    ],
    recap: ['Can I name the four indicators of a chemical reaction and write word equations?'],
    verification: { source: 'NCERT Class 10 Science Ch. 1 core chemistry', status: 'verified-core' },
  },
  'top-10-sci-1-2': {
    prerequisites: ['Chemical formulas of common acids, bases, and salts.'],
    workedExamples: [
      {
        title: 'Balancing Hydrogen Sulphide Combustion',
        problem: 'Balance: H₂S(g) + O₂(g) → H₂O(l) + SO₂(g).',
        steps: ['Oxygen appears on RHS in both H₂O and SO₂ (odd vs even count).', 'Try 2H₂S: 2H₂S + O₂ → 2H₂O + 2SO₂.', 'Count O on RHS: 2(1) + 2(2) = 6, so put 3O₂ on LHS.', 'Final: 2H₂S(g) + 3O₂(g) → 2H₂O(l) + 2SO₂(g).'],
        answerCheck: 'H: 4=4, S: 2=2, O: 6=6 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Changing subscripts (e.g., changing H₂O to H₂O₂) to balance atoms',
        whyItHappens: 'Forgetting subscripts define the chemical identity.',
        howToAvoid: 'Only change coefficients IN FRONT of formulas.',
      },
    ],
    recap: ['Do I balance atoms purely with front coefficients and include (s), (l), (g), (aq)?'],
    verification: { source: 'NCERT Class 10 Science Ch. 1 balancing', status: 'verified-core' },
  },
  'top-10-sci-1-3': {
    prerequisites: ['Balanced chemical equations.'],
    workedExamples: [
      {
        title: 'Thermal Decomposition of Lead Nitrate',
        problem: 'Describe the products and visual/gas clues when lead nitrate Pb(NO₃)₂ is heated.',
        steps: ['Write balanced equation: 2Pb(NO₃)₂(s) --heat→ 2PbO(s) + 4NO₂(g) + O₂(g).', 'Brown fumes of nitrogen dioxide (NO₂) evolve and yellow lead monoxide (PbO) remains.'],
        answerCheck: 'Pb: 2=2, N: 4=4, O: 12=2+8+2=12 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting O₂ alongside NO₂ in lead nitrate decomposition',
        whyItHappens: 'Not checking atom counts after writing PbO + NO₂.',
        howToAvoid: 'Always count oxygen atoms on both sides to catch the O₂ gas.',
      },
    ],
    recap: ['Can I give one equation each for thermal, photolytic, and electrolytic decomposition?'],
    verification: { source: 'NCERT Class 10 Science Ch. 1 reaction types', status: 'verified-core' },
  },
  'top-10-sci-1-4': {
    prerequisites: ['Valency and ionic formulas (e.g., Ba²⁺, SO₄²⁻).'],
    workedExamples: [
      {
        title: 'Predicting Displacement Feasibility',
        problem: 'Will copper strip displace iron from FeSO₄ solution? Explain.',
        steps: ['Compare reactivity: Iron (Fe) is more reactive than Copper (Cu).', 'Copper cannot displace a more reactive metal from its salt solution → No reaction occurs.'],
        answerCheck: 'Fe > Cu in reactivity series ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing Cu + FeSO₄ → CuSO₄ + Fe',
        whyItHappens: 'Assuming displacement works in both directions.',
        howToAvoid: 'Only a MORE reactive metal displaces a LESS reactive metal.',
      },
    ],
    recap: ['Can I distinguish single displacement from double displacement precipitation?'],
    verification: { source: 'NCERT Class 10 Science Ch. 1 displacement', status: 'verified-core' },
  },
  'top-10-sci-1-5': {
    prerequisites: ['Balanced chemical equations.'],
    workedExamples: [
      {
        title: 'Identifying Oxidised, Reduced & Agents',
        problem: 'In ZnO + C → Zn + CO, identify the substance oxidised, substance reduced, oxidising agent, and reducing agent.',
        steps: ['C gains oxygen → C is oxidised (so C is the reducing agent).', 'ZnO loses oxygen → ZnO is reduced (so ZnO is the oxidising agent).'],
        answerCheck: 'The substance reduced IS the oxidising agent; the substance oxidised IS the reducing agent ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Naming a product (like Zn or CO₂) as the substance oxidised or reduced',
        whyItHappens: 'Looking at the right-hand side instead of the reactants.',
        howToAvoid: 'Always name REACTANTS (LHS) as the substances oxidised/reduced and the oxidising/reducing agents.',
      },
    ],
    recap: ['Do I always select oxidised/reduced substances and agents from the reactant side?'],
    verification: { source: 'NCERT Class 10 Science Ch. 1 redox', status: 'verified-core' },
  },
  'top-10-sci-1-6': {
    prerequisites: ['Oxidation by atmospheric oxygen.'],
    workedExamples: [
      {
        title: 'Comparing Tarnish Coatings Across Metals',
        problem: 'Match the corrosion coating on Iron, Copper, and Silver in moist air.',
        steps: ['Iron → reddish-brown rust (hydrated iron(III) oxide).', 'Copper → green basic copper carbonate.', 'Silver → black silver sulphide (Ag₂S).'],
        answerCheck: 'Each metal forms a distinct surface compound in air ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking iron rusts in dry air or boiled oxygen-free water alone',
        whyItHappens: 'Forgetting both air (O₂) and moisture (H₂O) are required together.',
        howToAvoid: 'Remember the NCERT three-test-tube experiment: both air and water are necessary for rusting.',
      },
    ],
    recap: ['Can I explain rusting prevention and nitrogen flushing of oily snacks?'],
    verification: { source: 'NCERT Class 10 Science Ch. 1 everyday redox', status: 'verified-core' },
  },
};
