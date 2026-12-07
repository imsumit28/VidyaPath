import type { ChapterLessonMap } from './types';

export const CLASS_11_MATH_LESSONS: ChapterLessonMap = {
  'top-11-math-1-1': {
    topicTitle: 'Sets, Subsets, Power Set, Intervals & Set Operations',
    duration: '24 mins',
    description: 'Master roster and set-builder notation, subsets and power sets, real intervals, Venn diagrams, and De Morgan’s laws.',
    objectives: [
      'Convert between roster form and set-builder form cleanly.',
      'Determine subsets, proper subsets, power set cardinality 2ⁿ, and open/closed real intervals.',
      'Perform union, intersection, difference (A − B), complement (A′), and verify De Morgan’s laws.',
    ],
    prerequisites: ['Number sets N, W, Z, Q, R and linear inequalities.'],
    keyFormulasOrConcepts: [
      { label: 'Subsets & Power Set', formulaOrRule: 'If n(A) = m, then n(P(A)) = 2ᵐ', note: 'Every set is a subset of itself; ∅ is a subset of every set.' },
      { label: 'De Morgan’s Laws', formulaOrRule: '(A ∪ B)′ = A′ ∩ B′  |  (A ∩ B)′ = A′ ∪ B′' },
      { label: 'Two-Set Cardinality', formulaOrRule: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Notation, Intervals & Operations',
        content: [
          'Distinguish element membership ∈ from subset inclusion ⊂: for A = {1, {2, 3}}, 1 ∈ A is true while {1} ⊂ A is true; {2, 3} ∈ A is true (treated as one element inside A), whereas 2 ∉ A!',
          'Real intervals: (a, b) = {x : a < x < b} (open—endpoints excluded); [a, b] = {x : a ≤ x ≤ b} (closed—endpoints included).',
          'Set difference A − B keeps elements in A that are NOT in B; complement A′ = U − A keeps elements in universal set U outside A.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Verifying De Morgan’s Law with Finite Sets',
        problem: 'Let U = {1, 2, 3, 4, 5, 6}, A = {2, 3}, and B = {3, 4, 5}. Verify (A ∪ B)′ = A′ ∩ B′.',
        steps: [
          'A ∪ B = {2, 3, 4, 5}, so (A ∪ B)′ = U − (A ∪ B) = {1, 6}.',
          'A′ = {1, 4, 5, 6} and B′ = {1, 2, 6}.',
          'A′ ∩ B′ = {1, 6}.',
        ],
        answerCheck: 'LHS = {1, 6} = RHS ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing ∈ (belongs to) with ⊂ (is a subset of)',
        whyItHappens: 'Forgetting subsets must be wrapped in { } braces.',
        howToAvoid: 'Write element ∈ Set (no extra braces) vs {element} ⊂ Set (with braces).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-math-1-1',
        difficulty: 'basic',
        question: 'Write all subsets of A = {1, 2, 3} and state n(P(A)).',
        hint: '2³ = 8 subsets, starting with ∅.',
        solution: '∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}; n(P(A)) = 8.',
      },
      {
        id: 'pq-11-math-1-2',
        difficulty: 'intermediate',
        question: 'Write the interval (−3, 5] in set-builder form, and write {x : x ∈ R, −4 < x < 6} as an interval.',
        hint: 'Round bracket excludes endpoint; square bracket includes endpoint.',
        solution: '(−3, 5] = {x : x ∈ R, −3 < x ≤ 5}; {x : x ∈ R, −4 < x < 6} = (−4, 6).',
      },
      {
        id: 'pq-11-math-1-3',
        difficulty: 'challenging',
        question: 'In a class of 50 students, 30 like cricket, 25 like football, and every student likes at least one of the two games. How many like BOTH cricket and football?',
        hint: 'Use n(C ∪ F) = n(C) + n(F) − n(C ∩ F) with n(C ∪ F) = 50.',
        solution: '50 = 30 + 25 − n(C ∩ F) ⇒ n(C ∩ F) = 55 − 50 = 5 students.',
      },
    ],
    recap: ['Can I distinguish ∈ vs ⊂, write real intervals, and verify De Morgan’s laws?'],
    verification: { source: 'NCERT Class 11 Mathematics Ch. 1 core set theory', status: 'verified-core' },
  },

  '11:mathematics:relations and functions': {
    topicTitle: 'Cartesian Products, Relations, Domain/Range & Standard Real Functions',
    duration: '24 mins',
    description: 'Compute A × B, define relations as subsets of A × B, identify valid functions, and find domain and range of real-valued functions.',
    objectives: [
      'Compute Cartesian products A × B (with n(A × B) = n(A)·n(B)) and count total relations 2^(mn).',
      'Distinguish a function (every domain element has a UNIQUE image) from a general relation.',
      'Find domain and range of polynomial, rational, square-root, modulus |x|, signum, and greatest-integer [x] functions.',
    ],
    prerequisites: ['Sets (Ch. 1) and ordered pairs (x, y).'],
    keyFormulasOrConcepts: [
      { label: 'Cartesian Product & Relations', formulaOrRule: 'n(A × B) = p·q  |  Total relations from A to B = 2^(pq)' },
      { label: 'Domain Restrictions (Real Functions)', formulaOrRule: 'Denominator ≠ 0  |  Expression under even root √(...) ≥ 0' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Relations vs Functions & Domain/Range Rules',
        content: [
          'A relation R from A to B is ANY subset of A × B. R is a FUNCTION only if EVERY element in A has ONE and ONLY ONE image in B (no domain element left unmapped, and no domain element mapping to two different outputs!).',
          'Standard real functions: Identity f(x) = x, Constant f(x) = c, Modulus |x| (range [0, ∞)), Signum sgn(x) (range {−1, 0, 1}), Greatest Integer [x] (floors x to largest integer ≤ x, e.g., [−2.3] = −3!).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Domain & Range of Square-Root Function',
        problem: 'Find the domain and range of the real function f(x) = √(9 − x²).',
        steps: [
          'For √(9 − x²) to be real, 9 − x² ≥ 0 ⇒ x² ≤ 9 ⇒ −3 ≤ x ≤ 3. Domain = [−3, 3].',
          'As x varies in [−3, 3], x² varies in [0, 9], so 9 − x² varies in [0, 9].',
          'Taking non-negative square root gives Range = [0, 3].',
        ],
        answerCheck: 'At x = 0, f(0) = 3; at x = ±3, f(±3) = 0; at x = 4, √(−7) is not real ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing [−1.4] = −1 instead of −2 for the greatest integer function',
        whyItHappens: 'Just dropping the decimal part.',
        howToAvoid: 'On the number line, "greatest integer ≤ x" ALWAYS moves LEFT: −2 ≤ −1.4 < −1, so [−1.4] = −2.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-math-2-1',
        difficulty: 'basic',
        question: 'If A = {1, 2} and B = {3, 4, 5}, find n(A × B) and the total number of relations from A to B.',
        hint: 'p = 2, q = 3; total subsets of A × B = 2^(pq).',
        solution: 'n(A × B) = 2 × 3 = 6; total relations = 2⁶ = 64.',
      },
      {
        id: 'pq-11-math-2-2',
        difficulty: 'intermediate',
        question: 'Which of these relations is a function: R₁ = {(2, 1), (3, 1), (4, 2)} or R₂ = {(2, 2), (2, 4), (3, 6)}? Why?',
        hint: 'Check whether any first coordinate repeats with two different outputs.',
        solution: 'R₁ is a function (each input 2, 3, 4 has a unique output—two different inputs CAN share output 1). R₂ is NOT a function because input 2 maps to both 2 and 4.',
      },
      {
        id: 'pq-11-math-2-3',
        difficulty: 'challenging',
        question: 'Find the domain and range of f(x) = −|x| for x ∈ R.',
        hint: '|x| ≥ 0 for all real x.',
        solution: 'Domain = R. Since |x| ≥ 0, −|x| ≤ 0, so Range = (−∞, 0].',
      },
    ],
    recap: ['Can I check the uniqueness condition for a function and find domains/ranges of √ and |x| functions?'],
    verification: { source: 'NCERT Class 11 Mathematics Ch. 2 core functions', status: 'verified-core' },
  },

  '11:mathematics:trigonometric functions': {
    topicTitle: 'Radians, Allied Angles, Sum/Difference & Double-Angle Identities',
    duration: '28 mins',
    description: 'Convert between degrees and radians (l = rθ), evaluate trig functions in all four quadrants, and apply compound, double-angle, and sum-to-product formulas.',
    objectives: [
      'Convert degrees ↔ radians using π radians = 180° and apply arc formula l = rθ.',
      'Determine signs and values across all 4 quadrants (ASTC rule) and allied angles (90° ± θ, 180° ± θ, etc.).',
      'Apply cos(x ± y), sin(x ± y), tan(x ± y), double-angle (sin 2x, cos 2x), and sum/product identities.',
    ],
    prerequisites: ['Class 10 right-triangle ratios and 0°–90° exact values.'],
    keyFormulasOrConcepts: [
      { label: 'Radian Measure', formulaOrRule: '180° = π rad  |  θ = l / r (θ in radians)' },
      { label: 'Compound Angles', formulaOrRule: 'sin(x ± y) = sin x cos y ± cos x sin y  |  cos(x ± y) = cos x cos y ∓ sin x sin y' },
      { label: 'Double Angles', formulaOrRule: 'sin 2x = 2 sin x cos x  |  cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Quadrants (ASTC) & Compound Identities',
        content: [
          'Unit circle quadrants (All–Sin–Tan–Cos): Quadrant I (all +), II (sin, cosec +), III (tan, cot +), IV (cos, sec +). Angles using 180° ± θ or 360° ± θ keep the same function name; angles using 90° ± θ or 270° ± θ switch co-functions (sin ↔ cos, tan ↔ cot, sec ↔ cosec)—with the sign coming from the ORIGINAL quadrant!',
          'From cos(x − y) and sin(x + y) follow all double-angle (sin 2x, cos 2x, tan 2x), triple-angle, and C–D sum-to-product formulas.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Evaluating sin(75°) & Allied Quadrant Ratio',
        problem: 'Find the exact value of sin 75°, and find sin x if cos x = −3/5 with x in Quadrant III.',
        steps: [
          'sin 75° = sin(45° + 30°) = sin 45° cos 30° + cos 45° sin 30° = (1/√2)(√3/2) + (1/√2)(1/2) = (√3 + 1)/(2√2).',
          'For cos x = −3/5 in Q-III: sin²x = 1 − (−3/5)² = 16/25 ⇒ sin x = ±4/5.',
          'Since sine is NEGATIVE in Quadrant III, sin x = −4/5.',
        ],
        answerCheck: '(−3/5)² + (−4/5)² = 9/25 + 16/25 = 1 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using degrees instead of radians in l = rθ',
        whyItHappens: 'Plugging θ = 60° directly into rθ.',
        howToAvoid: 'Always convert degrees to radians (θ_rad = θ_deg × π/180) before computing l = rθ.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-math-3-1',
        difficulty: 'basic',
        question: 'Convert 240° into radians, and convert 5π/3 radians into degrees.',
        hint: 'Multiply degrees by π/180, and radians by 180/π.',
        solution: '240° = 240 × π/180 = 4π/3 radians. 5π/3 rad = (5π/3) × 180/π = 300°.',
      },
      {
        id: 'pq-11-math-3-2',
        difficulty: 'intermediate',
        question: 'Find the value of sin(31π / 3).',
        hint: 'Write 31π/3 = 10π + π/3 (five full 2π revolutions plus π/3).',
        solution: 'sin(10π + π/3) = sin(π/3) = √3 / 2.',
      },
      {
        id: 'pq-11-math-3-3',
        difficulty: 'challenging',
        question: 'Prove that (sin 5x + sin 3x) / (cos 5x + cos 3x) = tan 4x.',
        hint: 'Apply sum-to-product formulas: sin C + sin D = 2 sin((C+D)/2) cos((C−D)/2) and cos C + cos D = 2 cos((C+D)/2) cos((C−D)/2).',
        solution: 'Numerator = 2 sin 4x cos x; Denominator = 2 cos 4x cos x. Cancelling 2 cos x (for cos x ≠ 0) gives sin 4x / cos 4x = tan 4x.',
      },
    ],
    recap: ['Can I convert degrees/radians and use ASTC quadrant signs and compound-angle identities?'],
    verification: { source: 'NCERT Class 11 Mathematics Ch. 3 rationalised trigonometry', status: 'verified-core' },
  },

  '11:mathematics:complex numbers and quadratic equations': {
    topicTitle: 'Imaginary Unit i, Complex Arithmetic, Conjugate & Modulus',
    duration: '22 mins',
    description: 'Define i = √(−1), compute powers of i, perform arithmetic in a + ib form, find modulus and conjugate, and solve negative-discriminant quadratics.',
    objectives: [
      'Simplify powers of i using i² = −1, i³ = −i, i⁴ = 1.',
      'Add, subtract, multiply, and divide complex numbers by rationalising with the conjugate a − ib.',
      'Calculate conjugate z̄ = a − ib, modulus |z| = √(a² + b²), and multiplicative inverse z⁻¹ = z̄ / |z|².',
    ],
    prerequisites: ['Quadratic formula and surd conjugate rationalisation.'],
    keyFormulasOrConcepts: [
      { label: 'Complex Number Form', formulaOrRule: 'z = a + ib  (a = Re(z), b = Im(z), i² = −1)' },
      { label: 'Conjugate & Modulus', formulaOrRule: 'z̄ = a − ib  |  |z| = √(a² + b²)  |  z · z̄ = |z|² = a² + b²' },
      { label: 'Multiplicative Inverse', formulaOrRule: 'z⁻¹ = z̄ / |z|² = (a − ib) / (a² + b²)  (z ≠ 0)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Powers of i & Standard a + ib Form',
        content: [
          'Powers of i repeat every 4 steps: divide exponent n by 4 to get remainder r ∈ {0, 1, 2, 3}, giving iⁿ = iʳ. Also remember √a · √b = √(ab) FAILS when BOTH a and b are negative: √(−4) · √(−9) = (2i)(3i) = 6i² = −6, NOT √36 = +6!',
          'To divide complex numbers (z₁/z₂), multiply numerator and denominator by z̄₂ so the denominator turns into the real number a² + b².',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Finding Multiplicative Inverse in a + ib Form',
        problem: 'Express (2 − 3i)⁻¹ in the standard form a + ib.',
        steps: [
          'For z = 2 − 3i: conjugate z̄ = 2 + 3i, and |z|² = 2² + (−3)² = 4 + 9 = 13.',
          'z⁻¹ = (2 + 3i) / 13 = (2/13) + (3/13)i.',
        ],
        answerCheck: '(2 − 3i)(2 + 3i)/13 = (4 − 9i²)/13 = (4 + 9)/13 = 1 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing √(−2) × √(−3) = √6 instead of −√6',
        whyItHappens: 'Applying real-number surd multiplication to negative radicands.',
        howToAvoid: 'Always factor out i = √(−1) FIRST: (i√2)(i√3) = i²√6 = −√6.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-math-4-1',
        difficulty: 'basic',
        question: 'Evaluate: i⁹ + i¹⁹.',
        hint: 'Divide exponents by 4 to find remainders.',
        solution: '9 = 4(2) + 1 ⇒ i⁹ = i¹ = i. 19 = 4(4) + 3 ⇒ i¹⁹ = i³ = −i. Sum = i + (−i) = 0.',
      },
      {
        id: 'pq-11-math-4-2',
        difficulty: 'intermediate',
        question: 'Express (5 + √2 i) / (1 − √2 i) in the form a + ib.',
        hint: 'Multiply numerator and denominator by 1 + √2 i.',
        solution: '[(5 + √2 i)(1 + √2 i)] / [1² + (√2)²] = (5 + 5√2 i + √2 i + 2i²) / 3 = (3 + 6√2 i) / 3 = 1 + 2√2 i.',
      },
      {
        id: 'pq-11-math-4-3',
        difficulty: 'challenging',
        question: 'If x + iy = (a + ib) / (a − ib), prove that x² + y² = 1.',
        hint: 'Take modulus squared of both sides: |z₁/z₂| = |z₁|/|z₂|.',
        solution: '|x + iy| = |a + ib| / |a − ib| = √(a² + b²) / √(a² + b²) = 1 ⇒ √(x² + y²) = 1 ⇒ x² + y² = 1.',
      },
    ],
    recap: ['Can I pull i out before multiplying negative square roots and write inverses in a + ib form?'],
    verification: { source: 'NCERT Class 11 Mathematics Ch. 4 rationalised complex numbers', status: 'verified-core' },
  },

  '11:mathematics:linear inequalities': {
    topicTitle: 'Algebraic Inequalities & Number-Line Interval Solutions',
    duration: '18 mins',
    description: 'Solve linear inequalities in one variable over N, Z, and R, keeping track of sign reversals when multiplying or dividing by negative numbers.',
    objectives: [
      'Apply the inequality sign-flip rule when multiplying or dividing both sides by a negative number.',
      'Write solution sets in roster form (over N/Z) vs interval notation (over R).',
      'Translate word constraints ("at least", "at most", "between") into inequalities.',
    ],
    prerequisites: ['Solving linear equations and real intervals (Ch. 1).'],
    keyFormulasOrConcepts: [
      { label: 'Sign-Reversal Rule', formulaOrRule: 'If a < b and c < 0, then ac > bc  and  a/c > b/c', note: 'Multiplying/dividing by a NEGATIVE flips < to > and ≤ to ≥.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Sign Flip & Real vs Integer Solutions',
        content: [
          'Adding or subtracting any number never flips an inequality. Multiplying or dividing by a positive number keeps the same direction. ONLY multiplying or dividing by a NEGATIVE number reverses the inequality sign!',
          'Always read the replacement set carefully: for x < 3.5, if x ∈ N → {1, 2, 3}; if x ∈ Z → {..., −1, 0, 1, 2, 3}; if x ∈ R → (−∞, 3.5).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Solving Inequality with Negative Coefficient',
        problem: 'Solve 3(1 − x) < 2(x + 4) for x ∈ R, and represent the solution as an interval.',
        steps: [
          'Expand: 3 − 3x < 2x + 8.',
          'Subtract 2x and 3: −5x < 5.',
          'Divide both sides by −5 (FLIP < to >!): x > −1.',
          'Interval: (−1, ∞).',
        ],
        answerCheck: 'Test x = 0 (> −1): 3(1) = 3 < 2(4) = 8 ✓; test x = −2 (< −1): 3(3) = 9 < 2(2) = 4 is false ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to flip the inequality sign when dividing by a negative number',
        whyItHappens: 'Treating inequalities identically to "=" equations.',
        howToAvoid: 'Whenever dividing by a negative number, circle the inequality sign and flip it immediately—and test one value inside your final interval!',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-math-5-1',
        difficulty: 'basic',
        question: 'Solve 30x < 200 when (i) x is a natural number, (ii) x is an integer.',
        hint: '200 / 30 = 6.666...',
        solution: 'x < 20/3 = 6⅔. (i) Over N: {1, 2, 3, 4, 5, 6}; (ii) Over Z: {..., 4, 5, 6}.',
      },
      {
        id: 'pq-11-math-5-2',
        difficulty: 'intermediate',
        question: 'Solve for real x: (x / 4) < (5x − 2)/3 − (7x − 3)/5.',
        hint: 'Multiply every term by LCM(4, 3, 5) = 60 (positive, so sign stays <).',
        solution: '15x < 20(5x − 2) − 12(7x − 3) ⇒ 15x < 100x − 40 − 84x + 36 ⇒ 15x < 16x − 4 ⇒ −x < −4 ⇒ x > 4, i.e., (4, ∞).',
      },
      {
        id: 'pq-11-math-5-3',
        difficulty: 'challenging',
        question: 'Ravi scored 70 and 75 marks in his first two unit tests. Find the minimum marks he should score in the third test to have an average of at least 60 marks.',
        hint: '(70 + 75 + x) / 3 ≥ 60.',
        solution: '(145 + x) / 3 ≥ 60 ⇒ 145 + x ≥ 180 ⇒ x ≥ 35 marks.',
      },
    ],
    recap: ['Do I flip the inequality when dividing by a negative and check a test point?'],
    verification: { source: 'NCERT Class 11 Mathematics Ch. 5 rationalised inequalities', status: 'verified-core' },
  },

  '11:mathematics:permutations and combinations': {
    topicTitle: 'Fundamental Principle of Counting, ⁿPᵣ & ⁿCᵣ',
    duration: '26 mins',
    description: 'Apply addition and multiplication counting rules, distinguish ordered permutations (ⁿPᵣ) from unordered combinations (ⁿCᵣ), and solve restriction problems.',
    objectives: [
      'Apply the Fundamental Principle of Counting (multiplication for sequential choices, addition for mutually exclusive cases).',
      'Compute n!, ⁿPᵣ = n!/(n − r)!, and permutations with repeated letters.',
      'Distinguish when order matters (Permutations) vs when order does not matter (Combinations ⁿCᵣ = n!/[r!(n − r)!]).',
    ],
    prerequisites: ['Basic multiplication and simplifying fractions.'],
    keyFormulasOrConcepts: [
      { label: 'Permutations (Order Matters)', formulaOrRule: 'ⁿPᵣ = n! / (n − r)!  |  Repeated items: n! / (p₁! p₂! ...)' },
      { label: 'Combinations (Order Ignored)', formulaOrRule: 'ⁿCᵣ = n! / [r!(n − r)!]  |  ⁿCᵣ = ⁿCₙ₋ᵣ  |  ⁿCₐ = ⁿC_b ⇒ a = b or a + b = n' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Permutations vs Combinations & Identical Letters',
        content: [
          'Ask one decisive question: "Does swapping two chosen items create a DIFFERENT outcome?" Forming a 3-digit PIN or seating students in chairs → YES (Permutation). Choosing a 3-person committee or drawing 3 cards together → NO (Combination).',
          'For words with repeated letters like MISSISSIPPI (11 letters: 4 I’s, 4 S’s, 2 P’s, 1 M), divide 11! by 4! 4! 2! so identical arrangements aren’t overcounted.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Word Arrangements & Committee Selection',
        problem: '(a) Find the number of distinct arrangements of the letters of ALLAHABAD. (b) From 5 boys and 4 girls, how many 4-member committees have at least 3 girls?',
        steps: [
          '(a) ALLAHABAD has 9 letters: 4 A’s, 2 L’s, rest distinct → 9! / (4! 2!) = 362880 / (24 × 2) = 7,560.',
          '(b) "At least 3 girls" splits into two disjoint cases: (3 girls & 1 boy) OR (4 girls & 0 boys).',
          'Case 1: ⁴C₃ × ⁵C₁ = 4 × 5 = 20. Case 2: ⁴C₄ × ⁵C₀ = 1 × 1 = 1.',
          'Total committees = 20 + 1 = 21.',
        ],
        answerCheck: 'Disjoint cases added, independent choices within each case multiplied ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using ⁿPᵣ for committees or ⁿCᵣ for digits/passcodes',
        whyItHappens: 'Picking the formula before checking order.',
        howToAvoid: 'Write "Order matters → P" or "Selection only → C" at line 1.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-math-6-1',
        difficulty: 'basic',
        question: 'How many 3-digit even numbers can be formed from digits 1, 2, 3, 4, 5, 6 if digits can be repeated?',
        hint: 'Units place must be {2, 4, 6} (3 choices); hundreds and tens have 6 choices each.',
        solution: '6 × 6 × 3 = 108 even numbers.',
      },
      {
        id: 'pq-11-math-6-2',
        difficulty: 'intermediate',
        question: 'If ⁿC₈ = ⁿC₂, find ⁿC₂ (wait: find n first, then ⁿC₂!).',
        hint: 'ⁿCₐ = ⁿC_b with a ≠ b implies n = a + b.',
        solution: 'n = 8 + 2 = 10. Therefore ¹⁰C₂ = (10 × 9) / 2 = 45.',
      },
      {
        id: 'pq-11-math-6-3',
        difficulty: 'challenging',
        question: 'In how many ways can 5 girls and 3 boys be seated in a row so that NO two boys are together?',
        hint: 'Seat the 5 girls first (5!), creating 6 gaps (_ G _ G _ G _ G _ G _) for the 3 boys.',
        solution: '5 girls sit in 5! = 120 ways, leaving 6 gaps. Choose and arrange 3 boys in those 6 gaps in ⁶P₃ = 6 × 5 × 4 = 120 ways. Total = 120 × 120 = 14,400 ways.',
      },
    ],
    recap: ['Can I decide between ⁿPᵣ vs ⁿCᵣ and use the gap method for "no two together"?'],
    verification: { source: 'NCERT Class 11 Mathematics Ch. 6 core combinatorics', status: 'verified-core' },
  },

  '11:mathematics:binomial theorem': {
    topicTitle: 'Binomial Expansion for Positive Integer Powers',
    duration: '18 mins',
    description: 'Expand (a + b)ⁿ for any positive integer n using Pascal’s triangle / combinatorial coefficients ⁿCᵣ, and approximate powers.',
    objectives: [
      'Write the full expansion of (a + b)ⁿ and (a − b)ⁿ using ⁿCᵣ.',
      'Note the (n + 1) term count, sum of exponents (n), and symmetry ⁿCᵣ = ⁿCₙ₋ᵣ.',
      'Use binomial expansion to compute powers like (1.01)⁵ or compare sizes like (1.1)¹⁰⁰⁰⁰ vs 1000.',
    ],
    prerequisites: ['Combinations ⁿCᵣ (Ch. 6) and exponent rules.'],
    keyFormulasOrConcepts: [
      { label: 'Binomial Theorem (n ∈ N)', formulaOrRule: '(a + b)ⁿ = Σ (r=0 to n) ⁿCᵣ aⁿ⁻ʳ bʳ', note: 'Contains n + 1 terms; alternating signs for (a − b)ⁿ.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Structure of (a + b)ⁿ',
        content: [
          'In (a + b)ⁿ, the power of a steps down from n to 0 while the power of b steps up from 0 to n, so in every term their exponents sum to n.',
          'The (r + 1)-th term is Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ. Setting a = 1, b = 1 proves ΣⁿCᵣ = 2ⁿ; setting a = 1, b = −1 proves odd and even binomial coefficients balance equally!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Expanding a Negative Binomial & Comparing Large Powers',
        problem: '(a) Expand (x − 2y)⁴. (b) Using Binomial Theorem, show that (1.1)¹⁰⁰⁰⁰ > 1000.',
        steps: [
          '(a) (x − 2y)⁴ = ⁴C₀x⁴ + ⁴C₁x³(−2y) + ⁴C₂x²(−2y)² + ⁴C₃x(−2y)³ + ⁴C₄(−2y)⁴ = x⁴ − 8x³y + 24x²y² − 32xy³ + 16y⁴.',
          '(b) Write (1.1)¹⁰⁰⁰⁰ = (1 + 0.1)¹⁰⁰⁰⁰ = 1 + 10000(0.1) + (positive remaining terms) = 1 + 1000 + positive terms > 1000.',
        ],
        answerCheck: 'At x = 1, y = 1: (1 − 2)⁴ = 1; expansion gives 1 − 8 + 24 − 32 + 16 = 1 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to raise the coefficient inside b (like 2 in −2y) to power r',
        whyItHappens: 'Only raising the variable yʳ.',
        howToAvoid: 'Always wrap terms in parentheses: (−2y)ʳ = (−2)ʳ yʳ.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-math-7-1',
        difficulty: 'basic',
        question: 'Expand (2x − 3)³ using Binomial Theorem.',
        hint: 'Coefficients are 1, 3, 3, 1.',
        solution: '(2x)³ − 3(2x)²(3) + 3(2x)(3)² − 3³ = 8x³ − 36x² + 54x − 27.',
      },
      {
        id: 'pq-11-math-7-2',
        difficulty: 'intermediate',
        question: 'Compute (99)⁵ using Binomial Theorem by writing 99 = 100 − 1.',
        hint: 'Expand (100 − 1)⁵ with coefficients 1, 5, 10, 10, 5, 1.',
        solution: '100⁵ − 5(100⁴) + 10(100³) − 10(100²) + 5(100) − 1 = 10,000,000,000 − 500,000,000 + 10,000,000 − 100,000 + 500 − 1 = 9,509,900,499.',
      },
      {
        id: 'pq-11-math-7-3',
        difficulty: 'challenging',
        question: 'Prove that 9ⁿ⁺¹ − 8n − 9 is divisible by 64 for all positive integers n.',
        hint: 'Write 9ⁿ⁺¹ = (1 + 8)ⁿ⁺¹ and expand the first two terms.',
        solution: '(1 + 8)ⁿ⁺¹ = 1 + (n + 1)(8) + ⁿ⁺¹C₂(8²) + ... = 9 + 8n + 64k (where k is an integer). Subtracting 8n + 9 leaves 64k, which is divisible by 64.',
      },
    ],
    recap: ['Can I expand (a ± b)ⁿ with parentheses and use (1 + x)ⁿ for inequalities/divisibility?'],
    verification: { source: 'NCERT Class 11 Mathematics Ch. 7 rationalised binomial theorem', status: 'verified-core' },
  },

  '11:mathematics:sequences and series': {
    topicTitle: 'Geometric Progressions (GP), Sums & AM–GM Inequality',
    duration: '22 mins',
    description: 'Calculate nth terms and finite/infinite sums of Geometric Progressions, insert geometric means, and apply AM ≥ GM.',
    objectives: [
      'Identify a Geometric Progression (constant ratio r) and find aₙ = arⁿ⁻¹.',
      'Calculate finite GP sum Sₙ = a(rⁿ − 1)/(r − 1) and infinite sum S_∞ = a/(1 − r) for |r| < 1.',
      'Compute Arithmetic Mean (AM) and Geometric Mean (GM) and apply AM ≥ GM for positive numbers.',
    ],
    prerequisites: ['Arithmetic Progressions (Class 10) and exponents.'],
    keyFormulasOrConcepts: [
      { label: 'GP nth Term & Finite Sum', formulaOrRule: 'aₙ = arⁿ⁻¹  |  Sₙ = a(rⁿ − 1)/(r − 1) = a(1 − rⁿ)/(1 − r)  (r ≠ 1)' },
      { label: 'AM & GM Inequality', formulaOrRule: 'AM = (a + b)/2,  GM = √(ab)  |  AM ≥ GM for all a, b > 0' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Geometric Progressions & AM–GM',
        content: [
          'In a GP, each term multiplies the previous term by common ratio r = aₖ₊₁ / aₖ. Note that if r = 1, Sₙ = n·a (never divide by r − 1 = 0!).',
          'For two positive numbers a and b, (√a − √b)² ≥ 0 expands immediately to (a + b)/2 ≥ √(ab), proving AM ≥ GM (equality holds only when a = b).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Finding Terms & Sum of a GP',
        problem: 'In a GP, the 3rd term is 24 and the 6th term is 192. Find the 10th term and the sum of the first 6 terms.',
        steps: [
          'ar² = 24 and ar⁵ = 192. Divide: ar⁵ / ar² = 192 / 24 ⇒ r³ = 8 ⇒ r = 2.',
          'Find a: a(2²) = 24 ⇒ 4a = 24 ⇒ a = 6.',
          '10th term a₁₀ = ar⁹ = 6 × 2⁹ = 6 × 512 = 3072.',
          'S₆ = 6(2⁶ − 1)/(2 − 1) = 6 × 63 = 378.',
        ],
        answerCheck: '6, 12, 24, 48, 96, 192 → sum = 378 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using Sₙ formula with r − 1 in the denominator when r = 1',
        whyItHappens: 'Blind formula substitution.',
        howToAvoid: 'Check r ≠ 1 first; when r = 1, every term equals a, so Sₙ = n·a.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-math-8-1',
        difficulty: 'basic',
        question: 'Find the 12th term of a GP whose 8th term is 192 and common ratio is 2.',
        hint: 'a₁₂ = a₈ · r⁴.',
        solution: 'a₁₂ = 192 × 2⁴ = 192 × 16 = 3072.',
      },
      {
        id: 'pq-11-math-8-2',
        difficulty: 'intermediate',
        question: 'How many terms of the GP 3, 3², 3³, ... are needed to give the sum 120?',
        hint: 'Set 3(3ⁿ − 1)/(3 − 1) = 120.',
        solution: '(3/2)(3ⁿ − 1) = 120 ⇒ 3ⁿ − 1 = 80 ⇒ 3ⁿ = 81 = 3⁴ ⇒ n = 4 terms.',
      },
      {
        id: 'pq-11-math-8-3',
        difficulty: 'challenging',
        question: 'If AM and GM of two positive numbers are 10 and 8 respectively, find the two numbers.',
        hint: 'a + b = 20 and ab = 64; form t² − 20t + 64 = 0.',
        solution: 'a + b = 20 and ab = 64 ⇒ t² − 20t + 64 = 0 ⇒ (t − 16)(t − 4) = 0. The numbers are 16 and 4.',
      },
    ],
    recap: ['Can I solve GP ratio problems, finite sums, and AM–GM quadratic pairs?'],
    verification: { source: 'NCERT Class 11 Mathematics Ch. 8 rationalised sequences', status: 'verified-core' },
  },

  '11:mathematics:straight lines': {
    topicTitle: 'Slope of a Line, Line Equations & Distance from Point to Line',
    duration: '24 mins',
    description: 'Compute slopes, test parallel/perpendicular lines, write all forms of a line equation, and find perpendicular distance from a point to a line.',
    objectives: [
      'Calculate slope m = tan θ = (y₂ − y₁)/(x₂ − x₁) and test collinearity, parallel (m₁ = m₂), and perpendicular (m₁m₂ = −1) lines.',
      'Write point-slope, slope-intercept, two-point, intercept (x/a + y/b = 1), and general (Ax + By + C = 0) line equations.',
      'Compute distance from point (x₁, y₁) to line Ax + By + C = 0 and distance between parallel lines.',
    ],
    prerequisites: ['Distance formula and Section formula (Class 10).'],
    keyFormulasOrConcepts: [
      { label: 'Slope & Angle', formulaOrRule: 'm = (y₂ − y₁)/(x₂ − x₁) | Parallel: m₁ = m₂ | Perpendicular: m₁m₂ = −1' },
      { label: 'Key Line Forms', formulaOrRule: 'y − y₁ = m(x − x₁)  |  y = mx + c  |  x/a + y/b = 1' },
      { label: 'Point-to-Line Distance', formulaOrRule: 'd = |Ax₁ + By₁ + C| / √(A² + B²)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Slope Rules & Perpendicular Distance',
        content: [
          'Horizontal lines have slope 0; vertical lines (x = k) have UNDEFINED slope. Remember: a vertical line (undefined slope) is perpendicular to a horizontal line (slope 0) even though m₁m₂ isn’t defined algebraically.',
          'Acute angle θ between two non-vertical lines satisfies tan θ = |(m₂ − m₁) / (1 + m₁m₂)|.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Perpendicular Bisector & Point-to-Line Distance',
        problem: 'Find the distance of point (3, −5) from the line 3x − 4y − 26 = 0.',
        steps: [
          'Compare with Ax + By + C = 0: A = 3, B = −4, C = −26.',
          'Substitute (3, −5): d = |3(3) − 4(−5) − 26| / √(3² + (−4)²).',
          'Numerator = |9 + 20 − 26| = |3| = 3; Denominator = √(9 + 16) = 5.',
          'Distance d = 3/5 units.',
        ],
        answerCheck: '3-4-5 right triangle gives exact denominator 5 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Dropping absolute value signs in d = |Ax₁ + By₁ + C| / √(A² + B²)',
        whyItHappens: 'Reporting a negative distance.',
        howToAvoid: 'Distance is always non-negative—always evaluate the absolute value |...|.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-math-9-1',
        difficulty: 'basic',
        question: 'Find the slope of the line passing through (3, −2) and (−1, 4).',
        hint: 'm = (y₂ − y₁) / (x₂ − x₁).',
        solution: 'm = (4 − (−2)) / (−1 − 3) = 6 / (−4) = −3/2.',
      },
      {
        id: 'pq-11-math-9-2',
        difficulty: 'intermediate',
        question: 'Find the equation of a line perpendicular to x − 2y + 3 = 0 and passing through (1, −2).',
        hint: 'Slope of given line is 1/2, so perpendicular slope is −2.',
        solution: 'm = −2. Using y − (−2) = −2(x − 1) ⇒ y + 2 = −2x + 2 ⇒ 2x + y = 0.',
      },
      {
        id: 'pq-11-math-9-3',
        difficulty: 'challenging',
        question: 'Find the distance between the parallel lines 3x − 4y + 7 = 0 and 3x − 4y + 5 = 0.',
        hint: 'Use |C₁ − C₂| / √(A² + B²) once A and B match.',
        solution: 'd = |7 − 5| / √(3² + (−4)²) = 2 / 5 units.',
      },
    ],
    recap: ['Can I switch smoothly between line forms and apply m₁m₂ = −1 and distance formulas?'],
    verification: { source: 'NCERT Class 11 Mathematics Ch. 9 core coordinate geometry', status: 'verified-core' },
  },

  '11:mathematics:conic sections': {
    topicTitle: 'Circles, Parabolas, Ellipses & Hyperbolas',
    duration: '26 mins',
    description: 'Derive and read standard equations, centres, radii, foci, vertices, eccentricities, and latus rectums of all four conic sections.',
    objectives: [
      'Find centre and radius of a circle from x² + y² + 2gx + 2fy + c = 0 by completing the square.',
      'Identify focus, directrix, vertex, and latus rectum of the four standard parabolas.',
      'Determine vertices, foci, major/minor axes, eccentricity (e < 1 ellipse, e > 1 hyperbola), and latus rectum of ellipses and hyperbolas.',
    ],
    prerequisites: ['Distance formula and completing the square.'],
    keyFormulasOrConcepts: [
      { label: 'Circle', formulaOrRule: '(x − h)² + (y − k)² = r²  (centre (h, k), radius r)' },
      { label: 'Parabola (Symmetric on x-axis)', formulaOrRule: 'y² = 4ax: Focus (a, 0), Directrix x = −a, Latus rectum = 4a' },
      { label: 'Ellipse vs Hyperbola (c = ae)', formulaOrRule: 'Ellipse (x²/a² + y²/b² = 1, a > b): c² = a² − b², e = c/a < 1 | Hyperbola (x²/a² − y²/b² = 1): c² = a² + b², e = c/a > 1' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Distinguishing Ellipse vs Hyperbola Relations',
        content: [
          'In an ellipse, the semi-major axis a is ALWAYS larger than c (since c² = a² − b²), keeping eccentricity e = c/a < 1 and latus rectum = 2b²/a.',
          'In a hyperbola, foci lie farther out than vertices (c² = a² + b²), giving e = c/a > 1! Look at WHICH variable has the PLUS sign in x²/a² − y²/b² = 1 vs y²/a² − x²/b² = 1 to know the transverse axis.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Reading Ellipse Parameters',
        problem: 'For the ellipse x²/25 + y²/9 = 1, find the vertices, foci, eccentricity, and latus rectum.',
        steps: [
          'Since 25 > 9 under x², major axis is along x-axis: a² = 25 ⇒ a = 5; b² = 9 ⇒ b = 3.',
          'c = √(a² − b²) = √(25 − 9) = √16 = 4.',
          'Vertices: (±5, 0); Foci: (±4, 0); Eccentricity e = c/a = 4/5; Latus rectum = 2b²/a = 18/5.',
        ],
        answerCheck: 'e = 4/5 < 1 and foci (±4, 0) lie inside vertices (±5, 0) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using c² = a² − b² for a hyperbola instead of c² = a² + b²',
        whyItHappens: 'Mixing up ellipse and hyperbola sign rules.',
        howToAvoid: 'Remember: Ellipse equation has "+", so c² uses "−" (a² − b²); Hyperbola equation has "−", so c² uses "+" (a² + b²).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-math-10-1',
        difficulty: 'basic',
        question: 'Find the centre and radius of the circle x² + y² − 4x − 8y − 45 = 0.',
        hint: 'Complete the square for x and y.',
        solution: '(x − 2)² + (y − 4)² = 45 + 4 + 16 = 65. Centre = (2, 4), radius = √65.',
      },
      {
        id: 'pq-11-math-10-2',
        difficulty: 'intermediate',
        question: 'Find the focus, directrix, and latus rectum length of the parabola x² = −16y.',
        hint: 'Compare with x² = −4ay.',
        solution: '4a = 16 ⇒ a = 4, opening downward along negative y-axis. Focus = (0, −4), directrix y = 4, latus rectum = 16.',
      },
      {
        id: 'pq-11-math-10-3',
        difficulty: 'challenging',
        question: 'Find the equation of the hyperbola with foci (0, ±5) and vertices (0, ±3).',
        hint: 'Points lie on y-axis, so use y²/a² − x²/b² = 1 with c = 5, a = 3.',
        solution: 'a = 3, c = 5 ⇒ b² = c² − a² = 25 − 9 = 16. Equation: y²/9 − x²/16 = 1.',
      },
    ],
    recap: ['Can I complete the square for circles and keep c² = a² ∓ b² straight for ellipses vs hyperbolas?'],
    verification: { source: 'NCERT Class 11 Mathematics Ch. 10 core conics', status: 'verified-core' },
  },

  '11:mathematics:introduction to three-dimensional geometry': {
    topicTitle: '3D Coordinates, Octants & 3D Distance Formula',
    duration: '16 mins',
    description: 'Locate points (x, y, z) across the eight octants and calculate distances between points in three-dimensional space.',
    objectives: [
      'Identify coordinates on 3D axes, planes (xy, yz, zx), and determine which of the 8 octants a point occupies.',
      'Calculate distance between (x₁, y₁, z₁) and (x₂, y₂, z₂) in 3D space.',
    ],
    prerequisites: ['2D Cartesian plane and 2D distance formula.'],
    keyFormulasOrConcepts: [
      { label: '3D Coordinate Planes', formulaOrRule: 'xy-plane: z = 0  |  yz-plane: x = 0  |  zx-plane: y = 0' },
      { label: '3D Distance Formula', formulaOrRule: 'PQ = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²]' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Octants & Distance in Space',
        content: [
          'Three mutually perpendicular axes divide space into 8 octants (I–IV for z > 0 above the xy-plane; V–VIII for z < 0 below, matching the 4 x-y quadrant signs).',
          'Any point on the x-axis has form (x, 0, 0). Foot of the perpendicular from P(a, b, c) onto the xy-plane is (a, b, 0).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Testing a Right/Isosceles Triangle in 3D',
        problem: 'Find the distance between A(2, −1, 3) and B(−2, 1, 3), and name the octants of A and B.',
        steps: [
          'AB = √[(−2 − 2)² + (1 − (−1))² + (3 − 3)²] = √[(−4)² + 2² + 0²] = √(16 + 4) = √20 = 2√5 units.',
          'A(+, −, +) lies in Octant IV; B(−, +, +) lies in Octant II.',
        ],
        answerCheck: 'Matches 2D quadrant signs with z > 0 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting which coordinate is zero on a coordinate plane',
        whyItHappens: 'Mixing up axis and plane equations.',
        howToAvoid: 'Whatever letter is MISSING from the plane’s name is ZERO (e.g., xy-plane misses z → z = 0).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-math-11-1',
        difficulty: 'basic',
        question: 'Name the octant in which each point lies: (i) (4, −2, −5), (ii) (−3, −1, 6).',
        hint: 'Octants I–IV have z > 0; V–VIII have z < 0.',
        solution: '(i) (+, −, −) → Octant VIII; (ii) (−, −, +) → Octant III.',
      },
      {
        id: 'pq-11-math-11-2',
        difficulty: 'intermediate',
        question: 'Verify whether P(0, 7, −10), Q(1, 6, −6), and R(4, 9, −6) form an isosceles triangle.',
        hint: 'Compute PQ, QR, and PR.',
        solution: 'PQ = √(1² + (−1)² + 4²) = √18 = 3√2; QR = √(3² + 3² + 0²) = √18 = 3√2; PR = √(4² + 2² + 4²) = √36 = 6. Since PQ = QR and PQ + QR > PR, △PQR is isosceles.',
      },
      {
        id: 'pq-11-math-11-3',
        difficulty: 'challenging',
        question: 'Find the equation of the set of points P(x, y, z) equidistant from A(1, 2, 3) and B(3, 2, −1).',
        hint: 'Set PA² = PB² and simplify.',
        solution: '(x − 1)² + (y − 2)² + (z − 3)² = (x − 3)² + (y − 2)² + (z + 1)² ⇒ −2x + 1 − 6z + 9 = −6x + 9 + 2z + 1 ⇒ 4x − 8z = 0 ⇒ x − 2z = 0.',
      },
    ],
    recap: ['Can I name octants and apply the 3D distance formula cleanly?'],
    verification: { source: 'NCERT Class 11 Mathematics Ch. 11 rationalised 3D geometry', status: 'verified-core' },
  },

  '11:mathematics:limits and derivatives': {
    topicTitle: 'Limits of Functions & First-Principles Derivatives',
    duration: '28 mins',
    description: 'Evaluate limits (polynomial, rational indeterminate 0/0, standard trig limits) and compute derivatives via first principles and product/quotient rules.',
    objectives: [
      'Evaluate limits by direct substitution, factorisation, rationalisation, and standard forms lim (xⁿ − aⁿ)/(x − a) and lim (sin x)/x = 1.',
      'Compute derivative f′(x) = lim_{h→0} [f(x + h) − f(x)] / h from first principles.',
      'Differentiate polynomials, trig functions, products (uv)′, and quotients (u/v)′.',
    ],
    prerequisites: ['Factorisation, rationalisation, and basic trigonometric identities.'],
    keyFormulasOrConcepts: [
      { label: 'Standard Limits', formulaOrRule: 'lim_{x→a} (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹  |  lim_{x→0} (sin x)/x = 1 (x in radians)' },
      { label: 'Product & Quotient Rules', formulaOrRule: '(uv)′ = u′v + uv′  |  (u/v)′ = (u′v − uv′) / v²' },
      { label: 'Core Derivatives', formulaOrRule: 'd/dx(xⁿ) = nxⁿ⁻¹ | (sin x)′ = cos x | (cos x)′ = −sin x | (tan x)′ = sec²x' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Handling 0/0 Limits & Differentiation',
        content: [
          'Always plug in x = a first! If you get a valid finite number, you are done. Only when you get 0/0 (indeterminate form) do you factor, rationalise, or apply standard limit theorems.',
          'Note carefully: lim_{x→0} (sin x)/x = 1 holds ONLY when x is measured in RADIANS!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Evaluating 0/0 Limits & Quotient Rule',
        problem: '(a) Evaluate lim_{x→2} (x² − 4)/(x − 2). (b) Differentiate f(x) = (x + 1)/x with respect to x.',
        steps: [
          '(a) Direct substitution gives (4 − 4)/(2 − 2) = 0/0. Factor numerator: (x − 2)(x + 2)/(x − 2) = x + 2 (for x ≠ 2). Limit = 2 + 2 = 4.',
          '(b) Quotient rule: [(1)(x) − (x + 1)(1)] / x² = (x − x − 1)/x² = −1/x².',
        ],
        answerCheck: '(x + 1)/x = 1 + x⁻¹ ⇒ derivative = 0 − x⁻² = −1/x² ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Differentiating a product u·v as u′·v′',
        whyItHappens: 'Confusing sum rule (u + v)′ = u′ + v′ with product rule.',
        howToAvoid: 'Always use (uv)′ = u′v + uv′ and verify with a simple product like x·x = x² (where x′·x′ = 1 ≠ 2x!).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-math-12-1',
        difficulty: 'basic',
        question: 'Evaluate: lim_{x→0} [sin(4x) / sin(2x)].',
        hint: 'Rewrite as [sin(4x)/(4x)] × [2x/sin(2x)] × 2.',
        solution: 'lim_{x→0} [4 · (sin 4x / 4x)] / [2 · (sin 2x / 2x)] = (4 × 1) / (2 × 1) = 2.',
      },
      {
        id: 'pq-11-math-12-2',
        difficulty: 'intermediate',
        question: 'Find the derivative of f(x) = x² + 3x − 5 at x = 2.',
        hint: 'Differentiate term by term, then substitute x = 2.',
        solution: 'f′(x) = 2x + 3. At x = 2, f′(2) = 2(2) + 3 = 7.',
      },
      {
        id: 'pq-11-math-12-3',
        difficulty: 'challenging',
        question: 'Find the derivative of f(x) = x sin x using the product rule.',
        hint: 'Let u = x and v = sin x.',
        solution: 'f′(x) = (x)′ sin x + x (sin x)′ = 1 · sin x + x cos x = sin x + x cos x.',
      },
    ],
    recap: ['Can I spot 0/0 forms, apply lim (sin θ)/θ = 1, and use product/quotient differentiation rules?'],
    verification: { source: 'NCERT Class 11 Mathematics Ch. 12 core calculus', status: 'verified-core' },
  },

  '11:mathematics:statistics': {
    topicTitle: 'Mean Deviation, Variance & Standard Deviation',
    duration: '20 mins',
    description: 'Measure dispersion around mean and median using Mean Deviation, Variance (σ²), and Standard Deviation (σ).',
    objectives: [
      'Calculate Mean Deviation about Mean MD(x̄) and about Median MD(M).',
      'Compute Variance σ² and Standard Deviation σ = √σ² for ungrouped and grouped distributions.',
      'Understand how adding/multiplying data shifts or scales Mean and Standard Deviation.',
    ],
    prerequisites: ['Mean and median of grouped data (Class 10).'],
    keyFormulasOrConcepts: [
      { label: 'Mean Deviation', formulaOrRule: 'MD(x̄) = Σ fᵢ |xᵢ − x̄| / N' },
      { label: 'Variance & Standard Deviation', formulaOrRule: 'σ² = (1/N) Σ fᵢ (xᵢ − x̄)² = (1/N) Σ fᵢ xᵢ² − x̄²  |  σ = √σ²' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Measuring Spread Around the Average',
        content: [
          'Two classes can have the exact same mean score of 50 yet totally different spreads (one clustered 45–55, another scattered 0–100). Measures of dispersion capture that spread.',
          'Note: adding a constant k to every observation shifts the mean by +k yet leaves Variance and Standard Deviation UNCHANGED; multiplying every observation by k scales SD by |k| and Variance by k².',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Variance and Standard Deviation of Ungrouped Data',
        problem: 'Find the mean, variance, and standard deviation of 6, 7, 10, 12, 13, 4, 8, 12.',
        steps: [
          'Mean x̄ = (6 + 7 + 10 + 12 + 13 + 4 + 8 + 12) / 8 = 72 / 8 = 9.',
          'Deviations (xᵢ − 9): −3, −2, 1, 3, 4, −5, −1, 3.',
          'Squares: 9, 4, 1, 9, 16, 25, 1, 9 → sum = 74.',
          'Variance σ² = 74 / 8 = 9.25; Standard Deviation σ = √9.25 ≈ 3.04.',
        ],
        answerCheck: 'Sum of signed deviations: (−3 − 2 + 1 + 3 + 4 − 5 − 1 + 3) = 0 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to take the square root at the end when asked for Standard Deviation',
        whyItHappens: 'Reporting Variance σ² instead of σ.',
        howToAvoid: 'Variance has squared units (σ²); Standard Deviation takes √σ² back to original units.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-math-13-1',
        difficulty: 'basic',
        question: 'Find the mean deviation about the mean for the data: 4, 7, 8, 9, 10, 12, 13, 17.',
        hint: 'Find x̄ = 80/8 = 10 first.',
        solution: 'x̄ = 10. Absolute deviations: 6, 3, 2, 1, 0, 2, 3, 7 → sum = 24. MD(10) = 24 / 8 = 3.',
      },
      {
        id: 'pq-11-math-13-2',
        difficulty: 'intermediate',
        question: 'If the variance of a dataset is 144, what is its standard deviation? What happens to the standard deviation if 5 is added to every data value?',
        hint: 'σ = √σ²; shifting every point equally does not change spread.',
        solution: 'SD = √144 = 12. Adding 5 to every observation shifts the mean by +5 yet leaves all deviations (xᵢ − x̄) unchanged, so SD remains 12.',
      },
      {
        id: 'pq-11-math-13-3',
        difficulty: 'challenging',
        question: 'Find the variance of the first n natural numbers? Wait—compute the variance and SD of {2, 4, 6, 8, 10}.',
        hint: 'x̄ = 6.',
        solution: 'Deviations from 6: −4, −2, 0, 2, 4 → squares: 16, 4, 0, 4, 16 → sum = 40. σ² = 40 / 5 = 8; σ = √8 = 2√2 ≈ 2.83.',
      },
    ],
    recap: ['Can I compute Mean Deviation, Variance, and Standard Deviation without skipping √σ²?'],
    verification: { source: 'NCERT Class 11 Mathematics Ch. 13 core statistics', status: 'verified-core' },
  },

  '11:mathematics:probability': {
    topicTitle: 'Axiomatic Probability, Mutually Exclusive & Exhaustive Events',
    duration: '20 mins',
    description: 'Define events as subsets of sample spaces, distinguish mutually exclusive and exhaustive events, and apply P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
    objectives: [
      'Represent events (A or B, A and B, A but not B) via set operations on sample space S.',
      'Test whether events are mutually exclusive (A ∩ B = ∅) and/or exhaustive (A ∪ B = S).',
      'Apply the addition theorem P(A ∪ B) = P(A) + P(B) − P(A ∩ B) and combinatorial probability.',
    ],
    prerequisites: ['Set operations (Ch. 1) and combinations ⁿCᵣ (Ch. 6).'],
    keyFormulasOrConcepts: [
      { label: 'Addition Theorem', formulaOrRule: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', note: 'If mutually exclusive (A ∩ B = ∅), P(A ∪ B) = P(A) + P(B).' },
      { label: 'Only A (Not B)', formulaOrRule: 'P(A − B) = P(A) − P(A ∩ B)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Set-Based Axiomatic Probability',
        content: [
          'Every event E is a subset of sample space S with 0 ≤ P(E) ≤ 1 and P(S) = 1. Two events are mutually exclusive if they CANNOT happen simultaneously (A ∩ B = ∅); a collection is exhaustive if their union covers all of S.',
          'When choosing multiple objects at once without replacement (like 2 balls from a bag or 4 cards from 52), use combinations ⁿCᵣ for both numerator and denominator!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Using Addition Theorem & Complement',
        problem: 'Given P(A) = 0.54, P(B) = 0.69, and P(A ∩ B) = 0.35, find P(A ∪ B) and P(A′ ∩ B′).',
        steps: [
          'P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0.54 + 0.69 − 0.35 = 0.88.',
          'By De Morgan’s law, A′ ∩ B′ = (A ∪ B)′, so P(A′ ∩ B′) = 1 − P(A ∪ B) = 1 − 0.88 = 0.12.',
        ],
        answerCheck: '0.88 + 0.12 = 1.00 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to subtract P(A ∩ B) when events overlap',
        whyItHappens: 'Assuming all pairs of events are mutually exclusive.',
        howToAvoid: 'Check if A and B can occur together; if yes, always subtract P(A ∩ B).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-math-14-1',
        difficulty: 'basic',
        question: 'A die is thrown. Event A is "number < 4" and Event B is "even number". Find A ∩ B and state whether A and B are mutually exclusive.',
        hint: 'A = {1, 2, 3}, B = {2, 4, 6}.',
        solution: 'A ∩ B = {2} ≠ ∅, so A and B are NOT mutually exclusive.',
      },
      {
        id: 'pq-11-math-14-2',
        difficulty: 'intermediate',
        question: 'If P(E) = 3/5 and P(F) = 1/5, find P(E or F) if E and F are mutually exclusive.',
        hint: 'When mutually exclusive, P(E ∩ F) = 0.',
        solution: 'P(E ∪ F) = 3/5 + 1/5 = 4/5.',
      },
      {
        id: 'pq-11-math-14-3',
        difficulty: 'challenging',
        question: 'A committee of 2 persons is selected from 2 men and 2 women. What is the probability that the committee has (i) no man, (ii) 1 man?',
        hint: 'Total ways = ⁴C₂ = 6.',
        solution: '(i) No man = 2 women chosen = ²C₂ / ⁴C₂ = 1/6. (ii) 1 man & 1 woman = (²C₁ × ²C₁) / 6 = 4/6 = 2/3.',
      },
    ],
    recap: ['Can I link De Morgan’s laws to probability and use ⁿCᵣ for multi-item draws?'],
    verification: { source: 'NCERT Class 11 Mathematics Ch. 14 rationalised probability', status: 'verified-core' },
  },
};
