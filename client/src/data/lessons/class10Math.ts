import type { ChapterLessonMap } from './types';

export const CLASS_10_MATH_LESSONS: ChapterLessonMap = {
  '10:mathematics:pair of linear equations in two variables': {
    topicTitle: 'Pair of Linear Equations: Graphical & Algebraic Methods',
    duration: '26 mins',
    description:
      'Represent two simultaneous linear equations, test consistency using coefficient ratios, and solve them by substitution and elimination.',
    objectives: [
      'Write two linear conditions in two variables in standard form a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0.',
      'Predict whether lines intersect, coincide, or are parallel using the ratios a₁/a₂, b₁/b₂, and c₁/c₂.',
      'Solve pairs of linear equations accurately using substitution and elimination.',
      'Verify every solution by substituting (x, y) back into both original equations.',
    ],
    prerequisites: [
      'Solving linear equations in one variable by transposition.',
      'Plotting points (x, y) and straight lines on the Cartesian plane.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Unique Solution (Intersecting Lines)',
        formulaOrRule: 'a₁ / a₂ ≠ b₁ / b₂',
        note: 'Consistent pair with exactly one common point (x, y).',
      },
      {
        label: 'Infinitely Many Solutions (Coincident Lines)',
        formulaOrRule: 'a₁ / a₂ = b₁ / b₂ = c₁ / c₂',
        note: 'Consistent (dependent) pair; both equations represent the same line.',
      },
      {
        label: 'No Solution (Parallel Lines)',
        formulaOrRule: 'a₁ / a₂ = b₁ / b₂ ≠ c₁ / c₂',
        note: 'Inconsistent pair; the lines never meet.',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. What a Pair of Linear Equations Represents',
        content: [
          'A linear equation in two variables x and y has the form ax + by + c = 0 (where a and b are not both zero). Each solution (x, y) is a point on a straight line.',
          'When a word problem gives two independent conditions on the same two unknowns—for example, total cost and total count—we get two lines on the same coordinate plane. A solution of the pair is a point that lies on both lines simultaneously.',
        ],
        calloutBox: {
          type: 'remember',
          title: 'Standard form first',
          text: 'Before comparing ratios a₁/a₂, b₁/b₂, c₁/c₂, rearrange both equations so all terms sit on the same side: ax + by + c = 0 (or constants on the same side for both).',
        },
      },
      {
        sectionTitle: '2. Consistency Check & Two Algebraic Methods',
        content: [
          'Substitution method: Express one variable in terms of the other from the simpler equation (e.g., x = 7 − y), substitute into the second equation to get a one-variable equation, solve it, and substitute back to get the second variable.',
          'Elimination method: Multiply one or both equations by suitable non-zero constants so the coefficients of one variable become equal (or opposite). Add or subtract the equations to eliminate that variable, solve for the remaining one, and back-substitute.',
        ],
        calloutBox: {
          type: 'tip',
          title: 'Special identities during elimination',
          text: 'If eliminating a variable produces 0 = 0 (a true statement), the lines coincide (infinitely many solutions). If it produces 0 = 5 (a false statement), the lines are parallel (no solution).',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Solving by Elimination and Checking',
        problem: 'Solve the pair of equations: 2x + 3y = 11 and 2x − 4y = −24. Then find m if y = mx + 3.',
        steps: [
          'Observe that the coefficient of x is already 2 in both equations.',
          'Subtract the second equation from the first: (2x + 3y) − (2x − 4y) = 11 − (−24).',
          'Simplify carefully: 2x − 2x + 3y + 4y = 35, so 7y = 35, giving y = 5.',
          'Substitute y = 5 into 2x + 3y = 11: 2x + 3(5) = 11 ⇒ 2x + 15 = 11 ⇒ 2x = −4 ⇒ x = −2.',
          'Substitute x = −2, y = 5 into y = mx + 3: 5 = m(−2) + 3 ⇒ −2m = 2 ⇒ m = −1.',
        ],
        answerCheck: 'Equation 1: 2(−2) + 3(5) = −4 + 15 = 11 ✓. Equation 2: 2(−2) − 4(5) = −4 − 20 = −24 ✓. Line: (−1)(−2) + 3 = 5 ✓.',
      },
      {
        title: 'Testing Parallel Lines Without Solving',
        problem: 'Determine whether 3x + 2y = 5 and 6x + 4y = 15 have a unique solution, no solution, or infinitely many solutions.',
        steps: [
          'Rewrite in standard form: 3x + 2y − 5 = 0 and 6x + 4y − 15 = 0.',
          'Compute the ratios: a₁/a₂ = 3/6 = 1/2; b₁/b₂ = 2/4 = 1/2; c₁/c₂ = (−5)/(−15) = 1/3.',
          'Compare: a₁/a₂ = b₁/b₂ ≠ c₁/c₂ (since 1/2 = 1/2 ≠ 1/3).',
        ],
        answerCheck: 'Since 3x + 2y cannot simultaneously equal 5 and 7.5 (half of 15), the lines are parallel and have no solution.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to flip signs when subtracting an equation in elimination',
        whyItHappens: 'Students subtract the first term (2x − 2x) but add −4y instead of subtracting −4y.',
        howToAvoid: 'Write the subtracted equation in parentheses or rewrite all signs of the bottom equation on a fresh line before adding.',
      },
      {
        mistake: 'Comparing c₁/c₂ when one constant is on the LHS and the other is on the RHS',
        whyItHappens: 'Mixed forms like 2x + y = 5 and 4x + 2y − 10 = 0 flip the sign of c₁/c₂.',
        howToAvoid: 'Always move constants to the same side in both equations before taking ratios.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-math-3-1',
        difficulty: 'basic',
        question: 'Solve by substitution: x + y = 14 and x − y = 4.',
        hint: 'Write x = 4 + y from the second equation and substitute into the first.',
        solution: 'Substitute x = 4 + y into (4 + y) + y = 14 ⇒ 2y = 10 ⇒ y = 5. Then x = 4 + 5 = 9. Check: 9 + 5 = 14 and 9 − 5 = 4.',
      },
      {
        id: 'pq-10-math-3-2',
        difficulty: 'intermediate',
        question: 'Find the value of k for which the pair kx + 3y − (k − 3) = 0 and 12x + ky − k = 0 has infinitely many solutions.',
        hint: 'Set a₁/a₂ = b₁/b₂ = c₁/c₂ and check which value of k satisfies all three equalities.',
        solution: 'k/12 = 3/k ⇒ k² = 36 ⇒ k = 6 or k = −6. Also 3/k = (k − 3)/k ⇒ 3 = k − 3 ⇒ k = 6 (validating k = 6: 6/12 = 3/6 = 3/6 = 1/2, whereas k = −6 gives 3/(−6) = −1/2 ≠ (−9)/(−6) = 3/2). Thus k = 6.',
      },
      {
        id: 'pq-10-math-3-3',
        difficulty: 'challenging',
        question: 'The sum of the digits of a two-digit number is 9. Also, nine times this number is twice the number obtained by reversing the order of the digits. Find the number.',
        hint: 'Let the tens digit be x and the units digit be y, so the number is 10x + y and its reverse is 10y + x.',
        solution: 'x + y = 9 and 9(10x + y) = 2(10y + x) ⇒ 90x + 9y = 20y + 2x ⇒ 88x − 11y = 0 ⇒ y = 8x. Substituting into x + y = 9 gives 9x = 9 ⇒ x = 1, y = 8. The number is 18. Check: 9 × 18 = 162 = 2 × 81.',
      },
    ],
    recap: [
      'Can I test consistency (unique, infinite, or no solution) using a₁/a₂, b₁/b₂, and c₁/c₂?',
      'Can I solve a 2×2 system cleanly by both substitution and elimination?',
      'Do I verify (x, y) in both original equations after solving?',
    ],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 3 core algebra', status: 'verified-core' },
  },

  'top-10-math-4-1': {
    topicTitle: 'Standard Form and Solving by Factorisation',
    duration: '20 mins',
    description: 'Identify quadratic equations, convert word situations into ax² + bx + c = 0, and solve using splitting the middle term.',
    objectives: [
      'Recognise quadratic equations in the standard form ax² + bx + c = 0 with a ≠ 0.',
      'Solve quadratic equations by factorising into linear factors and applying the zero-product property.',
      'Check every root in the original equation and reject extraneous values in word problems.',
    ],
    prerequisites: [
      'Factorising quadratic polynomials by splitting the middle term.',
      'Expanding algebraic identities such as (a ± b)² and (a + b)(a − b).',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Standard Quadratic Equation',
        formulaOrRule: 'ax² + bx + c = 0,  a ≠ 0',
        note: 'Degree must be 2; if the x² term cancels out, the equation is linear, not quadratic.',
      },
      {
        label: 'Zero-Product Property',
        formulaOrRule: 'If (px + q)(rx + s) = 0, then px + q = 0 or rx + s = 0',
        note: 'A product of real factors equals zero only when at least one factor is zero.',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Identifying a Quadratic Equation',
        content: [
          'An equation is quadratic in x if simplifying all brackets and moving every term to one side leaves a polynomial of degree 2: ax² + bx + c = 0 with a ≠ 0.',
          'Do not judge before simplifying. For example, (x − 2)(x + 1) = (x − 1)(x + 3) expands to x² − x − 2 = x² + 2x − 3, where x² cancels and leaves −3x + 1 = 0 (linear, NOT quadratic).',
        ],
      },
      {
        sectionTitle: '2. Solving by Splitting the Middle Term',
        content: [
          'To factorise ax² + bx + c = 0, look for two numbers p and q whose sum is b and whose product is a × c.',
          'Rewrite bx as px + qx, group in pairs, extract the common binomial factor, and set each linear factor equal to zero.',
        ],
        calloutBox: {
          type: 'warning',
          title: 'Never divide both sides by x',
          text: 'In an equation like x² = 5x, dividing both sides by x loses the root x = 0! Always rearrange to x² − 5x = 0 ⇒ x(x − 5) = 0, giving both x = 0 and x = 5.',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Solving by Splitting the Middle Term',
        problem: 'Find the roots of 2x² − 5x + 3 = 0 by factorisation.',
        steps: [
          'Compare with ax² + bx + c = 0: a = 2, b = −5, c = 3. Product a·c = 6 and sum b = −5.',
          'Find two numbers whose product is +6 and sum is −5: −2 and −3.',
          'Split the middle term: 2x² − 2x − 3x + 3 = 0.',
          'Factor by grouping: 2x(x − 1) − 3(x − 1) = 0 ⇒ (2x − 3)(x − 1) = 0.',
          'Set each factor to 0: 2x − 3 = 0 ⇒ x = 3/2; or x − 1 = 0 ⇒ x = 1.',
        ],
        answerCheck: 'For x = 1: 2(1)² − 5(1) + 3 = 0 ✓. For x = 3/2: 2(9/4) − 5(3/2) + 3 = 9/2 − 15/2 + 3 = −3 + 3 = 0 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Cancelling a variable factor from both sides of a quadratic equation',
        whyItHappens: 'Treating x² − 4x = 0 like x = 4 discards the valid solution x = 0.',
        howToAvoid: 'Bring all terms to one side (= 0) and factor instead of dividing by an expression containing x.',
      },
      {
        mistake: 'Forgetting to multiply a and c when splitting the middle term',
        whyItHappens: 'Students look for factors of c alone instead of a·c when a ≠ 1.',
        howToAvoid: 'Always write a·c = ... and sum = b before picking the pair.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-math-4-1-1',
        difficulty: 'basic',
        question: 'Solve x² − 3x − 10 = 0 by factorisation.',
        hint: 'Find two numbers whose product is −10 and sum is −3.',
        solution: '(x − 5)(x + 2) = 0 ⇒ x = 5 or x = −2. Check: 25 − 15 − 10 = 0 and 4 + 6 − 10 = 0.',
      },
      {
        id: 'pq-10-math-4-1-2',
        difficulty: 'intermediate',
        question: 'Find the roots of √2 x² + 7x + 5√2 = 0 by factorisation.',
        hint: 'Here a·c = √2 × 5√2 = 10, and b = 7.',
        solution: 'Split 7x = 2x + 5x: √2 x² + 2x + 5x + 5√2 = 0 ⇒ √2 x(x + √2) + 5(x + √2) = 0 ⇒ (√2 x + 5)(x + √2) = 0. Roots: x = −5/√2 and x = −√2.',
      },
      {
        id: 'pq-10-math-4-1-3',
        difficulty: 'challenging',
        question: 'Find two consecutive positive integers, the sum of whose squares is 365.',
        hint: 'Let the integers be x and x + 1, expand x² + (x + 1)² = 365, and reject any negative root.',
        solution: 'x² + x² + 2x + 1 = 365 ⇒ 2x² + 2x − 364 = 0 ⇒ x² + x − 182 = 0 ⇒ (x + 14)(x − 13) = 0. Since x > 0, x = 13. The integers are 13 and 14. Check: 13² + 14² = 169 + 196 = 365.',
      },
    ],
    recap: [
      'Did I simplify completely before deciding whether an equation is quadratic?',
      'Do I bring all terms to one side (= 0) instead of dividing by x?',
      'Do my roots satisfy the original equation and any positive-integer constraints?',
    ],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 4 core algebra', status: 'verified-core' },
  },

  'top-10-math-4-2': {
    topicTitle: 'Quadratic Formula and Nature of Roots',
    duration: '22 mins',
    description: 'Apply the quadratic formula x = (−b ± √(b² − 4ac)) / (2a) and classify real vs non-real roots using the discriminant D.',
    objectives: [
      'Compute the discriminant D = b² − 4ac accurately with correct signs.',
      'Predict whether ax² + bx + c = 0 has two distinct real roots, two equal real roots, or no real roots.',
      'Solve quadratic equations using the quadratic formula when factorisation is inconvenient.',
    ],
    prerequisites: [
      'Standard form ax² + bx + c = 0 (a ≠ 0).',
      'Evaluating square roots and simplifying surds.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Discriminant',
        formulaOrRule: 'D = b² − 4ac',
        note: 'Determines the nature of roots without solving the equation completely.',
      },
      {
        label: 'Quadratic Formula',
        formulaOrRule: 'x = (−b ± √(b² − 4ac)) / (2a),  for D ≥ 0',
        note: 'Derived by completing the square on ax² + bx + c = 0.',
      },
      {
        label: 'Nature of Roots Cases',
        formulaOrRule: 'D > 0: 2 distinct real roots | D = 0: 2 equal real roots (−b / 2a) | D < 0: no real roots',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why the Discriminant Controls the Roots',
        content: [
          'In the quadratic formula x = (−b ± √D) / (2a), the expression under the square root is D = b² − 4ac.',
          'If D > 0, √D is a positive real number, so +√D and −√D give two distinct real roots.',
          'If D = 0, √D = 0, so both roots collapse to the single repeated value x = −b / (2a).',
          'If D < 0, √D is not a real number, so the equation has no real roots.',
        ],
        calloutBox: {
          type: 'remember',
          title: 'Watch the sign of b²',
          text: 'Whether b is positive or negative, b² is always non-negative! For example, if b = −5, then b² = (−5)² = +25, NOT −25.',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Using Discriminant and Quadratic Formula',
        problem: 'Find the nature of roots of 3x² − 4√3 x + 4 = 0, and find them if they exist.',
        steps: [
          'Identify coefficients: a = 3, b = −4√3, c = 4.',
          'Compute D = b² − 4ac = (−4√3)² − 4(3)(4) = 16 × 3 − 48 = 48 − 48 = 0.',
          'Since D = 0, the equation has two equal real roots.',
          'Use x = −b / (2a) = −(−4√3) / (2 × 3) = 4√3 / 6 = 2√3 / 3 = 2 / √3.',
        ],
        answerCheck: 'Substitute x = 2/√3: 3(4/3) − 4√3(2/√3) + 4 = 4 − 8 + 4 = 0 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting the fraction bar extends under −b as well as √D',
        whyItHappens: 'Students sometimes write −b ± (√D / 2a) instead of (−b ± √D) / (2a).',
        howToAvoid: 'Draw the division bar across the entire numerator (−b ± √D).',
      },
      {
        mistake: 'Miscomputing −4ac when c is negative',
        whyItHappens: 'Two minus signs are overlooked in b² − 4ac.',
        howToAvoid: 'Write parentheses around every substituted coefficient: (b)² − 4(a)(c).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-math-4-2-1',
        difficulty: 'basic',
        question: 'Find the discriminant of 2x² − 4x + 3 = 0 and state the nature of its roots.',
        hint: 'Substitute a = 2, b = −4, c = 3 into D = b² − 4ac.',
        solution: 'D = (−4)² − 4(2)(3) = 16 − 24 = −8 < 0. Therefore, the equation has no real roots.',
      },
      {
        id: 'pq-10-math-4-2-2',
        difficulty: 'intermediate',
        question: 'Find the values of k for which 2x² + kx + 3 = 0 has two equal real roots.',
        hint: 'Equal roots require D = 0.',
        solution: 'D = k² − 4(2)(3) = k² − 24 = 0 ⇒ k² = 24 ⇒ k = ±2√6.',
      },
      {
        id: 'pq-10-math-4-2-3',
        difficulty: 'challenging',
        question: 'Solve 1/(x + 4) − 1/(x − 7) = 11/30 (x ≠ −4, 7) using the quadratic formula.',
        hint: 'Take the common denominator (x + 4)(x − 7) first, cross-multiply, and simplify to standard form.',
        solution: '[(x − 7) − (x + 4)] / [(x + 4)(x − 7)] = 11/30 ⇒ −11 / (x² − 3x − 28) = 11/30 ⇒ x² − 3x − 28 = −30 ⇒ x² − 3x + 2 = 0. Here D = 9 − 8 = 1, so x = (3 ± 1)/2, giving x = 2 or x = 1. Check x = 1: 1/5 − 1/(−6) = 1/5 + 1/6 = 11/30 ✓.',
      },
    ],
    recap: [
      'Can I compute D = b² − 4ac without sign errors when b or c is negative?',
      'Do I divide the entire numerator (−b ± √D) by 2a?',
      'Can I set D = 0 to find unknown parameters for equal roots?',
    ],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 4 core algebra', status: 'verified-core' },
  },

  '10:mathematics:arithmetic progressions': {
    topicTitle: 'Arithmetic Progressions: nth Term & Sum of n Terms',
    duration: '24 mins',
    description: 'Recognise constant-difference sequences, find the nth term aₙ, and calculate the sum Sₙ of the first n terms.',
    objectives: [
      'Identify an Arithmetic Progression (AP) and compute its first term a and common difference d.',
      'Calculate any term or find the position of a given term using aₙ = a + (n − 1)d.',
      'Compute the sum of n terms using Sₙ = (n/2)[2a + (n − 1)d] or Sₙ = (n/2)(a + l).',
    ],
    prerequisites: [
      'Evaluating linear algebraic expressions and solving linear equations in one variable.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Common Difference',
        formulaOrRule: 'd = aₖ₊₁ − aₖ (constant for all k)',
        note: 'Can be positive, negative, or zero.',
      },
      {
        label: 'nth Term of an AP',
        formulaOrRule: 'aₙ = a + (n − 1)d',
        note: 'n must be a positive integer (1, 2, 3, ...).',
      },
      {
        label: 'Sum of First n Terms',
        formulaOrRule: 'Sₙ = (n / 2)[2a + (n − 1)d] = (n / 2)(a + aₙ)',
        note: 'Use (n/2)(a + l) when first term a and last term l are known.',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Understanding Arithmetic Progressions',
        content: [
          'An Arithmetic Progression (AP) is a list of numbers in which each term after the first is obtained by adding a fixed number d (the common difference) to the preceding term.',
          'To test whether a list is an AP, check that a₂ − a₁ = a₃ − a₂ = a₄ − a₃. Checking only the first pair is not enough!',
          'From a, a + d, a + 2d, ..., the coefficient of d is always one less than the term number, which gives aₙ = a + (n − 1)d.',
        ],
      },
      {
        sectionTitle: '2. Sum Formula & Useful Connections',
        content: [
          'Pairing terms from the front and back of an AP—(a + l), (a + d + l − d), ...—gives n/2 pairs each summing to (a + l), producing Sₙ = (n/2)(a + l). Substituting l = a + (n − 1)d yields Sₙ = (n/2)[2a + (n − 1)d].',
          'To recover the nth term directly from sums, use aₙ = Sₙ − Sₙ₋₁ (for n ≥ 2), with a₁ = S₁.',
        ],
        calloutBox: {
          type: 'remember',
          title: 'Integer check for n',
          text: 'The term number n must always be a positive integer. If solving aₙ = k yields a fractional or negative n, then k is NOT a term of that AP.',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Finding a Term and Checking Membership',
        problem: 'In the AP 21, 18, 15, ..., which term is −81? Is 0 also a term of this AP?',
        steps: [
          'Here a = 21 and d = 18 − 21 = −3 (also 15 − 18 = −3).',
          'Set aₙ = −81: 21 + (n − 1)(−3) = −81.',
          'Simplify: (n − 1)(−3) = −102 ⇒ n − 1 = 34 ⇒ n = 35.',
          'To check 0: 21 + (m − 1)(−3) = 0 ⇒ (m − 1)(−3) = −21 ⇒ m − 1 = 7 ⇒ m = 8.',
        ],
        answerCheck: 'a₃₅ = 21 + 34(−3) = 21 − 102 = −81 ✓. a₈ = 21 + 7(−3) = 0 ✓. Both n = 35 and m = 8 are positive integers.',
      },
      {
        title: 'Finding the Sum of First n Terms',
        problem: 'Find the sum of the first 22 terms of the AP: 8, 3, −2, ...',
        steps: [
          'Identify a = 8, d = 3 − 8 = −5, n = 22.',
          'Use Sₙ = (n/2)[2a + (n − 1)d]: S₂₂ = (22/2)[2(8) + (22 − 1)(−5)].',
          'Compute inside brackets: 11[16 + 21(−5)] = 11[16 − 105] = 11(−89) = −979.',
        ],
        answerCheck: 'Last term a₂₂ = 8 + 21(−5) = −97. Using (n/2)(a + l) = 11(8 + (−97)) = 11(−89) = −979 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Computing d as a₁ − a₂ instead of a₂ − a₁',
        whyItHappens: 'For decreasing APs like 10, 7, 4, students write d = 3 instead of −3.',
        howToAvoid: 'Always subtract the previous term from the next term: d = second term − first term.',
      },
      {
        mistake: 'Using n instead of (n − 1) in aₙ = a + (n − 1)d',
        whyItHappens: 'Confusing the index of the term with the number of steps from a₁.',
        howToAvoid: 'Remember: a₁ = a + 0·d, a₂ = a + 1·d, so the multiplier is always (n − 1).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-math-5-1',
        difficulty: 'basic',
        question: 'Find the 10th term of the AP: 2, 7, 12, ...',
        hint: 'Identify a = 2 and d = 7 − 2 = 5, then use a₁₀ = a + 9d.',
        solution: 'a = 2, d = 5. a₁₀ = 2 + (10 − 1)(5) = 2 + 45 = 47.',
      },
      {
        id: 'pq-10-math-5-2',
        difficulty: 'intermediate',
        question: 'How many three-digit numbers are divisible by 7?',
        hint: 'Find the smallest (105) and largest (994) three-digit multiples of 7, then solve aₙ = 994.',
        solution: 'AP is 105, 112, ..., 994 with a = 105, d = 7. 105 + (n − 1)7 = 994 ⇒ 7(n − 1) = 889 ⇒ n − 1 = 127 ⇒ n = 128.',
      },
      {
        id: 'pq-10-math-5-3',
        difficulty: 'challenging',
        question: 'How many terms of the AP 9, 17, 25, ... must be taken to give a sum of 636?',
        hint: 'Set Sₙ = 636 to form a quadratic equation in n, and keep only the positive integer root.',
        solution: 'a = 9, d = 8. (n/2)[18 + 8(n − 1)] = 636 ⇒ n(4n + 5) = 636 ⇒ 4n² + 5n − 636 = 0. Using quadratic formula: D = 25 + 10176 = 10201 = 101², so n = (−5 + 101)/8 = 96/8 = 12 (rejecting negative root −106/8). Check: S₁₂ = 6[18 + 88] = 6 × 106 = 636 ✓.',
      },
    ],
    recap: [
      'Do I verify d = a₂ − a₁ = a₃ − a₂ (preserving negative signs)?',
      'Can I solve for a, d, n, aₙ, or Sₙ depending on which values are given?',
      'Do I check that n is a positive integer?',
    ],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 5 core formulas', status: 'verified-core' },
  },

  '10:mathematics:triangles': {
    topicTitle: 'Similarity of Triangles & Basic Proportionality Theorem',
    duration: '26 mins',
    description: 'Prove and apply Thales’ Basic Proportionality Theorem (BPT) and the AAA/SAS/SSS criteria for similar triangles.',
    objectives: [
      'Distinguish between congruent figures (same shape and size) and similar figures (same shape, proportional sides).',
      'State and apply the Basic Proportionality Theorem (Thales’ theorem) and its converse.',
      'Prove two triangles similar using AA (AAA), SAS, or SSS similarity criteria and compute unknown lengths.',
    ],
    prerequisites: [
      'Triangle congruence rules (SAS, ASA, SSS) and parallel-line angle properties (corresponding and alternate interior angles).',
      'Area of a triangle = ½ × base × height.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Basic Proportionality Theorem (BPT)',
        formulaOrRule: 'If DE ∥ BC in △ABC (D on AB, E on AC), then AD / DB = AE / EC',
        note: 'Also implies AD / AB = AE / AC = DE / BC.',
      },
      {
        label: 'Converse of BPT',
        formulaOrRule: 'If AD / DB = AE / EC, then DE ∥ BC',
        note: 'Used to prove two segments are parallel from side ratios.',
      },
      {
        label: 'Similarity Criteria',
        formulaOrRule: 'AA (two equal angles), SAS (one equal angle & proportional adjacent sides), SSS (all 3 sides proportional)',
        note: 'Corresponding vertices must be written in matching order: △ABC ~ △DEF.',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Basic Proportionality Theorem (BPT)',
        content: [
          'If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.',
          'Why it works: Drawing perpendiculars from E to AB and D to AC compares area(△ADE)/area(△BDE) = AD/DB and area(△ADE)/area(△CDE) = AE/EC. Since △BDE and △CDE lie on the same base DE and between the same parallels DE and BC, their areas are equal, making the ratios equal.',
        ],
      },
      {
        sectionTitle: '2. Similarity Criteria & Vertex Correspondence',
        content: [
          'Two triangles are similar (~) if their corresponding angles are equal AND their corresponding sides are in the same ratio.',
          'Three shortcuts guarantee similarity: (1) AA: if two pairs of angles are equal, the third pair is automatically equal; (2) SSS: AB/DE = BC/EF = AC/DF; (3) SAS: AB/DE = AC/DF and ∠A = ∠D (the equal angle MUST be included between the two proportional sides).',
        ],
        calloutBox: {
          type: 'warning',
          title: 'Order of vertices matters!',
          text: 'Writing △ABC ~ △RPQ means ∠A = ∠R, ∠B = ∠P, ∠C = ∠Q and AB/RP = BC/PQ = AC/RQ. Reversing vertex order makes side ratios wrong.',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Using BPT to Find a Missing Segment',
        problem: 'In △ABC, DE ∥ BC with D on AB and E on AC. If AD = 1.5 cm, DB = 3 cm, and AE = 1 cm, find EC and AC.',
        steps: [
          'Since DE ∥ BC, apply BPT: AD / DB = AE / EC.',
          'Substitute known lengths: 1.5 / 3 = 1 / EC.',
          'Simplify 1.5 / 3 = 1 / 2, so 1 / 2 = 1 / EC ⇒ EC = 2 cm.',
          'Therefore AC = AE + EC = 1 + 2 = 3 cm.',
        ],
        answerCheck: 'AD/DB = 1.5/3 = 0.5 and AE/EC = 1/2 = 0.5 ✓. Also AD/AB = 1.5/4.5 = 1/3 and AE/AC = 1/3 ✓.',
      },
      {
        title: 'Shadow / Height Application Using AA Similarity',
        problem: 'A vertical pole of length 6 m casts a shadow 4 m long on the ground, and at the same time a tower casts a shadow 28 m long. Find the height of the tower.',
        steps: [
          'At the same time of day, sun rays strike the ground at the same angle of elevation.',
          'Both the pole and tower stand perpendicular (90°) to the level ground.',
          'By AA similarity, the pole-shadow right triangle is similar to the tower-shadow right triangle.',
          'Set up corresponding ratios: (Height of tower) / (Height of pole) = (Tower shadow) / (Pole shadow).',
          'h / 6 = 28 / 4 = 7 ⇒ h = 6 × 7 = 42 m.',
        ],
        answerCheck: 'Ratio of height to shadow: pole = 6/4 = 1.5; tower = 42/28 = 1.5 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing AD/DB = DE/BC instead of AD/AB = DE/BC',
        whyItHappens: 'Mixing up BPT (which splits sides AD/DB = AE/EC) with similar triangles △ADE ~ △ABC (which compares full sides AD/AB = DE/BC).',
        howToAvoid: 'Use BPT for side segments (AD/DB = AE/EC), and use △ADE ~ △ABC when the parallel segment DE itself is involved.',
      },
      {
        mistake: 'Using SAS similarity when the equal angle is not between the proportional sides',
        whyItHappens: 'Forgetting the "included angle" requirement.',
        howToAvoid: 'Check that the equal angle sits at the vertex shared by the two sides in the ratio.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-math-6-1',
        difficulty: 'basic',
        question: 'In △ABC, points D and E lie on AB and AC such that AD = 4 cm, DB = 4.5 cm, AE = 8 cm, and EC = 9 cm. Is DE ∥ BC?',
        hint: 'Check whether AD/DB equals AE/EC using the converse of BPT.',
        solution: 'AD/DB = 4 / 4.5 = 8/9, and AE/EC = 8/9. Since AD/DB = AE/EC, by the converse of BPT, DE ∥ BC.',
      },
      {
        id: 'pq-10-math-6-2',
        difficulty: 'intermediate',
        question: 'Diagonals AC and BD of a trapezium ABCD (AB ∥ DC) intersect at O. Using similarity, prove that OA/OC = OB/OD.',
        hint: 'Compare △OAB and △OCD using alternate interior angles and vertically opposite angles.',
        solution: 'Since AB ∥ DC, ∠OAB = ∠OCD and ∠OBA = ∠ODC (alternate interior angles), and ∠AOB = ∠COD (vertically opposite). By AA similarity, △OAB ~ △OCD. Therefore corresponding sides are proportional: OA/OC = OB/OD.',
      },
      {
        id: 'pq-10-math-6-3',
        difficulty: 'challenging',
        question: 'In △ABC, D is a point on side BC such that ∠ADC = ∠BAC. Show that CA² = CB · CD.',
        hint: 'Prove △BAC ~ △ADC by AA similarity and write the ratio of sides opposite equal angles.',
        solution: 'In △BAC and △ADC: ∠BAC = ∠ADC (given) and ∠C = ∠C (common). By AA similarity, △BAC ~ △ADC. Hence CB/CA = CA/CD ⇒ CA² = CB · CD.',
      },
    ],
    recap: [
      'Can I distinguish BPT (AD/DB = AE/EC) from △ADE ~ △ABC (AD/AB = DE/BC)?',
      'Do I match vertices in the exact angle order when writing △ABC ~ △DEF?',
      'Can I prove similarity with AA, SAS, or SSS and deduce side products?',
    ],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 6 core geometry', status: 'verified-core' },
  },

  '10:mathematics:coordinate geometry': {
    topicTitle: 'Distance Formula and Section Formula',
    duration: '22 mins',
    description: 'Compute distances between points on the Cartesian plane and find coordinates of points dividing a segment in a given ratio.',
    objectives: [
      'Calculate the distance between two points (x₁, y₁) and (x₂, y₂) using the distance formula.',
      'Use distances to classify triangles (isosceles, equilateral, right-angled) and quadrilaterals, or test collinearity.',
      'Find the coordinates of a point dividing a segment internally in ratio m₁ : m₂, including the midpoint formula.',
    ],
    prerequisites: [
      'Plotting points (x, y) in all four quadrants.',
      'Pythagoras theorem: hypotenuse² = base² + height².',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Distance Formula',
        formulaOrRule: 'PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]',
        note: 'Distance from origin (0, 0) to (x, y) is √(x² + y²).',
      },
      {
        label: 'Section Formula (Internal Division)',
        formulaOrRule: 'P(x, y) = ((m₁x₂ + m₂x₁)/(m₁ + m₂),  (m₁y₂ + m₂y₁)/(m₁ + m₂))',
        note: 'P divides segment AB (from A(x₁, y₁) to B(x₂, y₂)) in ratio m₁ : m₂.',
      },
      {
        label: 'Midpoint Formula',
        formulaOrRule: 'M(x, y) = ((x₁ + x₂)/2,  (y₁ + y₂)/2)',
        note: 'Special case of section formula with m₁ : m₂ = 1 : 1.',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Distance Formula from Pythagoras Theorem',
        content: [
          'Between P(x₁, y₁) and Q(x₂, y₂), the horizontal separation is |x₂ − x₁| and vertical separation is |y₂ − y₁|. By Pythagoras theorem, PQ² = (x₂ − x₁)² + (y₂ − y₁)².',
          'Points A, B, C are collinear if the sum of the two shorter distances equals the longest distance (for instance, AB + BC = AC).',
        ],
      },
      {
        sectionTitle: '2. Section Formula & Finding Unknown Ratios',
        content: [
          'Be careful with the cross-pairing: m₁ multiplies x₂ (the far endpoint B), and m₂ multiplies x₁ (the near endpoint A).',
          'When a question asks for the ratio in which a line or axis divides AB, assume the ratio is k : 1! That introduces only one unknown k instead of two.',
          'Remember: any point on the x-axis has coordinates (x, 0), and any point on the y-axis has coordinates (0, y).',
        ],
        calloutBox: {
          type: 'tip',
          title: 'Parallelogram shortcut',
          text: 'The diagonals of a parallelogram bisect each other, so the midpoint of AC equals the midpoint of BD. That finds a missing fourth vertex in two lines.',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Using Distance Formula for Equidistant Point',
        problem: 'Find a point on the x-axis which is equidistant from A(2, −5) and B(−2, 9).',
        steps: [
          'Any point on the x-axis has y = 0, so let the point be P(x, 0).',
          'Equidistant means PA = PB, so PA² = PB².',
          '(x − 2)² + (0 − (−5))² = (x − (−2))² + (0 − 9)².',
          'Expand: (x² − 4x + 4) + 25 = (x² + 4x + 4) + 81.',
          'Cancel x² + 4 from both sides: −4x + 25 = 4x + 81 ⇒ −8x = 56 ⇒ x = −7.',
        ],
        answerCheck: 'PA² = (−7 − 2)² + 5² = 81 + 25 = 106. PB² = (−7 + 2)² + (−9)² = 25 + 81 = 106 ✓. Point is (−7, 0).',
      },
      {
        title: 'Finding Ratio Using k : 1',
        problem: 'Find the ratio in which the y-axis divides the line segment joining A(5, −6) and B(−1, −4), and find the point of intersection.',
        steps: [
          'Assume the y-axis meets AB at P(0, y) in the ratio k : 1.',
          'Use the x-coordinate in the section formula: 0 = [k(−1) + 1(5)] / (k + 1).',
          'Solve numerator = 0: −k + 5 = 0 ⇒ k = 5. So the ratio is 5 : 1.',
          'Find y: y = [5(−4) + 1(−6)] / (5 + 1) = (−20 − 6) / 6 = −26 / 6 = −13 / 3.',
        ],
        answerCheck: 'x = (5(−1) + 1(5))/6 = 0 ✓. Point of intersection is (0, −13/3).',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Pairing m₁ with x₁ instead of x₂ in the section formula',
        whyItHappens: 'Writing (m₁x₁ + m₂x₂)/(m₁ + m₂) reverses the division ratio (giving m₂ : m₁ instead of m₁ : m₂).',
        howToAvoid: 'Picture A —(m₁)— P —(m₂)— B and cross-multiply: m₁ goes to B(x₂, y₂), m₂ goes to A(x₁, y₁).',
      },
      {
        mistake: 'Confusing x-axis (y = 0) with y-axis (x = 0)',
        whyItHappens: 'Putting (0, x) for a point on the x-axis.',
        howToAvoid: 'On the x-axis, height above/below the axis is 0, so y = 0 → (x, 0).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-math-7-1',
        difficulty: 'basic',
        question: 'Find the distance between P(−5, 7) and Q(−1, 3).',
        hint: 'Be careful with double negatives: −1 − (−5) = 4.',
        solution: 'PQ = √[(−1 − (−5))² + (3 − 7)²] = √[4² + (−4)²] = √(16 + 16) = √32 = 4√2 units.',
      },
      {
        id: 'pq-10-math-7-2',
        difficulty: 'intermediate',
        question: 'Find the coordinates of the point which divides the join of (−1, 7) and (4, −3) in the ratio 2 : 3.',
        hint: 'Use m₁ = 2, m₂ = 3 with (x₁, y₁) = (−1, 7) and (x₂, y₂) = (4, −3).',
        solution: 'x = (2(4) + 3(−1)) / (2 + 3) = (8 − 3)/5 = 1; y = (2(−3) + 3(7)) / 5 = (−6 + 21)/5 = 3. Point is (1, 3).',
      },
      {
        id: 'pq-10-math-7-3',
        difficulty: 'challenging',
        question: 'If A(6, 1), B(8, 2), C(9, 4) and D(p, 3) are the vertices of a parallelogram ABCD taken in order, find p.',
        hint: 'Equate the midpoints of diagonals AC and BD.',
        solution: 'Midpoint of AC = ((6 + 9)/2, (1 + 4)/2) = (15/2, 5/2). Midpoint of BD = ((8 + p)/2, (2 + 3)/2) = ((8 + p)/2, 5/2). Setting (8 + p)/2 = 15/2 gives p = 7.',
      },
    ],
    recap: [
      'Can I compute distances cleanly even with negative coordinates?',
      'Do I cross-pair m₁ with (x₂, y₂) and m₂ with (x₁, y₁) in the section formula?',
      'Can I use the k : 1 ratio trick when an axis divides a segment?',
    ],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 7 core coordinate geometry', status: 'verified-core' },
  },

  '10:mathematics:introduction to trigonometry': {
    topicTitle: 'Trigonometric Ratios, Standard Angles & Identities',
    duration: '28 mins',
    description: 'Define the six trigonometric ratios of an acute angle, evaluate standard angles (0°, 30°, 45°, 60°, 90°), and prove identities.',
    objectives: [
      'Identify opposite side, adjacent side, and hypotenuse relative to a chosen acute angle θ.',
      'Recall and apply exact trigonometric values for 0°, 30°, 45°, 60°, and 90°.',
      'Use the three Pythagorean identities to simplify expressions and prove identities.',
    ],
    prerequisites: [
      'Right-angled triangles and Pythagoras theorem (a² + b² = c²).',
      'Algebraic identities: (a ± b)² and a² − b².',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Primary Ratios (Acute Angle θ)',
        formulaOrRule: 'sin θ = P/H,  cos θ = B/H,  tan θ = P/B = sin θ / cos θ',
        note: 'P = side opposite θ, B = side adjacent to θ, H = hypotenuse.',
      },
      {
        label: 'Reciprocal Ratios',
        formulaOrRule: 'cosec θ = 1 / sin θ,  sec θ = 1 / cos θ,  cot θ = 1 / tan θ = cos θ / sin θ',
      },
      {
        label: 'Pythagorean Identities',
        formulaOrRule: 'sin²θ + cos²θ = 1 | 1 + tan²θ = sec²θ | 1 + cot²θ = cosec²θ',
        note: 'Hold for all angles where the ratios are defined.',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Opposite vs Adjacent Depends on the Angle',
        content: [
          'In right triangle ABC right-angled at B, the hypotenuse AC never changes, but the opposite and adjacent sides switch depending on whether you look from ∠A or ∠C.',
          'Relative to ∠A, BC is opposite (perpendicular) and AB is adjacent (base). Relative to ∠C, AB is opposite and BC is adjacent.',
        ],
      },
      {
        sectionTitle: '2. Exact Values for 0°, 30°, 45°, 60°, 90°',
        content: [
          'sin values follow √0/2, √1/2, √2/2, √3/2, √4/2 → 0, 1/2, 1/√2, √3/2, 1.',
          'cos values reverse the order → 1, √3/2, 1/√2, 1/2, 0.',
          'tan θ = sin θ / cos θ → 0, 1/√3, 1, √3, undefined (at 90°).',
        ],
        calloutBox: {
          type: 'warning',
          title: 'sin A is NOT sin × A',
          text: 'sin A means "sine of angle A". You cannot split sin(A + B) into sin A + sin B (for example, sin 90° = 1, while sin 30° + sin 60° = 0.5 + √3/2 ≠ 1).',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Finding All Ratios from One Given Ratio',
        problem: 'Given tan A = 4/3 for acute angle A, find sin A, cos A, and verify sin²A + cos²A = 1.',
        steps: [
          'In a right triangle, tan A = Opposite / Adjacent = 4 / 3, so let Opposite = 4k and Adjacent = 3k (k > 0).',
          'By Pythagoras theorem, Hypotenuse = √[(4k)² + (3k)²] = √(16k² + 9k²) = √(25k²) = 5k.',
          'Compute sin A = Opposite / Hypotenuse = 4k / 5k = 4/5.',
          'Compute cos A = Adjacent / Hypotenuse = 3k / 5k = 3/5.',
        ],
        answerCheck: 'sin²A + cos²A = (4/5)² + (3/5)² = 16/25 + 9/25 = 25/25 = 1 ✓.',
      },
      {
        title: 'Proving a Trigonometric Identity',
        problem: 'Prove that (sec A + tan A)(1 − sin A) = cos A (for acute angle A).',
        steps: [
          'Convert LHS into sin A and cos A: sec A = 1/cos A and tan A = sin A / cos A.',
          'LHS = (1/cos A + sin A / cos A)(1 − sin A) = [(1 + sin A) / cos A](1 − sin A).',
          'Multiply numerators using (a + b)(a − b) = a² − b²: (1 − sin²A) / cos A.',
          'Use sin²A + cos²A = 1 ⇒ 1 − sin²A = cos²A.',
          'LHS = cos²A / cos A = cos A = RHS.',
        ],
        answerCheck: 'Test with A = 45°: (√2 + 1)(1 − 1/√2) = (√2 + 1)(√2 − 1)/√2 = (2 − 1)/√2 = 1/√2 = cos 45° ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Swapping opposite and adjacent sides when switching between ∠A and ∠C',
        whyItHappens: 'Assuming the horizontal base on the page is always the "base" for every angle.',
        howToAvoid: 'Mark the target angle with an arc first, then point directly across the triangle to label Opposite.',
      },
      {
        mistake: 'Writing sin²A as (sin A²) instead of (sin A)²',
        whyItHappens: 'Misreading trigonometric exponent notation.',
        howToAvoid: 'Remember sin²A always means (sin A) × (sin A).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-math-8-1',
        difficulty: 'basic',
        question: 'Evaluate: 2 tan²45° + cos²30° − sin²60°.',
        hint: 'Recall tan 45° = 1, cos 30° = √3/2, and sin 60° = √3/2.',
        solution: '2(1)² + (√3/2)² − (√3/2)² = 2 + 3/4 − 3/4 = 2.',
      },
      {
        id: 'pq-10-math-8-2',
        difficulty: 'intermediate',
        question: 'If sin(A − B) = 1/2 and cos(A + B) = 1/2 with 0° < A + B ≤ 90° and A > B, find A and B.',
        hint: 'Match 1/2 to the standard sine and cosine angles.',
        solution: 'sin(A − B) = 1/2 = sin 30° ⇒ A − B = 30°. cos(A + B) = 1/2 = cos 60° ⇒ A + B = 60°. Adding gives 2A = 90° ⇒ A = 45°, and B = 15°. Check: 45° − 15° = 30° and 45° + 15° = 60° ✓.',
      },
      {
        id: 'pq-10-math-8-3',
        difficulty: 'challenging',
        question: 'Prove: √[(1 + sin A) / (1 − sin A)] = sec A + tan A (for acute angle A).',
        hint: 'Multiply numerator and denominator inside the square root by (1 + sin A).',
        solution: '√[(1 + sin A)² / (1 − sin²A)] = √[(1 + sin A)² / cos²A] = (1 + sin A) / cos A (positive for acute A) = 1/cos A + sin A/cos A = sec A + tan A.',
      },
    ],
    recap: [
      'Can I identify Opposite, Adjacent, and Hypotenuse for either acute angle in a right triangle?',
      'Can I write the 0°–90° table from memory and verify values?',
      'Do I convert unfamiliar expressions into sin and cos when proving identities?',
    ],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 8 core trigonometry', status: 'verified-core' },
  },

  '10:mathematics:some applications of trigonometry': {
    topicTitle: 'Heights and Distances: Angles of Elevation & Depression',
    duration: '22 mins',
    description: 'Model real-world height and distance situations with right triangles using angles of elevation and depression.',
    objectives: [
      'Draw accurate labelled right-triangle diagrams from word descriptions.',
      'Distinguish between angle of elevation (looking up) and angle of depression (looking down from horizontal).',
      'Solve one-triangle and two-triangle height-and-distance problems cleanly.',
    ],
    prerequisites: [
      'Trigonometric ratios sin θ, cos θ, tan θ and exact values for 30°, 45°, 60°.',
      'Alternate interior angles between horizontal parallel lines.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Angle of Elevation',
        formulaOrRule: 'Angle between the horizontal line of sight and the upward line of sight to an object',
      },
      {
        label: 'Angle of Depression',
        formulaOrRule: 'Angle between the horizontal line of sight and the downward line of sight',
        note: 'Equals the angle of elevation from the lower point back up (alternate interior angles).',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. From Words to Right Triangles',
        content: [
          'Always draw a horizontal ground line and a horizontal eye-level line whenever an observer’s height is mentioned.',
          'Pick the trigonometric ratio that links what you know with what you want: tan θ = Opposite/Adjacent is most common for vertical height vs horizontal distance; sin θ = Opposite/Hypotenuse is used for string lengths, ladders, or slides.',
        ],
        calloutBox: {
          type: 'warning',
          title: 'Always measure from the HORIZONTAL',
          text: 'An angle of depression is measured down from the horizontal line at the top, NEVER from the vertical wall or tower!',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Two-Triangle Height and Distance Problem',
        problem: 'From a point on the ground, the angle of elevation of the top of a tower is 30°. Walking 20 m closer towards the tower, the angle of elevation becomes 60°. Find the height of the tower.',
        steps: [
          'Let tower height AB = h, closer distance BC = x, so farther distance BD = x + 20.',
          'In right △ABC (60°): tan 60° = h / x ⇒ √3 = h / x ⇒ h = √3 x.',
          'In right △ABD (30°): tan 30° = h / (x + 20) ⇒ 1/√3 = h / (x + 20) ⇒ x + 20 = √3 h.',
          'Substitute h = √3 x: x + 20 = √3(√3 x) = 3x ⇒ 2x = 20 ⇒ x = 10 m.',
          'Therefore h = 10√3 m (≈ 17.32 m).',
        ],
        answerCheck: 'At 10 m: h/10 = 10√3/10 = √3 = tan 60° ✓. At 30 m: h/30 = 10√3/30 = √3/3 = 1/√3 = tan 30° ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to add the observer’s height at the end',
        whyItHappens: 'Calculating only the triangle height above eye level and stopping.',
        howToAvoid: 'Mark eye height separately on the vertical column of your sketch before solving.',
      },
      {
        mistake: 'Putting the angle of depression against the vertical tower instead of the horizontal ray',
        whyItHappens: 'Skipping the dashed horizontal line at the top observer point.',
        howToAvoid: 'Draw a dashed horizontal ray at the top first, then mark the angle down from it.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-math-9-1',
        difficulty: 'basic',
        question: 'A kite is flying at a height of 60 m above the ground. Its string is inclined at 60° to the ground (no slack). Find the length of the string.',
        hint: 'Height is opposite 60°, and the string is the hypotenuse, so use sin 60°.',
        solution: 'sin 60° = 60 / L ⇒ √3/2 = 60 / L ⇒ L = 120 / √3 = 40√3 m.',
      },
      {
        id: 'pq-10-math-9-2',
        difficulty: 'intermediate',
        question: 'The shadow of a tower standing on level ground is 40 m longer when the sun’s altitude is 30° than when it is 60°. Find the height of the tower.',
        hint: 'Let the shorter shadow (at 60°) be x, so the longer shadow (at 30°) is x + 40.',
        solution: 'h = x√3 and x + 40 = h√3 = 3x ⇒ 2x = 40 ⇒ x = 20 m ⇒ h = 20√3 m.',
      },
      {
        id: 'pq-10-math-9-3',
        difficulty: 'challenging',
        question: 'From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Determine the height of the tower.',
        hint: 'Use the 45° depression triangle to find the horizontal distance between the building and tower first.',
        solution: 'Horizontal distance d satisfies tan 45° = 7 / d ⇒ d = 7 m. Upper part of tower above the 7 m building satisfies tan 60° = h₁ / 7 ⇒ h₁ = 7√3 m. Total height = 7 + 7√3 = 7(√3 + 1) m.',
      },
    ],
    recap: [
      'Did I draw a horizontal reference line for every elevation/depression angle?',
      'Did I pick tan, sin, or cos matching the known and unknown sides?',
      'Did I verify both angles in a two-triangle problem?',
    ],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 9 core trigonometry applications', status: 'verified-core' },
  },

  '10:mathematics:circles': {
    topicTitle: 'Tangents to a Circle & Equal Tangent Segments',
    duration: '20 mins',
    description: 'Prove and apply the two core tangent theorems: radius perpendicular to tangent at point of contact, and equal tangent lengths from an external point.',
    objectives: [
      'Distinguish between a secant (intersects in 2 points) and a tangent (touches at exactly 1 point).',
      'Apply Theorem 1: the tangent at any point of a circle is perpendicular to the radius through the point of contact.',
      'Apply Theorem 2: the lengths of tangents drawn from an external point to a circle are equal.',
    ],
    prerequisites: [
      'Pythagoras theorem and RHS triangle congruence criterion.',
      'Angle sum property of triangles and quadrilaterals.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Theorem 1 (Perpendicularity)',
        formulaOrRule: 'OP ⊥ tangent XY at point of contact P',
        note: 'Allows immediate use of Pythagoras theorem in right △OPQ.',
      },
      {
        label: 'Theorem 2 (External Tangents)',
        formulaOrRule: 'PQ = PR (from external point P to points of contact Q and R)',
        note: 'Also OP bisects ∠QPR and ∠QOR; ∠QPR + ∠QOR = 180°.',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Secants vs Tangents & How Many Tangents Can Be Drawn',
        content: [
          'From a point inside a circle: 0 tangents. From a point on the circle: exactly 1 tangent. From a point outside the circle: exactly 2 tangents.',
          'The shortest distance from a centre O to a line is the perpendicular OP. Any other point Q on the tangent lies outside the circle, so OQ > OP, proving OP ⊥ tangent.',
        ],
      },
      {
        sectionTitle: '2. Equal Tangents from an External Point',
        content: [
          'If tangents PQ and PR are drawn from external point P to a circle with centre O, then in right triangles OQP and ORP: OQ = OR (radii), OP = OP (common), and ∠OQP = ∠ORP = 90°. By RHS congruence, △OQP ≅ △ORP, so PQ = PR.',
          'Notice also that quadrilateral OQPR has two 90° angles at Q and R, so the angle between the tangents (∠QPR) and the central angle (∠QOR) are supplementary (sum = 180°).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Right Triangle with Tangent and Radius',
        problem: 'From a point Q, the length of the tangent to a circle is 24 cm and the distance of Q from the centre O is 25 cm. Find the radius of the circle.',
        steps: [
          'Let P be the point of contact. By Theorem 1, OP ⊥ PQ, so ∠OPQ = 90°.',
          'In right △OPQ, hypotenuse is OQ = 25 cm and PQ = 24 cm.',
          'By Pythagoras theorem: OP² + PQ² = OQ² ⇒ r² + 24² = 25².',
          'r² = 625 − 576 = 49 ⇒ r = 7 cm.',
        ],
        answerCheck: '7² + 24² = 49 + 576 = 625 = 25² ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Treating the tangent segment PQ as the hypotenuse instead of OQ',
        whyItHappens: 'Forgetting which vertex has the 90° angle.',
        howToAvoid: 'The 90° angle is ALWAYS at the point of contact on the circle, so the side opposite it—connecting centre to external point—is the hypotenuse.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-math-10-1',
        difficulty: 'basic',
        question: 'If tangents PA and PB from point P to a circle with centre O are inclined to each other at an angle of 80°, find ∠POA.',
        hint: '∠AOB = 180° − 80°, and OP bisects ∠AOB.',
        solution: 'In quadrilateral OAPB, ∠OAP = ∠OBP = 90°, so ∠AOB = 180° − 80° = 100°. Since △OAP ≅ △OBP, ∠POA = 100° / 2 = 50°.',
      },
      {
        id: 'pq-10-math-10-2',
        difficulty: 'intermediate',
        question: 'Two concentric circles have radii 5 cm and 3 cm. Find the length of the chord of the larger circle which touches the smaller circle.',
        hint: 'The radius of the smaller circle to the point of contact bisects the chord of the larger circle perpendicularly.',
        solution: 'Half-chord = √(5² − 3²) = √(25 − 9) = √16 = 4 cm. Full chord length = 2 × 4 = 8 cm.',
      },
      {
        id: 'pq-10-math-10-3',
        difficulty: 'challenging',
        question: 'A quadrilateral ABCD is drawn to circumscribe a circle. Prove that AB + CD = AD + BC.',
        hint: 'Label the four touch points P, Q, R, S and equate the pairs of tangents from each vertex.',
        solution: 'Let the circle touch AB, BC, CD, DA at P, Q, R, S. Using equal tangents from external vertices: AP = AS, BP = BQ, CR = CQ, DR = DS. Adding all four: (AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ) ⇒ AB + CD = AD + BC.',
      },
    ],
    recap: [
      'Is the 90° angle always placed at the point of contact between radius and tangent?',
      'Can I use tangent segments from vertices to relate perimeter pieces in circumscribed polygons?',
    ],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 10 core circle geometry', status: 'verified-core' },
  },

  '10:mathematics:areas related to circles': {
    topicTitle: 'Areas of Sectors, Segments & Arc Lengths',
    duration: '22 mins',
    description: 'Calculate arc lengths, sector areas, and segment areas of circles using central angles.',
    objectives: [
      'Compute arc length and sector area for central angle θ.',
      'Find the area of a minor and major segment by subtracting triangle area from sector area.',
      'Solve composite circle/polygon area problems cleanly.',
    ],
    prerequisites: [
      'Circumference C = 2πr and area A = πr² of a circle.',
      'Area of equilateral (√3/4 a²) and right-angled triangles.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Length of Arc (angle θ)',
        formulaOrRule: 'l = (θ / 360°) × 2πr',
      },
      {
        label: 'Area of Sector (angle θ)',
        formulaOrRule: 'Area = (θ / 360°) × πr² = (1/2) · l · r',
      },
      {
        label: 'Area of Minor Segment',
        formulaOrRule: 'Area(minor segment) = Area(sector) − Area(△OAB)',
        note: 'Major segment area = πr² − Area(minor segment).',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Sectors as Fractions of a Full Circle',
        content: [
          'A full circle turns through 360°. So a sector of central angle θ is simply the fraction θ/360° of the whole circumference or whole area.',
          'For example, a quadrant (90°) is 1/4 of a circle; a 60° sector is 1/6 of a circle.',
        ],
      },
      {
        sectionTitle: '2. Minor vs Major Segments',
        content: [
          'A chord AB divides a circle into two segments. To find the minor segment area, compute the minor sector area (θ/360° × πr²) and subtract the area of △OAB.',
          'When θ = 90°, △OAB is a right triangle of legs r, r, so area = ½r². When θ = 60°, △OAB is equilateral of side r, so area = (√3/4)r². When θ = 120°, drop an altitude from O to get two 30°-60°-90° triangles, giving area = (√3/4)r² as well.',
        ],
        calloutBox: {
          type: 'tip',
          title: 'Use the instructed value of π',
          text: 'Use π = 22/7 when radius/diameter is a multiple of 7, or π = 3.14 when specified in the problem.',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Sector and Major Sector Area',
        problem: 'Find the area of a sector of a circle with radius 4 cm and angle 30°. Also find the area of the corresponding major sector (use π = 3.14).',
        steps: [
          'Minor sector area = (30° / 360°) × 3.14 × 4² = (1/12) × 3.14 × 16 = (4/3) × 3.14 = 12.56 / 3 ≈ 4.19 cm².',
          'Major sector angle = 360° − 30° = 330°.',
          'Major sector area = (330° / 360°) × 3.14 × 16 = (11/12) × 50.24 = 552.64 / 12 ≈ 46.05 cm².',
        ],
        answerCheck: 'Minor + Major = (1/12 + 11/12) × 50.24 = 50.24 cm² = πr² ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing a sector (bounded by two radii and an arc) with a segment (bounded by a chord and an arc)',
        whyItHappens: 'Using sector formula when a chord segment is asked.',
        howToAvoid: 'Remember: Sector = pizza slice; Segment = chord cut-off = Sector − Triangle.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-math-11-1',
        difficulty: 'basic',
        question: 'Find the area of a quadrant of a circle whose circumference is 22 cm (π = 22/7).',
        hint: 'Find r from 2πr = 22 first, then take (1/4)πr².',
        solution: '2 × (22/7) × r = 22 ⇒ r = 7/2 cm. Quadrant area = (1/4) × (22/7) × (7/2) × (7/2) = 77/8 = 9.625 cm².',
      },
      {
        id: 'pq-10-math-11-2',
        difficulty: 'intermediate',
        question: 'In a circle of radius 21 cm, an arc subtends an angle of 60° at the centre. Find the length of the arc and the area of the sector (π = 22/7).',
        hint: '60°/360° = 1/6.',
        solution: 'Arc length = (1/6) × 2 × (22/7) × 21 = 22 cm. Sector area = (1/6) × (22/7) × 21 × 21 = 231 cm².',
      },
      {
        id: 'pq-10-math-11-3',
        difficulty: 'challenging',
        question: 'A chord of a circle of radius 10 cm subtends a right angle at the centre. Find the area of the corresponding minor segment (use π = 3.14).',
        hint: 'Subtract the right triangle area ½ × 10 × 10 from the 90° quadrant area.',
        solution: 'Sector area = (90/360) × 3.14 × 100 = 78.5 cm². Triangle area = ½ × 10 × 10 = 50 cm². Minor segment area = 78.5 − 50 = 28.5 cm².',
      },
    ],
    recap: [
      'Do I check whether the question asks for minor or major sector/segment?',
      'Do I subtract the triangle area when moving from sector to segment?',
    ],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 11 core mensuration', status: 'verified-core' },
  },

  '10:mathematics:surface areas and volumes': {
    topicTitle: 'Combinations of Solids: Surface Areas & Volumes',
    duration: '24 mins',
    description: 'Compute total surface area and volume of toys, capsules, tents, and vessels formed by combining cones, cylinders, spheres, and hemispheres.',
    objectives: [
      'Identify which surfaces are visible on the outside when two solids are joined.',
      'Calculate total surface area by summing exposed curved/flat faces without double-counting hidden joints.',
      'Calculate total volume by adding volumes of constituent solids.',
    ],
    prerequisites: [
      'Formulas for cube, cuboid, cylinder, cone (l = √(r² + h²)), sphere, and hemisphere.',
      'Unit conversions: 1 m³ = 1000 L, 1000 cm³ = 1 L.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Cylinder',
        formulaOrRule: 'CSA = 2πrh | TSA = 2πr(r + h) | V = πr²h',
      },
      {
        label: 'Cone',
        formulaOrRule: 'l = √(r² + h²) | CSA = πrl | TSA = πr(r + l) | V = (1/3)πr²h',
      },
      {
        label: 'Sphere & Hemisphere',
        formulaOrRule: 'Sphere: SA = 4πr², V = (4/3)πr³ | Hemisphere: CSA = 2πr², TSA = 3πr², V = (2/3)πr³',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Exposed Surfaces Only for Surface Area',
        content: [
          'When two solids are glued together (for example, a cone mounted on a hemisphere of the same radius), the circular base where they meet disappears inside the object. Therefore: TSA of toy = CSA of cone + CSA of hemisphere.',
          'In contrast, when a hemispherical depression is scooped out from the top face of a cube, you start with 6a² (cube faces), subtract the missing circle πr², and ADD the new inner curved bowl 2πr², giving 6a² + πr².',
        ],
      },
      {
        sectionTitle: '2. Volumes Add Directly',
        content: [
          'Unlike surface area, volume is simply the space inside: add the volumes of joined parts, or subtract the volume of any carved-out hollow.',
          'Factor out common terms like πr² before multiplying decimals to cut arithmetic errors in half.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Hemisphere Surmounted by a Cylinder (Hollow Vessel)',
        problem: 'A vessel is in the form of a hollow hemisphere mounted by a hollow cylinder. The diameter of the hemisphere is 14 cm and the total height of the vessel is 13 cm. Find the inner surface area of the vessel (π = 22/7).',
        steps: [
          'Radius r = 14 / 2 = 7 cm.',
          'Since total height is 13 cm and hemisphere height equals its radius (7 cm), height of cylinder h = 13 − 7 = 6 cm.',
          'Inner surface area = CSA of cylinder + CSA of hemisphere = 2πrh + 2πr² = 2πr(h + r).',
          'Substitute values: 2 × (22/7) × 7 × (6 + 7) = 44 × 13 = 572 cm².',
        ],
        answerCheck: 'CSA cylinder = 2(22/7)(7)(6) = 264 cm²; CSA hemisphere = 2(22/7)(7)² = 308 cm²; 264 + 308 = 572 cm² ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Adding TSA of solid 1 + TSA of solid 2 when solids are joined',
        whyItHappens: 'Forgetting that the internal circular joint is no longer on the outer surface.',
        howToAvoid: 'Picture dipping the combined solid in paint—only count surfaces that touch the paint.',
      },
      {
        mistake: 'Using vertical height h instead of slant height l in πrl for a cone',
        whyItHappens: 'Skipping l = √(r² + h²).',
        howToAvoid: 'Always label both h and l separately in cone problems.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-math-12-1',
        difficulty: 'basic',
        question: '2 cubes each of volume 64 cm³ are joined end to end. Find the surface area of the resulting cuboid.',
        hint: 'Side a³ = 64 ⇒ a = 4 cm; the joined cuboid has dimensions 8 cm × 4 cm × 4 cm.',
        solution: 'a = 4 cm. Cuboid dimensions: l = 8, b = 4, h = 4. Surface area = 2(lb + bh + hl) = 2(32 + 16 + 32) = 2(80) = 160 cm².',
      },
      {
        id: 'pq-10-math-12-2',
        difficulty: 'intermediate',
        question: 'A medicine capsule is in the shape of a cylinder with two hemispheres stuck to each of its ends. The length of the entire capsule is 14 mm and the diameter is 5 mm. Find its surface area (π = 22/7).',
        hint: 'Radius r = 2.5 mm, so cylindrical length h = 14 − 2(2.5) = 9 mm.',
        solution: 'SA = CSA(cylinder) + 2 × CSA(hemisphere) = 2πrh + 4πr² = 2πr(h + 2r) = 2 × (22/7) × 2.5 × (9 + 5) = (110/7) × 14 = 220 mm².',
      },
      {
        id: 'pq-10-math-12-3',
        difficulty: 'challenging',
        question: 'A solid is in the shape of a cone standing on a hemisphere with both radii equal to 1 cm and height of the cone equal to its radius. Find the volume of the solid in terms of π.',
        hint: 'Add (1/3)πr²h and (2/3)πr³ with r = 1, h = 1.',
        solution: 'V = (1/3)π(1)²(1) + (2/3)π(1)³ = (1/3)π + (2/3)π = π cm³.',
      },
    ],
    recap: [
      'Did I subtract hemisphere radius or cone height from total height before computing cylinder height?',
      'Did I sum only exposed curved/flat faces for surface area?',
    ],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 12 core mensuration', status: 'verified-core' },
  },

  '10:mathematics:statistics': {
    topicTitle: 'Mean, Mode & Median of Grouped Data',
    duration: '26 mins',
    description: 'Calculate mean (direct, assumed mean, step-deviation), mode, and median for continuous grouped frequency distributions.',
    objectives: [
      'Compute the mean of grouped data using class marks xᵢ = (upper + lower)/2.',
      'Identify the modal class and calculate mode using the grouped mode formula.',
      'Construct a cumulative frequency table to locate the median class and compute the median.',
    ],
    prerequisites: [
      'Mean, median, and mode of ungrouped data.',
      'Ensuring class intervals are continuous (adjusting gaps by ±0.5 if needed).',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Mean (Direct & Assumed Mean)',
        formulaOrRule: 'x̄ = Σfᵢxᵢ / Σfᵢ  |  x̄ = a + (Σfᵢdᵢ / Σfᵢ),  dᵢ = xᵢ − a',
        note: 'Class mark xᵢ = (lower limit + upper limit) / 2.',
      },
      {
        label: 'Mode of Grouped Data',
        formulaOrRule: 'Mode = l + [(f₁ − f₀) / (2f₁ − f₀ − f₂)] × h',
        note: 'l = lower limit of modal class (highest frequency f₁), f₀ = preceding freq, f₂ = succeeding freq, h = class size.',
      },
      {
        label: 'Median & Empirical Relation',
        formulaOrRule: 'Median = l + [(n/2 − cf) / f] × h  |  3 Median = Mode + 2 Mean',
        note: 'cf is cumulative frequency of the class BEFORE the median class.',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Continuous Classes First!',
        content: [
          'The grouped mode and median formulas require continuous intervals (e.g., 10–20, 20–30). If intervals have gaps (like 1–10, 11–20), subtract 0.5 from each lower limit and add 0.5 to each upper limit (0.5–10.5, 10.5–20.5) before reading l and h.',
        ],
      },
      {
        sectionTitle: '2. Reading f₀, f₁, f₂ and cf Correctly',
        content: [
          'For Mode: find the class with maximum frequency f₁; f₀ is just above it, f₂ is just below it.',
          'For Median: compute n = Σfᵢ and n/2. Scan the cumulative frequency (cf) column for the first value ≥ n/2—that row is the median class! Then l and f come from that row, while cf in the formula is the cumulative frequency of the PREVIOUS row.',
        ],
        calloutBox: {
          type: 'warning',
          title: 'Most common median mistake',
          text: 'Never put the median class’s own cumulative frequency into (n/2 − cf). Always use the cumulative frequency of the class preceding the median class.',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Computing Mode of Grouped Data',
        problem: 'Find the mode of the data: 10–20 (freq 4), 20–30 (freq 8), 30–40 (freq 12), 40–50 (freq 6), 50–60 (freq 2).',
        steps: [
          'Maximum frequency is 12, so modal class is 30–40.',
          'Read values: l = 30, h = 10, f₁ = 12, f₀ = 8, f₂ = 6.',
          'Substitute: Mode = 30 + [(12 − 8) / (2(12) − 8 − 6)] × 10.',
          'Compute: 30 + [4 / (24 − 14)] × 10 = 30 + (4/10) × 10 = 30 + 4 = 34.',
        ],
        answerCheck: '34 lies inside the modal class 30–40, and is slightly below 35 because f₀ (8) > f₂ (6) pulls it toward the lower class ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using the median class’s own cf instead of the preceding class’s cf',
        whyItHappens: 'Forgetting that n/2 − cf measures how far inside the median class the middle item lies.',
        howToAvoid: 'Circle the median class row, then draw an arrow up to the previous row’s cf.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-math-13-1',
        difficulty: 'basic',
        question: 'Find the mean of: 0–10 (3), 10–20 (5), 20–30 (2).',
        hint: 'Class marks xᵢ are 5, 15, 25.',
        solution: 'Σfᵢxᵢ = 3(5) + 5(15) + 2(25) = 15 + 75 + 50 = 140. Σfᵢ = 10. Mean = 140 / 10 = 14.',
      },
      {
        id: 'pq-10-math-13-2',
        difficulty: 'intermediate',
        question: 'If the Mean of a distribution is 24 and its Mode is 18, find the Median using the empirical relation.',
        hint: '3 Median = Mode + 2 Mean.',
        solution: '3 Median = 18 + 2(24) = 18 + 48 = 66 ⇒ Median = 22.',
      },
      {
        id: 'pq-10-math-13-3',
        difficulty: 'challenging',
        question: 'Find the median of: 0–20 (6), 20–40 (8), 40–60 (10), 60–80 (6).',
        hint: 'n = 30, so n/2 = 15. Build cumulative frequencies: 6, 14, 24, 30.',
        solution: 'First cf ≥ 15 is 24 (class 40–60). So l = 40, h = 20, f = 10, cf = 14. Median = 40 + [(15 − 14)/10] × 20 = 40 + 2 = 42.',
      },
    ],
    recap: [
      'Do I check that classes are continuous before computing mode and median?',
      'Do my computed mean, mode, and median lie inside a reasonable range of the dataset?',
    ],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 13 core statistics', status: 'verified-core' },
  },

  '10:mathematics:probability': {
    topicTitle: 'Theoretical Probability & Complementary Events',
    duration: '20 mins',
    description: 'Compute probabilities of equally likely outcomes involving coins, dice, cards, and random draws, and apply P(E) + P(not E) = 1.',
    objectives: [
      'List sample spaces accurately for coins, single/double dice, and a standard 52-card deck.',
      'Calculate P(E) = (Number of outcomes favourable to E) / (Total number of possible outcomes).',
      'Use P(Ē) = 1 − P(E) for "not", "at least one", and complementary questions.',
    ],
    prerequisites: [
      'Simplifying fractions and converting between fractions, decimals, and percentages.',
    ],
    keyFormulasOrConcepts: [
      {
        label: 'Theoretical Probability',
        formulaOrRule: 'P(E) = n(E) / n(S),  with  0 ≤ P(E) ≤ 1',
        note: 'Impossible event: P = 0; Sure event: P = 1.',
      },
      {
        label: 'Complementary Event',
        formulaOrRule: 'P(E) + P(not E) = 1  ⇒  P(not E) = 1 − P(E)',
      },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Standard Sample Spaces to Know Cold',
        content: [
          'Two coins tossed together: {HH, HT, TH, TT} → 4 equally likely outcomes. Notice HT and TH are distinct!',
          'Two dice thrown together: 6 × 6 = 36 ordered pairs (1,1) to (6,6).',
          'Standard 52-card deck: 26 red (13 Hearts, 13 Diamonds) and 26 black (13 Spades, 13 Clubs). Each suit has 13 cards: A, 2–10, and 3 face cards (J, Q, K), making 12 face cards in total.',
        ],
        calloutBox: {
          type: 'warning',
          title: 'Valid range check',
          text: 'A probability can NEVER be negative and can NEVER exceed 1 (e.g., 1.2 or 7/5 is impossible). Always simplify your final fraction.',
        },
      },
    ],
    workedExamples: [
      {
        title: 'Two Dice Sum and Complement',
        problem: 'Two different dice are thrown simultaneously. Find the probability that (i) the sum is 8, and (ii) the sum is NOT 8.',
        steps: [
          'Total equally likely outcomes n(S) = 6 × 6 = 36.',
          'List pairs summing to 8: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2) → 5 outcomes.',
          'P(sum = 8) = 5 / 36.',
          'Using complement: P(sum ≠ 8) = 1 − 5/36 = 31/36.',
        ],
        answerCheck: '5/36 + 31/36 = 36/36 = 1 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Treating HT and TH as one outcome when tossing two coins',
        whyItHappens: 'Ignoring which coin landed Heads and which landed Tails.',
        howToAvoid: 'Write ordered pairs (Coin 1, Coin 2): HH, HT, TH, TT (4 outcomes, not 3).',
      },
      {
        mistake: 'Counting Ace as a face card',
        whyItHappens: 'Assuming all lettered cards are face cards.',
        howToAvoid: 'Only Jack, Queen, and King show faces (3 × 4 = 12 face cards in a 52-card deck).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-math-14-1',
        difficulty: 'basic',
        question: 'A bag contains 3 red balls and 5 black balls. A ball is drawn at random. Find the probability that the ball drawn is (i) red, (ii) not red.',
        hint: 'Total balls = 3 + 5 = 8.',
        solution: 'P(red) = 3/8. P(not red) = 1 − 3/8 = 5/8.',
      },
      {
        id: 'pq-10-math-14-2',
        difficulty: 'intermediate',
        question: 'One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting (i) a red face card, (ii) a queen of diamonds.',
        hint: 'There are 2 red suits (Hearts, Diamonds), each with 3 face cards.',
        solution: '(i) Red face cards = 3 + 3 = 6, so P = 6/52 = 3/26. (ii) There is only 1 queen of diamonds, so P = 1/52.',
      },
      {
        id: 'pq-10-math-14-3',
        difficulty: 'challenging',
        question: 'Two coins are tossed simultaneously. What is the probability of getting at least one head?',
        hint: 'The complement of "at least one head" is "no heads" (TT).',
        solution: 'Sample space = {HH, HT, TH, TT} (4 outcomes). Favourable outcomes = {HH, HT, TH} (3 outcomes), so P = 3/4 (or 1 − 1/4 = 3/4).',
      },
    ],
    recap: [
      'Are all outcomes in my sample space equally likely?',
      'Is 0 ≤ P(E) ≤ 1 and is my final fraction in lowest terms?',
    ],
    verification: { source: 'NCERT Class 10 Mathematics Ch. 14 core probability', status: 'verified-core' },
  },
};
