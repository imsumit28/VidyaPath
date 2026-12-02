import type {
  ClassId,
  ExamPaper,
  ExamPaperSection,
  ExamPaperSampleQuestion,
  PredictableTopic,
  QuestionTypologyItem,
  Quiz,
  QuizQuestion,
} from '../types';
import { shuffleQuestionOptions } from '../utils/quizShuffle';
import { SUBJECT_CONCEPT_BANK } from './subjectConceptQuestions';
import { QUIZZES_DATA } from './quizzesData';

export const BOARD_TYPOLOGY_50_20_30: QuestionTypologyItem[] = [
  {
    type: 'Competency-Based Questions',
    percentage: 50,
    marksLabel: '40/80 or 35/70 Marks',
    description:
      'Case-study / source-based units, real-life application scenarios, graph/table interpretation, and analytical MCQs testing concept application.',
  },
  {
    type: 'Select Response (MCQs & A-R)',
    percentage: 20,
    marksLabel: '16/80 or 14/70 Marks',
    description:
      '1-mark objective MCQs and Assertion–Reasoning pairs checking precision in laws, formulas, definitions, and logical cause–effect.',
  },
  {
    type: 'Constructed Response (SA & LA)',
    percentage: 30,
    marksLabel: '24/80 or 21/70 Marks',
    description:
      'Short Answer (2–3 marks) and Long Answer (5 marks) questions requiring NCERT-style proofs, derivations, numericals, diagrams, and named reactions.',
  },
];

export const CLASS_PATTERN_SUMMARY: Record<
  ClassId,
  { badge: string; paperMarks: string; note: string }
> = {
  '8': {
    badge: 'Foundation Assessment Pattern',
    paperMarks: '80 Marks Theory + 20 Internal',
    note: 'School annual assessments mirror CBSE’s shift toward application MCQs, case-based passages, and stepwise problem solving.',
  },
  '9': {
    badge: 'Secondary Bridge Pattern',
    paperMarks: '80 Marks Theory + 20 Internal',
    note: 'Follows the Class 10 CBSE blueprint: Section A (MCQs & Assertion-Reasoning), VSA, SA, LA, and Section E Case-Studies.',
  },
  '10': {
    badge: 'CBSE Class 10 Board Blueprint',
    paperMarks: '80 Marks Theory + 20 Internal',
    note: '50% Competency, 20% MCQs/A-R, 30% SA/LA. 3-hour papers with internal choice across Sections B, C, and D.',
  },
  '11': {
    badge: 'Senior Secondary Foundation Pattern',
    paperMarks: '70/80 Marks Theory + Practical/Internal',
    note: 'Heavy emphasis on derivations, multi-step numericals, assertion-reasoning, and source/case-study units.',
  },
  '12': {
    badge: 'CBSE Class 12 Board Blueprint',
    paperMarks: '70 Marks (Phy/Chem/Bio) or 80 Marks (Maths/Eng)',
    note: '50% Competency-Based (case studies, data/experimental analysis, A-R), 20% Objective MCQs, 30% Derivations/Numericals/LA.',
  },
};

const STANDARD_5_SECTION_80: ExamPaperSection[] = [
  { name: 'Section A', marksPerQuestion: 1, questionCount: 20, totalMarks: 20, focus: '18 MCQs + 2 Assertion–Reasoning' },
  { name: 'Section B', marksPerQuestion: 2, questionCount: 5, totalMarks: 10, focus: 'Very Short Answer (VSA) with internal choice' },
  { name: 'Section C', marksPerQuestion: 3, questionCount: 6, totalMarks: 18, focus: 'Short Answer (SA) — proofs, numericals & reasoning' },
  { name: 'Section D', marksPerQuestion: 5, questionCount: 4, totalMarks: 20, focus: 'Long Answer (LA) — high-weightage derivations & word problems' },
  { name: 'Section E', marksPerQuestion: 4, questionCount: 3, totalMarks: 12, focus: 'Case-Study / Source-Based integrated units' },
];

const SCIENCE_70_SECTIONS: ExamPaperSection[] = [
  { name: 'Section A', marksPerQuestion: 1, questionCount: 16, totalMarks: 16, focus: '12 MCQs + 4 Assertion–Reasoning' },
  { name: 'Section B', marksPerQuestion: 2, questionCount: 5, totalMarks: 10, focus: 'Very Short Answer (VSA) conceptual & numerical' },
  { name: 'Section C', marksPerQuestion: 3, questionCount: 7, totalMarks: 21, focus: 'Short Answer (SA) — derivations, mechanisms & diagrams' },
  { name: 'Section D', marksPerQuestion: 4, questionCount: 2, totalMarks: 8, focus: 'Case-Study / Data-Based questions' },
  { name: 'Section E', marksPerQuestion: 5, questionCount: 3, totalMarks: 15, focus: 'Long Answer (LA) — multi-part analytical questions' },
];

const CLASS_10_SCIENCE_SECTIONS: ExamPaperSection[] = [
  { name: 'Section A (Biology)', marksPerQuestion: 1, questionCount: 16, totalMarks: 30, focus: 'Biology questions; objective, short and long responses' },
  { name: 'Section B (Chemistry)', marksPerQuestion: 1, questionCount: 13, totalMarks: 25, focus: 'Chemistry questions; objective, short and long responses' },
  { name: 'Section C (Physics)', marksPerQuestion: 1, questionCount: 10, totalMarks: 25, focus: 'Physics questions; objective, short and long responses' },
];

const ENGLISH_80_SECTIONS: ExamPaperSection[] = [
  { name: 'Section A (Reading)', marksPerQuestion: 10, questionCount: 2, totalMarks: 20, focus: 'Two comprehension passages with mixed sub-questions' },
  { name: 'Section B (Grammar & Writing)', marksPerQuestion: 5, questionCount: 3, totalMarks: 20, focus: 'Grammar, formal writing and analytical paragraph tasks' },
  { name: 'Section C (Literature)', marksPerQuestion: 5, questionCount: 6, totalMarks: 40, focus: 'Extract-based, short-answer and long-answer literature questions' },
];

const CLASS_12_ENGLISH_SECTIONS: ExamPaperSection[] = [
  { name: 'Section A (Reading)', marksPerQuestion: 12, questionCount: 2, totalMarks: 22, focus: 'Two reading comprehension passages with sub-questions' },
  { name: 'Section B (Creative Writing)', marksPerQuestion: 5, questionCount: 4, totalMarks: 18, focus: 'Notice, invitations/replies and formal letters/articles' },
  { name: 'Section C (Literature)', marksPerQuestion: 5, questionCount: 7, totalMarks: 40, focus: 'Extract-based, short-answer and long-answer literature questions' },
];

function getSectionsForSubject(classId: ClassId, subjectId: string): ExamPaperSection[] {
  if (subjectId === 'english') return classId === '12' ? CLASS_12_ENGLISH_SECTIONS : ENGLISH_80_SECTIONS;
  if (classId === '10' && subjectId === 'science') return CLASS_10_SCIENCE_SECTIONS;
  if ((classId === '11' || classId === '12') && ['physics', 'chemistry', 'biology'].includes(subjectId)) {
    return SCIENCE_70_SECTIONS;
  }
  return STANDARD_5_SECTION_80;
}

function getOfficialQuestionCount(classId: ClassId, subjectId: string, fallback: number): number {
  if (classId === '10') {
    if (subjectId === 'english') return 11;
    if (['mathematics', 'science', 'social-science'].includes(subjectId)) return subjectId === 'science' ? 39 : 38;
  }
  if (classId === '12') {
    if (subjectId === 'english') return 13;
    if (['physics', 'chemistry', 'biology'].includes(subjectId)) return 33;
    if (subjectId === 'mathematics') return 38;
  }
  return fallback;
}

function getOfficialPatternUrl(classId: ClassId, subjectId: string): string | undefined {
  if (classId === '10') {
    const paths: Record<string, string> = {
      mathematics: 'MathsStandard-SQP.pdf', science: 'Science-SQP.pdf', english: 'EnglishL-SQP.pdf',
      'social-science': 'SocialScience-SQP.pdf',
    };
    return paths[subjectId] ? `https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/${paths[subjectId]}` : undefined;
  }
  if (classId === '12') {
    const paths: Record<string, string> = {
      mathematics: 'Maths-SQP.pdf', physics: 'Physics-SQP.pdf', chemistry: 'Chemistry-SQP.pdf',
      biology: 'Biology-SQP.pdf', english: 'EnglishCore-SQP.pdf',
    };
    return paths[subjectId] ? `https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/${paths[subjectId]}` : undefined;
  }
  return undefined;
}

function getTotalMarks(classId: ClassId, subjectId: string): number {
  if ((classId === '11' || classId === '12') && ['physics', 'chemistry', 'biology'].includes(subjectId)) {
    return 70;
  }
  return 80;
}

