import type { ChapterLessonMap } from './types';

export const CLASS_12_BIOLOGY_LESSONS: ChapterLessonMap = {
  '12:biology:sexual reproduction in flowering plants': {
    topicTitle: 'Pre-Fertilisation Pollen/Embryo Sac, Pollination & Double Fertilisation',
    duration: '26 mins',
    description: 'Trace microsporogenesis and 7-celled/8-nucleate embryo sac formation, pollination adaptations, double fertilisation (syngamy + triple fusion), and apomixis/polyembryony.',
    objectives: [
      'Describe anther wall layers (especially nutritive tapetum) and 7-celled, 8-nucleate Polygonum embryo sac.',
      'Contrast autogamy, geitonogamy, and xenogamy plus outbreeding devices preventing inbreeding depression.',
      'Explain double fertilisation producing diploid zygote (2n) and triploid primary endosperm nucleus (3n).',
    ],
    prerequisites: ['Floral whorls and meiosis from Class 11.'],
    keyFormulasOrConcepts: [
      { label: 'Female Gametophyte', formulaOrRule: '1 functional megaspore (3 mitotic divisions) → 7 cells, 8 nuclei (egg + 2 synergids, 3 antipodals, 1 central cell with 2 polar nuclei)' },
      { label: 'Double Fertilisation', formulaOrRule: 'Syngamy: Male gamete (n) + Egg (n) → Zygote (2n)  |  Triple fusion: Male gamete (n) + 2 polar nuclei (n+n) → PEN (3n)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Geitonogamy Nuance, Emasculation & Endosperm Ploidy',
        content: [
          'Geitonogamy (pollen transfer between two flowers on the SAME plant) is functionally cross-pollination (uses a pollinating agent) yet genetically identical to autogamy.',
          'Artificial hybridisation steps: Emasculation (removing anthers before dehiscence in bisexual flowers; skipped in unisexual female flowers!) → Bagging → Dusting desired pollen → Re-bagging.',
          'Pollen exine is made of sporopollenin—the most resistant organic material known, preserving pollen fossils.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Ploidy Prediction in Interspecific Angiosperm Cross',
        problem: 'If a tetraploid female plant (4n) is crossed with a diploid male plant (2n), find the ploidy of (a) the embryo and (b) the endosperm.',
        steps: [
          '4n female produces diploid (2n) egg and two diploid (2n + 2n) polar nuclei.',
          '2n male produces haploid (n) male gametes.',
          '(a) Embryo = egg (2n) + male gamete (n) = 3n (triploid).',
          '(b) Endosperm = 2 polar nuclei (2n + 2n = 4n) + male gamete (n) = 5n (pentaploid)!',
        ],
        answerCheck: 'Standard 2n×2n check: egg(n)+male(n)=2n, polar(2n)+male(n)=3n ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing cell count vs nucleus count in the mature embryo sac',
        whyItHappens: 'Forgetting the large central cell holds TWO unfused polar nuclei.',
        howToAvoid: 'Always write "7 cells, 8 nuclei" (central cell counts as 1 cell with 2 nuclei).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-bio-1-1',
        difficulty: 'basic',
        question: 'State the role of the tapetum in an anther and filiform apparatus in synergids.',
        hint: 'Nourishment vs pollen tube guidance.',
        solution: 'Tapetum nourishes developing pollen grains; filiform apparatus at the micropylar tip guides the pollen tube into the synergid.',
      },
      {
        id: 'pq-12-bio-1-2',
        difficulty: 'intermediate',
        question: 'Distinguish cleistogamous flowers from chasmogamous flowers and state one advantage of cleistogamy.',
        hint: 'Never open vs open flowers.',
        solution: 'Cleistogamous flowers never open, ensuring 100% assured seed-set even without pollinators (autogramy); chasmogamous flowers open with exposed anthers and stigma.',
      },
      {
        id: 'pq-12-bio-1-3',
        difficulty: 'challenging',
        question: 'What is apomixis, and why do farmers value apomictic hybrid crop seeds?',
        hint: 'Seeds formed without meiosis/fertilisation keep hybrid traits true.',
        solution: 'Apomixis is asexual seed formation mimicking sexual reproduction without fertilisation; hybrid traits do not segregate in progeny, letting farmers replant saved seeds without losing hybrid vigour.',
      },
    ],
    recap: ['Can I count 7 cells/8 nuclei, compute non-2n cross ploidies, and distinguish geitonogamy vs xenogamy?'],
    verification: { source: 'NCERT Class 12 Biology Ch. 1 flowering plant reproduction', status: 'verified-core' },
  },

  '12:biology:human reproduction': {
    topicTitle: 'Gametogenesis, Menstrual Cycle Hormones, Fertilisation & Parturition',
    duration: '28 mins',
    description: 'Contrast spermatogenesis vs oogenesis, coordinate pituitary (FSH/LH) and ovarian (estrogen/progesterone) hormones across the 28-day cycle, and trace fertilisation to implantation and lactation.',
    objectives: [
      'Compare continuous spermatogenesis (4 spermatids per meiosis) with discontinuous oogenesis (1 ovum + polar bodies, arrested phases).',
      'Map Day 1–28 menstrual phases to FSH, LH surge (Day 14 ovulation), estrogen, and corpus luteum progesterone.',
      'Trace acrosome zona pellucida reaction, blastocyst implantation, placenta hormones, and oxytocin parturition reflex.',
    ],
    prerequisites: ['Meiosis I & II and pituitary–gonad feedback concepts.'],
    keyFormulasOrConcepts: [
      { label: 'Gametogenesis Arrests', formulaOrRule: 'Primary oocyte arrests at Prophase I (birth→puberty) | Secondary oocyte arrests at Metaphase II (until sperm entry!)' },
      { label: 'Menstrual Peak Signals', formulaOrRule: 'LH surge (Day ~14) → Ovulation | High Progesterone (secretory phase) → maintains endometrium' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Sperm/Ovum Roles & Hormonal Coordination',
        content: [
          'Sertoli cells nourish developing germ cells (under FSH), whereas Leydig (interstitial) cells outside seminiferous tubules secrete androgens/testosterone (under LH/ICSH).',
          'In oogenesis, unequal cytokinesis saves nutrient cytoplasm for the single ovum; Meiosis II completes ONLY upon fertilisation when a sperm penetrates the secondary oocyte!',
          'Human placenta acts as an endocrine tissue producing hCG, hPL, estrogens, and progestogens; late pregnancy also releases relaxin.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracing Hormone Levels During Fertilisation vs Menstruation',
        problem: 'Contrast what happens to the corpus luteum and progesterone levels around Day 24–28 if fertilisation DOES vs DOES NOT occur.',
        steps: [
          'No fertilisation: corpus luteum degenerates into corpus albicans → progesterone drops sharply → endometrial lining breaks down (menstruation).',
          'Fertilisation + implantation: trophoblast secretes hCG → rescues corpus luteum → sustained high progesterone keeps endometrium intact for pregnancy.',
        ],
        answerCheck: 'Directly links hCG rescue to pregnancy maintenance ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Mixing up Sertoli cells and Leydig cells',
        whyItHappens: 'Both reside in the testes.',
        howToAvoid: 'Sertoli = inside tubules (Supply/Support nutrition); Leydig = interstitial outside tubules (secretes Testosterone).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-bio-2-1',
        difficulty: 'basic',
        question: 'Which hormone peaks sharply around Day 14 of a 28-day menstrual cycle to trigger ovulation?',
        hint: 'Pituitary gonadotropin causing Graafian follicle rupture.',
        solution: 'Luteinising Hormone (LH surge).',
      },
      {
        id: 'pq-12-bio-2-2',
        difficulty: 'intermediate',
        question: 'How does the egg block polyspermy once the first sperm contacts the zona pellucida?',
        hint: 'Membrane changes.',
        solution: 'Contact with the zona pellucida induces depolarisation/cortical changes in the membrane that block entry of additional sperms.',
      },
      {
        id: 'pq-12-bio-2-3',
        difficulty: 'challenging',
        question: 'Why does human oogenesis produce only 1 functional ovum per primary oocyte while spermatogenesis yields 4 spermatozoa per primary spermatocyte?',
        hint: 'Think of early embryo nourishment needs.',
        solution: 'Unequal cytoplasmic division concentrates essentially all yolk/organelles and RNA reserves into one ovum (discarding tiny polar bodies) to support early embryonic cleavage until implantation.',
      },
    ],
    recap: ['Can I distinguish Sertoli vs Leydig cells, track Prophase I vs Metaphase II arrests, and map Day 14 LH surge?'],
    verification: { source: 'NCERT Class 12 Biology Ch. 2 human reproduction', status: 'verified-core' },
  },

  '12:biology:reproductive health': {
    topicTitle: 'Contraception, MTP, STIs & Assisted Reproductive Technologies (ART)',
    duration: '22 mins',
    description: 'Compare natural, barrier, IUD, hormonal, and surgical contraception methods, understand MTP and amniocentesis safeguards, prevent STIs, and select appropriate ART techniques.',
    objectives: [
      'Classify contraceptive mechanisms (natural/lactational amenorrhoea, barriers, Cu-releasing vs hormone IUDs, pills, tubectomy/vasectomy).',
      'Distinguish GIFT, ZIFT, IUT, ICSI, AI/IUI by site of fertilisation and embryo stage.',
      'Explain why statutory bans prohibit amniocentesis for sex determination.',
    ],
    prerequisites: ['Ovulation, fertilisation site (ampulla), and implantation timing.'],
    keyFormulasOrConcepts: [
      { label: 'IUD Types', formulaOrRule: 'Non-medicated: Lippes loop | Cu-releasing (suppress motility): CuT, Cu7, Multiload 375 | Hormone-releasing: Progestasert, LNG-20' },
      { label: 'ART Choice Rule', formulaOrRule: 'ZIFT: ≤8 blastomeres → fallopian tube | IUT: >8 blastomeres → uterus | GIFT: gamete transfer in vivo' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Matching Contraceptives & Selecting the Right ART',
        content: [
          'Copper ions (Cu²⁺) from CuT/Multiload 375 suppress sperm motility and fertilising capacity; hormone IUDs (LNG-20, Progestasert) additionally make the uterus hostile for implantation and thicken cervical mucus.',
          'Amniocentesis analyses foetal cells in amniotic fluid for chromosomal disorders (Down syndrome, haemophilia)—strictly illegal for foetal sex determination to stop female foeticide.',
          'In IVF–ET ("test-tube baby"), fertilisation occurs outside the body: embryos up to 8 blastomeres transfer to the fallopian tube (ZIFT), whereas >8-blastomere embryos transfer to the uterus (IUT).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Selecting Appropriate ART From Clinical Scenarios',
        problem: 'Match the right ART: (a) Woman cannot produce ova but has a healthy uterus/fallopian tube; (b) Male has very low sperm count/motility needing direct egg injection.',
        steps: [
          '(a) Donor ovum transferred into her fallopian tube for in-vivo fertilisation → GIFT (Gamete Intra Fallopian Transfer).',
          '(b) Direct micro-injection of a single sperm into the ovum in vitro → ICSI (Intra Cytoplasmic Sperm Injection).',
        ],
        answerCheck: 'Matches clinical gap directly to ART method ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing ZIFT (>8 vs ≤8 blastomeres) with IUT or GIFT',
        whyItHappens: 'Similar acronyms.',
        howToAvoid: 'GIFT = Gametes (in vivo); ZIFT = Zygote/≤8-cell embryo into Fallopian tube; IUT = >8-cell embryo directly into Uterus.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-bio-3-1',
        difficulty: 'basic',
        question: 'Name one copper-releasing IUD and explain how copper ions prevent pregnancy.',
        hint: 'CuT / Multiload 375.',
        solution: 'CuT (or Cu7 / Multiload 375); released Cu ions suppress sperm motility and fertilising capacity.',
      },
      {
        id: 'pq-12-bio-3-2',
        difficulty: 'intermediate',
        question: 'What is "lactational amenorrhoea", and up to what maximum period is it considered reasonably effective?',
        hint: 'Intense breastfeeding inhibits ovulation.',
        solution: 'Temporary absence of menstruation and ovulation during intense breastfeeding following parturition; effective only up to a maximum of about 6 months.',
      },
      {
        id: 'pq-12-bio-3-3',
        difficulty: 'challenging',
        question: 'Contrast ZIFT and IUT in IVF embryo transfer based on embryonic stage and destination site.',
        hint: '8-blastomere boundary.',
        solution: 'ZIFT transfers a zygote or early embryo up to 8 blastomeres into the fallopian tube; IUT transfers embryos with more than 8 blastomeres directly into the uterus.',
      },
    ],
    recap: ['Can I distinguish Cu vs hormone IUDs and pick GIFT, ZIFT, IUT, or ICSI from a clinical case?'],
    verification: { source: 'NCERT Class 12 Biology Ch. 3 reproductive health', status: 'verified-core' },
  },

  'top-12-bio-1-1': {
    topicTitle: 'Mendelian Crosses, Linkage, Sex Determination, Pedigrees & Genetic Disorders',
    duration: '30 mins',
    description: 'Solve monohybrid/dihybrid crosses, incomplete/co-dominance (ABO alleles), chromosomal sex determination (XX–XY, ZZ–ZW, haplodiploid), linkage/recombination, and pedigree inheritance.',
    objectives: [
      'Solve Mendelian ratios, test crosses, and non-Mendelian patterns (incomplete dominance, ABO co-dominance, pleiotropy, polygenic height/skin).',
      'Explain Morgan’s Drosophila linkage findings (% recombination ∝ gene distance) and sex systems (XY, XO, ZW, Honeybee haplodiploidy).',
      'Diagnose autosomal vs X-linked recessive pedigrees and Mendelian vs chromosomal disorders (Down, Klinefelter, Turner).',
    ],
    prerequisites: ['Mitosis/meiosis segregation and Punnett square basics.'],
    keyFormulasOrConcepts: [
      { label: 'Classic Ratios (F₂)', formulaOrRule: 'Mendel Dihybrid: 9:3:3:1 | Incomplete Dominance: 1:2:1 (both pheno & geno) | Test Cross (heterozygote): 1:1' },
      { label: 'Chromosomal Disorders', formulaOrRule: 'Down: Trisomy 21 (47) | Klinefelter: 47, XXY (sterile male) | Turner: 45, XO (sterile female)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Pedigree Reading Rules & Honeybee Haplodiploidy',
        content: [
          'Fast pedigree clue: if two UNAFFECTED parents produce an AFFECTED child, the trait MUST be RECESSIVE (both parents are heterozygous carriers); if two AFFECTED parents have an UNAFFECTED child, the trait MUST be DOMINANT!',
          'In X-linked recessive disorders (haemophilia, red–green colour blindness), affected fathers NEVER pass the trait to sons (sons get Y!), while carrier mothers pass it to 50% of sons ("criss-cross" pattern).',
          'Honeybees show haplodiploidy: fertilised diploid eggs (2n = 32) become queens/workers (females), while unfertilised haploid eggs via parthenogenesis (n = 16) become males (drones)—so drones have no father and no sons, only a grandfather and grandsons!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'ABO Blood Group Cross & Test Cross Diagnosis',
        problem: 'A father has blood group A (heterozygous I^A i) and a mother has blood group B (heterozygous I^B i). Find all possible blood groups of their children.',
        steps: [
          'Father gametes: ½ I^A, ½ i. Mother gametes: ½ I^B, ½ i.',
          'Punnett combinations: I^A I^B (AB), I^A i (A), I^B i (B), and ii (O).',
          'All four phenotypes AB, A, B, and O appear with equal 25% probability each!',
        ],
        answerCheck: 'Illustrates complete dominance (I^A, I^B over i), co-dominance (I^A I^B), and multiple allelism ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing sickle-cell anaemia (point mutation, Mendelian) with Down syndrome (aneuploidy, chromosomal)',
        whyItHappens: 'Grouping all genetic diseases together.',
        howToAvoid: 'Mendelian = single-gene mutation (haemophilia, sickle-cell GAG→GUG, PKU, thalassaemia); Chromosomal = extra/missing whole chromosomes (Down 21, XXY, XO).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-bio-4-1',
        difficulty: 'basic',
        question: 'In birds (ZZ–ZW sex determination), which parent determines the sex of the offspring?',
        hint: 'Check which sex is heterogametic (produces two different gamete types).',
        solution: 'The female (ZW) produces Z and W eggs, determining offspring sex (opposite to human XY males).',
      },
      {
        id: 'pq-12-bio-4-2',
        difficulty: 'intermediate',
        question: 'In a pedigree, two healthy unaffected parents have a daughter affected by phenylketonuria (PKU). Is the trait dominant or recessive, and autosomal or X-linked?',
        hint: 'Unaffected parents + affected daughter rules out both dominant and X-linked recessive.',
        solution: 'Autosomal recessive: both parents are healthy carriers (Aa), and an affected daughter inherits recessive alleles from both (unlike X-linked recessive where an unaffected father could not pass the recessive X allele).',
      },
      {
        id: 'pq-12-bio-4-3',
        difficulty: 'challenging',
        question: 'Why does crossing over frequency give a measure of distance between two genes on the same chromosome?',
        hint: 'Refer to Alfred Sturtevant’s linkage mapping.',
        solution: 'Tightly linked genes close together rarely separate by crossing over (low recombination %), whereas genes farther apart experience more frequent chiasmata/recombination (1% recombination = 1 map unit).',
      },
    ],
    recap: ['Can I read autosomal vs X-linked recessive pedigrees, distinguish Mendelian vs chromosomal syndromes, and explain ZW vs XY?'],
    verification: { source: 'NCERT Class 12 Biology Ch. 4 inheritance & variation', status: 'verified-core' },
  },

  '12:biology:molecular basis of inheritance': {
    topicTitle: 'DNA Structure, Replication, Transcription, Genetic Code, Lac Operon & HGP',
    duration: '30 mins',
    description: 'Prove DNA is the genetic material, trace semiconservative replication, explain transcription/splicing differences, decode codons, regulate the Lac operon, and apply DNA fingerprinting.',
    objectives: [
      'Summarise Griffith, Avery–MacLeod–McCarty, Hershey–Chase, and Meselson–Stahl classic experiments.',
      'Contrast 5′→3′ DNA replication (leading vs lagging Okazaki strands) and eukaryotic transcription (intron splicing, capping, tailing).',
      'Explain degenerate/universal genetic code, Lac operon inducible control, and VNTR DNA fingerprinting.',
    ],
    prerequisites: ['Nucleotide base pairing (A=T, G≡C) and mitosis basics.'],
    keyFormulasOrConcepts: [
      { label: 'Polarity & Central Dogma', formulaOrRule: 'DNA Replication & Transcription ALWAYS polymerise 5′ → 3′ (template read 3′ → 5′)' },
      { label: 'Chargaff’s Rule', formulaOrRule: 'In dsDNA: [A] = [T], [G] = [C], and ([A] + [G]) = ([T] + [C]) = 50%' },
      { label: 'Lac Operon Genes', formulaOrRule: 'z → β-galactosidase | y → permease | a → transacetylase  (induced when lactose binds repressor)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Template vs Coding Strand & Eukaryotic Split Genes',
        content: [
          'In a transcription unit, RNA polymerase synthesises mRNA 5′→3′ off the 3′→5′ TEMPLATE strand; therefore the resulting mRNA matches the opposite 5′→3′ CODING strand (simply replacing T with U!).',
          'Bacteria lack introns and couple transcription directly to translation in the cytosol. Eukaryotes transcribe pre-mRNA inside the nucleus with three RNA polymerases (I→rRNA, II→hnRNA/mRNA, III→tRNA/5S rRNA), followed by 5′-capping, poly-A tailing, and intron splicing.',
          'DNA is preferred over RNA as hereditary storage because thymine (vs uracil) improves repair fidelity and absence of the reactive 2′-OH group on deoxyribose prevents easy hydrolysis.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Chargaff Calculation & Coding-to-mRNA Sequence',
        problem: '(a) If a dsDNA molecule has 20% Adenine, find percentages of T, G, and C. (b) If a DNA CODING strand reads 5′–ATGCGT–3′, write the mRNA transcript.',
        steps: [
          '(a) A = T = 20% ⇒ A + T = 40% ⇒ G + C = 60% ⇒ G = C = 30%.',
          '(b) mRNA has the exact same sequence and polarity as the CODING strand with T replaced by U: 5′–AUGCGU–3′.',
        ],
        answerCheck: 'Template would be 3′–TACGCA–5′, pairing 5′–AUGCGU–3′ ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Complementing the CODING strand instead of copying it with T → U',
        whyItHappens: 'Forgetting which DNA strand RNA polymerase reads.',
        howToAvoid: 'Template strand → complement (A→U, T→A, G→C, C→G); Coding strand → identical with T replaced by U.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-bio-5-1',
        difficulty: 'basic',
        question: 'In Hershey–Chase’s bacteriophage experiment, why were radioactive ³²P and ³⁵S used specifically?',
        hint: 'Check which element belongs exclusively to DNA vs protein.',
        solution: 'DNA contains phosphorus (³²P) and no sulfur; viral protein coats contain sulfur (³⁵S) and no phosphorus—letting them track DNA entering bacteria.',
      },
      {
        id: 'pq-12-bio-5-2',
        difficulty: 'intermediate',
        question: 'Why must DNA replication proceed continuously on one template strand and discontinuously on the other?',
        hint: 'DNA polymerase works strictly 5′ → 3′ on antiparallel templates.',
        solution: 'Because the two parent strands are antiparallel while DNA polymerase adds nucleotides ONLY in the 5′→3′ direction, one strand grows continuously toward the fork and the other forms short Okazaki fragments away from the fork.',
      },
      {
        id: 'pq-12-bio-5-3',
        difficulty: 'challenging',
        question: 'What is the role of lactose (allolactose) as an inducer in the Lac operon?',
        hint: 'How does it unblock RNA polymerase?',
        solution: 'Lactose binds the active repressor protein coded by the i-gene, changing its shape so it cannot bind the operator—allowing RNA polymerase to transcribe z, y, and a structural genes.',
      },
    ],
    recap: ['Can I distinguish coding vs template strands, apply Chargaff’s rule, and explain Lac operon induction?'],
    verification: { source: 'NCERT Class 12 Biology Ch. 5 molecular inheritance', status: 'verified-core' },
  },

  '12:biology:evolution': {
    topicTitle: 'Origin of Life, Evidence, Darwin vs De Vries, Hardy–Weinberg & Human Evolution',
    duration: '24 mins',
    description: 'Review Miller’s spark-discharge experiment, homologous vs analogous organs, adaptive radiation, Hardy–Weinberg equilibrium equations, natural selection types, and hominid milestones.',
    objectives: [
      'Distinguish homology (divergent evolution, common ancestor) from analogy (convergent evolution, similar function).',
      'Apply Hardy–Weinberg equations p + q = 1 and p² + 2pq + q² = 1 and name the five disturbing factors.',
      'Compare stabilising, directional, and disruptive natural selection using industrial melanism as evidence.',
    ],
    prerequisites: ['Basic Mendelian allele frequencies and fossil concepts.'],
    keyFormulasOrConcepts: [
      { label: 'Hardy–Weinberg Equilibrium', formulaOrRule: 'p + q = 1   |   p² (AA) + 2pq (Aa) + q² (aa) = 1' },
      { label: 'Homology vs Analogy', formulaOrRule: 'Homologous (whale flipper, bat wing, human hand) → Divergent | Analogous (insect wing, bird wing; sweet potato, potato) → Convergent' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Hardy–Weinberg Disruptors & Adaptive Radiation',
        content: [
          'Hardy–Weinberg allele equilibrium holds ONLY without gene migration/flow, genetic drift (chance fluctuations / founder effect), mutation, genetic recombination, and natural selection.',
          'Darwin’s Galápagos finches and Australian marsupials demonstrate adaptive radiation (ancestral stock diversifying into distinct ecological niches in one isolated area).',
          'Darwin emphasised small directional variations and gradualism, whereas Hugo de Vries proposed single-step large mutations ("saltation") causing sudden speciation.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Carrier Frequency From Hardy–Weinberg Equilibrium',
        problem: 'In a Hardy–Weinberg population, 9% of individuals show a recessive phenotype (aa). Find the recessive allele frequency q, dominant frequency p, and heterozygous carrier percentage.',
        steps: [
          'q² = 0.09 ⇒ q = √0.09 = 0.3.',
          'p = 1 − q = 1 − 0.3 = 0.7.',
          'Heterozygotes 2pq = 2 × 0.7 × 0.3 = 0.42 = 42%.',
        ],
        answerCheck: 'p² + 2pq + q² = 0.49 + 0.42 + 0.09 = 1.00 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing homologous vs analogous plant pairs (thorns vs tendrils, potato vs sweet potato)',
        whyItHappens: 'Mixing up origin vs function.',
        howToAvoid: 'Both Bougainvillea thorns & Cucurbita tendrils are modified axillary buds (same origin → HOMOLOGOUS). Potato (stem) & sweet potato (root) both store food (different origin, same function → ANALOGOUS).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-bio-6-1',
        difficulty: 'basic',
        question: 'State what gases Stanley Miller placed in his 1953 spark-discharge flask and what key organic molecules formed.',
        hint: 'Reducing early atmosphere without free O₂.',
        solution: 'CH₄, H₂, NH₃, and water vapour at 800 °C; electric sparks yielded amino acids (including glycine, alanine, aspartic acid).',
      },
      {
        id: 'pq-12-bio-6-2',
        difficulty: 'intermediate',
        question: 'Explain the peppered moth (Biston betularia) shift during industrialisation as evidence of directional natural selection.',
        hint: 'Pre- vs post-industrial lichen vs soot tree bark.',
        solution: 'Before industrialisation, light-winged moths camouflaged on lichen-covered trunks; soot killed lichens and darkened bark, favouring dark melanic moths against bird predation.',
      },
      {
        id: 'pq-12-bio-6-3',
        difficulty: 'challenging',
        question: 'What is the "founder effect" in genetic drift?',
        hint: 'Small colonising subset drifting far from original population.',
        solution: 'When a few drifted individuals colonise a new isolated habitat, their allele frequencies differ strongly by chance from the parent population, founding a distinct new population.',
      },
    ],
    recap: ['Can I contrast homology vs analogy, solve p² + 2pq + q² = 1, and state the 5 Hardy–Weinberg disruptors?'],
    verification: { source: 'NCERT Class 12 Biology Ch. 6 evolution', status: 'verified-core' },
  },

  '12:biology:human health and disease': {
    topicTitle: 'Pathogens, Innate & Adaptive Immunity, Vaccination, AIDS & Cancer',
    duration: '28 mins',
    description: 'Link common pathogens (typhoid, malaria, dengue, amoebiasis) to vectors and symptoms, distinguish active/passive immunity and B/T-cell antibody structure, and understand HIV/AIDS and cancer.',
    objectives: [
      'Match viral, bacterial, protozoan (Plasmodium life cycle), helminth, and fungal diseases to modes of transmission.',
      'Compare innate barriers, humoral (B-cell, Ig antibody H₂L₂) vs cell-mediated (T-cell graft rejection) immunity, and active vs passive vaccination.',
      'Explain HIV retroviral replication in helper T-lymphocytes and benign vs malignant tumour hallmarks (contact inhibition, metastasis).',
    ],
    prerequisites: ['Basic white blood cell familiarity and microbial categories.'],
    keyFormulasOrConcepts: [
      { label: 'Antibody Structure', formulaOrRule: 'H₂L₂ (2 Heavy + 2 Light chains held by disulphide bonds) | IgG, IgA (colostrum), IgE (allergy), IgM, IgD' },
      { label: 'Immunity Pairs', formulaOrRule: 'Active: slow, long memory (infection/vaccine) | Passive: instant preformed antibodies (colostrum IgA, antivenom/ATS)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Malaria Cycle, Graft Rejection & Cancer Metastasis',
        content: [
          'Malaria (Plasmodium): infectious stage injected by female Anopheles mosquito is SPOROZOITE; it multiplies first in LIVER cells, then ruptures RBCs releasing toxic HAEMOZOIN causing cyclical chills and fever.',
          'Cell-mediated immunity (T-lymphocytes) is primarily responsible for rejecting unmatched organ transplants—requiring immunosuppressants like cyclosporin A.',
          'Normal cells show "contact inhibition" (stop dividing when touching neighbours); malignant tumour cells lose contact inhibition and spread via blood/lymph to establish secondary tumours (metastasis).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Matching Active vs Passive Immunity Scenarios',
        problem: 'Classify each as active or passive immunity: (a) newborn receiving IgA in mother’s colostrum, (b) receiving Hepatitis-B recombinant vaccine.',
        steps: [
          '(a) Preformed maternal IgA antibodies are transferred directly without the infant’s immune system producing them → Passive immunity.',
          '(b) Recombinant Hepatitis-B antigen triggers the host’s own B/T cells and memory cells → Active immunity.',
        ],
        answerCheck: 'Immediate preformed = passive; host-made memory = active ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing infectious stage of Plasmodium for humans (sporozoite) with gametocytes taken up by mosquitoes',
        whyItHappens: 'Tracking two hosts simultaneously.',
        howToAvoid: 'Mosquito → Human: Sporozoites; Human → Mosquito: Gametocytes.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-bio-7-1',
        difficulty: 'basic',
        question: 'Name the causative bacterium and standard diagnostic test for Typhoid fever.',
        hint: 'Salmonella... and W... test.',
        solution: 'Causative bacterium: Salmonella typhi; diagnostic test: Widal test.',
      },
      {
        id: 'pq-12-bio-7-2',
        difficulty: 'intermediate',
        question: 'Why does HIV infection lead to progressive failure of the entire immune system?',
        hint: 'Which specific lymphocyte does HIV enter and destroy?',
        solution: 'HIV enters macrophages ("HIV factory") and specifically infects and destroys helper T-lymphocytes (TH cells), steadily crippling both cell-mediated and B-cell antibody immunity.',
      },
      {
        id: 'pq-12-bio-7-3',
        difficulty: 'challenging',
        question: 'Distinguish a benign tumour from a malignant tumour, and define metastasis.',
        hint: 'Localised capsule vs invasion.',
        solution: 'Benign tumours remain confined locally and cause limited harm; malignant tumours proliferate rapidly, invade surrounding tissues, and shed cells through blood/lymph to form secondary tumours at distant sites (metastasis).',
      },
    ],
    recap: ['Can I trace Plasmodium hosts, distinguish B vs T immunity and active vs passive vaccines, and define metastasis?'],
    verification: { source: 'NCERT Class 12 Biology Ch. 7 human health & disease', status: 'verified-core' },
  },

  '12:biology:microbes in human welfare': {
    topicTitle: 'Industrial Enzymes, Antibiotics, Sewage Treatment (BOD), Biogas & Biocontrol',
    duration: '22 mins',
    description: 'Match industrial microbes to organic acids and bioactive molecules, trace primary vs secondary sewage treatment (BOD & activated sludge), and explain Bt biocontrol & biofertilisers.',
    objectives: [
      'Match key industrial products (citric acid, ethanol, statins, cyclosporin A, streptokinase).',
      'Distinguish primary physical filtration/sedimentation from secondary biological aerobic floc digestion and anaerobic sludge digestion.',
      'Compare chemical pesticides with IPM biocontrol (Bacillus thuringiensis, Trichoderma, Baculoviruses) and N-fixing biofertilisers.',
    ],
    prerequisites: ['Aerobic vs anaerobic microbial respiration and nitrogen fixation basics.'],
    keyFormulasOrConcepts: [
      { label: 'Bioactive Microbes', formulaOrRule: 'Streptokinase (clot-buster): Streptococcus | Cyclosporin A (immunosuppressant): Trichoderma | Statins (cholesterol): Monascus purpureus' },
      { label: 'BOD & Sewage Rule', formulaOrRule: 'Higher BOD (Biochemical Oxygen Demand) = MORE polluting organic waste in water' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Secondary Sewage Flocs & Biofertiliser Triad',
        content: [
          'Primary sewage treatment physically removes floating debris and grit; Secondary treatment uses aerobic bacteria + fungal filaments ("flocs") vigorously aerated to consume organic matter—dropping BOD sharply.',
          'Once BOD drops, flocs settle as activated sludge; most is pumped to an anaerobic sludge digester (producing biogas CH₄, H₂S, CO₂), keeping a tiny inoculum for the aeration tank.',
          'Three classic biofertiliser groups: Nitrogen-fixing bacteria (symbiotic Rhizobium; free-living Azotobacter/Azospirillum), Mycorrhizal fungi (Glomus—absorbs phosphorus and confers drought/pathogen resistance), and Cyanobacteria (Anabaena, Nostoc in paddy fields).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Using BOD Measurements to Assess Effluent Pollution',
        problem: 'River samples A, B, and C show BOD values of 20 mg/L, 8 mg/L, and 400 mg/L respectively. Rank them from cleanest to most polluted.',
        steps: [
          'BOD measures oxygen microbes need to oxidise biodegradable organic waste.',
          'Lowest BOD = cleanest: B (8 mg/L) → A (20 mg/L) → C (400 mg/L, untreated sewage!).',
        ],
        answerCheck: 'Matches higher BOD = heavier organic pollution ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Mixing up Trichoderma (cyclosporin A / root biocontrol) and Monascus purpureus (statins)',
        whyItHappens: 'Memorising lists without linking function.',
        howToAvoid: 'Monascus = cholesterol-lowering STATINS; Trichoderma = cyclosporin A (immunosuppressant) + root fungal biocontrol; Streptococcus = clot-busting streptokinase.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-bio-8-1',
        difficulty: 'basic',
        question: 'Name the bioactive molecule used to dissolve clots in heart-attack patients and the bacterium producing it.',
        hint: 'Starts with Strepto...',
        solution: 'Streptokinase ("clot buster"), produced by genetically modified Streptococcus.',
      },
      {
        id: 'pq-12-bio-8-2',
        difficulty: 'intermediate',
        question: 'Distinguish primary and secondary sewage treatment by process mechanism and target pollutant.',
        hint: 'Physical settling vs microbial oxidation.',
        solution: 'Primary treatment physically removes floating solids and grit via filtration and sedimentation; secondary treatment uses aerobic microbial flocs to oxidise dissolved organic matter and reduce BOD.',
      },
      {
        id: 'pq-12-bio-8-3',
        difficulty: 'challenging',
        question: 'Why are Nucleopolyhedroviruses (Baculoviruses) ideal agents for Integrated Pest Management (IPM) in sensitive ecosystems?',
        hint: 'Species-specificity vs broad-spectrum chemicals.',
        solution: 'They are narrow-spectrum, species-specific insect pathogens with no harmful impact on plants, mammals, birds, fish, or non-target beneficial insects.',
      },
    ],
    recap: ['Can I match bioactive molecules to microbes, explain BOD reduction in sewage treatment, and contrast biocontrol vs biofertilisers?'],
    verification: { source: 'NCERT Class 12 Biology Ch. 8 microbes in human welfare', status: 'verified-core' },
  },

  '12:biology:biotechnology: principles and processes': {
    topicTitle: 'Restriction Enzymes, Gel Electrophoresis, Vectors (pBR322), PCR & Bioreactors',
    duration: '28 mins',
    description: 'Cut palindromic DNA with restriction endonucleases, separate fragments on agarose gel, select recombinants using pBR322 insertional inactivation, amplify via PCR, and scale in bioreactors.',
    objectives: [
      'Explain palindromic recognition (e.g., EcoRI 5′-GAATTC-3′ sticky ends) and DNA ligase joining.',
      'Read gel electrophoresis migration (smaller fragments travel farther toward anode) and EtBr–UV visualisation.',
      'Select recombinants via antibiotic insertional inactivation or blue–white α-complementation, and list PCR’s 3 thermal steps.',
    ],
    prerequisites: ['Antiparallel DNA double helix and heat-stable enzymes concept.'],
    keyFormulasOrConcepts: [
      { label: 'PCR Cycle (Taq Polymerase)', formulaOrRule: '1. Denaturation (~94 °C) → 2. Annealing (~50–60 °C primers) → 3. Extension (~72 °C, 2ⁿ copies after n cycles)' },
      { label: 'pBR322 Classic Selectable Markers', formulaOrRule: 'amp^R & tet^R: inserting foreign DNA inside tet^R (BamHI site) → amp^R survives, tet^S dies (recombinant!)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Restriction Cutting, Gel Polarity & Recombinant Screening',
        content: [
          'DNA carries a negatively charged phosphate backbone, so during agarose gel electrophoresis fragments migrate toward the positive ANODE—with the SMALLEST fragments moving farthest through agarose pores.',
          'Both vector and foreign DNA MUST be cut by the SAME restriction enzyme so complementary sticky ends hydrogen-bond for DNA ligase.',
          'Taq polymerase (isolated from thermophilic Thermus aquaticus) survives 94 °C denaturation steps without needing fresh enzyme every PCR cycle.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Distinguishing Transformants vs Recombinants on pBR322',
        problem: 'A foreign gene is inserted into the BamHI site inside the tetracycline-resistance gene (tet^R) of plasmid pBR322, leaving amp^R intact. How do you identify bacterial colonies carrying the recombinant plasmid?',
        steps: [
          'Plate all bacteria on ampicillin medium first: non-transformants die; both recombinant and non-recombinant transformants grow.',
          'Replica-plate surviving colonies onto tetracycline medium: non-recombinants (intact tet^R) grow on tetracycline, while true RECOMBINANTS (inactivated tet^R) FAIL to grow on tetracycline and are picked back from the ampicillin master plate!',
        ],
        answerCheck: 'Distinguishes transformation screening (amp) from insertional-inactivation selection (tet) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking larger DNA fragments move faster on electrophoresis gels or DNA moves toward the cathode',
        whyItHappens: 'Forgetting DNA is negatively charged and sieved by pore friction.',
        howToAvoid: 'DNA (−) moves to ANODE (+); SMALL fragments slip through fastest and travel farthest.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-bio-9-1',
        difficulty: 'basic',
        question: 'In EcoRI’s recognition site 5′-GAATTC-3′, between which two bases does it cut each strand, and what type of ends form?',
        hint: 'Same G–A bond on both antiparallel strands.',
        solution: 'Between G and A on both strands (leaving 5′-AATT overhanging sticky ends).',
      },
      {
        id: 'pq-12-bio-9-2',
        difficulty: 'intermediate',
        question: 'Order the three steps of a PCR cycle and state why Taq polymerase is used.',
        hint: 'Heat separation → primer binding → DNA synthesis.',
        solution: 'Denaturation → Primer Annealing → Extension; Taq polymerase from Thermus aquaticus stays thermostable during high-temperature (~94 °C) denaturation.',
      },
      {
        id: 'pq-12-bio-9-3',
        difficulty: 'challenging',
        question: 'Why are DNA fragments invisible on an unstained agarose gel, and how are they visualised safely?',
        hint: 'Intercalating dye + UV light.',
        solution: 'Pure DNA is colourless; staining with Ethidium Bromide (EtBr) and exposing to UV light reveals bright orange DNA bands.',
      },
    ],
    recap: ['Can I predict gel migration direction/size, select recombinants on pBR322, and recite the 3 PCR steps?'],
    verification: { source: 'NCERT Class 12 Biology Ch. 9 biotech principles', status: 'verified-core' },
  },

  '12:biology:biotechnology and its applications': {
    topicTitle: 'Bt Crops, RNAi Pest Control, Recombinant Insulin, Gene Therapy & Biopiracy',
    duration: '24 mins',
    description: 'Explain Bt Cry crystal protein activation in alkaline insect guts, RNA interference against nematodes, engineered A/B human insulin, ADA gene therapy, molecular diagnostics, and biopiracy ethics.',
    objectives: [
      'Explain why Bacillus thuringiensis Cry protoxin kills bollworms without harming the bacterium itself.',
      'Explain RNAi (dsRNA silencing nematode mRNA) and how recombinant human insulin solved animal-insulin allergy.',
      'Contrast conventional diagnostics with PCR/ELISA early detection and discuss ADA deficiency gene therapy and biopiracy.',
    ],
    prerequisites: ['Central dogma (DNA → mRNA → protein) and antigen–antibody ELISA principle.'],
    keyFormulasOrConcepts: [
      { label: 'Bt Toxin Activation', formulaOrRule: 'Inactive protoxin (neutral) → Alkaline insect midgut pH solubilises & activates toxin → Binds gut epithelial pores → Lysis' },
      { label: 'Bt Gene Specificity', formulaOrRule: 'cryIAc & cryIIAb → Cotton bollworms  |  cryIAb → Corn borer' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Insulin Pro-Peptide Challenge, Gene Therapy & RNAi',
        content: [
          'Mammalian insulin is synthesised as pro-insulin containing an extra C-peptide linking chains A and B; mature active insulin removes C-peptide. Eli Lilly (1983) expressed chains A and B separately in E. coli and joined them via disulphide bonds.',
          'First clinical gene therapy (1990) targeted Adenosine Deaminase (ADA) deficiency using retroviral ADA cDNA in patient lymphocytes (periodic infusions needed unless introduced at early embryonic marrow stage for permanent cure).',
          'RNAi (e.g., protecting tobacco roots against Meloidogyne incognita) introduces both sense and antisense nematode-gene RNA via Agrobacterium so they fold into dsRNA, triggering host silencing of the parasite’s specific mRNA.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Bt Protoxin Does Not Kill Bacillus thuringiensis',
        problem: 'Explain why Bt toxin kills lepidopteran/coleopteran insects selectively while leaving the Bacillus bacterium unharmed.',
        steps: [
          'Inside the bacterium, Bt toxin is stored as an inactive crystalline protoxin.',
          'Only after ingestion into an insect’s ALKALINE midgut does the crystal solubilise and cleave into active pore-forming toxin.',
        ],
        answerCheck: 'Matches alkaline-gut-activated mechanism ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Claiming mature engineered insulin retains the C-peptide',
        whyItHappens: 'Confusing pro-insulin with mature insulin.',
        howToAvoid: 'C-peptide is present in pro-insulin and ABSENT in mature two-chain insulin (linked by disulphide bridges).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-bio-10-1',
        difficulty: 'basic',
        question: 'Which Cry genes protect Bt cotton against cotton bollworms vs corn borer?',
        hint: 'Notice cryIAc/cryIIAb vs cryIAb.',
        solution: 'cryIAc and cryIIAb control cotton bollworms; cryIAb controls corn borer.',
      },
      {
        id: 'pq-12-bio-10-2',
        difficulty: 'intermediate',
        question: 'Why does ELISA allow much earlier diagnosis of viral infections than routine blood symptoms?',
        hint: 'Antigen–antibody specificity.',
        solution: 'ELISA detects trace amounts of viral pathogen antigens or host antibodies via sensitive enzyme-linked colour reactions long before symptoms or high pathogen counts appear.',
      },
      {
        id: 'pq-12-bio-10-3',
        difficulty: 'challenging',
        question: 'Define "biopiracy" with reference to traditional knowledge and genetic resources.',
        hint: 'Unauthorised patenting/exploitation of bio-resources.',
        solution: 'Biopiracy is the commercial use and patenting of bio-resources and indigenous traditional knowledge by corporations/organisations without proper authorisation or fair compensatory benefit-sharing with the source countries/communities (e.g., Basmati/turmeric disputes).',
      },
    ],
    recap: ['Can I explain alkaline Bt activation, RNAi dsRNA silencing, C-peptide removal in insulin, and ADA therapy?'],
    verification: { source: 'NCERT Class 12 Biology Ch. 10 biotech applications', status: 'verified-core' },
  },

  '12:biology:organisms and populations': {
    topicTitle: 'Population Attributes, Exponential vs Logistic Growth & Species Interactions',
    duration: '24 mins',
    description: 'Calculate natality, mortality, and age pyramids; compare J-shaped exponential vs S-shaped logistic population growth; classify mutualism, competition, predation, parasitism, commensalism, and amensalism.',
    objectives: [
      'Compute population density changes using N_{t+1} = N_t + [(B + I) − (D + E)].',
      'Compare exponential growth (dN/dt = rN, unlimited resources) vs Verhulst–Pearl logistic growth (dN/dt = rN((K−N)/K), carrying capacity K).',
      'Classify all six major interspecific interactions by (+, −, 0) effects and give real ecological examples.',
    ],
    prerequisites: ['Basic exponential growth intuition and food web interactions.'],
    keyFormulasOrConcepts: [
      { label: 'Population Growth Models', formulaOrRule: 'Exponential: dN/dt = rN (J-curve)  |  Logistic: dN/dt = rN (K − N)/K (S-curve, asymptote K)' },
      { label: 'Interaction Signs', formulaOrRule: 'Mutualism (+,+) | Predation/Parasitism (+,−) | Competition (−,−) | Commensalism (+,0) | Amensalism (−,0)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Carrying Capacity K & Subtle Interaction Pairs',
        content: [
          'In real habitats resources are finite, capping growth at Carrying Capacity K: as N approaches K, factor (K − N)/K → 0 and growth slows to equilibrium (sigmoid S-curve).',
          'Brood parasitism (cuckoo/koel laying eggs in a crow’s nest mimicking host eggs) is a specialised form of parasitism (+, −).',
          'Commensalism (+, 0) benefits one partner without helping or harming the other (orchid on mango branch, barnacles on whale, clownfish in sea anemone tentacles, cattle egret + grazing cattle). Gause’s Competitive Exclusion Principle states two closely related species competing for the exact same limiting resource cannot coexist indefinitely unless they partition resources.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Logistic Growth Rate Near Carrying Capacity',
        problem: 'A population has intrinsic rate r = 0.5/month, carrying capacity K = 1000, and current size N = 600. Find dN/dt.',
        steps: [
          'Substitute into dN/dt = rN [(K − N) / K].',
          'dN/dt = 0.5 × 600 × [(1000 − 600) / 1000] = 300 × 0.4 = 120 individuals/month.',
        ],
        answerCheck: 'Notice at N = K/2 = 500, dN/dt peaks at 0.5(500)(0.5) = 125; at N = 600 it has just started slowing to 120 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing commensalism (+, 0) with mutualism (+, +)',
        whyItHappens: 'Assuming both species must benefit in friendly relationships.',
        howToAvoid: 'Ask: does the host gain anything? Mango tree gains zero from an epiphyte orchid (+, 0 = commensalism); fig tree & wasp BOTH depend on each other (+, + = mutualism).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-bio-11-1',
        difficulty: 'basic',
        question: 'Identify the interaction type (+, −, or 0) between: (a) lichen fungus and alga, (b) Penicillium mould secreting penicillin inhibiting bacteria.',
        hint: 'Mutual benefit vs harm to one with neutral effect on producer.',
        solution: '(a) Mutualism (+, +); (b) Amensalism (−, 0).',
      },
      {
        id: 'pq-12-bio-11-2',
        difficulty: 'intermediate',
        question: 'Which age pyramid shape (expanding triangular, stable bell-shaped, or declining urn-shaped) indicates a growing human population, and why?',
        hint: 'Compare pre-reproductive vs reproductive cohorts.',
        solution: 'Triangular expanding pyramid, because the pre-reproductive base is much wider than reproductive and post-reproductive cohorts.',
      },
      {
        id: 'pq-12-bio-11-3',
        difficulty: 'challenging',
        question: 'Under what condition does the Verhulst–Pearl logistic growth rate dN/dt become fastest (inflection point of the S-curve)?',
        hint: 'Maximise N(K − N) with respect to N.',
        solution: 'When N = K / 2 (half the carrying capacity), dN/dt reaches its maximum value rK/4.',
      },
    ],
    recap: ['Can I distinguish J vs S growth curves, compute logistic rates, and classify all six (+, −, 0) interactions?'],
    verification: { source: 'NCERT Class 12 Biology Ch. 11 organisms & populations', status: 'verified-core' },
  },

  '12:biology:ecosystem': {
    topicTitle: 'Productivity (GPP/NPP), Decomposition, Energy Flow (10% Law) & Ecological Pyramids',
    duration: '24 mins',
    description: 'Relate GPP, NPP, and secondary productivity; trace five steps of decomposition; apply Lindeman’s 10% energy transfer law; and distinguish upright vs inverted ecological pyramids.',
    objectives: [
      'Compute Net Primary Productivity NPP = GPP − R and contrast ocean vs land productivity.',
      'Order the five decomposition steps (fragmentation, leaching, catabolism, humification, mineralisation).',
      'Draw upright vs inverted pyramids of number, biomass (aquatic exception!), and always-upright energy.',
    ],
    prerequisites: ['Food chains, trophic levels, and photosynthesis/respiration basics.'],
    keyFormulasOrConcepts: [
      { label: 'Primary Productivity', formulaOrRule: 'NPP = GPP − R   (R = plant respiration loss; NPP is biomass available to heterotrophs)' },
      { label: 'Lindeman’s 10% Law', formulaOrRule: 'Only ~10% of energy at trophic level n transfers to level n + 1 (limiting chains to 4–5 levels)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Pyramid Exceptions & Factors Controlling Decomposition',
        content: [
          'The Pyramid of ENERGY is ALWAYS UPRIGHT in every ecosystem because 80–90% of energy dissipates as respiratory heat at each trophic step.',
          'The Pyramid of BIOMASS is normally upright on land, EXCEPT in marine/aquatic ecosystems where tiny fast-reproducing phytoplankton (small standing crop biomass at one instant) support a larger biomass of zooplankton and fishes → INVERTED biomass pyramid!',
          'Decomposition accelerates in warm, moist, aerated soils with N-rich/water-soluble detritus, and slows under cold, anaerobic, or lignin/chitin-rich conditions.',
        ],
      },
    ],
    workedExamples: [
      {
        title: '10% Law Energy Transfer Across a 4-Level Food Chain',
        problem: 'If producers capture 20,000 J of energy as NPP (from 2,000,000 J incident sunlight, ~1%), how much energy reaches the tertiary consumer (4th trophic level)?',
        steps: [
          'Level 1 (Producers): 20,000 J.',
          'Level 2 (Primary consumer): 10% of 20,000 = 2,000 J.',
          'Level 3 (Secondary consumer): 10% of 2,000 = 200 J.',
          'Level 4 (Tertiary consumer): 10% of 200 = 20 J.',
        ],
        answerCheck: '20,000 × (0.1)³ = 20 J ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing humification with mineralisation or thinking energy recycles cyclically like nutrients',
        whyItHappens: 'Grouping ecosystem cycles together.',
        howToAvoid: 'Energy flows UNIDIRECTIONALLY (sun → producers → consumers → heat loss), whereas nutrients cycle continuously. Humus resists fast decay; mineralisation releases inorganic ions later.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-bio-12-1',
        difficulty: 'basic',
        question: 'Distinguish Gross Primary Productivity (GPP) from Net Primary Productivity (NPP) with an equation.',
        hint: 'Subtract plant respiratory loss R.',
        solution: 'GPP is total organic matter synthesised in photosynthesis; NPP = GPP − R (remaining biomass available to herbivores and decomposers).',
      },
      {
        id: 'pq-12-bio-12-2',
        difficulty: 'intermediate',
        question: 'Why can the pyramid of biomass in the sea be inverted whereas the pyramid of energy can NEVER be inverted?',
        hint: 'Compare standing crop turnover rate vs thermodynamic heat loss.',
        solution: 'Phytoplankton reproduce rapidly so a small standing biomass supports heavier longer-lived fishes (inverted biomass); energy always decreases unidirectionally by ~90% heat loss at every transfer (always upright).',
      },
      {
        id: 'pq-12-bio-12-3',
        difficulty: 'challenging',
        question: 'Explain why decomposition of fallen pine needles in cold temperate forests is much slower than leaf litter in warm moist tropical forests.',
        hint: 'Temperature, moisture, and lignin content.',
        solution: 'Cold temperature suppresses decomposer enzymes and pine needles are rich in decay-resistant lignin/resins, whereas warm moist tropics optimise microbial catabolism.',
      },
    ],
    recap: ['Can I distinguish NPP = GPP − R, order decomposition steps, and explain the inverted marine biomass pyramid?'],
    verification: { source: 'NCERT Class 12 Biology Ch. 12 ecosystem', status: 'verified-core' },
  },

  '12:biology:biodiversity and conservation': {
    topicTitle: 'Levels of Biodiversity, Species–Area Curve, Evil Quartet & In-Situ/Ex-Situ Strategies',
    duration: '22 mins',
    description: 'Contrast genetic/species/ecological diversity, apply Alexander von Humboldt’s species–area curve (log S = log C + Z log A), diagnose the Evil Quartet of extinctions, and compare in-situ vs ex-situ conservation.',
    objectives: [
      'Distinguish genetic (e.g., Rauwolfia vomitoria reserpine), species (Western Ghats amphibians), and ecosystem diversity.',
      'Interpret Alexander von Humboldt’s species–area equation S = C A^Z and Tilman’s diversity–stability insights.',
      'Analyse the Evil Quartet and differentiate in-situ (hotspots, biosphere reserves, sacred groves) vs ex-situ (seed banks, cryopreservation).',
    ],
    prerequisites: ['Ecosystem communities and basic habitat concepts.'],
    keyFormulasOrConcepts: [
      { label: 'Species–Area Relationship', formulaOrRule: 'S = C A^Z   ⇒   log S = log C + Z log A   (Z typically 0.1–0.2 regionally; ~0.6–1.2 across continents)' },
      { label: 'The Evil Quartet', formulaOrRule: '1. Habitat loss & fragmentation | 2. Over-exploitation | 3. Alien species invasions | 4. Co-extinctions' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Latitudinal Gradients, Rivet Popper Analogy & Conservation Modes',
        content: [
          'Biodiversity peaks near the tropics (0° ± 23.5°) due to longer undisturbed evolutionary time, less seasonal climate stability promoting niche specialisation, and higher solar energy input.',
          'Paul Ehrlich’s "Rivet Popper Hypothesis" compares ecosystems to an airplane held by species "rivets": losing minor rivets initially goes unnoticed, but popping critical "wing rivets" (keystone species) risks catastrophic collapse.',
          'In-situ conservation protects species inside their natural habitats (biodiversity hotspots, national parks, sanctuaries, sacred groves); Ex-situ conservation rescues threatened species off-site (zoological/botanical parks, tissue culture, seed banks, cryopreservation in liquid N₂ at −196 °C).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Identifying Evil Quartet Drivers & Conservation Choice',
        problem: 'Classify each threat: (a) Nile perch wiping out native cichlids in Lake Victoria; (b) Extinction of a fig wasp wiping out its obligately pollinated fig tree.',
        steps: [
          '(a) Nile perch is an introduced predator → Alien species invasion.',
          '(b) Obligate partner loss causing secondary extinction → Co-extinction.',
        ],
        answerCheck: 'Matches two exact drivers of the Evil Quartet ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Labelling botanical gardens or zoos as in-situ conservation',
        whyItHappens: 'Mixing up outdoor parks with natural ecosystems.',
        howToAvoid: 'In-situ = natural native habitat (Biosphere reserves, National Parks, Sacred groves); Ex-situ = protected human-managed facilities outside native habitat (Zoos, Seed banks, Cryopreservation).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-12-bio-13-1',
        difficulty: 'basic',
        question: 'Give three reasons why tropical regions hold vastly higher biodiversity than temperate regions.',
        hint: 'Evolutionary time, climate stability, solar energy.',
        solution: '(1) Longer evolutionary time without frequent glaciations, (2) relatively constant, predictable tropical environment fostering niche specialisation, and (3) greater solar energy boosting productivity.',
      },
      {
        id: 'pq-12-bio-13-2',
        difficulty: 'intermediate',
        question: 'What does a steeper slope Z (~1.15) on a log–log species–area plot across entire continents indicate compared to small regions (Z ≈ 0.1–0.2)?',
        hint: 'Look at S = C A^Z when area scales across continents.',
        solution: 'Across very large areas like entire continents, increasing area captures whole new biomes and far greater species richness—yielding a much steeper slope Z.',
      },
      {
        id: 'pq-12-bio-13-3',
        difficulty: 'challenging',
        question: 'Compare "narrowly utilitarian", "broadly utilitarian", and "ethical" arguments for conserving biodiversity, with one concrete example of each.',
        hint: 'Medicines/timber vs oxygen/pollination vs moral duty.',
        solution: 'Narrowly utilitarian: direct economic goods (food, timber, >25% drugs from plants). Broadly utilitarian: vital ecosystem services (Amazon ~20% O₂, pollinators, aesthetics). Ethical: moral duty to protect millions of fellow species regardless of cash value.',
      },
    ],
    recap: ['Can I write log S = log C + Z log A, name the Evil Quartet, and sort in-situ vs ex-situ methods?'],
    verification: { source: 'NCERT Class 12 Biology Ch. 13 biodiversity', status: 'verified-core' },
  },
};
