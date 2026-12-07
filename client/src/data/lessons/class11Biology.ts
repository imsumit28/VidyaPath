import type { ChapterLessonMap } from './types';

export const CLASS_11_BIOLOGY_LESSONS: ChapterLessonMap = {
  '11:biology:the living world': {
    topicTitle: 'Taxonomy, Binomial Nomenclature & Taxonomic Hierarchy',
    duration: '20 mins',
    description: 'Define taxonomy and systematics, apply Linnaeus’s binomial nomenclature rules, and order the seven obligate taxonomic categories.',
    objectives: [
      'Apply ICBN/ICZN rules of binomial nomenclature correctly.',
      'Order the taxonomic hierarchy: Kingdom → Phylum/Division → Class → Order → Family → Genus → Species.',
      'Explain why consciousness and cellular organisation define living organisms without exception.',
    ],
    prerequisites: ['Basic five-kingdom familiarity from Class 9 Biology.'],
    keyFormulasOrConcepts: [
      { label: 'Taxonomic Hierarchy', formulaOrRule: 'Kingdom ← Phylum (animals)/Division (plants) ← Class ← Order ← Family ← Genus ← Species' },
      { label: 'Binomial Formatting', formulaOrRule: 'Genus species (Latinised, italicised or underlined separately; Genus Capitalised, species lowercase)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Binomial Nomenclature & Taxonomic Categories',
        content: [
          'Proposed by Carolus Linnaeus: every scientific name has two words—generic name (Genus) and specific epithet (species), e.g., Mangifera indica Linn.',
          'Moving from Species up toward Kingdom increases the number of organisms but DECREASES shared common characteristics.',
          'Note suffix hints in plants: Family ends in -aceae (Solanaceae), Order ends in -ales (Polymoniales). Note plant taxonomy uses "Division" where animal taxonomy uses "Phylum".',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Taxonomic Placement Check',
        problem: 'Arrange these categories for human beings (Homo sapiens) from lowest to highest rank: Mammalia, Primata, Hominidae, Chordata, Homo.',
        steps: [
          'Genus: Homo → Family: Hominidae → Order: Primata → Class: Mammalia → Phylum: Chordata.',
        ],
        answerCheck: 'Follows Species → Genus → Family → Order → Class → Phylum → Kingdom ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Capitalising the specific epithet or forgetting separate underlines',
        whyItHappens: 'Treating scientific names like English proper titles.',
        howToAvoid: 'Write Homo sapiens (Genus capitalised, epithet lowercase); underline each word separately when handwritten.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-1-1',
        difficulty: 'basic',
        question: 'Identify the error in writing the scientific name "Mangifera Indica" and rewrite it correctly.',
        hint: 'Check capitalisation of the specific epithet and formatting.',
        solution: 'The specific epithet must begin with a lowercase letter and the name should be italicised (or underlined separately): Mangifera indica.',
      },
      {
        id: 'pq-11-bio-1-2',
        difficulty: 'intermediate',
        question: 'Why are growth and reproduction NOT considered defining properties of living organisms without exception?',
        hint: 'Consider crystal/mountain accretion vs sterile organisms like mules and worker bees.',
        solution: 'Non-living objects grow externally by accumulation; sterile mules, worker honeybees, and infertile couples are living yet do not reproduce.',
      },
      {
        id: 'pq-11-bio-1-3',
        difficulty: 'challenging',
        question: 'Between Family and Phylum, which category shares fewer common characters among its members, and why?',
        hint: 'Higher taxonomic rank includes broader diversity.',
        solution: 'Phylum shares fewer common characters because it is a higher, more inclusive category encompassing multiple classes and families.',
      },
    ],
    recap: ['Can I format binomial names accurately and trace the 7 taxonomic ranks?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 1 the living world', status: 'verified-core' },
  },

  '11:biology:biological classification': {
    topicTitle: 'Whittaker’s Five Kingdoms, Monera, Protista, Fungi & Viruses',
    duration: '24 mins',
    description: 'Compare the five kingdoms by cell type, wall, and nutrition; study archaebacteria, protists, fungal classes, and acellular viruses/viroids/lichens.',
    objectives: [
      'List Whittaker’s five classification criteria (cell structure, body organisation, nutrition, reproduction, phylogeny).',
      'Distinguish archaebacteria, eubacteria, protists (chrysophytes, dinoflagellates, slime moulds), and four fungal classes.',
      'Differentiate viruses, viroids (free RNA discovered by T.O. Diener), prions, and symbiotic lichens.',
    ],
    prerequisites: ['Prokaryotic vs eukaryotic cell differences.'],
    keyFormulasOrConcepts: [
      { label: 'Fungal Four Classes', formulaOrRule: 'Phycomycetes (aseptate/coenocytic) | Ascomycetes (sac) | Basidiomycetes (club) | Deuteromycetes (imperfect)' },
      { label: 'Acellular Agents', formulaOrRule: 'Virus: protein + DNA or RNA | Viroid: low-MW RNA only | Prion: abnormally folded protein only' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Five Kingdoms & Fungal Sexual Cycle',
        content: [
          'Archaebacteria survive extreme habitats (halophiles, thermoacidophiles, methanogens) thanks to branched-chain membrane lipids and lack of peptidoglycan.',
          'Protista links prokaryotes with multicellular eukaryotes: diatoms leave indestructible silica shells forming diatomaceous earth.',
          'In Ascomycetes and Basidiomycetes, plasmogamy and karyogamy are separated by an intervening dikaryotic (n + n) phase; Deuteromycetes lack known sexual reproduction.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Assigning an Unknown Microbe by Structural Clues',
        problem: 'An organism causes potato spindle tuber disease, lacks a protein coat, and consists solely of free low-molecular-weight RNA. Identify it.',
        steps: [
          'Lack of protein capsid rules out viruses; presence of RNA rules out protein-only prions.',
          'Matches T.O. Diener’s 1971 discovery: Viroid.',
        ],
        answerCheck: 'Viroids cause potato spindle tuber disease and contain free RNA without protein capsid ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assuming a single virus contains both DNA and RNA',
        whyItHappens: 'Thinking of cellular organisms that hold both.',
        howToAvoid: 'Every virus contains EITHER DNA OR RNA (never both).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-2-1',
        difficulty: 'basic',
        question: 'Name the two symbiotic partners in a lichen and state each partner’s role.',
        hint: 'Alga + fungus = autotroph + water/mineral absorber.',
        solution: 'Phycobiont (alga/cyanobacterium) synthesises food by photosynthesis; mycobiont (fungus) provides shelter and absorbs water/minerals.',
      },
      {
        id: 'pq-11-bio-2-2',
        difficulty: 'intermediate',
        question: 'Why are Deuteromycetes called "fungi imperfecti"? Give one example.',
        hint: 'Look at which life stage is missing/unobserved.',
        solution: 'Only asexual or vegetative phases are known; once a sexual stage is discovered they are moved to Ascomycetes or Basidiomycetes. Example: Alternaria / Trichoderma.',
      },
      {
        id: 'pq-11-bio-2-3',
        difficulty: 'challenging',
        question: 'How do methanogens in ruminant guts differ in cell wall composition from typical eubacteria like E. coli?',
        hint: 'Compare peptidoglycan presence.',
        solution: 'Methanogens are archaebacteria lacking typical bacterial peptidoglycan (they have pseudopeptidoglycan/different cell wall structure), enabling survival in extreme anaerobic environments.',
      },
    ],
    recap: ['Can I distinguish the 5 kingdoms, 4 fungal classes, and virus vs viroid vs prion?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 2 biological classification', status: 'verified-core' },
  },

  '11:biology:plant kingdom': {
    topicTitle: 'Algae, Bryophytes, Pteridophytes, Gymnosperms & Life Cycles',
    duration: '24 mins',
    description: 'Compare major plant groups by pigments, vascular tissue, gametophyte vs sporophyte dominance, heterospory, and haplontic/diplontic/haplo-diplontic cycles.',
    objectives: [
      'Contrast Chlorophyceae, Phaeophyceae, and Rhodophyceae by pigments and stored food.',
      'Explain amphibian bryophytes and vascular cryptogams (pteridophytes) including heterospory as a seed-habit precursor.',
      'Trace dominant phases in algae (haplontic), bryophytes/pteridophytes (haplo-diplontic), and seed plants (diplontic).',
    ],
    prerequisites: ['Mitosis vs meiosis and haploid (n) vs diploid (2n) ploidy.'],
    keyFormulasOrConcepts: [
      { label: 'Algal Classes', formulaOrRule: 'Green (Chl a,b; starch) | Brown (Chl a,c, fucoxanthin; mannitol/laminarin) | Red (Chl a,d, phycoerythrin; floridean starch)' },
      { label: 'Dominant Generation', formulaOrRule: 'Bryophytes: Gametophyte (n) | Pteridophytes, Gymnosperms, Angiosperms: Sporophyte (2n)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Evolutionary Trend Across Plant Divisions',
        content: [
          'Moving from Bryophytes → Pteridophytes → Gymnosperms → Angiosperms shows a clear shift from haploid gametophyte dominance to an independent, vascular diploid sporophyte.',
          'Bryophytes require external water for antherozoids to swim to the archegonium (hence "amphibians of the plant kingdom").',
          'Heterospory (distinct microspores and megaspores, as in Selaginella and Salvinia) and retention of the female gametophyte inside the megasporangium paved the evolutionary road to seeds.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Classifying a Plant Sample by Vascular & Seed Clues',
        problem: 'A perennial tree bears naked ovules not enclosed in any ovary wall, has needle-like leaves, and shows diploid sporophyte dominance. Identify its division.',
        steps: [
          'Seeds are naked (no ovary wall / fruit) → rules out Angiosperms.',
          'Presence of true vascular seeds rules out Algae, Bryophytes, and Pteridophytes.',
          'Matches Gymnosperms (e.g., Pinus, Cycas).',
        ],
        answerCheck: 'Naked seeds ("gymnos" = naked, "sperma" = seed) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assuming mosses have true roots and xylem',
        whyItHappens: 'Confusing rhizoids/leafy axis of mosses with vascular plant roots/stems.',
        howToAvoid: 'Remember true roots, stems, leaves, and vascular tissues (xylem/phloem) first appear in Pteridophytes.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-3-1',
        difficulty: 'basic',
        question: 'Name the stored food material and chief pigment giving red algae (Rhodophyceae) their colour.',
        hint: 'Starts with f... starch and r-...',
        solution: 'Stored food: floridean starch; chief red pigment: r-phycoerythrin (along with chlorophyll a and d).',
      },
      {
        id: 'pq-11-bio-3-2',
        difficulty: 'intermediate',
        question: 'Why is the endosperm of gymnosperms haploid (n), whereas angiosperm endosperm is typically triploid (3n)?',
        hint: 'Think whether endosperm forms before or after fertilisation.',
        solution: 'In gymnosperms, endosperm represents the female gametophyte developed BEFORE fertilisation (haploid, n); in angiosperms it forms by triple fusion AFTER fertilisation (3n).',
      },
      {
        id: 'pq-11-bio-3-3',
        difficulty: 'challenging',
        question: 'What is heterospory, and why is it considered an evolutionary precursor to the seed habit in Selaginella and Salvinia?',
        hint: 'Link two spore sizes to female gametophyte retention.',
        solution: 'Heterospory is production of small microspores and large megaspores. Retention of the female gametophyte on the parent sporophyte and zygote development inside it foreshadows seed formation.',
      },
    ],
    recap: ['Can I distinguish the three algal classes and trace the gametophyte-to-sporophyte shift across plant divisions?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 3 plant kingdom', status: 'verified-core' },
  },

  '11:biology:animal kingdom': {
    topicTitle: 'Basis of Classification & Non-Chordate to Chordate Phyla',
    duration: '26 mins',
    description: 'Classify animals by symmetry, germ layers, coelom, segmentation, and notochord across Porifera through Mammalia.',
    objectives: [
      'Distinguish radial vs bilateral symmetry, diploblastic vs triploblastic organisation, and acoelomate/pseudocoelomate/coelomate plans.',
      'Identify hallmark features of major non-chordate phyla (cnidoblasts, water vascular system, jointed appendages, radula).',
      'List four fundamental chordate characters and compare vertebrate classes from Cyclostomata to Mammalia.',
    ],
    prerequisites: ['Basic invertebrate and vertebrate examples.'],
    keyFormulasOrConcepts: [
      { label: 'Coelom Types', formulaOrRule: 'Acoelomate (Platyhelminthes) | Pseudocoelomate (Aschelminthes) | Coelomate (Annelida → Chordata)' },
      { label: '4 Chordate Characters', formulaOrRule: 'Notochord, dorsal hollow nerve cord, paired pharyngeal gill slits, post-anal tail' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Signature Features by Phylum',
        content: [
          'Porifera: cellular grade, choanocytes lining spongocoel (water canal system). Coelenterata (Cnidaria): stinging cnidoblasts, tissue level. Ctenophora: 8 ciliated comb plates, bioluminescence.',
          'Platyhelminthes: flame cells for osmoregulation; Aschelminthes: pseudocoelom, muscular pharynx; Annelida: metameric segmentation, nephridia; Arthropoda (largest phylum): chitinous exoskeleton, Malpighian tubules.',
          'Mollusca: calcareous shell, mantle, radula; Echinodermata: adult pentaradial symmetry, spiny skin, water vascular system (do NOT confuse with Porifera’s water canal system!).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Differentiating Bony Fish (Osteichthyes) vs Cartilaginous Fish (Chondrichthyes)',
        problem: 'A marine fish has a ventral mouth, placoid scales, gill slits without operculum, and must swim continuously to avoid sinking. Identify its class.',
        steps: [
          'Ventral mouth + placoid scales + naked gill slits (no operculum) + absence of air bladder → Chondrichthyes (e.g., Scoliodon, shark).',
        ],
        answerCheck: 'Osteichthyes have terminal mouth, cycloid/ctenoid scales, operculum, and air bladder ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing Porifera’s water canal system with Echinodermata’s water vascular system',
        whyItHappens: 'Similar wording ("water ... system").',
        howToAvoid: 'Sponges = water CANAL system (choanocytes); Echinoderms (starfish) = water VASCULAR system (tube feet for locomotion/feeding).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-4-1',
        difficulty: 'basic',
        question: 'Which phylum is the first to show a true coelom and true metameric segmentation?',
        hint: 'Earthworms belong to this phylum.',
        solution: 'Phylum Annelida.',
      },
      {
        id: 'pq-11-bio-4-2',
        difficulty: 'intermediate',
        question: 'List three unique flight/respiratory adaptations found in Class Aves (birds).',
        hint: 'Consider feathers, bones, and air sacs.',
        solution: 'Feathers and forelimbs modified into wings; pneumatic (hollow air-filled) long bones; lungs supplemented by air sacs and a four-chambered heart (warm-blooded).',
      },
      {
        id: 'pq-11-bio-4-3',
        difficulty: 'challenging',
        question: 'Why are urochordates and cephalochordates grouped as protochordates rather than vertebrates?',
        hint: 'Check whether the notochord is replaced by a bony/cartilaginous vertebral column.',
        solution: 'They possess a notochord (larval tail in Urochordata; head-to-tail persistent in Cephalochordata) that is never replaced by a segmented vertebral column.',
      },
    ],
    recap: ['Can I match each phylum to its body-plan level, coelom, excretory organ, and signature trait?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 4 animal kingdom', status: 'verified-core' },
  },

  '11:biology:morphology of flowering plants': {
    topicTitle: 'Root, Stem, Leaf Modifications, Flower Parts & Floral Formulas',
    duration: '24 mins',
    description: 'Identify root/stem/leaf adaptations, aestivation and placentation types, ovary positions, and decode standard floral formulas.',
    objectives: [
      'Distinguish tap, fibrous, and adventitious root systems plus underground stem vs root tubers.',
      'Classify hypogynous, perigynous, and epigynous flowers, aestivation, and placentation types.',
      'Read and write floral formulas for Fabaceae/Solanaceae/Liliaceae using standard symbols.',
    ],
    prerequisites: ['Basic flower whorls: calyx, corolla, androecium, gynoecium.'],
    keyFormulasOrConcepts: [
      { label: 'Floral Formula Symbols', formulaOrRule: '⊕ Actinomorphic | % Zygomorphic | ⚥ Bisexual | K Calyx | C Corolla | P Perianth | A Androecium | G̲ Superior ovary' },
      { label: 'Ovary Position', formulaOrRule: 'Hypogynous → Superior G̲ (mustard) | Perigynous → Half-inferior (plum) | Epigynous → Inferior G̅ (guava)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Placentation & Distinguishing Underground Stems',
        content: [
          'Potato, ginger, and turmeric are underground STEMS (not roots!) because they possess nodes, internodes, and axillary buds ("eyes"). Sweet potato is a modified adventitious root.',
          'Placentation types: Marginal (pea), Axile (china rose, tomato, lemon), Parietal (mustard, argemone), Free central (Dianthus, Primrose), Basal (sunflower, marigold).',
          'Vexillary (papilionaceous) aestivation of Fabaceae has 1 large standard posterior petal, 2 lateral wings, and 2 fused anterior keel petals.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Decoding a Floral Formula',
        problem: 'Interpret the floral formula: ⊕ ⚥ K(5) C(5) A5 G̲(2) (characteristic of Solanaceae).',
        steps: [
          '⊕ = actinomorphic (radial symmetry); ⚥ = bisexual flower.',
          'K(5) = 5 united sepals (gamosepalous); C(5) = 5 united petals (gamopetalous).',
          'C⌒A (epipetalous stamens): 5 free stamens attached to petals; G̲(2) = bicarpellary, syncarpous, superior ovary.',
        ],
        answerCheck: 'Matches potato/tomato family Solanaceae characters ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing potato (stem tuber) and sweet potato (root tuber)',
        whyItHappens: 'Both grow underground and store starch.',
        howToAvoid: 'Look for nodes/buds ("eyes") on potato → stem; smooth root scars/rootlets on sweet potato → root.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-5-1',
        difficulty: 'basic',
        question: 'Define phyllotaxy and name its three types with one plant example each.',
        hint: 'Arrangement of leaves on a stem.',
        solution: 'Phyllotaxy is the pattern of leaf arrangement on a stem: Alternate (china rose/mustard), Opposite (Calotropis/guava), Whorled (Alstonia).',
      },
      {
        id: 'pq-11-bio-5-2',
        difficulty: 'intermediate',
        question: 'Distinguish hypogynous and epigynous flowers by ovary position and give an example of each.',
        hint: 'Check whether other whorls sit below or above the ovary.',
        solution: 'Hypogynous: gynoecium occupies highest position → superior ovary (mustard, brinjal). Epigynous: thalamus encloses and fuses with ovary → inferior ovary (guava, cucumber).',
      },
      {
        id: 'pq-11-bio-5-3',
        difficulty: 'challenging',
        question: 'How does axile placentation differ from free-central placentation inside a multilocular vs unilocular ovary?',
        hint: 'Check presence of internal septa.',
        solution: 'In axile placentation (tomato), septa partition the ovary into chambers with ovules on the central axis; in free-central placentation (Dianthus), ovules sit on a central column without septa.',
      },
    ],
    recap: ['Can I distinguish modified stems vs roots, ovary positions, and decode floral symbols?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 5 plant morphology', status: 'verified-core' },
  },

  '11:biology:anatomy of flowering plants': {
    topicTitle: 'Tissue Systems, Dicot vs Monocot Stems, Roots & Leaves',
    duration: '22 mins',
    description: 'Compare epidermal, ground, and vascular tissue systems, contrast radial/conjoint and open/closed bundles, and identify dicot vs monocot anatomy.',
    objectives: [
      'Explain stomatal apparatus (kidney-shaped vs dumbbell-shaped guard cells) and Casparian strips.',
      'Differentiate radial vs conjoint and open (with cambium) vs closed vascular bundles.',
      'Compare anatomical differences in dicot vs monocot roots, stems, and leaves.',
    ],
    prerequisites: ['Simple plant tissues (parenchyma, collenchyma, sclerenchyma) and xylem/phloem.'],
    keyFormulasOrConcepts: [
      { label: 'Vascular Bundle Patterns', formulaOrRule: 'Roots: Radial, Exarch | Dicot stem: Conjoint, Open, Endarch (ring) | Monocot stem: Conjoint, Closed, Scattered' },
      { label: 'Leaf Anatomy', formulaOrRule: 'Dicot (dorsiventral): palisade + spongy mesophyll | Monocot (isobilateral): uniform mesophyll + bulliform cells' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Roots vs Stems & Monocots vs Dicots',
        content: [
          'In roots, protoxylem faces outward (exarch) and xylem/phloem lie on separate radii (radial). In stems, protoxylem faces inward toward pith (endarch) and xylem/phloem share the same radius (conjoint).',
          'Casparian strips of waxy suberin in the root endodermis block passive apoplastic water leak, forcing water through selective cell membranes into the stele.',
          'Monocot stems lack vascular cambium ("closed" bundles) so they do not show typical secondary growth, whereas dicot stems have cambium between xylem and phloem ("open" bundles).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Identifying Transverse Sections Under a Microscope',
        problem: 'A TS of an organ shows conjoint, collateral, closed vascular bundles scattered in parenchymatous ground tissue, with a sclerenchymatous hypodermis and no pith. Identify the organ.',
        steps: [
          'Conjoint bundles rule out roots; closed bundles + scattered arrangement + sclerenchymatous hypodermis uniquely identify a Monocot stem (e.g., maize).',
        ],
        answerCheck: 'Dicot stem would show collenchymatous hypodermis and open bundles in a ring ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Mixing up exarch (root) and endarch (stem) xylem',
        whyItHappens: 'Forgetting what "protoxylem" position refers to.',
        howToAvoid: 'EXarch = protoxylem toward EXterior (roots); ENDarch = protoxylem toward END/centre (stems).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-6-1',
        difficulty: 'basic',
        question: 'Why are vascular bundles in a dicot stem described as "open", whereas in a monocot stem they are "closed"?',
        hint: 'Check presence of cambium between xylem and phloem.',
        solution: 'Dicot stem bundles contain vascular cambium capable of forming secondary tissues ("open"); monocot bundles lack cambium ("closed").',
      },
      {
        id: 'pq-11-bio-6-2',
        difficulty: 'intermediate',
        question: 'State the location and function of bulliform cells in monocot leaves like grasses.',
        hint: 'Large empty epidermal cells on upper surface.',
        solution: 'Large, empty colourless upper-epidermal cells along veins that become flaccid under water stress, causing leaves to curl inward and reduce transpiration.',
      },
      {
        id: 'pq-11-bio-6-3',
        difficulty: 'challenging',
        question: 'How would you anatomically tell a dicot root TS apart from a monocot root TS?',
        hint: 'Compare number of xylem bundles and pith size.',
        solution: 'Dicot roots usually have 2–4 (tetrarch) xylem/phloem patches, a small/inconspicuous pith, and undergo secondary growth; monocot roots are polyarch (>6 xylem bundles) with a large well-developed pith.',
      },
    ],
    recap: ['Can I distinguish exarch vs endarch, open vs closed bundles, and dicot vs monocot TS slides?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 6 plant anatomy', status: 'verified-core' },
  },

  '11:biology:structural organisation in animals': {
    topicTitle: 'Animal Tissues & Organ-System Morphology of Frog (Rana tigrina)',
    duration: '22 mins',
    description: 'Review animal tissues and trace the external features, digestive, respiratory (cutaneous/pulmonary), circulatory, nervous, and reproductive anatomy of the frog.',
    objectives: [
      'Identify structural features of epithelial, connective, muscular, and neural tissues.',
      'Explain cutaneous, buccal, and pulmonary respiration in frogs across water, land, and hibernation.',
      'Describe the frog’s 3-chambered heart, nucleated RBCs, mesonephric kidneys, and sexual dimorphism.',
    ],
    prerequisites: ['Basic amphibian life cycle and four animal tissue categories.'],
    keyFormulasOrConcepts: [
      { label: 'Frog Respiration Modes', formulaOrRule: 'In water/hibernation: Cutaneous (skin) | On land: Buccal + Pulmonary (lungs) + Skin' },
      { label: 'Frog Circulation & Excretion', formulaOrRule: '3-chambered heart (2 atria, 1 ventricle) | Ureotelic (urea) | Nucleated oval RBCs' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Frog Anatomy Highlights',
        content: [
          'Male frogs are distinguished externally by sound-producing vocal sacs on the throat and a copulatory pad on the first digit of the forelimbs.',
          'Frogs are poikilotherms (cold-blooded) showing summer sleep (aestivation) and winter sleep (hibernation) inside damp burrows where moist skin serves for gas exchange.',
          'Both kidneys drain via ureters into a common chamber (cloaca); in male frogs, the ureters act as urinogenital ducts carrying both urine and sperm.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Comparing Circulation in Frog vs Human',
        problem: 'Explain why mixed oxygenated and deoxygenated blood reaches body tissues in a frog.',
        steps: [
          'Left atrium receives oxygenated blood from lungs/skin; right atrium receives deoxygenated blood from body via sinus venosus.',
          'Both atria empty into a SINGLE undivided ventricle, so partial mixing occurs before pumping through the conus arteriosus.',
        ],
        answerCheck: 'Matches incomplete double circulation of 3-chambered amphibian heart ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking frogs breathe through gills as adults',
        whyItHappens: 'Confusing tadpole larvae (which breathe with gills) with adult frogs.',
        howToAvoid: 'Adult Rana tigrina breathes through moist skin (cutaneous), buccal cavity, and lungs—never gills.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-7-1',
        difficulty: 'basic',
        question: 'What is the main nitrogenous waste excreted by an adult frog, and what is that mode called?',
        hint: 'Adult terrestrial/semi-aquatic amphibians excrete urea.',
        solution: 'Adult frogs excrete urea and are therefore ureotelic.',
      },
      {
        id: 'pq-11-bio-7-2',
        difficulty: 'intermediate',
        question: 'Name two external anatomical features that distinguish a male frog from a female frog.',
        hint: 'Look at throat and first forelimb finger.',
        solution: 'Male frogs possess (1) vocal sacs and (2) a copulatory pad on the first digit of the forelimbs, both absent in females.',
      },
      {
        id: 'pq-11-bio-7-3',
        difficulty: 'challenging',
        question: 'Why does a frog depend exclusively on cutaneous respiration during hibernation and aestivation?',
        hint: 'Heart rate and metabolic rate drop in burrows.',
        solution: 'Buried in damp soil with reduced metabolism, lungs are inactive and moist vascularised skin absorbs dissolved oxygen directly by diffusion.',
      },
    ],
    recap: ['Can I explain frog respiration modes, 3-chambered circulation, and male vs female external traits?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 7 frog morphology/anatomy', status: 'verified-core' },
  },

  'top-11-bio-1-1': {
    topicTitle: 'Cell Theory, Prokaryotic vs Eukaryotic Ultrastructure & Organelles',
    duration: '26 mins',
    description: 'Examine the Fluid Mosaic plasma membrane model, endomembrane system, double-membrane mitochondria/plastids, 70S vs 80S ribosomes, cytoskeleton, and nucleus.',
    objectives: [
      'Apply Schleiden–Schwann–Virchow cell theory and contrast prokaryotic vs eukaryotic cells.',
      'Explain the Singer–Nicolson Fluid Mosaic Model and active vs passive membrane transport.',
      'Map structure to function across ER, Golgi, lysosomes, mitochondria, chloroplasts, ribosomes, cilia, and chromosomes.',
    ],
    prerequisites: ['Basic light-microscope cell parts from Class 8–9.'],
    keyFormulasOrConcepts: [
      { label: 'Endomembrane System', formulaOrRule: 'ER → Golgi apparatus → Lysosomes → Vacuoles (coordinated membrane traffic)' },
      { label: 'Ribosome Types', formulaOrRule: 'Prokaryotes & Mitochondria/Chloroplasts: 70S (50S+30S) | Eukaryote cytoplasm: 80S (60S+40S)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Fluid Mosaic Model & Semi-Autonomous Organelles',
        content: [
          'Singer & Nicolson (1972): plasma membrane is a fluid phospholipid bilayer with peripheral and integral proteins showing lateral movement (fluidity allows endocytosis, secretion, growth).',
          'Mitochondria and chloroplasts both possess double membranes, circular DNA, and 70S ribosomes—enabling semi-autonomous protein synthesis.',
          'Chromosomes are classified by centromere position into metacentric (middle), submetacentric (slightly off-centre), acrocentric (near one end), and telocentric (terminal).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracing Secretory Protein Synthesis Through the Endomembrane System',
        problem: 'Trace the intracellular path of a digestive enzyme secreted by a pancreatic cell.',
        steps: [
          'Synthesised on ribosomes attached to Rough Endoplasmic Reticulum (RER) and enters ER lumen.',
          'Packaged into transport vesicles fusing with cis face of Golgi apparatus for modification/glycosylation.',
          'Pinched off from trans face of Golgi as secretory vesicles that fuse with the plasma membrane (exocytosis).',
        ],
        answerCheck: 'Follows RER → cis-Golgi → trans-Golgi → plasma membrane ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Adding Svedberg subunits arithmetically (50S + 30S = 80S)',
        whyItHappens: 'Treating Svedberg sedimentation coefficients like masses.',
        howToAvoid: 'Remember 50S + 30S form a 70S ribosome and 60S + 40S form an 80S ribosome (S depends on shape + density, not additive mass).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-8-1',
        difficulty: 'basic',
        question: 'Which two eukaryotic organelles are semi-autonomous and contain 70S ribosomes and circular DNA?',
        hint: 'Site of ATP synthesis and site of photosynthesis.',
        solution: 'Mitochondria and chloroplasts (plastids).',
      },
      {
        id: 'pq-11-bio-8-2',
        difficulty: 'intermediate',
        question: 'Distinguish RER from SER by structure and primary biosynthetic role.',
        hint: 'Look at ribosome attachment.',
        solution: 'RER bears ribosomes and synthesises proteins; SER lacks ribosomes and synthesises lipids and steroid hormones.',
      },
      {
        id: 'pq-11-bio-8-3',
        difficulty: 'challenging',
        question: 'Why are mitochondria and chloroplasts NOT grouped under the endomembrane system even though they are membrane-bound?',
        hint: 'Check functional coordination via vesicles.',
        solution: 'Their functions are not coordinated with the ER–Golgi–lysosome–vacuole vesicle trafficking network; they operate independently in energy conversion.',
      },
    ],
    recap: ['Can I describe the Fluid Mosaic Model, endomembrane flow, 70S vs 80S ribosomes, and centromere types?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 8 cell unit of life', status: 'verified-core' },
  },

  '11:biology:biomolecules': {
    topicTitle: 'Carbohydrates, Proteins, Nucleic Acids & Enzyme Kinetics',
    duration: '26 mins',
    description: 'Distinguish monosaccharides, zwitterion amino acids, four levels of protein structure, DNA/RNA nucleotides, and enzyme inhibition/temperature/pH curves.',
    objectives: [
      'Identify bonds in polymers: glycosidic (polysaccharides), peptide (proteins), phosphodiester (nucleic acids).',
      'Explain primary, secondary, tertiary, and quaternary protein structures.',
      'Analyse enzyme mechanism (lowering activation energy E_a), Michaelis constant K_m, and competitive inhibition.',
    ],
    prerequisites: ['Basic organic functional groups (−NH₂, −COOH, −OH).'],
    keyFormulasOrConcepts: [
      { label: 'Polymer Bonds', formulaOrRule: 'Polysaccharide: Glycosidic | Protein: Peptide (−CO−NH−) | DNA/RNA: Phosphodiester + Hydrogen (base pairs)' },
      { label: 'Enzymes', formulaOrRule: 'Lower activation energy E_a without altering equilibrium ΔG; K_m = substrate conc. at ½ V_max' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Amino Acids, Protein Structure & Competitive Inhibition',
        content: [
          'Amino acids carry both acidic −COOH and basic −NH₂ groups on the α-carbon, forming a dipolar zwitterion at physiological pH.',
          'Tertiary folding (stabilised by disulphide bridges, H-bonds, ionic and hydrophobic interactions) creates the active biological cleft of enzymes.',
          'A competitive inhibitor closely resembles the substrate structurally (e.g., malonate inhibiting succinate dehydrogenase), competing for the active site; increasing substrate concentration overcomes it (V_max unchanged, apparent K_m increases).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Enzyme Denaturation vs Low-Temperature Inactivation',
        problem: 'Compare what happens to an enzyme heated to 80 °C versus cooled to 2 °C.',
        steps: [
          'At 2 °C, thermal kinetic energy drops, temporarily slowing collisions—the enzyme preserves its tertiary structure and regains activity when warmed.',
          'At 80 °C, heat breaks non-covalent bonds holding the 3D active site, permanently denaturing the protein.',
        ],
        answerCheck: 'Low temp = reversible inactivation; high temp = irreversible denaturation ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Claiming enzymes make endothermic reactions exothermic or change equilibrium constant',
        whyItHappens: 'Misunderstanding lowering of activation barrier.',
        howToAvoid: 'Enzymes only lower activation energy E_a equally for forward and reverse paths, speeding attainment of the SAME equilibrium.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-9-1',
        difficulty: 'basic',
        question: 'Name the bond joining adjacent glucose units in starch and adjacent amino acids in a polypeptide.',
        hint: 'Glyco... and pep...',
        solution: 'Glycosidic bond in starch; peptide bond in polypeptides.',
      },
      {
        id: 'pq-11-bio-9-2',
        difficulty: 'intermediate',
        question: 'Distinguish between a nucleoside and a nucleotide chemically.',
        hint: 'Which one carries a phosphate group?',
        solution: 'Nucleoside = Nitrogenous base + Pentose sugar; Nucleotide = Nitrogenous base + Pentose sugar + Phosphate group.',
      },
      {
        id: 'pq-11-bio-9-3',
        difficulty: 'challenging',
        question: 'Explain why increasing substrate concentration reverses competitive inhibition but cannot reverse non-competitive heavy-metal poisoning.',
        hint: 'Check whether inhibitor binds the active site.',
        solution: 'Competitive inhibitors compete directly at the active site so excess substrate outcompetes them; non-competitive inhibitors distort enzyme conformation from another site/covalently.',
      },
    ],
    recap: ['Can I name all three polymer linkages, distinguish nucleoside vs nucleotide, and explain K_m and inhibition?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 9 biomolecules', status: 'verified-core' },
  },

  '11:biology:cell cycle and cell division': {
    topicTitle: 'Interphase (G₁, S, G₂), Mitosis & Meiosis I/II',
    duration: '26 mins',
    description: 'Track chromosome number (n/2n) and DNA content (2C/4C) through interphase, distinguish mitosis vs meiosis, and map all five substages of Prophase I.',
    objectives: [
      'Track DNA replication in S phase (2C → 4C while chromosome number 2n stays constant).',
      'Describe prophase, metaphase, anaphase, and telophase of mitosis cleanly.',
      'Order the five substages of Prophase I (Leptotene → Zygotene → Pachytene → Diplotene → Diakinesis) and explain crossing over.',
    ],
    prerequisites: ['Structure of duplicated sister chromatids and homologous chromosomes.'],
    keyFormulasOrConcepts: [
      { label: 'S-Phase Rule', formulaOrRule: 'DNA doubles (2C → 4C), centrioles duplicate (animal cells), chromosome number 2n UNCHANGED' },
      { label: 'Prophase I (L-Z-P-D-D)', formulaOrRule: 'Leptotene (condense) → Zygotene (synapsis) → Pachytene (crossing over) → Diplotene (chiasmata) → Diakinesis (terminalisation)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Chromosome Count vs DNA Content & Mitosis vs Meiosis Anaphase',
        content: [
          'If a diploid cell has 2n = 16 chromosomes and 2C DNA at G₁, after S-phase it still has 2n = 16 chromosomes (each now having two sister chromatids) and 4C DNA!',
          'Key difference in Anaphase: Mitosis and Meiosis II separate SISTER CHROMATIDS (centromeres split). Meiosis Anaphase I separates HOMOLOGOUS CHROMOSOMES (centromeres DO NOT split, halving 2n → n).',
          'Crossing over (genetic recombination) takes place between non-sister chromatids of homologous chromosomes during Pachytene, catalysed by recombinase.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracking 2n and C Values Across Meiosis',
        problem: 'A diploid cell has 2n = 24 chromosomes and 2C = 10 pg DNA at G₁. Find chromosome number and DNA content after (a) S phase, (b) Meiosis I, and (c) Meiosis II.',
        steps: [
          '(a) After S phase: DNA doubles to 20 pg (4C), chromosome number stays 24.',
          '(b) After Meiosis I: homologs separate, so each daughter cell has n = 12 chromosomes and 10 pg DNA (2C).',
          '(c) After Meiosis II: sister chromatids separate, so each gamete has n = 12 chromosomes and 5 pg DNA (1C).',
        ],
        answerCheck: 'Gametes end with half chromosomes (12) and half original G₁ DNA (5 pg) ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Doubling chromosome number after S phase',
        whyItHappens: 'Confusing sister chromatids joined at one centromere with two separate chromosomes.',
        howToAvoid: 'Count centromeres for chromosome number: S phase doubles chromatids/DNA (2C → 4C), NOT centromeres!',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-10-1',
        difficulty: 'basic',
        question: 'During which phase of the cell cycle does DNA replication occur, and does chromosome number change?',
        hint: 'Synthesis phase.',
        solution: 'S phase (synthesis phase) of interphase; DNA doubles (2C → 4C) while chromosome number stays unchanged.',
      },
      {
        id: 'pq-11-bio-10-2',
        difficulty: 'intermediate',
        question: 'Name the specific substage of Prophase I in which synapsis occurs and the substage in which crossing over occurs.',
        hint: 'Steps 2 and 3 of L-Z-P-D-D.',
        solution: 'Synapsis (pairing of homologs): Zygotene. Crossing over: Pachytene.',
      },
      {
        id: 'pq-11-bio-10-3',
        difficulty: 'challenging',
        question: 'How many meiotic divisions are required to produce 100 functional pollen grains (microspores) in a flowering plant?',
        hint: 'Each meiosis produces 4 microspores.',
        solution: '100 / 4 = 25 meiotic divisions.',
      },
    ],
    recap: ['Can I track n and C values across S phase and Meiosis I/II, and recite L-Z-P-D-D events?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 10 cell cycle', status: 'verified-core' },
  },

  '11:biology:photosynthesis in higher plants': {
    topicTitle: 'Light Reactions (Z-Scheme), Chemiosmosis, Calvin Cycle (C₃) & C₄ Pathway',
    duration: '28 mins',
    description: 'Trace non-cyclic vs cyclic photophosphorylation, chemiosmotic ATP synthesis, Calvin cycle fixation/reduction/regeneration, photorespiration, and Kranz C₄ anatomy.',
    objectives: [
      'Compare PS II (P680) and PS I (P700), photolysis of water, and cyclic vs non-cyclic electron flow.',
      'Calculate ATP and NADPH cost of the Calvin cycle (3 ATP + 2 NADPH per CO₂; 18 ATP + 12 NADPH per glucose).',
      'Explain why C₄ plants (Kranz anatomy, PEPcase) avoid photorespiration while C₃ plants suffer RuBisCO oxygenase loss.',
    ],
    prerequisites: ['Chloroplast thylakoid vs stroma organisation and redox carriers.'],
    keyFormulasOrConcepts: [
      { label: 'Calvin Cycle (per CO₂)', formulaOrRule: '3 ATP + 2 NADPH  ⇒  Per glucose (6 CO₂): 18 ATP + 12 NADPH' },
      { label: 'First Stable Products', formulaOrRule: 'C₃ pathway: 3-PGA (3C) via RuBisCO  |  C₄ pathway: OAA (4C) via PEPcase' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Light Reactions vs Dark (Biosynthetic) Reactions & C₄ Advantage',
        content: [
          'Light reactions occur in thylakoid membranes generating ATP, NADPH, and O₂ (from H₂O splitting at PS II). Cyclic photophosphorylation uses ONLY PS I and stroma lamellae to make ATP without NADPH or O₂.',
          'Chemiosmosis: H⁺ protons accumulate inside the THYLAKOID LUMEN (opposite to mitochondrial intermembrane space!) and flow out through CF₀–CF₁ ATP synthase into the stroma.',
          'In C₄ plants (maize, sugarcane, sorghum), mesophyll cells fix CO₂ via PEPcase (zero oxygenase activity!) and pump 4-carbon malate/aspartate to bundle-sheath cells, concentrating CO₂ around RuBisCO and eliminating photorespiration.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Counting Light-Reaction Reductant & ATP for 1 Sucrose vs 1 Glucose',
        problem: 'How many turns of the Calvin cycle, ATP molecules, and NADPH molecules are needed to synthesise 1 molecule of glucose (C₆H₁₂O₆)?',
        steps: [
          '1 glucose contains 6 carbons → requires 6 turns of Calvin cycle fixing 6 CO₂.',
          'Each CO₂ requires 3 ATP (2 in reduction, 1 in RuBP regeneration) and 2 NADPH (reduction).',
          'Totals: 6 × 3 = 18 ATP and 6 × 2 = 12 NADPH.',
        ],
        answerCheck: 'Matches overall balanced photosynthetic reduction of 6 CO₂ ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking dark reactions happen only at night',
        whyItHappens: 'Literal reading of the outdated label "dark reaction".',
        howToAvoid: 'Biosynthetic (Calvin) reactions require ATP and NADPH made by light reactions, so they normally run in daylight.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-11-1',
        difficulty: 'basic',
        question: 'Where do the light reaction and the Calvin cycle take place inside a chloroplast?',
        hint: 'Compare membranes vs fluid matrix.',
        solution: 'Light reaction occurs on thylakoid/grana membranes; Calvin cycle occurs in the stroma.',
      },
      {
        id: 'pq-11-bio-11-2',
        difficulty: 'intermediate',
        question: 'Why does cyclic photophosphorylation produce ATP without forming NADPH or evolving O₂?',
        hint: 'PS II and ferredoxin-NADP⁺ reductase involvement.',
        solution: 'Cyclic flow involves only PS I returning electrons through cytochrome b₆f back to P700; PS II (water splitting) is absent and electrons do not pass to NADP⁺.',
      },
      {
        id: 'pq-11-bio-11-3',
        difficulty: 'challenging',
        question: 'Explain why C₄ plants are more productive than C₃ plants under hot, bright tropical conditions.',
        hint: 'Relate temperature to RuBisCO oxygenase photorespiration vs Kranz anatomy.',
        solution: 'In C₃ plants, heat increases RuBisCO’s oxygenase activity (wasteful photorespiration). C₄ plants use PEPcase in mesophyll cells and Kranz bundle-sheath CO₂ concentration to suppress photorespiration completely.',
      },
    ],
    recap: ['Can I compare cyclic vs non-cyclic ATP/NADPH output, compute 18 ATP/12 NADPH, and explain Kranz C₄ anatomy?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 11 photosynthesis', status: 'verified-core' },
  },

  '11:biology:respiration in plants': {
    topicTitle: 'Glycolysis, Fermentation, Krebs Cycle, ETS & Respiratory Quotient',
    duration: '26 mins',
    description: 'Trace cytoplasmic glycolysis, anaerobic fermentation, mitochondrial pyruvate link, TCA/Krebs cycle, oxidative phosphorylation (ETS), and RQ calculations.',
    objectives: [
      'Track net ATP and NADH yields of glycolysis (EMP pathway) and pyruvate oxidation.',
      'List all NADH + H⁺, FADH₂, and GTP/ATP outputs of the TCA (Krebs) cycle and ETS complexes.',
      'Calculate Respiratory Quotient (RQ = CO₂ evolved / O₂ consumed) for carbohydrates, fats, proteins, and organic acids.',
    ],
    prerequisites: ['Mitochondrial structure (matrix vs inner membrane) and NAD⁺/FAD coenzymes.'],
    keyFormulasOrConcepts: [
      { label: 'Glycolysis Net Yield (per glucose)', formulaOrRule: '2 Pyruvate + 2 ATP (net) + 2 NADH + H⁺   (in cytoplasm; O₂-independent)' },
      { label: 'Krebs Cycle (per glucose = 2 turns)', formulaOrRule: '6 NADH + H⁺ + 2 FADH₂ + 2 ATP/GTP + 4 CO₂   (in mitochondrial matrix)' },
      { label: 'Respiratory Quotient', formulaOrRule: 'RQ = (Volume of CO₂ evolved)/(Volume of O₂ consumed)  [Carbs = 1 | Fats ≈ 0.7 | Proteins ≈ 0.9]' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Pathway Locations, Oxygen Role & Amphibolic Nature',
        content: [
          'Oxygen acts ONLY at the very last step of the Electron Transport System (Complex IV, cytochrome c oxidase) as the terminal electron/proton acceptor forming H₂O—yet without O₂, NADH/FADH₂ cannot re-oxidise and the entire aerobic cascade stalls.',
          'Net aerobic yield per glucose: NCERT highlights 38 ATP (classic calculation taking 1 NADH = 3 ATP, 1 FADH₂ = 2 ATP; modern proton-pumping stoichiometry yields ~30–32 ATP; note the distinction clearly).',
          'Respiration is an AMPHIBOLIC pathway (both catabolic breakdown and anabolic precursor supply, e.g., acetyl-CoA for fatty acids, α-ketoglutarate for amino acids).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Calculating RQ of Tripalmitin (Fatty Acid Triglyceride)',
        problem: 'For 2 C₅₁H₉₈O₆ + 145 O₂ → 102 CO₂ + 98 H₂O + energy, calculate the Respiratory Quotient (RQ).',
        steps: [
          'RQ = CO₂ evolved / O₂ consumed = 102 / 145.',
          '102 / 145 ≈ 0.703 ≈ 0.7.',
        ],
        answerCheck: 'Fats are O-poor so they require more O₂ per carbon oxidised, giving RQ ≈ 0.7 < 1 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Placing glycolysis inside mitochondria',
        whyItHappens: 'Grouping all respiration steps together.',
        howToAvoid: 'Glycolysis happens in the CYTOPLASM in every living cell (aerobic and anaerobic); Link, Krebs, and ETS occur inside mitochondria.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-12-1',
        difficulty: 'basic',
        question: 'Where do glycolysis, the Krebs cycle, and the Electron Transport System take place respectively in a eukaryotic cell?',
        hint: 'Cytosol, matrix, cristae.',
        solution: 'Glycolysis: cytoplasm; Krebs cycle: mitochondrial matrix; ETS: inner mitochondrial membrane.',
      },
      {
        id: 'pq-11-bio-12-2',
        difficulty: 'intermediate',
        question: 'Contrast alcoholic fermentation in yeast with lactic acid fermentation in skeletal muscle.',
        hint: 'Does lactic acid fermentation release CO₂?',
        solution: 'Yeast converts pyruvate to ethanol + CO₂ (releases CO₂); muscle converts pyruvate directly to lactic acid via lactate dehydrogenase (no CO₂ evolved).',
      },
      {
        id: 'pq-11-bio-12-3',
        difficulty: 'challenging',
        question: 'Why is the Respiratory Quotient of succulent plants or germinating oilseeds different from 1.0?',
        hint: 'Oilseeds respire fats (H-rich, O-poor).',
        solution: 'Oilseeds metabolise fats requiring high O₂ relative to CO₂ evolved, giving RQ ≈ 0.7 (< 1); anaerobic respiration evolves CO₂ with zero O₂ uptake (RQ = ∞).',
      },
    ],
    recap: ['Can I locate each respiratory pathway, state terminal O₂ acceptor role, and calculate RQ?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 12 plant respiration', status: 'verified-core' },
  },

  '11:biology:plant growth and development': {
    topicTitle: 'Growth Curves & Five Major Plant Growth Regulators (PGRs)',
    duration: '22 mins',
    description: 'Distinguish arithmetic vs geometric growth, differentiation/dedifferentiation/redifferentiation, and physiological actions of Auxins, Gibberellins, Cytokinins, Ethylene, and ABA.',
    objectives: [
      'Model arithmetic (L_t = L₀ + rt) vs geometric (W₁ = W₀ e^{rt}) sigmoid growth curves.',
      'Differentiate growth promoters (Auxin, GA, Cytokinin) from inhibitors (ABA, largely Ethylene).',
      'Match each PGR to its agricultural/horticultural applications (apical dominance, bolting, anti-senescence, ripening, stress hormone).',
    ],
    prerequisites: ['Meristematic vs permanent plant tissues.'],
    keyFormulasOrConcepts: [
      { label: 'Growth Models', formulaOrRule: 'Arithmetic (linear): L_t = L₀ + rt  |  Geometric (exponential): W₁ = W₀ e^{rt}' },
      { label: '5 Classic PGRs', formulaOrRule: 'Auxin (apical dominance/rooting) | GA (bolting) | Cytokinin (cell division/Richmond–Lang) | Ethylene (ripening) | ABA (stomatal closure/dormancy)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Plasticity & Specific Actions of Plant Hormones',
        content: [
          'Plasticity (e.g., heterophylly in cotton, coriander, buttercup) is plants forming different structures in response to environment or life phase.',
          'Auxin (IAA, synthetic 2,4-D) causes apical dominance (removed by pruning/decapitation in tea hedges) and kills dicot weeds without harming monocot crops.',
          'Gibberellins promote internode elongation ("bolting" in cabbage/beet) and malting; Cytokinins delay leaf senescence; Ethylene (gaseous) hastens fruit ripening and triple response; ABA is the "stress hormone" closing stomata and inducing seed dormancy (antagonistic to GA).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Selecting the Right PGR for Horticultural Problems',
        problem: 'A farmer wants (a) faster ripening of stored bananas, (b) denser branching in a tea hedge, and (c) longer grape stalks. Which PGR/practice helps each?',
        steps: [
          '(a) Ripening gas: Ethephon (ethylene source).',
          '(b) Overcoming apical dominance: decapitate shoot tips (removes auxin source) or apply Cytokinin.',
          '(c) Elongating stalks/bolting: Gibberellic acid (GA₃).',
        ],
        answerCheck: 'Matches Ethylene ripening, Auxin apical dominance, and GA stem elongation ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing Cytokinin and Ethylene effects on leaf senescence',
        whyItHappens: 'Both influence leaf ageing, but in opposite directions.',
        howToAvoid: 'Cytokinins DELAY senescence (nutrient mobilisation); Ethylene ACCELERATES senescence and abscission.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-13-1',
        difficulty: 'basic',
        question: 'Which PGR is known as the "stress hormone" and why?',
        hint: 'Closes stomata during drought.',
        solution: 'Abscisic acid (ABA), because it stimulates stomatal closure during water stress and increases plant tolerance to adverse conditions.',
      },
      {
        id: 'pq-11-bio-13-2',
        difficulty: 'intermediate',
        question: 'Why does decapitating the shoot tip of a hedge plant make the hedge grow bushier?',
        hint: 'Link shoot apex to auxin suppression of lateral buds.',
        solution: 'Removing the apical bud removes the main auxin source suppressing axillary buds (apical dominance), allowing lateral buds to grow into branches.',
      },
      {
        id: 'pq-11-bio-13-3',
        difficulty: 'challenging',
        question: 'Define dedifferentiation and redifferentiation in plants with one example from secondary growth.',
        hint: 'Parenchyma regaining division to form cambium, then maturing into secondary xylem/phloem.',
        solution: 'Dedifferentiation: mature living cells regain division capacity (e.g., medullary ray parenchyma forming interfascicular cambium). Redifferentiation: cells produced by that cambium mature to lose division capacity and form secondary xylem/phloem or cork.',
      },
    ],
    recap: ['Can I distinguish the 5 PGRs, antagonistic GA vs ABA roles, and dedifferentiation vs redifferentiation?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 13 plant growth', status: 'verified-core' },
  },

  '11:biology:breathing and exchange of gases': {
    topicTitle: 'Mechanism of Breathing, Respiratory Volumes, Oxygen Curve & Gas Transport',
    duration: '26 mins',
    description: 'Explain negative-pressure inspiration/expiration, compute lung volumes and capacities, interpret the sigmoid oxygen–haemoglobin curve (Bohr effect), and trace CO₂ transport.',
    objectives: [
      'Explain diaphragm and external intercostal contraction during quiet inspiration vs passive expiration.',
      'Calculate Vital Capacity (VC) and Total Lung Capacity (TLC) from TV, IRV, ERV, and RV.',
      'Trace O₂ transport (oxyhaemoglobin + right/left Bohr shifts) and CO₂ transport (mainly bicarbonate via carbonic anhydrase).',
    ],
    prerequisites: ['Alveolar structure and Boyle’s Law (P ∝ 1/V).'],
    keyFormulasOrConcepts: [
      { label: 'Lung Capacities', formulaOrRule: 'VC = TV + IRV + ERV   |   TLC = VC + RV   |   FRC = ERV + RV' },
      { label: 'CO₂ Transport Modes', formulaOrRule: '~70% as HCO₃⁻  |  ~20–25% carbaminohaemoglobin  |  ~7% dissolved in plasma' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Partial Pressures & Oxygen–Haemoglobin Dissociation Shifts',
        content: [
          'Partial pressure gradients drive diffusion: Alveoli pO₂ = 104 mmHg → Blood 40 mmHg; Alveoli pCO₂ = 40 mmHg ← Blood 45 mmHg.',
          'The sigmoid O₂–Hb dissociation curve shifts RIGHT (easier O₂ unloading to active tissues) when pCO₂ rises, H⁺ rises (lower pH), temperature rises, or 2,3-BPG rises—known as the Bohr effect.',
          'At tissues, carbonic anhydrase inside RBCs rapidly converts CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻; HCO₃⁻ diffuses out into plasma in exchange for Cl⁻ (chloride shift / Hamburger phenomenon).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Computing Respiratory Capacities from Spirometry Data',
        problem: 'If Tidal Volume (TV) = 500 mL, IRV = 2500 mL, ERV = 1000 mL, and RV = 1200 mL, compute Inspiratory Capacity (IC), Vital Capacity (VC), and Total Lung Capacity (TLC).',
        steps: [
          'IC = TV + IRV = 500 + 2500 = 3000 mL.',
          'VC = TV + IRV + ERV = 500 + 2500 + 1000 = 4000 mL.',
          'TLC = VC + RV = 4000 + 1200 = 5200 mL.',
        ],
        answerCheck: 'FRC = ERV + RV = 2200 mL; IC + FRC = 3000 + 2200 = 5200 mL = TLC ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assuming most CO₂ is carried as carboxyhaemoglobin or carbaminohaemoglobin',
        whyItHappens: 'Mixing up carbon monoxide poisoning (carboxyhaemoglobin) with CO₂ transport.',
        howToAvoid: 'About 70% of CO₂ travels as plasma BICARBONATE (HCO₃⁻); only ~20–25% binds Hb as carbaminohaemoglobin.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-14-1',
        difficulty: 'basic',
        question: 'Which muscles contract during normal quiet inspiration, and how does intrapulmonary pressure change?',
        hint: 'Diaphragm flattens and ribs lift outward.',
        solution: 'Diaphragm and external intercostal muscles contract, increasing thoracic volume and dropping intrapulmonary pressure below atmospheric pressure so air flows in.',
      },
      {
        id: 'pq-11-bio-14-2',
        difficulty: 'intermediate',
        question: 'List three conditions in exercising skeletal muscle that shift the O₂–haemoglobin dissociation curve to the right.',
        hint: 'Think pCO₂, acidity, temperature.',
        solution: 'High pCO₂, low pH (high H⁺), and elevated temperature shift the curve right, promoting O₂ release to muscle.',
      },
      {
        id: 'pq-11-bio-14-3',
        difficulty: 'challenging',
        question: 'What prevents a person from voluntarily suffocating themselves by holding their breath indefinitely?',
        hint: 'Chemosensitive rhythm centres.',
        solution: 'Rising arterial pCO₂ and H⁺ strongly stimulate medullary chemosensitive areas and the respiratory rhythm centre, overriding voluntary control to force inhalation.',
      },
    ],
    recap: ['Can I compute VC/TLC/FRC, explain negative-pressure breathing, and trace Bohr shifts & bicarbonate transport?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 14 breathing and gases', status: 'verified-core' },
  },

  '11:biology:body fluids and circulation': {
    topicTitle: 'Blood Groups, Coagulation, Cardiac Cycle, ECG & Double Circulation',
    duration: '26 mins',
    description: 'Determine ABO/Rh blood compatibility, trace clotting cascades, follow electrical conduction (SA → AV → His → Purkinje), read P-QRS-T ECG waves, and compute cardiac output.',
    objectives: [
      'Determine ABO & Rh compatibility (including erythroblastosis foetalis prevention).',
      'Trace the 0.8 s cardiac cycle (atrial systole, ventricular systole, joint diastole) and origins of Lub/Dub sounds.',
      'Interpret ECG waves (P, QRS, T) and calculate Cardiac Output = Stroke Volume × Heart Rate.',
    ],
    prerequisites: ['Basic four-chambered heart anatomy.'],
    keyFormulasOrConcepts: [
      { label: 'Cardiac Output', formulaOrRule: 'CO = Stroke Volume × Heart Rate ≈ 70 mL × 72/min ≈ 5040 mL/min (~5 L/min)' },
      { label: 'ECG Waves', formulaOrRule: 'P: atrial depolarisation | QRS: ventricular depolarisation | T: ventricular repolarisation' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Conduction Pathway, Heart Sounds & Rh Incompatibility',
        content: [
          'Pacemaker SA node (right atrium upper corner, ~70–75 impulses/min) triggers atrial contraction → AV node delays slightly → Bundle of His → Purkinje fibres excite ventricles from apex upward.',
          'First heart sound ("Lub") = closure of AV (tricuspid/bicuspid) valves at ventricular systole onset; second heart sound ("Dub") = closure of semilunar valves at ventricular diastole onset.',
          'Erythroblastosis foetalis occurs when an Rh⁻ mother carries a second Rh⁺ foetus after anti-Rh antibodies form during first delivery; prevented by giving anti-Rh immunoglobulin (RhoGAM) immediately after first delivery.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Cardiac Output & Interpreting ECG Changes',
        problem: 'During exercise, an athlete’s heart rate rises to 150 beats/min and stroke volume increases to 100 mL. Find the cardiac output in L/min.',
        steps: [
          'Cardiac Output = 100 mL/beat × 150 beats/min = 15,000 mL/min.',
          'Divide by 1000: 15 L/min (triple the resting ~5 L/min!).',
        ],
        answerCheck: '100 × 150 / 1000 = 15.0 L/min ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking P wave or QRS represents physical muscle contraction itself',
        whyItHappens: 'Ignoring that ECG measures ELECTRICAL events preceding contraction.',
        howToAvoid: 'P, QRS, and T represent electrical DEPOLARISATION / REPOLARISATION that trigger (or end) systole.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-15-1',
        difficulty: 'basic',
        question: 'Which blood group is the universal donor for packed red cells, and why? Which is the universal recipient?',
        hint: 'Check surface antigens A and B on RBCs vs plasma antibodies.',
        solution: 'O⁻ (lacks A, B, and Rh surface antigens) is universal RBC donor; AB⁺ (lacks anti-A, anti-B, and anti-Rh antibodies) is universal recipient.',
      },
      {
        id: 'pq-11-bio-15-2',
        difficulty: 'intermediate',
        question: 'State the exact valve closures responsible for the "Lub" and "Dub" heart sounds.',
        hint: 'First = AV valves; Second = semilunar valves.',
        solution: '"Lub" (S1) is caused by closure of tricuspid and bicuspid (AV) valves; "Dub" (S2) is caused by closure of aortic and pulmonary semilunar valves.',
      },
      {
        id: 'pq-11-bio-15-3',
        difficulty: 'challenging',
        question: 'How does the hepatic portal system differ from normal systemic circulation in human blood flow?',
        hint: 'Two capillary beds in series.',
        solution: 'The hepatic portal vein carries nutrient-rich venous blood directly from gastrointestinal capillaries to liver sinusoids (second capillary bed) before joining the inferior vena cava, allowing nutrient processing and detoxification.',
      },
    ],
    recap: ['Can I interpret P-QRS-T waves, link Lub/Dub to valve closures, and calculate cardiac output?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 15 body fluids and circulation', status: 'verified-core' },
  },

  '11:biology:excretory products and their elimination': {
    topicTitle: 'Nephron Structure, Urine Formation, Counter-Current & RAAS',
    duration: '26 mins',
    description: 'Contrast ammonotelic/ureotelic/uricotelic excretion, trace glomerular filtration, tubular reabsorption/secretion, Henle loop counter-current concentration, and ADH/RAAS regulation.',
    objectives: [
      'Compare ammonia, urea, and uric acid excretion in terms of toxicity and water cost.',
      'Explain GFR (~125 mL/min = 180 L/day) and specific roles of PCT, Loop of Henle, DCT, and Collecting Duct.',
      'Explain how ADH, ANF, and the renin–angiotensin–aldosterone system (RAAS) regulate blood pressure and osmolarity.',
    ],
    prerequisites: ['Osmosis, active transport, and basic blood pressure concepts.'],
    keyFormulasOrConcepts: [
      { label: 'Glomerular Filtration Rate', formulaOrRule: 'GFR ≈ 125 mL/min ≈ 180 L/day (~99% reabsorbed → ~1.5 L urine/day)' },
      { label: 'Hormone Antagonism', formulaOrRule: 'ADH + RAAS (juxtaglomerular apparatus) raise BP/volume | ANF (heart atria) lowers BP' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Counter-Current Mechanism & Nephron Segment Permeability',
        content: [
          'Descending limb of Loop of Henle is permeable to WATER but nearly impermeable to electrolytes → filtrate concentrates as it descends (~300 → 1200 mOsmol/L).',
          'Ascending limb is IMPERMEABLE to water but actively/passively transports NaCl outward → filtrate becomes dilute again while building high medullary interstitial osmolarity.',
          'Final concentration depends on ADH (vasopressin) inserting aquaporins in the DCT and collecting duct so water leaves passively into the hyperosmotic medulla.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracing RAAS Response to Low Blood Volume',
        problem: 'After severe dehydration lowers glomerular blood flow, trace how the Juxtaglomerular Apparatus (JGA) restores GFR.',
        steps: [
          'JG cells release Renin → converts plasma angiotensinogen to Angiotensin I → ACE converts it to Angiotensin II.',
          'Angiotensin II constricts arterioles (raising GFR) and stimulates the adrenal cortex to secrete Aldosterone.',
          'Aldosterone promotes Na⁺ and water reabsorption in the DCT and collecting duct, restoring blood volume and pressure.',
        ],
        answerCheck: 'When BP overshoots, atrial stretch releases ANF to vasodilate and inhibit renin ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Reversing water vs salt permeability in the Loop of Henle',
        whyItHappens: 'Forgetting which limb concentrates vs dilutes filtrate.',
        howToAvoid: 'Descending = H₂O out (concentrates filtrate); Ascending = NaCl out, H₂O blocked (dilutes filtrate).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-16-1',
        difficulty: 'basic',
        question: 'Order ammonia, urea, and uric acid from MOST toxic (needing most water) to LEAST toxic (needing least water).',
        hint: 'Fish → Mammals → Birds/Reptiles.',
        solution: 'Ammonia (most toxic, aquatic fish) > Urea (moderate, mammals) > Uric acid (least toxic paste, birds/reptiles/insects).',
      },
      {
        id: 'pq-11-bio-16-2',
        difficulty: 'intermediate',
        question: 'How does PCT (Proximal Convoluted Tubule) maximise reabsorption of glucose, amino acids, and electrolytes?',
        hint: 'Microvilli brush border and mitochondria.',
        solution: 'PCT is lined by simple cuboidal brush-border epithelium (huge surface area) rich in mitochondria for active transport, reabsorbing ~70–80% of electrolytes/water and virtually 100% of glucose/amino acids.',
      },
      {
        id: 'pq-11-bio-16-3',
        difficulty: 'challenging',
        question: 'What happens to urine volume and osmolarity in a person with Diabetes Insipidus (deficient ADH secretion)?',
        hint: 'Collecting duct becomes impermeable to water.',
        solution: 'Without ADH, DCT and collecting duct cannot reabsorb water effectively → large volumes of very dilute urine (polyuria and intense thirst).',
      },
    ],
    recap: ['Can I distinguish nitrogenous wastes, Henle limb permeabilities, and RAAS vs ANF balance?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 16 excretion', status: 'verified-core' },
  },

  '11:biology:locomotion and movement': {
    topicTitle: 'Sarcomere Structure, Sliding Filament Theory & Human Skeleton',
    duration: '24 mins',
    description: 'Distinguish actin/myosin filaments and sarcomere bands, trace excitation–contraction sliding filament steps, and classify bones and synovial joints.',
    objectives: [
      'Draw/label the sarcomere (Z-lines, A-band, I-band, H-zone, M-line) and distinguish which bands shorten during contraction.',
      'Trace sliding filament contraction: Ca²⁺ → troponin → myosin ATPase cross-bridge cycling → relaxation.',
      'Summarise axial vs appendicular skeleton (206 bones) and joint types (fibrous, cartilaginous, synovial).',
    ],
    prerequisites: ['Muscular tissue types (skeletal, smooth, cardiac) and ATP hydrolysis.'],
    keyFormulasOrConcepts: [
      { label: 'Sarcomere Shrinkage Rule', formulaOrRule: 'Z-lines move closer → I-band & H-zone SHORTEN; A-band (myosin length) stays CONSTANT!' },
      { label: 'Human Skeleton (206 Bones)', formulaOrRule: 'Axial (80): skull, vertebral column, sternum, ribs | Appendicular (126): limbs + girdles' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Sliding Filament Steps & Key Joints',
        content: [
          'Action potential releases Ca²⁺ from sarcoplasmic reticulum → Ca²⁺ binds troponin-C on thin actin filaments → moves tropomyosin off myosin-binding sites.',
          'ATP-bound myosin head hydrolyses ATP (ADP + Pᵢ) to cock and bind actin (cross-bridge), pulls actin inward during the power stroke, and requires a FRESH ATP molecule to detach (lack of ATP causes rigor mortis).',
          'Synovial joint subtypes: ball-and-socket (shoulder/hip), hinge (knee/elbow), pivot (atlas–axis), gliding (carpals), saddle (thumb metacarpal–carpal).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracking Sarcomere Band Changes During Contraction',
        problem: 'During maximal skeletal muscle contraction, describe what happens to the widths of (a) the A-band, (b) the I-band, and (c) the H-zone.',
        steps: [
          'Filaments themselves do NOT shorten—thin actin slides over thick myosin.',
          '(a) A-band equals thick myosin filament length → UNCHANGED.',
          '(b) I-band (actin-only region) and (c) H-zone (central myosin-only gap) both SHORTEN or disappear as actin overlaps myosin.',
        ],
        answerCheck: 'Sarcomere (Z-line to Z-line) shortens while filament lengths stay fixed ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking actin or myosin filaments themselves shrink during contraction',
        whyItHappens: 'Forgetting the "sliding" principle.',
        howToAvoid: 'Only the overlap changes: A-band stays constant while I-band and H-zone shorten.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-17-1',
        difficulty: 'basic',
        question: 'Name the functional unit of contraction between two successive Z-lines, and state which ion triggers troponin shifting.',
        hint: 'Sarco... and divalent cation.',
        solution: 'Sarcomere; Calcium ions (Ca²⁺).',
      },
      {
        id: 'pq-11-bio-17-2',
        difficulty: 'intermediate',
        question: 'Why are the 11th and 12th pairs of human ribs called "floating ribs"?',
        hint: 'Check their anterior ventral connection.',
        solution: 'They attach dorsally to thoracic vertebrae but are NOT connected ventrally to the sternum or costal cartilage of higher ribs.',
      },
      {
        id: 'pq-11-bio-17-3',
        difficulty: 'challenging',
        question: 'Explain why red muscle fibres resist fatigue better than white muscle fibres during prolonged aerobic running.',
        hint: 'Compare myoglobin, mitochondria, and sarcoplasmic reticulum.',
        solution: 'Red fibres have abundant myoglobin (O₂ store) and numerous mitochondria supporting sustained aerobic ATP production, whereas white fibres rely mainly on anaerobic glycolysis and fatigue quickly.',
      },
    ],
    recap: ['Can I predict sarcomere band changes, trace Ca²⁺ + ATP cross-bridge cycling, and classify human joints?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 17 locomotion and movement', status: 'verified-core' },
  },

  '11:biology:neural control and coordination': {
    topicTitle: 'Neuron Action Potential, Synaptic Transmission & Brain Regions',
    duration: '26 mins',
    description: 'Explain resting potential (−70 mV), Na⁺/K⁺ action potential propagation, chemical vs electrical synapses, and functional divisions of the human brain.',
    objectives: [
      'Explain resting membrane polarity (Na⁺/K⁺ pump: 3 Na⁺ out, 2 K⁺ in) and depolarisation/repolarisation phases.',
      'Trace neurotransmitter release at a chemical synapse using Ca²⁺ influx.',
      'Assign functions to forebrain (cerebrum, thalamus, hypothalamus, limbic), midbrain, and hindbrain (pons, cerebellum, medulla).',
    ],
    prerequisites: ['Ion gradients across plasma membranes and reflex arc basics from Class 10.'],
    keyFormulasOrConcepts: [
      { label: 'Action Potential Phases', formulaOrRule: 'Resting (~−70 mV, polarised) → Depolarisation (Na⁺ in) → Repolarisation (K⁺ out) → Na⁺/K⁺ ATPase restores gradient' },
      { label: 'Brain Divisions', formulaOrRule: 'Cerebellum (posture/balance) | Medulla (breathing/heart rate) | Hypothalamus (temp, hunger, pituitary link)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Impulse Conduction & Chemical Synapses',
        content: [
          'In myelinated axons, voltage-gated channels cluster at Nodes of Ranvier, producing fast jumping conduction (saltatory conduction).',
          'At a chemical synapse, an arriving impulse opens voltage-gated Ca²⁺ channels in the axon terminal → synaptic vesicles fuse and release neurotransmitter (e.g., acetylcholine) into the synaptic cleft → binds postsynaptic receptors opening ion channels.',
          'Electrical synapses allow direct current flow via gap junctions (rare in humans, ultra-fast); chemical synapses provide unidirectional modulation.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Directionality at a Chemical Synapse',
        problem: 'Explain why a nerve impulse crosses a chemical synapse in ONE direction only.',
        steps: [
          'Neurotransmitter-filled synaptic vesicles exist ONLY in the presynaptic axon terminal, while specific receptor proteins exist ONLY on the postsynaptic membrane.',
        ],
        answerCheck: 'Receptors and vesicles reside on opposite sides of the cleft ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing which ion enters during depolarisation vs leaves during repolarisation',
        whyItHappens: 'Mixing up Na⁺ and K⁺ directions.',
        howToAvoid: 'Remember "Sodium Rushes IN to Depolarise; Potassium Exits to Repolarise".',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-18-1',
        difficulty: 'basic',
        question: 'Which part of the human brain controls body temperature, hunger, and thirst, and links nervous and endocrine systems?',
        hint: 'Floor of diencephalon right above the pituitary.',
        solution: 'Hypothalamus.',
      },
      {
        id: 'pq-11-bio-18-2',
        difficulty: 'intermediate',
        question: 'Contrast the role of the Na⁺/K⁺ pump at rest with voltage-gated Na⁺ channels during an action potential.',
        hint: 'Active pump builds gradients vs passive gated channels collapse/fire.',
        solution: 'At rest, the Na⁺/K⁺ pump actively transports 3 Na⁺ out and 2 K⁺ in using ATP to maintain polarisation; on threshold stimulus, voltage-gated Na⁺ channels open rapidly for passive Na⁺ influx (depolarisation).',
      },
      {
        id: 'pq-11-bio-18-3',
        difficulty: 'challenging',
        question: 'If a drug blocks voltage-gated Ca²⁺ channels specifically at presynaptic terminals, what happens to synaptic transmission?',
        hint: 'Vesicle exocytosis requires Ca²⁺ entry.',
        solution: 'Action potentials reach the presynaptic terminal normally, but without Ca²⁺ influx vesicles cannot fuse to release neurotransmitter, halting transmission to the next neuron.',
      },
    ],
    recap: ['Can I trace resting → depolarised → repolarised states, chemical synapse steps, and brain region roles?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 18 neural control', status: 'verified-core' },
  },

  '11:biology:chemical coordination and integration': {
    topicTitle: 'Human Endocrine Glands, Hormones, Feedback & Receptor Mechanisms',
    duration: '26 mins',
    description: 'Map hypothalamic–pituitary axes, thyroid, parathyroid, adrenal, pancreas, and gonadal hormones alongside peptide vs steroid receptor mechanisms.',
    objectives: [
      'Trace hypothalamus → anterior pituitary (tropic hormones) and posterior pituitary (oxytocin, ADH storage/release).',
      'List target organs, effects, and deficiency/excess disorders (diabetes, goitre, Cushing’s, acromegaly) of major glands.',
      'Distinguish membrane-receptor second-messenger action (peptide/catecholamines) from intracellular nuclear action (steroids/thyroid).',
    ],
    prerequisites: ['Homeostasis and negative feedback concepts.'],
    keyFormulasOrConcepts: [
      { label: 'Calcium & Sugar Pairs', formulaOrRule: 'Blood Ca²⁺: Calcitonin (↓) vs PTH (↑)  |  Blood glucose: Insulin (↓) vs Glucagon (↑)' },
      { label: 'Action Mechanisms', formulaOrRule: 'Water-soluble (insulin, FSH, adrenaline): cell-surface receptor + cAMP/Ca²⁺ | Lipid-soluble (cortisol, estrogen, T₄): intracellular nuclear receptor' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Pituitary Reality Check & Antagonistic Hormone Pairs',
        content: [
          'Posterior pituitary (neurohypophysis) does NOT synthesise oxytocin or ADH—both are made in hypothalamic neurons and transported axonally for storage and release.',
          'Insulin (β-cells of Islets of Langerhans) lowers blood glucose by promoting cellular uptake and glycogenesis; Glucagon (α-cells) raises blood glucose via glycogenolysis and gluconeogenesis.',
          'Adrenal medulla secretes emergency catecholamines (adrenaline/noradrenaline); adrenal cortex secretes glucocorticoids (cortisol), mineralocorticoids (aldosterone), and small amounts of sex corticoids.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Comparing Hormone Action Pathways',
        problem: 'Why does insulin require a cell-surface receptor and cAMP/second-messenger cascade, whereas cortisol enters the nucleus directly?',
        steps: [
          'Insulin is a water-soluble polypeptide unable to cross the hydrophobic phospholipid bilayer, so it binds extracellular receptors triggering intracellular second messengers.',
          'Cortisol is a lipid-soluble steroid that diffuses directly across the plasma membrane, binds cytoplasmic/nuclear receptors, and regulates gene transcription.',
        ],
        answerCheck: 'Solubility in lipid bilayer dictates receptor location ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Claiming the posterior pituitary synthesises oxytocin and vasopressin (ADH)',
        whyItHappens: 'Listing hormones released by the posterior lobe as its own products.',
        howToAvoid: 'Remember the hypothalamus synthesises oxytocin & ADH; the posterior pituitary only stores and releases them.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-11-bio-19-1',
        difficulty: 'basic',
        question: 'Name the antagonistic hormones regulating blood glucose levels and state which pancreatic islet cells secrete each.',
        hint: 'α-cells vs β-cells.',
        solution: 'Insulin (β-cells, lowers blood glucose) and Glucagon (α-cells, raises blood glucose).',
      },
      {
        id: 'pq-11-bio-19-2',
        difficulty: 'intermediate',
        question: 'Why does dietary iodine deficiency lead to enlargement of the thyroid gland (simple goitre)?',
        hint: 'Negative feedback via TRH and TSH.',
        solution: 'Low iodine reduces thyroxine (T₄/T₃) synthesis, removing negative feedback on the pituitary; persistently high TSH hyperstimulates thyroid tissue growth, causing goitre.',
      },
      {
        id: 'pq-11-bio-19-3',
        difficulty: 'challenging',
        question: 'Contrast the hormonal response of parathyroid hormone (PTH) and thyrocalcitonin (TCT) when blood calcium drops below normal.',
        hint: 'Hypercalcemic vs hypocalcemic hormone.',
        solution: 'Low blood Ca²⁺ triggers PTH release (raises Ca²⁺ via bone resorption, renal reabsorption, and intestinal absorption) while inhibiting TCT secretion.',
      },
    ],
    recap: ['Can I distinguish peptide vs steroid action, trace hypothalamic–pituitary control, and pair antagonistic hormones?'],
    verification: { source: 'NCERT Class 11 Biology Ch. 19 chemical coordination', status: 'verified-core' },
  },
};