export const PREDICTABLE_TOPICS: Record<ClassId, Record<string, PredictableTopic[]>> = {
  '10': {
    mathematics: [
      {
        topic: 'Proof of Irrationality (√2, √3, √5) & HCF/LCM Word Problems',
        chapter: 'Real Numbers',
        frequency: 'Asked almost every year',
        questionFormat: '3-Mark Short Answer / 1-Mark MCQ',
        marksPotential: '4–6 Marks',
        tip: 'Memorize the exact NCERT contradiction steps assuming a/b in lowest terms.',
      },
      {
        topic: 'Basic Proportionality Theorem (Thales Theorem) Proof & Similarity Riders',
        chapter: 'Triangles',
        frequency: 'Very High (90%+ board papers)',
        questionFormat: '5-Mark Long Answer (Theorem + Rider)',
        marksPotential: '5–8 Marks',
        tip: 'Practice drawing the perpendiculars cleanly and writing Given, To Prove, Construction, Proof.',
      },
      {
        topic: 'Heights & Distances (Two-Triangle Elevation/Depression)',
        chapter: 'Some Applications of Trigonometry',
        frequency: 'Guaranteed Case-Study / 5-Mark LA',
        questionFormat: '4-Mark Case Study or 5-Mark LA',
        marksPotential: '4–5 Marks',
        tip: 'Draw a neat labelled right-triangle diagram first; apply tan 30°, 45°, 60° carefully.',
      },
      {
        topic: 'Tangent Perpendicularity & Two-Tangent Equal Length Proofs',
        chapter: 'Circles',
        frequency: 'Every CBSE set',
        questionFormat: '3-Mark SA / 5-Mark LA',
        marksPotential: '5–6 Marks',
        tip: 'Revise NCERT Theorem 10.1, 10.2 and inscribed quadrilateral circle questions.',
      },
      {
        topic: 'Grouped Data Mean / Median (Missing Frequencies x, y)',
        chapter: 'Statistics',
        frequency: 'High Repeat Pattern',
        questionFormat: '5-Mark LA + 1-Mark Empirical Formula MCQ',
        marksPotential: '6–8 Marks',
        tip: 'Keep cumulative frequency tables neat and remember Mode = 3 Median − 2 Mean.',
      },
      {
        topic: 'Combination of Solids (Cone + Hemisphere / Cylinder + Hemisphere)',
        chapter: 'Surface Areas and Volumes',
        frequency: 'High (Case-Study / 5-Mark)',
        questionFormat: '4–5 Mark Numerical',
        marksPotential: '5 Marks',
        tip: 'Factor out π and common terms before substituting 22/7 to avoid calculation errors.',
      },
    ],
    science: [
      {
        topic: 'Concave/Convex Mirror & Lens Ray Diagrams + Magnification Numericals',
        chapter: 'Light – Reflection and Refraction',
        frequency: 'Every board paper',
        questionFormat: '3-Mark / 5-Mark Numerical + Ray Diagram',
        marksPotential: '6–8 Marks',
        tip: 'Apply New Cartesian sign convention strictly for u, v, and f.',
      },
      {
        topic: 'Series-Parallel Resistance, Ohm’s Law & Joule Heating Numericals',
        chapter: 'Electricity',
        frequency: 'Very High',
        questionFormat: '4-Mark Case Study or 5-Mark LA',
        marksPotential: '5–7 Marks',
        tip: 'Check R = ρl/A stretching cases and P = V²/R vs I²R comparisons.',
      },
      {
        topic: 'Ethanol, Ethanoic Acid Reactions & Soaps/Micelle Formation',
        chapter: 'Carbon and its Compounds',
        frequency: 'Guaranteed 5-Mark LA / Case-Study',
        questionFormat: '5-Mark LA + Functional Group MCQ',
        marksPotential: '6 Marks',
        tip: 'Know esterification, saponification equations, and homologous series formulas.',
      },
      {
        topic: 'pH Applications & Salts (Baking Soda, Washing Soda, Plaster of Paris)',
        chapter: 'Acids, Bases and Salts',
        frequency: 'Every year',
        questionFormat: '2/3-Mark SA + Assertion-Reasoning',
        marksPotential: '5 Marks',
        tip: 'Learn exact chemical formulas (e.g., CaSO₄·½H₂O) and preparation equations.',
      },
      {
        topic: 'Human Heart Double Circulation, Nephron & Photosynthesis Experiments',
        chapter: 'Life Processes',
        frequency: 'Highest Bio Weightage',
        questionFormat: '3-Mark Diagram / 5-Mark LA',
        marksPotential: '7–9 Marks',
        tip: 'Practice clean labelled diagrams and tabular comparisons (aerobic vs anaerobic).',
      },
      {
        topic: 'Mendel’s Monohybrid/Dihybrid Cross (3:1 & 9:3:3:1) & Sex Determination',
        chapter: 'Heredity',
        frequency: 'Consistent Board Repeat',
        questionFormat: '3-Mark / 4-Mark Case Study',
        marksPotential: '4–5 Marks',
        tip: 'Always draw the Punnett square and state both phenotypic and genotypic ratios.',
      },
    ],
    'social-science': [
      {
        topic: 'Non-Cooperation & Civil Disobedience Movement + Map Work',
        chapter: 'Nationalism in India',
        frequency: 'Fixed History & Map Question',
        questionFormat: '5-Mark LA + 2-Mark History Map',
        marksPotential: '7 Marks',
        tip: 'Memorize Congress Sessions (Calcutta 1920, Nagpur 1920, Madras 1927) and Salt March centres.',
      },
      {
        topic: 'Unification of Germany & Italy / Treaty of Vienna 1815',
        chapter: 'The Rise of Nationalism in Europe',
        frequency: 'Very High',
        questionFormat: '3-Mark / 5-Mark LA',
        marksPotential: '5 Marks',
        tip: 'Structure answers in 5 numbered points highlighting Cavour, Garibaldi, and Bismarck.',
      },
      {
        topic: 'Major Crops, Soil Types & Manufacturing Industry Pollution Control',
        chapter: 'Agriculture & Manufacturing Industries',
        frequency: 'Guaranteed Geography + Map',
        questionFormat: '3-Mark SA + 3-Mark Map Work',
        marksPotential: '6–8 Marks',
        tip: 'Practice locating dams, iron-steel plants, and software parks on the India outline map.',
      },
      {
        topic: 'Functions & Challenges of Political Parties + Power Sharing (Belgium/Sri Lanka)',
        chapter: 'Political Parties & Power Sharing',
        frequency: 'Every year',
        questionFormat: '5-Mark LA + 4-Mark Source-Based',
        marksPotential: '6–8 Marks',
        tip: 'Distinguish national vs state party criteria clearly.',
      },
      {
        topic: 'Formal vs Informal Credit & Self-Help Groups (SHGs)',
        chapter: 'Money and Credit',
        frequency: 'Very High',
        questionFormat: '3-Mark / 5-Mark LA + Case Study',
        marksPotential: '5 Marks',
        tip: 'Explain collateral, terms of credit, and how SHGs empower rural borrowers.',
      },
    ],
    english: [
      {
        topic: 'Discursive & Data-Based Factual Comprehension Passages',
        chapter: 'Reading Skills',
        frequency: 'Fixed 20 Marks',
        questionFormat: '1-Mark Inference MCQs & Short Answers',
        marksPotential: '20 Marks',
        tip: 'Skim the questions first and verify vocabulary meanings in context.',
      },
      {
        topic: 'Formal Letter (Editor / Complaint / Enquiry) & Analytical Paragraph',
        chapter: 'Writing Skills',
        frequency: 'Fixed 10 Marks',
        questionFormat: 'Two 5-Mark Writing Tasks',
        marksPotential: '10 Marks',
        tip: 'Stick strictly to CBSE letter format and compare trends objectively in analytical paragraphs.',
      },
      {
        topic: 'Extract-Based Competency & Theme/Character Questions (First Flight & Footprints)',
        chapter: 'Literature',
        frequency: 'Fixed 40 Marks',
        questionFormat: 'Extract MCQs + 3-Mark & 6-Mark Comparative LA',
        marksPotential: '40 Marks',
        tip: 'Prepare 6-mark comparative character answers (e.g., Lencho, Mandela, Valli, Bholi).',
      },
    ],
  },
  '12': {
    mathematics: [
      {
        topic: 'Properties of Definite Integrals & Integration by Parts / Partial Fractions',
        chapter: 'Integrals',
        frequency: 'Highest Calculus Weightage',
        questionFormat: '3-Mark SA + 5-Mark LA',
        marksPotential: '8–10 Marks',
        tip: 'Master King’s property ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx and modulus splitting.',
      },
      {
        topic: 'Maxima & Minima Word Problems (Cylinder/Cone Inscribed in Sphere)',
        chapter: 'Applications of Derivatives',
        frequency: 'Almost every CBSE paper',
        questionFormat: '5-Mark LA or 4-Mark Case Study',
        marksPotential: '5–6 Marks',
        tip: 'Show the second-derivative test f″(x) < 0 or > 0 explicitly for full marks.',
      },
      {
        topic: 'Matrix Inverse Method to Solve Linear System AX = B',
        chapter: 'Matrices & Determinants',
        frequency: 'Guaranteed 5-Mark LA',
        questionFormat: '5-Mark LA',
        marksPotential: '5 Marks',
        tip: 'Verify |A| ≠ 0 first and double-check cofactor signs before finding adj(A).',
      },
      {
        topic: 'Shortest Distance Between Skew Lines & Image/Foot of Perpendicular',
        chapter: 'Three Dimensional Geometry',
        frequency: 'Every board paper',
        questionFormat: '5-Mark LA + 1-Mark Direction Cosine MCQ',
        marksPotential: '6–8 Marks',
        tip: 'Write vector & Cartesian formulas cleanly and take cross-product carefully.',
      },
      {
        topic: 'Bayes’ Theorem & Conditional Probability Case Studies',
        chapter: 'Probability',
        frequency: 'Every year',
        questionFormat: '4-Mark Case Study / 5-Mark LA',
        marksPotential: '6–8 Marks',
        tip: 'Define events E₁, E₂, and A clearly before writing P(Eᵢ|A).',
      },
    ],
    physics: [
      {
        topic: 'Gauss’s Law Applications, Parallel Plate Capacitor & Kirchhoff’s Loop Rules',
        chapter: 'Electrostatics & Current Electricity',
        frequency: 'Every CBSE set',
        questionFormat: '3-Mark Derivation + 5-Mark LA',
        marksPotential: '10–12 Marks',
        tip: 'Draw Gaussian surfaces and current directions clearly on circuit diagrams.',
      },
      {
        topic: 'Biot-Savart Law, Moving Coil Galvanometer & Series LCR Resonance',
        chapter: 'Magnetism, EMI & Alternating Current',
        frequency: 'Very High',
        questionFormat: '3-Mark / 5-Mark Derivation + Phasor Diagram',
        marksPotential: '10–12 Marks',
        tip: 'Practice conversion of galvanometer to ammeter/voltmeter numericals.',
      },
      {
        topic: 'Lens Maker’s Formula, Prism Deviation & Compound Microscope / Telescope',
        chapter: 'Ray Optics and Optical Instruments',
        frequency: 'Guaranteed 5-Mark LA',
        questionFormat: '5-Mark Derivation + Ray Diagram',
        marksPotential: '8–10 Marks',
        tip: 'Draw arrowheads on all light rays and clearly show virtual image formation.',
      },
      {
        topic: 'Huygens Principle Reflection/Refraction & YDSE Fringe Width',
        chapter: 'Wave Optics',
        frequency: 'Consistent Repeat',
        questionFormat: '3-Mark SA / 4-Mark Case Study',
        marksPotential: '5–6 Marks',
        tip: 'Contrast interference vs diffraction intensity distribution graphs.',
      },
      {
        topic: 'p-n Junction I-V Characteristics & Half-Wave / Full-Wave Rectifier',
        chapter: 'Semiconductor Electronics',
        frequency: 'Fixed 7-Mark Unit',
        questionFormat: '3-Mark Diagram + 1-Mark Band-Gap MCQ',
        marksPotential: '7 Marks',
        tip: 'Label input AC and output pulsating DC waveforms neatly.',
      },
    ],
    chemistry: [
      {
        topic: 'Nernst Equation, Kohlrausch’s Law & First-Order Kinetics / Arrhenius',
        chapter: 'Electrochemistry & Chemical Kinetics',
        frequency: 'Highest Physical Chem Repeat',
        questionFormat: '3-Mark Numerical + 4-Mark Case Study',
        marksPotential: '10–12 Marks',
        tip: 'Watch units of R, T (Kelvin), and t₁/₂ = 0.693/k for first-order reactions.',
      },
      {
        topic: 'Raoult’s Law, Azeotropes & Colligative Properties (van ’t Hoff Factor)',
        chapter: 'Solutions',
        frequency: 'Every year',
        questionFormat: '3-Mark Numerical + 1-Mark A-R',
        marksPotential: '7 Marks',
        tip: 'Always include van ’t Hoff factor i for dissociating/associating electrolytes.',
      },
      {
        topic: 'IUPAC Naming, VBT Hybridisation & CFT Splitting in Coordination Complexes',
        chapter: 'Coordination Compounds',
        frequency: 'Guaranteed 5–7 Marks',
        questionFormat: '3-Mark SA + Case Study / MCQ',
        marksPotential: '7 Marks',
        tip: 'Check spectrochemical series strength (strong vs weak field ligands) for pairing.',
      },
      {
        topic: 'Name Reactions (Aldol, Cannizzaro, Rosenmund, Hoffmann Bromamide) & Tests',
        chapter: 'Aldehydes, Ketones, Carboxylic Acids & Amines',
        frequency: 'Every board paper',
        questionFormat: '5-Mark Conversion/Identification Chain',
        marksPotential: '12–15 Marks',
        tip: 'Memorize distinguishing tests: Tollens’, Fehling’s, Iodoform, Hinsberg, and Carbylamine.',
      },
    ],
    biology: [
      {
        topic: 'DNA Replication, Transcription, Lac Operon & Pedigree Analysis',
        chapter: 'Genetics & Molecular Basis of Inheritance',
        frequency: 'Highest Weightage (20 Marks Unit)',
        questionFormat: '5-Mark LA + 4-Mark Case Study',
        marksPotential: '12–14 Marks',
        tip: 'Clearly differentiate template vs coding strand polarity (3′→5′ vs 5′→3′).',
      },
      {
        topic: 'Double Fertilisation, Gametogenesis & Hormonal Control of Menstrual Cycle',
        chapter: 'Reproduction Unit',
        frequency: 'Every CBSE paper',
        questionFormat: '3-Mark Diagram + 5-Mark LA',
        marksPotential: '10 Marks',
        tip: 'Practice labelled diagrams of anatropous ovule, embryo sac, and sperm.',
      },
      {
        topic: 'rDNA Technology (Restriction Enzymes, pBR322, PCR) & Bt Cotton / Insulin',
        chapter: 'Biotechnology Unit',
        frequency: 'Fixed 12 Marks',
        questionFormat: '3-Mark SA + 4-Mark Case Study',
        marksPotential: '10–12 Marks',
        tip: 'Know EcoRI palindromic sequence, selectable markers, and 3 PCR steps.',
      },
      {
        topic: 'Immunity (Active/Passive), HIV/Malaria Life Cycle & Biodiversity Conservation',
        chapter: 'Human Health & Ecology',
        frequency: 'Consistent Repeat',
        questionFormat: '2/3-Mark SA + Assertion-Reasoning',
        marksPotential: '10 Marks',
        tip: 'Revise antibody structure (H₂L₂) and species-area relationship log equation.',
      },
    ],
    english: [
      {
        topic: 'Unseen Factual/Case-Based & Discursive Reading Passages',
        chapter: 'Reading Comprehension',
        frequency: 'Fixed 22 Marks',
        questionFormat: 'MCQs, Inference & Vocabulary Questions',
        marksPotential: '22 Marks',
        tip: 'Support inference answers directly from textual cues without outside assumptions.',
      },
      {
        topic: 'Notice, Formal Invitation/Reply, Job Application, Report & Article Writing',
        chapter: 'Creative Writing Skills',
        frequency: 'Fixed 18 Marks',
        questionFormat: '4-Mark Short + 5-Mark Long Formats',
        marksPotential: '18 Marks',
        tip: 'Put notices and formal invitations inside clean boxes and stay within word limits.',
      },
      {
        topic: 'Flamingo & Vistas Extract Competency + 5-Mark Thematic Comparisons',
        chapter: 'Literature',
        frequency: 'Fixed 40 Marks',
        questionFormat: 'Extract MCQs + Short & Long Answer Comparisons',
        marksPotential: '40 Marks',
        tip: 'Connect characters across chapters (e.g., M. Hamel, Sophie, Sadao, Charley).',
      },
    ],
  },
  '8': {
    mathematics: [
      {
        topic: 'Linear Equations Word Problems & Algebraic Identities',
        chapter: 'Linear Equations & Algebraic Expressions',
        frequency: 'High School-Exam Repeat',
        questionFormat: '3-Mark / 5-Mark Word & Identity Problems',
        marksPotential: '10–12 Marks',
        tip: 'Use (a±b)² and (a+b)(a−b) identities rather than brute multiplication.',
      },
      {
        topic: 'Mensuration of Trapezium, Cylinder, Cube & Cuboid',
        chapter: 'Mensuration',
        frequency: 'Guaranteed LA',
        questionFormat: '4-Mark Case Study / 5-Mark Numerical',
        marksPotential: '8 Marks',
        tip: 'Convert all dimensions to the same unit (cm or m) before applying formulas.',
      },
      {
        topic: 'Compound Interest & Direct/Inverse Proportion',
        chapter: 'Comparing Quantities & Proportions',
        frequency: 'Very High',
        questionFormat: '3-Mark / 4-Mark Application',
        marksPotential: '8 Marks',
        tip: 'Check whether compounding is annual or half-yearly before adjusting rate/time.',
      },
    ],
    science: [
      {
        topic: 'Force, Pressure, Friction & Laws of Reflection of Light',
        chapter: 'Force, Friction & Light',
        frequency: 'Core Physics Focus',
        questionFormat: '2/3-Mark Reasoning + Ray Diagram',
        marksPotential: '14 Marks',
        tip: 'Explain daily-life friction and pressure examples using P = F/A.',
      },
      {
        topic: 'Metals vs Non-Metals, Combustion Flame Zones & Electroplating',
        chapter: 'Materials, Combustion & Electric Current',
        frequency: 'Very High',
        questionFormat: '3-Mark Diagram + Case Study',
        marksPotential: '14 Marks',
        tip: 'Label the outermost non-luminous, middle luminous, and innermost dark zones of a candle flame.',
      },
    ],
    english: [
      {
        topic: 'Unseen Passages, Formal Letters & Integrated Grammar Editing',
        chapter: 'Reading & Writing',
        frequency: 'Fixed Exam Core',
        questionFormat: 'MCQs + Gap Filling + Letter Writing',
        marksPotential: '35+ Marks',
        tip: 'Check subject-verb agreement and tense consistency across every blank.',
      },
    ],
    'social-science': [
      {
        topic: 'Revolt of 1857, Indian Constitution Fundamental Rights & Resources',
        chapter: 'History, Civics & Geography',
        frequency: 'Annual Exam Core',
        questionFormat: '3/5-Mark Structured Answers + Map Work',
        marksPotential: '25+ Marks',
        tip: 'Support History and Civics answers with specific dates, articles, and examples.',
      },
    ],
  },
  '9': {
    mathematics: [
      {
        topic: 'Congruence of Triangles (SAS, ASA, SSS, RHS) & Angle Sum Proofs',
        chapter: 'Lines, Angles & Triangles',
        frequency: 'Guaranteed 5-Mark Proofs',
        questionFormat: '3-Mark / 5-Mark Geometry Proofs',
        marksPotential: '12–15 Marks',
        tip: 'State each step with the exact axiom or theorem name in brackets.',
      },
      {
        topic: 'Factor & Remainder Theorems + Heron’s Formula & Surface Area of Sphere/Cone',
        chapter: 'Polynomials, Heron’s Formula & Volumes',
        frequency: 'Very High',
        questionFormat: '4-Mark Case Study + 3-Mark Numericals',
        marksPotential: '14 Marks',
        tip: 'Verify polynomial zeroes by substitution and simplify √s(s−a)(s−b)(s−c) via prime pairs.',
      },
    ],
    science: [
      {
        topic: 'Equations of Motion Graphs, Newton’s Second Law & Universal Gravitation',
        chapter: 'Motion, Force & Gravitation',
        frequency: 'Highest Physics Weightage',
        questionFormat: '3-Mark Numerical + Graph Case Study',
        marksPotential: '16 Marks',
        tip: 'Remember area under v–t graph gives displacement and slope gives acceleration.',
      },
      {
        topic: 'Mole Concept / Atomic Models & Plant/Animal Cell + Tissues',
        chapter: 'Atoms, Molecules & Tissues',
        frequency: 'Every Annual Paper',
        questionFormat: 'Assertion-Reasoning + Labelled Diagrams',
        marksPotential: '16 Marks',
        tip: 'Compare meristematic vs permanent tissues and Bohr vs Rutherford postulates.',
      },
    ],
    english: [
      {
        topic: 'Beehive & Moments Extracts + Descriptive Paragraphs & Diary Entries',
        chapter: 'Literature & Writing',
        frequency: 'Annual Exam Blueprint',
        questionFormat: 'Extract MCQs + 5-Mark Writing Tasks',
        marksPotential: '45+ Marks',
        tip: 'Keep diary entries in first-person reflective tone with date, day, and time.',
      },
    ],
    'social-science': [
      {
        topic: 'French Revolution, Nazism, Physical Features of India & Constitutional Design',
        chapter: 'History, Geography & Civics',
        frequency: 'High Annual Weightage',
        questionFormat: '5-Mark LA + 4-Mark Source Passages + Map',
        marksPotential: '30+ Marks',
        tip: 'Practice map identification of French cities, Indian peaks, rivers, and plateaus.',
      },
    ],
  },
  '11': {
    mathematics: [
      {
        topic: 'Trigonometric Identities, Complex Numbers & Binomial/Conic Sections',
        chapter: 'Trigonometry, Algebra & Conics',
        frequency: 'Core Class 11 Weightage',
        questionFormat: '3-Mark Proofs + 5-Mark LA',
        marksPotential: '25+ Marks',
        tip: 'Master compound-angle formulas and standard parabola/ellipse/hyperbola equations.',
      },
      {
        topic: 'Limits & Derivatives (First Principle) + Permutations/Combinations',
        chapter: 'Calculus & Combinatorics',
        frequency: 'Guaranteed Annual Exam',
        questionFormat: '3/5-Mark Derivations + Case Study',
        marksPotential: '18 Marks',
        tip: 'Always check 0/0 indeterminate forms before simplifying limits.',
      },
    ],
    physics: [
      {
        topic: 'Projectile Motion, Work–Energy Theorem, Rotational Inertia & Thermodynamics',
        chapter: 'Mechanics & Thermal Physics',
        frequency: 'Highest Class 11 Weightage',
        questionFormat: '3/5-Mark Derivations + Numericals',
        marksPotential: '30+ Marks',
        tip: 'Practice conservation of angular momentum and parallel/perpendicular axis theorems.',
      },
    ],
    chemistry: [
      {
        topic: 'Chemical Bonding (VSEPR, MOT), Chemical Equilibrium & Thermodynamics',
        chapter: 'Structure, Bonding & Energetics',
        frequency: 'Every Annual Exam',
        questionFormat: 'Assertion-Reasoning + 3-Mark Numericals',
        marksPotential: '25+ Marks',
        tip: 'Draw MO diagrams for O₂, N₂ and relate ΔG° = −RT ln K.',
      },
    ],
    biology: [
      {
        topic: 'Cell Cycle (Mitosis/Meiosis), C3/C4 Photosynthesis & Cardiac Cycle / Neural Control',
        chapter: 'Cell Biology & Physiology',
        frequency: 'Core Class 11 Biology',
        questionFormat: '3-Mark / 5-Mark Diagrams & Case Study',
        marksPotential: '28+ Marks',
        tip: 'Compare C3 vs C4 pathways and prophase-I substages clearly.',
      },
    ],
    english: [
      {
        topic: 'Note-Making & Summary + Hornbill/Snapshots Thematic Long Answers',
        chapter: 'Reading, Writing & Literature',
        frequency: 'Standard Class 11 Blueprint',
        questionFormat: 'Note-Making + Debates/Speeches + Literature',
        marksPotential: '40+ Marks',
        tip: 'Use a clean numbered indentation scheme and abbreviation key in note-making.',
      },
    ],
  },
};

