import type { ChapterLessonMap } from './types';

export const CLASS_11_PHYSICS_LESSONS: ChapterLessonMap = {
  'top-11-phy-1-1': {
    topicTitle: 'Units, Significant Figures & Dimensional Analysis',
    duration: '24 mins',
    description: 'Master SI base units, dimensional formulas, checking equation homogeneity, deriving relations, and significant figure rules.',
    objectives: [
      'State the seven SI base quantities and their standard symbols ([M], [L], [T], [I], [Θ], [N], [J]).',
      'Count significant figures accurately and round arithmetic results using precision rules.',
      'Use dimensional analysis to check formula consistency, convert units, and deduce physical relations.',
    ],
    prerequisites: ['Metric prefixes (kilo, milli, micro, nano) and algebraic exponent rules.'],
    keyFormulasOrConcepts: [
      { label: '7 SI Base Dimensions', formulaOrRule: 'Length [L], Mass [M], Time [T], Current [A], Temp [K], Amount [mol], Luminous Intensity [cd]' },
      { label: 'Principle of Homogeneity', formulaOrRule: 'Only quantities with identical dimensions can be added, subtracted, or equated.' },
      { label: 'Unit Conversion', formulaOrRule: 'n₁u₁ = n₂u₂ ⇒ n₂ = n₁ (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Dimensional Formulas & Homogeneity',
        content: [
          'Derived quantities express dependence on base quantities: Velocity [LT⁻¹], Acceleration [LT⁻²], Force [MLT⁻²], Work/Energy [ML²T⁻²], Power [ML²T⁻³], Pressure [ML⁻¹T⁻²].',
          'Arguments of sin θ, cos θ, eˣ, and log x must always be dimensionless ([M⁰L⁰T⁰]).',
          'Dimensional consistency is necessary for a valid physical equation, though not sufficient—pure numerical constants like 1/2 or 2π are dimensionless and cannot be found by dimensions alone.',
        ],
      },
      {
        sectionTitle: '2. Significant Figures Rules',
        content: [
          'All non-zero digits are significant; zeros between non-zero digits are significant; trailing zeros after a decimal point are significant (e.g., 4.700 has 4 significant figures).',
          'Addition/Subtraction: match the smallest number of decimal places. Multiplication/Division: match the smallest number of significant figures.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Deducing Simple Pendulum Time Period & Unit Conversion',
        problem: 'Convert 10 J of energy into a new system where mass unit = 100 g, length unit = 10 cm, and time unit = 0.5 s.',
        steps: [
          'Energy has dimensions [ML²T⁻²], so a = 1, b = 2, c = −2.',
          'SI units: M₁ = 1 kg = 1000 g, L₁ = 1 m = 100 cm, T₁ = 1 s.',
          'n₂ = 10 × (1000 g / 100 g)¹ × (100 cm / 10 cm)² × (1 s / 0.5 s)⁻².',
          'n₂ = 10 × 10 × 10² × (2)⁻² = 10 × 10 × 100 / 4 = 2500 new units.',
        ],
        answerCheck: '1 new unit of energy = (0.1 kg)(0.1 m)² / (0.5 s)² = 0.001 / 0.25 = 0.004 J; 2500 × 0.004 J = 10 J ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Treating dimensionally valid as completely proven',
        whyItHappens: 'Forgetting that dimensionless constants (like 1/2 in ½mv²) vanish in dimensional equations.',
        howToAvoid: 'Use dimensions to catch errors and find exponent structures; verify constants by experiment or calculus.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-phy-1-1',
        difficulty: 'basic',
        question: 'Find the dimensional formula of the universal gravitational constant G using F = Gm₁m₂/r².',
        hint: 'Rearrange to G = Fr² / (m₁m₂).',
        solution: '[G] = [MLT⁻²][L²] / [M²] = [M⁻¹L³T⁻²].',
      },
      {
        id: 'pq-11-phy-1-2',
        difficulty: 'intermediate',
        question: 'Determine the number of significant figures in (a) 0.004050 m and (b) 2.64 × 10²⁴ kg.',
        hint: 'Leading zeros are not significant; powers of 10 do not affect significant figures.',
        solution: '(a) 4 significant figures (4, 0, 5, trailing 0). (b) 3 significant figures (2, 6, 4).',
      },
      {
        id: 'pq-11-phy-1-3',
        difficulty: 'challenging',
        question: 'In v = A + Bt + Ct², if v is in m/s and t is in s, find the SI units of A, B, and C.',
        hint: 'Each added term must have the same dimensions as v ([LT⁻¹]).',
        solution: '[A] = m/s; [B]t = m/s ⇒ B is in m/s²; [C]t² = m/s ⇒ C is in m/s³.',
      },
    ],
    recap: ['Can I derive dimensions of physical constants, convert units via n₁u₁ = n₂u₂, and apply sig-fig rules?'],
    verification: { source: 'NCERT Class 11 Physics Ch. 1 core principles', status: 'verified-core' },
  },

  '11:physics:motion in a straight line': {
    topicTitle: 'Position, Velocity, Kinematic Graphs & Uniform Acceleration',
    duration: '24 mins',
    description: 'Distinguish distance vs displacement and speed vs velocity, interpret x–t and v–t graphs, and apply kinematic equations for constant acceleration.',
    objectives: [
      'Differentiate average vs instantaneous velocity (dx/dt) and acceleration (dv/dt).',
      'Read slopes and areas from x–t, v–t, and a–t graphs correctly.',
      'Solve 1D constant-acceleration and vertical free-fall problems using kinematic equations and sign convention.',
    ],
    prerequisites: ['Basic differentiation of polynomials tⁿ and quadratic equations.'],
    keyFormulasOrConcepts: [
      { label: 'Instantaneous Quantities', formulaOrRule: 'v = dx/dt  |  a = dv/dt = v dv/dx' },
      { label: 'Constant Acceleration', formulaOrRule: 'v = u + at  |  s = ut + ½at²  |  v² = u² + 2as' },
      { label: 'Graphs', formulaOrRule: 'Slope of x–t = velocity | Slope of v–t = acceleration | Area under v–t = displacement' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Kinematic Equations & Sign Convention',
        content: [
          'The three SUVAT equations hold ONLY when acceleration a is constant in magnitude and direction.',
          'Always pick one positive direction (e.g., upward +y, downward −y, so a = −g = −9.8 m/s² for free fall) and stay consistent throughout the problem.',
          'For variable acceleration, integrate or differentiate: v(t) = u + ∫ a dt and Δx = ∫ v dt.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Ball Thrown Vertically Upward',
        problem: 'A ball is thrown vertically upward at u = 19.6 m/s from the ground (g = 9.8 m/s²). Find the maximum height reached and total time in air.',
        steps: [
          'Take upward as +ve: u = +19.6 m/s, a = −9.8 m/s². At highest point, v = 0.',
          'Using v² = u² + 2as: 0 = (19.6)² + 2(−9.8)H ⇒ H = 384.16 / 19.6 = 19.6 m.',
          'Time to top: 0 = 19.6 − 9.8t₁ ⇒ t₁ = 2 s. By symmetry, total time T = 2t₁ = 4 s.',
        ],
        answerCheck: 'At t = 4 s, s = 19.6(4) − ½(9.8)(16) = 78.4 − 78.4 = 0 m ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Setting displacement equal to distance when direction reverses',
        whyItHappens: 'Using s = ut + ½at² directly when velocity changes sign during the interval.',
        howToAvoid: 'Find where v = 0 first; compute distances forward and backward separately, then sum their magnitudes.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-phy-2-1',
        difficulty: 'basic',
        question: 'A car starts from rest and accelerates uniformly at 3 m/s² for 8 s. Find its final velocity and distance covered.',
        hint: 'Use u = 0 in v = u + at and s = ut + ½at².',
        solution: 'v = 0 + 3(8) = 24 m/s; s = 0 + ½(3)(8²) = 96 m.',
      },
      {
        id: 'pq-11-phy-2-2',
        difficulty: 'intermediate',
        question: 'If position is given by x(t) = 3t² − 12t + 5 (in metres), find the time when instantaneous velocity is zero.',
        hint: 'Differentiate x(t) with respect to t and set dx/dt = 0.',
        solution: 'v(t) = dx/dt = 6t − 12 = 0 ⇒ t = 2 s.',
      },
      {
        id: 'pq-11-phy-2-3',
        difficulty: 'challenging',
        question: 'A body travels half the total distance at 40 km/h and the other half at 60 km/h along a straight road. Find its average speed.',
        hint: 'Compute total time t = (d/2)/40 + (d/2)/60.',
        solution: 'v_avg = d / [d(1/80 + 1/120)] = 2(40)(60)/(40 + 60) = 4800 / 100 = 48 km/h.',
      },
    ],
    recap: ['Can I extract velocity and displacement from graphs, differentiate x(t), and keep signs consistent in free fall?'],
    verification: { source: 'NCERT Class 11 Physics Ch. 2 kinematics', status: 'verified-core' },
  },

  '11:physics:motion in a plane': {
    topicTitle: 'Vectors, Projectile Motion & Uniform Circular Motion',
    duration: '26 mins',
    description: 'Resolve 2D vectors, solve relative velocity in a plane, analyse parabolic projectile trajectories, and derive centripetal acceleration.',
    objectives: [
      'Add vectors by triangle/parallelogram laws and orthogonal component resolution.',
      'Analyse projectile motion into independent horizontal (aₓ = 0) and vertical (a_y = −g) components.',
      'Calculate centripetal acceleration a_c = v²/r = ω²r in uniform circular motion.',
    ],
    prerequisites: ['Trigonometric ratios sin θ, cos θ and 1D kinematics.'],
    keyFormulasOrConcepts: [
      { label: 'Vector Resultant', formulaOrRule: 'R = √(A² + B² + 2AB cos θ)  |  tan α = (B sin θ)/(A + B cos θ)' },
      { label: 'Projectile Motion (from level ground)', formulaOrRule: 'T = (2u sin θ)/g  |  H = (u² sin² θ)/(2g)  |  R = (u² sin 2θ)/g' },
      { label: 'Uniform Circular Motion', formulaOrRule: 'v = ωr  |  a_c = v²/r = ω²r (directed toward centre)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Independence of Orthogonal Motions & Projectile Flight',
        content: [
          'For a projectile launched at speed u and angle θ above horizontal (neglecting air resistance): uₓ = u cos θ stays constant throughout flight; u_y = u sin θ − gt changes linearly.',
          'Maximum horizontal range R_max = u²/g occurs at θ = 45°. Complementary angles θ and (90° − θ) give equal horizontal range for the same launch speed.',
          'At the highest point of a projectile, vertical velocity v_y = 0, so speed equals u cos θ (NOT zero unless θ = 90°).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Range and Maximum Height of a Projectile',
        problem: 'A ball is projected at u = 20 m/s at θ = 30° above horizontal (g = 10 m/s²). Find maximum height H and horizontal range R.',
        steps: [
          'u_y = 20 sin 30° = 10 m/s; uₓ = 20 cos 30° = 10√3 m/s.',
          'H = u_y² / (2g) = 10² / (2 × 10) = 100 / 20 = 5 m.',
          'T = 2u_y / g = 20 / 10 = 2 s; R = uₓ × T = 10√3 × 2 = 20√3 ≈ 34.64 m.',
        ],
        answerCheck: 'Formula check: R = (20² sin 60°)/10 = 40 × (√3/2) = 20√3 m ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Setting total velocity to zero at the top of a projectile',
        whyItHappens: 'Confusing 1D vertical throw with 2D oblique projection.',
        howToAvoid: 'Remember horizontal component u cos θ remains unchanged at the peak.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-phy-3-1',
        difficulty: 'basic',
        question: 'Two vectors of magnitudes 6 units and 8 units act perpendicular to each other. Find their resultant magnitude.',
        hint: 'Substitute θ = 90° (cos 90° = 0) into R = √(A² + B² + 2AB cos θ).',
        solution: 'R = √(6² + 8²) = √(36 + 64) = √100 = 10 units.',
      },
      {
        id: 'pq-11-phy-3-2',
        difficulty: 'intermediate',
        question: 'A projectile has maximum range 80 m on level ground. What is its maximum height when launched at the same speed and θ = 45°?',
        hint: 'R_max = u²/g = 80 m and H = (u² sin² 45°)/(2g).',
        solution: 'H = (u²/g) × (1/2) / 2 = 80 / 4 = 20 m.',
      },
      {
        id: 'pq-11-phy-3-3',
        difficulty: 'challenging',
        question: 'A particle moves in a circle of radius 2 m completing 14 revolutions in 22 s. Calculate its centripetal acceleration (use π ≈ 22/7).',
        hint: 'Find frequency f = 14/22 Hz, ω = 2πf, then a_c = ω²r.',
        solution: 'ω = 2 × (22/7) × (14/22) = 4 rad/s ⇒ a_c = 4² × 2 = 32 m/s².',
      },
    ],
    recap: ['Can I decompose vectors, solve projectile parameters H, T, R, and compute centripetal acceleration?'],
    verification: { source: 'NCERT Class 11 Physics Ch. 3 vectors and 2D motion', status: 'verified-core' },
  },

  '11:physics:laws of motion': {
    topicTitle: 'Newton’s Laws, Free-Body Diagrams, Friction & Circular Banking',
    duration: '26 mins',
    description: 'Draw Free-Body Diagrams, apply F_net = ma and conservation of momentum, model static/kinetic friction, and analyse circular turns.',
    objectives: [
      'State Newton’s three laws and relate impulse J = F Δt = Δp to momentum conservation.',
      'Draw accurate Free-Body Diagrams (FBDs) isolating forces ON a chosen system.',
      'Solve problems with static/kinetic friction (f_s ≤ μ_s N, f_k = μ_k N) and level/banked turns.',
    ],
    prerequisites: ['Vector resolution and kinematic acceleration equations.'],
    keyFormulasOrConcepts: [
      { label: 'Newton’s Second Law & Impulse', formulaOrRule: 'F_net = dp/dt = ma (constant mass)  |  J = Δp' },
      { label: 'Friction', formulaOrRule: 'f_s,max = μ_s N  |  f_k = μ_k N  (typically μ_k < μ_s)' },
      { label: 'Safe Turn Speeds', formulaOrRule: 'Level road: v_max = √(μ_s rg)  |  Smooth banked (angle θ): v = √(rg tan θ)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Free-Body Diagrams & Friction Nuances',
        content: [
          'Static friction is self-adjusting up to μ_s N: if you push a block with 5 N while f_s,max = 12 N, friction is 5 N (not 12 N!), and acceleration is zero.',
          'Normal reaction N is perpendicular to the contact surface and does not always equal mg (e.g., on an incline of angle θ, N = mg cos θ; in an accelerating lift, N = m(g ± a)).',
          'In an Atwood machine (m₁, m₂ over smooth light pulley): a = (m₂ − m₁)g / (m₁ + m₂) and T = 2m₁m₂g / (m₁ + m₂).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Two Blocks Connected Over a Frictionless Table & Pulley',
        problem: 'A 4 kg block on a horizontal table with μ_k = 0.25 is connected by a light string over a smooth pulley to a hanging 2 kg block. Find acceleration a and tension T (g = 10 m/s²).',
        steps: [
          'For 4 kg block: N = 4 × 10 = 40 N, so kinetic friction f_k = 0.25 × 40 = 10 N.',
          'Equations along motion: T − 10 = 4a (horizontal) and 20 − T = 2a (vertical).',
          'Add both equations: 20 − 10 = 6a ⇒ 10 = 6a ⇒ a = 5/3 ≈ 1.67 m/s².',
          'Tension T = 10 + 4(5/3) = 50/3 ≈ 16.67 N.',
        ],
        answerCheck: 'Hanging block: 20 − 50/3 = 10/3 = 2(5/3) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Including action and reaction on the same FBD',
        whyItHappens: 'Forgetting Newton’s third law forces act on two DIFFERENT bodies.',
        howToAvoid: 'Draw only forces exerted ON the chosen body by external agents.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-phy-4-1',
        difficulty: 'basic',
        question: 'A 0.15 kg ball moving at 12 m/s is struck back along the same line at 20 m/s in 0.02 s. Find the impulse and average force magnitude.',
        hint: 'Direction reverses, so Δv = 20 − (−12) = 32 m/s.',
        solution: 'J = m Δv = 0.15 × 32 = 4.8 N·s; F_avg = 4.8 / 0.02 = 240 N.',
      },
      {
        id: 'pq-11-phy-4-2',
        difficulty: 'intermediate',
        question: 'A 5 kg block rests on a rough horizontal floor (μ_s = 0.4, g = 10 m/s²). A horizontal force of 15 N is applied. What is the friction force acting?',
        hint: 'Compare applied force against f_s,max = μ_s N.',
        solution: 'f_s,max = 0.4 × 50 = 20 N. Since 15 N < 20 N, the block stays stationary and static friction equals 15 N.',
      },
      {
        id: 'pq-11-phy-4-3',
        difficulty: 'challenging',
        question: 'Find the banking angle θ (as tan θ) for a curved road of radius 90 m designed for speed 30 m/s without relying on friction (g = 10 m/s²).',
        hint: 'For frictionless banking, tan θ = v²/(rg).',
        solution: 'tan θ = 30² / (90 × 10) = 900 / 900 = 1 ⇒ θ = 45°.',
      },
    ],
    recap: ['Can I set up FBDs, distinguish static vs kinetic friction, and analyse circular motion?'],
    verification: { source: 'NCERT Class 11 Physics Ch. 4 laws of motion', status: 'verified-core' },
  },

  '11:physics:work, energy and power': {
    topicTitle: 'Work–Energy Theorem, Potential Energy, Power & Collisions',
    duration: '25 mins',
    description: 'Compute dot-product work, apply the Work–Energy Theorem, distinguish conservative vs non-conservative forces, and solve 1D elastic/inelastic collisions.',
    objectives: [
      'Calculate work by constant (F·d) and variable (∫ F dx) forces.',
      'Apply W_total = ΔK and mechanical energy conservation Kᵢ + Uᵢ = K_f + U_f for conservative forces.',
      'Solve 1D elastic and perfectly inelastic collisions using momentum and restitution/KE.',
    ],
    prerequisites: ['Dot product of two vectors and Newton’s second law.'],
    keyFormulasOrConcepts: [
      { label: 'Work–Energy Theorem', formulaOrRule: 'W_all = ΔK = ½mv² − ½mu²' },
      { label: 'Spring Potential Energy', formulaOrRule: 'U_spring = ½kx²  |  Restoring force F = −kx' },
      { label: 'Power & 1D Elastic Collision', formulaOrRule: 'P_inst = F·v  |  Elastic: u₁ − u₂ = v₂ − v₁ (e = 1)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Conservative Forces & Mechanical Energy',
        content: [
          'Gravity and ideal springs are conservative: work done depends only on initial and final positions (closed-loop work = 0), allowing potential energy U to be defined (F = −dU/dx).',
          'Friction is non-conservative: W_nc = ΔE_mech = ΔK + ΔU.',
          'In ALL isolated collisions (elastic or inelastic), total linear momentum is conserved; kinetic energy is conserved ONLY in elastic collisions.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Block Sliding Down and Compressing a Spring',
        problem: 'A 2 kg block falls from rest through 0.4 m vertically onto a light vertical spring of k = 1960 N/m (g = 9.8 m/s²). Find maximum compression x.',
        steps: [
          'Total vertical drop from initial point to maximum compression is (0.4 + x) m; take lowest point as gravitational reference U_g = 0.',
          'Energy conservation: mg(0.4 + x) = ½kx² ⇒ 2(9.8)(0.4 + x) = 980x².',
          'Divide by 19.6: 0.4 + x = 50x² ⇒ 50x² − x − 0.4 = 0 ⇒ 250x² − 5x − 2 = 0.',
          'Positive root: x = [5 + √(25 + 2000)] / 500 = (5 + 45) / 500 = 0.10 m = 10 cm.',
        ],
        answerCheck: 'Loss in GPE = 2 × 9.8 × 0.5 = 9.8 J; Spring PE = ½ × 1960 × (0.1)² = 9.8 J ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assuming kinetic energy is conserved in inelastic collisions',
        whyItHappens: 'Mixing up momentum conservation with energy conservation.',
        howToAvoid: 'Use m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ always; apply KE conservation only when stated elastic.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-phy-5-1',
        difficulty: 'basic',
        question: 'Find the work done by F = (3î + 4ĵ) N in displacing a particle through d = (2î − ĵ) m.',
        hint: 'Work is dot product F·d = Fₓdₓ + F_y d_y.',
        solution: 'W = (3)(2) + (4)(−1) = 6 − 4 = 2 J.',
      },
      {
        id: 'pq-11-phy-5-2',
        difficulty: 'intermediate',
        question: 'A 4 kg mass moving at 6 m/s collides head-on and sticks to an 8 kg mass at rest. Find the common speed and kinetic energy lost.',
        hint: 'Conserve momentum first, then compare initial and final KE.',
        solution: 'v = (4×6)/(4+8) = 2 m/s. Kᵢ = ½(4)(36) = 72 J; K_f = ½(12)(4) = 24 J ⇒ Loss = 48 J.',
      },
      {
        id: 'pq-11-phy-5-3',
        difficulty: 'challenging',
        question: 'A pump lifts 300 kg of water per minute to a height of 20 m and ejects it at 10 m/s (g = 10 m/s²). Find the useful power output in watts.',
        hint: 'Total energy per minute = mgh + ½mv²; divide by 60 s.',
        solution: 'E/min = 300×10×20 + ½×300×100 = 60,000 + 15,000 = 75,000 J ⇒ P = 75,000 / 60 = 1250 W.',
      },
    ],
    recap: ['Can I apply Work–Energy theorem, spring energy, and separate momentum vs KE conservation in collisions?'],
    verification: { source: 'NCERT Class 11 Physics Ch. 5 work, energy, power', status: 'verified-core' },
  },

  '11:physics:system of particles and rotational motion': {
    topicTitle: 'Centre of Mass, Torque, Moment of Inertia & Angular Momentum',
    duration: '28 mins',
    description: 'Locate centre of mass, compute cross-product torque and angular momentum, use parallel/perpendicular axes theorems, and analyse rolling motion.',
    objectives: [
      'Calculate centre of mass coordinates for discrete particle systems.',
      'Compute torque τ = r × F = Iα and moment of inertia I = Σmᵢrᵢ² using axes theorems.',
      'Apply conservation of angular momentum (L = Iω) and rolling energy K = ½mv²(1 + k²/R²).',
    ],
    prerequisites: ['Vector cross product and linear translational dynamics.'],
    keyFormulasOrConcepts: [
      { label: 'Rotational Dynamics', formulaOrRule: 'τ = r × F = Iα  |  L = r × p = Iω  |  K_rot = ½Iω²' },
      { label: 'Axes Theorems', formulaOrRule: 'Parallel: I = I_cm + Md²  |  Perpendicular (planar lamina): I_z = I_x + I_y' },
      { label: 'Rolling Without Slipping', formulaOrRule: 'v_cm = ωR  |  a_cm down incline θ: a = (g sin θ) / (1 + I/(mR²))' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Standard Moments of Inertia & Angular Momentum Conservation',
        content: [
          'Key values about symmetry axis through CM: thin ring MR², solid disc/cylinder ½MR², solid sphere ⅖MR², hollow sphere ⅔MR², thin rod (centre, perp) ML²/12.',
          'Parallel axis theorem I = I_cm + Md² holds for ANY 3D rigid body; perpendicular axis theorem holds ONLY for flat 2D laminas with z perpendicular to the plane.',
          'When net external torque τ_ext = 0, angular momentum I₁ω₁ = I₂ω₂ is conserved (e.g., skater pulling arms inward decreases I and increases ω).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Solid Sphere Rolling Without Slipping Down an Incline',
        problem: 'A solid sphere rolls without slipping from rest down an incline of height h = 2.8 m (g = 10 m/s²). Find its translational speed at the bottom.',
        steps: [
          'For a solid sphere, I = ⅖mR², and v = ωR.',
          'Energy conservation: mgh = ½mv² + ½Iω² = ½mv² + ½(⅖mR²)(v²/R²) = (7/10)mv².',
          'v² = (10/7)gh = (10/7) × 10 × 2.8 = 40 ⇒ v = √40 = 2√10 ≈ 6.32 m/s.',
        ],
        answerCheck: 'K_trans + K_rot = ½mv² + (1/5)mv² = (7/10)mv² = (7/10)m(40) = 28m = m(10)(2.8) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Applying perpendicular axis theorem to a 3D sphere or cube',
        whyItHappens: 'Forgetting the theorem applies only when all mass lies in the x–y plane (z = 0).',
        howToAvoid: 'Use I_z = I_x + I_y strictly for flat rings, discs, plates, and rods in a plane.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-phy-6-1',
        difficulty: 'basic',
        question: 'Two masses 2 kg and 4 kg lie on the x-axis at x = 0 and x = 6 m. Find their centre of mass.',
        hint: 'x_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂).',
        solution: 'x_cm = (2×0 + 4×6)/(2 + 4) = 24/6 = 4 m.',
      },
      {
        id: 'pq-11-phy-6-2',
        difficulty: 'intermediate',
        question: 'Find the moment of inertia of a solid disc (mass M, radius R) about a tangent in its own plane.',
        hint: 'First use perpendicular axis theorem to get diameter I_d = ¼MR², then parallel axis shift by R.',
        solution: 'I_tangent = ¼MR² + MR² = (5/4)MR².',
      },
      {
        id: 'pq-11-phy-6-3',
        difficulty: 'challenging',
        question: 'A turntable of moment of inertia 4 kg·m² rotates at 10 rad/s. A ring of moment of inertia 1 kg·m² is gently dropped coaxially onto it. Find the final common angular speed.',
        hint: 'External torque is zero ⇒ conserve L = Iω.',
        solution: 'L_initial = 4 × 10 = 40 kg·m²/s; I_total = 4 + 1 = 5 kg·m² ⇒ ω_f = 40 / 5 = 8 rad/s.',
      },
    ],
    recap: ['Can I locate CM, apply both inertia theorems, conserve angular momentum, and include rotational KE in rolling?'],
    verification: { source: 'NCERT Class 11 Physics Ch. 6 rotational dynamics', status: 'verified-core' },
  },

  '11:physics:gravitation': {
    topicTitle: 'Kepler’s Laws, Universal Gravitation, Potential & Satellite Motion',
    duration: '24 mins',
    description: 'Apply Newton’s law of gravitation, variation of g with altitude and depth, gravitational potential energy, escape speed, and orbital mechanics.',
    objectives: [
      'State Kepler’s three planetary laws and relate Law of Periods (T² ∝ r³) to circular orbits.',
      'Calculate variation of g with height h and depth d, plus gravitational potential V = −GM/r.',
      'Derive and distinguish orbital speed v₀ = √(GM/r) from escape speed v_e = √(2GM/R).',
    ],
    prerequisites: ['Uniform circular motion and work–energy conservation.'],
    keyFormulasOrConcepts: [
      { label: 'Gravitational Field & Potential', formulaOrRule: 'g = GM/R²  |  V = −GM/r  |  U = −GMm/r' },
      { label: 'Variation of g', formulaOrRule: 'Height h: g_h = g(R/(R+h))²  |  Depth d: g_d = g(1 − d/R)' },
      { label: 'Orbital & Escape Speeds', formulaOrRule: 'v_o = √(GM/r)  |  v_e = √(2gR) = √2 v_o (near surface)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Potential Energy Sign & Bound Orbits',
        content: [
          'Taking U = 0 at infinity makes gravitational potential energy U = −GMm/r negative because gravity is attractive (you must supply positive energy to pull masses apart).',
          'For a circular orbit of radius r: K = +GMm/(2r), U = −GMm/r, so total mechanical energy E = −GMm/(2r) = −K (negative total energy indicates a bound orbit).',
          'Approximation g_h ≈ g(1 − 2h/R) is valid ONLY when h ≪ R; for large heights (like h = R), always use the exact formula g(R/(R+h))².',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Gravity at Altitude Equal to Radius and Depth R/2',
        problem: 'If surface g = 9.8 m/s², find g at (a) height h = R above Earth’s surface and (b) depth d = R/2 below Earth’s surface.',
        steps: [
          '(a) Since h = R is NOT small compared to R, use exact formula: g_h = g [R / (R + R)]² = g (1/2)² = g/4 = 2.45 m/s².',
          '(b) Depth formula (uniform density): g_d = g (1 − d/R) = g (1 − 1/2) = g/2 = 4.9 m/s².',
        ],
        answerCheck: 'At h = R, distance from centre doubles (2R), so inverse-square divides g by 2² = 4 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using g(1 − 2h/R) when h = R/2 or h = R',
        whyItHappens: 'Forgetting the binomial approximation requires h/R ≪ 1.',
        howToAvoid: 'Use g_h = g R²/(R + h)² whenever h is comparable to R (using 1 − 2h/R at h = R wrongly gives −g!).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-phy-7-1',
        difficulty: 'basic',
        question: 'Does escape speed from Earth depend on the mass or launch angle of the projectile (neglecting air resistance)?',
        hint: 'Inspect v_e = √(2GM/R).',
        solution: 'No. From energy conservation ½mv_e² = GMm/R, projectile mass m cancels out and scalar speed v_e = √(2GM/R) ≈ 11.2 km/s is independent of mass and direction.',
      },
      {
        id: 'pq-11-phy-7-2',
        difficulty: 'intermediate',
        question: 'A satellite orbits at radius 4 times that of another satellite around the same planet. What is the ratio of their orbital periods T₁ : T₂?',
        hint: 'Kepler’s third law gives T² ∝ r³.',
        solution: 'T₁/T₂ = (r₁/r₂)^(3/2) = 4^(3/2) = (2³) = 8 : 1.',
      },
      {
        id: 'pq-11-phy-7-3',
        difficulty: 'challenging',
        question: 'How much minimum energy is required to move a 500 kg satellite from a circular orbit of radius 2R to radius 3R around Earth (use GM = gR², R = 6.4 × 10⁶ m, g = 10 m/s²)?',
        hint: 'Total orbital energy E = −GMm/(2r); compute ΔE = E(3R) − E(2R).',
        solution: 'ΔE = GMm/(2R) × (1/2 − 1/3) = gR²m/(12R) = mgR/12 = (500 × 10 × 6.4 × 10⁶)/12 ≈ 2.67 × 10⁹ J.',
      },
    ],
    recap: ['Can I distinguish exact vs approximate g_h, interpret negative orbital energy, and relate v_o to v_e?'],
    verification: { source: 'NCERT Class 11 Physics Ch. 7 gravitation', status: 'verified-core' },
  },

  '11:physics:mechanical properties of solids': {
    topicTitle: 'Stress, Strain, Hooke’s Law, Elastic Moduli & Elastic Energy',
    duration: '22 mins',
    description: 'Define types of stress and strain, interpret the stress–strain curve, compute Young’s, bulk, and shear moduli, and find elastic potential energy density.',
    objectives: [
      'Distinguish longitudinal, shear, and hydraulic stress/strain and state Hooke’s Law.',
      'Interpret proportional limit, yield point, ultimate tensile strength, and ductile vs brittle curves.',
      'Calculate wire elongation ΔL = FL/(AY) and stored energy density u = ½ × stress × strain.',
    ],
    prerequisites: ['Pressure = Force/Area and basic proportionality.'],
    keyFormulasOrConcepts: [
      { label: 'Young’s Modulus', formulaOrRule: 'Y = (F/A) / (ΔL/L) = FL / (A ΔL)   [SI unit: N/m² or Pa]' },
      { label: 'Bulk Modulus & Compressibility', formulaOrRule: 'B = −ΔP / (ΔV/V)  |  Compressibility k = 1/B' },
      { label: 'Elastic Energy Density', formulaOrRule: 'u = ½ × stress × strain = ½Y(strain)²' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Stress–Strain Behaviour & Elasticity Comparison',
        content: [
          'In physics, elasticity measures resistance to deformation and quick recovery, NOT stretchiness—steel has a much higher Young’s modulus than rubber (~2 × 10¹¹ Pa vs ~10⁷ Pa), so steel is far more elastic.',
          'Poisson’s ratio σ = (lateral strain)/(longitudinal strain) = −(Δd/d)/(ΔL/L), positive for ordinary solids (typically 0.2 to 0.4).',
          'For equal load, wire elongation ΔL ∝ L / r², so doubling diameter reduces elongation by a factor of 4.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Elongation and Stored Energy of a Loaded Steel Wire',
        problem: 'A steel wire of length 2 m and cross-sectional area 1 mm² (10⁻⁶ m²) carries a 20 kg mass (g = 10 m/s², Y = 2 × 10¹¹ N/m²). Find extension ΔL and stored elastic energy U.',
        steps: [
          'Load F = mg = 20 × 10 = 200 N; stress = 200 / 10⁻⁶ = 2 × 10⁸ N/m².',
          'ΔL = FL / (AY) = (200 × 2) / (10⁻⁶ × 2 × 10¹¹) = 400 / (2 × 10⁵) = 2 × 10⁻³ m = 2 mm.',
          'U = ½ F ΔL = ½ × 200 × (2 × 10⁻³) = 0.2 J.',
        ],
        answerCheck: 'Strain = 2×10⁻³ / 2 = 10⁻³; u = ½(2×10⁸)(10⁻³) = 10⁵ J/m³; Volume = 2×10⁻⁶ m³ ⇒ U = 0.2 J ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Omitting the factor ½ in elastic potential energy U = ½FΔL',
        whyItHappens: 'Treating stretching force as constant F instead of growing linearly from 0 to F.',
        howToAvoid: 'Integrate force over extension (area of triangle under F vs ΔL graph) to keep ½.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-phy-8-1',
        difficulty: 'basic',
        question: 'If stress on a wire is 5 × 10⁷ N/m² and Young’s modulus is 2 × 10¹¹ N/m², what is the fractional strain ΔL/L?',
        hint: 'Strain = Stress / Y.',
        solution: 'ΔL/L = (5 × 10⁷) / (2 × 10¹¹) = 2.5 × 10⁻⁴.',
      },
      {
        id: 'pq-11-phy-8-2',
        difficulty: 'intermediate',
        question: 'Two wires of the same material have lengths in ratio 1:2 and radii in ratio 2:1. If equal tensile forces act on them, find the ratio of their extensions ΔL₁ : ΔL₂.',
        hint: 'ΔL ∝ L / r² for equal F and Y.',
        solution: 'ΔL₁/ΔL₂ = (L₁/L₂) × (r₂/r₁)² = (1/2) × (1/2)² = 1 : 8.',
      },
      {
        id: 'pq-11-phy-8-3',
        difficulty: 'challenging',
        question: 'Water’s bulk modulus is 2 × 10⁹ N/m². By what percentage does its volume decrease at an ocean depth where excess pressure is 4 × 10⁷ N/m²?',
        hint: '|ΔV/V| = ΔP / B; multiply by 100 for percentage.',
        solution: '|ΔV/V| = (4 × 10⁷) / (2 × 10⁹) = 0.02 ⇒ 2% decrease in volume.',
      },
    ],
    recap: ['Can I distinguish stress/strain types, apply Y = FL/(AΔL), and convert mm² to 10⁻⁶ m² cleanly?'],
    verification: { source: 'NCERT Class 11 Physics Ch. 8 properties of solids', status: 'verified-core' },
  },

  '11:physics:mechanical properties of fluids': {
    topicTitle: 'Fluid Pressure, Pascal & Archimedes Laws, Bernoulli & Surface Tension',
    duration: '28 mins',
    description: 'Calculate hydrostatic pressure, buoyancy, streamline continuity, Bernoulli’s equation, Stokes viscosity, and capillary/drop excess pressure.',
    objectives: [
      'Apply hydrostatic pressure P = P₀ + ρgh, Pascal’s hydraulic lift, and Archimedes buoyancy.',
      'Use equation of continuity (A₁v₁ = A₂v₂) and Bernoulli’s theorem (P + ½ρv² + ρgh = const).',
      'Calculate viscous drag (Stokes law 6πηrv) and excess pressure inside drops (2S/R) and soap bubbles (4S/R).',
    ],
    prerequisites: ['Density, pressure, and work–energy conservation.'],
    keyFormulasOrConcepts: [
      { label: 'Hydrostatics & Continuity', formulaOrRule: 'P = P₀ + ρgh  |  A₁v₁ = A₂v₂' },
      { label: 'Bernoulli & Torricelli', formulaOrRule: 'P + ½ρv² + ρgh = constant  |  Efflux v = √(2gh)' },
      { label: 'Viscosity & Surface Tension', formulaOrRule: 'F_v = 6πηrv  |  Drop ΔP = 2S/R  |  Soap bubble ΔP = 4S/R  |  h = (2S cos θ)/(ρgr)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Fluid Flow, Viscosity & Surface Tension Distinctions',
        content: [
          'Bernoulli’s theorem applies to steady, incompressible, non-viscous, irrotational flow along a streamline: faster speed correlates with lower static pressure.',
          'A liquid drop in air has ONE liquid–air interface (excess pressure 2S/R), whereas a soap bubble in air has TWO free surfaces inside and out (excess pressure 4S/R).',
          'Capillary rise occurs when angle of contact θ < 90° (adhesive > cohesive, e.g., water in glass); depression occurs when θ > 90° (e.g., mercury in glass).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Hydraulic Lift & Terminal Velocity',
        problem: 'A small hydraulic piston of area 10 cm² raises a car of mass 1500 kg resting on a large piston of area 0.3 m² (g = 10 m/s²). Find the input force required.',
        steps: [
          'Convert small area: A₁ = 10 cm² = 10 × 10⁻⁴ m² = 10⁻³ m².',
          'Load F₂ = 1500 × 10 = 15,000 N on A₂ = 0.3 m².',
          'By Pascal’s law: F₁/A₁ = F₂/A₂ ⇒ F₁ = 15,000 × (10⁻³ / 0.3) = 15 / 0.3 = 50 N.',
        ],
        answerCheck: 'Pressure transmitted P = 50 / 10⁻³ = 5 × 10⁴ Pa = 15,000 / 0.3 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using 2S/R for a soap bubble in air',
        whyItHappens: 'Missing the inner and outer air–soap film surfaces.',
        howToAvoid: 'Drop/air-bubble inside liquid = 1 surface (2S/R); hollow soap bubble in air = 2 surfaces (4S/R).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-phy-9-1',
        difficulty: 'basic',
        question: 'Water flows through a pipe narrowing from cross-section 4 cm² to 1 cm². If speed in the wider section is 2 m/s, find speed in the narrow section.',
        hint: 'Apply A₁v₁ = A₂v₂.',
        solution: 'v₂ = (4 × 2) / 1 = 8 m/s.',
      },
      {
        id: 'pq-11-phy-9-2',
        difficulty: 'intermediate',
        question: 'A tank filled to height 5 m has a small hole 3.2 m below the free water surface (g = 10 m/s²). Find the speed of water efflux.',
        hint: 'Use Torricelli’s speed v = √(2gh) where h is depth below the surface.',
        solution: 'v = √(2 × 10 × 3.2) = √64 = 8 m/s.',
      },
      {
        id: 'pq-11-phy-9-3',
        difficulty: 'challenging',
        question: 'What is the excess pressure inside a soap bubble of radius 5 mm if surface tension S = 0.03 N/m?',
        hint: 'Soap bubble has two surfaces: ΔP = 4S/R with R = 5 × 10⁻³ m.',
        solution: 'ΔP = (4 × 0.03) / (5 × 10⁻³) = 0.12 / 0.005 = 24 Pa.',
      },
    ],
    recap: ['Can I apply Pascal’s law, Bernoulli’s equation, and distinguish 2S/R vs 4S/R?'],
    verification: { source: 'NCERT Class 11 Physics Ch. 9 properties of fluids', status: 'verified-core' },
  },

  '11:physics:thermal properties of matter': {
    topicTitle: 'Thermal Expansion, Calorimetry, Conduction & Radiation Laws',
    duration: '26 mins',
    description: 'Relate linear/area/volume expansion, solve phase-change calorimetry, compute thermal conduction rates, and apply Stefan–Boltzmann, Wien, and Newton cooling laws.',
    objectives: [
      'Convert temperatures (C, F, K) and relate α : β : γ = 1 : 2 : 3 for isotropic solids.',
      'Solve heat-exchange and latent-heat calorimetry problems (Q = mcΔT, Q = mL).',
      'Compute conductive heat flow dQ/dt = kAΔT/L and apply Wien’s displacement and Stefan–Boltzmann laws.',
    ],
    prerequisites: ['Units of energy (joule/calorie) and basic algebra.'],
    keyFormulasOrConcepts: [
      { label: 'Thermal Expansion', formulaOrRule: 'ΔL = LαΔT  |  ΔV = VγΔT  |  β = 2α, γ = 3α (isotropic)' },
      { label: 'Calorimetry & Conduction', formulaOrRule: 'Q = mcΔT + mL  |  H = dQ/dt = kA(T₁ − T₂)/L' },
      { label: 'Radiation', formulaOrRule: 'Stefan: P = eσAT⁴  |  Wien: λ_m T = b ≈ 2.9 × 10⁻³ m·K' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Latent Heat & Anomalous Expansion of Water',
        content: [
          'During melting or boiling at constant pressure, added heat breaks intermolecular bonds rather than increasing kinetic energy, so temperature remains constant.',
          'Water shows anomalous expansion between 0 °C and 4 °C: its density reaches a maximum at 4 °C, causing lakes to freeze from the top down while preserving liquid water beneath.',
          'Always use KELVIN temperature T (K = °C + 273.15) in Stefan–Boltzmann (T⁴) and Wien’s law (λ_m T = const). Temperature differences ΔT have the same size in °C and K.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Mixing Ice with Warm Water (Latent + Sensible Heat)',
        problem: '50 g of ice at 0 °C is mixed with 200 g of water at 40 °C in an insulated calorimeter (c_water = 4.2 J/g·°C, L_f = 336 J/g). Find final equilibrium temperature T.',
        steps: [
          'Heat needed to melt all 50 g ice at 0 °C: Q_melt = 50 × 336 = 16,800 J.',
          'Max heat water can give while cooling to 0 °C: Q_max = 200 × 4.2 × 40 = 33,600 J (> 16,800 J, so all ice melts!).',
          'Equate heat gained by melted ice to heat lost by warm water: 16,800 + 50(4.2)(T − 0) = 200(4.2)(40 − T).',
          'Divide by 4.2: 4000 + 50T = 8000 − 200T ⇒ 250T = 4000 ⇒ T = 16 °C.',
        ],
        answerCheck: 'Gain = 50(336) + 50(4.2)(16) = 16,800 + 3,360 = 20,160 J; Loss = 200(4.2)(24) = 20,160 J ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using °C instead of Kelvin in P = eσAT⁴',
        whyItHappens: 'Forgetting radiation power scales with absolute zero reference.',
        howToAvoid: 'Convert every single T in Stefan or Wien formulas to K first.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-phy-10-1',
        difficulty: 'basic',
        question: 'At what temperature do the Celsius and Fahrenheit scales read the exact same numerical value?',
        hint: 'Set F = C in F = (9/5)C + 32.',
        solution: 'C = (9/5)C + 32 ⇒ −(4/5)C = 32 ⇒ C = −40°.',
      },
      {
        id: 'pq-11-phy-10-2',
        difficulty: 'intermediate',
        question: 'If the absolute temperature of a blackbody is doubled, by what factor does its total radiated power increase, and what happens to its peak wavelength λ_m?',
        hint: 'Use P ∝ T⁴ and λ_m T = constant.',
        solution: 'Power increases by 2⁴ = 16 times; peak wavelength λ_m becomes half (λ_m / 2).',
      },
      {
        id: 'pq-11-phy-10-3',
        difficulty: 'challenging',
        question: 'A brass rod of length 1 m has α = 2 × 10⁻⁵ /°C. Find the fractional change in its volume ΔV/V when heated by 50 °C.',
        hint: 'Use γ = 3α and ΔV/V = γΔT.',
        solution: 'γ = 6 × 10⁻⁵ /°C ⇒ ΔV/V = 6 × 10⁻⁵ × 50 = 3 × 10⁻³ (or 0.3%).',
      },
    ],
    recap: ['Can I check whether all ice melts in calorimetry, apply γ = 3α, and convert °C to K in radiation laws?'],
    verification: { source: 'NCERT Class 11 Physics Ch. 10 thermal properties', status: 'verified-core' },
  },

  '11:physics:thermodynamics': {
    topicTitle: 'Zeroth, First & Second Laws, Thermodynamic Processes & Carnot Engine',
    duration: '26 mins',
    description: 'Apply the First Law ΔQ = ΔU + ΔW, compute work in isothermal/adiabatic/isobaric processes, and evaluate Carnot engine efficiency.',
    objectives: [
      'Use Physics sign convention carefully in ΔQ = ΔU + ΔW and Mayer’s relation C_p − C_v = R.',
      'Compute work done in isobaric, isochoric, isothermal, and adiabatic processes.',
      'Explain the Second Law and compute maximum efficiency η = 1 − T₂/T₁ for a Carnot engine.',
    ],
    prerequisites: ['Ideal gas law PV = nRT and work P ΔV.'],
    keyFormulasOrConcepts: [
      { label: 'First Law & Mayer’s Relation', formulaOrRule: 'ΔQ = ΔU + ΔW  (ΔW > 0 when gas expands)  |  C_p − C_v = R' },
      { label: 'Process Work', formulaOrRule: 'Isobaric: W = PΔV | Isothermal: W = nRT ln(V₂/V₁) | Adiabatic (PV^γ = const): W = (P₁V₁ − P₂V₂)/(γ − 1)' },
      { label: 'Carnot Efficiency', formulaOrRule: 'η = W/Q₁ = 1 − Q₂/Q₁ = 1 − T₂/T₁   (T in Kelvin)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. State Functions vs Path Functions & Physics Convention',
        content: [
          'Internal energy U of an ideal gas depends ONLY on temperature (ΔU = n C_v ΔT), so ΔU = 0 in any complete cyclic process or isothermal process.',
          'Both heat Q and work W are path-dependent (area under the P–V curve equals W). A clockwise closed P–V loop produces net positive work; counterclockwise absorbs net work.',
          'PHYSICS vs CHEMISTRY convention: In Physics ΔQ = ΔU + ΔW where ΔW is work done BY the gas (+ve on expansion); always note which convention a problem uses.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Carnot Engine Between 600 K and 300 K',
        problem: 'A Carnot engine operates between 327 °C and 27 °C and absorbs 2000 J of heat from the source per cycle. Find its efficiency, work output, and heat rejected.',
        steps: [
          'Convert to Kelvin: T₁ = 327 + 273 = 600 K; T₂ = 27 + 273 = 300 K.',
          'Efficiency η = 1 − T₂/T₁ = 1 − 300/600 = 0.5 (50%).',
          'Work output W = η Q₁ = 0.5 × 2000 = 1000 J; Heat rejected Q₂ = Q₁ − W = 1000 J.',
        ],
        answerCheck: 'Q₂/Q₁ = 1000/2000 = 0.5 = T₂/T₁ ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Mixing up ΔU = 0 (isothermal) with ΔQ = 0 (adiabatic)',
        whyItHappens: 'Both involve slow/fast changes of ideal gas state.',
        howToAvoid: 'Isothermal: constant T ⇒ ΔU = 0, so ΔQ = ΔW. Adiabatic: no heat exchange ⇒ ΔQ = 0, so ΔU = −ΔW.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-phy-11-1',
        difficulty: 'basic',
        question: 'A gas absorbs 500 J of heat while expanding and performing 320 J of work. What is the change in its internal energy ΔU?',
        hint: 'Use ΔQ = ΔU + ΔW.',
        solution: 'ΔU = ΔQ − ΔW = 500 − 320 = +180 J.',
      },
      {
        id: 'pq-11-phy-11-2',
        difficulty: 'intermediate',
        question: 'Why is an adiabatic P–V curve steeper than an isothermal P–V curve at any point?',
        hint: 'Compare slopes dP/dV = −P/V (isothermal) vs −γP/V (adiabatic).',
        solution: 'Since γ = C_p/C_v > 1, |dP/dV|_adiabatic = γ(P/V) is γ times steeper than |dP/dV|_isothermal = P/V.',
      },
      {
        id: 'pq-11-phy-11-3',
        difficulty: 'challenging',
        question: '2 moles of a monatomic ideal gas (C_v = 3R/2) are heated isobarically from 300 K to 400 K. In terms of R, find ΔU, ΔW, and ΔQ.',
        hint: 'ΔU = nC_vΔT, ΔW = PΔV = nRΔT, and ΔQ = ΔU + ΔW.',
        solution: 'ΔU = 2(3R/2)(100) = 300R; ΔW = 2R(100) = 200R; ΔQ = 500R.',
      },
    ],
    recap: ['Can I distinguish isothermal vs adiabatic, apply ΔQ = ΔU + ΔW, and use Kelvin in Carnot efficiency?'],
    verification: { source: 'NCERT Class 11 Physics Ch. 11 thermodynamics', status: 'verified-core' },
  },

  '11:physics:kinetic theory': {
    topicTitle: 'Ideal Gas Pressure, RMS Speed, Equipartition & Mean Free Path',
    duration: '22 mins',
    description: 'Relate gas pressure to molecular collisions, calculate v_rms and kinetic energy per molecule, apply equipartition of energy to C_v and γ, and define mean free path.',
    objectives: [
      'Derive pressure P = (1/3)ρ v_rms² and show average translational KE = (3/2)k_B T.',
      'Calculate degrees of freedom f and specific heats C_v = (f/2)R, C_p = (f/2 + 1)R, γ = 1 + 2/f.',
      'Explain mean free path λ = 1 / (√2 π n d²) qualitatively and quantitatively.',
    ],
    prerequisites: ['Momentum–impulse collisions and ideal gas equation PV = nRT.'],
    keyFormulasOrConcepts: [
      { label: 'Pressure & RMS Speed', formulaOrRule: 'P = (1/3)ρ v_rms²  |  v_rms = √(3RT/M) = √(3k_B T/m)' },
      { label: 'Equipartition of Energy', formulaOrRule: 'Mean energy per degree of freedom = ½k_B T | f = 3 (monatomic), 5 (rigid diatomic)' },
      { label: 'Specific Heat Ratio', formulaOrRule: 'C_v = (f/2)R  |  C_p = (f/2 + 1)R  |  γ = C_p/C_v = 1 + 2/f' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Temperature as Purely Translational Kinetic Energy',
        content: [
          'At a given temperature T (in K), EVERY ideal gas has the exact same average translational kinetic energy per molecule (3/2)k_B T, regardless of molar mass!',
          'Lighter molecules therefore move faster at the same temperature because v_rms ∝ 1/√M (e.g., H₂ moves 4 times faster than O₂ since M_O2/M_H2 = 32/2 = 16).',
          'For monatomic gases (He, Ne, Ar): f = 3 ⇒ γ = 5/3 ≈ 1.67. For rigid diatomic gases (N₂, O₂ at room temperature): f = 5 ⇒ γ = 7/5 = 1.40.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Comparing RMS Speeds and Total Internal Energy',
        problem: 'At what temperature is the RMS speed of oxygen molecules (M = 32 g/mol) equal to that of hydrogen molecules (M = 2 g/mol) at 27 °C?',
        steps: [
          'Convert T_H2 = 27 + 273 = 300 K.',
          'Set v_rms(O₂) = v_rms(H₂): √(3R T_O2 / 32) = √(3R × 300 / 2).',
          'T_O2 / 32 = 300 / 2 = 150 ⇒ T_O2 = 150 × 32 = 4800 K (or 4527 °C).',
        ],
        answerCheck: 'Ratio T/M = 4800/32 = 150 = 300/2 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using temperature in °C inside v_rms = √(3RT/M) or forgetting kg/mol conversion',
        whyItHappens: 'SI value R = 8.314 J/(mol·K) requires T in K and M in kg/mol (e.g., 32 × 10⁻³ kg/mol).',
        howToAvoid: 'Use ratios in K whenever comparing two states, or convert both T → K and M → kg/mol.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-phy-12-1',
        difficulty: 'basic',
        question: 'What is the ratio of average translational kinetic energies per molecule of Helium and Nitrogen gases kept in thermal equilibrium at 300 K?',
        hint: 'Translational KE per molecule = (3/2)k_B T depends only on T.',
        solution: '1 : 1 (both equal (3/2)k_B T at 300 K).',
      },
      {
        id: 'pq-11-phy-12-2',
        difficulty: 'intermediate',
        question: 'Find the values of C_v, C_p (in terms of R), and γ for a rigid diatomic gas.',
        hint: 'Rigid diatomic gas has f = 5 (3 translational + 2 rotational).',
        solution: 'C_v = (5/2)R, C_p = (7/2)R, and γ = 7/5 = 1.4.',
      },
      {
        id: 'pq-11-phy-12-3',
        difficulty: 'challenging',
        question: 'By what factor does the RMS speed of an ideal gas change when its Celsius temperature increases from 27 °C to 927 °C?',
        hint: 'Convert both temperatures to Kelvin first.',
        solution: 'T₁ = 300 K, T₂ = 1200 K. v_rms,2 / v_rms,1 = √(1200/300) = √4 = 2 (doubles).',
      },
    ],
    recap: ['Can I compute v_rms with Kelvin and kg/mol, assign degrees of freedom f, and find C_v and γ?'],
    verification: { source: 'NCERT Class 11 Physics Ch. 12 kinetic theory', status: 'verified-core' },
  },

  '11:physics:oscillations': {
    topicTitle: 'Simple Harmonic Motion (SHM), Phase, Pendulum & Energy',
    duration: '26 mins',
    description: 'Model SHM displacement, velocity, and acceleration, derive spring–mass and simple pendulum periods, and analyse kinetic/potential energy exchange.',
    objectives: [
      'Write SHM displacement x = A cos(ωt + φ) or A sin(ωt + φ) and verify a = −ω²x.',
      'Calculate velocity v = ±ω√(A² − x²), maximum speed ωA, and maximum acceleration ω²A.',
      'Apply T = 2π√(m/k) for spring–mass systems and T = 2π√(L/g) for a simple pendulum.',
    ],
    prerequisites: ['Trigonometric derivatives and uniform circular motion projection.'],
    keyFormulasOrConcepts: [
      { label: 'SHM Kinematics', formulaOrRule: 'a = −ω²x  |  v = ±ω√(A² − x²)  |  v_max = ωA, a_max = ω²A' },
      { label: 'SHM Energy', formulaOrRule: 'K = ½k(A² − x²)  |  U = ½kx²  |  Total E = ½kA² = ½mω²A²' },
      { label: 'Time Periods', formulaOrRule: 'Spring: T = 2π√(m/k)  |  Pendulum (small angle): T = 2π√(L/g)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Phase Relationships & Energy Exchange in SHM',
        content: [
          'At the mean position (x = 0): acceleration a = 0, potential energy U = 0, while speed and kinetic energy are MAXIMUM.',
          'At extreme positions (x = ±A): velocity v = 0, kinetic energy K = 0, while restoring force and acceleration magnitudes (ω²A) and U are MAXIMUM.',
          'In one full oscillation of frequency f, kinetic and potential energies peak TWICE, so mechanical energy oscillates between K and U at frequency 2f.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Where Are Kinetic and Potential Energies Equal in SHM?',
        problem: 'A particle performs SHM of amplitude A = 10 cm and time period T = 2 s. Find (a) the displacement x where K = U, and (b) its maximum speed.',
        steps: [
          '(a) Set U = ½E ⇒ ½kx² = ½(½kA²) ⇒ x² = A²/2 ⇒ x = ±A/√2 = ±10/√2 ≈ ±7.07 cm.',
          '(b) ω = 2π/T = 2π/2 = π rad/s.',
          'v_max = ωA = π × 0.10 m ≈ 0.314 m/s.',
        ],
        answerCheck: 'At x = A/√2, U = ½k(A²/2) = ¼kA² and K = E − U = ¼kA² ⇒ K = U ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking pendulum period depends on bob mass',
        whyItHappens: 'Confusing spring period 2π√(m/k) with pendulum period 2π√(L/g).',
        howToAvoid: 'Gravity pulls proportional to m and inertia resists proportional to m, so bob mass cancels in T = 2π√(L/g).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-phy-13-1',
        difficulty: 'basic',
        question: 'A simple pendulum completes 20 oscillations in 40 s. Find its time period and approximate length (take g ≈ π² ≈ 9.87 m/s²).',
        hint: 'T = 40/20 = 2 s; use T = 2π√(L/g).',
        solution: 'T = 2 s. 2 = 2π√(L/π²) ⇒ 1 = √L ⇒ L = 1 m (a seconds pendulum).',
      },
      {
        id: 'pq-11-phy-13-2',
        difficulty: 'intermediate',
        question: 'A spring of constant k is cut into two equal halves. What is the spring constant of each half?',
        hint: 'Half the length stretches half as much under the same force F.',
        solution: 'For force F, Δx_half = Δx/2, so k_half = F / (Δx/2) = 2k.',
      },
      {
        id: 'pq-11-phy-13-3',
        difficulty: 'challenging',
        question: 'For x = 5 sin(4πt + π/6) (x in cm, t in s), find amplitude, frequency, and maximum acceleration.',
        hint: 'Compare with A sin(ωt + φ) where ω = 2πf.',
        solution: 'A = 5 cm = 0.05 m; ω = 4π ⇒ f = 2 Hz; a_max = ω²A = (4π)²(0.05) = 0.8π² ≈ 7.90 m/s².',
      },
    ],
    recap: ['Can I find v(x), a(x), where K = U, and distinguish spring vs pendulum time periods?'],
    verification: { source: 'NCERT Class 11 Physics Ch. 13 oscillations', status: 'verified-core' },
  },

  '11:physics:waves': {
    topicTitle: 'Progressive Waves, Wave Speed, Superposition, Standing Waves & Beats',
    duration: '28 mins',
    description: 'Write travelling wave equations, compute string/sound speeds, distinguish standing wave harmonics in strings and pipes, and calculate beat frequencies.',
    objectives: [
      'Identify A, ω, k, λ, f, and propagation direction from y(x, t) = A sin(kx ∓ ωt + φ).',
      'Compute transverse speed on a stretched string v = √(T/μ) and Laplace-corrected speed of sound v = √(γP/ρ).',
      'Find fundamental and harmonic frequencies for strings, closed pipes, open pipes, and beats.',
    ],
    prerequisites: ['SHM phase concepts and trigonometric sum-to-product identities.'],
    keyFormulasOrConcepts: [
      { label: 'Travelling Wave', formulaOrRule: 'y = A sin(kx − ωt) [+x dir]  |  k = 2π/λ  |  v = fλ = ω/k' },
      { label: 'Wave Speeds', formulaOrRule: 'String: v = √(T/μ)  |  Gas (Laplace): v = √(γP/ρ) = √(γRT/M)' },
      { label: 'Standing Waves & Beats', formulaOrRule: 'String/Open pipe: fₙ = n(v/2L)  |  Closed pipe: fₙ = (2m−1)(v/4L)  |  f_beat = |f₁ − f₂|' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Strings vs Open Pipes vs Closed Pipes',
        content: [
          'A wave y = A sin(kx − ωt) travels in +x direction because keeping phase (kx − ωt) constant requires x to increase as t increases; y = A sin(kx + ωt) travels in −x direction.',
          'Both a stretched string (nodes at both ends) and an open organ pipe (antinodes at both ends) support ALL integer harmonics: 1f₁, 2f₁, 3f₁…',
          'A pipe closed at ONE end (node at closed end, antinode at open end) supports ONLY ODD harmonics: 1f₁, 3f₁, 5f₁…, with fundamental f₁ = v/(4L).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Extracting Wave Parameters & Beat Frequency',
        problem: 'A progressive wave is y = 0.04 sin(20πt − 2πx) where x, y are in metres and t in seconds. Find amplitude, frequency, wavelength, wave speed, and direction.',
        steps: [
          'Compare with y = A sin(ωt − kx) [note phase (ωt − kx) moves in +x since x/t = ω/k > 0].',
          'Amplitude A = 0.04 m.',
          'ω = 20π ⇒ f = ω/(2π) = 10 Hz; k = 2π ⇒ λ = 2π/k = 1 m.',
          'Wave speed v = fλ = 10 × 1 = 10 m/s in +x direction.',
        ],
        answerCheck: 'v = ω/k = 20π / (2π) = 10 m/s ✓; at t = 0.1 s, wave crest moves to x = v t = 1 m ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Including even harmonics in a pipe closed at one end',
        whyItHappens: 'Treating all pipes identically instead of checking boundary conditions.',
        howToAvoid: 'Draw node at closed end and antinode at open end: only odd multiples of λ/4 fit inside L.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-phy-14-1',
        difficulty: 'basic',
        question: 'Two tuning forks of frequencies 256 Hz and 260 Hz are sounded together. How many beats are heard per second?',
        hint: 'f_beat = |f₁ − f₂|.',
        solution: '|260 − 256| = 4 beats per second.',
      },
      {
        id: 'pq-11-phy-14-2',
        difficulty: 'intermediate',
        question: 'A steel wire 1 m long has mass 10 g and carries tension 100 N. Find the speed of transverse waves along it.',
        hint: 'Linear mass density μ = m/L = 0.01 kg/m; use v = √(T/μ).',
        solution: 'v = √(100 / 0.01) = √10,000 = 100 m/s.',
      },
      {
        id: 'pq-11-phy-14-3',
        difficulty: 'challenging',
        question: 'An open pipe and a closed pipe of equal length are sounded in their fundamental modes at the same speed of sound v. What is the ratio f_open : f_closed?',
        hint: 'f_open = v/(2L) and f_closed = v/(4L).',
        solution: 'f_open / f_closed = [v/(2L)] / [v/(4L)] = 2 : 1.',
      },
    ],
    recap: ['Can I read k, ω, v from y(x, t), distinguish pipe harmonics, and compute beat frequencies?'],
    verification: { source: 'NCERT Class 11 Physics Ch. 14 waves', status: 'verified-core' },
  },
};
