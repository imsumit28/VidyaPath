import type { ChapterLessonMap } from './types';

export const CLASS_9_MATH_LESSONS: ChapterLessonMap = {
  'top-9-math-1-1': {
    topicTitle: 'Number Systems: Irrationals, Rationalisation & Real Exponents',
    duration: '26 mins',
    description: 'Classify rational and irrational numbers, locate surds on the number line, rationalise denominators, and apply real-number exponent laws.',
    objectives: [
      'Distinguish terminating/non-terminating repeating decimals (rational) from non-terminating non-repeating decimals (irrational).',
      'Locate √2, √3, and √5 geometrically on the number line using Pythagoras theorem.',
      'Rationalise denominators such as 1/(√a + √b) using conjugates.',
      'Simplify expressions using laws of exponents for rational exponents a^(p/q).',
    ],
    prerequisites: [
      'Fraction arithmetic, square roots, and integer exponent rules (Class 8).',
    ],
    keyFormulasOrConcepts: [
      { label: 'Conjugate Rationalisation', formulaOrRule: '(√a + √b)(√a − √b) = a − b', note: 'Eliminates square roots from denominators.' },
      { label: 'Rational Exponents (a > 0)', formulaOrRule: 'aᵖ · aᑫ = aᵖ⁺ᑫ | (aᵖ)ᑫ = aᵖᑫ | a^(1/n) = ⁿ√a | a^(m/n) = (ⁿ√a)ᵐ' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Rational vs Irrational & Number Line Construction',
        content: [
          'Every rational number p/q (q ≠ 0) has a decimal expansion that either terminates (e.g., 7/8 = 0.875) or repeats infinitely (e.g., 1/3 = 0.333...). Conversely, any non-terminating non-repeating decimal (√2, √3, π) is irrational.',
          'To locate √2 on the number line, construct a unit square OABC on 0 to 1; its diagonal OB = √(1² + 1²) = √2. Swing an arc of radius OB from O onto the number line. Repeating with perpendicular height 1 gives √3, and a 2-by-1 right triangle gives √(2² + 1²) = √5.',
        ],
      },
      {
        sectionTitle: '2. Rationalising Denominators & Laws of Exponents',
        content: [
          'To rationalise 1/(√a − √b), multiply numerator and denominator by its conjugate (√a + √b), turning the denominator into the integer/rational a − b.',
          'For positive real base a and rational exponents p, q: multiply powers → add exponents; divide powers → subtract exponents; raise power to power → multiply exponents.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Rationalising a Binomial Surd Denominator',
        problem: 'Rationalise the denominator of 5 / (√3 − √5).',
        steps: [
          'Multiply numerator and denominator by the conjugate (√3 + √5).',
          'Numerator: 5(√3 + √5).',
          'Denominator: (√3)² − (√5)² = 3 − 5 = −2.',
          'Result: −(5/2)(√3 + √5).',
        ],
        answerCheck: 'Multiply back by (√3 − √5): −(5/2)(3 − 5) = −(5/2)(−2) = 5 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing (√a + √b)² = a + b',
        whyItHappens: 'Forgetting the middle 2√(ab) term in (x + y)².',
        howToAvoid: 'Always expand (√a + √b)² = a + 2√(ab) + b.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-math-1-1',
        difficulty: 'basic',
        question: 'Express 0.6̅ (0.666...) in the form p/q where p and q are integers and q ≠ 0.',
        hint: 'Let x = 0.666..., multiply by 10, and subtract x.',
        solution: '10x = 6.666... Subtracting x = 0.666... gives 9x = 6 ⇒ x = 6/9 = 2/3.',
      },
      {
        id: 'pq-9-math-1-2',
        difficulty: 'intermediate',
        question: 'Rationalise the denominator of 1 / (7 + 3√2).',
        hint: 'Multiply top and bottom by 7 − 3√2.',
        solution: '(7 − 3√2) / (7² − (3√2)²) = (7 − 3√2) / (49 − 18) = (7 − 3√2) / 31.',
      },
      {
        id: 'pq-9-math-1-3',
        difficulty: 'challenging',
        question: 'Simplify: (64)^(−1/2) × (125)^(2/3).',
        hint: 'Write 64 = 8² and 125 = 5³ first.',
        solution: '(8²)^(−1/2) × (5³)^(2/3) = 8⁻¹ × 5² = (1/8) × 25 = 25/8.',
      },
    ],
    recap: [
      'Can I convert repeating decimals like 0.47̅ into p/q?',
      'Can I rationalise denominators and simplify fractional exponents?',
    ],
    verification: { source: 'NCERT Class 9 Mathematics Ch. 1 core number systems', status: 'verified-core' },
  },

  '9:mathematics:polynomials': {
    topicTitle: 'Polynomials, Remainder/Factor Theorems & Algebraic Identities',
    duration: '26 mins',
    description: 'Classify polynomials by terms and degree, find zeroes, apply Factor Theorem, and use standard quadratic/cubic identities.',
    objectives: [
      'Identify polynomials (whole-number exponents on variables) and classify degree (linear, quadratic, cubic).',
      'Find zeroes of a polynomial and apply the Remainder & Factor Theorems.',
      'Factorise quadratics/cubics and expand expressions using all 8 algebraic identities.',
    ],
    prerequisites: ['Basic algebraic addition, multiplication, and exponent rules.'],
    keyFormulasOrConcepts: [
      { label: 'Factor Theorem', formulaOrRule: '(x − a) is a factor of p(x)  ⇔  p(a) = 0' },
      { label: 'Cubic Identities', formulaOrRule: '(x + y)³ = x³ + y³ + 3xy(x + y) | x³ + y³ = (x + y)(x² − xy + y²)' },
      { label: 'Three-Term Cube Identity', formulaOrRule: 'x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx)', note: 'If x + y + z = 0, then x³ + y³ + z³ = 3xyz.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Polynomials, Zeroes & Factor Theorem',
        content: [
          'An algebraic expression is a polynomial in x only if every exponent of x is a non-negative integer (0, 1, 2, ...). Thus √x + 3 or x + 1/x are NOT polynomials.',
          'Factor Theorem: To test whether (x − a) divides p(x) cleanly, evaluate p(a). If p(a) = 0, (x − a) is a factor! For example, for (x + 2), test p(−2) because x + 2 = x − (−2).',
        ],
      },
      {
        sectionTitle: '2. Factorising Cubics & Using Identities',
        content: [
          'To factorise a cubic polynomial like x³ − 2x² − x + 2, first test integer factors of the constant term (±1, ±2) using Factor Theorem to find one linear factor, divide out that factor, and factorise the remaining quadratic.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Using x + y + z = 0 Shortcut',
        problem: 'Without computing the cubes directly, find the value of (−12)³ + (7)³ + (5)³.',
        steps: [
          'Let x = −12, y = 7, z = 5.',
          'Check sum: x + y + z = −12 + 7 + 5 = 0.',
          'Since x + y + z = 0, use x³ + y³ + z³ = 3xyz.',
          'Compute: 3(−12)(7)(5) = −36 × 35 = −1260.',
        ],
        answerCheck: '−1728 + 343 + 125 = −1728 + 468 = −1260 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Testing p(+2) instead of p(−2) when checking factor (x + 2)',
        whyItHappens: 'Forgetting to set the divisor x + 2 = 0 first.',
        howToAvoid: 'Always set the linear factor equal to zero first (x + 2 = 0 ⇒ x = −2) before substituting.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-math-2-1',
        difficulty: 'basic',
        question: 'Find p(0), p(1), and p(2) for p(t) = 2 + t + 2t² − t³.',
        hint: 'Substitute t = 0, 1, 2 carefully.',
        solution: 'p(0) = 2; p(1) = 2 + 1 + 2 − 1 = 4; p(2) = 2 + 2 + 8 − 8 = 4.',
      },
      {
        id: 'pq-9-math-2-2',
        difficulty: 'intermediate',
        question: 'Find the value of k if (x − 1) is a factor of p(x) = kx² − √2 x + 1.',
        hint: 'By Factor Theorem, p(1) = 0.',
        solution: 'p(1) = k(1)² − √2(1) + 1 = 0 ⇒ k − √2 + 1 = 0 ⇒ k = √2 − 1.',
      },
      {
        id: 'pq-9-math-2-3',
        difficulty: 'challenging',
        question: 'Factorise completely: 27x³ + y³ + z³ − 9xyz.',
        hint: 'Write 27x³ = (3x)³ and apply a³ + b³ + c³ − 3abc.',
        solution: '(3x)³ + y³ + z³ − 3(3x)(y)(z) = (3x + y + z)(9x² + y² + z² − 3xy − yz − 3zx).',
      },
    ],
    recap: [
      'Can I check whether an expression is a polynomial (whole-number powers)?',
      'Can I apply Factor Theorem and the 8 standard identities accurately?',
    ],
    verification: { source: 'NCERT Class 9 Mathematics Ch. 2 core algebra', status: 'verified-core' },
  },

  '9:mathematics:coordinate geometry': {
    topicTitle: 'Cartesian Plane, Quadrants & Plotting Ordered Pairs',
    duration: '16 mins',
    description: 'Read and plot coordinates (x, y) on the Cartesian plane, identify quadrants and axes, and interpret abscissa and ordinate.',
    objectives: [
      'Identify the origin (0, 0), x-axis, y-axis, and the four quadrants with their sign patterns.',
      'Distinguish abscissa (x-coordinate) from ordinate (y-coordinate).',
      'Recognise that (x, y) ≠ (y, x) unless x = y.',
    ],
    prerequisites: ['Number lines for positive and negative integers.'],
    keyFormulasOrConcepts: [
      { label: 'Quadrant Signs', formulaOrRule: 'I: (+, +) | II: (−, +) | III: (−, −) | IV: (+, −)' },
      { label: 'Axis Points', formulaOrRule: 'On x-axis: (x, 0) | On y-axis: (0, y) | Origin: (0, 0)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Reading Coordinates Without Swapping x and y',
        content: [
          'The ordered pair (x, y) gives horizontal distance from the y-axis FIRST (abscissa x), and vertical distance from the x-axis SECOND (ordinate y).',
          'For instance, (−3, 5) lies 3 units left of the y-axis and 5 units above the x-axis (Quadrant II). Meanwhile (5, −3) lies in Quadrant IV.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Locating Quadrants and Axes',
        problem: 'Locate the quadrant or axis for each point: A(−2, 4), B(3, −1), C(−1, 0), D(−3, −5).',
        steps: [
          'A(−2, 4): x < 0, y > 0 → Quadrant II.',
          'B(3, −1): x > 0, y < 0 → Quadrant IV.',
          'C(−1, 0): y = 0 → Negative x-axis (not in any quadrant).',
          'D(−3, −5): x < 0, y < 0 → Quadrant III.',
        ],
        answerCheck: 'Points with 0 coordinate lie on an axis, never inside a quadrant ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assigning a point like (0, −4) to Quadrant III or IV',
        whyItHappens: 'Forgetting axes are boundaries, not quadrants.',
        howToAvoid: 'Any point with x = 0 lies ON the y-axis; any point with y = 0 lies ON the x-axis.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-math-3-1',
        difficulty: 'basic',
        question: 'Write the abscissa and ordinate of (−7, 4), and name its quadrant.',
        hint: 'Abscissa is x; ordinate is y.',
        solution: 'Abscissa = −7, ordinate = 4; since (−, +), it lies in Quadrant II.',
      },
      {
        id: 'pq-9-math-3-2',
        difficulty: 'intermediate',
        question: 'Find the perpendicular distance of the point P(−4, 6) from (i) the x-axis and (ii) the y-axis.',
        hint: 'Distance is always positive: from x-axis is |y|, from y-axis is |x|.',
        solution: '(i) Distance from x-axis = |6| = 6 units; (ii) Distance from y-axis = |−4| = 4 units.',
      },
      {
        id: 'pq-9-math-3-3',
        difficulty: 'challenging',
        question: 'Plot/imagine points A(1, 1), B(5, 1), C(5, 4), and D(1, 4). Which figure is ABCD, and what is its area?',
        hint: 'Compute horizontal length AB and vertical height BC.',
        solution: 'AB = 5 − 1 = 4 units (horizontal), BC = 4 − 1 = 3 units (vertical), with right angles at vertices. ABCD is a rectangle of area 4 × 3 = 12 square units.',
      },
    ],
    recap: ['Do I always read/plot (horizontal x, vertical y) in order and keep axis points off quadrants?'],
    verification: { source: 'NCERT Class 9 Mathematics Ch. 3 core coordinate geometry', status: 'verified-core' },
  },

  '9:mathematics:linear equations in two variables': {
    topicTitle: 'Linear Equations ax + by + c = 0 & Solutions',
    duration: '18 mins',
    description: 'Write linear equations in two variables, find infinitely many ordered-pair solutions, and interpret lines parallel to axes.',
    objectives: [
      'Express two-variable word statements in standard form ax + by + c = 0.',
      'Find multiple ordered-pair solutions (x, y) and verify whether a given point lies on the line.',
      'Understand why ax + by + c = 0 has infinitely many solutions forming a straight line.',
    ],
    prerequisites: ['Solving one-variable linear equations and plotting points (Ch. 3).'],
    keyFormulasOrConcepts: [
      { label: 'Standard Form', formulaOrRule: 'ax + by + c = 0  (a, b not both 0)', note: 'Every solution (x, y) is a point on its straight-line graph.' },
      { label: 'Axis Equations', formulaOrRule: 'x-axis: y = 0 | y-axis: x = 0 | Parallel to x-axis: y = k | Parallel to y-axis: x = h' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Infinitely Many Solutions',
        content: [
          'Unlike a one-variable linear equation (which has a unique solution), a linear equation in two variables has INFINITELY MANY solutions because choosing any value for x fixes a matching value for y.',
          'Quickest way to graph or list solutions: set x = 0 to find y, then set y = 0 to find x, plus one more easy integer value.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Finding Four Solutions & Unknown Coefficient k',
        problem: 'Find k if x = 2, y = 1 is a solution of 2x + 3y = k. Then list two other solutions of that equation.',
        steps: [
          'Substitute x = 2, y = 1: k = 2(2) + 3(1) = 4 + 3 = 7.',
          'Equation is 2x + 3y = 7.',
          'Set x = −1: 2(−1) + 3y = 7 ⇒ 3y = 9 ⇒ y = 3 → (−1, 3).',
          'Set y = −1: 2x + 3(−1) = 7 ⇒ 2x = 10 ⇒ x = 5 → (5, −1).',
        ],
        answerCheck: '2(−1) + 3(3) = 7 ✓; 2(5) + 3(−1) = 7 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing x = 5 as a line parallel to the x-axis',
        whyItHappens: 'Associating "x" with the horizontal axis.',
        howToAvoid: 'On x = 5, x stays fixed at 5 while y varies up and down—so x = 5 is a VERTICAL line parallel to the y-axis.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-math-4-1',
        difficulty: 'basic',
        question: 'Write 2x = −5y in the form ax + by + c = 0 and state a, b, and c.',
        hint: 'Move −5y to the left side and include 0 for c.',
        solution: '2x + 5y + 0 = 0, so a = 2, b = 5, c = 0.',
      },
      {
        id: 'pq-9-math-4-2',
        difficulty: 'intermediate',
        question: 'Check which of (0, 2) and (4, 0) is a solution of x − 2y = 4.',
        hint: 'Substitute each pair into LHS and compare with 4.',
        solution: 'For (0, 2): 0 − 2(2) = −4 ≠ 4 (not a solution). For (4, 0): 4 − 2(0) = 4 (yes, a solution).',
      },
      {
        id: 'pq-9-math-4-3',
        difficulty: 'challenging',
        question: 'The cost of a notebook is twice the cost of a pen. Write a linear equation in two variables and find two valid integer price pairs.',
        hint: 'Let notebook cost = ₹x and pen cost = ₹y.',
        solution: 'x = 2y, or x − 2y = 0. Valid positive pairs: (20, 10) and (30, 15).',
      },
    ],
    recap: ['Can I find solutions by substitution and distinguish x = h from y = k?'],
    verification: { source: 'NCERT Class 9 Mathematics Ch. 4 core linear equations', status: 'verified-core' },
  },

  '9:mathematics:introduction to euclid’s geometry': {
    topicTitle: 'Euclid’s Definitions, Axioms & Five Postulates',
    duration: '18 mins',
    description: 'Distinguish Euclid’s general axioms (common notions) from geometric postulates and apply them to deductive proofs.',
    objectives: [
      'Distinguish definitions (point, line, surface), axioms (all mathematics), and postulates (specifically geometry).',
      'State Euclid’s five postulates and key axioms (things equal to the same thing, equals added/subtracted).',
      'Prove simple segment equality theorems deductively using axioms.',
    ],
    prerequisites: ['Basic familiarity with points, lines, line segments, and circles.'],
    keyFormulasOrConcepts: [
      { label: 'Key Euclid Axioms', formulaOrRule: '1. Things equal to the same thing are equal to one another | 2. If equals are added to (or subtracted from) equals, results are equal | 3. Whole > part.' },
      { label: 'Postulate 5 (Parallel Postulate)', formulaOrRule: 'If a transversal makes interior angles on one side sum to < 180°, the two lines meet on that side.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Axioms vs Postulates & Deductive Logic',
        content: [
          'Euclid’s "Elements" organised geometry from clear starting assumptions: Axioms (assumed truths across all math, e.g., equals added to equals remain equal) and Postulates (assumed truths specifically for geometry: a unique line joins two distinct points; a terminated line extends indefinitely; a circle exists with any centre and radius; all right angles are equal; and the 5th parallel postulate).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Midpoint Proof via Euclid’s Axioms',
        problem: 'If point C lies between A and B such that AC = BC, prove that AC = ½ AB.',
        steps: [
          'Given AC = BC.',
          'Add AC to both sides (Euclid’s Axiom 2: equals added to equals are equal): AC + AC = BC + AC.',
          'Since C lies between A and B, BC + AC coincides with AB (Axiom 4: things coinciding are equal), so 2 AC = AB.',
          'Take halves (Axiom 7: halves of equals are equal): AC = ½ AB.',
        ],
        answerCheck: 'Every step cites an explicit Euclid axiom ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing axioms with theorems',
        whyItHappens: 'Forgetting which statements are assumed vs proved.',
        howToAvoid: 'Axioms/postulates are accepted without proof; theorems are proved logically from axioms and definitions.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-math-5-1',
        difficulty: 'basic',
        question: 'Which Euclid axiom explains why if Ram and Mohan each have the same weight as Sohan, then Ram and Mohan have equal weights?',
        hint: 'Compare two things equal to a third thing.',
        solution: 'Euclid’s First Axiom: Things which are equal to the same thing are equal to one another.',
      },
      {
        id: 'pq-9-math-5-2',
        difficulty: 'intermediate',
        question: 'If A, B, C, D lie in order on a line and AC = BD, prove that AB = CD using Euclid’s axioms.',
        hint: 'Notice BC is the common overlapping segment between AC and BD.',
        solution: 'AC = AB + BC and BD = BC + CD. Given AC = BD, so AB + BC = BC + CD. Subtracting BC from both sides (Axiom 3: equals subtracted from equals leave equals) gives AB = CD.',
      },
      {
        id: 'pq-9-math-5-3',
        difficulty: 'challenging',
        question: 'Why does Euclid’s Fifth Postulate imply the existence of parallel lines?',
        hint: 'What happens when the interior angles on the same side sum to exactly 180°?',
        solution: 'Postulate 5 says two lines meet on the side where interior angles sum to < 180°. If the sum equals 180°, the other side also sums to 180° (since straight angles on each line sum to 360° total), so neither side has sum < 180° and the lines never meet—they are parallel.',
      },
    ],
    recap: ['Can I distinguish definitions, axioms, postulates, and theorems?'],
    verification: { source: 'NCERT Class 9 Mathematics Ch. 5 core Euclidean geometry', status: 'verified-core' },
  },

  '9:mathematics:lines and angles': {
    topicTitle: 'Angle Pairs, Transversals & Angle Sum Property',
    duration: '22 mins',
    description: 'Apply linear pairs, vertically opposite angles, parallel-line transversal theorems, and triangle angle-sum/exterior-angle properties.',
    objectives: [
      'Calculate unknown angles using linear pairs (sum = 180°) and vertically opposite angles (equal).',
      'Use corresponding, alternate interior, and co-interior angles when a transversal cuts parallel lines.',
      'Prove and apply the triangle angle sum (180°) and exterior angle theorem.',
    ],
    prerequisites: ['Acute, obtuse, right, complementary (90°), and supplementary (180°) angles.'],
    keyFormulasOrConcepts: [
      { label: 'Linear Pair & Vertical Angles', formulaOrRule: 'Linear pair sum = 180° | Vertically opposite angles are equal' },
      { label: 'Parallel Lines + Transversal', formulaOrRule: 'Corresponding = equal | Alternate interior = equal | Co-interior (same side) sum = 180°' },
      { label: 'Triangle Angles', formulaOrRule: '∠1 + ∠2 + ∠3 = 180° | Exterior angle = Sum of two interior opposite angles' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Parallel Lines & Angle Proofs',
        content: [
          'When writing geometry solutions, state the exact reason in brackets on every line: "(linear pair)", "(vertically opposite angles)", "(alternate interior angles, AB ∥ CD)".',
          'To PROVE two lines are parallel, prove any ONE of: corresponding angles equal, alternate interior angles equal, or co-interior angles summing to 180°.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Ratio Angles on Intersecting Lines',
        problem: 'Lines PQ and RS intersect at O. If ∠POR : ∠ROQ = 5 : 7, find all four angles at O.',
        steps: [
          '∠POR and ∠ROQ form a linear pair on line PQ, so ∠POR + ∠ROQ = 180°.',
          'Let ∠POR = 5x and ∠ROQ = 7x: 5x + 7x = 180° ⇒ 12x = 180° ⇒ x = 15°.',
          'So ∠POR = 75° and ∠ROQ = 105°.',
          'By vertically opposite angles: ∠SOQ = ∠POR = 75° and ∠POS = ∠ROQ = 105°.',
        ],
        answerCheck: '75° + 105° + 75° + 105° = 360° ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assuming co-interior angles are equal instead of supplementary',
        whyItHappens: 'Mixing up alternate interior angles (Z-shape, equal) with co-interior angles (C-shape, sum 180°).',
        howToAvoid: 'Remember Z = equal (alternate); C = 180° (co-interior).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-math-6-1',
        difficulty: 'basic',
        question: 'If two supplementary angles are in the ratio 4 : 5, find the angles.',
        hint: 'Supplementary means sum = 180°.',
        solution: '4x + 5x = 180° ⇒ 9x = 180° ⇒ x = 20°. Angles are 80° and 100°.',
      },
      {
        id: 'pq-9-math-6-2',
        difficulty: 'intermediate',
        question: 'In △PQR, side QR is produced to S. If ∠P = 50° and ∠Q = 65°, find exterior ∠PRS.',
        hint: 'Exterior angle equals sum of the two opposite interior angles.',
        solution: '∠PRS = ∠P + ∠Q = 50° + 65° = 115°. (Check: interior ∠PRQ = 180° − 115° = 65°; 50 + 65 + 65 = 180° ✓.)',
      },
      {
        id: 'pq-9-math-6-3',
        difficulty: 'challenging',
        question: 'Two lines l and m are perpendicular to the same line n. Prove that l ∥ m.',
        hint: 'Compare the corresponding angles formed by transversal n.',
        solution: 'Since l ⊥ n and m ⊥ n, the corresponding angles made by transversal n with l and m are both 90° (equal). By the converse of corresponding angles axiom, l ∥ m.',
      },
    ],
    recap: ['Do I give a named geometric reason for every angle equality or sum?'],
    verification: { source: 'NCERT Class 9 Mathematics Ch. 6 core geometry', status: 'verified-core' },
  },

  '9:mathematics:triangles': {
    topicTitle: 'Congruence of Triangles (SAS, ASA, AAS, SSS, RHS) & Isosceles Properties',
    duration: '24 mins',
    description: 'Prove triangle congruence using the five valid criteria, use CPCT, and apply isosceles triangle theorems.',
    objectives: [
      'Apply SAS, ASA, AAS, SSS, and RHS congruence rules—and recognise why SSA and AAA do NOT guarantee congruence.',
      'Use CPCT (Corresponding Parts of Congruent Triangles) after proving congruence.',
      'Apply: angles opposite equal sides are equal, and sides opposite equal angles are equal.',
    ],
    prerequisites: ['Parallel line angle rules and triangle angle sum (Ch. 6).'],
    keyFormulasOrConcepts: [
      { label: 'Five Valid Congruence Rules', formulaOrRule: 'SAS | ASA | AAS | SSS | RHS (90°, Hypotenuse, Side)', note: 'SSA and AAA are NOT valid congruence criteria!' },
      { label: 'Isosceles Triangle Theorem', formulaOrRule: 'AB = AC  ⇔  ∠C = ∠B' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Checking Congruence Criteria Carefully',
        content: [
          'In SAS, the equal angle MUST sit between the two pairs of equal sides. In RHS, BOTH triangles must have a 90° angle, equal hypotenuses, and one equal leg.',
          'Once △ABC ≅ △PQR is established (with matching vertex order!), CPCT gives equality of all remaining corresponding sides and angles.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Proving Congruence via ASA & CPCT',
        problem: 'AD and BC are equal perpendiculars to a line segment AB (on opposite sides). Show that CD bisects AB at O.',
        steps: [
          'In △OAD and △OBC:',
          '1. ∠OAD = ∠OBC = 90° (given perpendiculars).',
          '2. ∠AOD = ∠BOC (vertically opposite angles).',
          '3. AD = BC (given).',
          'By AAS congruence, △OAD ≅ △OBC.',
          'By CPCT, OA = OB, meaning CD bisects AB at O.',
        ],
        answerCheck: 'Matched vertices O↔O, A↔B, D↔C preserve 90° and equal sides ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using ASS/SSA as a congruence rule',
        whyItHappens: 'Assuming any two sides and any angle make triangles identical.',
        howToAvoid: 'Verify the angle is INCLUDED between the two sides (SAS), or the angle is 90° with equal hypotenuse (RHS).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-math-7-1',
        difficulty: 'basic',
        question: 'In an isosceles triangle ABC with AB = AC, if ∠A = 40°, find ∠B and ∠C.',
        hint: 'Angles opposite equal sides are equal.',
        solution: '∠B = ∠C = x. 40° + 2x = 180° ⇒ 2x = 140° ⇒ x = 70°. So ∠B = ∠C = 70°.',
      },
      {
        id: 'pq-9-math-7-2',
        difficulty: 'intermediate',
        question: 'In △ABC, AD is the perpendicular bisector of BC. Show that △ABC is isosceles with AB = AC.',
        hint: 'Compare △ABD and △ACD using SAS.',
        solution: 'BD = CD (bisector), ∠ADB = ∠ADC = 90°, AD = AD (common). By SAS, △ABD ≅ △ACD, so AB = AC (CPCT).',
      },
      {
        id: 'pq-9-math-7-3',
        difficulty: 'challenging',
        question: 'Show that the angles of an equilateral triangle are 60° each.',
        hint: 'Apply the isosceles theorem twice.',
        solution: 'In equilateral △ABC, AB = AC ⇒ ∠C = ∠B, and BC = AB ⇒ ∠A = ∠C. Hence ∠A = ∠B = ∠C = x. Since ∠A + ∠B + ∠C = 180°, 3x = 180° ⇒ x = 60°.',
      },
    ],
    recap: ['Can I pick the right rule (SAS/ASA/AAS/SSS/RHS) and reject invalid SSA/AAA?'],
    verification: { source: 'NCERT Class 9 Mathematics Ch. 7 core geometry', status: 'verified-core' },
  },

  '9:mathematics:quadrilaterals': {
    topicTitle: 'Properties of Parallelograms & Midpoint Theorem',
    duration: '22 mins',
    description: 'Prove and use parallelogram properties (sides, angles, diagonals) and the Midpoint Theorem for triangles.',
    objectives: [
      'State and apply properties of a parallelogram, rectangle, rhombus, and square.',
      'Identify conditions sufficient to prove a quadrilateral is a parallelogram.',
      'Apply the Midpoint Theorem and its converse in geometric proofs.',
    ],
    prerequisites: ['Triangle congruence (Ch. 7) and parallel line angles (Ch. 6).'],
    keyFormulasOrConcepts: [
      { label: 'Parallelogram Properties', formulaOrRule: 'Opposite sides equal & parallel | Opposite angles equal | Diagonals bisect each other' },
      { label: 'Midpoint Theorem', formulaOrRule: 'Line joining midpoints of two sides of a triangle is parallel to the third side and half its length.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Special Parallelograms & Midpoint Theorem',
        content: [
          'Every rectangle, rhombus, and square IS a parallelogram with extra properties: Rectangle → all angles 90° and diagonals equal; Rhombus → all sides equal and diagonals bisect at 90°; Square → both equal diagonals AND perpendicular equal sides.',
          'Midpoint Theorem: If E and F are midpoints of AB and AC in △ABC, then EF ∥ BC and EF = ½ BC. Converse: a line through the midpoint of one side parallel to a second side bisects the third side.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Using Midpoint Theorem to Find Perimeter',
        problem: 'In △ABC, D, E, F are midpoints of BC, CA, AB respectively. If AB = 8 cm, BC = 10 cm, CA = 6 cm, find the perimeter of △DEF.',
        steps: [
          'By Midpoint Theorem: DE = ½ AB = 4 cm; EF = ½ BC = 5 cm; FD = ½ CA = 3 cm.',
          'Perimeter of △DEF = 4 + 5 + 3 = 12 cm.',
        ],
        answerCheck: 'Perimeter(△DEF) = ½ Perimeter(△ABC) = ½(8 + 10 + 6) = 12 cm ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assuming diagonals of every parallelogram are equal or perpendicular',
        whyItHappens: 'Confusing general parallelograms with rectangles/rhombuses.',
        howToAvoid: 'In a general parallelogram, diagonals ONLY bisect each other; equal diagonals require a rectangle/square, perpendicular diagonals require a rhombus/square.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-math-8-1',
        difficulty: 'basic',
        question: 'The angles of a quadrilateral are in the ratio 3 : 5 : 9 : 13. Find all four angles.',
        hint: 'Interior angles of a quadrilateral sum to 360°.',
        solution: '3x + 5x + 9x + 13x = 360° ⇒ 30x = 360° ⇒ x = 12°. Angles are 36°, 60°, 108°, and 156°.',
      },
      {
        id: 'pq-9-math-8-2',
        difficulty: 'intermediate',
        question: 'In a parallelogram ABCD, if ∠A = 70°, find ∠B, ∠C, and ∠D.',
        hint: 'Opposite angles are equal; adjacent angles are supplementary.',
        solution: '∠C = ∠A = 70°; ∠B = ∠D = 180° − 70° = 110°.',
      },
      {
        id: 'pq-9-math-8-3',
        difficulty: 'challenging',
        question: 'ABCD is a quadrilateral in which P, Q, R, S are midpoints of sides AB, BC, CD, DA. Show that PQRS is a parallelogram.',
        hint: 'Draw diagonal AC and apply the Midpoint Theorem in △ABC and △ADC.',
        solution: 'In △ABC, PQ ∥ AC and PQ = ½ AC. In △ADC, SR ∥ AC and SR = ½ AC. Hence PQ ∥ SR and PQ = SR. Since one pair of opposite sides is equal and parallel, PQRS is a parallelogram.',
      },
    ],
    recap: ['Can I distinguish parallelogram, rectangle, rhombus, and square diagonal properties?'],
    verification: { source: 'NCERT Class 9 Mathematics Ch. 8 core geometry', status: 'verified-core' },
  },

  '9:mathematics:circles': {
    topicTitle: 'Chords, Perpendicular from Centre, Cyclic Quadrilaterals & Angles',
    duration: '24 mins',
    description: 'Apply circle theorems linking equal chords, perpendicular bisectors from the centre, subtended angles, and cyclic quadrilaterals.',
    objectives: [
      'Use: equal chords subtend equal angles at the centre and are equidistant from the centre.',
      'Apply: perpendicular from the centre to a chord bisects the chord.',
      'Use: angle subtended by an arc at the centre is double the angle at the remaining circle; angle in a semicircle is 90°; opposite angles of a cyclic quadrilateral sum to 180°.',
    ],
    prerequisites: ['Triangle congruence and Pythagoras theorem.'],
    keyFormulasOrConcepts: [
      { label: 'Central vs Inscribed Angle', formulaOrRule: '∠AOB = 2 × ∠ACB  (angles subtended by arc AB)' },
      { label: 'Cyclic Quadrilateral', formulaOrRule: 'Opposite angles sum to 180°  (∠A + ∠C = 180°, ∠B + ∠D = 180°)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Chords & Perpendicular Distance',
        content: [
          'Dropping perpendicular OM from centre O to chord AB gives right △OMA ≅ △OMB (RHS), so AM = MB. Conversely, joining O to the midpoint of AB makes a 90° angle—letting Pythagoras find radius, chord length, or distance.',
          'Equal chords lie at equal distances from the centre, and longer chords lie closer to the centre.',
        ],
      },
      {
        sectionTitle: '2. Arcs, Semicircles & Cyclic Quadrilaterals',
        content: [
          'All angles in the same segment of a circle are equal. A special case: any angle subtended by a diameter at the circle is 90° (half of 180°).',
          'For a cyclic quadrilateral (all 4 vertices on a circle), opposite angles are supplementary (180°), and an exterior angle equals the interior opposite angle.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Chord Distance Using Pythagoras Theorem',
        problem: 'A chord of length 16 cm is drawn in a circle of radius 10 cm. Find its distance from the centre.',
        steps: [
          'Perpendicular OM from centre O bisects chord AB: AM = 16 / 2 = 8 cm.',
          'In right △OMA, hypotenuse OA = 10 cm and AM = 8 cm.',
          'OM = √(OA² − AM²) = √(10² − 8²) = √(100 − 64) = √36 = 6 cm.',
        ],
        answerCheck: '6² + 8² = 36 + 64 = 100 = 10² ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Taking the inscribed angle as twice the central angle instead of half',
        whyItHappens: 'Reversing the factor of 2.',
        howToAvoid: 'Picture the centre angle wider/closer to the arc: Centre angle = 2 × Circumference angle.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-math-9-1',
        difficulty: 'basic',
        question: 'If arc AB subtends 110° at the centre O, find ∠ACB where C lies on the remaining major arc.',
        hint: 'Central angle = 2 × angle at remaining circle.',
        solution: '∠ACB = 110° / 2 = 55°.',
      },
      {
        id: 'pq-9-math-9-2',
        difficulty: 'intermediate',
        question: 'In a cyclic quadrilateral ABCD, ∠A = (2x + 4)° and ∠C = (4x − 4)°. Find x and both angles.',
        hint: 'Opposite angles of a cyclic quadrilateral sum to 180°.',
        solution: '(2x + 4) + (4x − 4) = 180 ⇒ 6x = 180 ⇒ x = 30. So ∠A = 64° and ∠C = 116°.',
      },
      {
        id: 'pq-9-math-9-3',
        difficulty: 'challenging',
        question: 'If two intersecting chords of a circle make equal angles with the diameter passing through their point of intersection, prove that the chords are equal.',
        hint: 'Drop perpendiculars from the centre to both chords and show the two right triangles are congruent.',
        solution: 'Let chords AB and CD intersect at E on diameter PQ, with ∠AEQ = ∠DEQ. Drop OL ⊥ AB and OM ⊥ CD. In right △OLE and △OME: ∠OLE = ∠OME = 90°, ∠LEO = ∠MEO (given), OE = OE. By AAS, △OLE ≅ △OME ⇒ OL = OM (CPCT). Since chords equidistant from the centre are equal, AB = CD.',
      },
    ],
    recap: ['Can I apply chord-bisector Pythagoras and central/cyclic angle theorems?'],
    verification: { source: 'NCERT Class 9 Mathematics Ch. 9 core circle geometry', status: 'verified-core' },
  },

  '9:mathematics:heron’s formula': {
    topicTitle: 'Heron’s Formula for Triangle Area',
    duration: '18 mins',
    description: 'Compute the area of any triangle when only its three side lengths a, b, c are known using Heron’s formula.',
    objectives: [
      'Compute semi-perimeter s = (a + b + c)/2.',
      'Calculate area = √[s(s − a)(s − b)(s − c)] without needing altitude.',
      'Find altitudes or split quadrilaterals into triangles to apply Heron’s formula.',
    ],
    prerequisites: ['Square roots, prime factorisation, and triangle perimeter.'],
    keyFormulasOrConcepts: [
      { label: 'Heron’s Formula', formulaOrRule: 's = (a + b + c) / 2  |  Area = √[s(s − a)(s − b)(s − c)]' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Computing Cleanly Without Giant Multiplication',
        content: [
          'Instead of multiplying all four numbers s(s − a)(s − b)(s − c) into one huge number and struggling with its square root, factor each of the four factors into primes/squares BEFORE multiplying!',
          'Always verify the triangle inequality (sum of any two sides > third side) so all three (s − a), (s − b), (s − c) are positive.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Triangular Park Area with Prime Grouping',
        problem: 'Find the area of a triangle whose sides are 120 m, 80 m, and 50 m.',
        steps: [
          'Semi-perimeter s = (120 + 80 + 50) / 2 = 250 / 2 = 125 m.',
          's − a = 125 − 120 = 5; s − b = 125 − 80 = 45; s − c = 125 − 50 = 75.',
          'Area = √(125 × 5 × 45 × 75) = √[(25 × 5) × 5 × (9 × 5) × (25 × 3)].',
          'Pull out pairs: √(25² × 5² × 3² × 5 × 3) = 25 × 5 × 3 √15 = 375√15 m².',
        ],
        answerCheck: 'Height on 120 m base = 2(375√15)/120 ≈ 24.2 m, plausible inside 50 m and 80 m sides ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to divide perimeter by 2 to get semi-perimeter s',
        whyItHappens: 'Plugging full perimeter P into √[P(P − a)...].',
        howToAvoid: 'Write s = P / 2 first and verify (s − a) + (s − b) + (s − c) = s!',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-math-10-1',
        difficulty: 'basic',
        question: 'Find the area of an equilateral triangle of side 10 cm using Heron’s formula.',
        hint: 's = (10 + 10 + 10)/2 = 15 cm.',
        solution: 's = 15. Area = √[15 × 5 × 5 × 5] = √[(3 × 5) × 5³] = 25√3 cm².',
      },
      {
        id: 'pq-9-math-10-2',
        difficulty: 'intermediate',
        question: 'Two sides of a triangle are 18 cm and 10 cm and its perimeter is 42 cm. Find its area.',
        hint: 'Third side c = 42 − (18 + 10) = 14 cm; s = 21 cm.',
        solution: 'c = 14 cm, s = 21 cm. Area = √[21 × (21 − 18) × (21 − 10) × (21 − 14)] = √(21 × 3 × 11 × 7) = √(21 × 21 × 11) = 21√11 cm².',
      },
      {
        id: 'pq-9-math-10-3',
        difficulty: 'challenging',
        question: 'Sides of a triangle are in the ratio 12 : 17 : 25 and its perimeter is 540 cm. Find its area.',
        hint: 'Set 12x + 17x + 25x = 540 to get side lengths.',
        solution: '54x = 540 ⇒ x = 10, so sides are 120, 170, 250 cm; s = 270 cm. Area = √(270 × 150 × 100 × 20) = √(27 × 15 × 2 × 10⁵) = √(81 × 10⁶) = 9 × 1000 = 9000 cm².',
      },
    ],
    recap: ['Do I check (s − a) + (s − b) + (s − c) = s before taking the square root?'],
    verification: { source: 'NCERT Class 9 Mathematics Ch. 10 Heron’s formula', status: 'verified-core' },
  },

  '9:mathematics:surface areas and volumes': {
    topicTitle: 'Surface Area & Volume of Cones, Spheres & Hemispheres',
    duration: '22 mins',
    description: 'Compute curved/total surface areas and volumes of right circular cones, spheres, and hemispheres.',
    objectives: [
      'Relate slant height l, radius r, and vertical height h of a cone via l² = r² + h².',
      'Calculate CSA, TSA, and Volume of right circular cones, spheres, and hemispheres.',
      'Solve real-world tent canvas, ice-cream/bowl, and capacity conversion problems.',
    ],
    prerequisites: ['Area of circles, Pythagoras theorem, and cylinder/cuboid mensuration (Class 8).'],
    keyFormulasOrConcepts: [
      { label: 'Right Circular Cone', formulaOrRule: 'l = √(r² + h²) | CSA = πrl | TSA = πr(r + l) | V = (1/3)πr²h' },
      { label: 'Sphere & Hemisphere', formulaOrRule: 'Sphere: SA = 4πr², V = (4/3)πr³ | Hemisphere: CSA = 2πr², TSA = 3πr², V = (2/3)πr³' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Cones, Spheres & Hemispheres',
        content: [
          'A cone’s curved surface unrolls into a sector of radius l and arc length 2πr, yielding CSA = πrl. Remember TSA adds the circular base πr².',
          'A hemisphere has half the curved area of a sphere (2πr²), PLUS a flat circular top/base (πr²) when solid—making solid hemisphere TSA = 3πr².',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Conical Tent Canvas & Volume',
        problem: 'A conical tent is 10 m high and the radius of its base is 24 m. Find (i) slant height, and (ii) cost of canvas required at ₹70 per m² (π = 22/7).',
        steps: [
          'l = √(r² + h²) = √(24² + 10²) = √(576 + 100) = √676 = 26 m.',
          'Canvas covers only the curved surface (no floor): CSA = πrl = (22/7) × 24 × 26 m².',
          'Cost = (22/7) × 24 × 26 × 70 = 22 × 24 × 26 × 10 = ₹1,37,280.',
        ],
        answerCheck: '10–24–26 is a 2×(5–12–13) Pythagorean triple; cancelling 7 with 70 avoids early rounding error ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using vertical height h in πrl instead of slant height l',
        whyItHappens: 'Not computing l = √(r² + h²) first.',
        howToAvoid: 'Use h for VOLUME (⅓πr²h) and l for CURVED AREA (πrl).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-math-11-1',
        difficulty: 'basic',
        question: 'Find the surface area and volume of a sphere of radius 7 cm (π = 22/7).',
        hint: 'Use 4πr² and (4/3)πr³.',
        solution: 'SA = 4 × (22/7) × 7² = 616 cm². V = (4/3) × (22/7) × 7³ = (4 × 22 × 49)/3 = 4312/3 ≈ 1437.33 cm³.',
      },
      {
        id: 'pq-9-math-11-2',
        difficulty: 'intermediate',
        question: 'Find the total surface area of a solid hemisphere of radius 10 cm (use π = 3.14).',
        hint: 'Solid hemisphere TSA = 3πr².',
        solution: 'TSA = 3 × 3.14 × 10² = 3 × 314 = 942 cm².',
      },
      {
        id: 'pq-9-math-11-3',
        difficulty: 'challenging',
        question: 'The height of a cone is 15 cm. If its volume is 1570 cm³, find the radius of the base (use π = 3.14).',
        hint: 'Set (1/3) × 3.14 × r² × 15 = 1570.',
        solution: '5 × 3.14 × r² = 1570 ⇒ 15.7 r² = 1570 ⇒ r² = 100 ⇒ r = 10 cm.',
      },
    ],
    recap: ['Do I keep h (volume) vs l (curved area) distinct and 2πr² vs 3πr² for open vs solid hemispheres?'],
    verification: { source: 'NCERT Class 9 Mathematics Ch. 11 rationalised mensuration', status: 'verified-core' },
  },

  '9:mathematics:statistics': {
    topicTitle: 'Graphical Representation: Bar Graphs, Histograms & Frequency Polygons',
    duration: '20 mins',
    description: 'Represent categorical and continuous grouped data clearly using bar graphs, equal/unequal-width histograms, and frequency polygons.',
    objectives: [
      'Distinguish bar graphs (discrete/categorical gaps) from histograms (continuous adjacent rectangles).',
      'Adjust rectangle heights when class widths in a histogram are unequal.',
      'Construct frequency polygons using class marks (midpoints).',
    ],
    prerequisites: ['Grouped frequency tables and scale selection on axes.'],
    keyFormulasOrConcepts: [
      { label: 'Class Mark (Midpoint)', formulaOrRule: 'Class Mark = (Upper Limit + Lower Limit) / 2' },
      { label: 'Adjusted Frequency (Unequal Widths)', formulaOrRule: 'Adjusted Height = (Frequency / Class Width) × Minimum Class Width', note: 'Area of each bar remains proportional to frequency.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Histograms with Equal vs Unequal Class Sizes',
        content: [
          'In a bar graph, bars have equal width and spaces between them because categories are separate. In a histogram, class intervals are continuous so rectangles touch edge-to-edge.',
          'When class widths differ (e.g., 0–20 width 20 alongside 20–30 width 10), plotting raw frequency directly distorts the visual area! Divide frequency by its class width and multiply by the smallest class width to keep area proportional to frequency.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Adjusting Height for Unequal Class Widths',
        problem: 'Class 20–30 (width 10) has frequency 7, and class 30–50 (width 20) has frequency 10. Using minimum width 10, find the rectangle height to plot for 30–50.',
        steps: [
          'Minimum class width = 10.',
          'For 30–50 (width 20): Adjusted height = (10 / 20) × 10 = 5 units.',
        ],
        answerCheck: 'Area of 30–50 bar = width 20 × height 5 = 100, proportional to 10 × 10 = 100 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Leaving gaps between bars of a histogram or forgetting to close a frequency polygon on the x-axis',
        whyItHappens: 'Treating histograms like bar charts.',
        howToAvoid: 'Ensure continuous classes touch (make discrete classes continuous by ±0.5 first), and anchor frequency polygons at zero-frequency midpoints before the first and after the last class.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-math-12-1',
        difficulty: 'basic',
        question: 'Find the class mark of the interval 140–150.',
        hint: 'Average of 140 and 150.',
        solution: '(140 + 150) / 2 = 145.',
      },
      {
        id: 'pq-9-math-12-2',
        difficulty: 'intermediate',
        question: 'Why must discrete class intervals like 11–20 and 21–30 be converted to 10.5–20.5 and 20.5–30.5 before drawing a histogram?',
        hint: 'Think of the gap between 20 and 21.',
        solution: 'Histograms represent continuous data with touching bars; widening limits by 0.5 eliminates the gap between 20 and 21 while preserving the exact class width of 10.',
      },
      {
        id: 'pq-9-math-12-3',
        difficulty: 'challenging',
        question: 'In a frequency distribution, minimum class size is 5. If class 20–35 has frequency 18, what adjusted height should be plotted in its histogram?',
        hint: 'Class width = 35 − 20 = 15.',
        solution: 'Adjusted height = (18 / 15) × 5 = 6 units.',
      },
    ],
    recap: ['Can I distinguish bar graphs, equal/unequal-width histograms, and frequency polygons?'],
    verification: { source: 'NCERT Class 9 Mathematics Ch. 12 rationalised statistics', status: 'verified-core' },
  },
};