const SUBJECT_LABELS: Record<string, string> = {
  mathematics: 'Mathematics',
  science: 'Science',
  physics: 'Physics',
  chemistry: 'Chemistry',
  biology: 'Biology',
  english: 'English',
  'social-science': 'Social Science',
};

function buildSampleQuestions(
  classId: ClassId,
  subjectId: string,
  kind: 'PYQ' | 'Mock Paper',
  year: string,
): ExamPaperSampleQuestion[] {
  const predictable = PREDICTABLE_TOPICS[classId]?.[subjectId] || [];
  const p1 = predictable[0];
  const p2 = predictable[1] || predictable[0];
  const p3 = predictable[2] || predictable[0];
  const subjectName = SUBJECT_LABELS[subjectId] || subjectId;

  if (subjectId === 'english') {
    return [
      {
        qNo: 'Q1',
        section: 'Section A (Reading)',
        type: 'Competency / Inference Passage',
        marks: 10,
        question: `[${kind} ${year}] Read an unseen discursive/data passage and answer inference, tone, and vocabulary-in-context questions.`,
        keyPoints: [
          'Cite specific textual evidence for inference items.',
          'Keep 2-mark answers concise (30–40 words).',
        ],
      },
      {
        qNo: 'Q4',
        section: 'Section B (Writing)',
        type: 'Formal Writing Task',
        marks: 5,
        question: `[${kind} ${year}] Draft a structured formal letter/analytical task following standard CBSE Class ${classId} format and word limit (100–120 words).`,
        keyPoints: [
          'Format (1 mark): Sender address, date, receiver, subject, salutation.',
          'Content & Accuracy (4 marks): Clear issue, supporting points, formal register.',
        ],
      },
      {
        qNo: 'Q8',
        section: 'Section C (Literature)',
        type: 'Long Thematic / Comparative Question',
        marks: 6,
        question: `[${kind} ${year}] Compare character choices and central themes across prescribed Class ${classId} prose/poetry units (${p1?.chapter || 'Literature'}).`,
        keyPoints: [
          'Connect both texts with textual incidents rather than plot summary.',
          'Highlight the author’s core message in the concluding lines.',
        ],
      },
    ];
  }

  return [
    {
      qNo: 'Q19–Q20',
      section: 'Section A',
      type: 'Assertion–Reasoning (Predictable Board Format)',
      marks: 1,
      question: `[${kind} ${year}] Evaluate Assertion (A) and Reason (R) based on ${p1?.topic || `${subjectName} core laws`} using independent truth check and "because" linkage.`,
      keyPoints: [
        'Test A and R independently before checking causal explanation.',
        'Watch out for true statements that do not explain each other (Option B).',
      ],
    },
    {
      qNo: 'Q32',
      section: 'Section D',
      type: '5-Mark Long Answer (High-Weightage)',
      marks: 5,
      question: `[${kind} ${year}] High-yield ${subjectName} problem from ${p1?.chapter || 'Core Unit'}: ${p1?.topic || 'Derivation / Theorem / Reaction chain'}.`,
      keyPoints: [
        p1?.tip || 'Show step-by-step derivation, diagram, or balanced equations.',
        'Highlight final result with proper units or concluding statement.',
      ],
    },
    {
      qNo: 'Q37',
      section: 'Section E',
      type: '4-Mark Case-Study / Source-Based Unit',
      marks: 4,
      question: `[${kind} ${year}] Real-world / experimental scenario anchored in ${p2?.chapter || p3?.chapter || 'Core Concepts'} (${p2?.topic || 'Application problem'}) with 1+1+2 mark sub-questions.`,
      keyPoints: [
        'Read sub-questions before scanning the paragraph.',
        'Show formula substitution clearly in the 2-mark internal-choice subpart.',
      ],
    },
  ];
}

