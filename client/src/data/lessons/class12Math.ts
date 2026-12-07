import type { ChapterLessonMap } from './types';
import type { Topic } from '../../types';

export const CLASS_12_EXISTING_ENRICHMENTS: Record<string, Partial<Topic>> = {
  'top-12-math-1-1': {
    prerequisites: ['Class 11 sets, Cartesian products A × B, domain/range, and vertical/horizontal line intuition.'],
    workedExamples: [
      {
        title: 'Testing Reflexive, Symmetric & Transitive Equivalence + Invertibility',
        problem: 'Check whether R = {(a, b) ∈ Z × Z : a − b is divisible by 3} is an equivalence relation on Z, and find the inverse of f : R → R, f(x) = 4x − 7.',
        steps: [
          'Reflexive: a − a = 0 is divisible by 3 ⇒ (a, a) ∈ R ✓.',
          'Symmetric: if 3 | (a − b), then a − b = 3k ⇒ b − a = 3(−k), so 3 | (b − a) ⇒ (b, a) ∈ R ✓.',
          'Transitive: if 3 | (a − b) and 3 | (b − c), adding gives 3 | (a − c) ⇒ (a, c) ∈ R ✓. Hence R is an equivalence relation.',
          'For f(x) = 4x − 7: f(x₁) = f(x₂) ⇒ x₁ = x₂ (one-one); for any y ∈ R, x = (y + 7)/4 ∈ R gives f(x) = y (onto). Thus f⁻¹(y) = (y + 7)/4.',
        ],
        answerCheck: 'f(f⁻¹(y)) = 4((y + 7)/4) − 7 = y ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Stopping transitivity checks when no counterexample is obvious without proving (a, b), (b, c) ∈ R ⇒ (a, c) ∈ R',
        whyItHappens: 'Checking only a couple of numerical pairs instead of general elements.',
        howToAvoid: 'Write a general algebraic proof for equivalence, or give an explicit counterexample to disprove.',
      },
    ],
    recap: ['Can I verify reflexive/symmetric/transitive proofs and show both one-one and onto before writing f⁻¹?'],
    verification: { source: 'NCERT Class 12 Mathematics Ch. 1 core proofs', status: 'verified-core' },
  },
};

