import type { ChapterLessonMap } from './types';

export const CLASS_8_SST_LESSONS: ChapterLessonMap = {
  '8:social-science:how, when and where': {
    topicTitle: 'Historical Periodisation, Colonial Archives & Unofficial Sources',
    duration: '16 mins',
    description: 'Question colonial period labels (Hindu–Muslim–British), explain why the British kept detailed surveys and records, and read beyond official files.',
    objectives: [
      'Critique James Mill’s 1817 religious periodisation of Indian history and compare Ancient–Medieval–Modern labels.',
      'Explain why colonial administrators preserved memos, police reports, and land/botanical surveys.',
      'Identify unofficial sources (diaries, autobiographies, newspapers, travellers’ accounts) needed to hear ordinary people’s voices.',
    ],
    prerequisites: ['Basic familiarity with timelines and historical evidence.'],
    keyFormulasOrConcepts: [
      { label: 'Colonial Bias in Periodisation', formulaOrRule: 'James Mill divided Indian history by rulers’ religion (Hindu, Muslim, British), ignoring diverse faiths and British exploitation.' },
      { label: 'Official vs Unofficial Sources', formulaOrRule: 'Archives record what officials thought; diaries, newspapers, and oral/folk accounts reveal ordinary citizens’ experiences.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Beyond Dates, Kings & Official Files',
        content: [
          'History is about change over time—not merely battles and coronation dates. James Mill’s "History of British India" (1817) stereotyped pre-British India as stagnant and intolerant; even "Ancient–Medieval–Modern" borrows from Europe where "modern" meant science and democracy, whereas India under British rule lacked equality and liberty ("colonial" period is more accurate).',
          'To rule effectively, the British mapped topography, census populations, crops, and castes—preserving official records in archives/museums. Yet official reports reflect state priorities, so historians cross-check diaries, autobiographies, and newspapers to recover everyday struggles.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Reading Official Police Reports Critically',
        problem: 'If a British police report calls a peasant protest a "riot by lawless troublemakers", how should a historian use it?',
        steps: [
          'Use the report for verifiable facts like date, location, and official response.',
          'Cross-check against local newspapers, petitions, or letters to understand the peasants’ actual grievances (such as high taxes or eviction).',
        ],
        answerCheck: 'Separates factual data from colonial bias using corroborating sources ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assuming official government surveys are 100% objective',
        whyItHappens: 'Trusting printed official tables uncritically.',
        howToAvoid: 'Ask WHO produced the record, WHY they collected it (taxation, policing), and WHOSE voices were left out.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-1-1',
        difficulty: 'basic',
        question: 'What was wrong with James Mill’s periodisation of Indian history into Hindu, Muslim, and British periods?',
        hint: 'Consider religious diversity and bias.',
        solution: 'It reduced entire eras to the religion of certain rulers—ignoring that people of many faiths always lived together—and falsely portrayed pre-British India as dark and backward.',
      },
      {
        id: 'pq-8-sst-1-2',
        difficulty: 'intermediate',
        question: 'Why did the British set up record rooms, archives, and extensive surveys across India?',
        hint: 'How do you govern and tax an unfamiliar country?',
        solution: 'They believed writing down every instruction, plan, and survey (mapping land, soils, crops, flora, and castes) helped administer and tax the territory efficiently.',
      },
      {
        id: 'pq-8-sst-1-3',
        difficulty: 'challenging',
        question: 'What can diaries, newspapers, and autobiographies tell historians that official colonial archives hide?',
        hint: 'Think of perspectives of women, tribals, workers, and reformers.',
        solution: 'Official records tell us what British officials worried about and wanted preserved, whereas diaries, novels, newspapers, and autobiographies reveal how ordinary men, women, reformers, and workers felt and protested.',
      },
    ],
    recap: ['Can I critique Mill’s periodisation and contrast official records with everyday sources?'],
    verification: { source: 'NCERT Class 8 History Ch. 1 core concepts', status: 'verified-core' },
  },

  '8:social-science:from trade to territory': {
    topicTitle: 'East India Company’s Rise: Plassey, Buxar & Annexations',
    duration: '20 mins',
    description: 'Trace how a British trading company turned into India’s territorial ruler through Plassey (1757), Buxar (1764), Subsidiary Alliance, and Doctrine of Lapse.',
    objectives: [
      'Explain how duty-free trade disputes sparked the Battles of Plassey (1757) and Buxar (1764) and won Bengal Diwani.',
      'Compare Wellesley’s Subsidiary Alliance and Dalhousie’s Doctrine of Lapse.',
      'Explain resistance by Mysore (Tipu Sultan), Marathas, Rani Channamma, and administrative/judicial reforms.',
    ],
    prerequisites: ['Mughal decline after Aurangzeb (1707).'],
    keyFormulasOrConcepts: [
      { label: 'Plassey (1757) & Buxar (1764)', formulaOrRule: 'Plassey: Robert Clive + Mir Jafar defeat Sirajuddaulah | Buxar: EIC wins Diwani (revenue rights) of Bengal (1765)' },
      { label: 'Annexation Tools', formulaOrRule: 'Subsidiary Alliance (pay for British troops or cede land) | Doctrine of Lapse (annex if ruler dies without natural male heir)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. From Traders to Rulers',
        content: [
          'Obtaining a royal charter (1600) for spice/cotton trade, the English East India Company fought European rivals and clashed with Bengal Nawabs over tax-free trade privileges (dastaks) and fortifying Calcutta. Mir Jafar’s betrayal handed Clive victory at Plassey (1757); Buxar (1764) made the Company Diwan of rich Bengal—ending the need to bring silver from Britain to buy Indian goods!',
          'Lord Wellesley’s Subsidiary Alliance forbade Indian rulers from keeping independent armies while charging them for Company troops; Lord Dalhousie’s Doctrine of Lapse annexed Satara, Sambalpur, Udaipur, Nagpur, and Jhansi; Awadh was annexed in 1856 on "misgovernment".',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Obtaining Bengal Diwani in 1765 Transformed Company Trade',
        problem: 'How did becoming Diwan of Bengal solve the East India Company’s biggest financial problem?',
        steps: [
          'Previously, the Company had to import gold and silver from Britain to pay for Indian textiles and spices.',
          'After 1765, Bengal’s massive land revenues financed Company cloth purchases, army costs, and Calcutta/Bombay/Madras forts directly.',
        ],
        answerCheck: 'Explains shift from bullion imports to revenue-funded trade ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Mixing up Subsidiary Alliance with Doctrine of Lapse',
        whyItHappens: 'Both expanded British control.',
        howToAvoid: 'Subsidiary Alliance (Wellesley) = forced British garrison + Resident; Doctrine of Lapse (Dalhousie) = annexed states lacking a natural male heir.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-2-1',
        difficulty: 'basic',
        question: 'What caused conflict between the Bengal Nawabs and the East India Company before Plassey?',
        hint: 'Revenue loss, forts, and royal farman abuse.',
        solution: 'Nawabs objected to Company officials abusing duty-free trade privileges (losing huge Bengal tax revenue), refusing to pay tributes, minting coins, and expanding fortifications.',
      },
      {
        id: 'pq-8-sst-2-2',
        difficulty: 'intermediate',
        question: 'Explain how the Subsidiary Alliance worked against Indian rulers.',
        hint: 'Independent armies, subsidy payments, and British Residents.',
        solution: 'Indian rulers had to disband their own armies, maintain British Company troops at their expense, accept a British Resident in court, and surrender territory if they failed to pay.',
      },
      {
        id: 'pq-8-sst-2-3',
        difficulty: 'challenging',
        question: 'Describe how the Company reorganised justice and its army (sepoy army) to consolidate rule.',
        hint: '1772 civil/criminal courts and modernised infantry.',
        solution: 'From 1772 each district got a criminal court (faujdari adalat) and civil court (diwani adalat) overseen by the Collector, alongside a Supreme Court (1773). Meanwhile, peasant recruits trained in European musket/matchlock infantry drill replaced older cavalry-heavy armies.',
      },
    ],
    recap: ['Can I trace 1757 Plassey, 1764 Buxar, Subsidiary Alliance, and Doctrine of Lapse?'],
    verification: { source: 'NCERT Class 8 History Ch. 2 core sequence', status: 'verified-core' },
  },

  '8:social-science:ruling the countryside': {
    topicTitle: 'Colonial Revenue Systems & The Indigo "Blue Rebellion"',
    duration: '18 mins',
    description: 'Compare Permanent Settlement, Mahalwari, and Ryotwari revenue systems and examine peasant resistance against forced indigo cultivation.',
    objectives: [
      'Compare Permanent Settlement (1793), Mahalwari (1822), and Ryotwari (Munro) systems across who paid, tax flexibility, and peasant impact.',
      'Distinguish nij vs ryoti indigo cultivation and explain the 1859 Blue Rebellion.',
    ],
    prerequisites: ['Bengal Diwani rights (Ch. 2).'],
    keyFormulasOrConcepts: [
      { label: 'Three Revenue Systems', formulaOrRule: 'Permanent (Bengal, Zamindars, fixed forever) | Mahalwari (NW, village headman/mahal, periodic) | Ryotwari (South, direct ryot, high fixed share)' },
      { label: 'Indigo Systems', formulaOrRule: 'Nij (planter’s own/rented land) vs Ryoti (forced contracts & loans on peasant land)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Revenue Extraction & Forced Indigo',
        content: [
          'After Bengal’s 1770 famine, Cornwallis introduced the Permanent Settlement (1793): zamindars were recognised as landowners paying a fixed revenue forever—yet high initial demands ruined many zamindars while actual cultivators faced eviction and debt. Holt Mackenzie’s Mahalwari (village communities) and Thomas Munro’s Ryotwari (direct with South Indian cultivators) still set revenue far too high, impoverishing peasants.',
          'European planters forced Bengal ryots into unfair advances to plant indigo on fertile rice land, exhausting the soil and trapping peasants in endless debt—sparking the 1859 "Blue Rebellion" where peasants refused advances, attacked factories, and won the Indigo Commission inquiry.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Ryots Hated Indigo Contracts',
        problem: 'Give two economic and two agricultural reasons why Bengal peasants rebelled against ryoti indigo cultivation in 1859.',
        steps: [
          'Economic: Low advance loans carried perpetual debt cycles while the purchase price paid for indigo remained below rice earnings.',
          'Agricultural: Planters demanded the best fertile rice land, and indigo’s deep roots exhausted soil fertility so rice could not grow well afterward.',
        ],
        answerCheck: 'Covers debt trap, low prices, best-land loss, and soil exhaustion ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking the Permanent Settlement fixed rent FOR PEASANTS too',
        whyItHappens: 'Misreading "permanent".',
        howToAvoid: 'It fixed ONLY what Zamindars paid the Company; Zamindars could still squeeze peasants for high, insecure rents.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-3-1',
        difficulty: 'basic',
        question: 'Who was responsible for collecting and paying revenue in (i) Permanent Settlement and (ii) Mahalwari System?',
        hint: 'Landlords vs village headmen.',
        solution: '(i) Zamindars (rajas/taluqdars) in Permanent Settlement; (ii) Village headmen representing the entire village (mahal) in Mahalwari.',
      },
      {
        id: 'pq-8-sst-3-2',
        difficulty: 'intermediate',
        question: 'Distinguish between nij and ryoti systems of indigo cultivation.',
        hint: 'Planter’s own land vs peasant’s land under contract.',
        solution: 'Under nij, planters produced indigo directly on land they bought or rented using hired labour and their own ploughs/bullocks. Under ryoti, planters forced peasants (ryots) to sign contracts (satta) for cash advances to grow indigo on at least 25% of their own holdings.',
      },
      {
        id: 'pq-8-sst-3-3',
        difficulty: 'challenging',
        question: 'Why did the Permanent Settlement fail to encourage zamindars to invest in improving agricultural land?',
        hint: 'Compare early auction threats with safe rising rents later.',
        solution: 'At first revenue was fixed so high many zamindars lost estates at auction; later when prices rose and cultivation expanded, zamindars earned handsome rent profits without risking capital on land improvement.',
      },
    ],
    recap: ['Can I compare Permanent, Mahalwari, and Ryotwari systems and nij vs ryoti indigo?'],
    verification: { source: 'NCERT Class 8 History Ch. 3 core sequence', status: 'verified-core' },
  },

  '8:social-science:tribals, dikus and the vision of a golden age': {
    topicTitle: 'Tribal Livelihoods, Colonial Forest Laws & Birsa Munda',
    duration: '18 mins',
    description: 'Explore how diverse tribal communities lived, how British forest/land rules and outsiders ("dikus") disrupted them, and Birsa Munda’s Ulgulan movement.',
    objectives: [
      'Describe the four main tribal livelihoods (jhum shifting cultivation, hunting-gathering, herding, settled agriculture).',
      'Explain how British forest laws, fixed land titles, and moneylenders/traders ("dikus") harmed tribal autonomy.',
      'Analyse Birsa Munda’s vision of reform and a "Golden Age" (Satjug) free from dikus.',
    ],
    prerequisites: ['Colonial rule in rural India (Ch. 3).'],
    keyFormulasOrConcepts: [
      { label: 'Dikus', formulaOrRule: 'Outsiders—traders, moneylenders, landlords, and British officials—blamed for exploiting tribal communities.' },
      { label: 'Birsa Munda (1895–1900)', formulaOrRule: 'Urged Mundas to stop drinking, clean villages, abandon superstition, and reclaim ancestral land rights (Chotanagpur Tenancy Act 1908 followed).' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Tribal Worlds Disrupted & Birsa’s Movement',
        content: [
          'Tribal groups like Khonds (hunters/gatherers of Odisha), Baigas (central India), Van Gujjars (cattle herders), and Santhals/Mundas (settled farmers) relied on shared forest access. The British curbed tribal chiefs’ powers, declared forests state property (Reserved Forests barred jhum and gathering, leaving forest departments scrambling for cheap tree-felling labour in forest villages), and pushed tribals into debt to moneylenders and tea/mine contractors.',
          'Born in Chotanagpur, Birsa Munda rallied Mundas around spiritual purity and ancestral land recovery, inspiring a wider uprising (1899–1900) that forced the colonial government to pass laws restricting non-tribal seizure of tribal lands.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why the British Created "Forest Villages"',
        problem: 'After banning tribals from living inside Reserved Forests, why did the British Forest Department suddenly establish "forest villages"?',
        steps: [
          'When jhum cultivators were evicted, the Forest Department lost the local workforce needed to cut trees and haul railway timber.',
          'To secure cheap labour, officials let jhum cultivators farm tiny patches in forests ONLY if they worked for the Forest Department on demand.',
        ],
        answerCheck: 'Explains colonial labour contradiction clearly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Treating all tribal groups in India as identical hunter-gatherers',
        whyItHappens: 'Overgeneralising.',
        howToAvoid: 'Show diversity: some were shifting cultivators (Khonds/Baigas), some pastoralists (Van Gujjars/Gaddis), and others settled plough cultivators (Mundas/Gonds/Santhals).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-4-1',
        difficulty: 'basic',
        question: 'Who were "dikus" in tribal vocabulary, and why did tribals resent them?',
        hint: 'Moneylenders, traders, and officials.',
        solution: 'Dikus meant outsiders—colonial officials, moneylenders, and traders—who charged steep interest, bought forest goods like silk cocoons cheaply for huge profit, and seized tribal lands.',
      },
      {
        id: 'pq-8-sst-4-2',
        difficulty: 'intermediate',
        question: 'How did British rule change the status and authority of tribal chiefs?',
        hint: 'Compare pre-colonial land/judicial powers with colonial tax collection.',
        solution: 'Previously chiefs held economic power, police, and local rule over land/forests; under the British they kept land titles yet lost administrative/judicial authority, had to pay tribute, and were forced to discipline their own people for British laws.',
      },
      {
        id: 'pq-8-sst-4-3',
        difficulty: 'challenging',
        question: 'What was Birsa Munda’s vision of a "Golden Age", and what concrete legal outcome followed his movement?',
        hint: 'Moral reform + land protection.',
        solution: 'Birsa envisioned a Satjug where Mundas lived honestly without liquor or witchcraft, cultivated ancestral lands freely, and expelled oppressive dikus/missionaries/officials. Though he died in 1900, his movement forced the colonial government to pass laws protecting tribal lands from easy takeover by outsiders.',
      },
    ],
    recap: ['Can I describe tribal livelihoods, forest-village labour, and Birsa Munda’s impact?'],
    verification: { source: 'NCERT Class 8 History Ch. 4 core sequence', status: 'verified-core' },
  },

  '8:social-science:when people rebel: 1857 and after': {
    topicTitle: 'The 1857 Uprising: Causes, Centres & Post-1857 Crown Rule',
    duration: '20 mins',
    description: 'Examine political, economic, religious, and sepoy grievances behind 1857, trace major rebel centres, and list the 1858 reforms.',
    objectives: [
      'Explain multi-layered causes of 1857: deposed nawabs/ranis, heavy peasant taxes, social-reform fears, and greased Enfield cartridges.',
      'Match key 1857 leaders and centres (Bahadur Shah Zafar, Nana Saheb, Rani Lakshmibai, Begum Hazrat Mahal, Kunwar Singh, Bakht Khan).',
      'List the major policy shifts under the Government of India Act 1858 (Crown rule, Viceroy, Army restructuring, non-interference).',
    ],
    prerequisites: ['Subsidiary Alliance and Doctrine of Lapse (Ch. 2).'],
    keyFormulasOrConcepts: [
      { label: 'Immediate Trigger (May 1857)', formulaOrRule: 'Meerut sepoys mutiny over new Enfield rifle cartridges (rumoured cow/pig fat) → march to Delhi → proclaim Bahadur Shah Zafar.' },
      { label: '1858 Crown Rule Shifts', formulaOrRule: 'EIC abolished → British Crown/Secretary of State/Viceroy | No further annexations | Higher European soldier ratio | Respect local customs' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Mutiny to Popular Rebellion & 1858 Aftermath',
        content: [
          'What began as a sepoy mutiny in Meerut (10 May 1857, after Mangal Pandey’s earlier protest at Barrackpore) became a broad north-Indian rebellion because dispossessed kings (Nana Saheb in Kanpur, Birjis Qadr/Begum Hazrat Mahal in Lucknow, Rani Lakshmibai in Jhansi, Kunwar Singh in Bihar), ruined zamindars, and overtaxed peasants shared deep anger.',
          'Regaining control by 1859 through superior reinforcements, brutal reprisals, and loyalty pledges, Britain transferred rule from the Company to the Crown (1858 Act), promised chiefs future adopted heirs would be respected (under Crown paramountcy), shifted army recruitment toward Gurkhas/Sikhs/Pathans, and retreated from social interference.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why 1857 Grew Beyond a Sepoy Mutiny',
        problem: 'Explain how greased cartridges alone could not have sparked a mass civilian uprising across northern India.',
        steps: [
          'Cartridges triggered sepoys already angry over low pay, overseas service rules (1856), and insults to faith.',
          'Peasants, artisans, and deposed rulers joined immediately because high revenue demands, annexations (Awadh, Jhansi), and fears of cultural/religious interference had alienated every section.',
        ],
        answerCheck: 'Distinguishes immediate spark from deep structural grievances ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking the British completely gave up interference in Indian kingdoms after 1858',
        whyItHappens: 'Misreading the "no annexation" promise.',
        howToAvoid: 'Rulers kept their thrones ONLY on condition of acknowledging Queen Victoria as Sovereign Paramount.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-5-1',
        difficulty: 'basic',
        question: 'Match these 1857 leaders to their centres: (i) Rani Lakshmibai, (ii) Nana Saheb, (iii) Kunwar Singh, (iv) Begum Hazrat Mahal.',
        hint: 'Jhansi, Kanpur, Bihar, Lucknow.',
        solution: '(i) Jhansi; (ii) Kanpur; (iii) Bihar; (iv) Lucknow.',
      },
      {
        id: 'pq-8-sst-5-2',
        difficulty: 'intermediate',
        question: 'Why did many Indian sepoys believe the British were deliberately attacking their religion before 1857?',
        hint: '1856 overseas law + cartridges + missionary fears.',
        solution: 'Passing a 1856 law requiring new recruits to serve overseas (which many feared violated caste rules), fears around social reform/missionaries, and the rumour that new Enfield cartridges were greased with cow and pig fat.',
      },
      {
        id: 'pq-8-sst-5-3',
        difficulty: 'challenging',
        question: 'List four major changes the British introduced through the 1858 Act and post-rebellion policies.',
        hint: 'Crown rule, rulers’ heirs, army ratio, and Awadh/landlords.',
        solution: '(1) Transferred rule from the East India Company to the British Crown via a Secretary of State and Viceroy; (2) assured chiefs their territories would never be annexed and adopted heirs could succeed under Crown paramountcy; (3) increased European soldiers vs Indian sepoys and shifted recruitment away from Awadh/Bihar/central India; (4) protected landlords’/zamindars’ traditional property rights.',
      },
    ],
    recap: ['Can I explain the causes, 1857 leaders, and 1858 administrative shifts?'],
    verification: { source: 'NCERT Class 8 History Ch. 5 core sequence', status: 'verified-core' },
  },

  '8:social-science:civilising the “native”, educating the nation': {
    topicTitle: 'Orientalists vs Anglicists, Wood’s Despatch & Nationalist Education',
    duration: '18 mins',
    description: 'Compare Orientalist scholars (William Jones) with Anglicist critics (Macaulay), trace Wood’s Despatch (1854), and contrast Gandhi’s and Tagore’s education visions.',
    objectives: [
      'Contrast Orientalist respect for Sanskrit/Persian texts with James Mill and Thomas Macaulay’s push for English education.',
      'Explain Wood’s Despatch (1854) and how British rules disrupted flexible village pathshalas.',
      'Compare Mahatma Gandhi’s Nai Talim (craft + practical skill) with Rabindranath Tagore’s Shantiniketan (creative learning in nature).',
    ],
    prerequisites: ['East India Company administration (Ch. 2).'],
    keyFormulasOrConcepts: [
      { label: 'Orientalists vs Anglicists', formulaOrRule: 'Orientalists (Jones, Colebrooke): study Indian classical texts | Anglicists (Macaulay, 1835): teach Western science/literature in English' },
      { label: 'Gandhi vs Tagore', formulaOrRule: 'Gandhi: craft-based self-reliance, mother tongue, anti-colonial dignity | Tagore: blend East + West in natural freedom (Shantiniketan)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Colonial Policy vs Indian Alternatives',
        content: [
          'William Jones founded the Asiatic Society of Bengal (1784) to study ancient Indian law and literature, whereas Macaulay’s 1835 Minute dismissed Eastern learning and led to the English Education Act promoting English-medium clerks. Wood’s Despatch (1854) built a university/department hierarchy aimed at training moral, loyal employees and creating demand for European goods.',
          'Meanwhile, British rigid timetables, fixed fees, and printed textbooks pushed out flexible rural pathshalas that paused during harvest seasons. Later, Mahatma Gandhi argued colonial English schooling enslaved Indian minds and urged practical craft + mother-tongue learning, while Tagore’s Shantiniketan balanced creative joy in nature with modern science and art.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'How Colonial Rules Hurt Poor Peasant Children in Pathshalas',
        problem: 'Why did the British system of fixed fees and strict attendance schedules keep peasant children out of reformed pathshalas?',
        steps: [
          'Traditional pathshalas adjusted fees to parents’ ability to pay and paused classes during harvest when farm children had to work in fields.',
          'New Company rules demanded regular fixed monthly fees and strict attendance—marking harvest absences as indiscipline.',
        ],
        answerCheck: 'Contrasts flexible local rhythms with rigid colonial rules ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Gandhi and Tagore had identical views on Western science/technology',
        whyItHappens: 'Grouping both as critics of British schools.',
        howToAvoid: 'Both hated rigid joyless schooling, yet Gandhi strongly distrusted Western machines/modernity while Tagore wanted Shantiniketan to combine Indian heritage with Western science and technology.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-6-1',
        difficulty: 'basic',
        question: 'Why did William Jones and Henry Thomas Colebrooke want to study ancient Sanskrit and Persian texts?',
        hint: 'Understanding Indian culture and governing through traditional laws.',
        solution: 'They respected India’s ancient civilisation and believed British rule would only be respected if officials understood Indian languages, laws, and heritage.',
      },
      {
        id: 'pq-8-sst-6-2',
        difficulty: 'intermediate',
        question: 'What were the main aims of Wood’s Despatch of 1854?',
        hint: 'Administration, trade tastes, and loyalty.',
        solution: 'It promoted European learning (rather than Oriental study) to train reliable Indian civil servants, shape tastes for British manufactured goods, and instil European moral values.',
      },
      {
        id: 'pq-8-sst-6-3',
        difficulty: 'challenging',
        question: 'Compare Mahatma Gandhi’s educational ideas with Rabindranath Tagore’s vision at Shantiniketan.',
        hint: 'Manual crafts and anti-machine critique vs harmony with nature and blending Western science.',
        solution: 'Both rejected soulless, exam-crammed colonial schooling. Gandhi emphasised learning practical handicrafts alongside reading in the mother tongue to build self-reliance and dignity of labour, whereas Tagore founded Shantiniketan ("abode of peace") outdoors to nurture free creativity combining Indian arts with modern Western science.',
      },
    ],
    recap: ['Can I contrast Orientalists vs Anglicists and Gandhi vs Tagore on education?'],
    verification: { source: 'NCERT Class 8 History Ch. 6 core sequence', status: 'verified-core' },
  },

  '8:social-science:women, caste and reform': {
    topicTitle: '19th-Century Social Reform: Women’s Rights & Anti-Caste Struggles',
    duration: '20 mins',
    description: 'Examine reformers who challenged sati, child marriage, widow misery, and caste oppression—from Rammohun Roy and Vidyasagar to Phule, Ambedkar, and Periyar.',
    objectives: [
      'Match key women’s-rights milestones: Rammohun Roy (Sati ban 1829), Vidyasagar (Widow Remarriage Act 1856), Pandita Ramabai, Tarabai Shinde, Rokeya Sakhawat Hossain.',
      'Match key anti-caste struggles: Jyotirao Phule (Satyashodhak Samaj, Gulamgiri), Shri Narayana Guru, Dr B.R. Ambedkar (temple entry), and Periyar (Self Respect Movement).',
      'Explain why 19th-century reformers often cited ancient texts while later anti-caste leaders rejected Brahmanical texts outright.',
    ],
    prerequisites: ['Print culture and early colonial social background.'],
    keyFormulasOrConcepts: [
      { label: 'Key Reform Laws', formulaOrRule: '1829: Sati banned (Rammohun Roy) | 1856: Widow Remarriage Act (Vidyasagar) | 1929: Child Marriage Restraint Act' },
      { label: 'Anti-Caste Thinkers', formulaOrRule: 'Phule (Gulamgiri) | Shri Narayana Guru ("One caste, one religion, one god") | Ambedkar | Periyar' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Women’s Reform & Anti-Caste Movements',
        content: [
          'Two centuries ago child marriage, widow isolation, sati, and bans on girls’ schooling were widespread. Reformers like Rammohun Roy (Brahmo Samaj) and Ishwarchandra Vidyasagar argued from ancient scriptures that injustice had no sacred sanction; women themselves—Tarabai Shinde ("Stripurushtulna"), Pandita Ramabai, Begum Rokeya—exposed double standards and opened girls’ schools.',
          'Meanwhile, caste-reform leaders challenged untouchability and birth-based hierarchy directly: Jyotirao Phule founded Satyashodhak Samaj and dedicated "Gulamgiri" to anti-slavery fighters; Shri Narayana Guru preached equality across humanity; B.R. Ambedkar led temple-entry movements (1927–35); and Periyar (E.V. Ramasamy) launched the Self Respect Movement.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Reformers Used Different Strategies',
        problem: 'Contrast Rammohun Roy’s method for opposing sati with Periyar’s critique of caste.',
        steps: [
          'Rammohun Roy cited ancient Vedic/classical texts to prove sati was NOT sanctioned by early tradition, persuading both orthodox readers and officials.',
          'Periyar argued that traditional scriptures themselves upheld caste and gender subordination, urging followers to reject them cleanly in favour of rational self-respect.',
        ],
        answerCheck: 'Contrasts scriptural reinterpretation vs direct rejection accurately ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking only men led 19th-century social reforms',
        whyItHappens: 'Overlooking women writers and educators.',
        howToAvoid: 'Highlight Tarabai Shinde, Pandita Ramabai, Savitribai Phule, Rashsundari Devi, and Begum Rokeya Sakhawat Hossain.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-7-1',
        difficulty: 'basic',
        question: 'Name the reformers associated with (i) abolition of sati (1829) and (ii) Widow Remarriage Act (1856).',
        hint: 'Bengal reformers.',
        solution: '(i) Raja Rammohun Roy; (ii) Ishwarchandra Vidyasagar.',
      },
      {
        id: 'pq-8-sst-7-2',
        difficulty: 'intermediate',
        question: 'Why did Jyotirao Phule dedicate his book "Gulamgiri" (1873) to the Americans who fought to free slaves?',
        hint: 'Compare US slavery with lower-caste oppression in India.',
        solution: 'Phule drew a direct parallel between the plight of enslaved Black Americans and the oppression of lower-caste people in India under caste hierarchy.',
      },
      {
        id: 'pq-8-sst-7-3',
        difficulty: 'challenging',
        question: 'How did women like Tarabai Shinde and Begum Rokeya Sakhawat Hossain push reform beyond men’s early debates?',
        hint: 'Critique of male double standards and championing women’s education.',
        solution: 'In "Stripurushtulna", Tarabai Shinde sharply exposed hypocritical double standards judging widows harshly while excusing men; Begum Rokeya established schools for Muslim girls in Patna and Calcutta and wrote fearlessly for women’s intellectual equality.',
      },
    ],
    recap: ['Can I match 19th-century laws/books to reformers and distinguish scriptural vs anti-caste approaches?'],
    verification: { source: 'NCERT Class 8 History Ch. 7 core sequence', status: 'verified-core' },
  },

  '8:social-science:the making of the national movement: 1870s–1947': {
    topicTitle: 'Indian National Movement (1870s–1947): Moderates, Radicals & Gandhian Era',
    duration: '24 mins',
    description: 'Trace Indian nationalism from early political associations (1885 INC) and Swadeshi to Non-Cooperation, Dandi March, Quit India, and Independence/Partition.',
    objectives: [
      'Trace the rise of early associations, Indian National Congress (1885), and Moderates vs Extremists (Lal–Bal–Pal).',
      'Explain the 1905 Partition of Bengal and Swadeshi Movement.',
      'Trace Gandhian milestones (Champaran/Kheda/Ahmedabad, Rowlatt/Jallianwala, Non-Cooperation 1920, Civil Disobedience 1930, Quit India 1942) to 1947 Independence & Partition.',
    ],
    prerequisites: ['1857 revolt and British Crown rule (Ch. 5).'],
    keyFormulasOrConcepts: [
      { label: 'Moderate vs Radical (1885–1907)', formulaOrRule: 'Moderates (Naoroji, Gokhale): petitions & economic critique ("drain of wealth") | Radicals (Tilak, Bipin Chandra Pal, Lajpat Rai): Swaraj & mass boycott' },
      { label: 'Key Mass Struggles', formulaOrRule: '1905 Swadeshi | 1920–22 Non-Cooperation | 1930–34 Salt/Civil Disobedience | 1942 Quit India' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. From Petitions to Mass Freedom Struggle',
        content: [
          'By the 1870s–80s, resentment over the Arms Act (1878), Vernacular Press Act (1878), and Ilbert Bill backlash led 72 delegates to form the Indian National Congress (1885). Early Moderates documented how Britain drained India’s wealth; after Curzon partitioned Bengal (1905), the Swadeshi Movement promoted boycotting British goods and building Indian schools and industries.',
          'Arriving from South Africa in 1915, Mahatma Gandhi turned nationalism into a mass movement: Champaran (1917), Kheda, Ahmedabad, Rowlatt Satyagraha (1919), Non-Cooperation (1920–22), Purna Swaraj (1929) & Dandi March (1930), and Quit India (1942, "Do or Die"), alongside revolutionaries like Bhagat Singh and Subhas Chandra Bose’s INA—culminating in Independence and painful Partition in August 1947.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Dadabhai Naoroji’s "Drain of Wealth" Argument Mattered',
        problem: 'How did early Moderate leaders like Dadabhai Naoroji awaken economic nationalism without mass marches?',
        steps: [
          'In "Poverty and Un-British Rule in India", Naoroji showed statistically how India’s taxes and trade surpluses flowed to Britain without fair return.',
          'That evidence shattered the myth of benevolent British rule and united educated Indians around self-rule.',
        ],
        answerCheck: 'Explains Moderate economic critique cleanly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Congress demanded complete independence (Purna Swaraj) right in 1885',
        whyItHappens: 'Projecting 1929 goals backward.',
        howToAvoid: 'In 1885 Moderates sought Indian participation in councils and civil service; Purna Swaraj (complete independence) was officially declared at Lahore in December 1929.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-8-1',
        difficulty: 'basic',
        question: 'Why did the Ilbert Bill controversy (1883) outrage educated Indians?',
        hint: 'Who opposed allowing Indian judges to try Europeans?',
        solution: 'The bill proposed letting senior Indian magistrates try British/European subjects; furious white opposition forced its withdrawal, exposing racial inequality under colonial justice.',
      },
      {
        id: 'pq-8-sst-8-2',
        difficulty: 'intermediate',
        question: 'What was the Swadeshi Movement (1905), and what triggered it?',
        hint: 'Lord Curzon’s division of Bengal.',
        solution: 'Triggered by Lord Curzon’s 1905 Partition of Bengal (ostensibly for administration, actually to weaken Bengali nationalism and divide Hindus and Muslims), Swadeshi urged boycotting British cloth/institutions while building Indian enterprises and national education.',
      },
      {
        id: 'pq-8-sst-8-3',
        difficulty: 'challenging',
        question: 'How did developments between 1937 and 1946 lead to the Muslim League’s demand for Pakistan and the 1947 Partition?',
        hint: '1937 provincial elections, 1940 resolution, and 1946 Cabinet Mission breakdown.',
        solution: 'After Congress won sweeping victories in 1937 and rejected a coalition in UP, the League mobilised mass support behind the 1940 "Independent States" resolution; 1946 provincial results polarised along separate electorates, and failure of the Cabinet Mission plan plus Direct Action violence pushed British and Indian leaders reluctantly to accept Partition in 1947.',
      },
    ],
    recap: ['Can I place 1885 INC, 1905 Swadeshi, 1920 NCM, 1930 Dandi, 1942 Quit India, and 1947 in sequence?'],
    verification: { source: 'NCERT Class 8 History Ch. 8 core sequence', status: 'verified-core' },
  },

  '8:social-science:india after independence': {
    topicTitle: 'Building a New Nation: Constitution, Linguistic States & Planning',
    duration: '18 mins',
    description: 'Examine the challenges India faced in 1947—refugees, princely states, constitutional unity, linguistic state reorganisation, and Five-Year Plans.',
    objectives: [
      'Identify India’s immediate 1947 challenges (8 million refugees, ~500 princely states, poverty, linguistic/caste divisions).',
      'Explain the three pillars of the 1950 Constitution (universal adult franchise, equality before law, special privileges for disadvantaged groups) and federal lists.',
      'Explain why linguistic states strengthened national unity rather than breaking India, and outline Non-Aligned Movement + Five-Year Plans.',
    ],
    prerequisites: ['1947 Independence and Partition (Ch. 8).'],
    keyFormulasOrConcepts: [
      { label: 'Constitutional Guarantees (1950)', formulaOrRule: 'Universal Adult Franchise (all 21+ from Day 1—now 18+) | Equality before law | SC/ST/OBC safeguards' },
      { label: 'Planning & Foreign Policy', formulaOrRule: 'Planning Commission (1950): Mixed Economy (2nd Plan Bhilai Steel/dams) | Non-Alignment (NAM): independent of US/USSR blocs' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Founding Challenges & Linguistic States',
        content: [
          'In 1947 India had to resettle 8 million Partition refugees and integrate ~500 princely states (led by Vallabhbhai Patel). Unlike Western nations that waited decades to grant women/poor citizens voting rights, India granted universal adult suffrage immediately in 1950!',
          'Though Nehru and Patel initially feared linguistic states might split India further, Potti Sriramulu’s fast led to Andhra Pradesh (1953) and the States Reorganisation Commission (1956)—proving linguistic states actually deepened unity and eased local administration.',
          'Economic planning combined public heavy industry (Bhilai steel plant, dams) with private farming/business under Five-Year Plans, while Non-Alignment kept India independent of Cold War military blocs.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Linguistic States Did Not Break India Apart',
        problem: 'Why did creating states along language lines turn out to strengthen Indian unity instead of dividing the country?',
        steps: [
          'Fear: After Partition, leaders worried language states would fuel regional separatism.',
          'Outcome: Recognising regional languages (alongside keeping English and Hindi for communication) made citizens feel respected within India, preventing Sri Lanka-style language civil war.',
        ],
        answerCheck: 'Contrasts initial post-Partition fear with actual strengthening of unity ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Non-Alignment meant isolation from the world',
        whyItHappens: 'Misinterpreting "non-aligned".',
        howToAvoid: 'Non-Aligned countries stayed out of US and USSR military alliances while actively engaging diplomatically, economically, and mediating peace globally.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-9-1',
        difficulty: 'basic',
        question: 'Name three immediate problems India faced right after Independence in 1947.',
        hint: 'Refugees, princely states, and poverty/unity.',
        solution: 'Rehabilitating 8 million refugees from Pakistan, integrating nearly 500 princely states, and uniting a huge, diverse, largely poor population with low literacy and deep social divisions.',
      },
      {
        id: 'pq-8-sst-9-2',
        difficulty: 'intermediate',
        question: 'What was the role of the Planning Commission (1950), and what did the Second Five-Year Plan (1956) focus on?',
        hint: 'Mixed economy and heavy industry.',
        solution: 'The Planning Commission designed policies to lift living standards through a mixed economy (state + private sectors). The Second Five-Year Plan prioritised heavy industries such as steel (e.g., Bhilai) and large dams.',
      },
      {
        id: 'pq-8-sst-9-3',
        difficulty: 'challenging',
        question: 'Why did the Constitution divide powers into Union, State, and Concurrent Lists, and why was English retained alongside Hindi?',
        hint: 'Balancing strong centre with regional autonomy and non-Hindi anxieties.',
        solution: 'The three lists prevented friction between central stability and state autonomy; retaining English for official use alongside Hindi reassured southern and non-Hindi states so India stayed united.',
      },
    ],
    recap: ['Can I explain universal franchise, linguistic states, mixed economy, and Non-Alignment?'],
    verification: { source: 'NCERT Class 8 History Ch. 9/10 core sequence', status: 'verified-core' },
  },

  '8:social-science:resources': {
    topicTitle: 'Types of Resources, Human Resource Value & Sustainable Development',
    duration: '16 mins',
    description: 'Classify natural, human-made, and human resources; distinguish renewable vs non-renewable and ubiquitous vs localised; and apply conservation.',
    objectives: [
      'Define a resource by utility and value (economic or aesthetic).',
      'Classify natural resources by origin (biotic/abiotic), renewability, and distribution (ubiquitous/localised).',
      'Explain why human skill/technology creates resources and list principles of sustainable development.',
    ],
    prerequisites: ['Everyday awareness of water, soil, coal, and human skills.'],
    keyFormulasOrConcepts: [
      { label: 'Resource Categories', formulaOrRule: 'Natural (water, minerals) | Human-Made (roads, bridges, machines) | Human (knowledge, skill, health)' },
      { label: 'Three Conservation Rs', formulaOrRule: 'Reduce consumption | Reuse items | Recycle materials' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. What Turns Substance Into Resource?',
        content: [
          'Time and technology turn ordinary substances into resources—fast-flowing water existed for ages, yet became a hydroelectricity resource only once humans invented turbines!',
          'Natural resources divide into Renewable (solar/wind unlimited; water/forests renewable if not overused) and Non-renewable (coal, petroleum, natural gas—take thousands/millions of years to form). Sustainable development balances current needs with preserving resources for future generations.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Classifying Resources Across Categories',
        problem: 'Classify (a) Sunlight, (b) Iron ore, (c) A bridge, and (d) A skilled engineer as Natural (ubiquitous/localised, renewable/non-renewable), Human-made, or Human resource.',
        steps: [
          '(a) Sunlight → Natural, ubiquitous, renewable.',
          '(b) Iron ore → Natural, localised, non-renewable, abiotic.',
          '(c) A bridge → Human-made resource.',
          '(d) A skilled engineer → Human resource.',
        ],
        answerCheck: 'Covers origin, distribution, and renewability cleanly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking all renewable resources can never run short',
        whyItHappens: 'Equating "renewable" with "inexhaustible".',
        howToAvoid: 'Solar and wind are practically unlimited, whereas water, soil, and forests ARE renewable yet still run short or degrade if polluted or over-extracted.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-10-1',
        difficulty: 'basic',
        question: 'What makes a substance a "resource"? Give one example of a resource with economic value and one without direct commercial price.',
        hint: 'Utility/usability.',
        solution: 'Utility or usability makes a substance a resource. Metals have direct economic value; a beautiful mountain landscape has aesthetic value without a market price tag.',
      },
      {
        id: 'pq-8-sst-10-2',
        difficulty: 'intermediate',
        question: 'Why are human beings considered the most important resource?',
        hint: 'Who discovers and transforms natural substances using technology?',
        solution: 'Through education, health, and technical skill (human resource development), people create ideas, inventions, and institutions that turn raw nature into useful resources.',
      },
      {
        id: 'pq-8-sst-10-3',
        difficulty: 'challenging',
        question: 'State four practical principles of sustainable development.',
        hint: 'Respect life, cut depletion, conserve diversity, and reduce waste.',
        solution: '(1) Respect and care for all forms of life; (2) minimise depletion of natural resources; (3) conserve Earth’s vitality and biodiversity; (4) change personal habits toward Reduce, Reuse, and Recycle.',
      },
    ],
    recap: ['Can I classify any resource by origin, renewability, and distribution?'],
    verification: { source: 'NCERT Class 8 Geography Ch. 1 core concepts', status: 'verified-core' },
  },

  '8:social-science:land, soil, water, natural vegetation and wildlife resources': {
    topicTitle: 'Land Use, Soil Conservation, Water Scarcity & Wildlife Protection',
    duration: '20 mins',
    description: 'Explain uneven land/water use, soil formation and erosion control, freshwater scarcity remedies, and ecosystem conservation.',
    objectives: [
      'Explain why 90% of world population lives on 30% of land area, and distinguish private vs community land.',
      'Identify the five soil formation factors and match conservation methods (mulching, contour barriers, rock dams, terrace farming, intercropping, shelter belts).',
      'Explain why only ~1% of Earth’s water is easily available freshwater and how to conserve water, forests, and wildlife (CITES).',
    ],
    prerequisites: ['Renewable resource conservation (Ch. 1).'],
    keyFormulasOrConcepts: [
      { label: 'Five Soil Factors', formulaOrRule: 'Parent rock + Climate (temp/rain) + Relief (slope) + Flora/Fauna/Microbes + Time' },
      { label: 'Freshwater Reality', formulaOrRule: '~2.7% of Earth’s water is fresh (mostly glaciers/ice); ONLY ~1% is accessible in groundwater, rivers, lakes.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Land, Soil, Water & Biodiversity Conservation',
        content: [
          'Fertile plains and river valleys attract dense populations, while steep slopes, deserts, and thick forests stay sparse. Deforestation, construction, and landslides degrade land—mitigated via afforestation, land reclamation, and regulated chemical fertilisers.',
          'Soil conservation matches terrain: mulching (straw retains soil moisture), contour barriers/ploughing and terrace farming (cut runoff on slopes), rock dams (slow gully flow), intercropping (different harvest times protect bare soil), and shelter belts (coastal/dry windbreaks).',
          'Water scarcity arises from rising population, pollution (untreated sewage/pesticides), and unequal seasonal rain—solved by rainwater harvesting, lined canals, sprinkler/drip irrigation, and recycling. CITES regulates international trade in endangered wildlife/plants.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Choosing Soil Conservation Methods by Terrain',
        problem: 'Recommend one soil conservation method each for (a) steep Himalayan hill slopes and (b) flat windy desert margins.',
        steps: [
          '(a) Steep slopes → Terrace farming (broad flat steps cut into steep slopes slow fast surface runoff).',
          '(b) Flat windy dry areas → Shelter belts (rows of planted trees check wind velocity and hold topsoil).',
        ],
        answerCheck: 'Matches water-erosion control on slopes vs wind-erosion control on plains ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking 70% ocean water makes freshwater plentiful everywhere',
        whyItHappens: 'Forgetting ~97% is salty ocean water and ~70% of freshwater sits frozen in ice sheets.',
        howToAvoid: 'Cite the ~1% accessible freshwater figure whenever discussing water conservation.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-11-1',
        difficulty: 'basic',
        question: 'Name any three factors responsible for soil formation.',
        hint: 'Rock, weather, time, slope, or organisms.',
        solution: 'Parent rock, climate (temperature and rainfall), and time (also relief and flora/fauna/microorganisms).',
      },
      {
        id: 'pq-8-sst-11-2',
        difficulty: 'intermediate',
        question: 'Explain how mulching and rock dams help conserve soil.',
        hint: 'Moisture cover vs gully speed.',
        solution: 'Mulching covers bare ground between plants with organic straw to retain moisture and prevent splash erosion; rock dams pile stones across gullies to slow rushing water flow and trap eroded soil.',
      },
      {
        id: 'pq-8-sst-11-3',
        difficulty: 'challenging',
        question: 'Why are vultures important to ecosystems despite often being overlooked, and what nearly wiped out Indian vultures?',
        hint: 'Scavengers and livestock painkillers.',
        solution: 'Vultures act as vital natural scavengers feeding on dead livestock and preventing disease spread. Indian vultures declined sharply due to kidney failure after feeding on livestock treated with the painkiller diclofenac.',
      },
    ],
    recap: ['Can I match all 6 soil conservation methods and explain why only ~1% of Earth’s water is usable freshwater?'],
    verification: { source: 'NCERT Class 8 Geography Ch. 2 core concepts', status: 'verified-core' },
  },

  '8:social-science:mineral and power resources': {
    topicTitle: 'Metallic/Non-Metallic Minerals & Conventional vs Non-Conventional Power',
    duration: '18 mins',
    description: 'Classify minerals, compare mining methods (open-cast, shaft, drilling, quarrying), and contrast fossil fuels with solar, wind, nuclear, tidal, and biogas power.',
    objectives: [
      'Distinguish metallic (ferrous/non-ferrous) from non-metallic minerals and match extraction methods (open-cast, shaft, drilling, quarrying) to depth.',
      'Compare global/Indian distribution of iron, copper, bauxite, coal, and petroleum.',
      'Weigh pros and cons of conventional fuels vs non-conventional renewables.',
    ],
    prerequisites: ['Resource classification (Ch. 1).'],
    keyFormulasOrConcepts: [
      { label: 'Extraction by Depth', formulaOrRule: 'Surface: Quarrying | Shallow: Open-cast mining | Deep: Shaft mining | Oil/Gas: Deep-well drilling' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Minerals & Power Transitions',
        content: [
          'Minerals form naturally with definite chemical composition: Metallic (iron ore, manganese, bauxite, copper, gold) conduct heat/electricity and have lustre; Non-metallic (limestone, mica, gypsum, coal, petroleum) do not.',
          'Power: Coal ("buried sunshine"), petroleum ("black gold"), natural gas, and hydel dominate today, yet finite reserves and pollution require shifting toward Solar (tropical abundance), Wind (coastal/mountain passes), Nuclear (uranium/thorium—high output, radioactive waste risk), Geothermal, Tidal, and Biogas (clean rural fuel + manure).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Weighing Hydroelectricity vs Solar Power',
        problem: 'State one advantage and one disadvantage each for hydroelectricity and solar energy.',
        steps: [
          'Hydroelectricity: Advantage = non-polluting, promotes irrigation/fishing; Disadvantage = displaces local communities, submerges forests, expensive to build.',
          'Solar: Advantage = inexhaustible, non-polluting, ideal for remote sunny villages; Disadvantage = high panel cost and diffuse/weather-dependent output.',
        ],
        answerCheck: 'Presents balanced trade-offs for both energy sources ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing open-cast mining with shaft mining',
        whyItHappens: 'Both extract solid minerals.',
        howToAvoid: 'Open-cast removes surface layers for shallow deposits; Shaft mining bores deep vertical shafts/tunnels for deep ore seams.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-12-1',
        difficulty: 'basic',
        question: 'Which extraction method is used for (i) deep coal seams, (ii) shallow mineral deposits, and (iii) petroleum?',
        hint: 'Shaft, open-cast, drilling.',
        solution: '(i) Shaft mining; (ii) Open-cast mining; (iii) Drilling.',
      },
      {
        id: 'pq-8-sst-12-2',
        difficulty: 'intermediate',
        question: 'Distinguish between metallic and non-metallic minerals with two examples each.',
        hint: 'Malleability/lustre vs non-conductors.',
        solution: 'Metallic minerals contain metals in raw form, are generally hard, shiny, and conduct heat/electricity (e.g., iron ore, bauxite, copper). Non-metallic minerals lack metals (e.g., limestone, mica, gypsum, coal).',
      },
      {
        id: 'pq-8-sst-12-3',
        difficulty: 'challenging',
        question: 'Why is an environmental check needed before locating a thermal power plant versus a wind farm?',
        hint: 'Coal emissions vs bird/noise/space impacts.',
        solution: 'Coal thermal plants emit CO₂, SO₂, and fly ash polluting air and warming climate, whereas wind farms produce zero operational emissions though they require steady wind sites and careful placement away from bird migration corridors and noisy residential blocks.',
      },
    ],
    recap: ['Can I match mining methods to depth and evaluate pros/cons of power sources?'],
    verification: { source: 'NCERT Class 8 Geography Ch. 3 (classic) core concepts', status: 'verified-core' },
  },

  '8:social-science:agriculture': {
    topicTitle: 'Economic Activities, Farming Systems & Major World Crops',
    duration: '18 mins',
    description: 'Distinguish primary/secondary/tertiary activities, compare subsistence vs commercial farming, and contrast Indian vs US farm scale.',
    objectives: [
      'Classify primary, secondary, and tertiary activities.',
      'Compare subsistence (intensive, shifting, nomadic herding) with commercial (grain, mixed, plantation) farming.',
      'Compare climate/soil needs of rice, wheat, millets, maize, cotton, jute, coffee, and tea, plus Indian vs US farming.',
    ],
    prerequisites: ['Soil and water resources (Ch. 2).'],
    keyFormulasOrConcepts: [
      { label: 'Farm System Inputs → Outputs', formulaOrRule: 'Inputs (seeds, fertiliser, machinery, labour) → Processes (ploughing, sowing, irrigation, harvesting) → Outputs (crops, wool, dairy)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Farming Types & Indian vs US Farms',
        content: [
          'Intensive subsistence farming squeezes high yield from tiny family plots (South/East Asia), whereas commercial grain farming mechanises huge farms across temperate grasslands (Prairies, Steppes); plantations grow single cash crops (tea, coffee, rubber) with large capital and transport.',
          'Contrasting Munna Lal’s 1.5-hectare Indian farm (family labour, rented tractor, local mandi sales without storage) with Joe Horan’s 300-hectare US Midwest farm (soil-testing satellite/computer guidance, own harvesters, silos, business model) shows how land size, storage, and credit shape farmer income.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Shifting Cultivation Is Called "Slash-and-Burn"',
        problem: 'Explain how shifting cultivation works and why it is discouraged in dense forests today.',
        steps: [
          'Farmers clear a forest patch by felling and burning trees, mixing nutrient-rich ash into the soil to grow maize/yam/cassava for a few years.',
          'Once soil fertility drops, they abandon the patch and clear a fresh one—causing forest loss when cycles shorten.',
        ],
        answerCheck: 'Explains ash fertilisation and fallow abandonment accurately ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing mixed farming with mixed cropping',
        whyItHappens: 'Similar phrases.',
        howToAvoid: 'In Class 8 Geography, MIXED FARMING combines growing food/fodder crops AND rearing livestock together on the same farm.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-13-1',
        difficulty: 'basic',
        question: 'Distinguish between subsistence farming and commercial farming.',
        hint: 'Family consumption vs market sale.',
        solution: 'Subsistence farming is practised mainly to meet the farmer’s family needs using low technology and household labour, whereas commercial farming grows crops and rears animals on a large scale with heavy capital and machinery for market sale.',
      },
      {
        id: 'pq-8-sst-13-2',
        difficulty: 'intermediate',
        question: 'Compare the climatic and soil requirements of jute ("golden fibre") and cotton.',
        hint: 'Alluvial river deltas + heavy rain vs black/alluvial soil + frost-free days.',
        solution: 'Jute needs high temperature, heavy rainfall, humid climate, and alluvial soil (Ganga-Brahmaputra delta). Cotton needs high temperature, light rainfall, 210 frost-free sunny days, and black/alluvial soil.',
      },
      {
        id: 'pq-8-sst-13-3',
        difficulty: 'challenging',
        question: 'Why does an average US farmer operate more like a businessperson than a typical small Indian farmer?',
        hint: 'Compare holding size (~250–300 ha vs ~1.5 ha), storage silos, and market timing.',
        solution: 'With huge contiguous farms (~250–300 ha), US farmers use soil-testing labs, GPS/computers, heavy machinery, and private storage silos to hold grain until market prices peak, whereas tiny 1.5-ha Indian plots and urgent debt force small farmers to sell immediately at harvest.',
      },
    ],
    recap: ['Can I classify primary/secondary/tertiary work and compare subsistence vs commercial farming?'],
    verification: { source: 'NCERT Class 8 Geography Ch. 3/4 core concepts', status: 'verified-core' },
  },

  '8:social-science:industries': {
    topicTitle: 'Industrial Classification, Location Factors & Steel/IT Hubs',
    duration: '18 mins',
    description: 'Classify industries by raw material, size, and ownership; analyse location factors; and compare Jamshedpur vs Pittsburgh and Bengaluru vs Silicon Valley.',
    objectives: [
      'Classify industries by raw material (agro/mineral/marine/forest), size (cottage/small/large), and ownership (private/public/joint/cooperative).',
      'Identify the physical and economic factors determining factory location.',
      'Compare Jamshedpur (TISCO) vs Pittsburgh steel hubs and Bengaluru vs Silicon Valley IT hubs.',
    ],
    prerequisites: ['Mineral belts and economic sectors (Ch. 3–4).'],
    keyFormulasOrConcepts: [
      { label: 'Ownership Types', formulaOrRule: 'Private (individual/group) | Public (govt, e.g., HAL/SAIL) | Joint (state + private, Maruti Udyog) | Cooperative (producers/workers, Anand Milk Union)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Location Logic & Case Studies',
        content: [
          'Factories locate near raw materials, power, water, transport, labour, capital, and markets (industrial regions: eastern N. America, Western/Central Europe, Eastern Asia; Indian clusters like Mumbai–Pune, Bengaluru–Tamil Nadu, Hugli, Chotanagpur).',
          'TISCO at Jamshedpur (Sakchi, 1907) sits near Subarnarekha/Kharkai rivers, Jharia coal, Odisha/Chhattisgarh iron ore & limestone, and Kolkata port/railways. Bengaluru ("Silicon Plateau") and Silicon Valley (California) both thrive on clean mild climate, top engineering colleges, skilled workforce, and venture/research infrastructure.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Industrial Disasters Like Bhopal (1984) Demand Safety Rules',
        problem: 'What lessons from the 1984 Bhopal gas tragedy (methyl isocyanate leak) apply to industrial zoning today?',
        steps: [
          'Hazardous chemical plants must never sit amidst dense residential neighbourhoods.',
          'Factories require strict safety alarms, storage limits, regular inspections, and clear emergency evacuation plans.',
        ],
        answerCheck: 'Connects industrial risk reduction to zoning and safety enforcement ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing Joint Sector with Cooperative Sector',
        whyItHappens: 'Both involve shared ownership.',
        howToAvoid: 'Joint Sector = State + Private business partners (e.g., Maruti Udyog); Cooperative Sector = owned and run by raw-material producers/workers (e.g., Amul dairy farmers).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-14-1',
        difficulty: 'basic',
        question: 'Give one example each of an agro-based industry, a mineral-based industry, and a cooperative-sector industry.',
        hint: 'Cotton/sugar, iron & steel, Amul.',
        solution: 'Agro-based: cotton textile or sugar; Mineral-based: iron and steel; Cooperative: Anand Milk Union Limited (Amul) or Sudha Dairy.',
      },
      {
        id: 'pq-8-sst-14-2',
        difficulty: 'intermediate',
        question: 'Why was Sakchi (Jamshedpur) chosen to establish TISCO in 1907?',
        hint: 'Rivers, coal, iron ore, and railway line.',
        solution: 'It lay only 32 km from Kalimati station on the Bengal–Nagpur railway, close to Jharia coal and Odisha/Chhattisgarh iron ore/limestone/manganese, at the confluence of the Subarnarekha and Kharkai rivers for water, and near the Kolkata market.',
      },
      {
        id: 'pq-8-sst-14-3',
        difficulty: 'challenging',
        question: 'State two geographical similarities between Bengaluru’s IT hub and California’s Silicon Valley.',
        hint: 'Climate, universities/talent, and clean environment.',
        solution: 'Both enjoy mild, pleasant dust-free climates attractive to skilled professionals, host dense clusters of top scientific/engineering colleges, and benefit from strong research/transport infrastructure.',
      },
    ],
    recap: ['Can I classify industries by ownership/size and explain Jamshedpur and Bengaluru location factors?'],
    verification: { source: 'NCERT Class 8 Geography Ch. 4/5 core concepts', status: 'verified-core' },
  },

  '8:social-science:human resources': {
    topicTitle: 'Population Distribution, Density, Change & Population Pyramids',
    duration: '18 mins',
    description: 'Explain why population is distributed unevenly across the globe, trace birth/death/migration changes, and read age-sex population pyramids.',
    objectives: [
      'Explain geographical, social, cultural, and economic factors causing sparse vs dense settlement.',
      'Define population density (people per sq km), birth rate, death rate, natural growth rate, and immigration vs emigration.',
      'Interpret broad-base, narrow-base, and balanced population pyramids.',
    ],
    prerequisites: ['World continents and basic percentages.'],
    keyFormulasOrConcepts: [
      { label: 'Population Density', formulaOrRule: 'Total Population / Total Land Area  (persons per sq km)' },
      { label: 'Migration Terms', formulaOrRule: 'Immigration = arriving into a country | Emigration = leaving a country' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Reading Population Pyramids',
        content: [
          'Over 90% of people live on ~30% of Earth’s land (densely crowded in fertile river plains of South/East Asia, Europe, and NE North America; sparse in deserts, polar tundra, high mountains, and equatorial rainforests).',
          'A population pyramid shows age groups (bottom = children 0–14, middle = working adults, top = elderly) split into males (left) and females (right):',
          '• Broad base + rapidly tapering top (e.g., Kenya): high birth rate AND high infant death rate.',
          '• Broad base + bulging middle (e.g., India): falling death rates mean large youth workforce.',
          '• Narrow base (e.g., Japan): low birth rates + long life expectancy → ageing population.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Comparing Kenya, India, and Japan Pyramids',
        problem: 'How does India’s population pyramid differ from Japan’s at the base and middle?',
        steps: [
          'India has a relatively wide base and large youth/working-age bulge because birth rates remained moderate while healthcare cut infant/child deaths.',
          'Japan has a narrow base (low birth rate) and wide upper bars (long life expectancy), meaning fewer young workers supporting more elderly citizens.',
        ],
        answerCheck: 'Links birth/death rates directly to pyramid shape ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing emigration with immigration',
        whyItHappens: 'Sound-alike prefixes.',
        howToAvoid: 'E = Exit (Emigrate = leave); I = In (Immigrate = enter).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-15-1',
        difficulty: 'basic',
        question: 'State two geographical factors and two human/economic factors influencing population distribution.',
        hint: 'Topography/climate/water vs jobs/transport/culture.',
        solution: 'Geographical: fertile plains/topography, moderate climate, and freshwater availability. Human/economic: industrial employment opportunities, good transport/education, and cultural/religious importance.',
      },
      {
        id: 'pq-8-sst-15-2',
        difficulty: 'intermediate',
        question: 'Why did world population jump rapidly from 1 billion (1804) to 3 billion (1959) and 6 billion (1999)?',
        hint: 'Did birth rates suddenly skyrocket, or did death rates drop?',
        solution: 'Better food supplies and modern medicine/sanitation sharply reduced death rates while birth rates stayed relatively high, widening natural population growth.',
      },
      {
        id: 'pq-8-sst-15-3',
        difficulty: 'challenging',
        question: 'What does a population pyramid with a very broad base and sharply narrowing sides tell us about a country’s birth and death rates?',
        hint: 'Compare newborns vs surviving adults.',
        solution: 'Many babies are born (wide base), yet high infant/child mortality and shorter life expectancy cause the bars to shrink rapidly with age (narrow top).',
      },
    ],
    recap: ['Can I distinguish emigrate vs immigrate and interpret the three population pyramid shapes?'],
    verification: { source: 'NCERT Class 8 Geography Ch. 5/6 core concepts', status: 'verified-core' },
  },

  'top-8-sst-1-1': {
    topicTitle: 'The Indian Constitution: Key Features & Fundamental Rights',
    duration: '20 mins',
    description: 'Understand why a democracy needs a Constitution and master its five key features: Federalism, Parliamentary Form, Separation of Powers, Fundamental Rights, and Secularism.',
    objectives: [
      'Explain why a Constitution protects minorities against tyranny of the majority and stops leaders from misusing authority.',
      'Explain the five key features of the Indian Constitution.',
      'Identify all six Fundamental Rights and distinguish them from Directive Principles of State Policy.',
    ],
    prerequisites: ['Basic awareness of Independence (1947) and rule of law.'],
    keyFormulasOrConcepts: [
      { label: 'Five Key Features', formulaOrRule: '1. Federalism | 2. Parliamentary Government | 3. Separation of Powers | 4. Fundamental Rights | 5. Secularism' },
      { label: 'Six Fundamental Rights', formulaOrRule: 'Equality | Freedom | Against Exploitation | Freedom of Religion | Cultural & Educational | Constitutional Remedies' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why Every Democracy Needs Rules & Five Key Features',
        content: [
          'As Nepal’s transition from monarchy to democracy showed, a Constitution defines a nation’s fundamental political rules, stops powerful officials from abusing power, prevents majority domination over minorities, and protects citizens from impulsive short-term wishes.',
          'Dr B.R. Ambedkar and the Constituent Assembly (1946–49) built five interlocking features: Federalism (Union, State, Panchayati Raj tiers), Parliamentary Form (universal adult suffrage—accountable elected representatives), Separation of Powers (Legislature makes laws, Executive implements, Judiciary resolves disputes—checking one another), six enforceable Fundamental Rights (plus non-enforceable Directive Principles guiding social/economic policy), and Secularism.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Identifying Abuse of Power vs Minority Protection',
        problem: 'How do Fundamental Rights protect BOTH against arbitrary state officers AND against majority domination?',
        steps: [
          'Against officials: If an officer or minister discriminates or detains someone unfairly, citizens can challenge it in court under Equality/Freedom/Constitutional Remedies.',
          'Against majority domination: Cultural, Educational, and Religious Rights stop an electoral majority from banning minority languages or schools.',
        ],
        answerCheck: 'Covers both vertical state checks and horizontal majority-minority safeguards ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Treating Directive Principles of State Policy as enforceable in courts like Fundamental Rights',
        whyItHappens: 'Both sit in the Constitution.',
        howToAvoid: 'Fundamental Rights (Part III) are justiciable in court; Directive Principles (Part IV) guide governments toward social/economic justice.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-16-1',
        difficulty: 'basic',
        question: 'Why are powers separated among the Legislature, Executive, and Judiciary in India?',
        hint: 'Preventing concentration of unchecked authority.',
        solution: 'To prevent misuse of power by any single branch—each organ exercises distinct roles and acts as a check on the other two.',
      },
      {
        id: 'pq-8-sst-16-2',
        difficulty: 'intermediate',
        question: 'What is federalism, and what are the three tiers of government in India?',
        hint: 'Centre, states, and villages/towns.',
        solution: 'Federalism means having more than one level of government in a country with constitutionally defined powers. India has three tiers: Union (Central) government, State governments, and Panchayati Raj / Municipal local governments.',
      },
      {
        id: 'pq-8-sst-16-3',
        difficulty: 'challenging',
        question: 'Why did the Constituent Assembly adopt universal adult suffrage right from the start despite widespread illiteracy in 1947?',
        hint: 'Contrast colonial fear of uneducated voters with democratic equality.',
        solution: 'Freedom-struggle leaders believed every adult citizen—regardless of wealth, gender, or schooling—had the right to choose their rulers and learn democratic responsibility through participation.',
      },
    ],
    recap: ['Can I explain all five features of the Indian Constitution and name all six Fundamental Rights?'],
    verification: { source: 'NCERT Class 8 Civics Ch. 1 core concepts', status: 'verified-core' },
  },

  '8:social-science:understanding secularism': {
    topicTitle: 'Indian Secularism: Principled Distance & Religious Freedom',
    duration: '16 mins',
    description: 'Explain why separating religion from state power protects minorities and internal reform, and contrast Indian secularism with US strict separation.',
    objectives: [
      'Define secularism as separating religion from state power and guaranteeing equal religious freedom.',
      'Explain the three objectives of Indian secularism (no religious domination between communities, within a community, or by the state).',
      'Compare Indian "interventionist/principled distance" secularism (banning untouchability) with American strict non-interference.',
    ],
    prerequisites: ['Fundamental Right to Freedom of Religion (Ch. 1).'],
    keyFormulasOrConcepts: [
      { label: 'Three Objectives of Indian Secularism', formulaOrRule: '1. No religious group dominates another | 2. No members dominate co-religionists | 3. State neither imposes a religion nor strips religious freedom' },
      { label: 'Three Strategies', formulaOrRule: 'Distancing (govt schools don’t promote one faith) | Non-interference (exceptions like Sikh turban) | Intervention (banning untouchability/caste exclusion)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. How Indian Secularism Balances Freedom & Reform',
        content: [
          'Why separate religion from the state? Because without separation, a majority religious group could control state machinery to discriminate against minorities (as seen in state-backed discrimination historically) or silence internal reformers.',
          'Unlike the US Constitution—where state and religion strictly stay out of each other’s affairs—the Indian Constitution maintains principled distance: government schools cannot celebrate one religion’s festival exclusively, Sikhs are exempted from helmet rules to respect turbans (non-interference), YET the state intervened legally to ban untouchability and ensure equal inheritance rights (intervention for equality).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Government Schools Don’t Celebrate One Religion’s Festival',
        problem: 'Why do Indian government schools observe national holidays for festivals of diverse faiths rather than holding religious prayers on school grounds?',
        steps: [
          'A government school represents the secular state serving students of all beliefs and none.',
          'Celebrating one religion inside a state school would violate the state’s neutrality and favour one faith over others.',
        ],
        answerCheck: 'Illustrates Indian state distancing strategy accurately ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking secularism means the state is anti-religion',
        whyItHappens: 'Confusing neutrality with hostility.',
        howToAvoid: 'Secularism protects EVERY citizen’s freedom to practise or change religion—it opposes only state favouritism or religious coercion.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-17-1',
        difficulty: 'basic',
        question: 'State the three core objectives of a secular Indian state.',
        hint: 'Between communities, within communities, and state neutrality.',
        solution: '(1) One religious community does not dominate another; (2) some members do not dominate others within the same religious community; (3) the state neither enforces any particular religion nor takes away citizens’ religious freedom.',
      },
      {
        id: 'pq-8-sst-17-2',
        difficulty: 'intermediate',
        question: 'Give one Indian example each of the state’s "non-interference" strategy and its "intervention" strategy.',
        hint: 'Turban exemption vs untouchability.',
        solution: 'Non-interference: exempting Sikhs wearing turbans from mandatory helmet laws. Intervention: constitutionally abolishing untouchability even though some claimed it as a religious custom.',
      },
      {
        id: 'pq-8-sst-17-3',
        difficulty: 'challenging',
        question: 'How does Indian secularism differ from American secularism?',
        hint: 'Strict separation wall vs principled reform intervention.',
        solution: 'American secularism maintains strict mutual non-interference between Church and State. Indian secularism separates state from any official religion yet permits principled state intervention in religious practices when needed to uphold Fundamental Rights (such as banning untouchability or protecting equal property/family rights).',
      },
    ],
    recap: ['Can I explain the 3 objectives and 3 strategies of Indian secularism?'],
    verification: { source: 'NCERT Class 8 Civics Ch. 2 core concepts', status: 'verified-core' },
  },

  '8:social-science:why do we need a parliament?': {
    topicTitle: 'Parliamentary Democracy: Lok Sabha, Rajya Sabha & Accountability',
    duration: '18 mins',
    description: 'Connect universal adult franchise to Parliament’s three functions: selecting the national executive, controlling/guiding government, and lawmaking.',
    objectives: [
      'Explain why universal adult suffrage and EVM elections give citizens voice and consent.',
      'Compare composition and roles of Lok Sabha (543 elected + majority/coalition executive) and Rajya Sabha (states’ representatives).',
      'Explain Question Hour, Opposition oversight, and reserved SC/ST seats.',
    ],
    prerequisites: ['Parliamentary form of government (Ch. 1).'],
    keyFormulasOrConcepts: [
      { label: 'Parliament Composition', formulaOrRule: 'President + Rajya Sabha (Upper House, max 250) + Lok Sabha (Lower House, 543 elected constituencies)' },
      { label: 'Executive Formation', formulaOrRule: 'Party or coalition holding ≥ 272 Lok Sabha seats forms the Prime Minister & Council of Ministers.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Selecting, Controlling & Informing Government',
        content: [
          'The core idea of democracy is CONSENT of the governed. Because India’s 1950 Constitution gave every adult the vote regardless of education or property, Parliament represents India’s vast diversity—further strengthened by reserved constituencies for Scheduled Castes and Scheduled Tribes.',
          'Once Lok Sabha elections produce a majority (or coalition when no single party clears half of 543 = 272), the PM selects ministers from winning MPs. Parliament holds ministers accountable daily via Question Hour (exposing shortcomings) and controls all government taxation and spending budgets.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Question Hour Matters Even for a Majority Government',
        problem: 'If a ruling party enjoys a clear majority in Lok Sabha, how can opposition MPs still keep ministers accountable?',
        steps: [
          'During Question Hour, any MP can demand written or oral answers on government failures, spending, or shortages in public view.',
          'Media coverage of Question Hour and debates informs citizens nationwide, putting public pressure on ministers to fix problems.',
        ],
        answerCheck: 'Links Question Hour transparency to democratic accountability ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Rajya Sabha members are directly elected by all voters like Lok Sabha MPs',
        whyItHappens: 'Confusing the two Houses.',
        howToAvoid: 'Lok Sabha MPs are directly elected by citizens in constituencies; Rajya Sabha members are elected primarily by State Legislative Assembly MLAs (plus 12 presidential nominees).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-18-1',
        difficulty: 'basic',
        question: 'Name the three components of the Indian Parliament and state the total number of elected Lok Sabha constituencies.',
        hint: 'President + two Houses.',
        solution: 'The President, Rajya Sabha, and Lok Sabha; there are 543 elected Lok Sabha constituencies.',
      },
      {
        id: 'pq-8-sst-18-2',
        difficulty: 'intermediate',
        question: 'What is a coalition government, and when is it formed?',
        hint: 'When no single party wins a majority.',
        solution: 'When no single party wins a majority in the Lok Sabha (at least half the seats), two or more parties with shared interests join together to form a coalition government.',
      },
      {
        id: 'pq-8-sst-18-3',
        difficulty: 'challenging',
        question: 'State the three major functions performed by Parliament after elections.',
        hint: 'Select executive, control/guide, and make laws.',
        solution: '(1) Select the national government (PM and Council of Ministers from the Lok Sabha majority); (2) control, guide, and inform the government via Question Hour, debates, and budget approval; (3) make and amend laws for the country.',
      },
    ],
    recap: ['Can I explain how Lok Sabha majorities form government and how Question Hour holds ministers accountable?'],
    verification: { source: 'NCERT Class 8 Civics Ch. 3 core concepts', status: 'verified-core' },
  },

  '8:social-science:understanding laws': {
    topicTitle: 'Rule of Law, How Laws Are Made & Citizens’ Voice',
    duration: '16 mins',
    description: 'Understand equal Rule of Law vs arbitrary colonial laws, trace how citizens campaigned for the 2005 Domestic Violence Act, and examine unpopular laws.',
    objectives: [
      'Define Rule of Law (all citizens, including officials and PM, are equal before the same law).',
      'Contrast colonial arbitrary laws (1870 Sedition Act, Rowlatt Act) with democratic lawmaking.',
      'Trace how public pressure and women’s organisations led to the Protection of Women from Domestic Violence Act (2005) and why citizens peacefully challenge unpopular laws.',
    ],
    prerequisites: ['Role of Parliament in lawmaking (Ch. 3).'],
    keyFormulasOrConcepts: [
      { label: 'Rule of Law', formulaOrRule: 'No person—rich, official, or Prime Minister—is above the law; no crime/punishment without an established law.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. From Public Demand to Parliamentary Law',
        content: [
          'Contrary to colonial myths, ancient Indian law varied by caste, while British colonial laws were often arbitrary—such as the Sedition Act of 1870 (arresting any critic without trial) or Rowlatt Act (1919). Independent India adopted Rule of Law: equal law for all.',
          'New laws often start with citizens! Women’s groups, Lawyers Collective, and public testimonies pushed Parliament from 1991 through revisions until the Domestic Violence Act (2005, enforced 2006) protected women from physical, verbal, sexual, and economic abuse and guaranteed shared-household residence rights. Conversely, if Parliament passes a municipal/national law seen as unfair (e.g., against street hawkers), citizens can protest peacefully, petition, or approach courts to amend/strike it down.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why the Sedition Act (1870) Violated Rule of Law',
        problem: 'Explain why Indian nationalists opposed the British Sedition Act of 1870.',
        steps: [
          'Under the 1870 Act, anyone protesting or criticising the British government could be arrested without due trial.',
          'True Rule of Law requires clear, fair legal definitions and impartial trials rather than punishing peaceful dissent.',
        ],
        answerCheck: 'Contrasts arbitrary colonial arrest with fair due process ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking only MPs inside Parliament decide what new laws are needed',
        whyItHappens: 'Ignoring civil society campaigns.',
        howToAvoid: 'Cite the 2005 Domestic Violence Act or RTI: citizens, media, and organisations identify problems and pressure Parliament to draft bills.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-19-1',
        difficulty: 'basic',
        question: 'What does "Rule of Law" mean in a democracy?',
        hint: 'Equality regardless of rank or wealth.',
        solution: 'All laws apply equally to all citizens, and no one—not a wealthy citizen, government officer, or Prime Minister—is above the law.',
      },
      {
        id: 'pq-8-sst-19-2',
        difficulty: 'intermediate',
        question: 'How did citizens and women’s groups influence the passing of the 2005 Domestic Violence Act?',
        hint: 'Public meetings, Lawyers Collective draft bill, and Parliamentary Standing Committee.',
        solution: 'Women’s groups voiced domestic abuse at public hearings, Lawyers Collective drafted a comprehensive civil bill, and when an initial 2002 bill fell short, citizen groups lobbied the Parliamentary Standing Committee until a stronger bill passed in 2005.',
      },
      {
        id: 'pq-8-sst-19-3',
        difficulty: 'challenging',
        question: 'If a democratically elected body passes an unpopular or constitutionally unfair law (such as banning harmless street vendors), what lawful steps can citizens take?',
        hint: 'Media, peaceful rallies, petitions, and courts.',
        solution: 'Citizens can criticise it in newspapers/TV/social media, hold peaceful public meetings, petition representatives to amend or repeal it, and challenge its validity in court if it violates Fundamental Rights like livelihood.',
      },
    ],
    recap: ['Can I define Rule of Law and trace citizen participation in making/challenging laws?'],
    verification: { source: 'NCERT Class 8 Civics Ch. 4 core concepts', status: 'verified-core' },
  },

  '8:social-science:judiciary': {
    topicTitle: 'Independent Judiciary, Court Hierarchy & Public Interest Litigation',
    duration: '18 mins',
    description: 'Explain the three roles of India’s judiciary, why judicial independence matters, the District–High–Supreme Court pyramid, and PIL access to justice.',
    objectives: [
      'State the judiciary’s three functions: dispute resolution, judicial review, and upholding law/Fundamental Rights.',
      'Explain how separation of powers keeps judges independent from politicians.',
      'Distinguish civil vs criminal law, describe India’s unified three-tier court pyramid, and explain PIL (Article 21 examples).',
    ],
    prerequisites: ['Separation of powers and Fundamental Rights (Ch. 1).'],
    keyFormulasOrConcepts: [
      { label: 'Court Hierarchy (Integrated)', formulaOrRule: 'District/Subordinate Courts → State High Courts → Supreme Court of India (New Delhi)' },
      { label: 'Civil vs Criminal Law', formulaOrRule: 'Criminal: theft, murder, dowry (FIR → police → jail/fine) | Civil: rent, land, divorce, contract disputes (petition → relief)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Independence, Integrated Pyramid & PIL',
        content: [
          'India has ONE unified judicial system: a higher court’s decision binds lower courts, and citizens dissatisfied with a District or High Court verdict can appeal upward (as in the Sudha Goel dowry case reaching the Supreme Court).',
          'Because poor citizens struggled with court fees, lawyers, and literacy, the Supreme Court introduced Public Interest Litigation (PIL) in the early 1980s: any individual or group—even via a simple postcard or letter!—can petition High Courts or the Supreme Court for public rights (leading to Midday Meals under Right to Food/Life, Art. 21, and bonded labour relief).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Criminal Law vs Civil Law Classification',
        problem: 'Classify each dispute as Civil or Criminal law: (a) A landlord refuses to return a tenant’s rent deposit; (b) A motorcyclist steals a neighbour’s phone.',
        steps: [
          '(a) Private dispute over property/rent agreement → Civil Law (tenant files civil petition).',
          '(b) Theft harming public law and order → Criminal Law (starts with FIR at police station).',
        ],
        answerCheck: 'Matches definitions and legal starting procedures cleanly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking each Indian state has a separate supreme court like some federal countries',
        whyItHappens: 'Applying US dual-court structure to India.',
        howToAvoid: 'India has an INTEGRATED single judicial system headed by one Supreme Court over all High Courts and District Courts.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-20-1',
        difficulty: 'basic',
        question: 'List the three main roles of the Judiciary in India.',
        hint: 'Disputes, Constitution review, and Fundamental Rights.',
        solution: '(1) Dispute resolution (between citizens, states, or centre and states); (2) Judicial review (striking down laws violating the Constitution’s basic structure); (3) Upholding the law and enforcing Fundamental Rights.',
      },
      {
        id: 'pq-8-sst-20-2',
        difficulty: 'intermediate',
        question: 'Distinguish between Civil Law and Criminal Law with one example each.',
        hint: 'Nature of wrong, how case starts, and outcome.',
        solution: 'Criminal law deals with offences considered crimes against society (theft, murder, dowry harassment), begins with a police FIR, and can lead to jail/fine. Civil law deals with disputes over private rights (land, rent, divorce), starts with a court petition, and provides specific relief like rent payment or possession.',
      },
      {
        id: 'pq-8-sst-20-3',
        difficulty: 'challenging',
        question: 'How did Public Interest Litigation (PIL) improve access to justice for poor citizens, and why can delays ("justice delayed is justice denied") weaken it?',
        hint: 'Postcard petitions vs decades-long trials.',
        solution: 'PIL allowed any concerned citizen or NGO to file cases on behalf of disadvantaged people via simple letters/telegrams, expanding Art. 21 to cover food, livelihood, and shelter. However, severe judicial backlogs and years-long delays can leave victims waiting too long for actual relief.',
      },
    ],
    recap: ['Can I distinguish civil vs criminal law, describe the unified court pyramid, and explain PIL?'],
    verification: { source: 'NCERT Class 8 Civics Ch. 5 core concepts', status: 'verified-core' },
  },

  '8:social-science:understanding our criminal justice system': {
    topicTitle: 'Police Investigation, Public Prosecutor, Defence Lawyer & Fair Trial',
    duration: '18 mins',
    description: 'Trace the four key roles in India’s criminal justice process—Police, Public Prosecutor, Defence Lawyer, and Judge—and Constitutional Fair Trial rights.',
    objectives: [
      'Distinguish the role of the police (investigate, file FIR & chargesheet) from the judge (decide guilt/innocence impartially).',
      'State Article 22 arrest rights and D.K. Basu Guidelines.',
      'Explain the four elements of a Fair Trial (open court, defence lawyer, cross-examination, evidence-based verdict).',
    ],
    prerequisites: ['Criminal vs civil law (Ch. 5).'],
    keyFormulasOrConcepts: [
      { label: 'Four Key Players', formulaOrRule: 'Police (investigate/FIR) | Public Prosecutor (represents State) | Defence Lawyer (defends accused) | Judge (impartial umpire)' },
      { label: 'Article 22 & D.K. Basu Rights', formulaOrRule: 'Arrest memo with time/witness | 24-hr magistrate | No torture | Confessions to police NOT admissible as evidence!' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Fair Trial Safeguards (Shanti’s Case Study)',
        content: [
          'In the textbook case where domestic helper Shanti is falsely accused of stealing her employer’s gold chain, police initially bias the investigation and beat her brother—demonstrating why strict rules exist: police can ONLY investigate and file a chargesheet; they NEVER declare anyone guilty!',
          'Under Article 22 and Article 39A (free legal aid for poor accused), an accused must receive a copy of the chargesheet, have a defence lawyer cross-examine prosecution witnesses in an open court, and be judged strictly on evidence ("innocent until proven guilty beyond reasonable doubt").',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Confessions Made to Police Are Not Proof in Court',
        problem: 'Why does Indian law bar courts from using a confession extracted inside a police station as proof of guilt?',
        steps: [
          'Inside police custody, suspects are vulnerable to intimidation or torture to confess quickly.',
          'Barring police-station confessions protects suspects from forced false confessions and forces investigators to gather real independent evidence.',
        ],
        answerCheck: 'Directly connects custody coercion risk to fair-trial evidence rules ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking the Public Prosecutor works personally for the victim to punish anyone accused',
        whyItHappens: 'TV courtroom drama confusion.',
        howToAvoid: 'The Public Prosecutor represents the STATE impartially and must place ALL facts, witnesses, and evidence before the court so justice—not blind conviction—is served.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-21-1',
        difficulty: 'basic',
        question: 'What is an FIR, and can police refuse to register one?',
        hint: 'First Information Report.',
        solution: 'An FIR (First Information Report) is the first written record filed with police when a cognizable offence is reported; police are legally required to register it and give a free copy to the informant.',
      },
      {
        id: 'pq-8-sst-21-2',
        difficulty: 'intermediate',
        question: 'State three D.K. Basu Guidelines that police must follow during an arrest or interrogation.',
        hint: 'Name badges, arrest memo, informing a relative.',
        solution: '(1) Police must wear clear, accurate identification badges; (2) prepare a memo of arrest stating time and date attested by a witness and countersigned by the arrestee; (3) inform a relative or friend within 8–12 hours if outside the district.',
      },
      {
        id: 'pq-8-sst-21-3',
        difficulty: 'challenging',
        question: 'Why did the judge acquit Shanti at the end of her trial, and what features made her trial a "fair trial"?',
        hint: 'Open court, Advocate Roy, cross-examination, and proof beyond reasonable doubt.',
        solution: 'Shanti received a chargesheet copy, was represented by a court-appointed defence lawyer (Art. 39A) who cross-examined witnesses and exposed the real gang, and the judge weighed evidence impartially in open court—acquitting her because guilt was not proved beyond reasonable doubt.',
      },
    ],
    recap: ['Can I distinguish the four criminal justice roles and list Art. 22 + D.K. Basu protections?'],
    verification: { source: 'NCERT Class 8 Civics Ch. 6 core concepts', status: 'verified-core' },
  },

  '8:social-science:understanding marginalisation': {
    topicTitle: 'Understanding Marginalisation: Adivasis, Minorities & Ghettoisation',
    duration: '16 mins',
    description: 'Examine how economic, social, cultural, and political disadvantages push communities like Adivasis and minorities to the margins.',
    objectives: [
      'Define marginalisation and explain how language, customs, poverty, and displacement reinforce exclusion.',
      'Examine Adivasi diversity, stereotypes, and displacement from forests/mineral lands.',
      'Explain why minorities (e.g., Muslims in Sachar Committee indicators) face unequal access and "ghettoisation".',
    ],
    prerequisites: ['Forest livelihoods (History Ch. 4) and Fundamental Rights (Civics Ch. 1).'],
    keyFormulasOrConcepts: [
      { label: 'Marginalisation', formulaOrRule: 'Being pushed to the edge of society with lower power, status, and access to resources/opportunities.' },
      { label: 'Ghettoisation', formulaOrRule: 'Social/economic exclusion driving a minority community to cluster in separated neighbourhoods for safety/solidarity.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Stereotypes, Displacement & Interlinked Disadvantage',
        content: [
          'Adivasis ("original inhabitants", ~8% of India’s population, >500 distinct groups across Jharkhand, Odisha, Chhattisgarh, MP, NE India) are often stereotyped as "exotic, primitive, and backward"—ignoring their deep knowledge of >10,000 medicinal/forest plants and rich languages like Santhali.',
          'Losing forests to timber, mining, dams, and wildlife parks forced displaced Adivasis into low-paid urban/plantation labour, lowering literacy and nutrition. Similarly, economic and social marginalisation reinforce each other among minorities (evidenced by lower access to pucca housing, electricity, and schooling/public jobs documented in the 2005 Sachar Committee Report).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'How Losing Land Triggers Multi-Dimensional Poverty',
        problem: 'Explain why displacing an Adivasi community from forest land harms their culture as well as their income.',
        steps: [
          'Income: They lose forest produce, bamboo/medicine gathering, and farming without getting equivalent skilled urban jobs.',
          'Culture: Sacred groves, ancestor worship sites, language, and community solidarity tied to that landscape break apart in city slums.',
        ],
        answerCheck: 'Connects economic loss directly to cultural dislocation ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Treating Adivasis as a single uniform group with one language and religion',
        whyItHappens: 'Believing Bollywood/textbook stereotypes.',
        howToAvoid: 'Note India has over 500 distinct Adivasi groups with diverse languages (Santhali, Gondi, etc.) and traditions.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-22-1',
        difficulty: 'basic',
        question: 'State two common stereotypes about Adivasis and explain why they are inaccurate.',
        hint: 'Costumes/dancing vs rich languages and forest/metal knowledge.',
        solution: 'Representing Adivasis only in colourful dance costumes and labelling them "primitive/resistant to change" ignores their rich languages, historical empires, iron/metallurgy skills, and forced displacement.',
      },
      {
        id: 'pq-8-sst-22-2',
        difficulty: 'intermediate',
        question: 'Why did the government appoint the Sachar Committee (2005), and what did its findings show?',
        hint: 'Socio-economic status of India’s Muslim community.',
        solution: 'It examined the social, economic, and educational status of Muslims in India and found they lagged behind national averages in basic amenities, schooling, and public-sector employment—demonstrating economic and social marginalisation.',
      },
      {
        id: 'pq-8-sst-22-3',
        difficulty: 'challenging',
        question: 'Explain why economic marginalisation and social marginalisation often reinforce each other.',
        hint: 'Prejudice → lower jobs/schools → ghettoisation → further exclusion.',
        solution: 'Social prejudice can push a group out of better neighbourhoods and jobs into poorer areas; lower income then restricts access to quality education and health, locking future generations into disadvantage.',
      },
    ],
    recap: ['Can I explain Adivasi displacement, minority indicators, and why marginalisation is multi-dimensional?'],
    verification: { source: 'NCERT Class 8 Civics Ch. 7 core concepts', status: 'verified-core' },
  },

  '8:social-science:confronting marginalisation': {
    topicTitle: 'Constitutional Safeguards, SC/ST Act (1989) & Adivasi Rights',
    duration: '18 mins',
    description: 'Explore how Dalits, Adivasis, and minorities invoke Fundamental Rights, the 1989 SC/ST Prevention of Atrocities Act, and the 2006 Forest Rights Act.',
    objectives: [
      'Connect Articles 15 and 17 (abolition of untouchability) and Kabir’s/Rathnam’s resistance to confronting caste.',
      'Explain reservations and the key provisions of the 1989 SC/ST (Prevention of Atrocities) Act and Manual Scavenging laws.',
      'Explain the Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006.',
    ],
    prerequisites: ['Understanding marginalisation (Ch. 7).'],
    keyFormulasOrConcepts: [
      { label: 'Key Protective Laws', formulaOrRule: 'Art. 17: Bans untouchability | 1989 SC/ST Act: Punishes humiliation, land grabbing, violence | 1993/2013: Bans manual scavenging | 2006 Forest Rights Act' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. From Fundamental Rights to Specific Laws',
        content: [
          'Marginalised groups don’t stay passive—Rathnam in Jakmalgur refused humiliating caste rituals and filed a police complaint under the 1989 SC/ST Prevention of Atrocities Act, passed after assertive Dalit mobilisation in the 1970s–80s to punish forced consumption of noxious substances, public humiliation, land seizure, and bonded labour.',
          'Safai Karamchari Andolan petitioned the Supreme Court against manual scavenging (banned in 1993 and strengthened in 2013); C.K. Janu and Adivasi activists won the 2006 Forest Rights Act restoring Adivasis’ traditional rights to homestead land, grazing, and non-timber forest produce.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Reservations Alone Aren’t Enough Without Protective Laws',
        problem: 'Why did India need the 1989 SC/ST Prevention of Atrocities Act even after banning untouchability in Article 17 and providing education/job reservations?',
        steps: [
          'Even after 1950, Dalits and Adivasis demanding equality faced violent backlash, social boycotts, and land seizure in villages.',
          'The 1989 Act defined specific humiliating crimes and harsh penalties to deter caste atrocities directly.',
        ],
        answerCheck: 'Explains why specific criminal deterrence supplements constitutional rights and reservations ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking the 2006 Forest Rights Act gave Adivasis permission to clear whole forests',
        whyItHappens: 'Misreading "forest rights".',
        howToAvoid: 'The 2006 Act corrects historical injustice by recognising traditional homestead, cultivation, grazing, and non-timber produce rights alongside conservation duties.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-23-1',
        difficulty: 'basic',
        question: 'Which two Constitutional Articles directly support Dalits fighting discrimination and untouchability?',
        hint: 'Non-discrimination and untouchability.',
        solution: 'Article 15 (prohibits discrimination based on religion, race, caste, sex, or birthplace) and Article 17 (abolishes untouchability and makes its practice punishable).',
      },
      {
        id: 'pq-8-sst-23-2',
        difficulty: 'intermediate',
        question: 'List two categories of offences specifically punishable under the 1989 SC/ST (Prevention of Atrocities) Act.',
        hint: 'Physical humiliation, bonded labour, or land dispossession.',
        solution: 'Forcing an SC/ST member to drink/eat inedible or obnoxious substances, parading them naked/painted, forcibly occupying or cultivating their allotted land, or forcing bonded labour.',
      },
      {
        id: 'pq-8-sst-23-3',
        difficulty: 'challenging',
        question: 'What did the 2006 Forest Rights Act recognise for Adivasis and traditional forest dwellers?',
        hint: 'Homesteads, non-timber produce, and conservation.',
        solution: 'It recognised their right to live on traditional forest homesteads and cultivable land, collect non-timber forest produce, graze cattle, and participate in conserving forests and biodiversity.',
      },
    ],
    recap: ['Can I connect Articles 15/17, the 1989 SC/ST Act, manual scavenging laws, and the 2006 Forest Rights Act?'],
    verification: { source: 'NCERT Class 8 Civics Ch. 8 core concepts', status: 'verified-core' },
  },

  '8:social-science:public facilities': {
    topicTitle: 'Right to Water, Universal Access & Government’s Role in Public Facilities',
    duration: '16 mins',
    description: 'Explain why essential services like water, sanitation, healthcare, and schooling must remain universal and government-led rather than purely private.',
    objectives: [
      'Explain why the Supreme Court treats safe drinking water as part of the Right to Life (Article 21).',
      'Identify why private profit-seeking companies rarely deliver universal affordable public facilities.',
      'Analyse inequality in Chennai water access and Porto Alegre’s public water model.',
    ],
    prerequisites: ['Fundamental Rights and basic government budgets.'],
    keyFormulasOrConcepts: [
      { label: 'Characteristics of Public Facilities', formulaOrRule: 'Once provided, benefits are shared by many people (schools, clean streets, sanitation, water, electricity).' },
      { label: 'Right to Water', formulaOrRule: 'Part of Right to Life (Art. 21): safe, sufficient, affordable water for all—never priced out for the poor.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why Public Facilities Cannot Be Left Purely to Private Profit',
        content: [
          'In Chennai, wealthy neighbourhoods get municipal water, tankers, and bottled water, whereas poorer slums receive sparse supply—even though waterborne diseases (cholera, dysentery, diarrhoea) kill over 1,600 Indians daily, mostly children under five.',
          'Private companies seek profit; draining anti-malaria swamps or supplying subsidised rural water yields little profit, so they either refuse poor areas or charge steep tariffs (sparking water protests in Bolivia!). Hence government must fund universal access via taxation—while keeping public boards efficient (like Porto Alegre’s transparent public water department).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Evaluating Privatisation of Urban Water Supply',
        problem: 'Why do public-interest critics warn against handing a city’s entire water supply over to private for-profit companies?',
        steps: [
          'Private firms often raise water prices sharply to recover investment and profit (e.g., Bolivia), pricing poor families out of safe water.',
          'Low-income or remote settlements may be neglected unless government strictly enforces universal access and affordable rates.',
        ],
        answerCheck: 'Contrasts profit motive with Article 21 universal access ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking "public" means totally free without funding',
        whyItHappens: 'Forgetting government budgets.',
        howToAvoid: 'Public facilities are funded through taxes paid by citizens plus fair, affordable user fees—ensuring everyone gets clean water/healthcare regardless of wealth.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-24-1',
        difficulty: 'basic',
        question: 'Name four essential public facilities and explain what makes them "public".',
        hint: 'Water, sanitation, electricity, schools, healthcare.',
        solution: 'Drinking water, sanitation, healthcare, and public transport/schools. They are "public" because once provided, their benefits are shared collectively across the community.',
      },
      {
        id: 'pq-8-sst-24-2',
        difficulty: 'intermediate',
        question: 'Why must the government bear primary responsibility for providing public facilities rather than private companies?',
        hint: 'Compare universal need with private profit.',
        solution: 'Essential services like sanitation and clean drinking water are basic rights under Article 21 and yield little profit when priced affordably for poor families, so private firms would underserve low-income areas.',
      },
      {
        id: 'pq-8-sst-24-3',
        difficulty: 'challenging',
        question: 'How did Porto Alegre (Brazil) show that a government-run water department can be both universal and efficient?',
        hint: 'Low infant deaths, transparent budgets, and fair pricing.',
        solution: 'Porto Alegre kept water under a public municipal department, supplied safe water universally at low rates (charging poor households half the basic rate), and reinvested profits directly into expanding supply with citizens’ budget input—dramatically cutting infant mortality.',
      },
    ],
    recap: ['Can I explain Right to Water (Art. 21) and why public provision beats pure private profit?'],
    verification: { source: 'NCERT Class 8 Civics Ch. 9 core concepts', status: 'verified-core' },
  },

  '8:social-science:law and social justice': {
    topicTitle: 'Minimum Wages, Worker/Environment Laws & Enforcement',
    duration: '18 mins',
    description: 'Connect Minimum Wages, workplace safety, child-labour laws, and environmental protection (after the 1984 Bhopal tragedy) to social justice.',
    objectives: [
      'Explain why markets alone exploit workers and consumers without Minimum Wages and safety laws.',
      'Analyse lessons from the 1984 Bhopal Gas Tragedy (Union Carbide double standards and weak inspection).',
      'Explain why laws on paper mean little without strict enforcement and Right to a Healthy Environment (Article 21).',
    ],
    prerequisites: ['Right Against Exploitation and industrial zoning.'],
    keyFormulasOrConcepts: [
      { label: 'Three Protective Roles of Law', formulaOrRule: '1. Protect workers (Minimum Wages, safety) | 2. Protect consumers (weights, quality) | 3. Protect environment (Art. 21 pollution rulings)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why Making Laws Isn’t Enough Without Enforcement',
        content: [
          'Because unemployment leaves poor workers desperate, employers can underpay or skip safety gear unless the state enforces Minimum Wages and safety laws (protecting workers, consumers, and banning hazardous child labour under 14).',
          'In 1984, Union Carbide’s Bhopal pesticide plant leaked lethal methyl isocyanate (MIC), killing thousands and maiming survivors for decades—because UC cut safety systems far below its US West Virginia plant, while Indian officials overlooked safety checks to retain foreign investment. Later Supreme Court rulings (Subhash Kumar vs State of Bihar) affirmed pollution-free air and water as part of Article 21’s Right to Life.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Foreign Firms Moved Hazardous Plants to Developing Nations',
        problem: 'Why did companies like Union Carbide face fewer safety pressures in 1980s Bhopal than in the USA?',
        steps: [
          'Cheaper labour and weaker safety/environmental enforcement cut operating costs drastically.',
          'High unemployment made local officials and workers reluctant to shut down hazardous plants until disaster struck.',
        ],
        answerCheck: 'Explains cost-cutting double standards and weak enforcement accurately ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking passing a law automatically solves worker or pollution problems',
        whyItHappens: 'Ignoring enforcement gaps.',
        howToAvoid: 'Emphasise BOTH making strict laws AND enforcing them through regular inspections, penalties, and citizen vigilance.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-8-sst-25-1',
        difficulty: 'basic',
        question: 'Why do we need a Minimum Wages Act even when workers agree to work for less?',
        hint: 'Urgent poverty vs fair bargaining power.',
        solution: 'Workers facing acute poverty often lack bargaining power and may accept starvation wages; a legal minimum wage prevents exploitation and ensures a basic livelihood.',
      },
      {
        id: 'pq-8-sst-25-2',
        difficulty: 'intermediate',
        question: 'How were safety standards at Union Carbide’s Bhopal plant different from its plant in West Virginia, USA?',
        hint: 'Alarms, pipe sensors, and crew sizes.',
        solution: 'In West Virginia, computerised warning systems, shorter shift staffing, and emergency evacuation plans were maintained, whereas in Bhopal UC cut safety crews, turned off refrigeration/warning systems to save money, and left surrounding slums uninformed.',
      },
      {
        id: 'pq-8-sst-25-3',
        difficulty: 'challenging',
        question: 'How did Supreme Court rulings expand Article 21 (Right to Life) to include environmental protection?',
        hint: 'Healthy air and water for all citizens.',
        solution: 'In cases like Subhash Kumar vs State of Bihar, the Supreme Court declared that the Right to Life under Article 21 includes the enjoyment of pollution-free water and air for full enjoyment of life—requiring government action against polluters without destroying workers’ livelihoods unfairly.',
      },
    ],
    recap: ['Can I explain Minimum Wages, Bhopal safety lessons, and Article 21 environmental rights?'],
    verification: { source: 'NCERT Class 8 Civics Ch. 10 core concepts', status: 'verified-core' },
  },
};