// Handcrafted high-accuracy CBSE Class 10 & Class 12 Board PYQ / Mock Questions
const CURATED_PAPER_QUESTIONS: Record<string, QuizQuestion[]> = {
  '10-mathematics': [
    {
      id: 'bp-10-m-1',
      questionText: 'Assertion (A): The number 6ⁿ cannot end with the digit 0 for any natural number n.\nReason (R): A number ends with 0 if and only if its prime factorisation contains both 2 and 5.',
      options: [
        'Both A and R are true, and R is the correct explanation of A',
        'Both A and R are true, but R is not the correct explanation of A',
        'A is true, but R is false',
        'A is false, but R is true',
      ],
      correctIndex: 0,
      explanation: '6ⁿ = (2 × 3)ⁿ = 2ⁿ × 3ⁿ lacks prime factor 5. By Fundamental Theorem of Arithmetic uniqueness, it can never end with 0.',
      solutionSteps: [
        'Factorise 6ⁿ = 2ⁿ × 3ⁿ.',
        'For any integer to end in 0, it must be divisible by 10 = 2 × 5.',
        'Since 5 is absent and prime factorisation is unique, A is true and R is its exact cause.',
      ],
      keyConcept: 'Fundamental Theorem of Arithmetic',
      difficulty: 'medium',
      questionType: 'Assertion-Reasoning',
      yearTag: 'CBSE 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-10-m-2',
      questionText: 'If the quadratic equation px² − 2√5 px + 15 = 0 has two equal real roots, then the value of p (p ≠ 0) is:',
      options: ['p = 1', 'p = 3', 'p = 5', 'p = 15'],
      correctIndex: 1,
      explanation: 'Equal roots require discriminant D = b² − 4ac = 0: (−2√5 p)² − 4(p)(15) = 20p² − 60p = 0 ⇒ p = 3 (since p ≠ 0).',
      solutionSteps: [
        'Identify a = p, b = −2√5 p, c = 15.',
        'Set D = b² − 4ac = 0 ⇒ 20p² − 60p = 0.',
        '20p(p − 3) = 0 ⇒ p = 3 (p ≠ 0).',
      ],
      keyConcept: 'Discriminant & Nature of Roots',
      difficulty: 'medium',
      questionType: 'PYQ',
      yearTag: 'CBSE 2023',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-10-m-3',
      questionText: 'In △ABC, DE ∥ BC with AD = 2 cm, DB = 3 cm, and AE = 4 cm. Using Basic Proportionality Theorem, the length of AC is:',
      options: ['6 cm', '8 cm', '10 cm', '12 cm'],
      correctIndex: 2,
      explanation: 'By BPT, AD/DB = AE/EC ⇒ 2/3 = 4/EC ⇒ EC = 6 cm. Therefore AC = AE + EC = 4 + 6 = 10 cm.',
      solutionSteps: [
        'Apply BPT: AD / DB = AE / EC.',
        'Substitute: 2 / 3 = 4 / EC ⇒ EC = 6 cm.',
        'Add segments: AC = AE + EC = 4 + 6 = 10 cm.',
      ],
      keyConcept: 'Basic Proportionality Theorem',
      difficulty: 'medium',
      questionType: 'Competency',
      yearTag: 'CBSE 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-10-m-4',
      questionText: '[Case-Study] A drone hovers at height 30√3 m above level ground. From a ground sensor P, the angle of elevation to the drone is 60°. After the drone moves horizontally away, the angle of elevation from P becomes 30°. How far did the drone move horizontally?',
      options: ['30 m', '60 m', '60√3 m', '90 m'],
      correctIndex: 1,
      explanation: 'Initial distance d₁ = (30√3)/tan 60° = 30 m. Final distance d₂ = (30√3)/tan 30° = 90 m. Horizontal shift = 90 − 30 = 60 m.',
      solutionSteps: [
        'In first right triangle: tan 60° = (30√3)/d₁ ⇒ √3 = (30√3)/d₁ ⇒ d₁ = 30 m.',
        'In second right triangle: tan 30° = (30√3)/d₂ ⇒ 1/√3 = (30√3)/d₂ ⇒ d₂ = 90 m.',
        'Horizontal distance moved = d₂ − d₁ = 90 − 30 = 60 m.',
      ],
      keyConcept: 'Heights and Distances',
      difficulty: 'hard',
      questionType: 'Case-Study',
      yearTag: 'CBSE Board Pattern',
      marks: 4,
      isPredictable: true,
    },
    {
      id: 'bp-10-m-5',
      questionText: 'Two tangents PA and PB are drawn from external point P to a circle with centre O such that ∠APB = 70°. Then ∠OAB equals:',
      options: ['35°', '40°', '55°', '70°'],
      correctIndex: 0,
      explanation: '∠AOB = 180° − 70° = 110°. In isosceles △OAB (OA = OB), ∠OAB = (180° − 110°)/2 = 35°.',
      solutionSteps: [
        'Radius ⊥ tangent at A and B ⇒ ∠OAP = ∠OBP = 90°.',
        'In quadrilateral OAPB, ∠AOB = 180° − ∠APB = 110°.',
        'Since OA = OB (radii), ∠OAB = ∠OBA = (180° − 110°)/2 = 35°.',
      ],
      keyConcept: 'Tangents from External Point',
      difficulty: 'medium',
      questionType: 'PYQ',
      yearTag: 'CBSE 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-10-m-6',
      questionText: 'For a grouped frequency distribution, if Mean = 24 and Median = 26, then using the empirical relationship the Mode is:',
      options: ['25', '28', '30', '32'],
      correctIndex: 2,
      explanation: 'Mode = 3 Median − 2 Mean = 3(26) − 2(24) = 78 − 48 = 30.',
      solutionSteps: [
        'Recall empirical relation: Mode = 3 Median − 2 Mean.',
        'Compute: 3 × 26 − 2 × 24 = 78 − 48 = 30.',
      ],
      keyConcept: 'Empirical Relation (Statistics)',
      difficulty: 'easy',
      questionType: 'PYQ',
      yearTag: 'CBSE 2023',
      marks: 1,
      isPredictable: true,
    },
  ],
  '10-science': [
    {
      id: 'bp-10-s-1',
      questionText: 'Assertion (A): White silver chloride turns grey in sunlight.\nReason (R): Decomposition of silver chloride in presence of sunlight forms silver metal and chlorine gas.',
      options: [
        'Both A and R are true, and R is the correct explanation of A',
        'Both A and R are true, but R is not the correct explanation of A',
        'A is true, but R is false',
        'A is false, but R is true',
      ],
      correctIndex: 0,
      explanation: '2AgCl(s) —(sunlight)→ 2Ag(s) + Cl₂(g). Metallic silver gives the grey colour (photolytic decomposition).',
      solutionSteps: [
        'Check Assertion: AgCl turns grey on sunlight exposure (True).',
        'Check Reason: Photolytic decomposition yields grey Ag and Cl₂ (True).',
        'Reason directly explains why the colour turns grey.',
      ],
      keyConcept: 'Photolytic Decomposition',
      difficulty: 'easy',
      questionType: 'Assertion-Reasoning',
      yearTag: 'CBSE 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-10-s-2',
      questionText: '[Case-Study] An object is placed 30 cm in front of a concave mirror of focal length 15 cm. Where is the image formed and what is its magnification?',
      options: [
        'v = −30 cm, m = −1 (real, inverted, same size)',
        'v = +30 cm, m = +1 (virtual, erect)',
        'v = −15 cm, m = −0.5 (diminished)',
        'v = −60 cm, m = −2 (enlarged)',
      ],
      correctIndex: 0,
      explanation: 'Here u = −30 cm = −2f (at C). By 1/f = 1/v + 1/u ⇒ 1/(−15) = 1/v + 1/(−30) ⇒ v = −30 cm, m = −v/u = −1.',
      solutionSteps: [
        'Apply sign convention: f = −15 cm, u = −30 cm.',
        '1/v = 1/f − 1/u = −1/15 + 1/30 = −1/30 ⇒ v = −30 cm.',
        'Magnification m = −v/u = −(−30)/(−30) = −1.',
      ],
      keyConcept: 'Mirror Formula & Magnification',
      difficulty: 'medium',
      questionType: 'Case-Study',
      yearTag: 'CBSE Board Pattern',
      marks: 4,
      isPredictable: true,
    },
    {
      id: 'bp-10-s-3',
      questionText: 'A wire of resistance 16 Ω is melted and drawn into a wire of double its original length (same volume). What is the new resistance?',
      options: ['8 Ω', '16 Ω', '32 Ω', '64 Ω'],
      correctIndex: 3,
      explanation: 'Doubling length at constant volume halves cross-sectional area (A′ = A/2). So R′ = ρ(2l)/(A/2) = 4R = 4 × 16 = 64 Ω.',
      solutionSteps: [
        'Volume V = l·A remains constant, so l′ = 2l implies A′ = A/2.',
        'R′ = ρ l′ / A′ = ρ (2l) / (A/2) = 4(ρl/A) = 4R.',
        'R′ = 4 × 16 = 64 Ω.',
      ],
      keyConcept: 'Resistivity & Wire Stretching',
      difficulty: 'hard',
      questionType: 'Competency',
      yearTag: 'CBSE 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-10-s-4',
      questionText: 'When ethanol reacts with ethanoic acid in the presence of concentrated H₂SO₄, a sweet-smelling compound is formed. This reaction is called:',
      options: ['Saponification', 'Esterification', 'Hydrogenation', 'Combustion'],
      correctIndex: 1,
      explanation: 'CH₃COOH + C₂H₅OH —(conc. H₂SO₄)→ CH₃COOC₂H₅ (ethyl ethanoate, an ester) + H₂O.',
      solutionSteps: [
        'Carboxylic acid + alcohol in acid medium yields ester + water.',
        'Concentrated H₂SO₄ acts as a dehydrating agent and catalyst.',
      ],
      keyConcept: 'Esterification Reaction',
      difficulty: 'easy',
      questionType: 'PYQ',
      yearTag: 'CBSE 2023',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-10-s-5',
      questionText: 'In Mendel’s dihybrid cross between round yellow (RRYY) and wrinkled green (rryy) pea seeds, the F₂ phenotypic ratio is:',
      options: ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '9 : 7'],
      correctIndex: 2,
      explanation: 'Independent assortment of two traits yields 9 Round-Yellow : 3 Round-Green : 3 Wrinkled-Yellow : 1 Wrinkled-Green.',
      solutionSteps: [
        'F₁ hybrids are all RrYy (Round Yellow).',
        'Selfing RrYy × RrYy produces 16 combinations in ratio 9 : 3 : 3 : 1.',
      ],
      keyConcept: 'Mendel’s Law of Independent Assortment',
      difficulty: 'medium',
      questionType: 'PYQ',
      yearTag: 'CBSE 2024',
      marks: 1,
      isPredictable: true,
    },
  ],
  '12-physics': [
    {
      id: 'bp-12-p-1',
      questionText: 'Assertion (A): In a Young’s double-slit experiment, if the entire setup is immersed in water (n = 4/3), the fringe width decreases.\nReason (R): Wavelength of light decreases in a denser medium (λ′ = λ/n) and β = λD/d.',
      options: [
        'Both A and R are true, and R is the correct explanation of A',
        'Both A and R are true, but R is not the correct explanation of A',
        'A is true, but R is false',
        'A is false, but R is true',
      ],
      correctIndex: 0,
      explanation: 'Since λ′ = λ/n in water, β′ = λ′D/d = β/n, so fringe width shrinks to 3/4 of its air value.',
      solutionSteps: [
        'Refractive index n = λ_air / λ_water ⇒ λ_water = λ_air / n.',
        'Fringe width β ∝ λ, hence β decreases in water.',
      ],
      keyConcept: 'YDSE Fringe Width',
      difficulty: 'medium',
      questionType: 'Assertion-Reasoning',
      yearTag: 'CBSE 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-12-p-2',
      questionText: 'In a series LCR circuit at resonance (X_L = X_C), the power factor cos φ and phase difference φ between voltage and current are:',
      options: [
        'cos φ = 0, φ = 90°',
        'cos φ = 1, φ = 0°',
        'cos φ = 0.5, φ = 60°',
        'cos φ = 1/√2, φ = 45°',
      ],
      correctIndex: 1,
      explanation: 'At resonance Z = R (purely resistive), so phase angle φ = 0° and power factor cos φ = R/Z = 1.',
      solutionSteps: [
        'Impedance Z = √[R² + (X_L − X_C)²].',
        'At resonance X_L = X_C ⇒ Z = R and tan φ = (X_L − X_C)/R = 0 ⇒ φ = 0°.',
      ],
      keyConcept: 'Series LCR Resonance',
      difficulty: 'medium',
      questionType: 'PYQ',
      yearTag: 'CBSE 2023',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-12-p-3',
      questionText: '[Competency] Two point charges +4 μC and −1 μC are separated by 30 cm. Where on the line joining them is the electric potential zero (between the charges)?',
      options: [
        '10 cm from +4 μC',
        '24 cm from +4 μC',
        '15 cm from +4 μC',
        '6 cm from +4 μC',
      ],
      correctIndex: 1,
      explanation: 'At distance x from +4 μC: 4/x − 1/(30−x) = 0 ⇒ 4(30−x) = x ⇒ 5x = 120 ⇒ x = 24 cm.',
      solutionSteps: [
        'V = kq₁/x + kq₂/(30 − x) = 0.',
        '4/x = 1/(30 − x) ⇒ 120 − 4x = x ⇒ x = 24 cm from +4 μC.',
      ],
      keyConcept: 'Electric Potential Superposition',
      difficulty: 'hard',
      questionType: 'Competency',
      yearTag: 'CBSE Board Pattern',
      marks: 1,
      isPredictable: true,
    },
  ],
  '12-chemistry': [
    {
      id: 'bp-12-c-1',
      questionText: 'For a first-order reaction, 75% of the reactant is consumed in 40 minutes. What is the half-life (t₁/₂) of the reaction?',
      options: ['10 min', '20 min', '30 min', '40 min'],
      correctIndex: 1,
      explanation: '75% completion corresponds to two half-lives (100% → 50% → 25%). Hence 2·t₁/₂ = 40 min ⇒ t₁/₂ = 20 min.',
      solutionSteps: [
        'Remaining fraction after 75% completion = 25% = (1/2)².',
        'For first-order reactions, t_75% = 2 × t₁/₂.',
        't₁/₂ = 40 / 2 = 20 minutes.',
      ],
      keyConcept: 'First-Order Kinetics',
      difficulty: 'medium',
      questionType: 'PYQ',
      yearTag: 'CBSE 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-12-c-2',
      questionText: 'Which chemical test reliably distinguishes ethanal (CH₃CHO) from propanone (CH₃COCH₃)?',
      options: [
        'Iodoform test (both give yellow ppt)',
        'Tollens’ reagent (silver mirror test)',
        '2,4-DNP test',
        'Sodium metal test',
      ],
      correctIndex: 1,
      explanation: 'Aldehydes like ethanal reduce Tollens’ reagent to a silver mirror, whereas ketones like propanone do not.',
      solutionSteps: [
        'Both CH₃CHO and CH₃COCH₃ contain CH₃CO− group, so both give positive iodoform and 2,4-DNP tests.',
        'Only ethanal (an aldehyde) gives a positive Tollens’ silver-mirror test.',
      ],
      keyConcept: 'Distinguishing Tests (Aldehydes vs Ketones)',
      difficulty: 'medium',
      questionType: 'Competency',
      yearTag: 'CBSE 2023',
      marks: 1,
      isPredictable: true,
    },
  ],
  '12-mathematics': [
    {
      id: 'bp-12-m-1',
      questionText: 'Using properties of definite integrals, the value of ∫₀^(π/2) [√sin x / (√sin x + √cos x)] dx is:',
      options: ['π / 2', 'π / 4', 'π', '0'],
      correctIndex: 1,
      explanation: 'Applying King’s property I = ∫₀^(π/2) f(π/2 − x)dx swaps sin x and cos x. Adding 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4.',
      solutionSteps: [
        'Let I = ∫₀^(π/2) √sin x / (√sin x + √cos x) dx.',
        'Replace x by (π/2 − x): I = ∫₀^(π/2) √cos x / (√cos x + √sin x) dx.',
        'Add both equations: 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4.',
      ],
      keyConcept: 'King’s Property of Definite Integrals',
      difficulty: 'medium',
      questionType: 'PYQ',
      yearTag: 'CBSE 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-12-m-2',
      questionText: 'If A is a square matrix of order 3 such that |A| = 4, then |adj(A)| equals:',
      options: ['4', '12', '16', '64'],
      correctIndex: 2,
      explanation: 'For an n × n matrix, |adj(A)| = |A|^(n−1). Here n = 3, so |adj(A)| = 4^(3−1) = 4² = 16.',
      solutionSteps: [
        'Recall formula: |adj(A)| = |A|^(n−1).',
        'Substitute n = 3 and |A| = 4 ⇒ 4² = 16.',
      ],
      keyConcept: 'Adjoint & Determinant Property',
      difficulty: 'easy',
      questionType: 'PYQ',
      yearTag: 'CBSE 2023',
      marks: 1,
      isPredictable: true,
    },
  ],
  '12-biology': [
    {
      id: 'bp-12-b-1',
      questionText: 'In the lac operon of E. coli, lactose acts as an inducer by binding to:',
      options: [
        'RNA polymerase',
        'The repressor protein encoded by the i gene',
        'The promoter sequence directly',
        'The β-galactosidase active site',
      ],
      correctIndex: 1,
      explanation: 'Allolactose/lactose binds to and inactivates the repressor protein, allowing RNA polymerase to transcribe z, y, and a genes.',
      solutionSteps: [
        'Without lactose, repressor binds operator and blocks transcription.',
        'Inducer binds repressor → conformational change → operator is free for transcription.',
      ],
      keyConcept: 'Lac Operon Regulation',
      difficulty: 'medium',
      questionType: 'PYQ',
      yearTag: 'CBSE 2024',
      marks: 1,
      isPredictable: true,
    },
  ],
  '10-social-science': [
    {
      id: 'bp-10-sst-1',
      questionText: 'At which Indian National Congress session in December 1920 was the Non-Cooperation programme formally adopted?',
      options: ['Calcutta Session', 'Nagpur Session', 'Lahore Session', 'Madras Session'],
      correctIndex: 1,
      explanation: 'At the Calcutta session (Sept 1920) Gandhi convinced leaders to start Non-Cooperation; at Nagpur (Dec 1920) a compromise was worked out and the programme was formally adopted.',
      solutionSteps: [
        'September 1920 (Calcutta): Proposal for Non-Cooperation in support of Khilafat and Swaraj.',
        'December 1920 (Nagpur): Formal adoption of the Non-Cooperation Movement.',
      ],
      keyConcept: 'Nationalism in India (Congress Sessions)',
      difficulty: 'medium',
      questionType: 'PYQ',
      yearTag: 'CBSE 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-10-sst-2',
      questionText: 'Assertion (A): In Belgium, leaders amended the constitution four times between 1970 and 1993 to accommodate regional and cultural diversities.\nReason (R): Equal representation of Dutch- and French-speaking ministers in the central government prevented majoritarian conflict.',
      options: [
        'Both A and R are true, and R is the correct explanation of A',
        'Both A and R are true, but R is not the correct explanation of A',
        'A is true, but R is false',
        'A is false, but R is true',
      ],
      correctIndex: 0,
      explanation: 'Belgium’s constitutional amendments established power sharing (equal central ministers, community government, autonomous state powers), preventing linguistic conflict.',
      solutionSteps: [
        'Check Assertion: Belgium amended its constitution 4 times (1970–1993) (True).',
        'Check Reason: Equal Dutch/French ministerial representation ensured accommodation (True).',
      ],
      keyConcept: 'Power Sharing (Belgium Model)',
      difficulty: 'medium',
      questionType: 'Assertion-Reasoning',
      yearTag: 'CBSE 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-10-sst-3',
      questionText: '[Case-Study] Why do Self-Help Groups (SHGs) act as the building blocks of organisation for the rural poor in India?',
      options: [
        'They pool small member savings and provide timely collateral-free loans at reasonable interest rates',
        'They require land deeds as mandatory collateral from every borrower',
        'They operate outside any collective decision-making by women members',
        'They charge higher interest rates than local moneylenders',
      ],
      correctIndex: 0,
      explanation: 'SHGs overcome the lack of collateral by pooling savings and enabling bank credit in the group’s name at low interest.',
      solutionSteps: [
        'Identify the core barrier in formal banking: absence of collateral.',
        'SHGs bridge this gap through group savings and collective repayment responsibility.',
      ],
      keyConcept: 'Money & Credit (SHGs)',
      difficulty: 'medium',
      questionType: 'Case-Study',
      yearTag: 'CBSE Board Pattern',
      marks: 4,
      isPredictable: true,
    },
  ],
  '10-english': [
    {
      id: 'bp-10-eng-1',
      questionText: 'In "A Letter to God", why did Lencho call the post office employees "a bunch of crooks"?',
      options: [
        'He received 70 pesos instead of 100 and assumed they stole the rest',
        'They refused to deliver his letter to the postmaster',
        'They laughed openly at his hailstorm-damaged crops',
        'They asked him to pay extra postage stamps',
      ],
      correctIndex: 0,
      explanation: 'Lencho had unwavering faith that God could neither make a mistake nor deny his request, so he suspected the clerks took the missing 30 pesos — highlighting situational irony.',
      solutionSteps: [
        'Postmaster collected 70 pesos out of charity to preserve Lencho’s faith.',
        'Lencho counted 70 pesos and concluded God sent 100 but the clerks kept 30.',
      ],
      keyConcept: 'Irony in "A Letter to God"',
      difficulty: 'easy',
      questionType: 'PYQ',
      yearTag: 'CBSE 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-10-eng-2',
      questionText: '[Competency • Writing] In a CBSE Formal Letter to the Editor (Class 10), which sequence of elements is strictly required after the Sender’s Address?',
      options: [
        'Date → Receiver’s Designation & Address → Subject → Salutation',
        'Salutation → Subject → Date → Receiver’s Address',
        'Subject → Sender’s Signature → Date → Salutation',
        'Receiver’s Address → Date → Enclosure → Subject',
      ],
      correctIndex: 0,
      explanation: 'Standard CBSE block format follows: Sender’s Address → Date → Receiver’s Address → Subject → Salutation → Body → Complimentary Close.',
      solutionSteps: [
        'Follow official CBSE block layout from top to bottom.',
        'Keep Subject concise (5–7 words) and sign off with "Yours sincerely/truly".',
      ],
      keyConcept: 'Formal Letter Format',
      difficulty: 'medium',
      questionType: 'Competency',
      yearTag: 'CBSE Board Pattern',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-10-eng-3',
      questionText: 'In Robert Frost’s "Fire and Ice", what do "Fire" and "Ice" symbolically represent?',
      options: [
        'Uncontrolled human desire/passion and cold hatred/indifference',
        'Summer heatwaves and winter snowfall in New England',
        'Scientific theories about solar flares and ice ages',
        'Industrial pollution and deforestation',
      ],
      correctIndex: 0,
      explanation: 'Frost uses "fire" as a metaphor for greed/desire and "ice" for rigidity/hatred, warning that either emotion can destroy the world.',
      solutionSteps: [
        'Identify the poetic symbolism of the two elements.',
        'Relate "desire" to fire and "hate" to ice.',
      ],
      keyConcept: 'Poetic Symbolism (Fire and Ice)',
      difficulty: 'easy',
      questionType: 'PYQ',
      yearTag: 'CBSE 2023',
      marks: 1,
      isPredictable: true,
    },
  ],
  '12-english': [
    {
      id: 'bp-12-eng-1',
      questionText: 'In "The Last Lesson", why did M. Hamel wear his green coat, frilled shirt, and black silk cap on the day of the last French lesson?',
      options: [
        'To honour his forty years of faithful service and the last French class in Alsace',
        'Because Berlin had ordered all teachers to wear formal uniforms',
        'To celebrate the arrival of the new German schoolmaster',
        'Because it was the annual school prize-distribution day',
      ],
      correctIndex: 0,
      explanation: 'M. Hamel wore his special inspection/prize-day attire out of deep reverence for the French language and his departing class.',
      solutionSteps: [
        'Notice Franz’s surprise at the quiet classroom and M. Hamel’s ceremonial clothes.',
        'Connect the attire to Hamel’s tribute to his 40 years of teaching French.',
      ],
      keyConcept: 'The Last Lesson (Theme & Symbolism)',
      difficulty: 'easy',
      questionType: 'PYQ',
      yearTag: 'CBSE 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-12-eng-2',
      questionText: '[Competency • Writing] When drafting a formal School Notice (50 words) in CBSE Class 12 English Core, which detail is mandatory?',
      options: [
        'Issuing organisation, "NOTICE" heading, Date, Catchy title, Event details (Who/When/Where), Signatory within a box',
        'Sender’s home address and "Dear Sir/Madam" salutation',
        'A 150-word narrative paragraph without a border box',
        'Personal signature only without designation',
      ],
      correctIndex: 0,
      explanation: 'CBSE notice format awards format marks for enclosing the notice inside a clean box with organisation name, NOTICE, date, heading, and issuer’s name/designation.',
      solutionSteps: [
        'Draw a neat box around the entire notice.',
        'Include Date, Event, Time, Venue, Contact person, and keep within 50 words.',
      ],
      keyConcept: 'Notice Writing Format',
      difficulty: 'medium',
      questionType: 'Competency',
      yearTag: 'CBSE Board Pattern',
      marks: 1,
      isPredictable: true,
    },
  ],
  '9-mathematics': [
    {
      id: 'bp-9-math-1',
      questionText: 'If x + 1 is a factor of the polynomial 2x² + kx, then the value of k is:',
      options: ['−2', '2', '0', '4'],
      correctIndex: 1,
      explanation: 'By Factor Theorem, p(−1) = 0 ⇒ 2(−1)² + k(−1) = 0 ⇒ 2 − k = 0 ⇒ k = 2.',
      solutionSteps: [
        'Set x + 1 = 0 ⇒ x = −1.',
        'Substitute into p(x) = 2x² + kx: 2(1) − k = 0 ⇒ k = 2.',
      ],
      keyConcept: 'Factor Theorem',
      difficulty: 'medium',
      questionType: 'PYQ',
      yearTag: 'Annual Pattern 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-9-math-2',
      questionText: 'The area of an equilateral triangle of side 6 cm (using Heron’s formula or standard formula) is:',
      options: ['9√3 cm²', '18√3 cm²', '6√3 cm²', '36√3 cm²'],
      correctIndex: 0,
      explanation: 'Area = (√3/4)a² = (√3/4) × 36 = 9√3 cm². Via Heron: s = 9, √(9×3×3×3) = 9√3 cm².',
      solutionSteps: [
        'Semi-perimeter s = (6+6+6)/2 = 9 cm.',
        'Area = √[9(9−6)(9−6)(9−6)] = √(9 × 27) = 9√3 cm².',
      ],
      keyConcept: 'Heron’s Formula',
      difficulty: 'easy',
      questionType: 'Competency',
      yearTag: 'Annual Pattern 2024',
      marks: 1,
      isPredictable: true,
    },
  ],
  '9-science': [
    {
      id: 'bp-9-sci-1',
      questionText: 'What physical quantity does the area under a velocity–time (v–t) graph represent?',
      options: ['Acceleration', 'Displacement', 'Force', 'Momentum'],
      correctIndex: 1,
      explanation: 'Velocity × time gives displacement; the slope of a v–t graph gives acceleration.',
      solutionSteps: [
        'Area under v–t curve = ∫v dt = displacement.',
        'Slope of v–t curve = dv/dt = acceleration.',
      ],
      keyConcept: 'Graphical Representation of Motion',
      difficulty: 'easy',
      questionType: 'PYQ',
      yearTag: 'Annual Pattern 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-9-sci-2',
      questionText: 'Assertion (A): Mitochondria are known as the powerhouses of the cell.\nReason (R): They generate ATP molecules needed for cellular chemical activities and contain their own DNA and ribosomes.',
      options: [
        'Both A and R are true, and R is the correct explanation of A',
        'Both A and R are true, but R is not the correct explanation of A',
        'A is true, but R is false',
        'A is false, but R is true',
      ],
      correctIndex: 0,
      explanation: 'Mitochondria synthesize ATP (the energy currency of the cell), directly explaining why they are called powerhouses.',
      solutionSteps: [
        'Verify Assertion: Mitochondria are cell powerhouses (True).',
        'Verify Reason: ATP synthesis supplies energy; they also have semi-autonomous DNA/ribosomes (True).',
      ],
      keyConcept: 'Cell Organelles (Mitochondria)',
      difficulty: 'easy',
      questionType: 'Assertion-Reasoning',
      yearTag: 'Annual Pattern 2024',
      marks: 1,
      isPredictable: true,
    },
  ],
  '8-mathematics': [
    {
      id: 'bp-8-math-1',
      questionText: 'The solution of the linear equation 5x − 3 = 3x + 7 is:',
      options: ['x = 2', 'x = 5', 'x = 10', 'x = −2'],
      correctIndex: 1,
      explanation: 'Transposing 3x to LHS and −3 to RHS gives 5x − 3x = 7 + 3 ⇒ 2x = 10 ⇒ x = 5.',
      solutionSteps: [
        '5x − 3x = 7 + 3 ⇒ 2x = 10.',
        'Divide by 2 ⇒ x = 5.',
      ],
      keyConcept: 'Linear Equations in One Variable',
      difficulty: 'easy',
      questionType: 'PYQ',
      yearTag: 'Annual Pattern 2024',
      marks: 1,
      isPredictable: true,
    },
    {
      id: 'bp-8-math-2',
      questionText: 'Using the identity a² − b² = (a + b)(a − b), the value of 51² − 49² is:',
      options: ['100', '200', '400', '2'],
      correctIndex: 1,
      explanation: '51² − 49² = (51 + 49)(51 − 49) = 100 × 2 = 200.',
      solutionSteps: [
        'Apply a² − b² = (a + b)(a − b) with a = 51, b = 49.',
        '(51 + 49)(51 − 49) = 100 × 2 = 200.',
      ],
      keyConcept: 'Algebraic Identities',
      difficulty: 'easy',
      questionType: 'Competency',
      yearTag: 'Annual Pattern 2024',
      marks: 1,
      isPredictable: true,
    },
  ],
  '8-science': [
    {
      id: 'bp-8-sci-1',
      questionText: 'Which zone of a candle flame is the hottest and appears blue/non-luminous?',
      options: [
        'Outermost zone of complete combustion',
        'Middle yellow luminous zone',
        'Innermost dark zone of unburnt wax vapours',
        'Base wick zone',
      ],
      correctIndex: 0,
      explanation: 'The outermost zone receives abundant oxygen, resulting in complete combustion and the highest temperature (used by goldsmiths).',
      solutionSteps: [
        'Outermost zone: complete combustion, blue, hottest.',
        'Middle zone: partial combustion, yellow, moderately hot.',
        'Innermost zone: unburnt wax vapours, black, least hot.',
      ],
      keyConcept: 'Zones of a Candle Flame',
      difficulty: 'easy',
      questionType: 'PYQ',
      yearTag: 'Annual Pattern 2024',
      marks: 1,
      isPredictable: true,
    },
  ],
};

