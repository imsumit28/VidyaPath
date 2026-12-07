import type { ChapterLessonMap } from './types';

export const CLASS_8_MATH_LESSONS: ChapterLessonMap = {
  'top-8-math-1-1': {
    topicTitle: 'Rational Numbers: Properties & Numbers Between Two Rationals',
    duration: '20 mins',
    description: 'Master closure, commutativity, associativity, additive/multiplicative identities and inverses, distributivity, and finding rationals between two rational numbers.',
    objectives: [
      'Check closure, commutativity, and associativity for +, −, ×, ÷ on rational numbers.',
      'Identify additive identity (0), multiplicative identity (1), additive inverse (−a/b), and reciprocal (b/a for a ≠ 0).',
      'Apply distributivity a(b + c) = ab + ac to simplify fraction calculations and find rationals between two fractions.',
    ],
    prerequisites: ['Fraction addition, subtraction, multiplication, division, and LCM of denominators.'],
    keyFormulasOrConcepts: [
      { label: 'Identities & Inverses', formulaOrRule: 'Additive: a/b + 0 = a/b; inverse = −a/b  |  Multiplicative: (a/b)×1 = a/b; reciprocal = b/a (a ≠ 0)' },
      { label: 'Distributivity', formulaOrRule: 'a(b + c) = ab + ac  and  a(b − c) = ab − ac' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Operation Properties & Density',
        content: [
          'Rational numbers are CLOSED under addition, subtraction, and multiplication—and under division EXCEPT division by zero (a/0 is undefined, and 0 has NO reciprocal!).',
          'Addition and multiplication are commutative and associative; subtraction and division are NEITHER commutative nor associative.',
          'Between any two distinct rational numbers lie infinitely many rational numbers: convert both fractions to a large common denominator (multiply top and bottom by 10 if needed) or take their mean (a + b)/2.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Using Distributivity & Commutativity to Simplify',
        problem: 'Evaluate (−2/3) × (3/5) + 5/2 − (3/5) × (1/6) using properties.',
        steps: [
          'Group terms sharing factor (3/5): (−2/3)×(3/5) − (3/5)×(1/6) + 5/2.',
          'Factor out (3/5) by distributivity: (3/5)(−2/3 − 1/6) + 5/2.',
          'Simplify inside: −2/3 − 1/6 = −4/6 − 1/6 = −5/6.',
          'Multiply: (3/5)(−5/6) + 5/2 = −1/2 + 5/2 = 4/2 = 2.',
        ],
        answerCheck: 'Direct check: −2/5 + 5/2 − 1/10 = (−4 + 25 − 1)/10 = 20/10 = 2 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing the reciprocal of −3/5 as +3/5 (confusing reciprocal with additive inverse)',
        whyItHappens: 'Mixing up sign flip vs fraction flip.',
        howToAvoid: 'Additive inverse changes SIGN (+ ↔ −, sum = 0); Reciprocal flips numerator and denominator keeping the SAME sign (product = +1), so reciprocal of −3/5 is −5/3.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-1-1',
        difficulty: 'basic',
        question: 'Write the additive inverse and multiplicative inverse (reciprocal) of −5/8.',
        hint: 'Additive inverse sums to 0; reciprocal multiplies to +1.',
        solution: 'Additive inverse = +5/8; Multiplicative inverse = −8/5.',
      },
      {
        id: 'pq-8-math-1-2',
        difficulty: 'intermediate',
        question: 'Find five rational numbers between −2/3 and −1/2.',
        hint: 'Convert both to denominator 36 or 60.',
        solution: '−2/3 = −40/60 and −1/2 = −30/60. Five rationals between them: −39/60, −38/60, −37/60, −36/60, −35/60.',
      },
      {
        id: 'pq-8-math-1-3',
        difficulty: 'challenging',
        question: 'Verify x × (y + z) = x × y + x × z for x = −3/4, y = 2/3, z = −5/6.',
        hint: 'Compute LHS and RHS separately.',
        solution: 'LHS = (−3/4)(4/6 − 5/6) = (−3/4)(−1/6) = 3/24 = 1/8. RHS = (−3/4)(2/3) + (−3/4)(−5/6) = −1/2 + 5/8 = −4/8 + 5/8 = 1/8. LHS = RHS ✓.',
      },
    ],
    recap: ['Can I distinguish additive inverse from reciprocal and find rationals between two fractions?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 1 core rationals', status: 'verified-core' },
  },

  '8:mathematics:linear equations in one variable': {
    topicTitle: 'Solving Linear Equations with Variables on Both Sides',
    duration: '20 mins',
    description: 'Transpose variable and constant terms cleanly, clear fraction denominators using LCM, and verify roots.',
    objectives: [
      'Solve linear equations of the form ax + b = cx + d by collecting variable terms on one side and constants on the other.',
      'Clear fractional denominators by multiplying every term by the LCM.',
      'Translate word problems (ages, consecutive multiples, digits, perimeter) into linear equations and check the answer.',
    ],
    prerequisites: ['Basic addition/subtraction of integers and fractions.'],
    keyFormulasOrConcepts: [
      { label: 'Transposition Rule', formulaOrRule: '+ ↔ −  and  × ↔ ÷  when moving a term across the "=" sign' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Clearing Fractions & Transposition',
        content: [
          'When an equation has fractions like x/2 − 1/5 = x/3 + 1/4, multiply EVERY term on both sides by LCM(2, 5, 3, 4) = 60 first so all fractions disappear cleanly in one step.',
          'Always plug your solution back into LHS and RHS separately to guarantee zero sign errors.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Fractional Linear Equation with Check',
        problem: 'Solve: (x − 5)/3 = (x − 3)/5.',
        steps: [
          'Cross-multiply (multiply both sides by 15): 5(x − 5) = 3(x − 3).',
          'Expand: 5x − 25 = 3x − 9.',
          'Transpose 3x left and −25 right: 5x − 3x = −9 + 25 ⇒ 2x = 16 ⇒ x = 8.',
        ],
        answerCheck: 'LHS = (8 − 5)/3 = 3/3 = 1; RHS = (8 − 3)/5 = 5/5 = 1 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Multiplying only fractional terms by the LCM and forgetting whole-number terms',
        whyItHappens: 'Skipping "+ 1" or "= 7" on the side.',
        howToAvoid: 'Draw arrows to EVERY term on both LHS and RHS when multiplying by the LCM.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-2-1',
        difficulty: 'basic',
        question: 'Solve: 5t − 3 = 3t − 5.',
        hint: 'Bring 3t left and −3 right.',
        solution: '5t − 3t = −5 + 3 ⇒ 2t = −2 ⇒ t = −1. Check: −5 − 3 = −8 and −3 − 5 = −8 ✓.',
      },
      {
        id: 'pq-8-math-2-2',
        difficulty: 'intermediate',
        question: 'Solve: n/2 − 3n/4 + 5n/6 = 21.',
        hint: 'Multiply every term by LCM(2, 4, 6) = 12.',
        solution: '6n − 9n + 10n = 252 ⇒ 7n = 252 ⇒ n = 36. Check: 18 − 27 + 30 = 21 ✓.',
      },
      {
        id: 'pq-8-math-2-3',
        difficulty: 'challenging',
        question: 'The ages of Hari and Harry are in the ratio 5 : 7. Four years from now the ratio of their ages will be 3 : 4. Find their present ages.',
        hint: 'Let present ages be 5x and 7x, then set (5x + 4)/(7x + 4) = 3/4.',
        solution: '4(5x + 4) = 3(7x + 4) ⇒ 20x + 16 = 21x + 12 ⇒ x = 4. Present ages: Hari = 20 years, Harry = 28 years. Check: 24 : 32 = 3 : 4 ✓.',
      },
    ],
    recap: ['Do I multiply every term by the LCM and check LHS = RHS at the end?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 2 core algebra', status: 'verified-core' },
  },

  '8:mathematics:understanding quadrilaterals': {
    topicTitle: 'Polygon Angle Sums & Properties of Quadrilaterals',
    duration: '22 mins',
    description: 'Calculate interior and exterior angle sums of polygons and compare parallelogram, rhombus, rectangle, square, kite, and trapezium properties.',
    objectives: [
      'Use interior angle sum (n − 2) × 180° and constant exterior angle sum 360° for convex polygons.',
      'Find number of sides or angle measures of regular polygons.',
      'Distinguish parallelogram, rhombus, rectangle, square, kite, and trapezium by sides, angles, and diagonals.',
    ],
    prerequisites: ['Triangle angle sum = 180° and parallel-line angle pairs.'],
    keyFormulasOrConcepts: [
      { label: 'Polygon Angle Sums', formulaOrRule: 'Interior sum = (n − 2) × 180°  |  Exterior sum = 360° (for ANY convex polygon)' },
      { label: 'Regular Polygon (n sides)', formulaOrRule: 'Each exterior angle = 360° / n  |  Each interior angle = 180° − exterior angle' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Polygons & Special Quadrilaterals',
        content: [
          'Regardless of whether a convex polygon has 4 sides or 20 sides, walking once around its perimeter turns you through 360°—so exterior angles ALWAYS sum to 360°!',
          'Special quadrilaterals: Trapezium (one pair of parallel sides), Kite (two pairs of equal adjacent sides; diagonals perpendicular), Parallelogram (both opposite pairs parallel/equal; diagonals bisect), Rhombus (parallelogram with all sides equal; diagonals bisect at 90°), Rectangle (parallelogram with 90° angles; equal diagonals), Square (both rhombus and rectangle).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Finding Sides of a Regular Polygon',
        problem: 'Each interior angle of a regular polygon is 150°. How many sides does it have?',
        steps: [
          'Find each exterior angle: 180° − 150° = 30°.',
          'Number of sides n = 360° / exterior angle = 360° / 30° = 12 sides.',
        ],
        answerCheck: 'Interior sum = (12 − 2) × 180° = 1800°; 1800° / 12 = 150° ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using interior angle sum 360° for pentagons or hexagons',
        whyItHappens: 'Forgetting (n − 2) × 180° applies to interior angles while 360° is for EXTERIOR angles.',
        howToAvoid: 'Remember: Exterior sum is ALWAYS 360°; Interior sum grows by 180° per extra side.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-3-1',
        difficulty: 'basic',
        question: 'Find the sum of interior angles of a convex heptagon (7 sides).',
        hint: 'Use (n − 2) × 180° with n = 7.',
        solution: '(7 − 2) × 180° = 5 × 180° = 900°.',
      },
      {
        id: 'pq-8-math-3-2',
        difficulty: 'intermediate',
        question: 'How many sides does a regular polygon have if each exterior angle is 24°?',
        hint: 'n = 360° / 24°.',
        solution: 'n = 360 / 24 = 15 sides.',
      },
      {
        id: 'pq-8-math-3-3',
        difficulty: 'challenging',
        question: 'Two adjacent angles of a parallelogram are in the ratio 3 : 2. Find all four angles of the parallelogram.',
        hint: 'Adjacent angles of a parallelogram are supplementary (sum = 180°).',
        solution: '3x + 2x = 180° ⇒ 5x = 180° ⇒ x = 36°. Adjacent angles are 108° and 72°, so the four angles are 108°, 72°, 108°, 72°.',
      },
    ],
    recap: ['Can I use 360°/n for regular polygons and recall diagonal properties of all quadrilaterals?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 3 core geometry', status: 'verified-core' },
  },

  '8:mathematics:practical geometry': {
    topicTitle: 'Constructing Quadrilaterals from Five Independent Measurements',
    duration: '18 mins',
    description: 'Plan compass-and-ruler constructions of quadrilaterals and special parallelograms from five independent given elements.',
    objectives: [
      'Explain why a unique quadrilateral requires 5 independent measurements (unlike 3 for a triangle).',
      'Sequence constructions cleanly for 4 sides + 1 diagonal, 3 sides + 2 diagonals, 2 adjacent sides + 3 angles, or special rhombuses/squares.',
    ],
    prerequisites: ['Triangle construction (SSS, SAS, ASA) using compass, ruler, and protractor.'],
    keyFormulasOrConcepts: [
      { label: 'Five-Element Rule', formulaOrRule: 'Any quadrilateral splits into two triangles: 3 measurements build the base triangle + 2 more fix the 4th vertex.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Rough Sketch First, Then Build Triangle by Triangle',
        content: [
          'Always draw a labelled rough sketch first! For 4 sides + 1 diagonal (say ABCD with AC given), draw diagonal AC first, construct △ABC above AC (SSS) and △ADC below AC (SSS).',
          'Special shapes need fewer explicit numbers because properties supply the rest: a square needs just 1 side (all sides equal, all angles 90°); a rhombus needs just its 2 diagonals (perpendicular bisectors of each other!).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Constructing a Rhombus from Its Diagonals',
        problem: 'Outline the exact steps to construct rhombus BEND with BN = 5.6 cm and DE = 6.5 cm.',
        steps: [
          'Draw diagonal DE = 6.5 cm.',
          'Construct the perpendicular bisector XY of DE, intersecting DE at midpoint O (since rhombus diagonals bisect at 90°).',
          'With centre O and radius 5.6 / 2 = 2.8 cm, cut arcs on XY above and below DE to locate B and N.',
          'Join B–D, D–N, N–E, and E–B.',
        ],
        answerCheck: 'Diagonals DE = 6.5 cm and BN = 2.8 + 2.8 = 5.6 cm bisect perpendicularly, guaranteeing all four sides are equal ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Trying to start with a side when only 3 angles and 2 adjacent sides create an unknown end point',
        whyItHappens: 'Skipping the rough sketch.',
        howToAvoid: 'In a rough sketch, check which triangle or diagonal is fully determined first and start from that segment.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-4-1',
        difficulty: 'basic',
        question: 'How many independent measurements are needed to construct a unique general quadrilateral, and why is one diagonal enough with four sides?',
        hint: 'Split the quadrilateral into two triangles.',
        solution: 'Five independent measurements are needed. Four sides plus one diagonal split the quadrilateral into two SSS triangles sharing the diagonal, fixing all four vertices uniquely.',
      },
      {
        id: 'pq-8-math-4-2',
        difficulty: 'intermediate',
        question: 'In quadrilateral PLAN, PL = 4 cm, LA = 6.5 cm, ∠P = 90°, ∠A = 110°, ∠N = 85°. What missing angle must you calculate first before constructing, and what is its value?',
        hint: 'Use the 360° angle sum of a quadrilateral to find ∠L.',
        solution: 'Since PL and LA meet at L, we need ∠L. ∠L = 360° − (90° + 110° + 85°) = 360° − 285° = 75°.',
      },
      {
        id: 'pq-8-math-4-3',
        difficulty: 'challenging',
        question: 'Can a triangle with sides 3 cm, 4 cm, and 8 cm form part of a quadrilateral construction? Why or why not?',
        hint: 'Check the triangle inequality.',
        solution: 'No! By the triangle inequality, the sum of two sides (3 + 4 = 7 cm) must exceed the third side (8 cm), which fails here.',
      },
    ],
    recap: ['Do I draw a rough sketch first and verify missing angles with 360° sum when needed?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 4 (classic) practical geometry', status: 'verified-core' },
  },

  '8:mathematics:data handling': {
    topicTitle: 'Grouped Data, Pie Charts & Equally Likely Probability',
    duration: '20 mins',
    description: 'Organise grouped frequency tables, calculate sector angles for pie charts, and compute basic theoretical probabilities.',
    objectives: [
      'Organise raw scores into grouped frequency distributions using tally marks.',
      'Convert category shares into central angles (Part / Total) × 360° for pie charts.',
      'Calculate probability P(E) = Favourable outcomes / Total equally likely outcomes.',
    ],
    prerequisites: ['Fractions, percentages, and reading bar graphs.'],
    keyFormulasOrConcepts: [
      { label: 'Pie Chart Sector Angle', formulaOrRule: 'Central Angle = (Category Value / Total Value) × 360°' },
      { label: 'Probability', formulaOrRule: 'P(E) = Favourable Outcomes / Total Equally Likely Outcomes' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Grouped Data, Pie Charts & Chance',
        content: [
          'In continuous grouped intervals like 10–20 and 20–30, the upper limit 20 belongs to the NEXT class (20–30), avoiding double counting.',
          'To build a pie chart, make sure all sector angles add to exactly 360° (and percentages add to 100%).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Computing Pie Chart Angles',
        problem: 'Out of 720 students, 300 walk, 240 cycle, and 180 take the bus. Find the central angle for each mode.',
        steps: [
          'Walk: (300 / 720) × 360° = 300 / 2 = 150°.',
          'Cycle: (240 / 720) × 360° = 240 / 2 = 120°.',
          'Bus: (180 / 720) × 360° = 180 / 2 = 90°.',
        ],
        answerCheck: '150° + 120° + 90° = 360° ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Placing a boundary value like 20 in both 10–20 and 20–30',
        whyItHappens: 'Forgetting the upper-limit convention.',
        howToAvoid: 'Count 20 in 20–30 (lower limit included, upper limit excluded).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-5-1',
        difficulty: 'basic',
        question: 'A die is thrown once. Find the probability of getting (i) a prime number, (ii) a number greater than 4.',
        hint: 'Possible outcomes are {1, 2, 3, 4, 5, 6}; note 1 is NOT prime.',
        solution: '(i) Primes are {2, 3, 5} → 3/6 = 1/2. (ii) Greater than 4 are {5, 6} → 2/6 = 1/3.',
      },
      {
        id: 'pq-8-math-5-2',
        difficulty: 'intermediate',
        question: 'In a survey of 180 people, 45 chose Classical music. What central angle represents Classical music on a pie chart?',
        hint: '(45 / 180) × 360°.',
        solution: '(45 / 180) × 360° = (1/4) × 360° = 90°.',
      },
      {
        id: 'pq-8-math-5-3',
        difficulty: 'challenging',
        question: 'Numbers 1 to 10 are written on ten separate slips in a box. One slip is drawn at random. Find the probability of getting a number that is a multiple of both 2 and 3.',
        hint: 'Which number(s) from 1 to 10 are divisible by 6?',
        solution: 'Only 6 is divisible by both 2 and 3 among 1–10. So P = 1/10.',
      },
    ],
    recap: ['Do my pie chart angles always sum to 360°, and do I remember 1 is not prime?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 4/5 core data handling', status: 'verified-core' },
  },

  '8:mathematics:squares and square roots': {
    topicTitle: 'Perfect Squares, Pythagorean Triplets & Square Roots',
    duration: '22 mins',
    description: 'Spot square number patterns, construct Pythagorean triplets, and extract square roots by prime factorisation and long division.',
    objectives: [
      'Use unit-digit rules (squares never end in 2, 3, 7, 8 or an odd count of trailing zeroes) to rule out non-squares immediately.',
      'Generate Pythagorean triplets using (2m, m² − 1, m² + 1) for m > 1.',
      'Find exact square roots using prime-factor pairing and long division (including decimals).',
    ],
    prerequisites: ['Prime factorisation and multiplication tables.'],
    keyFormulasOrConcepts: [
      { label: 'Unit-Digit & Parity Clues', formulaOrRule: 'Squares ONLY end in 0, 1, 4, 5, 6, 9 (and even number of trailing zeroes); sum of first n odd numbers = n²' },
      { label: 'Pythagorean Triplet', formulaOrRule: '(2m, m² − 1, m² + 1)  for integer m > 1' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Prime Factorisation & Long Division Square Roots',
        content: [
          'In prime factorisation, every prime factor of a perfect square appears an EVEN number of times; take one prime from each pair and multiply to get √N. If one prime is left unpaired, multiply or divide by that prime to make a perfect square!',
          'In long division: pair digits right-to-left before the decimal (and left-to-right after the decimal), find the largest square ≤ first group, double the quotient as the next trial divisor’s tens part, and repeat.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Smallest Multiplier for a Perfect Square',
        problem: 'Find the smallest whole number by which 252 must be multiplied to get a perfect square, and find the square root of that new square.',
        steps: [
          'Prime factorise: 252 = 2 × 2 × 3 × 3 × 7 = 2² × 3² × 7¹.',
          'Prime 7 has no pair, so multiply by 7: 252 × 7 = 1764 = 2² × 3² × 7².',
          '√1764 = 2 × 3 × 7 = 42.',
        ],
        answerCheck: '42² = 1764 = 252 × 7 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking every number ending in 1, 4, 5, 6, 9, or 00 MUST be a perfect square',
        whyItHappens: 'Reversing a necessary condition.',
        howToAvoid: 'Ending in 2, 3, 7, 8 proves NOT a square; ending in 1, 4, 5, 6, 9 only means it MIGHT be a square (e.g., 21 ends in 1 yet is not a square).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-6-1',
        difficulty: 'basic',
        question: 'Without calculating, state why 1057 and 64000 cannot be perfect squares.',
        hint: 'Check last digit and number of trailing zeroes.',
        solution: '1057 ends in 7 (no square ends in 7), and 64000 ends in 3 (odd number of) zeroes.',
      },
      {
        id: 'pq-8-math-6-2',
        difficulty: 'intermediate',
        question: 'Write a Pythagorean triplet whose smallest member is 8.',
        hint: 'Set 2m = 8 ⇒ m = 4 (Wait: check if 2m = 8 gives smallest!).',
        solution: 'Set 2m = 8 ⇒ m = 4. Then m² − 1 = 15, m² + 1 = 17. Triplet is (8, 15, 17). Check: 8² + 15² = 64 + 225 = 289 = 17² ✓.',
      },
      {
        id: 'pq-8-math-6-3',
        difficulty: 'challenging',
        question: 'Find the least number that must be subtracted from 1989 to get a perfect square, and find the square root of that perfect square.',
        hint: 'Try long division or test squares near 44² = 1936 and 45² = 2025.',
        solution: '44² = 1936 and 45² = 2025. Subtract 1989 − 1936 = 53. Square root of 1936 is 44.',
      },
    ],
    recap: ['Can I find square roots by prime factor pairing and check using squaring?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 5/6 core squares', status: 'verified-core' },
  },

  '8:mathematics:cubes and cube roots': {
    topicTitle: 'Perfect Cubes, Hardy–Ramanujan Numbers & Cube Roots',
    duration: '18 mins',
    description: 'Identify perfect cubes using prime triplets, find cube roots by prime factorisation, and test cube unit digits.',
    objectives: [
      'Check if a number is a perfect cube by grouping prime factors into triples.',
      'Find the smallest multiplier/divisor to turn a number into a perfect cube.',
      'Compute cube roots of perfect cubes using prime triples (and estimation for large cubes).',
    ],
    prerequisites: ['Prime factorisation and square-root pairing (Ch. 6).'],
    keyFormulasOrConcepts: [
      { label: 'Perfect Cube Condition', formulaOrRule: 'Every prime factor appears in a multiple of 3 (p₁³ᵃ · p₂³ᵇ ...); ³√(−x) = −³√x' },
      { label: 'Unit Digits of Cubes', formulaOrRule: '2³→8, 8³→2  |  3³→7, 7³→3  |  0, 1, 4, 5, 6, 9 keep the same last digit!' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Prime Triples & Negative Cubes',
        content: [
          'Unlike squares, a negative integer CAN be a perfect cube: (−3)³ = −27, so ³√(−27) = −3.',
          'To test whether 243 is a perfect cube: 243 = 3⁵ = (3 × 3 × 3) × 3 × 3. Two 3s are left incomplete—multiply by 3 (giving 729 = 9³) OR divide by 9 (giving 27 = 3³).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Cube Root by Prime Factorisation',
        problem: 'Find the cube root of 13824 by prime factorisation.',
        steps: [
          'Factorise: 13824 = 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 3 × 3 × 3 = 2⁹ × 3³.',
          'Group in triples: (2³) × (2³) × (2³) × (3³).',
          'Take one from each triple: ³√13824 = 2 × 2 × 2 × 3 = 24.',
        ],
        answerCheck: '24³ = 576 × 24 = 13824 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Multiplying by 3 instead of 3 × 3 = 9 when only ONE 3 is left over',
        whyItHappens: 'Using square-root pairing thinking instead of cube-root triples.',
        howToAvoid: 'For cubes, EVERY group needs 3 identical factors—if one 3 sits alone, you need TWO more 3s (× 9).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-7-1',
        difficulty: 'basic',
        question: 'Find the cube root of 512 using prime factorisation.',
        hint: '512 is a power of 2.',
        solution: '512 = 2⁹ = (2³)³ = 8³ ⇒ ³√512 = 8.',
      },
      {
        id: 'pq-8-math-7-2',
        difficulty: 'intermediate',
        question: 'Find the smallest number by which 675 must be multiplied to obtain a perfect cube.',
        hint: '675 = 3³ × 5².',
        solution: '675 = 3 × 3 × 3 × 5 × 5. Only two 5s are present, so multiply by 5 to complete the triple: 675 × 5 = 3375 = 15³.',
      },
      {
        id: 'pq-8-math-7-3',
        difficulty: 'challenging',
        question: 'Parikshit makes a cuboid of plasticine of sides 5 cm, 2 cm, 5 cm. How many such cuboids will he need to form a cube?',
        hint: 'Volume of one cuboid = 5 × 2 × 5 = 5² × 2¹.',
        solution: 'To complete triples (5³ × 2³), we need one 5 and two 2s: 5 × 2 × 2 = 20 cuboids (forming a 10 cm × 10 cm × 10 cm cube).',
      },
    ],
    recap: ['Do I group prime factors in threes (not twos) and allow negative cube roots?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 6/7 core cubes', status: 'verified-core' },
  },

  '8:mathematics:comparing quantities': {
    topicTitle: 'Ratios, Percentages, Discount, GST & Compound Interest',
    duration: '24 mins',
    description: 'Solve commercial arithmetic problems involving percentage change, marked price discounts, GST/sales tax, and compound interest.',
    objectives: [
      'Convert ratios to percentages and compute percentage increase/decrease.',
      'Calculate Discount = MP − SP (always on Marked Price) and Sales Tax / GST (always added on Selling Price).',
      'Compute Compound Interest via A = P(1 + R/100)ⁿ and CI = A − P (annual and half-yearly).',
    ],
    prerequisites: ['Percentage conversions and Simple Interest I = PRT/100.'],
    keyFormulasOrConcepts: [
      { label: 'Discount & Profit/Loss', formulaOrRule: 'Discount % = (Discount / MP) × 100  |  Profit/Loss % = (Profit or Loss / CP) × 100' },
      { label: 'Compound Interest', formulaOrRule: 'A = P(1 + R/100)ⁿ  |  CI = A − P', note: 'For half-yearly compounding: halve rate (R/2) and double periods (2n).' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Base Price Traps & Compound Interest',
        content: [
          'Always check WHICH price a percentage applies to: Profit/Loss % is ALWAYS on Cost Price (CP); Discount % is ALWAYS on Marked Price (MP); GST/Tax % is added onto Selling Price (SP) after discount!',
          'In Simple Interest, principal stays fixed every year; in Compound Interest, each period’s interest is added to the principal, so interest grows faster over time.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Compound Interest Compounded Annually',
        problem: 'Find the amount and compound interest on ₹12,600 for 2 years at 10% per annum compounded annually.',
        steps: [
          'P = 12,600, R = 10%, n = 2.',
          'A = 12,600 × (1 + 10/100)² = 12,600 × (11/10)² = 12,600 × (121/100).',
          'A = 126 × 121 = ₹15,246.',
          'CI = A − P = 15,246 − 12,600 = ₹2,646.',
        ],
        answerCheck: 'Year 1 interest = 1260 (new P = 13,860); Year 2 interest = 1386; total CI = 1260 + 1386 = ₹2,646 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Adding GST before subtracting discount, or computing profit % on SP instead of CP',
        whyItHappens: 'Mixing up base amounts.',
        howToAvoid: 'Follow billing order: MP → subtract Discount → SP → add GST → Final Bill; and Profit/Loss % always divides by CP.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-8-1',
        difficulty: 'basic',
        question: 'An item marked at ₹840 is sold for ₹714. Find the discount and discount percentage.',
        hint: 'Discount % = (Discount / MP) × 100.',
        solution: 'Discount = 840 − 714 = ₹126. Discount % = (126 / 840) × 100 = 15%.',
      },
      {
        id: 'pq-8-math-8-2',
        difficulty: 'intermediate',
        question: 'I bought a hair dryer for ₹5,400 including 8% GST. Find the price before GST was added.',
        hint: 'If original price is P, then P × 1.08 = 5400.',
        solution: '1.08 P = 5400 ⇒ P = 5400 / 1.08 = ₹5,000. Check: 5000 + 8% of 5000 = 5400 ✓.',
      },
      {
        id: 'pq-8-math-8-3',
        difficulty: 'challenging',
        question: 'Find the CI on ₹10,000 for 1 year at 8% per annum compounded half-yearly.',
        hint: 'Half-yearly rate = 4%, number of half-years = 2.',
        solution: 'A = 10,000(1 + 4/100)² = 10,000 × (26/25)² = 10,000 × (676/625) = 16 × 676 = ₹10,816. CI = 10,816 − 10,000 = ₹816.',
      },
    ],
    recap: ['Can I verify the base price for discount (MP), profit (CP), and GST (SP), and compute half-yearly CI?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 7/8 core commercial math', status: 'verified-core' },
  },

  '8:mathematics:algebraic expressions and identities': {
    topicTitle: 'Polynomial Operations & Standard Algebraic Identities',
    duration: '20 mins',
    description: 'Add, subtract, and multiply monomials, binomials, and polynomials, and apply standard algebraic identities to expressions and mental arithmetic.',
    objectives: [
      'Identify terms, coefficients, and like vs unlike terms.',
      'Multiply polynomials using distributive law cleanly without dropping terms.',
      'Apply (a + b)², (a − b)², (a + b)(a − b), and (x + a)(x + b).',
    ],
    prerequisites: ['Integer sign rules and basic exponent addition xᵃ · xᵇ = xᵃ⁺ᵇ.'],
    keyFormulasOrConcepts: [
      { label: 'Square Identities', formulaOrRule: '(a + b)² = a² + 2ab + b²  |  (a − b)² = a² − 2ab + b²' },
      { label: 'Difference & Product', formulaOrRule: '(a + b)(a − b) = a² − b²  |  (x + a)(x + b) = x² + (a + b)x + ab' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Multiplying & Using Identities',
        content: [
          'Only LIKE terms (identical variable parts and powers, e.g., 5x²y and −3x²y) can be added or subtracted.',
          'When subtracting an expression, wrap it in parentheses so every sign inside flips: (5x − 3) − (2x − 7) = 5x − 3 − 2x + 7 = 3x + 4.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Using Identities for Quick Arithmetic',
        problem: 'Evaluate (i) 103 × 97 and (ii) 98² using algebraic identities.',
        steps: [
          '(i) 103 × 97 = (100 + 3)(100 − 3) = 100² − 3² = 10,000 − 9 = 9,991.',
          '(ii) 98² = (100 − 2)² = 100² − 2(100)(2) + 2² = 10,000 − 400 + 4 = 9,604.',
        ],
        answerCheck: '98 × 98 = 9,604 ✓; 103 × 97 = 9,991 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing (a + b)² = a² + b² or (a − b)² = a² − b²',
        whyItHappens: 'Dropping the middle ±2ab term.',
        howToAvoid: 'Always test with numbers: (3 + 2)² = 25, NOT 9 + 4 = 13—never drop 2ab!',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-9-1',
        difficulty: 'basic',
        question: 'Subtract 4a − 7ab + 3b + 12 from 12a − 9ab + 5b − 3.',
        hint: 'Write (12a − 9ab + 5b − 3) − (4a − 7ab + 3b + 12) and flip all signs in the second bracket.',
        solution: '12a − 9ab + 5b − 3 − 4a + 7ab − 3b − 12 = 8a − 2ab + 2b − 15.',
      },
      {
        id: 'pq-8-math-9-2',
        difficulty: 'intermediate',
        question: 'Simplify: (x + 3)(x + 7) using a suitable identity.',
        hint: 'Use (x + a)(x + b) = x² + (a + b)x + ab.',
        solution: 'x² + (3 + 7)x + 3(7) = x² + 10x + 21.',
      },
      {
        id: 'pq-8-math-9-3',
        difficulty: 'challenging',
        question: 'Evaluate 78 × 82 using an algebraic identity.',
        hint: 'Write as (80 − 2)(80 + 2).',
        solution: '(80 − 2)(80 + 2) = 80² − 2² = 6400 − 4 = 6396.',
      },
    ],
    recap: ['Do I always include the ±2ab term in (a ± b)² and flip every sign when subtracting?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 8/9 core algebra', status: 'verified-core' },
  },

  '8:mathematics:visualising solid shapes': {
    topicTitle: '3D Views, Polyhedra & Euler’s Formula',
    duration: '16 mins',
    description: 'Read front/side/top views of 3D solids, distinguish polyhedra from curved solids, and verify Euler’s formula F + V − E = 2.',
    objectives: [
      'Sketch and match front, side, and top views of stacked cubes and everyday solids.',
      'Distinguish polyhedra (flat polygonal faces: prisms, pyramids) from non-polyhedra (cylinder, cone, sphere).',
      'Apply Euler’s relation F + V − E = 2 to find missing faces, vertices, or edges.',
    ],
    prerequisites: ['Counting faces, edges, and vertices of cubes/cuboids.'],
    keyFormulasOrConcepts: [
      { label: 'Euler’s Formula (Convex Polyhedra)', formulaOrRule: 'F + V − E = 2', note: 'F = Faces, V = Vertices, E = Edges.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Prisms, Pyramids & Euler’s Formula',
        content: [
          'A PRISM has two identical parallel polygonal bases joined by rectangular lateral faces (e.g., triangular prism: 5 faces, 6 vertices, 9 edges). A PYRAMID has one polygonal base and triangular lateral faces meeting at one apex (e.g., square pyramid: 5 faces, 5 vertices, 8 edges).',
          'For every convex polyhedron, F + V − E = 2 holds cleanly!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Using Euler’s Formula for Missing Edges',
        problem: 'A polyhedron has 6 faces and 8 vertices. How many edges does it have?',
        steps: [
          'Use F + V − E = 2.',
          '6 + 8 − E = 2 ⇒ 14 − E = 2 ⇒ E = 12 edges.',
        ],
        answerCheck: 'Matches a cube/cuboid: F=6, V=8, E=12 → 6 + 8 − 12 = 2 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Trying to apply F + V − E = 2 to a cylinder or sphere',
        whyItHappens: 'Forgetting polyhedra must have flat polygonal faces only.',
        howToAvoid: 'Check that all faces are flat polygons with straight edges before using Euler’s formula.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-10-1',
        difficulty: 'basic',
        question: 'Verify Euler’s formula for a triangular pyramid (tetrahedron), which has 4 triangular faces, 4 vertices, and 6 edges.',
        hint: 'Plug F = 4, V = 4, E = 6 into F + V − E.',
        solution: 'F + V − E = 4 + 4 − 6 = 2 ✓.',
      },
      {
        id: 'pq-8-math-10-2',
        difficulty: 'intermediate',
        question: 'A polyhedron has 20 faces and 12 vertices. How many edges does it have?',
        hint: 'Solve 20 + 12 − E = 2.',
        solution: 'E = 20 + 12 − 2 = 30 edges (an icosahedron).',
      },
      {
        id: 'pq-8-math-10-3',
        difficulty: 'challenging',
        question: 'For a prism with a hexagonal base, state F, V, E and verify F + V − E = 2.',
        hint: '2 hexagon bases + 6 rectangle sides; 6+6 vertices; 6+6+6 edges.',
        solution: 'F = 2 + 6 = 8; V = 6 + 6 = 12; E = 6 + 6 + 6 = 18. Check: 8 + 12 − 18 = 2 ✓.',
      },
    ],
    recap: ['Can I verify F + V − E = 2 and distinguish prisms from pyramids?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 10 (classic) geometry', status: 'verified-core' },
  },

  '8:mathematics:mensuration': {
    topicTitle: 'Area of Trapezium/Polygons & Surface Area/Volume of Cube, Cuboid, Cylinder',
    duration: '24 mins',
    description: 'Compute areas of trapeziums, rhombuses, and polygons, plus surface areas and volumes of cubes, cuboids, and right cylinders.',
    objectives: [
      'Calculate area of a trapezium ½(a + b)h and rhombus ½d₁d₂.',
      'Calculate LSA, TSA, and Volume of cubes, cuboids, and cylinders.',
      'Convert volume units accurately: 1 m³ = 1000 L, 1 L = 1000 cm³.',
    ],
    prerequisites: ['Area of triangle, rectangle, and circle (πr²).'],
    keyFormulasOrConcepts: [
      { label: '2D Areas', formulaOrRule: 'Trapezium: ½(a + b)h  |  Rhombus: ½ d₁ d₂' },
      { label: 'Cuboid & Cube', formulaOrRule: 'Cuboid: LSA = 2h(l + b), TSA = 2(lb + bh + hl), V = lbh | Cube: LSA = 4a², TSA = 6a², V = a³' },
      { label: 'Cylinder', formulaOrRule: 'CSA = 2πrh  |  TSA = 2πr(r + h)  |  V = πr²h' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Choosing LSA vs TSA & Volume Units',
        content: [
          'For painting four walls of a room (no floor/ceiling), use Lateral Surface Area 2h(l + b); for painting an open water tank, add ONLY the base (lb + 2h(l + b)).',
          'For unit conversions: 1 m = 100 cm, so 1 m³ = 100 × 100 × 100 = 1,000,000 cm³ = 1,000 litres.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Cylinder Surface Area & Capacity in Litres',
        problem: 'A closed cylindrical tank has radius 7 m and height 3 m. Find (i) sheet metal needed (TSA) and (ii) water capacity in litres (π = 22/7).',
        steps: [
          'TSA = 2πr(r + h) = 2 × (22/7) × 7 × (7 + 3) = 44 × 10 = 440 m².',
          'Volume = πr²h = (22/7) × 7 × 7 × 3 = 154 × 3 = 462 m³.',
          'Convert to litres: 462 × 1000 = 4,62,000 L.',
        ],
        answerCheck: 'CSA = 44 × 3 = 132 m²; two circular ends = 2 × 154 = 308 m²; 132 + 308 = 440 m² ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Mixing cm and m in the same formula (e.g., radius 70 cm and height 2 m)',
        whyItHappens: 'Forgetting to unify units first.',
        howToAvoid: 'Convert all dimensions to the SAME unit before substituting into area or volume.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-11-1',
        difficulty: 'basic',
        question: 'Find the area of a trapezium whose parallel sides are 12 cm and 8 cm and the perpendicular distance between them is 5 cm.',
        hint: 'Use ½(a + b)h.',
        solution: 'Area = ½(12 + 8) × 5 = ½(20) × 5 = 50 cm².',
      },
      {
        id: 'pq-8-math-11-2',
        difficulty: 'intermediate',
        question: 'The diagonals of a rhombus are 7.5 cm and 12 cm. Find its area.',
        hint: 'Area = ½ d₁ d₂.',
        solution: 'Area = ½ × 7.5 × 12 = 7.5 × 6 = 45 cm².',
      },
      {
        id: 'pq-8-math-11-3',
        difficulty: 'challenging',
        question: 'Water is pouring into a cuboidal reservoir at 60 litres per minute. If the volume of the reservoir is 108 m³, find the number of hours it will take to fill it.',
        hint: 'Convert 108 m³ to litres first (× 1000).',
        solution: 'Capacity = 108 × 1000 = 1,08,000 L. Rate = 60 × 60 = 3,600 L/hour. Time = 1,08,000 / 3,600 = 30 hours.',
      },
    ],
    recap: ['Can I pick LSA vs TSA accurately and convert m³ ↔ litres cleanly?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 9/11 core mensuration', status: 'verified-core' },
  },

  '8:mathematics:exponents and powers': {
    topicTitle: 'Laws of Integer Exponents & Scientific Standard Form',
    duration: '18 mins',
    description: 'Apply positive, zero, and negative integer exponent laws and convert very large or very small numbers into standard form a × 10ⁿ.',
    objectives: [
      'Evaluate negative exponents using a⁻ᵐ = 1 / aᵐ (a ≠ 0) and a⁰ = 1.',
      'Apply all exponent laws across negative and positive integer powers.',
      'Convert very large and microscopic numbers between decimal and standard form k × 10ⁿ (1 ≤ k < 10).',
    ],
    prerequisites: ['Positive integer powers and decimal place value.'],
    keyFormulasOrConcepts: [
      { label: 'Exponent Laws (a, b ≠ 0)', formulaOrRule: 'aᵐ · aⁿ = aᵐ⁺ⁿ | aᵐ / aⁿ = aᵐ⁻ⁿ | (aᵐ)ⁿ = aᵐⁿ | a⁻ᵐ = 1/aᵐ | a⁰ = 1' },
      { label: 'Standard Form', formulaOrRule: 'k × 10ⁿ  where  1 ≤ k < 10  and n is an integer' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Negative Exponents & Standard Form',
        content: [
          'A negative exponent does NOT make a number negative—it takes its RECIPROCAL: 2⁻³ = 1/2³ = 1/8, and (2/3)⁻² = (3/2)² = 9/4.',
          'In standard form k × 10ⁿ: move the decimal LEFT for large numbers (positive exponent, e.g., 150,000,000 = 1.5 × 10⁸) and RIGHT for tiny decimals (negative exponent, e.g., 0.000007 = 7 × 10⁻⁶).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Simplifying Negative Exponents',
        problem: 'Evaluate: (3⁻¹ × 4⁻¹) ÷ 2⁻².',
        steps: [
          'Convert negative powers: 3⁻¹ = 1/3, 4⁻¹ = 1/4, 2⁻² = 1/4.',
          'Multiply inside bracket: (1/3 × 1/4) = 1/12.',
          'Divide by 1/4: (1/12) ÷ (1/4) = (1/12) × 4 = 4/12 = 1/3.',
        ],
        answerCheck: '(12⁻¹) ÷ (2⁻²) = 2² / 12 = 4/12 = 1/3 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing 5⁻² = −25 instead of 1/25',
        whyItHappens: 'Confusing a negative exponent with a negative sign.',
        howToAvoid: 'Remember: negative exponent = reciprocal (1 over aᵐ).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-12-1',
        difficulty: 'basic',
        question: 'Evaluate: (3⁰ + 4⁻¹) × 2².',
        hint: '3⁰ = 1 and 4⁻¹ = 1/4.',
        solution: '(1 + 1/4) × 4 = (5/4) × 4 = 5.',
      },
      {
        id: 'pq-8-math-12-2',
        difficulty: 'intermediate',
        question: 'Express 0.0000000837 in standard form.',
        hint: 'Count how many places the decimal shifts right to get 8.37.',
        solution: '8.37 × 10⁻⁸.',
      },
      {
        id: 'pq-8-math-12-3',
        difficulty: 'challenging',
        question: 'Find m so that (−3)ᵐ⁺¹ × (−3)⁵ = (−3)⁷.',
        hint: 'Use aᵖ × aᑫ = aᵖ⁺ᑫ and equate exponents.',
        solution: '(−3)ᵐ⁺¹⁺⁵ = (−3)⁷ ⇒ m + 6 = 7 ⇒ m = 1.',
      },
    ],
    recap: ['Can I simplify negative exponents and write 1 ≤ k < 10 in standard form?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 10/12 core exponents', status: 'verified-core' },
  },

  '8:mathematics:direct and inverse proportions': {
    topicTitle: 'Direct Proportion (x/y = k) & Inverse Proportion (xy = k)',
    duration: '18 mins',
    description: 'Model quantities that increase together (direct proportion) or vary oppositely (inverse proportion) and solve real-world problems.',
    objectives: [
      'Distinguish direct proportion (x₁/y₁ = x₂/y₂) from inverse proportion (x₁y₁ = x₂y₂).',
      'Test data tables for direct, inverse, or neither relationship.',
      'Solve speed-time, workers-days, and cost-quantity word problems.',
    ],
    prerequisites: ['Unitary method and basic ratios.'],
    keyFormulasOrConcepts: [
      { label: 'Direct Proportion', formulaOrRule: 'x / y = k  ⇒  x₁ / y₁ = x₂ / y₂  (both rise or fall at same rate)' },
      { label: 'Inverse Proportion', formulaOrRule: 'x · y = k  ⇒  x₁ y₁ = x₂ y₂  (one rises, other falls proportionally)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Checking Which Proportion Applies',
        content: [
          'Ask yourself physically: "If I DOUBLE quantity X, does Y DOUBLE or HALVE?" More workers building the same wall → fewer days (INVERSE: workers × days = constant). More petrol bought → higher total bill (DIRECT: cost / litres = constant).',
          'Watch out: not every rising/falling pair is proportional (e.g., a child’s height vs age is neither direct nor inverse!). Always verify x/y or x·y stays constant across the table.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Inverse Proportion: Pipes & Speed',
        problem: '6 pipes are required to fill a tank in 1 hour 20 minutes. How long will it take if only 5 pipes of the same type are used?',
        steps: [
          'Fewer pipes → MORE time → Inverse proportion (x₁y₁ = x₂y₂).',
          'Convert 1 hr 20 min = 80 minutes.',
          '6 × 80 = 5 × t ⇒ t = 480 / 5 = 96 minutes = 1 hour 36 minutes.',
        ],
        answerCheck: 'Fewer pipes (5 < 6) took longer (96 min > 80 min), and 5 × 96 = 480 = 6 × 80 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using cross-multiplication (direct proportion) on worker-days or speed-time problems',
        whyItHappens: 'Habitual cross-multiplying without checking the relationship.',
        howToAvoid: 'Test direction first: if doubling X halves Y, multiply horizontally (x₁y₁ = x₂y₂), never cross-multiply!',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-13-1',
        difficulty: 'basic',
        question: 'If the weight of 12 sheets of thick paper is 40 grams, how many sheets of the same paper would weigh 2.5 kilograms?',
        hint: 'Direct proportion; convert 2.5 kg = 2500 g.',
        solution: '12 / 40 = x / 2500 ⇒ x = (12 × 2500) / 40 = 3 × 250 = 750 sheets.',
      },
      {
        id: 'pq-8-math-13-2',
        difficulty: 'intermediate',
        question: 'A car takes 2 hours to reach a destination by travelling at 60 km/h. How long will it take when the car travels at 80 km/h?',
        hint: 'Faster speed means less time (inverse proportion).',
        solution: '60 × 2 = 80 × t ⇒ t = 120 / 80 = 1.5 hours (1 hr 30 min).',
      },
      {
        id: 'pq-8-math-13-3',
        difficulty: 'challenging',
        question: 'A hostel has enough food for 125 students for 16 days. How long will the food last if 75 MORE students join the group?',
        hint: 'New student count is 125 + 75 = 200.',
        solution: '125 × 16 = 200 × d ⇒ d = 2000 / 200 = 10 days.',
      },
    ],
    recap: ['Do I test whether doubling X doubles or halves Y before choosing x₁/y₁ = x₂/y₂ vs x₁y₁ = x₂y₂?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 11/13 core proportions', status: 'verified-core' },
  },

  '8:mathematics:factorisation': {
    topicTitle: 'Factorisation by Common Factors, Regrouping & Identities',
    duration: '20 mins',
    description: 'Factorise algebraic expressions using greatest common factors, regrouping pairs, standard identities, and polynomial division.',
    objectives: [
      'Extract the highest common monomial factor across terms.',
      'Factorise four-term expressions by regrouping into matching binomial factors.',
      'Factorise using a² ± 2ab + b², a² − b², and x² + (a + b)x + ab, then divide algebraic expressions.',
    ],
    prerequisites: ['Algebraic multiplication and identities (Ch. 9).'],
    keyFormulasOrConcepts: [
      { label: 'Four Factorisation Tools', formulaOrRule: '1. Common factor | 2. Regrouping | 3. Identities (a±b)², a²−b² | 4. Splitting x² + px + q' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Step-by-Step Factorising & Dividing',
        content: [
          'ALWAYS check for a common numeric/variable factor FIRST (e.g., 2x² − 8 = 2(x² − 4) = 2(x − 2)(x + 2)).',
          'When dividing (4x² − 9) ÷ (2x + 3), NEVER cancel individual terms across "+" signs—factorise the numerator FIRST into (2x − 3)(2x + 3) and cancel ONLY the whole common factor (2x + 3)!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Multi-Step Factorisation & Division',
        problem: 'Factorise 5pq(p² − q²) and divide by 2p(p + q).',
        steps: [
          'Factorise p² − q² = (p − q)(p + q), so numerator = 5pq(p − q)(p + q).',
          'Cancel common factors p and (p + q) with denominator 2p(p + q).',
          'Result: (5/2)q(p − q).',
        ],
        answerCheck: 'Multiply back: 2p(p + q) × (5/2)q(p − q) = 5pq(p² − q²) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Cancelling x in (x + 5) / x to get 5',
        whyItHappens: 'Cancelling terms instead of factors.',
        howToAvoid: 'You can ONLY cancel factors multiplied by the entire numerator and entire denominator.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-14-1',
        difficulty: 'basic',
        question: 'Factorise: 15xy − 6x + 5y − 2 by regrouping.',
        hint: 'Factor 3x out of the first two terms.',
        solution: '3x(5y − 2) + 1(5y − 2) = (5y − 2)(3x + 1).',
      },
      {
        id: 'pq-8-math-14-2',
        difficulty: 'intermediate',
        question: 'Factorise completely: 49p² − 36.',
        hint: 'Difference of two squares: (7p)² − 6².',
        solution: '(7p − 6)(7p + 6).',
      },
      {
        id: 'pq-8-math-14-3',
        difficulty: 'challenging',
        question: 'Factorise p⁴ − 81 completely.',
        hint: 'Apply difference of squares TWICE: (p²)² − 9².',
        solution: '(p² − 9)(p² + 9) = (p − 3)(p + 3)(p² + 9).',
      },
    ],
    recap: ['Do I pull out common factors first and cancel only whole multiplied factors?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 12/14 core factorisation', status: 'verified-core' },
  },

  '8:mathematics:introduction to graphs': {
    topicTitle: 'Line Graphs, Cartesian Coordinates & Linear Applications',
    duration: '18 mins',
    description: 'Read and plot line graphs showing quantities over time or independent/dependent variables on the Cartesian plane.',
    objectives: [
      'Read values and trends from line graphs (distance–time, temperature–time, interest–deposit).',
      'Plot points (x, y) accurately and check whether plotted points form a straight line.',
      'Distinguish independent variable (x-axis) from dependent variable (y-axis).',
    ],
    prerequisites: ['Reading bar graphs and number lines.'],
    keyFormulasOrConcepts: [
      { label: 'Graph Axes Convention', formulaOrRule: 'x-axis (horizontal): Independent variable (e.g., time, side length) | y-axis (vertical): Dependent variable (e.g., distance, interest)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Line Graphs & Linear Relationships',
        content: [
          'A line graph displays data that changes continuously over time (or another independent variable). Steep upward segments show rapid increase; flat horizontal segments show NO change (like a car stopped along a road).',
          'For proportional tables (like Simple Interest vs Deposit, or Perimeter = 4 × side), plotting (x, y) yields a straight line passing through the origin (0, 0).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Interpreting a Distance–Time Line Graph',
        problem: 'A courier travels 10 km from 8 a.m. to 9 a.m., stays at 10 km from 9 a.m. to 9:30 a.m., and reaches 22 km at 10:30 a.m. Find his speed in each interval.',
        steps: [
          '8–9 a.m.: 10 km in 1 hr → 10 km/h.',
          '9–9:30 a.m.: flat horizontal line (10 − 10 = 0 km) → resting (0 km/h).',
          '9:30–10:30 a.m.: 22 − 10 = 12 km in 1 hr → 12 km/h.',
        ],
        answerCheck: 'Total distance 22 km in 2.5 hrs ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Choosing unequal gaps along an axis (e.g., 1, 2, 5, 10 spaced by one square each)',
        whyItHappens: 'Writing raw table numbers directly as grid labels.',
        howToAvoid: 'Every equal grid square on an axis MUST represent the exact same increment.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-15-1',
        difficulty: 'basic',
        question: 'On which axis does a point with coordinates (0, 7) lie, and on which axis does (5, 0) lie?',
        hint: 'One coordinate is zero.',
        solution: '(0, 7) lies on the y-axis; (5, 0) lies on the x-axis.',
      },
      {
        id: 'pq-8-math-15-2',
        difficulty: 'intermediate',
        question: 'For the relationship Area of Square = side², if side = 2, 3, 4, 5 cm, will the graph of Area vs side be a straight line?',
        hint: 'Check whether area increases by the same amount for each +1 cm increase in side.',
        solution: 'No! Areas are 4, 9, 16, 25—differences are 5, 7, 9 (not constant), so the graph is a curve, not a linear straight line.',
      },
      {
        id: 'pq-8-math-15-3',
        difficulty: 'challenging',
        question: 'Simple interest on a deposit at 8% p.a. for 1 year is ₹80 for ₹1000, ₹160 for ₹2000, ₹240 for ₹3000. Predict from this linear pattern the interest on ₹4500.',
        hint: 'Direct proportion: interest = 0.08 × deposit.',
        solution: '0.08 × 4500 = ₹360 (halfway between ₹320 at ₹4000 and ₹400 at ₹5000).',
      },
    ],
    recap: ['Can I keep uniform axis scales and tell linear vs curved graphs apart?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 13/15 core graphs', status: 'verified-core' },
  },

  '8:mathematics:playing with numbers': {
    topicTitle: 'Generalised Place-Value Forms, Letter Puzzles & Divisibility Tests',
    duration: '18 mins',
    description: 'Represent 2- and 3-digit numbers algebraically (10a + b), solve digit-reversal puzzles, and prove divisibility tests for 2, 3, 5, 9, 10.',
    objectives: [
      'Write 2-digit numbers as 10a + b and 3-digit numbers as 100a + 10b + c.',
      'Explain why ab + ba is divisible by 11 and ab − ba is divisible by 9.',
      'Apply divisibility tests (2, 3, 5, 9, 10) to find unknown missing digits.',
    ],
    prerequisites: ['Decimal place value and remainder division.'],
    keyFormulasOrConcepts: [
      { label: 'Two-Digit Algebraic Forms', formulaOrRule: '(10a + b) + (10b + a) = 11(a + b)  |  (10a + b) − (10b + a) = 9(a − b)' },
      { label: 'Divisibility by 3 & 9', formulaOrRule: 'Number divisible by 3 (or 9) ⇔ sum of its digits is divisible by 3 (or 9).' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why Digit Sums & Reversals Always Work',
        content: [
          'Writing 100a + 10b + c = (99a + 9b) + (a + b + c) proves immediately why divisibility by 9 (and 3) depends solely on the digit sum (a + b + c), because 99a + 9b is always divisible by 9!',
          'Similarly, reversing a 3-digit number abc − cba = 99(a − c), always divisible by 99.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Finding a Missing Digit Using Divisibility by 9',
        problem: 'If 21y5 is a multiple of 9, where y is a single digit (0–9), what is the value of y?',
        steps: [
          'Sum of digits = 2 + 1 + y + 5 = 8 + y.',
          'For 8 + y to be divisible by 9 (with 0 ≤ y ≤ 9): 8 + y = 9 ⇒ y = 1 (next multiple 18 would need y = 10, not a single digit).',
          'So y = 1.',
        ],
        answerCheck: '2115 ÷ 9 = 235 (exact) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Allowing a letter-digit like y to take values ≥ 10 or negative values',
        whyItHappens: 'Treating digit placeholders like general variables.',
        howToAvoid: 'Every digit placeholder must be an integer from 0 to 9 (and leading digits cannot be 0).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-math-16-1',
        difficulty: 'basic',
        question: 'If 31z5 is a multiple of 3 (where z is a single digit), what are all possible values of z?',
        hint: 'Digit sum = 9 + z must be a multiple of 3.',
        solution: '9 + z is divisible by 3 when z ∈ {0, 3, 6, 9}.',
      },
      {
        id: 'pq-8-math-16-2',
        difficulty: 'intermediate',
        question: 'Find digits A and B in the addition: 3A + 25 = B2.',
        hint: 'Units column: A + 5 ends in 2 (so A + 5 = 12).',
        solution: 'A + 5 = 12 ⇒ A = 7 (carry 1). Tens column: 1 + 3 + 2 = 6 ⇒ B = 6. Check: 37 + 25 = 62 ✓.',
      },
      {
        id: 'pq-8-math-16-3',
        difficulty: 'challenging',
        question: 'Take any two-digit number ab (a > b), reverse its digits to ba, and subtract. Show algebraically why the result is always divisible by 9.',
        hint: 'Write ab = 10a + b and ba = 10b + a.',
        solution: '(10a + b) − (10b + a) = 9a − 9b = 9(a − b), which has factor 9 and is therefore always divisible by 9.',
      },
    ],
    recap: ['Can I prove 11(a + b) / 9(a − b) properties and solve digit-sum divisibility puzzles?'],
    verification: { source: 'NCERT Class 8 Mathematics Ch. 16 (classic) number reasoning', status: 'verified-core' },
  },
};