export const CLASS_12_MATH_LESSONS: ChapterLessonMap = {
  '12:mathematics:inverse trigonometric functions': {
    topicTitle: 'Principal Value Branches, Domain Restrictions & Trig Identities',
    duration: '24 mins',
    description: 'Master principal value ranges of inverse trigonometric functions, evaluate exact values respecting quadrants, and simplify expressions via substitution.',
    objectives: [
      'Memorise exact domains and principal value ranges of sin⁻¹ x, cos⁻¹ x, tan⁻¹ x, cosec⁻¹ x, sec⁻¹ x, cot⁻¹ x.',
      'Evaluate sin⁻¹(sin θ) and cos⁻¹(cos θ) safely when θ lies outside the principal branch.',
      'Simplify inverse trigonometric expressions using elementary identities and domain-valid substitutions.',
    ],
    prerequisites: ['Unit-circle signs in all four quadrants and radian measure.'],
    keyFormulasOrConcepts: [
      { label: 'Principal Value Ranges', formulaOrRule: 'sin⁻¹ x ∈ [−π/2, π/2] | cos⁻¹ x ∈ [0, π] | tan⁻¹ x ∈ (−π/2, π/2) | cot⁻¹ x ∈ (0, π)' },
      { label: 'Negative Argument Rules', formulaOrRule: 'sin⁻¹(−x) = −sin⁻¹ x  |  cos⁻¹(−x) = π − cos⁻¹ x  |  tan⁻¹(−x) = −tan⁻¹ x' },
      { label: 'Complementary Identities', formulaOrRule: 'sin⁻¹ x + cos⁻¹ x = π/2  |  tan⁻¹ x + cot⁻¹ x = π/2   (|x| ≤ 1 for sin/cos)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Never Cancel sin⁻¹(sin θ) Blindly!',
        content: [
          'sin⁻¹(sin θ) = θ holds ONLY when θ ∈ [−π/2, π/2]; similarly cos⁻¹(cos θ) = θ holds ONLY when θ ∈ [0, π].',
          'If θ lies outside the principal range, first rewrite sin θ or cos θ using allied angles (π ± α, 2π ± α) until the angle lands inside the principal interval.',
          'Observe negative input split: odd-symmetric (−x → −f(x)) applies to {sin⁻¹, cosec⁻¹, tan⁻¹}; shifted π − f(x) applies to {cos⁻¹, sec⁻¹, cot⁻¹}.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Evaluating sin⁻¹(sin 3π/5) & cos⁻¹(−1/2)',
        problem: 'Find the principal values of (a) cos⁻¹(−1/2) and (b) sin⁻¹(sin(3π/5)).',
        steps: [
          '(a) Since −1/2 < 0, use cos⁻¹(−x) = π − cos⁻¹(x): π − cos⁻¹(1/2) = π − π/3 = 2π/3 ∈ [0, π].',
          '(b) Note 3π/5 > π/2 (outside [−π/2, π/2]), so it does NOT equal 3π/5!',
          'Use sin(3π/5) = sin(π − 2π/5) = sin(2π/5), and 2π/5 ∈ [−π/2, π/2], so sin⁻¹(sin(2π/5)) = 2π/5.',
        ],
        answerCheck: 'cos(2π/3) = −1/2 and 2π/3 ∈ [0, π] ✓; sin(2π/5) = sin(3π/5) and 2π/5 ∈ [−π/2, π/2] ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing sin⁻¹(sin 3π/4) = 3π/4 or cos⁻¹(−x) = −cos⁻¹ x',
        whyItHappens: 'Forgetting restricted principal ranges.',
        howToAvoid: 'Always test whether your angle answer lies in [−π/2, π/2] (sin⁻¹) or [0, π] (cos⁻¹).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-math-2-1',
        difficulty: 'basic',
        question: 'Find the principal value of sin⁻¹(−1/2) + cos⁻¹(−1/2).',
        hint: 'Use sin⁻¹ x + cos⁻¹ x = π/2 or compute each value.',
        solution: '−π/6 + 2π/3 = π/2 (which also matches sin⁻¹(−1/2) + cos⁻¹(−1/2) = π/2 directly).',
      },
      {
        id: 'pq-12-math-2-2',
        difficulty: 'intermediate',
        question: 'Evaluate cos⁻¹(cos(7π/6)).',
        hint: '7π/6 > π; rewrite cos(7π/6) = cos(2π − 5π/6).',
        solution: 'cos(7π/6) = cos(5π/6) and 5π/6 ∈ [0, π], so cos⁻¹(cos(7π/6)) = 5π/6.',
      },
      {
        id: 'pq-12-math-2-3',
        difficulty: 'challenging',
        question: 'Simplify tan⁻¹(cos x / (1 − sin x)) for −3π/2 < x < π/2.',
        hint: 'Use cos x = sin(π/2 − x) or half-angle identities cos²(x/2) − sin²(x/2) and 1 − sin x = (cos(x/2) − sin(x/2))².',
        solution: 'cos x / (1 − sin x) = [cos(x/2) + sin(x/2)] / [cos(x/2) − sin(x/2)] = tan(π/4 + x/2). For −3π/2 < x < π/2, π/4 + x/2 ∈ (−π/2, π/2), so value = π/4 + x/2.',
      },
    ],
    recap: ['Can I verify principal value ranges before returning an answer and handle cos⁻¹(−x) vs sin⁻¹(−x)?'],
    verification: { source: 'NCERT Class 12 Mathematics Ch. 2 inverse trig', status: 'verified-core' },
  },

  '12:mathematics:matrices': {
    topicTitle: 'Matrix Algebra, Transpose, Symmetric & Skew-Symmetric Matrices',
    duration: '24 mins',
    description: 'Perform matrix addition, scalar multiplication, and row-by-column multiplication; identify symmetric/skew-symmetric matrices and express any square matrix uniquely as their sum.',
    objectives: [
      'Check dimension compatibility (m × n times n × p → m × p) and note AB ≠ BA in general.',
      'Apply transpose rules: (AB)ᵀ = Bᵀ Aᵀ and (Aᵀ)ᵀ = A.',
      'Decompose any square matrix A into symmetric ½(A + Aᵀ) and skew-symmetric ½(A − Aᵀ).',
    ],
    prerequisites: ['Linear equations and basic index notation aᵢⱼ.'],
    keyFormulasOrConcepts: [
      { label: 'Multiplication & Transpose', formulaOrRule: '(AB)ᵀ = Bᵀ Aᵀ  (reversal law!)   |   AB ≠ BA in general' },
      { label: 'Symmetry Decomposition', formulaOrRule: 'A = ½(A + Aᵀ) [symmetric] + ½(A − Aᵀ) [skew-symmetric]' },
      { label: 'Skew-Symmetric Diagonal', formulaOrRule: 'If Aᵀ = −A, all main diagonal elements aᵢᵢ = 0.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Matrix Multiplication Nuances & Zero Divisors',
        content: [
          'Two non-zero matrices A and B CAN multiply to give a zero matrix AB = O (unlike real numbers!).',
          'For every skew-symmetric matrix, Aᵀ = −A forces aᵢᵢ = −aᵢᵢ ⇒ 2aᵢᵢ = 0 ⇒ every diagonal entry MUST be zero.',
          'Any square matrix A = P + Q where P = ½(A + Aᵀ) is symmetric and Q = ½(A − Aᵀ) is skew-symmetric; this decomposition is unique.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Symmetric + Skew-Symmetric Decomposition of a 2×2 Matrix',
        problem: 'Express A = [[3, 5], [1, −1]] as the sum of a symmetric and a skew-symmetric matrix.',
        steps: [
          'Aᵀ = [[3, 1], [5, −1]].',
          'P = ½(A + Aᵀ) = ½[[6, 6], [6, −2]] = [[3, 3], [3, −1]] (note Pᵀ = P).',
          'Q = ½(A − Aᵀ) = ½[[0, 4], [−4, 0]] = [[0, 2], [−2, 0]] (note Qᵀ = −Q, zero diagonal).',
        ],
        answerCheck: 'P + Q = [[3+0, 3+2], [3−2, −1+0]] = [[3, 5], [1, −1]] = A ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assuming (AB)ᵀ = Aᵀ Bᵀ or (A + B)² = A² + 2AB + B²',
        whyItHappens: 'Treating matrices like commutative scalars.',
        howToAvoid: 'Always reverse order in transposes/inverses: (AB)ᵀ = Bᵀ Aᵀ; expand (A + B)² = A² + AB + BA + B².',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-math-3-1',
        difficulty: 'basic',
        question: 'If matrix A has order 2 × 3 and matrix B has order 3 × 4, what are the orders of AB and Bᵀ Aᵀ?',
        hint: 'Inner dimensions must match.',
        solution: 'AB has order 2 × 4; Bᵀ (4×3) times Aᵀ (3×2) has order 4 × 2 (matching (AB)ᵀ).',
      },
      {
        id: 'pq-12-math-3-2',
        difficulty: 'intermediate',
        question: 'If A = [[0, 2b, −2], [3, 1, 3], [3a, 3, −1]] is a symmetric matrix, find a and b.',
        hint: 'For symmetric matrices, aᵢⱼ = aⱼᵢ.',
        solution: '2b = 3 ⇒ b = 3/2; 3a = −2 ⇒ a = −2/3.',
      },
      {
        id: 'pq-12-math-3-3',
        difficulty: 'challenging',
        question: 'If A = [[1, 2], [3, 4]], verify whether A² − 5A − 2I = O.',
        hint: 'Compute A² = A·A first, then subtract 5A and 2I.',
        solution: 'A² = [[7, 10], [15, 22]]; 5A = [[5, 10], [15, 20]]; 2I = [[2, 0], [0, 2]]. A² − 5A − 2I = [[0, 0], [0, 0]] = O (yes!).',
      },
    ],
    recap: ['Can I verify multiplication orders, remember reversal rules, and decompose A into symmetric + skew-symmetric?'],
    verification: { source: 'NCERT Class 12 Mathematics Ch. 3 matrices', status: 'verified-core' },
  },

  '12:mathematics:determinants': {
    topicTitle: 'Determinants, Area of Triangle, Adjoint, Inverse & Linear Systems',
    duration: '26 mins',
    description: 'Compute 2×2 and 3×3 determinants, minors/cofactors, adjoints, matrix inverses, triangle area, and solve linear systems X = A⁻¹B.',
    objectives: [
      'Evaluate 2×2 and 3×3 determinants accurately and compute triangle area and collinearity conditions.',
      'Use scaling law |kA| = kⁿ |A| and adjoint determinant |adj A| = |A|ⁿ⁻¹.',
      'Find A⁻¹ = adj(A) / |A| (when |A| ≠ 0) and solve 2×2 and 3×3 systems via X = A⁻¹B.',
    ],
    prerequisites: ['Matrix multiplication and cofactor sign checkerboard (+ − + / − + −).'],
    keyFormulasOrConcepts: [
      { label: 'Determinant Scaling', formulaOrRule: 'For n × n matrix A: |kA| = kⁿ |A|  |  |AB| = |A||B|  |  |adj A| = |A|ⁿ⁻¹' },
      { label: 'Adjoint & Inverse', formulaOrRule: 'A (adj A) = |A| I  ⇒  A⁻¹ = adj(A)/|A|   (exists iff |A| ≠ 0, non-singular)' },
      { label: 'System Consistency', formulaOrRule: '|A| ≠ 0 → unique X = A⁻¹B | |A| = 0 & (adj A)B ≠ O → inconsistent | |A| = 0 & (adj A)B = O → infinite/inconsistent' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Crucial Matrix vs Determinant Distinctions',
        content: [
          'Multiplying matrix A by scalar k multiplies EVERY entry by k, so pulling k out of the determinant of an n × n matrix pulls out kⁿ (one k from each of the n rows!).',
          'For a 2×2 matrix [[a, b], [c, d]], adjoint shortcut: swap diagonal entries (a ↔ d) and negate off-diagonal entries (−b, −c): adj A = [[d, −b], [−c, a]].',
          'Triangle area formula ½ |det| always takes absolute value; conversely, when given area = k square units to find a parameter, use BOTH +k and −k!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Solving a 2×2 System Using Matrix Inverse',
        problem: 'Solve 2x + 5y = 1 and 3x + 2y = 7 using matrix method.',
        steps: [
          'Write AX = B with A = [[2, 5], [3, 2]], X = [[x], [y]], B = [[1], [7]].',
          '|A| = 2(2) − 5(3) = 4 − 15 = −11 ≠ 0 (unique solution exists).',
          'adj A = [[2, −5], [−3, 2]], so A⁻¹ = (−1/11)[[2, −5], [−3, 2]].',
          'X = (−1/11)[[2, −5], [−3, 2]][[1], [7]] = (−1/11)[[2 − 35], [−3 + 14]] = (−1/11)[[−33], [11]] = [[3], [−1]].',
        ],
        answerCheck: '2(3) + 5(−1) = 1 ✓ and 3(3) + 2(−1) = 7 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to transpose the cofactor matrix when forming adj(A)',
        whyItHappens: 'Directly replacing entries by cofactors without transposing.',
        howToAvoid: 'Write adj(A) = Cᵀ explicitly: rows of cofactors become columns of adj(A)!',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-math-4-1',
        difficulty: 'basic',
        question: 'If A is a 3 × 3 matrix with |A| = 4, find the values of |2A| and |adj A|.',
        hint: 'Use |kA| = k³|A| and |adj A| = |A|² for n = 3.',
        solution: '|2A| = 2³(4) = 8 × 4 = 32; |adj A| = 4^(3−1) = 4² = 16.',
      },
      {
        id: 'pq-12-math-4-2',
        difficulty: 'intermediate',
        question: 'Find values of k if the area of the triangle with vertices (k, 0), (4, 0), and (0, 2) is 4 square units.',
        hint: 'Set ½ det = ±4 so both signed areas are covered.',
        solution: '½ |k(0−2) − 0 + 1(8−0)| = 4 ⇒ |−2k + 8| = 8 ⇒ −2k + 8 = ±8 ⇒ k = 0 or k = 8.',
      },
      {
        id: 'pq-12-math-4-3',
        difficulty: 'challenging',
        question: 'Find A⁻¹ for A = [[3, 1], [5, 2]] and verify A·A⁻¹ = I.',
        hint: '|A| = 6 − 5 = 1; use 2×2 adjoint shortcut.',
        solution: '|A| = 1, adj A = [[2, −1], [−5, 3]] ⇒ A⁻¹ = [[2, −1], [−5, 3]]. Check: [[3,1],[5,2]][[2,−1],[−5,3]] = [[1,0],[0,1]].',
      },
    ],
    recap: ['Can I compute |kA|, find adj(A) = Cᵀ, keep ±area when solving for coordinates, and solve X = A⁻¹B?'],
    verification: { source: 'NCERT Class 12 Mathematics Ch. 4 determinants', status: 'verified-core' },
  },

  '12:mathematics:continuity and differentiability': {
    topicTitle: 'Continuity, Differentiability, Chain Rule, Logarithmic & Parametric Derivatives',
    duration: '28 mins',
    description: 'Test continuity via LHL = RHL = f(c), differentiate composite/implicit/inverse trig functions, apply logarithmic differentiation for u(x)^v(x), and compute dy/dx and d²y/dx² parametrically.',
    objectives: [
      'Check continuity at boundary points and understand differentiability implies continuity (converse false, e.g. |x| at 0).',
      'Apply chain rule, implicit differentiation, and logarithmic differentiation for variable powers f(x)^g(x).',
      'Compute first and second derivatives for parametric curves x(t), y(t).',
    ],
    prerequisites: ['Class 11 limits and standard derivatives (trig, eˣ, ln x, xⁿ).'],
    keyFormulasOrConcepts: [
      { label: 'Inverse Trig Derivatives', formulaOrRule: 'd/dx(sin⁻¹ x) = 1/√(1−x²)  |  d/dx(tan⁻¹ x) = 1/(1+x²)  |  d/dx(sec⁻¹ x) = 1/(|x|√(x²−1))' },
      { label: 'Parametric Second Derivative', formulaOrRule: 'dy/dx = (dy/dt)/(dx/dt)  |  d²y/dx² = [d/dt(dy/dx)] / (dx/dt)   (NOT (d²y/dt²)/(d²x/dt²)!)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Critical Traps in Continuity & Parametric Calculus',
        content: [
          'Continuity at x = c requires THREE finite, equal numbers: lim(x→c⁻) f(x) = lim(x→c⁺) f(x) = f(c).',
          'For variable-base-and-exponent functions like y = x^(sin x), NEVER use the power rule n·x^(n−1) or exponential rule aˣ ln a! Take ln y = sin x · ln x first, then differentiate implicitly.',
          'For parametric second derivatives, differentiate dy/dx with respect to t AND divide again by dx/dt by the chain rule: d²y/dx² = d(dy/dx)/dt · (dt/dx).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Logarithmic Differentiation of y = (sin x)^x',
        problem: 'Find dy/dx for y = (sin x)^x (0 < x < π).',
        steps: [
          'Take natural logarithm on both sides: ln y = x · ln(sin x).',
          'Differentiate both sides w.r.t. x using product and chain rules: (1/y)(dy/dx) = 1·ln(sin x) + x · (cos x / sin x) = ln(sin x) + x cot x.',
          'Multiply by y = (sin x)^x: dy/dx = (sin x)^x [ln(sin x) + x cot x].',
        ],
        answerCheck: 'Handles both variable base and variable exponent via product rule on ln y ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Computing parametric d²y/dx² as (d²y/dt²) / (d²x/dt²)',
        whyItHappens: 'Forgetting the chain rule factor 1/(dx/dt).',
        howToAvoid: 'Always write d²y/dx² = [d/dt(dy/dx)] ÷ (dx/dt).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-math-5-1',
        difficulty: 'basic',
        question: 'Find k so that f(x) = { kx + 1 if x ≤ 5; 3x − 5 if x > 5 } is continuous at x = 5.',
        hint: 'Set LHL = f(5) = RHL at x = 5.',
        solution: 'LHL = f(5) = 5k + 1; RHL = 3(5) − 5 = 10 ⇒ 5k + 1 = 10 ⇒ k = 9/5.',
      },
      {
        id: 'pq-12-math-5-2',
        difficulty: 'intermediate',
        question: 'Find dy/dx if x² + xy + y² = 100.',
        hint: 'Differentiate implicitly keeping dy/dx from y terms.',
        solution: '2x + (y + x dy/dx) + 2y dy/dx = 0 ⇒ (x + 2y) dy/dx = −(2x + y) ⇒ dy/dx = −(2x + y)/(x + 2y).',
      },
      {
        id: 'pq-12-math-5-3',
        difficulty: 'challenging',
        question: 'If x = a t² and y = 2at, find dy/dx and d²y/dx² at t = 1.',
        hint: 'Compute dy/dx first as 1/t, then differentiate 1/t w.r.t. t and divide by dx/dt = 2at.',
        solution: 'dy/dx = (2a)/(2at) = 1/t (at t=1: 1). d²y/dx² = (−1/t²) / (2at) = −1/(2at³) (at t=1: −1/(2a)).',
      },
    ],
    recap: ['Can I check LHL = RHL = f(c), apply ln differentiation to u^v, and divide by dx/dt for parametric d²y/dx²?'],
    verification: { source: 'NCERT Class 12 Mathematics Ch. 5 calculus', status: 'verified-core' },
  },

  '12:mathematics:applications of derivatives': {
    topicTitle: 'Rates of Change, Increasing/Decreasing Intervals & Maxima/Minima',
    duration: '26 mins',
    description: 'Solve related rates, locate strict monotonicity intervals using f′(x) signs, and apply first/second derivative tests to geometric optimisation problems.',
    objectives: [
      'Solve related-rates problems using chain rule dQ/dt = (dQ/dx)(dx/dt).',
      'Determine intervals where a function is strictly increasing (f′ > 0) or decreasing (f′ < 0).',
      'Find local and absolute extrema using First and Second Derivative Tests and closed-interval endpoint checks.',
    ],
    prerequisites: ['Derivatives, factoring polynomials, and mensuration formulas (cone, cylinder, sphere).'],
    keyFormulasOrConcepts: [
      { label: 'Monotonicity', formulaOrRule: 'f′(x) > 0 ⇒ strictly increasing  |  f′(x) < 0 ⇒ strictly decreasing' },
      { label: 'Second Derivative Test', formulaOrRule: 'At f′(c) = 0: f″(c) < 0 ⇒ local maximum  |  f″(c) > 0 ⇒ local minimum' },
      { label: 'Absolute Extrema on [a, b]', formulaOrRule: 'Evaluate f at ALL critical points in (a, b) AND at endpoints a and b.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Sign-Chart Method & Optimisation Workflow',
        content: [
          'To test monotonicity: find f′(x), solve f′(x) = 0 (and points where f′ is undefined) to split the domain into open sub-intervals, and test f′(x) sign on each sub-interval.',
          'For word problems (max volume/min surface area): express the target quantity in ONE variable using the given constraint, find d/dx = 0, verify the extremum sign with d²/dx², and compute the requested dimension or value.',
          'Always recheck closed endpoints a and b for absolute maximum/minimum on [a, b]!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Related Rate of Area Expansion & Optimisation',
        problem: 'Find two positive numbers whose sum is 16 and the sum of whose cubes is minimum.',
        steps: [
          'Let numbers be x and 16 − x (0 < x < 16). Target S(x) = x³ + (16 − x)³.',
          'S′(x) = 3x² − 3(16 − x)² = 3[x² − (256 − 32x + x²)] = 3(32x − 256) = 96(x − 8).',
          'Set S′(x) = 0 ⇒ x = 8. Second derivative S″(x) = 96 > 0 ⇒ minimum at x = 8!',
          'Hence numbers are 8 and 16 − 8 = 8.',
        ],
        answerCheck: 'S(8) = 512 + 512 = 1024; compare x = 6, 10: 216 + 1000 = 1216 > 1024 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting endpoints [a, b] when finding absolute max/min on a closed interval',
        whyItHappens: 'Evaluating only stationary points where f′(x) = 0.',
        howToAvoid: 'Compare f(c) for all critical points c with f(a) and f(b) every time.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-math-6-1',
        difficulty: 'basic',
        question: 'The radius of a circle is increasing uniformly at 3 cm/s. Find the rate at which its area is increasing when r = 10 cm.',
        hint: 'A = πr² ⇒ dA/dt = 2πr (dr/dt).',
        solution: 'dA/dt = 2π(10)(3) = 60π cm²/s.',
      },
      {
        id: 'pq-12-math-6-2',
        difficulty: 'intermediate',
        question: 'Find the intervals on which f(x) = x² − 4x + 6 is strictly increasing and strictly decreasing.',
        hint: 'Find f′(x) = 2x − 4.',
        solution: 'f′(x) = 2(x − 2). Strictly decreasing on (−∞, 2) and strictly increasing on (2, ∞).',
      },
      {
        id: 'pq-12-math-6-3',
        difficulty: 'challenging',
        question: 'Find the absolute maximum and minimum values of f(x) = x³ − 3x on [0, 3].',
        hint: 'Find critical point in (0, 3) from f′(x) = 0, then check x = 0, 1, 3.',
        solution: 'f′(x) = 3(x² − 1) = 0 ⇒ x = 1 in (0, 3). Values: f(0) = 0, f(1) = −2, f(3) = 18. Absolute max = 18 (at x=3), absolute min = −2 (at x=1).',
      },
    ],
    recap: ['Can I set up related rates, classify monotonicity intervals, and verify maxima/minima with f″(c)?'],
    verification: { source: 'NCERT Class 12 Mathematics Ch. 6 applications of derivatives', status: 'verified-core' },
  },

  '12:mathematics:integrals': {
    topicTitle: 'Indefinite Integration Techniques & Definite Integral Properties',
    duration: '30 mins',
    description: 'Integrate via substitution, partial fractions, and integration by parts (ILATE); evaluate definite integrals using symmetry and King’s property.',
    objectives: [
      'Apply standard integrals, linear/trig substitution, and special quadratic denominators (x² ± a², a² − x²).',
      'Choose u and v via ILATE for integration by parts and apply partial fractions for proper rational functions.',
      'Use definite integral properties (King’s property ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx, even/odd symmetry on [−a, a]).',
    ],
    prerequisites: ['Derivatives of algebraic, trig, inverse trig, exponential, and log functions.'],
    keyFormulasOrConcepts: [
      { label: 'By Parts & eˣ Shortcut', formulaOrRule: '∫ u v dx = u ∫ v dx − ∫ (u′ ∫ v dx) dx  |  ∫ eˣ[f(x) + f′(x)] dx = eˣ f(x) + C' },
      { label: 'King’s & Odd/Even Properties', formulaOrRule: '∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx  |  On [−a, a]: odd f ⇒ 0; even f ⇒ 2∫₀ᵃ f(x) dx' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Partial Fractions Checklist & King’s Property Trick',
        content: [
          'Before decomposing P(x)/Q(x) into partial fractions, ALWAYS check degree(P) < degree(Q); if not, perform polynomial long division FIRST!',
          'King’s property I = ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx works wonders when adding I + I simplifies denominators (classic: ∫₀^{π/2} sin x / (sin x + cos x) dx ⇒ 2I = ∫₀^{π/2} 1 dx ⇒ I = π/4).',
          'For indefinite integrals, never drop the constant of integration + C; differentiate your answer back to verify!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Evaluating ∫₀^{π/2} √sin x / (√sin x + √cos x) dx via King’s Property',
        problem: 'Evaluate I = ∫₀^{π/2} [√sin x / (√sin x + √cos x)] dx.',
        steps: [
          'Apply ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx with a = π/2: sin(π/2 − x) = cos x, cos(π/2 − x) = sin x.',
          'So I = ∫₀^{π/2} [√cos x / (√cos x + √sin x)] dx.',
          'Add both forms: 2I = ∫₀^{π/2} [(√sin x + √cos x) / (√sin x + √cos x)] dx = ∫₀^{π/2} 1 dx = π/2.',
          'Therefore I = π/4.',
        ],
        answerCheck: 'Integrand lies strictly between 0 and 1 on [0, π/2] with symmetric mean 1/2 ⇒ ½(π/2) = π/4 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Applying partial fractions directly to an improper fraction like x²/(x² − 1)',
        whyItHappens: 'Skipping the degree check.',
        howToAvoid: 'Divide first: x²/(x² − 1) = 1 + 1/(x² − 1), then use partial fractions on 1/(x² − 1).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-math-7-1',
        difficulty: 'basic',
        question: 'Evaluate ∫ (2x) / (1 + x²) dx.',
        hint: 'Substitute u = 1 + x² so du = 2x dx.',
        solution: 'ln(1 + x²) + C.',
      },
      {
        id: 'pq-12-math-7-2',
        difficulty: 'intermediate',
        question: 'Evaluate ∫ x eˣ dx using integration by parts.',
        hint: 'Take u = x (algebraic) and dv = eˣ dx (exponential) via ILATE.',
        solution: 'x eˣ − ∫ 1·eˣ dx = eˣ(x − 1) + C.',
      },
      {
        id: 'pq-12-math-7-3',
        difficulty: 'challenging',
        question: 'Evaluate ∫₋₁¹ sin⁵ x cos⁴ x dx.',
        hint: 'Check whether f(−x) = −f(x) (odd function) on symmetric interval [−1, 1].',
        solution: 'Since sin⁵(−x) cos⁴(−x) = −sin⁵ x cos⁴ x, the integrand is odd on [−1, 1], so the integral equals 0.',
      },
    ],
    recap: ['Can I recognise u-substitution, integration by parts, improper partial-fraction division, and King’s property?'],
    verification: { source: 'NCERT Class 12 Mathematics Ch. 7 integrals', status: 'verified-core' },
  },

  '12:mathematics:applications of integrals': {
    topicTitle: 'Area Under Simple Curves (Lines, Circles, Parabolas & Ellipses)',
    duration: '22 mins',
    description: 'Sketch curves cleanly, determine intersection limits, and compute bounded areas using vertical (dx) or horizontal (dy) definite integral strips.',
    objectives: [
      'Sketch standard parabolas, circles, ellipses, and lines to identify bounded regions accurately.',
      'Choose vertical strips ∫ y dx or horizontal strips ∫ x dy based on symmetry and curve orientation.',
      'Handle symmetry multipliers (e.g., 4× first quadrant for a circle/ellipse) cleanly.',
    ],
    prerequisites: ['Conic section equations and Fundamental Theorem of Calculus.'],
    keyFormulasOrConcepts: [
      { label: 'Area Formula', formulaOrRule: 'Vertical strip: A = ∫ₐᵇ |y| dx  |  Horizontal strip: A = ∫_c^d |x| dy' },
      { label: 'Key Standard Integral', formulaOrRule: '∫ √(a² − x²) dx = (x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a) + C' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Standard Areas & Strip Selection Strategy',
        content: [
          'Always draw a rough labelled sketch before writing any integral so you never miss negative y regions or wrong intersection bounds.',
          'Use ∫₀ᵃ √(a² − x²) dx = πa²/4 (circle x² + y² = a²) and factor b/a for an ellipse x²/a² + y²/b² = 1 to confirm total areas πa² and πab.',
          'Where two curves enclose a region, integrate (upper − lower) dx or (right − left) dy over their intersection points.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Area Enclosed by Ellipse x²/a² + y²/b² = 1',
        problem: 'Using integration, find the area bounded by the ellipse x²/9 + y²/4 = 1.',
        steps: [
          'Here a = 3, b = 2. By symmetry across both axes, total area A = 4 × (Area in First Quadrant).',
          'In Q1, y = (2/3)√(9 − x²) from x = 0 to x = 3.',
          'A = 4 × (2/3) ∫₀³ √(3² − x²) dx = (8/3) × [(x/2)√(9−x²) + (9/2)sin⁻¹(x/3)]₀³.',
          'Evaluate at limits: (8/3) × [(0 + (9/2)(π/2)) − 0] = (8/3)(9π/4) = 6π sq. units.',
        ],
        answerCheck: 'Matches geometric ellipse formula πab = π(3)(2) = 6π ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to double or quadruple quadrant area when using symmetry',
        whyItHappens: 'Integrating only from 0 to a for a full symmetric figure.',
        howToAvoid: 'Write "Total Area = 4 × (First Quadrant Area)" clearly at Step 1.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-math-8-1',
        difficulty: 'basic',
        question: 'Find the area bounded by y = 2x, the x-axis, x = 1, and x = 4.',
        hint: 'Compute ∫₁⁴ 2x dx and cross-check with trapezoid area.',
        solution: '[x²]₁⁴ = 16 − 1 = 15 sq. units.',
      },
      {
        id: 'pq-12-math-8-2',
        difficulty: 'intermediate',
        question: 'Find the area of the region bounded by parabola y² = 4x, the x-axis (first quadrant), and line x = 4.',
        hint: 'Integrate y = 2√x from 0 to 4.',
        solution: '∫₀⁴ 2x^(1/2) dx = 2 × (2/3)[x^(3/2)]₀⁴ = (4/3)(8) = 32/3 sq. units.',
      },
      {
        id: 'pq-12-math-8-3',
        difficulty: 'challenging',
        question: 'Find the area enclosed by the circle x² + y² = 16 using definite integration.',
        hint: '4 × ∫₀⁴ √(16 − x²) dx.',
        solution: '4 × [(x/2)√(16−x²) + 8 sin⁻¹(x/4)]₀⁴ = 4 × [8(π/2)] = 16π sq. units.',
      },
    ],
    recap: ['Can I sketch intersection bounds cleanly and evaluate √(a² − x²) areas without dropping symmetry factors?'],
    verification: { source: 'NCERT Class 12 Mathematics Ch. 8 applications of integrals', status: 'verified-core' },
  },

  '12:mathematics:differential equations': {
    topicTitle: 'Order & Degree, Variable Separable, Homogeneous & Linear ODEs',
    duration: '26 mins',
    description: 'Determine order and degree of differential equations and solve first-order ODEs by variable separation, homogeneous substitution y = vx, and integrating factors.',
    objectives: [
      'Find the order (highest derivative) and degree (highest power of highest derivative when polynomial in derivatives).',
      'Distinguish general solutions (with arbitrary constants = order) from particular solutions.',
      'Solve dy/dx + Py = Q using integrating factor IF = e^{∫ P dx}.',
    ],
    prerequisites: ['Indefinite integration and laws of exponents/logarithms.'],
    keyFormulasOrConcepts: [
      { label: 'Order vs Degree', formulaOrRule: 'Order = highest derivative order | Degree = its exponent AFTER clearing radicals & fractions (undefined if transcendental like sin(dy/dx))' },
      { label: 'First-Order Linear ODE', formulaOrRule: 'dy/dx + Py = Q  ⇒  IF = e^{∫ P dx}  ⇒  y · IF = ∫ (Q · IF) dx + C' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Selecting the Right Method for First-Order ODEs',
        content: [
          'Step 1 — Check Variable Separable: can you move all y terms to dy and all x terms to dx?',
          'Step 2 — Check Homogeneous: does replacing x → λx, y → λy leave dy/dx = F(y/x) unchanged (same total degree)? If so, set y = vx, so dy/dx = v + x dv/dx.',
          'Step 3 — Check Linear: arrange into dy/dx + P(x)y = Q(x) (or dx/dy + P(y)x = Q(y)), compute IF = e^{∫ P dx}, and simplify e^{ln f(x)} = f(x)!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Solving Linear ODE dy/dx + y/x = x²',
        problem: 'Find the general solution of dy/dx + (1/x)y = x² (x > 0).',
        steps: [
          'Compare with dy/dx + Py = Q: P = 1/x, Q = x².',
          'Integrating Factor IF = e^{∫ (1/x) dx} = e^{ln x} = x.',
          'Multiply equation by IF and integrate: y·x = ∫ x² · x dx = ∫ x³ dx = x⁴/4 + C.',
          'Divide by x: y = x³/4 + C/x.',
        ],
        answerCheck: 'y′ = (3/4)x² − C/x²; y′ + y/x = (3/4)x² − C/x² + (1/4)x² + C/x² = x² ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assigning a degree to sin(y′) + y = 0 or keeping fractional powers like √(1 + (y′)²)',
        whyItHappens: 'Looking only at powers without checking polynomial form.',
        howToAvoid: 'Clear radicals first to find degree; if a derivative sits inside sin, cos, e^( ), or ln( ), degree is NOT defined.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-math-9-1',
        difficulty: 'basic',
        question: 'State the order and degree of (d²y/dx²)³ + (dy/dx)² + sin(dy/dx) = 0.',
        hint: 'Check whether the ODE is a polynomial in derivatives.',
        solution: 'Order = 2 (highest derivative is d²y/dx²); Degree is NOT defined because of sin(dy/dx).',
      },
      {
        id: 'pq-12-math-9-2',
        difficulty: 'intermediate',
        question: 'Solve the variable-separable ODE: dy/dx = y / x (x > 0, y > 0), given y(1) = 2.',
        hint: 'Integrate dy/y = dx/x.',
        solution: 'ln y = ln x + ln C ⇒ y = Cx. Using y(1) = 2 ⇒ C = 2, so y = 2x.',
      },
      {
        id: 'pq-12-math-9-3',
        difficulty: 'challenging',
        question: 'Solve dy/dx + y = e⁻ˣ using an integrating factor.',
        hint: 'P = 1 ⇒ IF = eˣ.',
        solution: 'IF = eˣ ⇒ y eˣ = ∫ e⁻ˣ · eˣ dx = ∫ 1 dx = x + C ⇒ y = (x + C)e⁻ˣ.',
      },
    ],
    recap: ['Can I check order/degree safely, substitute y = vx for homogeneous ODEs, and apply IF = e^{∫ P dx}?'],
    verification: { source: 'NCERT Class 12 Mathematics Ch. 9 differential equations', status: 'verified-core' },
  },

  '12:mathematics:vector algebra': {
    topicTitle: 'Position Vectors, Section Formula, Dot Product & Cross Product',
    duration: '24 mins',
    description: 'Compute unit vectors and direction cosines, evaluate scalar (dot) projections and angles, and apply vector (cross) products for perpendicularity and triangle/parallelogram area.',
    objectives: [
      'Find unit vector â = a/|a| and vector joining two points AB = B − A.',
      'Use dot product a·b = |a||b| cos θ for angles, orthogonality (a·b = 0), and scalar projection of a on b.',
      'Use cross product |a × b| = |a||b| sin θ to find normal unit vectors and triangle/parallelogram areas.',
    ],
    prerequisites: ['3D Cartesian coordinates (x, y, z) and 3×3 determinants.'],
    keyFormulasOrConcepts: [
      { label: 'Dot & Projection', formulaOrRule: 'a·b = a₁b₁ + a₂b₂ + a₃b₃  |  Projection of a on b = (a·b)/|b|' },
      { label: 'Cross Product & Area', formulaOrRule: 'Parallelogram area = |a × b|  |  Triangle area = ½|a × b|  (with diagonals d₁, d₂: ½|d₁ × d₂|)' },
      { label: 'Direction Cosines', formulaOrRule: 'l² + m² + n² = 1  where l = a₁/|a|, m = a₂/|a|, n = a₃/|a|' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Dot vs Cross Product Traps & Area Shortcut',
        content: [
          'Dot product is commutative (a·b = b·a) and outputs a SCALAR; cross product is anti-commutative (a × b = −b × a) and outputs a VECTOR perpendicular to both a and b.',
          'Lagrange identity connects them: |a × b|² + (a·b)² = |a|²|b|².',
          'Careful with area formulas: if adjacent sides are a and b, parallelogram area is |a × b|; if DIAGONALS are d₁ and d₂, parallelogram area has a ½ factor: ½|d₁ × d₂|.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Projection & Unit Vector Perpendicular to Two Vectors',
        problem: 'Given a = î + ĵ + k̂ and b = î − ĵ + 0k̂, find (a) the scalar projection of a on b, and (b) the area of the triangle with adjacent sides a and b.',
        steps: [
          'a·b = 1(1) + 1(−1) + 1(0) = 0 (actually perpendicular!), |b| = √(1² + (−1)²) = √2.',
          'Projection of a on b = 0 / √2 = 0.',
          'a × b = det[[î, ĵ, k̂], [1, 1, 1], [1, −1, 0]] = î(0 − (−1)) − ĵ(0 − 1) + k̂(−1 − 1) = î + ĵ − 2k̂.',
          'Triangle area = ½|a × b| = ½√(1² + 1² + (−2)²) = ½√6 sq. units.',
        ],
        answerCheck: '|a × b|² + (a·b)² = 6 + 0 = 6 = |a|²|b|² = (3)(2) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing projection of a ON b with projection of b ON a',
        whyItHappens: 'Putting the wrong magnitude in the denominator.',
        howToAvoid: 'Divide a·b by the magnitude of the vector you project ONTO ("on b" ⇒ divide by |b|).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-math-10-1',
        difficulty: 'basic',
        question: 'Find the unit vector in the direction of a = 2î − 3ĵ + 6k̂.',
        hint: '|a| = √(4 + 9 + 36) = 7.',
        solution: 'â = (2/7)î − (3/7)ĵ + (6/7)k̂.',
      },
      {
        id: 'pq-12-math-10-2',
        difficulty: 'intermediate',
        question: 'Find λ if a = 2î + λĵ + k̂ and b = î − 2ĵ + 3k̂ are perpendicular.',
        hint: 'Set a·b = 0.',
        solution: '2(1) + λ(−2) + 1(3) = 0 ⇒ 5 − 2λ = 0 ⇒ λ = 5/2.',
      },
      {
        id: 'pq-12-math-10-3',
        difficulty: 'challenging',
        question: 'If |a| = 3, |b| = 4, and |a + b| = 5, find |a − b|.',
        hint: 'Notice 3² + 4² = 5² ⇒ a·b = 0, or use |a+b|² + |a−b|² = 2(|a|² + |b|²).',
        solution: '25 + |a − b|² = 2(9 + 16) = 50 ⇒ |a − b|² = 25 ⇒ |a − b| = 5.',
      },
    ],
    recap: ['Can I divide by the right magnitude for projections and distinguish adjacent-side vs diagonal parallelogram area?'],
    verification: { source: 'NCERT Class 12 Mathematics Ch. 10 vector algebra', status: 'verified-core' },
  },

  '12:mathematics:three-dimensional geometry': {
    topicTitle: 'Direction Cosines/Ratios, Line Equations & Shortest Distance Between Skew Lines',
    duration: '26 mins',
    description: 'Write vector and Cartesian forms of lines in 3D, find angles between lines, and compute shortest distance between skew and parallel lines.',
    objectives: [
      'Convert seamlessly between vector line r = a + λb and Cartesian (x − x₁)/a₁ = (y − y₁)/a₂ = (z − z₁)/a₃.',
      'Calculate the angle cos θ = |b₁·b₂| / (|b₁||b₂|) between two 3D lines.',
      'Compute shortest distance between skew lines via |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂| and parallel lines via |b × (a₂ − a₁)| / |b|.',
    ],
    prerequisites: ['Dot and cross products in 3D space.'],
    keyFormulasOrConcepts: [
      { label: 'Line Equations', formulaOrRule: 'Vector: r = a + λb  |  Cartesian: (x − x₁)/l = (y − y₁)/m = (z − z₁)/n' },
      { label: 'Skew vs Parallel Distance', formulaOrRule: 'Skew: d = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|  |  Parallel (b₁ ∥ b₂): d = |b × (a₂ − a₁)| / |b|' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Reading Cartesian Line Equations & Choosing Skew vs Parallel Formula',
        content: [
          'Before reading direction ratios from a Cartesian line, ensure coefficients of x, y, and z are ALL +1! For example, rewrite (2x − 4)/6 as (x − 2)/3 and (1 − y)/2 as (y − 1)/(−2).',
          'Before applying the skew-line distance formula, check whether b₁ and b₂ are proportional (b₁ × b₂ = 0); if they are parallel, the skew formula gives 0/0, so you MUST switch to the parallel-line formula |b × (a₂ − a₁)| / |b|.',
          'If skew shortest distance equals zero, the two lines intersect in 3D space.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Shortest Distance Between Two Skew Lines',
        problem: 'Find the shortest distance between r = (î + ĵ) + λ(2î − ĵ + k̂) and r = (2î + ĵ − k̂) + μ(3î − 5ĵ + 2k̂).',
        steps: [
          'a₂ − a₁ = (2−1)î + (1−1)ĵ + (−1−0)k̂ = î − k̂.',
          'b₁ × b₂ = det[[î, ĵ, k̂], [2, −1, 1], [3, −5, 2]] = î(−2 + 5) − ĵ(4 − 3) + k̂(−10 + 3) = 3î − ĵ − 7k̂.',
          '|b₁ × b₂| = √(9 + 1 + 49) = √59.',
          '|(a₂ − a₁)·(b₁ × b₂)| = |1(3) + 0(−1) + (−1)(−7)| = |3 + 7| = 10 ⇒ d = 10 / √59 units.',
        ],
        answerCheck: 'Non-zero scalar triple product confirms lines are skew and do not intersect ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Reading direction ratios directly when Cartesian terms read (1 − y)/2 or (2z + 6)/4',
        whyItHappens: 'Forgetting standard form requires +1·x, +1·y, +1·z in numerators.',
        howToAvoid: 'Factor out coefficients so every numerator looks like (variable − coordinate).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-math-11-1',
        difficulty: 'basic',
        question: 'Write the direction ratios and vector equation of the line (x − 5)/3 = (y + 4)/7 = (z − 6)/2.',
        hint: 'Extract point (5, −4, 6) and direction (3, 7, 2).',
        solution: 'Direction ratios: (3, 7, 2); Vector form: r = (5î − 4ĵ + 6k̂) + λ(3î + 7ĵ + 2k̂).',
      },
      {
        id: 'pq-12-math-11-2',
        difficulty: 'intermediate',
        question: 'If a line makes equal positive angles with the x, y, and z axes, find its direction cosines.',
        hint: 'Use l = m = n > 0 and l² + m² + n² = 1.',
        solution: '3l² = 1 ⇒ l = m = n = ±1/√3; for acute positive angles: (1/√3, 1/√3, 1/√3).',
      },
      {
        id: 'pq-12-math-11-3',
        difficulty: 'challenging',
        question: 'Find the angle between the lines (x − 1)/2 = (2 − y)/3 = z/6 and (x + 2)/1 = y/2 = (z − 1)/2.',
        hint: 'Rewrite (2 − y)/3 as (y − 2)/(−3) first! Then compute cos θ.',
        solution: 'Directions: b₁ = (2, −3, 6) (|b₁|=7) and b₂ = (1, 2, 2) (|b₂|=3). |b₁·b₂| = |2 − 6 + 12| = 8 ⇒ θ = cos⁻¹(8/21).',
      },
    ],
    recap: ['Can I normalise (a − y) terms before reading direction ratios and pick skew vs parallel formulas correctly?'],
    verification: { source: 'NCERT Class 12 Mathematics Ch. 11 3D geometry', status: 'verified-core' },
  },

  '12:mathematics:linear programming': {
    topicTitle: 'Feasible Region, Corner Point Theorem & Bounded/Unbounded Optimisation',
    duration: '22 mins',
    description: 'Graph systems of linear inequalities to identify the convex feasible region and apply the Corner Point Method to maximise or minimise objective Z = ax + by.',
    objectives: [
      'Plot linear constraint boundaries accurately and shade feasible half-planes using test points like (0, 0).',
      'Locate all corner points (vertices) of the feasible polygon by solving boundary intersections.',
      'Apply the Corner Point Theorem cleanly for both bounded and unbounded feasible regions.',
    ],
    prerequisites: ['Graphing straight lines and solving 2×2 simultaneous equations.'],
    keyFormulasOrConcepts: [
      { label: 'LPP Formulation', formulaOrRule: 'Maximise/Minimise Z = ax + by  subject to  constraints  &  x ≥ 0, y ≥ 0' },
      { label: 'Unbounded Check', formulaOrRule: 'Maximising Z on unbounded region: test whether open half-plane ax + by > M intersects feasible region; if YES, no maximum exists!' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Bounded vs Unbounded Corner Point Verification',
        content: [
          'For a BOUNDED feasible polygon, an optimal Z value ALWAYS exists and occurs at one (or an edge joining two) of its corner points.',
          'For an UNBOUNDED feasible region, finding the smallest Z_min or largest Z_max among corners is NOT automatically valid—you must plot the open half-plane ax + by > M (for max) or ax + by < m (for min): ONLY if it has NO point in common with the feasible region is M (or m) truly optimal!',
          'If two adjacent corner points tie for the optimal Z value, every point along the line segment joining them gives the same optimal Z (infinitely many optimal solutions).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Solving a Bounded Two-Variable LPP Graphically',
        problem: 'Maximise Z = 3x + 4y subject to x + y ≤ 4, x ≥ 0, y ≥ 0.',
        steps: [
          'Boundary line x + y = 4 passes through (4, 0) and (0, 4); test (0, 0): 0 ≤ 4 (true) → bounded triangle in Q1.',
          'Corner points: O(0, 0), A(4, 0), B(0, 4).',
          'Evaluate Z = 3x + 4y: at O → 0; at A → 3(4) + 0 = 12; at B → 0 + 4(4) = 16.',
          'Since region is bounded, Maximum Z = 16 occurs at (0, 4).',
        ],
        answerCheck: 'Feasible check at (0, 4): 0 + 4 ≤ 4, x ≥ 0, y ≥ 0 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Claiming a maximum exists at a corner point on an unbounded feasible region without testing ax + by > M',
        whyItHappens: 'Treating unbounded regions identically to bounded polygons.',
        howToAvoid: 'Always draw/check the dashed open half-plane Z > M (or Z < m) whenever the feasible region is open.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-math-12-1',
        difficulty: 'basic',
        question: 'Find the corner points of the feasible region defined by x + 2y ≤ 8, x ≥ 0, y ≥ 0.',
        hint: 'Find x- and y-intercepts of x + 2y = 8 along with origin.',
        solution: '(0, 0), (8, 0), and (0, 4).',
      },
      {
        id: 'pq-12-math-12-2',
        difficulty: 'intermediate',
        question: 'Minimise Z = 200x + 500y subject to x + 2y ≥ 10, 3x + 4y ≤ 24, x ≥ 0, y ≥ 0.',
        hint: 'Find vertices by intersecting x+2y=10 and 3x+4y=24 alongside axes intercepts.',
        solution: 'Intersection of x+2y=10 and 3x+4y=24 is (4, 3). Feasible triangle corners: (0, 5), (0, 6), (4, 3). Values of Z: at (0,5)→2500; at (0,6)→3000; at (4,3)→2300. Minimum Z = 2300 at (4, 3).',
      },
      {
        id: 'pq-12-math-12-3',
        difficulty: 'challenging',
        question: 'If an LPP objective Z = 4x + 6y attains the same maximum value 24 at both corner points (6, 0) and (0, 4) of a bounded polygon, how many optimal solutions exist?',
        hint: 'Consider the entire segment joining two adjacent optimal corners.',
        solution: 'Infinitely many optimal solutions—every point lying on the line segment joining (6, 0) and (0, 4) satisfies 4x + 6y = 24.',
      },
    ],
    recap: ['Can I identify bounded corners, spot multiple optimal points along an edge, and verify unbounded half-planes?'],
    verification: { source: 'NCERT Class 12 Mathematics Ch. 12 linear programming', status: 'verified-core' },
  },

  '12:mathematics:probability': {
    topicTitle: 'Conditional Probability, Multiplication Rule, Bayes’ Theorem & Distributions',
    duration: '28 mins',
    description: 'Compute P(A|B), apply independence tests, use Total Probability and Bayes’ Theorem for reverse cause inference, and compute random variable expectation.',
    objectives: [
      'Calculate conditional probability P(A|B) = P(A ∩ B)/P(B) and test independence P(A ∩ B) = P(A)P(B).',
      'Apply Total Probability Law and Bayes’ Theorem to diagnostic/urn/factory defect problems.',
      'Find mean E(X) = Σ xᵢpᵢ and variance of discrete probability distributions.',
    ],
    prerequisites: ['Basic Class 11 probability rules and Venn unions/intersections.'],
    keyFormulasOrConcepts: [
      { label: 'Conditional & Independent', formulaOrRule: 'P(A|B) = P(A ∩ B) / P(B)   |   Independent ⇔ P(A ∩ B) = P(A) · P(B)' },
      { label: 'Bayes’ Theorem', formulaOrRule: 'P(Eᵢ | A) = [P(Eᵢ) P(A | Eᵢ)] / Σⱼ [P(Eⱼ) P(A | Eⱼ)]' },
      { label: 'Random Variable Expectation', formulaOrRule: 'Σ pᵢ = 1   |   Mean μ = Σ xᵢ pᵢ' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Mutually Exclusive vs Independent & Reading Bayes Questions',
        content: [
          'Mutually exclusive means two events CANNOT happen together (P(A ∩ B) = 0); Independent means knowing B occurred does NOT change A’s probability (P(A ∩ B) = P(A)P(B)). Non-empty mutually exclusive events are strongly DEPENDENT!',
          'Bayes’ Theorem flips conditioning: you are given forward likelihoods P(Result | Causeᵢ) and priors P(Causeᵢ), and asked for reverse posterior P(Causeᵢ | observed Result).',
          'Check probability table sanity every time: all pᵢ ≥ 0 and Σ pᵢ = 1.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Bayes’ Theorem With Two Factory Machines',
        problem: 'Machine A makes 60% of bolts (2% defective) and Machine B makes 40% (5% defective). A bolt picked at random is defective. Find the probability it came from Machine B.',
        steps: [
          'P(A) = 0.60, P(B) = 0.40; P(D|A) = 0.02, P(D|B) = 0.05.',
          'Total P(D) = 0.60(0.02) + 0.40(0.05) = 0.012 + 0.020 = 0.032.',
          'P(B|D) = [P(B) P(D|B)] / P(D) = 0.020 / 0.032 = 20/32 = 5/8 = 0.625.',
        ],
        answerCheck: 'P(A|D) + P(B|D) = 12/32 + 20/32 = 1 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing mutually exclusive events with independent events',
        whyItHappens: 'Thinking "unrelated" covers both ideas.',
        howToAvoid: 'Disjoint non-zero events (P(A)>0, P(B)>0, P(A∩B)=0) CANNOT be independent because P(A)P(B) > 0 ≠ 0.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-math-13-1',
        difficulty: 'basic',
        question: 'If P(A) = 0.4, P(B) = 0.5, and P(A ∩ B) = 0.2, find P(A|B) and check if A and B are independent.',
        hint: 'Compare P(A ∩ B) with P(A)·P(B).',
        solution: 'P(A|B) = 0.2 / 0.5 = 0.4. Since P(A)·P(B) = 0.4 × 0.5 = 0.2 = P(A ∩ B), A and B ARE independent.',
      },
      {
        id: 'pq-12-math-13-2',
        difficulty: 'intermediate',
        question: 'Bag I has 3 red and 4 black balls; Bag II has 5 red and 6 black balls. One bag is chosen at random and a ball drawn is red. Find the probability it came from Bag II.',
        hint: 'P(Bag I) = P(Bag II) = ½; apply Bayes’ theorem.',
        solution: 'P(R|I) = 3/7, P(R|II) = 5/11. P(II|R) = (5/11) / (3/7 + 5/11) = (5/11) / (68/77) = 35/68.',
      },
      {
        id: 'pq-12-math-13-3',
        difficulty: 'challenging',
        question: 'A discrete random variable X takes values 0, 1, 2 with probabilities k, 2k, 3k respectively. Find k and the mean E(X).',
        hint: 'Sum of probabilities = 1, then compute Σ xᵢpᵢ.',
        solution: 'k + 2k + 3k = 6k = 1 ⇒ k = 1/6. E(X) = 0(1/6) + 1(2/6) + 2(3/6) = 8/6 = 4/3.',
      },
    ],
    recap: ['Can I distinguish independence from mutual exclusivity, flip priors/likelihoods with Bayes’ Theorem, and find E(X)?'],
    verification: { source: 'NCERT Class 12 Mathematics Ch. 13 probability', status: 'verified-core' },
  },
};