function buildGeneratedPaperQuestions(
  classId: ClassId,
  subjectId: string,
  kind: 'PYQ' | 'Mock Paper',
  year: string,
  targetCount = 8,
): QuizQuestion[] {
  const subjectName = SUBJECT_LABELS[subjectId] || subjectId;
  const curated = CURATED_PAPER_QUESTIONS[`${classId}-${subjectId}`] || [];
  const conceptEntries =
    SUBJECT_CONCEPT_BANK[`${classId}-${subjectId}`] ??
    (subjectId === 'english' ? SUBJECT_CONCEPT_BANK[`${classId}-english`] : undefined) ??
    [];
  const tagLabel = kind === 'PYQ' ? `CBSE ${year}` : `${year} Mock`;
  const conceptQuestions: QuizQuestion[] = conceptEntries.map((entry, index) => ({
    ...entry.question,
    id: `concept-${classId}-${subjectId}-${index + 1}`,
    yearTag: tagLabel,
    isPredictable: true,
  }));

  // Combine curated PYQ/mock prompts with subject concept bank, then chapter banks
  // to fill a complete paper without generic meta-fillers or duplicate questions.
  const combined = [...curated, ...conceptQuestions];
  const unique: QuizQuestion[] = [];
  const seenIds = new Set<string>();
  const seenText = new Set<string>();
  for (const q of combined) {
    const textKey = q.questionText.trim().toLowerCase();
    if (!seenIds.has(q.id) && !seenText.has(textKey)) {
      seenIds.add(q.id);
      seenText.add(textKey);
      unique.push({
        ...q,
        yearTag: q.yearTag || tagLabel,
      });
    }
  }

  const desiredSubject = subjectName.toLowerCase();
  const isSubjectMatch = (candidate: string) => {
    const normalized = candidate.toLowerCase();
    return normalized === desiredSubject || (subjectId === 'english' && normalized.startsWith('english'));
  };
  const chapterPools = new Map<string, QuizQuestion[]>();
  for (const quiz of Object.values(QUIZZES_DATA)) {
    if (quiz.classId !== classId || !isSubjectMatch(quiz.subjectName)) continue;
    const chapterKey = quiz.chapterId || quiz.id;
    if (chapterPools.has(chapterKey)) continue;
    const questions = quiz.questions.filter((question) => !seenIds.has(question.id));
    if (questions.length) chapterPools.set(chapterKey, questions);
  }

  // Round-robin across chapter banks to keep the full paper broad in coverage.
  const orderedPools = [...chapterPools.entries()].sort(([a], [b]) => a.localeCompare(b));
  const getVariationOffset = (chapterKey: string, length: number) =>
    [...`${kind}-${year}-${chapterKey}`].reduce((hash, character) => (hash * 31 + character.charCodeAt(0)) >>> 0, 7) % length;
  const maxPoolLength = orderedPools.reduce((max, [, qs]) => Math.max(max, qs.length), 0);
  for (let round = 0; round < maxPoolLength && unique.length < targetCount; round += 1) {
    for (const [chapterKey, questions] of orderedPools) {
      const question = questions[(round + getVariationOffset(chapterKey, questions.length)) % questions.length];
      if (!question) continue;
      const textKey = question.questionText.trim().toLowerCase();
      if (seenIds.has(question.id) || seenText.has(textKey)) continue;
      seenIds.add(question.id);
      seenText.add(textKey);
      unique.push({ ...question, yearTag: question.yearTag || tagLabel });
      if (unique.length >= targetCount) break;
    }
  }

  return unique.slice(0, targetCount);
}

const ALL_CLASS_SUBJECTS: Record<ClassId, string[]> = {
  '8': ['mathematics', 'science', 'english', 'social-science'],
  '9': ['mathematics', 'science', 'english', 'social-science'],
  '10': ['mathematics', 'science', 'english', 'social-science'],
  '11': ['mathematics', 'physics', 'chemistry', 'biology', 'english'],
  '12': ['mathematics', 'physics', 'chemistry', 'biology', 'english'],
};

function buildAllExamPapers(): ExamPaper[] {
  const papers: ExamPaper[] = [];

  for (const classId of ['8', '9', '10', '11', '12'] as ClassId[]) {
    const subjects = ALL_CLASS_SUBJECTS[classId];
    const isBoardClass = classId === '10' || classId === '12';

    for (const subjectId of subjects) {
      const subjectName = SUBJECT_LABELS[subjectId] || subjectId;
      const sections = getSectionsForSubject(classId, subjectId);
      const totalMarks = getTotalMarks(classId, subjectId);
      const paperQuestionCount = getOfficialQuestionCount(
        classId,
        subjectId,
        sections.reduce((total, section) => total + section.questionCount, 0),
      );

      // PYQ Set 1 (2024)
      papers.push({
        id: `paper-${classId}-${subjectId}-pyq-2024`,
        title: isBoardClass
          ? `CBSE Class ${classId} ${subjectName} — Board PYQ Paper (2024 Pattern)`
          : `Class ${classId} ${subjectName} — Annual PYQ Pattern Paper (2024)`,
        kind: 'PYQ',
        year: '2024',
        classId,
        subjectId,
        subjectName,
        totalMarks,
        questionCount: paperQuestionCount,
        duration: '3 Hours',
        quizId: `paper-quiz-${classId}-${subjectId}-pyq-2024`,
        summary: isBoardClass
          ? `Previous year board-pattern paper following CBSE’s 50% competency, 20% MCQ/A-R, and 30% SA/LA weightage.`
          : `Annual assessment PYQ blueprint aligned to NCERT Class ${classId} ${subjectName}.`,
        sections,
        sampleQuestions: buildSampleQuestions(classId, subjectId, 'PYQ', '2024'),
      });

      // PYQ Set 2 (2023) for Board Classes 10 & 12
      if (isBoardClass) {
        papers.push({
          id: `paper-${classId}-${subjectId}-pyq-2023`,
          title: `CBSE Class ${classId} ${subjectName} — Board PYQ Paper (2023 Pattern)`,
          kind: 'PYQ',
          year: '2023',
          classId,
          subjectId,
          subjectName,
          totalMarks,
          questionCount: paperQuestionCount,
          duration: '3 Hours',
          quizId: `paper-quiz-${classId}-${subjectId}-pyq-2023`,
          summary: `High-repeat 2023 CBSE board pattern paper focusing on NCERT derivations, case-studies, and assertion-reasoning.`,
          sections,
          sampleQuestions: buildSampleQuestions(classId, subjectId, 'PYQ', '2023'),
        });
      }

      // Mock Paper 1 (2026 Competency Blueprint)
      papers.push({
        id: `paper-${classId}-${subjectId}-mock-1`,
        title: `Class ${classId} ${subjectName} — Full Competency Mock Paper (2026)`,
        kind: 'Mock Paper',
        year: '2026 Mock',
        classId,
        subjectId,
        subjectName,
        totalMarks,
        questionCount: paperQuestionCount,
        questionCountSource: isBoardClass ? 'CBSE 2026–27 sample paper' : 'VidyaPath practice blueprint',
        patternUrl: getOfficialPatternUrl(classId, subjectId),
        duration: '3 Hours',
        quizId: `paper-quiz-${classId}-${subjectId}-mock-1`,
        summary: `Full-length predicted mock paper weighted toward 50% competency scenarios, case-studies, and high-frequency board problems.`,
        sections,
        sampleQuestions: buildSampleQuestions(classId, subjectId, 'Mock Paper', '2026'),
      });

      // Mock Paper 2 (High-Yield Predictable Sprint) for Board Classes 10 & 12
      if (isBoardClass) {
        papers.push({
          id: `paper-${classId}-${subjectId}-mock-2`,
          title: `Class ${classId} ${subjectName} — Most Predictable Questions Mock (Set 2)`,
          kind: 'Mock Paper',
          year: '2026 Sprint',
          classId,
          subjectId,
          subjectName,
          totalMarks,
          questionCount: paperQuestionCount,
          questionCountSource: 'CBSE 2026–27 sample paper',
          patternUrl: getOfficialPatternUrl(classId, subjectId),
          duration: '3 Hours',
          quizId: `paper-quiz-${classId}-${subjectId}-mock-2`,
          summary: `Targeted mock test built around the top recurring board chapters, guaranteed theorems/reactions, and assertion-reasoning traps.`,
          sections,
          sampleQuestions: buildSampleQuestions(classId, subjectId, 'Mock Paper', '2026 Sprint'),
        });
      }
    }
  }

  return papers;
}

export const EXAM_PAPERS: ExamPaper[] = buildAllExamPapers();

export function getExamPapersForClass(classId: ClassId, subjectId?: string): ExamPaper[] {
  return EXAM_PAPERS.filter(
    (p) => p.classId === classId && (!subjectId || p.subjectId === subjectId),
  );
}

export function getExamPaperById(paperId: string): ExamPaper | undefined {
  return EXAM_PAPERS.find((p) => p.id === paperId || p.quizId === paperId);
}

export function getPaperQuiz(paperId: string): Quiz | undefined {
  const paper = getExamPaperById(paperId);
  if (!paper) return undefined;

  const baseQuestions = buildGeneratedPaperQuestions(
    paper.classId,
    paper.subjectId,
    paper.kind,
    paper.year,
    paper.questionCount,
  );

  // Distribute across easy/medium/hard so all difficulty tabs inside QuizComponent work seamlessly,
  // and shuffle non-canonical option positions deterministically
  const questions: QuizQuestion[] = baseQuestions.map((q, idx) =>
    shuffleQuestionOptions({
      ...q,
      id: `${paper.id}-q-${idx + 1}`,
      difficulty: q.difficulty || (idx % 3 === 0 ? 'easy' : idx % 3 === 1 ? 'medium' : 'hard'),
    }),
  );

  return {
    id: paper.quizId,
    chapterId: paper.id,
    chapterTitle: paper.title,
    subjectName: paper.subjectName,
    classId: paper.classId,
    description: paper.summary,
    passingScore: 60,
    quizCategory: paper.kind === 'PYQ' ? 'pyq' : 'mock',
    durationMinutes: Number.parseInt(paper.duration, 10) * (paper.duration.toLowerCase().includes('hour') ? 60 : 1),
    questions,
  };
}

export function getPredictableQuizForSubject(classId: ClassId, subjectId: string): Quiz {
  const subjectName = SUBJECT_LABELS[subjectId] || subjectId;
  const baseQuestions = buildGeneratedPaperQuestions(
    classId,
    subjectId,
    'PYQ',
    'Most Predictable',
  );

  return {
    id: `predictable-quiz-${classId}-${subjectId}`,
    chapterId: `predictable-${classId}-${subjectId}`,
    chapterTitle: `Most Predictable Board Questions — ${subjectName}`,
    subjectName,
    classId,
    description: `High-probability CBSE Class ${classId} ${subjectName} questions spanning Assertion–Reasoning, Case-Study, and recurring board patterns.`,
    passingScore: 60,
    quizCategory: 'predictable',
    questions: baseQuestions.map((q, idx) =>
      shuffleQuestionOptions({
        ...q,
        id: `pred-${classId}-${subjectId}-${idx + 1}`,
        isPredictable: true,
        difficulty: q.difficulty || (idx % 3 === 0 ? 'easy' : idx % 3 === 1 ? 'medium' : 'hard'),
      }),
    ),
  };
}
