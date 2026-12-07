import type { ChapterLessonMap } from './types';

export const CLASS_10_ENGLISH_LESSONS: ChapterLessonMap = {
  'top-10-eng-1-1': {
    topicTitle: 'A Letter to God & Dust of Snow: Faith, Irony & Renewal',
    duration: '22 mins',
    description: 'Examine dramatic irony in G.L. Fuentes’s "A Letter to God" alongside Robert Frost’s concise lyric "Dust of Snow".',
    objectives: [
      'Analyse how Lencho’s absolute faith leads to both his letter and his ironic distrust of the post office workers.',
      'Explain how Robert Frost reverses traditional gloomy symbols (crow, hemlock) in "Dust of Snow".',
      'Write point–evidence–explanation answers without retelling the whole plot.',
    ],
    prerequisites: [
      'Familiarity with dramatic irony (when the reader knows something a character does not) and poetic symbolism.',
    ],
    keyFormulasOrConcepts: [
      { label: 'Dramatic Irony', formulaOrRule: 'The reader knows the postmaster and clerks donated the 70 pesos, while Lencho blames them for stealing the missing 30.' },
      { label: 'Imagery Shift (Frost)', formulaOrRule: 'Crow + Hemlock tree (traditionally ominous) → shaking of snow → lifts the speaker’s regretful mood.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. A Letter to God — Faith and Irony',
        content: [
          'Lencho, a hardworking farmer, loses his entire corn crop to a hailstorm. Having no worldly help left, he writes to God asking for 100 pesos to replant and survive until the next harvest.',
          'Moved by Lencho’s faith, the postmaster collects 70 pesos from his own salary and colleagues and signs the envelope as God. Yet Lencho shows zero surprise at receiving money—instead, counting only 70 pesos, he assumes God could never make a mistake and concludes the post office employees took the rest. The contrast between the staff’s generosity and Lencho’s accusation creates the story’s central irony.',
        ],
      },
      {
        sectionTitle: '2. Dust of Snow — Small Moments of Change',
        content: [
          'In just two short quatrains (ABAB CDCD), Frost shows a speaker having a bad day beneath a poisonous hemlock tree when a crow shakes powdery snow onto him.',
          'Rather than darkening his mood further, that small physical surprise saves the rest of the day from regret—suggesting nature heals even through ordinary, unglamorous things.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Answering an Irony Question with Scene Evidence',
        problem: 'Why is the ending of "A Letter to God" ironic?',
        steps: [
          'State the core point: The ending is ironic because Lencho suspects the very people who helped him.',
          'Cite specific story actions: The postmaster raises 70 pesos from his salary and coworkers out of empathy, yet Lencho calls them a bunch of crooks in his second letter.',
          'Explain the effect: The reader appreciates both the postmaster’s quiet charity and how blind certainty can prevent gratitude.',
        ],
        answerCheck: 'Uses point → concrete action → effect without inventing quotations ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Describing Lencho as greedy instead of blindly literal-minded',
        whyItHappens: 'Misreading his second letter asking for the remaining 30 pesos.',
        howToAvoid: 'Note he asks only for what he needs for his family and crop, driven by unshakeable belief that God sent the full 100.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-1-1',
        difficulty: 'basic',
        question: 'Why did the postmaster decide to reply to Lencho’s letter?',
        hint: 'Consider how the postmaster reacted after laughing at the address.',
        solution: 'Though initially amused, the postmaster was deeply moved by Lencho’s unshakeable faith in God and did not want to shake that faith, so he collected money to answer the letter.',
      },
      {
        id: 'pq-10-eng-1-2',
        difficulty: 'intermediate',
        question: 'Why did Robert Frost choose a crow and a hemlock tree rather than a nightingale or rose in "Dust of Snow"?',
        hint: 'Think about the speaker’s initial gloomy state of mind.',
        solution: 'Crows and hemlock (a poisonous plant) traditionally signify sorrow or ill omen, matching the speaker’s regretful mood. Using them proves that even bleak parts of nature can bring unexpected comfort.',
      },
      {
        id: 'pq-10-eng-1-3',
        difficulty: 'challenging',
        question: 'Compare the postmaster’s character with Lencho’s in terms of empathy and perception.',
        hint: 'Contrast who sees the human reality of the situation.',
        solution: 'The postmaster is empathetic, realistic, and humble: he gives anonymously and watches quietly from his office hoping Lencho feels relieved. Lencho is resilient and deeply faithful, yet rigid in perception—capable of trusting the unseen while misjudging real human kindness in front of him.',
      },
    ],
    recap: [
      'Can I explain the dramatic irony in Lencho’s second letter?',
      'Can I explain why Frost’s crow and hemlock reverse expected symbolism?',
    ],
    verification: { source: 'NCERT Class 10 First Flight Ch. 1 study guide', status: 'needs-textbook-check', note: 'Cross-check exact textbook phrasing in class reader if quoting verbatim.' },
  },

  '10:english:nelson mandela: long walk to freedom': {
    topicTitle: 'Apartheid, Courage & Twin Obligations',
    duration: '20 mins',
    description: 'Explore Mandela’s reflections on South Africa’s 1994 democratic inauguration, courage, and the dual liberation of oppressed and oppressor.',
    objectives: [
      'Explain what apartheid was and why the 1994 inauguration in Pretoria marked a historic shift.',
      'Distinguish Mandela’s definition of courage (triumph over fear, not absence of fear).',
      'Explain the "twin obligations" and why oppressors as well as oppressed need freedom.',
    ],
    prerequisites: ['Awareness of racial discrimination and equality as a democratic right.'],
    keyFormulasOrConcepts: [
      { label: 'Twin Obligations', formulaOrRule: '1. Obligation to family, parents, spouse, children | 2. Obligation to community, people, and country' },
      { label: 'Shared Humanity', formulaOrRule: 'Hate is learned, not innate; both oppressor (prisoner of hatred) and oppressed lose humanity.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. The Inauguration & Meaning of Freedom',
        content: [
          'On 10 May 1994, international leaders gathered at the Union Buildings amphitheatre in Pretoria as South Africa installed its first democratic, non-racial government after decades of white-minority apartheid rule.',
          'Mandela traces his own shifting idea of freedom: carefree boyhood freedom → young adult desire for personal/family freedom → realising no Black South African was truly free, turning him from a frightened young man into a bold activist.',
        ],
      },
      {
        sectionTitle: '2. Courage, Love & Twin Obligations',
        content: [
          'Under apartheid, fulfilling one’s duty to one’s country made it impossible for a Black person to live peacefully with family—forcing a painful choice between the twin obligations.',
          'Mandela observes that brave people still feel fear; courage is conquering it. And because people must learn to hate, they can also be taught to love, making reconciliation possible without denying past suffering.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Explaining "The Oppressor Must Be Liberated Too"',
        problem: 'Why does Mandela argue that the oppressor is not truly free?',
        steps: [
          'State Mandela’s reasoning: A person who strips away another’s freedom becomes trapped by prejudice, narrow-mindedness, and hatred.',
          'Link to humanity: Both the victim and the perpetrator have their humanity diminished until injustice ends.',
        ],
        answerCheck: 'Explains moral captivity of the oppressor clearly without invented quotes ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Defining courage as "feeling no fear at all"',
        whyItHappens: 'Misreading Mandela’s point about his comrades.',
        howToAvoid: 'Specify that brave men and women felt fear and triumphed over it.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-2-1',
        difficulty: 'basic',
        question: 'What are the "twin obligations" every person has, according to Mandela?',
        hint: 'One concerns home; the other concerns society.',
        solution: 'Obligations to one’s family (parents, wife, children) and obligations to one’s people, community, and country.',
      },
      {
        id: 'pq-10-eng-2-2',
        difficulty: 'intermediate',
        question: 'How did Mandela’s understanding of freedom change from childhood to adulthood?',
        hint: 'Track the three stages: boy, young man, and political prisoner/leader.',
        solution: 'As a boy, freedom meant running in fields and swimming freely; as a student, it meant staying out at night and choosing his own work. Later he saw those were illusions—real freedom meant dignity and political equality for all his fellow citizens.',
      },
      {
        id: 'pq-10-eng-2-3',
        difficulty: 'challenging',
        question: 'Why did the South African military generals saluting Mandela carry special symbolic weight at the inauguration?',
        hint: 'Contrast their past role under apartheid with their loyalty to a democratic constitution.',
        solution: 'Only a few years earlier, the same defence and police forces would have arrested Mandela under apartheid laws. Their salute symbolised that the state’s armed power now respected a democratically elected, non-racial government.',
      },
    ],
    recap: [
      'Can I explain Mandela’s twin obligations and view of courage?',
      'Can I trace the three stages of how his idea of freedom matured?',
    ],
    verification: { source: 'NCERT Class 10 First Flight Ch. 2 study guide', status: 'verified-core' },
  },

  '10:english:fire and ice': {
    topicTitle: 'Fire and Ice: Compressed Metaphor & Destruction',
    duration: '14 mins',
    description: 'Interpret Robert Frost’s nine-line poem contrasting fiery desire and icy hatred as forces capable of destroying human society.',
    objectives: [
      'Identify what "fire" (uncontrolled desire/greed) and "ice" (hatred/indifference) symbolise.',
      'Analyse the poem’s rhyme scheme (ABAABCBCB) and understated irony.',
    ],
    prerequisites: ['Concept of metaphor and symbolism in poetry.'],
    keyFormulasOrConcepts: [
      { label: 'Central Symbols', formulaOrRule: 'Fire = uncontrolled desire, greed, fury | Ice = cold hatred, intolerance, indifference' },
      { label: 'Form', formulaOrRule: '9 lines, compact rhyme scheme ABAABCBCB, contrasting cosmic end with human emotions.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Desire vs Hatred',
        content: [
          'Opening with two popular scientific/apocalyptic scenarios (world ending in fire vs ice), Frost shifts the debate inward to human psychology.',
          'Having experienced intense passion/desire, the speaker leans toward fire; yet knowing how bitter hatred isolates and freezes empathy, he recognises ice is equally lethal.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Explaining Frost’s Understated Tone',
        problem: 'How does the phrase "would suffice" at the end strengthen the poem’s warning?',
        steps: [
          'Notice the contrast between catastrophic subject (the end of the world) and calm, conversational understatement ("is also great / And would suffice").',
          'That cool restraint mirrors the quiet deadliness of icy hatred and makes the warning hit harder than melodrama.',
        ],
        answerCheck: 'Connects tone/diction directly to thematic effect ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Reading "Fire and Ice" only as a literal weather/climate prediction',
        whyItHappens: 'Missing the explicit link to human desire and hate.',
        howToAvoid: 'Always connect fire to unchecked desire/greed and ice to cold hatred/indifference.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-3-1',
        difficulty: 'basic',
        question: 'What human emotions do "fire" and "ice" represent in the poem?',
        hint: 'One is hot and impulsive; the other is cold and unforgiving.',
        solution: 'Fire represents uncontrolled desire, greed, and passionate fury; ice represents cold hatred, hostility, and indifference.',
      },
      {
        id: 'pq-10-eng-3-2',
        difficulty: 'intermediate',
        question: 'Why does the speaker say he has "tasted of desire" and also knows "enough of hate"?',
        hint: 'Show how personal experience informs both halves of the poem.',
        solution: 'He draws on human experience rather than distant astronomy: he knows how destructive unchecked craving ("fire") can be, yet also recognises that cold, unyielding hatred ("ice") destroys relationships and communities just as surely.',
      },
      {
        id: 'pq-10-eng-3-3',
        difficulty: 'challenging',
        question: 'Write a short analytical paragraph explaining how the compact 9-line structure suits the theme of "Fire and Ice".',
        hint: 'Consider economy of words and the abruptness of destruction.',
        solution: 'The poem’s brevity and tight rhyme scheme (ABAABCBCB) leave no room for wasted ornament, mirroring how quickly unchecked desire or quiet hatred can bring ruin. Its abrupt final line leaves the reader reflecting on emotional self-control.',
      },
    ],
    recap: ['Can I explain the symbolism of fire and ice and the effect of understatement?'],
    verification: { source: 'NCERT Class 10 First Flight poem study guide', status: 'verified-core' },
  },

  '10:english:two stories about flying': {
    topicTitle: 'His First Flight & The Black Aeroplane: Overcoming Fear',
    duration: '20 mins',
    description: 'Compare Liam O’Flaherty’s story of a hesitant young seagull with Frederick Forsyth’s mysterious storm-flight narrative.',
    objectives: [
      'Trace how hunger and family tough love push the young seagull to take his first flight.',
      'Analyse suspense and the unexplained rescue in "The Black Aeroplane".',
      'Compare how fear and risk operate differently in both stories.',
    ],
    prerequisites: ['Reading narrative prose for character motivation and suspense.'],
    keyFormulasOrConcepts: [
      { label: 'His First Flight', formulaOrRule: 'Fear of failure vs instinct; hunger breaks paralysis when he dives for fish.' },
      { label: 'The Black Aeroplane', formulaOrRule: 'Overconfidence (flying into storm for breakfast) → instrument failure → mysterious guide → open ending.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. His First Flight (Liam O’Flaherty)',
        content: [
          'While his younger sister and brothers already fly, the young seagull is convinced his wings will never support him over the vast sea.',
          'His parents scold and starve him on the ledge until his mother flies close with a piece of fish and halts just out of reach. Maddened by hunger, he dives, falls outward in terror—and feels his wings spread naturally on the wind.',
        ],
      },
      {
        sectionTitle: '2. The Black Aeroplane (Frederick Forsyth)',
        content: [
          'Flying an old Dakota from Paris toward England, the narrator ignores storm clouds instead of turning back because he wants to reach home for an English breakfast.',
          'Inside the black storm, his compass spins and radio dies. A pilot in a strange black aeroplane with no wing lights guides him safely to a runway—yet the control tower confirms no other plane was on radar that night.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Comparing Two Turning Points',
        problem: 'How does the young seagull’s motivation differ from the Dakota pilot’s risk-taking?',
        steps: [
          'The seagull suffers from paralysing self-doubt until hunger forces a leap of necessity.',
          'The Dakota pilot suffers from impatience/overconfidence, flying into a dangerous storm to get home early, and relies on an unexplained guide when instruments fail.',
        ],
        answerCheck: 'Contrasts fear-paralysis with risky impatience clearly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Claiming the mother seagull hated her chick by withholding food',
        whyItHappens: 'Taking her tactic at face value.',
        howToAvoid: 'Explain her strategy: starvation and teasing with fish pushed him past mental fear so he discovered he could already fly.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-4-1',
        difficulty: 'basic',
        question: 'What forced the young seagull to finally take off from the ledge?',
        hint: 'His mother hovered near him holding something.',
        solution: 'Extreme hunger drove him to dive at the piece of fish held in his mother’s beak just out of reach.',
      },
      {
        id: 'pq-10-eng-4-2',
        difficulty: 'intermediate',
        question: 'Why did the narrator fly his Dakota straight into the storm instead of returning to Paris?',
        hint: 'Think about fuel, distance, and his desire to get home.',
        solution: 'He knew he did not have enough fuel to fly around the storm north or south, and he badly wanted to be home in England in time for breakfast rather than turn back to Paris.',
      },
      {
        id: 'pq-10-eng-4-3',
        difficulty: 'challenging',
        question: 'What makes the ending of "The Black Aeroplane" deliberately mysterious?',
        hint: 'Compare the narrator’s experience in the clouds with the control tower’s radar report.',
        solution: 'The narrator clearly followed a black plane’s pilot safely through zero visibility to land, yet the woman at the control centre says no other aircraft was flying in the storm and nothing else appeared on radar—leaving open whether it was a guardian spirit, hallucination of calm instinct, or unexplained miracle.',
      },
    ],
    recap: ['Can I explain the mother seagull’s strategy and the mystery ending of the Dakota flight?'],
    verification: { source: 'NCERT Class 10 First Flight Ch. 3 study guide', status: 'verified-core' },
  },

  '10:english:a tiger in the zoo': {
    topicTitle: 'A Tiger in the Zoo: Confinement vs Wild Freedom',
    duration: '15 mins',
    description: 'Analyse Leslie Norris’s poetic contrast between a caged zoo tiger and a tiger prowling in its natural forest habitat.',
    objectives: [
      'Trace the alternating structure between zoo cage stanzas and wild jungle/village-edge stanzas.',
      'Identify imagery, personification ("he"), and oxymoronic tension ("quiet rage").',
    ],
    prerequisites: ['Understanding contrast and imagery in lyric poetry.'],
    keyFormulasOrConcepts: [
      { label: 'Structure', formulaOrRule: 'Stanza 1 (Zoo) → Stanzas 2–3 (Wild/Village) → Stanzas 4–5 (Zoo at night)' },
      { label: 'Quiet Rage', formulaOrRule: 'Oxymoron capturing suppressed power locked inside a concrete cell.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Space, Movement & Suppressed Power',
        content: [
          'In the zoo, the tiger takes only a few restricted steps along his cage on silent velvet pads, burning with quiet rage because he cannot act on his strength.',
          'In contrast, the wild tiger lurks in tall shadow grass near a water hole to hunt plump deer or snarls around jungle-edge houses—exercising natural instinct and territory.',
          'At night, locked behind bars, the caged tiger ignores visitors and stares with brilliant eyes at brilliant stars—suggesting longing for open freedom.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Analysing Contrast Across Stanzas',
        problem: 'Why does the poet alternate between zoo scenes and jungle scenes instead of describing only the cage?',
        steps: [
          'Showing the tiger in tall grass and near the water hole reminds the reader of what a tiger is built to be: powerful, free, and vital to the forest.',
          'Returning immediately to the concrete cell sharpens the tragedy of captivity and boredom.',
        ],
        answerCheck: 'Explains structural contrast and emotional effect ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Treating "quiet rage" as calmness',
        whyItHappens: 'Focusing on the word "quiet" alone.',
        howToAvoid: 'Note it is an oxymoron: intense anger held back only because bars block action.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-5-1',
        difficulty: 'basic',
        question: 'Why does the tiger ignore visitors at the zoo?',
        hint: 'Consider his powerlessness inside the concrete cell.',
        solution: 'His strength is locked behind bars, so he feels helpless and indifferent toward curious onlookers.',
      },
      {
        id: 'pq-10-eng-5-2',
        difficulty: 'intermediate',
        question: 'Explain the poetic device and meaning behind "quiet rage".',
        hint: 'Two opposing ideas placed side by side.',
        solution: '"Quiet rage" is an oxymoron: the tiger is furious at being caged ("rage"), yet pacing silently in futility ("quiet") because he cannot break free.',
      },
      {
        id: 'pq-10-eng-5-3',
        difficulty: 'challenging',
        question: 'What does the final image of the tiger staring at the brilliant stars convey?',
        hint: 'Contrast the artificial zoo lights and patrolling cars with the open night sky.',
        solution: 'Hearing patrolling cars below, his bright eyes look upward at distant stars—highlighting his yearning for boundless natural freedom beyond human confinement.',
      },
    ],
    recap: ['Can I contrast the caged tiger with the wild tiger using specific poetic devices?'],
    verification: { source: 'NCERT Class 10 First Flight poem study guide', status: 'verified-core' },
  },

  '10:english:from the diary of anne frank': {
    topicTitle: 'Anne Frank’s Diary: Voice, Wit & Classroom Conflict',
    duration: '20 mins',
    description: 'Explore why Anne treated her diary "Kitty" as a true friend, and how her humour resolved Mr Keesing’s essay punishments.',
    objectives: [
      'Understand Anne’s loneliness despite having a loving family and friends, and why she names her diary "Kitty".',
      'Analyse Anne’s witty arguments with Mr Keesing over talking in class.',
    ],
    prerequisites: ['Brief historical context of WWII hiding in Amsterdam.'],
    keyFormulasOrConcepts: [
      { label: 'Confidante', formulaOrRule: 'Anne believes "paper has more patience than people" because she lacks a friend to share deepest thoughts.' },
      { label: 'Character Tone', formulaOrRule: 'Candid, self-aware, witty, and resilient rather than self-pitying.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why Anne Needs a Diary',
        content: [
          'Though surrounded by loving parents, her sister Margot, and about thirty acquaintances, Anne feels she can only talk about ordinary everyday things with them, not her inner thoughts—so she treats her diary, named Kitty, as a trusted friend.',
        ],
      },
      {
        sectionTitle: '2. Mr Keesing and the Chatterbox Essays',
        content: [
          'Annoyed by Anne’s talking during maths lessons, Mr Keesing assigns three escalating essays ("A Chatterbox", "An Incorrigible Chatterbox", and "Quack, Quack, Quack, Said Mistress Chatterbox").',
          'Anne defends talkativeness playfully as a student trait inherited from her mother, and for the third essay writes a clever verse fable (with her friend Sanne’s help) about a father swan biting his noisy ducklings—turning the joke around so gently that Mr Keesing laughs and stops punishing her.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Evaluating Anne’s Humour Under Pressure',
        problem: 'How does Anne’s third essay change Mr Keesing’s attitude toward her?',
        steps: [
          'Instead of sulking or arguing rudely, Anne uses verse satire (the swan-and-ducklings fable) to mirror Mr Keesing’s own strictness playfully.',
          'Mr Keesing appreciates the wit, reads the poem aloud to classes, and allows Anne to talk afterwards without extra homework.',
        ],
        answerCheck: 'Explains cause, literary method (verse satire), and outcome accurately ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Describing Anne as disrespectful toward Mr Keesing',
        whyItHappens: 'Forgetting she completes every punishment thoughtfully.',
        howToAvoid: 'Note she respects him as a teacher (even calling him old-fashioned affectionately) while using clever persuasion.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-6-1',
        difficulty: 'basic',
        question: 'Why did Anne decide to provide a brief sketch of her life before beginning her entries to Kitty?',
        hint: 'Imagine someone reading the diary later without knowing her background.',
        solution: 'She felt no one would understand her entries to Kitty right away unless she introduced her family, childhood, and school life first.',
      },
      {
        id: 'pq-10-eng-6-2',
        difficulty: 'intermediate',
        question: 'How did Anne justify her talkativeness in her first essay for Mr Keesing?',
        hint: 'She offered two playful reasons—one about students, one about heredity.',
        solution: 'She argued that talking is a student’s natural trait, promised to try to keep it under control, and joked she could never completely cure it because her mother talked just as much—and little can be done about inherited traits.',
      },
      {
        id: 'pq-10-eng-6-3',
        difficulty: 'challenging',
        question: 'What qualities of Anne Frank’s personality emerge from this diary excerpt?',
        hint: 'Consider self-reflection, honesty, intelligence, and humour.',
        solution: 'Anne comes across as perceptive and honest (recognising the gap between casual friends and true emotional intimacy), deeply affectionate toward her grandmother and family, and remarkably witty and confident in turning classroom punishment into creative expression.',
      },
    ],
    recap: ['Can I explain why Anne kept a diary and how she won over Mr Keesing?'],
    verification: { source: 'NCERT Class 10 First Flight Ch. 4 study guide', status: 'verified-core' },
  },

  '10:english:how to tell wild animals': {
    topicTitle: 'How to Tell Wild Animals: Comic Exaggeration & Rhyme',
    duration: '14 mins',
    description: 'Enjoy Carolyn Wells’s humorous poem using absurd "field guide" advice, intentional misspellings, and brisk rhyme.',
    objectives: [
      'Identify how humour arises from dangerous situations described as polite identification clues.',
      'Notice poetic licence (e.g., "lept and lep", "dyin") used to keep rhythm and rhyme.',
    ],
    prerequisites: ['Rhyme scheme and humour/hyperbole basics.'],
    keyFormulasOrConcepts: [
      { label: 'Comic Irony / Hyperbole', formulaOrRule: 'Suggesting you identify a lion, tiger, leopard, or bear ONLY while it is eating or hugging you to death.' },
      { label: 'Poetic Licence', formulaOrRule: 'Bending normal spelling/grammar ("lep", "lept") for comic effect and strict ABABCC rhyme.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Humour Through Absurd "Safety" Advice',
        content: [
          'Each six-line stanza pretends to teach wildlife identification: an Asian Lion roars as you die; a Bengal Tiger has black stripes on yellow and eats you; a Leopard’s spots won’t stop it leaping repeatedly; a Bear hugs hard enough to kill; a Hyena smiles while a Crocodile weeps false tears; a Chameleon blends invisibly into a tree.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Spotting Poetic Licence and Humour',
        problem: 'Why does the poet tell readers you can recognise a bear by its hard "hug"?',
        steps: [
          'A "bear hug" sounds warm and friendly in everyday speech, creating comic contrast with a lethal squeeze.',
          'Pretending a fatal encounter is a helpful clue is the central joke running through every stanza.',
        ],
        answerCheck: 'Explains pun/contrast and absurd exaggeration cleanly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Taking the poem literally as a serious zoology lesson',
        whyItHappens: 'Missing the playful satirical tone.',
        howToAvoid: 'Focus on the joke: by the time the "test" works, the observer would already be eaten!',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-7-1',
        difficulty: 'basic',
        question: 'How does the poem say you can distinguish a hyena from a crocodile?',
        hint: 'Compare their facial expressions in popular sayings.',
        solution: 'Hyenas are described as coming with merry smiles, whereas crocodiles weep (a play on "crocodile tears").',
      },
      {
        id: 'pq-10-eng-7-2',
        difficulty: 'intermediate',
        question: 'Give one example of poetic licence in the poem and explain why the poet uses it.',
        hint: 'Look at the leopard stanza.',
        solution: 'The poet alters "leaped" and "leap" to "lept" and "lep" to fit the meter and mimic the rapid bounce of the leopard’s attack playfully.',
      },
      {
        id: 'pq-10-eng-7-3',
        difficulty: 'challenging',
        question: 'Why is the final stanza about the chameleon a witty ending?',
        hint: 'Notice what happens if you see NOTHING on the tree.',
        solution: 'After five noisy, lethal predators, the tiny chameleon has no ears or wings—and because of camouflage, if there is nothing visible on the tree, that very absence proves a chameleon is there.',
      },
    ],
    recap: ['Can I identify humour, poetic licence, and animal traits in the poem?'],
    verification: { source: 'NCERT Class 10 First Flight poem study guide', status: 'verified-core' },
  },

  '10:english:the hundred dresses i': {
    topicTitle: 'The Hundred Dresses I: Isolation, Teasing & Maddie’s Silence',
    duration: '18 mins',
    description: 'Examine Wanda Petronski’s quiet dignity, Peggy’s teasing game, and Maddie’s guilty complicity as a silent bystander.',
    objectives: [
      'Understand why Wanda sits in the back corner (Room 13) and claims to own 100 dresses.',
      'Contrast Peggy’s active mocking with Maddie’s uncomfortable bystander guilt.',
    ],
    prerequisites: ['Understanding character contrast and bystander conflict.'],
    keyFormulasOrConcepts: [
      { label: 'Bystander Dilemma', formulaOrRule: 'Maddie hates the teasing because she too wears hand-me-downs, yet stays silent out of fear of becoming the next target.' },
      { label: 'Symbol of the 100 Dresses', formulaOrRule: 'Represents Wanda’s artistic imagination and wish for dignity despite wearing one faded blue dress daily.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Wanda, Peggy, and Maddie',
        content: [
          'Wanda Petronski, a quiet Polish-American girl living on Boggins Heights (whose feet are often muddy from the walk), wears the same clean faded blue dress every day. When girls brag about clothes, Wanda calmly claims she has a hundred dresses lined up in her closet.',
          'Peggy, popular and talented, treats questioning Wanda about her dresses as harmless fun—rationalising that Wanda is obviously lying. Maddie, Peggy’s poor best friend, feels uneasy because she wears Peggy’s old dresses made over by her mother, yet tears up the note she starts writing to Peggy because she lacks the courage to speak up.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Analysing Maddie’s Conflict',
        problem: 'Why did Maddie feel just as uncomfortable as Wanda during the "hundred dresses" game, yet do nothing?',
        steps: [
          'Maddie was poor herself and knew how humiliating it felt to be mocked for clothes.',
          'However, she feared losing Peggy’s friendship or becoming the target of the girls’ teasing next—showing how fear silences bystanders.',
        ],
        answerCheck: 'Explains both empathy and cowardice accurately ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Seeing Peggy as purely cruel in every aspect',
        whyItHappens: 'Ignoring Eleanor Estes’s nuanced portrait.',
        howToAvoid: 'Note Peggy protects smaller children and animals and genuinely convinces herself she isn’t cruel—showing how casual teasing can still deeply hurt someone.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-8-1',
        difficulty: 'basic',
        question: 'Where did Wanda sit in the classroom, and why did no one notice her absence on Monday and Tuesday?',
        hint: 'Consider Boggins Heights mud and her quietness.',
        solution: 'She sat in the corner of the last row in Room 13 where rough boys with muddy shoes sat. Because she was very quiet and had few friends, nobody noticed her absence until Wednesday.',
      },
      {
        id: 'pq-10-eng-8-2',
        difficulty: 'intermediate',
        question: 'Why did Maddie tear up the note she started writing to Peggy?',
        hint: 'Think of her fear about Peggy’s reaction and her own hand-me-down clothes.',
        solution: 'She feared Peggy might turn the teasing onto her next if she defended Wanda, especially since Maddie wore Peggy’s altered hand-me-down dresses.',
      },
      {
        id: 'pq-10-eng-8-3',
        difficulty: 'challenging',
        question: 'What does Wanda’s claim about owning a hundred dresses reveal about her character before Part II even begins?',
        hint: 'Consider dignity, pride, and imagination in the face of poverty.',
        solution: 'Her calm insistence—without anger or tears—shows quiet pride and an imaginative inner life. Rather than begging for pity over having one faded dress, she creates a dignified shield for herself.',
      },
    ],
    recap: ['Can I distinguish Peggy’s blind teasing from Maddie’s guilty silence?'],
    verification: { source: 'NCERT Class 10 First Flight Ch. 5 study guide', status: 'verified-core' },
  },

  '10:english:the ball poem': {
    topicTitle: 'The Ball Poem: Growing Up & Epistemology of Loss',
    duration: '15 mins',
    description: 'Explore John Berryman’s reflection on a boy losing his ball into the harbour and learning to accept irreplaceable loss.',
    objectives: [
      'Understand why the speaker refuses to offer the boy a dime to buy another ball.',
      'Explain what "the epistemology of loss" means in the boy’s transition from childhood.',
    ],
    prerequisites: ['Symbolism in lyric poetry.'],
    keyFormulasOrConcepts: [
      { label: 'Symbolism of the Ball', formulaOrRule: 'Stands not merely for a cheap toy, but all cherished memories of childhood innocence.' },
      { label: 'Epistemology of Loss', formulaOrRule: 'Learning the nature of loss—how to stand up and carry on knowing some things cannot be bought back.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why Money Is "External"',
        content: [
          'Watching a boy stare after his bouncing ball into harbour water, the speaker resists saying "there are other balls" or handing him a coin to buy a replacement.',
          'In a world of possessions, money can replace an object, NOT the memories attached to the original ball. By standing still and grieving, the boy begins learning a hard adult lesson: how to bear loss and move forward.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why the Speaker Does Not Intervene',
        problem: 'Why would giving the boy money for a new ball spoil the lesson he is learning?',
        steps: [
          'A new ball is cheap, yet it cannot restore the childhood days attached to the lost ball.',
          'Letting him face the grief quietly teaches resilience and responsibility in a world where things are continually lost.',
        ],
        answerCheck: 'Links "money is external" to emotional maturity ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking the speaker is cold-hearted toward the crying boy',
        whyItHappens: 'Misreading non-interference as indifference.',
        howToAvoid: 'Show that the speaker feels deeply for the boy ("shaking grief fixes the boy"), yet knows true comfort comes from inner resilience, not a coin.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-9-1',
        difficulty: 'basic',
        question: 'Where did the boy’s ball go, and how did he react immediately after?',
        hint: 'Picture the street leading down to the water.',
        solution: 'The ball bounced down the street and fell into the harbour water. The boy stood trembling and staring rigidly down at the water where his young days had gone.',
      },
      {
        id: 'pq-10-eng-9-2',
        difficulty: 'intermediate',
        question: 'What does the poet mean by calling money "external"?',
        hint: 'Compare material price with emotional attachment.',
        solution: 'Money is outside the heart: it can buy a duplicate physical ball, but it cannot restore emotional memories or heal the inner sense of loss.',
      },
      {
        id: 'pq-10-eng-9-3',
        difficulty: 'challenging',
        question: 'Explain what the boy is learning about "how to stand up" at the end of the poem.',
        hint: 'Connect loss to growing up.',
        solution: 'He is learning the "epistemology of loss"—understanding that loss is inevitable in life and learning to endure grief calmly and stand back up with maturity.',
      },
    ],
    recap: ['Can I explain the ball’s symbolism and why "money is external"?'],
    verification: { source: 'NCERT Class 10 First Flight poem study guide', status: 'verified-core' },
  },

  '10:english:the hundred dresses ii': {
    topicTitle: 'The Hundred Dresses II: Regret, Forgiveness & Moral Resolve',
    duration: '18 mins',
    description: 'Follow the aftermath of Mr Petronski’s letter, Wanda’s 100 winning drawings, and Maddie’s vow never to stay silent again.',
    objectives: [
      'Analyse the impact of Mr Petronski’s letter and Wanda’s contest victory on Miss Mason’s class.',
      'Contrast Peggy’s defensive rationalisation with Maddie’s deep moral resolution.',
    ],
    prerequisites: ['Plot and character conflict from The Hundred Dresses I.'],
    keyFormulasOrConcepts: [
      { label: 'Drawing Contest Reveal', formulaOrRule: 'Wanda’s 100 exquisite designs prove her claim was artistic truth, shaming the girls who mocked her.' },
      { label: 'Maddie’s Resolution', formulaOrRule: 'Vows never to stand by silently if anyone is picked on for a strange name or poverty—even if it costs a friendship.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. The Letter, the Drawings & Wanda’s Generosity',
        content: [
          'Mr Petronski writes to Miss Mason explaining the family is moving to a big city where no one will mock their Polish name or yell "Pollack". Miss Mason silently urges the class to reflect on hurt caused by thoughtlessness.',
          'Meanwhile, Wanda wins the girls’ medal easily with a hundred dazzling dress designs lining the classroom walls. When Peggy and Maddie write a friendly letter (asking about the new school instead of apologising directly), Wanda replies warmly at Christmas—gifting the green dress drawing to Peggy and the blue one to Maddie, whose faces she had actually drawn inside the sketches.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Contrasting Peggy’s and Maddie’s Reactions',
        problem: 'How do Peggy and Maddie respond differently after Wanda leaves?',
        steps: [
          'Peggy rationalises her behaviour ("she liked us after all", "my teasing even gave her ideas for drawings") to ease her guilt quickly.',
          'Maddie looks closely at the drawing, feels deeply ashamed of her cowardice, and makes a lasting promise never to stay silent when someone is bullied again.',
        ],
        answerCheck: 'Contrasts rationalisation vs genuine moral growth accurately ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Peggy and Maddie went to Boggins Heights and apologised in person',
        whyItHappens: 'Forgetting the house was already empty.',
        howToAvoid: 'Remember Wanda’s family had already left when they climbed Boggins Heights, so they wrote a friendly letter instead.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-10-1',
        difficulty: 'basic',
        question: 'Why did Wanda’s father decide to move his family to a big city?',
        hint: 'What did he write in his letter to Miss Mason?',
        solution: 'He wrote that Wanda and Jake would not be mocked for their unfamiliar Polish name in a big city with many different kinds of people.',
      },
      {
        id: 'pq-10-eng-10-2',
        difficulty: 'intermediate',
        question: 'What did Maddie discover when she pinned Wanda’s blue dress drawing on her bedroom wall?',
        hint: 'Look closely at the face drawn above the dress.',
        solution: 'Gazing closely at the sketch, Maddie realised the face and head in the drawing looked like her own—just as Peggy’s gift drawing showed Peggy’s face—proving Wanda truly liked them despite their teasing.',
      },
      {
        id: 'pq-10-eng-10-3',
        difficulty: 'challenging',
        question: 'Why is Maddie’s decision at the end of Part II the moral centre of the entire two-part story?',
        hint: 'Connect Part I’s torn-up note with Part II’s resolve.',
        solution: 'In Part I, Maddie remained a silent bystander out of fear of Peggy; in Part II, she realises silence makes her complicit in cruelty and resolves to speak up for others even at the cost of losing Peggy’s friendship.',
      },
    ],
    recap: ['Can I explain the significance of Wanda’s Christmas letter and Maddie’s resolution?'],
    verification: { source: 'NCERT Class 10 First Flight Ch. 6 study guide', status: 'verified-core' },
  },

  '10:english:amanda!': {
    topicTitle: 'Amanda!: Nagging Control vs Imagined Freedom',
    duration: '15 mins',
    description: 'Analyse Robin Klein’s alternating stanzas contrasting parental scolding with a child’s peaceful daydreams.',
    objectives: [
      'Identify how parentheses visually separate Amanda’s inner daydreams from adult instructions.',
      'Analyse the three fantasies (mermaid, orphan, Rapunzel) and what each reveals about Amanda’s desire for autonomy.',
    ],
    prerequisites: ['Understanding speaker voice and tone shifts in poetry.'],
    keyFormulasOrConcepts: [
      { label: 'Parentheses Structure', formulaOrRule: 'Odd stanzas = sharp adult commands | Even parenthetical stanzas = Amanda’s quiet escapist fantasies.' },
      { label: 'Three Escapes', formulaOrRule: 'Mermaid (calm emerald sea) → Orphan (silent barefoot freedom) → Rapunzel (peaceful tower—never letting hair down).' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why Amanda Retreats Into Daydreams',
        content: [
          'Every external stanza bombards Amanda with corrections: stop biting nails, sit straight, finish homework, tidy the room, clean shoes, stop eating chocolate because of acne, stop sulking.',
          'Rather than shouting back, Amanda retreats inside parentheses into solitary, tranquil worlds—especially striking when she wishes she were an orphan or Rapunzel who would NEVER let down her bright hair so no one could disturb her peace.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Interpreting the Rapunzel Twist',
        problem: 'Why does Amanda imagine being Rapunzel yet vow never to let down her bright hair?',
        steps: [
          'In the classic fairy tale, Rapunzel lets down her hair to bring in a rescuer.',
          'Amanda wants the solitude of a quiet tower—not rescue—because constant adult supervision makes being left alone feel like freedom.',
        ],
        answerCheck: 'Explains the fairy-tale reversal clearly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Amanda is angry and rebellious toward everyone',
        whyItHappens: 'Misreading silence as sulking (the very accusation in the final stanza).',
        howToAvoid: 'Point out that Amanda’s fantasies are gentle, quiet, and peaceful—she craves breathing space, not rebellion.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-11-1',
        difficulty: 'basic',
        question: 'Why are stanzas 2, 4, and 6 placed inside parentheses?',
        hint: 'Separate spoken commands from unspoken thoughts.',
        solution: 'They represent Amanda’s quiet inner thoughts and daydreams occurring silently while an adult lectures her aloud.',
      },
      {
        id: 'pq-10-eng-11-2',
        difficulty: 'intermediate',
        question: 'Why does Amanda imagine that silence is golden and freedom is sweet in the "orphan" stanza?',
        hint: 'Contrast constant questioning with quiet wandering.',
        solution: 'As an orphan roaming dusty streets barefoot, she imagines no one would constantly instruct or correct her—showing how overwhelming nagging feels to a growing child.',
      },
      {
        id: 'pq-10-eng-11-3',
        difficulty: 'challenging',
        question: 'Explain the irony in the speaker’s final warning asking Amanda to stop "sulking" so others won’t think the speaker nagged her.',
        hint: 'Who has been nagging in every single odd stanza?',
        solution: 'After five stanzas of relentless criticism, the adult worries more about looking bad ("anyone would think that I nagged at you") than about how Amanda actually feels—proving the exact nagging the adult tries to hide.',
      },
    ],
    recap: ['Can I explain the purpose of parentheses and each of Amanda’s three daydreams?'],
    verification: { source: 'NCERT Class 10 First Flight poem study guide', status: 'verified-core' },
  },

  '10:english:glimpses of india': {
    topicTitle: 'Glimpses of India: Goa, Coorg & Assam',
    duration: '22 mins',
    description: 'Explore three regional sketches—Lucio Rodrigues’s Goan baker, Lokesh Abrol’s Coorg, and Arup Kumar Datta’s Assam tea gardens.',
    objectives: [
      'Identify traditional Goan baking customs (pader, bol, kabai) and community life.',
      'Describe Coorg’s geography, wildlife, Kodava traditions, and adventure appeal.',
      'Trace Assam’s tea legends, plantation harvest seasons, and Rajvir’s curiosity.',
    ],
    prerequisites: ['Reading descriptive/travel prose for cultural and factual details.'],
    keyFormulasOrConcepts: [
      { label: 'Three Sketches', formulaOrRule: '1. A Baker from Goa (tradition/nostalgia) | 2. Coorg (geography/heritage) | 3. Tea from Assam (history/industry)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. A Baker from Goa & Coorg',
        content: [
          'In Goa, Portuguese bread-making survives through the village baker ("pader") whose bamboo staff ("jhang, jhang") wakes households; sweet bread ("bol") is essential for weddings and cakes/bolinhas for Christmas, while bakers’ monthly bills written in pencil on walls signalled steady prosperity.',
          'Coorg (Kodagu), Karnataka’s smallest district midway between Mysore and Mangalore, blends evergreen rainforests, coffee/spice estates, Kodava martial heritage (traditionally permitted firearms without licence, distinctive waist-belt coat kuppia), Kaveri river mahseer fish, and misty Brahmagiri hills.',
        ],
      },
      {
        sectionTitle: '2. Tea from Assam',
        content: [
          'Pranjol (from Assam) and his classmate Rajvir travel by train past endless green tea bushes. Rajvir shares two tea origin legends (Chinese emperor boiling leaves accidentally; Buddhist monk Bodhidharma cutting eyelids) and notes the best second-flush harvest (May–July) when tea arrives at Pranjol’s father’s Dhekiabari Tea Estate.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Comparing Perspectives in Three Travel Sketches',
        problem: 'How do the three authors present regional diversity differently?',
        steps: [
          'A Baker from Goa uses warm childhood nostalgia around one traditional occupation.',
          'Coorg reads like a cultural-ecological travelogue combining landscape, history, and wildlife.',
          'Tea from Assam uses dialogue between two curious boys to blend folklore, facts, and plantation observation.',
        ],
        answerCheck: 'Contrasts tone and narrative style across all three parts accurately ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing the Goan baker’s dress (kabai) with the Kodava coat (kuppia)',
        whyItHappens: 'Both regional garments appear in the same chapter.',
        howToAvoid: 'Kabai = single-piece long frock worn by Goan bakers; Kuppia = long black coat with embroidered waist-belt worn by Kodavus.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-12-1',
        difficulty: 'basic',
        question: 'How could a visitor tell that baking was a profitable profession in traditional Goan villages?',
        hint: 'Think of the baker’s household appearance and monthly accounts.',
        solution: 'The baker, his family, and his servants never starved—they looked happy and prosperous (plump physique), and he collected monthly bills recorded in pencil on walls.',
      },
      {
        id: 'pq-10-eng-12-2',
        difficulty: 'intermediate',
        question: 'What are the two traditional theories about the origin of the Kodavu people of Coorg?',
        hint: 'One links to Alexander’s army; the other links to clothing.',
        solution: 'One account suggests descent from a part of Alexander’s army that moved south and married locals; another suggests Arab origin based on the long black coat with embroidered waist-belt (kuppia) resembling the Arab kuffia.',
      },
      {
        id: 'pq-10-eng-12-3',
        difficulty: 'challenging',
        question: 'Contrast Rajvir’s attitude toward the Assam tea gardens with Pranjol’s.',
        hint: 'Who grew up there and who prepared by reading beforehand?',
        solution: 'Pranjol, born and brought up on a tea plantation, is relaxed and absorbed in detective fiction. Rajvir, visiting for the first time, is full of wonder—having read extensively about tea’s history and flush seasons so he can appreciate the estate knowledgeably.',
      },
    ],
    recap: ['Can I distinguish key cultural details from Goa, Coorg, and Assam?'],
    verification: { source: 'NCERT Class 10 First Flight Ch. 7 study guide', status: 'verified-core' },
  },

  '10:english:the trees': {
    topicTitle: 'The Trees: Nature’s Quiet Rebellion & Renewal',
    duration: '15 mins',
    description: 'Interpret Adrienne Rich’s extended metaphor of indoor trees breaking free overnight into an empty forest.',
    objectives: [
      'Analyse personification as roots, twigs, and boughs strain to escape the veranda.',
      'Understand the symbolic meaning of trees leaving an artificial interior for their natural forest (freedom/renewal).',
    ],
    prerequisites: ['Extended metaphor and personification in modern free verse.'],
    keyFormulasOrConcepts: [
      { label: 'Extended Metaphor', formulaOrRule: 'Indoor potted trees struggling toward the forest symbolize restricted lives/women seeking natural freedom.' },
      { label: 'Free Verse', formulaOrRule: 'No fixed rhyme scheme; vivid verbs (disengage, strain, stumbling, rushes) build quiet urgency.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Breaking Out of Glass Walls',
        content: [
          'For days the forest has been empty—no bird could sit, no insect hide, no sun bury its feet in shadow. Meanwhile, inside a house, decorative trees work silently all night: roots pull out of veranda cracks, leaves strain toward glass, and stiff boughs shuffle like newly discharged patients.',
          'The speaker sits indoors writing long letters, barely mentioning the departure until the glass breaks and the trees stumble out into the wind, shattering the moon like a mirror in the tallest oak’s crown.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Interpreting the "Newly Discharged Patients" Simile',
        problem: 'Why does Adrienne Rich compare moving boughs to newly discharged patients?',
        steps: [
          'Patients leaving a clinic after long confinement are stiff, half-dazed, yet eager to reach the open air.',
          'The simile shows both how cramped indoor life weakened the branches and how urgently they seek freedom outside.',
        ],
        answerCheck: 'Connects simile details to confinement and recovery ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Reading the poem only as trees physically walking down a street',
        whyItHappens: 'Missing the symbolic layer.',
        howToAvoid: 'Connect both levels: ecological restoration (an empty forest needing real trees) AND human/women’s liberation from decorative domestic confinement.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-13-1',
        difficulty: 'basic',
        question: 'What three things cannot happen in a treeless forest according to the opening stanza?',
        hint: 'Birds, insects, and sunlight.',
        solution: 'No bird could sit, no insect could hide, and no sun could bury its feet in shadow.',
      },
      {
        id: 'pq-10-eng-13-2',
        difficulty: 'intermediate',
        question: 'Why does the moon appear "broken like a mirror" at the end of the poem?',
        hint: 'Think of tree branches rising across the full moon.',
        solution: 'As the tall oak branches rush outside and cross in front of the full moon, the canopy breaks the moon’s disc into gleaming fragments—a celebratory image of transformation.',
      },
      {
        id: 'pq-10-eng-13-3',
        difficulty: 'challenging',
        question: 'How does the speaker’s quiet detachment ("scarcely mention the departure of the forest") affect the poem’s mood?',
        hint: 'Consider quiet inevitability.',
        solution: 'By writing ordinary letters as glass breaks and roots move, the speaker suggests that liberation happens naturally and irresistibly—not with loud speeches, but through steady persistence.',
      },
    ],
    recap: ['Can I explain the personification and symbolic layers of "The Trees"?'],
    verification: { source: 'NCERT Class 10 First Flight poem study guide', status: 'verified-core' },
  },

  '10:english:mijbil the otter': {
    topicTitle: 'Mijbil the Otter: Observation, Affection & Travel',
    duration: '18 mins',
    description: 'Follow Gavin Maxwell’s lively account of adopting an Iraqi otter, Mijbil’s playful intelligence, and his chaotic flight to London.',
    objectives: [
      'Describe Mijbil’s playful discoveries with running water, marbles, and ping-pong balls.',
      'Trace the challenges of transporting an exotic animal from Basra to London.',
      'Appreciate how careful observation reveals animal intelligence.',
    ],
    prerequisites: ['Reading biographical/animal nonfiction prose.'],
    keyFormulasOrConcepts: [
      { label: 'Species Naming', formulaOrRule: 'Lutrogale perspicillata maxwelli (Maxwell’s otter), previously unknown to science.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. From Tigris Marshes to London Streets',
        content: [
          'After his dog Jonnie dies, Maxwell decides to keep an otter while living near the Tigris marshes in southern Iraq. Initially aloof for 24 hours, Mijbil soon bonds warmly, plunging ecstatically into bathwater (teaching Maxwell that otters must keep every drop of water moving) and inventing games with marbles and a ping-pong ball on a sloped suitcase.',
          'Flying from Basra to London creates tense comedy when Mijbil shreds his box lining, escapes down the aircraft aisle (sparking a passenger’s cry of "A rat!"), and wins over a helpful air hostess. In London, puzzled passers-by guess Mijbil is everything from a baby seal and walrus to a hippo or brontosaur.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Identifying Mijbil’s Intelligence Through Play',
        problem: 'How does Maxwell show that Mijbil is inventive rather than merely playful?',
        steps: [
          'Mijbil discovers how to turn bathroom taps on with his paws until water flows.',
          'He notices a damaged suitcase’s slope, places a ping-pong ball at the high end, dashes to catch it at the low end, and repeats the game.',
        ],
        answerCheck: 'Uses two specific behavioural observations from the text ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Mijbil behaved aggressively toward the air hostess or Maxwell',
        whyItHappens: 'Misreading the panic on the plane.',
        howToAvoid: 'Note Mijbil only bit the lining trying to escape his cramped box; he calmly bounded onto Maxwell’s knee once calmed.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-14-1',
        difficulty: 'basic',
        question: 'Why did Maxwell decide to keep an otter instead of another dog?',
        hint: 'Consider Camusfearna’s surroundings.',
        solution: 'After losing his dog Jonnie, Maxwell felt Camusfearna in Scotland was ringed by water just a stone’s throw from his door—ideal for keeping an otter.',
      },
      {
        id: 'pq-10-eng-14-2',
        difficulty: 'intermediate',
        question: 'Describe Mijbil’s reaction the first time he was taken into Maxwell’s bathroom.',
        hint: 'How do otters treat still water?',
        solution: 'He went wild with joy in the bathtub, plunging, rolling, and splashing every drop around—showing an otter’s instinct that water must never stay static.',
      },
      {
        id: 'pq-10-eng-14-3',
        difficulty: 'challenging',
        question: 'What did the Londoners’ funny guesses ("hippo", "beaver", "brontosaur") reveal?',
        hint: 'Connect unfamiliarity with Maxwell’s otter.',
        solution: 'They showed how rare otters were in urban London—and gave comic contrast to the fact that Mijbil belonged to a race previously unclassified by zoologists.',
      },
    ],
    recap: ['Can I give specific examples of Mijbil’s curiosity and intelligence?'],
    verification: { source: 'NCERT Class 10 First Flight Ch. 8 study guide', status: 'verified-core' },
  },

  '10:english:fog': {
    topicTitle: 'Fog: Extended Metaphor & Quiet Observation',
    duration: '12 mins',
    description: 'Examine Carl Sandburg’s six-line free-verse poem comparing approaching harbour fog to a silent cat.',
    objectives: [
      'Explain the extended metaphor comparing fog to a cat across arrival, sitting, and departure.',
      'Notice how free verse and minimal imagery create stillness.',
    ],
    prerequisites: ['Metaphor and free verse.'],
    keyFormulasOrConcepts: [
      { label: 'Extended Metaphor', formulaOrRule: 'Fog = Cat: creeps on "little cat feet" → sits looking over harbour and city on silent haunches → moves on.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Six Lines, One Living Image',
        content: [
          'Sandburg captures how weather arrives unannounced over a city and harbour: silently like padded cat paws, lingering calmly over buildings and ships like a crouched cat watching, then drifting away just as mysteriously.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Tracing the Cat Comparison Step by Step',
        problem: 'Give three points of similarity between fog and a cat in Sandburg’s poem.',
        steps: [
          '1. Arrival: Both arrive silently without warning ("on little cat feet").',
          '2. Waiting: Both sit quietly and watch ("on silent haunches") over the harbour and city.',
          '3. Departure: Both leave suddenly without fuss ("and then moves on").',
        ],
        answerCheck: 'Covers arrival, stillness, and departure cleanly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Treating "Fog" as a rhyming poem',
        whyItHappens: 'Expecting rhyme in every short poem.',
        howToAvoid: 'State clearly that "Fog" is written in unrhymed free verse.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-15-1',
        difficulty: 'basic',
        question: 'What does Sandburg compare the fog to, and where does it sit?',
        hint: 'Think of a quiet pet watching a port.',
        solution: 'He compares the fog to a cat that sits looking over the harbour and city on silent haunches.',
      },
      {
        id: 'pq-10-eng-15-2',
        difficulty: 'intermediate',
        question: 'Why is a cat a better comparison for fog than a dog or storm wind?',
        hint: 'Consider sound and sudden stillness.',
        solution: 'A cat moves silently, waits motionless in watchful stillness, and leaves quietly—matching how fog drifts in without sound, blankets everything, and vanishes.',
      },
      {
        id: 'pq-10-eng-15-3',
        difficulty: 'challenging',
        question: 'How does the absence of rhyme enhance the mood of "Fog"?',
        hint: 'Compare predictable rhyme beats with drifting mist.',
        solution: 'Free verse avoids a mechanical beat, letting the six lines flow gently and pause just as unpredictably as fog drifting across a harbour.',
      },
    ],
    recap: ['Can I explain the three stages of Sandburg’s cat-fog extended metaphor?'],
    verification: { source: 'NCERT Class 10 First Flight poem study guide', status: 'verified-core' },
  },

  '10:english:madam rides the bus': {
    topicTitle: 'Madam Rides the Bus: Curiosity, Independence & Life/Death',
    duration: '18 mins',
    description: 'Follow eight-year-old Valli’s carefully planned solo bus trip and her sudden encounter with the mystery of life and death.',
    objectives: [
      'Trace how Valli plans, budgets (60 paise), and asserts her independence on the bus.',
      'Analyse how seeing the dead cow transforms her carefree joy into sober reflection.',
    ],
    prerequisites: ['Tracking character growth across a journey narrative.'],
    keyFormulasOrConcepts: [
      { label: 'Valli’s Planning', formulaOrRule: 'Listened to neighbours for timing/fare (30 paise each way, 45 min) and resisted peppermints/merry-go-round to save 60 paise.' },
      { label: 'Emotional Arc', formulaOrRule: 'Proud independence & delight (lively cow) → shock & quiet maturity (dead cow on return).' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Careful Planning & Pride',
        content: [
          'Eight-year-old Valliammai (Valli) watches the street bus hourly until curiosity becomes an irresistible goal. Over weeks she pieces together distance (six miles), travel time (45 minutes each way), and fare (30 paise), saving every stray coin.',
          'Aboard the afternoon bus, she refuses to be called "child" or "madam" patronisingly, insisting she paid full fare just like everyone else, and refuses a free drink from the kindly conductor—protecting her self-respect.',
        ],
      },
      {
        sectionTitle: '2. The Cow & Deeper Understanding',
        content: [
          'On the outward trip, Valli laughs endlessly at a young cow galloping ahead of the bus. On the return trip, seeing that exact cow lying dead by the roadside drains all her excitement—giving her an early, quiet glimpse of how fragile life is, a secret she keeps to herself when returning home to her mother and aunt.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why the Dead Cow Changes Valli’s Mood',
        problem: 'Why did Valli refuse to look out of the window after seeing the dead cow?',
        steps: [
          'Earlier the same cow had looked full of life and comic energy, making Valli laugh.',
          'Seeing it suddenly lifeless shocked her, replacing carefree thrill with quiet sorrow and reflection on mortality.',
        ],
        answerCheck: 'Connects contrast between outward and return rides to emotional growth ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Valli refused the conductor’s cold drink because she was rude',
        whyItHappens: 'Overlooking her pride and caution.',
        howToAvoid: 'Explain she wanted complete independence (paying her own way) and did not accept gifts from strangers.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-16-1',
        difficulty: 'basic',
        question: 'How did Valli save enough money for her bus journey?',
        hint: 'Think of fairs and treats she resisted.',
        solution: 'She resisted every temptation to buy peppermints, toys, balloons, and even skipped riding the merry-go-round at the village fair until she saved 60 paise.',
      },
      {
        id: 'pq-10-eng-16-2',
        difficulty: 'intermediate',
        question: 'Why did Valli not get off the bus to explore the town stalls?',
        hint: 'Consider her budget and fear.',
        solution: 'She had only 30 paise left for the return ticket and felt too afraid to wander around an unfamiliar town alone.',
      },
      {
        id: 'pq-10-eng-16-3',
        difficulty: 'challenging',
        question: 'Why did Valli smile quietly when her mother and aunt talked about things happening outside their knowledge?',
        hint: 'Think of her secret solo trip and deeper thoughts.',
        solution: 'Her mother and aunt had no idea Valli had just travelled to town and back alone—and Valli’s quiet smile reflects both pride in her secret independence and her newly sobered awareness of the wider world.',
      },
    ],
    recap: ['Can I trace Valli’s planning, self-respect, and emotional turning point?'],
    verification: { source: 'NCERT Class 10 First Flight Ch. 9 study guide', status: 'verified-core' },
  },

  '10:english:the tale of custard the dragon': {
    topicTitle: 'The Tale of Custard the Dragon: Ballad Form & Irony',
    duration: '15 mins',
    description: 'Enjoy Ogden Nash’s comic ballad contrasting loud boasts of bravery with true courage in a crisis.',
    objectives: [
      'Identify ballad features (story in brisk four-line rhyming stanzas, refrain-like names, playful coinages).',
      'Explain the irony between the boasting pets (Ink, Blink, Mustard) and "cowardly" Custard.',
    ],
    prerequisites: ['Understanding irony and ballad rhythm.'],
    keyFormulasOrConcepts: [
      { label: 'Irony of Bravery', formulaOrRule: 'Boasters flee when a real pirate arrives; Custard—who always cried for a nice safe cage—fights and swallows the pirate.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Boasting vs Real Courage',
        content: [
          'Belinda’s pets brag endlessly: Ink and Blink claim to chase lions down stairs, Mustard claims to be fierce as a furious tiger, while Custard—despite sharp teeth, spikes, and chimney mouth—modestly begs for a nice safe cage.',
          'When an armed pirate breaks in, Belinda turns pale, Mustard yelps, Ink hides, and Blink vanishes into a mousehole—only Custard charges like an engine and devours the pirate. Yet once danger passes, everyone resumes boasting, and Custard cheerfully agrees they are braver than he is.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Custard Agrees He Is Still a Coward at the End',
        problem: 'Why does Custard still call everyone else braver even after defeating the pirate?',
        steps: [
          'Custard is modest and values peace over bragging.',
          'Letting the others boast keeps harmony in the house—creating humorous satire on how loud braggarts rarely give credit to quiet heroes.',
        ],
        answerCheck: 'Captures both Custard’s modesty and Nash’s comic satire ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Treating "realio, trulio" as standard English words',
        whyItHappens: 'Missing Ogden Nash’s comic wordplay.',
        howToAvoid: 'Identify them as playful poetic coinages invented to mimic childish boasts and keep the ballad bounce.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-17-1',
        difficulty: 'basic',
        question: 'How did each pet react when the pirate climbed through the window?',
        hint: 'Separate Belinda, Mustard, Ink, Blink, and Custard.',
        solution: 'Belinda paled and cried for help, Mustard fled yelping, Ink hid at the bottom of the house, Blink vanished into his mousehole, and Custard jumped up snorting and gobbled up the pirate.',
      },
      {
        id: 'pq-10-eng-17-2',
        difficulty: 'intermediate',
        question: 'How did the other pets explain away their cowardice after the pirate was defeated?',
        hint: 'Did they admit fear or make excuses?',
        solution: 'Instead of thanking Custard honestly, Mustard claimed he would have been twice as brave if he hadn’t got flustered, while Ink and Blink claimed they’d have been three times as brave.',
      },
      {
        id: 'pq-10-eng-17-3',
        difficulty: 'challenging',
        question: 'What message about appearances and boasting does this comic ballad deliver?',
        hint: 'Contrast self-proclaimed bravery with action under pressure.',
        solution: 'True courage is shown through action in real danger rather than loud boasts or fierce appearances; modest people who admit fear often act most bravely when needed.',
      },
    ],
    recap: ['Can I explain the irony and ballad features in Custard’s story?'],
    verification: { source: 'NCERT Class 10 First Flight poem study guide', status: 'verified-core' },
  },

  '10:english:the sermon at benares': {
    topicTitle: 'The Sermon at Benares: Grief, Mortality & Acceptance',
    duration: '16 mins',
    description: 'Understand Kisa Gotami’s transformation through the Buddha’s mustard-seed lesson on the universality of death.',
    objectives: [
      'Trace Prince Siddhartha Gautama’s awakening to human suffering and enlightenment.',
      'Explain why the Buddha asked Kisa Gotami for a handful of mustard seed from a house untouched by death.',
      'Connect her realisation watching city lights to the sermon’s message on peace.',
    ],
    prerequisites: ['Distinguishing literal plot events from philosophical lessons.'],
    keyFormulasOrConcepts: [
      { label: 'Mustard Seed Task', formulaOrRule: 'Must come from a house where no child, spouse, parent, or friend has ever died—an impossible condition.' },
      { label: 'Core Teaching', formulaOrRule: 'Death is common to all mortals; weeping does not restore the dead, whereas surrender of selfishness brings peace.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Kisa Gotami’s Journey from Denial to Insight',
        content: [
          'Overwhelmed when her only son dies, Kisa Gotami begs neighbours for medicine until someone sends her to the Buddha. Instead of lecturing her directly, the Buddha asks for common mustard seeds—with one catch: from a household that has never lost a loved one.',
          'House after house has mustard seed, yet every home remembers someone who died. Sitting exhausted at dusk watching the city lights flicker out into darkness, Kisa Gotami realises human lives flicker just like lights, and her grief had made her selfish—thinking only she suffered.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Experiential Discovery Worked Better Than a Lecture',
        problem: 'Why did the Buddha send Kisa Gotami door-to-door instead of simply telling her "everyone dies"?',
        steps: [
          'In raw grief, telling a mother "everyone dies" sounds cold and unconvincing.',
          'Hearing every neighbour’s loss let her discover for herself that death spares no family—turning private despair into shared compassion.',
        ],
        answerCheck: 'Explains the pedagogical wisdom behind the mustard-seed task ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Saying the Buddha taught that people should not love their families',
        whyItHappens: 'Misreading "selfishness in grief".',
        howToAvoid: 'Clarify that the Buddha does not condemn love; he teaches that clinging blindly and grieving endlessly harms the living and cannot bring back the dead.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-18-1',
        difficulty: 'basic',
        question: 'What four sights moved Prince Siddhartha Gautama to leave his palace at age twenty-five?',
        hint: 'Old age, illness, death, and peace.',
        solution: 'While out hunting, he saw a sick man, an aged man, a funeral procession, and a monk begging for alms—awakening him to mortal suffering and the search for enlightenment.',
      },
      {
        id: 'pq-10-eng-18-2',
        difficulty: 'intermediate',
        question: 'What comparison struck Kisa Gotami as she sat by the roadside watching the city lights?',
        hint: 'Notice how lights brighten and then go out.',
        solution: 'She saw the lights flicker up and go out into darkness, realising human lives likewise flare briefly and are extinguished—making death universal rather than a private injustice.',
      },
      {
        id: 'pq-10-eng-18-3',
        difficulty: 'challenging',
        question: 'Explain the Buddha’s metaphors of ripe fruits and earthen vessels in his sermon.',
        hint: 'Connect maturity/making with fragility.',
        solution: 'Just as ripe fruits are always in danger of falling and all earthen pots made by a potter end by breaking, every mortal—young or old, wise or foolish—is subject to death from the start.',
      },
    ],
    recap: ['Can I trace Kisa Gotami’s change and explain the Buddha’s metaphors on mortality?'],
    verification: { source: 'NCERT Class 10 First Flight Ch. 10 study guide', status: 'verified-core' },
  },

  '10:english:for anne gregory': {
    topicTitle: 'For Anne Gregory: Appearance vs Inner Worth',
    duration: '14 mins',
    description: 'Examine W.B. Yeats’s witty dialogue poem contrasting attraction to outward beauty with unconditional love.',
    objectives: [
      'Identify the two speakers in the three-stanza dialogue.',
      'Analyse the metaphor of dyeing hair vs loving someone "for yourself alone".',
    ],
    prerequisites: ['Dialogue structure and metaphor in poetry.'],
    keyFormulasOrConcepts: [
      { label: 'Hair as Symbol', formulaOrRule: 'Yellow hair ("great honey-coloured ramparts") = outward physical beauty that distracts admirers.' },
      { label: 'Moral Contrast', formulaOrRule: 'Human attraction often clings to appearances; true unconditional love looks to the inner self.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Dialogue Between Youth and Experience',
        content: [
          'In stanza 1, an older speaker warns Anne Gregory that young men are drawn to her "honey-coloured ramparts" (her blonde hair framing her ear) rather than her inner self alone.',
          'In stanza 2, Anne playfully replies she could dye her hair brown, black, or carrot so admirers love her for herself. In stanza 3, the speaker answers gently—citing an old religious text—that only God can love human beings purely for themselves alone, untouched by surface appearances.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Yeats Calls Hair "Ramparts"',
        problem: 'Explain the metaphor calling Anne’s yellow hair "ramparts at your ear".',
        steps: [
          'Ramparts are fortress walls guarding a castle.',
          'Comparing her hair to ramparts suggests her physical beauty surrounds and shields her true inner self, stopping shallow admirers from seeing who she really is inside.',
        ],
        answerCheck: 'Explains the fortress-wall metaphor clearly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Treating the poem as saying Anne is vain about her hair',
        whyItHappens: 'Missing her response in stanza 2.',
        howToAvoid: 'Point out Anne actively wants to dye her hair different colours precisely so she can be loved for her character, not her looks.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-19-1',
        difficulty: 'basic',
        question: 'Why does Anne Gregory offer to dye her hair brown, black, or carrot?',
        hint: 'What does she hope young men will love instead?',
        solution: 'She hopes that removing her striking yellow hair colour will make young men love her for herself alone rather than her outward looks.',
      },
      {
        id: 'pq-10-eng-19-2',
        difficulty: 'intermediate',
        question: 'What did the "old religious man" prove in the final stanza?',
        hint: 'Contrast human judgement with divine love.',
        solution: 'He declared he had found a text proving only God could love Anne Gregory for herself alone and not her yellow hair—highlighting how rarely humans look completely past physical appearance.',
      },
      {
        id: 'pq-10-eng-19-3',
        difficulty: 'challenging',
        question: 'How does the dialogue form make the poem’s message more engaging than a monologue?',
        hint: 'Consider Anne’s idealistic youth vs the speaker’s gentle realism.',
        solution: 'Giving Anne her own spirited voice lets readers see her genuine wish to be valued inwardly, making the speaker’s final observation feel warm and reflective rather than cynical.',
      },
    ],
    recap: ['Can I explain the "ramparts" metaphor and the contrast between human attraction and unconditional love?'],
    verification: { source: 'NCERT Class 10 First Flight poem study guide', status: 'verified-core' },
  },

  '10:english:the proposal': {
    topicTitle: 'The Proposal: Farce, Land Disputes & Social Satire',
    duration: '20 mins',
    description: 'Explore Anton Chekhov’s one-act farce satirising property greed, petty pride, and marriage-of-convenience among Russian landowners.',
    objectives: [
      'Identify character traits of Lomov (hypochondriac, anxious), Natalya (argumentative, property-conscious), and Chubukov (two-faced, opportunistic).',
      'Explain how Chekhov builds comedy from two trivial quarrels (Oxen Meadows and hunting dogs Guess vs Squeezer).',
    ],
    prerequisites: ['Drama conventions (stage directions, dialogue, farce/satire).'],
    keyFormulasOrConcepts: [
      { label: 'Farce & Satire', formulaOrRule: 'Exaggerated physical ailments + absurd yelling over small disputes expose aristocratic marriage as a property merger.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. A Proposal Derailed Twice',
        content: [
          'Ivan Lomov arrives in formal evening dress to propose to his neighbour Natalya, convinced at 35 he needs a quiet, well-educated housekeeper—though he suffers constant palpitations and leg twitches.',
          'Before proposing, he accidentally claims his family owns "Oxen Meadows", igniting a shouting match with Natalya and her father Chubukov that drives Lomov out. When Natalya discovers Lomov came to propose, she begs her father to drag him back—only to erupt into an even louder fight over whether Lomov’s dog Guess beats her dog Squeezer! Even after Chubukov shoves their hands together at the end, the couple keeps shouting about their dogs over champagne.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Analysing Chekhov’s Social Satire',
        problem: 'Why does the play end with Lomov and Natalya still arguing even after getting engaged?',
        steps: [
          'Chekhov satirises landed gentry marriages arranged around adjoining estates rather than affection.',
          'Ending mid-argument over Guess and Squeezer shows neither character has changed—their married life promises comical, endless squabbling.',
        ],
        answerCheck: 'Explains the comic ending as purposeful satire ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Taking Chubukov’s affectionate greetings ("my angel", "darling") as genuine warmth',
        whyItHappens: 'Ignoring how instantly he switches to insults when arguing.',
        howToAvoid: 'Contrast his sweet words when welcoming an advantageous match with his venomous insults during the Meadows and dogs fights.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-20-1',
        difficulty: 'basic',
        question: 'What two trivial topics derail Lomov’s marriage proposal?',
        hint: 'A piece of land and two pets.',
        solution: 'Ownership of Oxen Meadows and whose hunting dog (Guess or Squeezer) is better.',
      },
      {
        id: 'pq-10-eng-20-2',
        difficulty: 'intermediate',
        question: 'Why does Lomov think he ought to marry Natalya, even though they quarrel constantly?',
        hint: 'Look at his age, health, and practical expectations.',
        solution: 'At 35 ("a critical age"), suffering from nervous palpitations, Lomov believes he needs a regular, quiet life and views Natalya as an efficient housekeeper, reasonably educated, and not bad-looking.',
      },
      {
        id: 'pq-10-eng-20-3',
        difficulty: 'challenging',
        question: 'How does Chubukov’s behaviour expose hypocrisy in the play?',
        hint: 'Track how he treats Lomov before, during, and after the arguments.',
        solution: 'Initially cold until he learns Lomov wants to propose, Chubukov suddenly showers him with fake endearments; during the quarrels he hurls outrageous insults; yet the moment Natalya demands Lomov back, he rushes to marry them off like shifting a heavy burden.',
      },
    ],
    recap: ['Can I explain how Chekhov uses farce and petty quarrels to satirise property-driven marriage?'],
    verification: { source: 'NCERT Class 10 First Flight Ch. 11 drama study guide', status: 'verified-core' },
  },

  '10:english:a triumph of surgery': {
    topicTitle: 'A Triumph of Surgery: Overindulgence vs Practical Care',
    duration: '16 mins',
    description: 'Follow veterinarian James Herriot’s wise, non-surgical cure for Mrs Pumphrey’s dangerously overfed dog, Tricki.',
    objectives: [
      'Identify why Tricki became ill (excessive treats, no exercise) and how Dr Herriot diagnosed it.',
      'Explain the irony of Mrs Pumphrey calling Tricki’s recovery a "triumph of surgery".',
    ],
    prerequisites: ['Distinguishing narrator perspective (first-person vet) and gentle irony.'],
    keyFormulasOrConcepts: [
      { label: 'Actual Cure', formulaOrRule: 'No surgery or medicine—just two days on water alone, followed by regular food competition and exercise with other dogs.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Affection That Harms vs Tough Care',
        content: [
          'Rich Mrs Pumphrey pampers her tiny dog Tricki with malt, cod-liver oil, Horlicks, cream cakes, and chocolates because she thinks he looks listless—turning him into a bloated, breathless sausage.',
          'Dr Herriot hospitalises Tricki for a fortnight, cutting out rich treats and letting him scramble with the surgery’s pack of dogs. When Mrs Pumphrey sends fresh eggs, wine, and brandy for "convalescence", the vet staff enjoy them joyfully while Tricki slims into a lively, hard-muscled dog—leading Mrs Pumphrey to weep tears of gratitude calling it "a triumph of surgery"!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Understanding the Title’s Irony',
        problem: 'Why is the title "A Triumph of Surgery" gently ironic?',
        steps: [
          'Mrs Pumphrey calls Dr Herriot’s clinic "the surgery" and assumes dramatic medical intervention saved Tricki.',
          'In reality, no operation or medicine was given—only common-sense fasting and exercise cured Tricki.',
        ],
        answerCheck: 'Explains both meanings of "surgery" and the real cure ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Saying Mrs Pumphrey didn’t care about Tricki',
        whyItHappens: 'Equating bad results with bad intentions.',
        howToAvoid: 'Clarify she loved Tricki deeply—her mistake was confusing indulgent treats with healthy care.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-21-1',
        difficulty: 'basic',
        question: 'What treatment did Dr Herriot give Tricki during the first two days at the clinic?',
        hint: 'Did he use medicine or restrict something?',
        solution: 'He gave no medicine and no food for two days, providing only plenty of water and watching Tricki rest.',
      },
      {
        id: 'pq-10-eng-21-2',
        difficulty: 'intermediate',
        question: 'Why was Dr Herriot tempted to keep Tricki as a permanent guest at the surgery?',
        hint: 'Remember the daily parcels Mrs Pumphrey sent.',
        solution: 'To build Tricki’s strength, Mrs Pumphrey sent two dozen fresh eggs, bottles of wine, and brandy each day—luxurious treats the vet and his partners happily enjoyed.',
      },
      {
        id: 'pq-10-eng-21-3',
        difficulty: 'challenging',
        question: 'What does the story suggest about wise parenting or pet ownership?',
        hint: 'Compare Mrs Pumphrey’s indulgence with Herriot’s firm routine.',
        solution: 'Affection without discipline harms the one we love; genuine care means knowing when to say no and providing healthy limits, exercise, and routine.',
      },
    ],
    recap: ['Can I explain the real cure for Tricki and the gentle irony in the title?'],
    verification: { source: 'NCERT Class 10 Footprints Without Feet Ch. 1 study guide', status: 'verified-core' },
  },

  '10:english:the thief’s story': {
    topicTitle: 'The Thief’s Story: Trust, Education & Moral Awakening',
    duration: '18 mins',
    description: 'Trace how 15-year-old thief Hari Singh chooses honesty and literacy over easy stolen cash because of Anil’s quiet trust.',
    objectives: [
      'Analyse why Hari Singh struggled to rob Anil compared to greedy or rich victims.',
      'Explain how Anil’s 50-rupee wet note shows forgiveness without humiliation.',
    ],
    prerequisites: ['Tracking internal conflict in first-person narration.'],
    keyFormulasOrConcepts: [
      { label: 'Turning Point', formulaOrRule: 'Hari realises stealing a few hundred rupees costs him Anil’s trust AND the chance to learn reading, writing, and an honest life.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Trust Harder to Betray Than Locks',
        content: [
          'Hari Singh, an experienced young thief who changes names monthly, flatters easygoing writer Anil into hiring him. Even when he sees Hari skimming a rupee from daily shopping, Anil says nothing and teaches Hari to cook, write his name, and add numbers.',
          'One night after Anil sells a book and tucks 600 rupees under his mattress, Hari steals the notes and runs to catch the Lucknow Express—yet hesitates at the station. Missing the train deliberately, Hari realises education could earn far more than theft and slips the damp notes back under the mattress. Next morning Anil hands him a still-damp fifty-rupee note, announcing they will start writing sentences—quietly forgiving him without exposing him.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Anil Didn’t Hand Hari to the Police',
        problem: 'How did Anil show he knew about the theft without shaming Hari?',
        steps: [
          'Anil saw the notes were damp from the midnight rain, so he knew Hari had taken them out and returned them.',
          'By paying Hari a 50-rupee note calmly and promising to pay regularly and teach full sentences, Anil rewarded Hari’s change of heart and preserved his dignity.',
        ],
        answerCheck: 'Explains the damp-note clue and Anil’s quiet forgiveness ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Hari returned the money only because he missed the train by accident',
        whyItHappens: 'Forgetting Hari stood still on the platform while the train moved slowly past.',
        howToAvoid: 'Note he could easily have jumped into a carriage, but something deeper held him back.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-22-1',
        difficulty: 'basic',
        question: 'Why did Hari Singh say Anil was the most trusting person he had ever met?',
        hint: 'Remember the front door.',
        solution: 'Anil gave Hari a key to the door so he could come and go as he pleased, and didn’t even question Hari when he pocketed small change from daily groceries.',
      },
      {
        id: 'pq-10-eng-22-2',
        difficulty: 'intermediate',
        question: 'How does Hari describe the different reactions of greedy, rich, and poor people when robbed?',
        hint: 'Fear, anger, and acceptance.',
        solution: 'Greedy people show fear, rich people show anger, and poor people show acceptance—whereas Hari knew Anil would show neither anger nor fear over lost money, only sadness at the loss of trust.',
      },
      {
        id: 'pq-10-eng-22-3',
        difficulty: 'challenging',
        question: 'Why was the prospect of learning to write "whole sentences" more valuable to Hari than 600 rupees?',
        hint: 'Compare short-term cash with long-term dignity and opportunity.',
        solution: 'Cash steals away a few days of spending, whereas literacy could make Hari a respected, clever person capable of earning honestly without living in fear of police.',
      },
    ],
    recap: ['Can I explain the significance of the damp 50-rupee note and Hari’s internal conflict?'],
    verification: { source: 'NCERT Class 10 Footprints Without Feet Ch. 2 study guide', status: 'verified-core' },
  },

  '10:english:the midnight visitor': {
    topicTitle: 'The Midnight Visitor: Presence of Mind Over Weapons',
    duration: '16 mins',
    description: 'Analyse how clever secret agent Ausable outwits armed intruder Max using calm improvisation and a non-existent balcony.',
    objectives: [
      'Contrast young writer Fowler’s romantic spy stereotypes with Ausable’s ordinary appearance and sharp wit.',
      'Trace how Ausable builds the believable balcony and police-knock stories step by step.',
    ],
    prerequisites: ['Understanding suspense, dramatic misdirection, and irony.'],
    keyFormulasOrConcepts: [
      { label: 'Core Theme', formulaOrRule: 'Quick thinking and psychological composure defeat brute armed force.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Appearance vs Sharp Wit',
        content: [
          'Fowler expects dark spies with pistols in wine, yet meets fat, sloppy Ausable with an American-French accent in a dull sixth-floor hotel room—until they find armed rival Max waiting for a secret missile report.',
          'Without panicking, Ausable grumbles convincingly that management still hasn’t blocked the annoying balcony outside his window through which someone supposedly climbed last month. Seconds later, a knock rattles the door. Ausable claims it is the police checking on the sensitive paper—prompting frantic Max to leap onto the "balcony" and drop six floors—when in reality it was only Henry the waiter bringing drinks Ausable had ordered earlier!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Max Believed the Balcony Lie',
        problem: 'What made Max fall so easily for Ausable’s invented balcony?',
        steps: [
          'Ausable didn’t boast or threaten Max; he complained casually about hotel management, sounding completely genuine.',
          'When the unexpected knock arrived right after, panic prevented Max from checking whether a balcony actually existed before stepping over the sill.',
        ],
        answerCheck: 'Connects casual complaint + sudden knock to Max’s panic ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking the police actually arrived at the door',
        whyItHappens: 'Forgetting the waiter reveal.',
        howToAvoid: 'Remember Ausable had ordered drinks earlier, and Henry the waiter knocked—Ausable merely used the timing to bluff Max.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-23-1',
        difficulty: 'basic',
        question: 'Why was Fowler initially disappointed on meeting Ausable?',
        hint: 'Contrast movie spies with Ausable’s evening.',
        solution: 'Fowler expected mysterious midnight adventures and pistol shots, whereas Ausable was fat, spoke in a flat New England accent, and took him to a plain hotel room.',
      },
      {
        id: 'pq-10-eng-23-2',
        difficulty: 'intermediate',
        question: 'How did Ausable explain the knock at the door to Max, and who was really outside?',
        hint: 'Think of the secret paper and Henry.',
        solution: 'Ausable claimed it was the police he had asked to check on the missile report for extra protection; in reality, it was Henry the waiter bringing the wine Ausable had ordered earlier.',
      },
      {
        id: 'pq-10-eng-23-3',
        difficulty: 'challenging',
        question: 'Explain why Ausable’s reaction to Max proves that presence of mind is a spy’s best weapon.',
        hint: 'Note that Ausable stayed completely unarmed.',
        solution: 'Facing a loaded automatic pistol at close range, Ausable never reached for a weapon; he planted two plausible ideas (the imaginary balcony and police check) so Max panicked and defeated himself.',
      },
    ],
    recap: ['Can I trace how Ausable’s balcony bluff and waiter timing outsmarted Max?'],
    verification: { source: 'NCERT Class 10 Footprints Without Feet Ch. 3 study guide', status: 'verified-core' },
  },

  '10:english:a question of trust': {
    topicTitle: 'A Question of Trust: Honour Among Thieves & Irony',
    duration: '16 mins',
    description: 'Examine how methodical safe-breaker Horace Danby is outsmarted by a cleverer thief posing as the lady of the house.',
    objectives: [
      'Trace the situational irony in Horace Danby’s arrest despite never keeping the jewels.',
      'Analyse how the young woman exploits Horace’s hay fever and gullibility.',
    ],
    prerequisites: ['Understanding situational irony in crime/mystery short stories.'],
    keyFormulasOrConcepts: [
      { label: 'Situational Irony', formulaOrRule: 'Horace opens the safe WITH BARE HANDS to please the "owner", leaving his fingerprints while she steals all the jewels.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Outwitted by Confidence',
        content: [
          'Fifty-year-old locksmith Horace Danby seems respectable, robbing just one safe a year to buy rare expensive books. He studies Shotover Grange for two weeks, knowing the family is in London and servants are at the movies.',
          'Caught sneezing by a poised young woman in red who greets Sherry the dog by name and speaks coolly like the mistress of the house, Horace begs her not to call the police. Agreeing to let him go if he opens the safe (claiming she forgot the numbers for tonight’s party jewels), she lets Horace take off his gloves and open the safe bare-handed—giving her the jewels and leaving his fingerprints all over the room!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why the Woman’s Disguise Worked',
        problem: 'What clues convinced Horace Danby that the woman in red was truly the lady of the house?',
        steps: [
          'Sherry the dog rubbed against her affectionately without barking.',
          'She moved comfortably around the room, straightened ornaments, offered him a cigarette, and spoke with calm authority.',
        ],
        answerCheck: 'Identifies concrete behavioural details used to fool Horace ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking the woman in red actually returned the jewels to the real owners',
        whyItHappens: 'Forgetting why Horace ended up in prison.',
        howToAvoid: 'When police arrested Horace two days later, the real 60-year-old mistress dismissed his claim as nonsense—proving the young woman was another thief.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-24-1',
        difficulty: 'basic',
        question: 'Why did Horace Danby steal once every year, even though he ran a successful lock business?',
        hint: 'Think of his expensive hobby.',
        solution: 'He loved rare, expensive books and robbed one safe a year to fund buying them through an agent.',
      },
      {
        id: 'pq-10-eng-24-2',
        difficulty: 'intermediate',
        question: 'Why does Horace get angry whenever anyone talks about "honour among thieves"?',
        hint: 'Recall who betrayed him.',
        solution: 'Because he trusted a fellow thief in red who tricked him into opening the safe bare-handed, took all the jewels for herself, and left him to go to prison.',
      },
      {
        id: 'pq-10-eng-24-3',
        difficulty: 'challenging',
        question: 'Why was Horace Danby’s meticulous two-week preparation defeated in minutes?',
        hint: 'Compare technical planning with psychological manipulation.',
        solution: 'Horace prepared carefully for physical obstacles (wiring, burglar alarm, dogs, hay fever flowers), yet had no defence against confident social acting and panic when caught off-guard.',
      },
    ],
    recap: ['Can I explain the irony of "honour among thieves" and the fingerprint mistake?'],
    verification: { source: 'NCERT Class 10 Footprints Without Feet Ch. 4 study guide', status: 'verified-core' },
  },

  '10:english:footprints without feet': {
    topicTitle: 'Footprints Without Feet: Science Without Ethics',
    duration: '18 mins',
    description: 'Trace how brilliant scientist Griffin misuses his invisibility discovery for revenge, theft, and lawlessness.',
    objectives: [
      'Trace Griffin’s descent from scientific breakthrough to petty crime in London and Iping.',
      'Explain why scientific genius without moral responsibility destroys both others and the scientist.',
    ],
    prerequisites: ['Distinguishing brilliance of discovery from ethical use of knowledge.'],
    keyFormulasOrConcepts: [
      { label: 'Core Theme', formulaOrRule: 'Science without conscience turns brilliant discovery into lawlessness and misery.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. From Breakthrough to Lawless Fugitive',
        content: [
          'Griffin discovers rare drugs that make his body transparent as glass yet solid. Rather than sharing his discovery responsibly, he sets fire to his landlord’s house in anger and wanders London naked in bitter winter—since clothes make him visible.',
          'Breaking into a London store for warmth/food, robbing a theatrical shop for bandages, dark glasses, and a false nose, and stealing cash from a clergyman’s desk in Iping village, Griffin uses invisibility purely for self-interest and intimidation until Constable Jaffers tries to arrest him and Griffin flees naked again.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Assessing Griffin as a Scientist vs Citizen',
        problem: 'Why does the narrator call Griffin a "lawless person" despite acknowledging him as a brilliant scientist?',
        steps: [
          'Brilliance: Making human tissue transparent as glass was an extraordinary scientific achievement.',
          'Lawlessness: Instead of benefitting humanity, he burned his landlord’s house, assaulted shopkeepers and Mrs Hall/Jaffers, and stole money—showing knowledge without ethics becomes dangerous.',
        ],
        answerCheck: 'Separates intellectual brilliance from unethical behaviour clearly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Griffin’s clothes became invisible along with his body',
        whyItHappens: 'Misremembering why he had to strip.',
        howToAvoid: 'Remember only his body was invisible—in clothing he appeared as a headless man unless wrapped in bandages/glasses/hat!',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-25-1',
        difficulty: 'basic',
        question: 'Why did two boys on a London street stare in surprise at fresh muddy footprints?',
        hint: 'What was missing above the prints?',
        solution: 'They saw muddy footprints appearing step by step on the pavement without any visible person making them.',
      },
      {
        id: 'pq-10-eng-25-2',
        difficulty: 'intermediate',
        question: 'Why did Mrs Hall find her scientist guest eccentric even before she saw him without bandages?',
        hint: 'Consider his arrival season, appearance, and temper.',
        solution: 'He arrived in midwinter Iping wrapped completely in bandages and dark glasses, paid in advance, demanded complete solitude, and snapped irritably when approached.',
      },
      {
        id: 'pq-10-eng-25-3',
        difficulty: 'challenging',
        question: 'What practical disadvantages of invisibility did Griffin suffer, and what larger moral lesson does the story convey?',
        hint: 'Think of London cold, mud, food, and loneliness.',
        solution: 'Practically, Griffin froze unless dressed (which made him visible), left visible footprints in mud, and had to wait after eating until food digested. Morally, H.G. Wells warns that scientific power divorced from empathy and law brings chaos and isolation.',
      },
    ],
    recap: ['Can I explain Griffin’s practical problems and the ethical theme of the story?'],
    verification: { source: 'NCERT Class 10 Footprints Without Feet Ch. 5 study guide', status: 'verified-core' },
  },

  '10:english:the making of a scientist': {
    topicTitle: 'The Making of a Scientist: Curiosity, Mentors & Grit',
    duration: '18 mins',
    description: 'Examine Richard Ebright’s path from childhood butterfly collecting to discovering cell-level DNA mechanisms.',
    objectives: [
      'Identify the key influences that shaped Ebright: his mother, Dr Urquhart, "The Travels of Monarch X", and Mr Weiherer.',
      'Distinguish real experimental science from merely neat display projects.',
    ],
    prerequisites: ['Awareness of scientific method (hypothesis, experiment, evidence).'],
    keyFormulasOrConcepts: [
      { label: 'Three Traits of a Scientist', formulaOrRule: 'First-rate mind + Curiosity + Will to win for the right reasons (not prizes alone).' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. From Displays to Real Experiments',
        content: [
          'Curiosity drove young Richard Ebright to collect all 25 butterfly species around Reading, Pennsylvania by second grade. His mother encouraged learning constantly—buying telescopes, microscopes, and the book "The Travels of Monarch X", which linked Ebright to monarch researcher Dr Frederick Urquhart.',
          'After losing at his seventh-grade county science fair because he showed neat frog-tissue slides without testing a real question, Ebright switched to genuine experiments: investigating viral disease in monarch caterpillars, testing whether viceroy butterflies mimic monarchs to avoid birds, discovering the hormone role of the 12 tiny gold spots on a monarch pupa, and finally proposing how cells read their DNA blueprint.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Turning Point at the County Science Fair',
        problem: 'How did losing at the seventh-grade science fair actually make Ebright a better scientist?',
        steps: [
          'Watching winners receive prizes while his neat slide display won nothing taught him that real science is testing hypotheses by experiment, not making pretty displays.',
          'He immediately wrote to Dr Urquhart for experiment ideas and won awards from eighth grade onward.',
        ],
        answerCheck: 'Connects failure directly to adopting the experimental method ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Ebright cared ONLY about science and nothing else',
        whyItHappens: 'Ignoring his social studies teacher Mr Weiherer’s praise.',
        howToAvoid: 'Mention he was also a champion debater, public speaker, canoeist, and photographer.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-26-1',
        difficulty: 'basic',
        question: 'How did Ebright’s mother help nurture his early interest in science?',
        hint: 'Think of trips, equipment, and a special book.',
        solution: 'She took him on trips, bought him telescopes, microscopes, cameras, and mounting tools, found learning work for him every evening, and gave him "The Travels of Monarch X".',
      },
      {
        id: 'pq-10-eng-26-2',
        difficulty: 'intermediate',
        question: 'What did Ebright discover about the twelve tiny gold spots on a monarch pupa?',
        hint: 'Were they merely ornamental?',
        solution: 'Working with another student, he built a device proving those spots produced a hormone essential for the butterfly’s full development—disproving the belief that they were just decorative.',
      },
      {
        id: 'pq-10-eng-26-3',
        difficulty: 'challenging',
        question: 'According to his teacher Mr Weiherer, what made Ebright competitive "in a good sense"?',
        hint: 'Compare winning for vanity vs doing one’s best work.',
        solution: 'Ebright wasn’t interested in winning just to beat others or collect trophies; he wanted to do the very best job he could—combining curiosity, a sharp mind, and constructive drive.',
      },
    ],
    recap: ['Can I trace Ebright’s progression from collector to experimental researcher?'],
    verification: { source: 'NCERT Class 10 Footprints Without Feet Ch. 6 study guide', status: 'verified-core' },
  },

  '10:english:the necklace': {
    topicTitle: 'The Necklace: Vanity, Social Aspirations & Irony',
    duration: '18 mins',
    description: 'Explore Guy de Maupassant’s tragicomic tale of Mathilde Loisel, whose craving for luxury leads to ten years of crushing debt.',
    objectives: [
      'Analyse how Mathilde’s dissatisfaction contrasts with her husband’s modest contentment.',
      'Explain the devastating irony revealed at the end by Madame Forestier.',
    ],
    prerequisites: ['Understanding character flaws and twist endings in short fiction.'],
    keyFormulasOrConcepts: [
      { label: 'Double Irony', formulaOrRule: '1. She borrows a necklace to look wealthy, losing it on her proudest night | 2. Ten years of gruelling poverty pay 36,000 francs to replace a 500-franc paste imitation.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Pride Before and After the Ball',
        content: [
          'Mathilde Loisel feels born for luxury yet is married to a minor clerk. Unhappy with a simple invitation to a Ministry ball, she convinces her husband to spend his 400-franc gun savings on a new dress and borrows a sparkling "diamond" necklace from rich friend Jeanne Forestier.',
          'At the ball she shines—only to lose the necklace coming home. Too proud to admit the loss to Jeanne, the Loisels borrow heavily to buy an identical 36,000-franc replacement and spend ten exhausting years scrubbing floors and scrimping to clear the debt. Meeting Jeanne years later as a coarsened, aged woman, Mathilde confesses the truth—only to learn the original necklace was fake paste worth at most 500 francs!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'What Could Have Prevented the Loisels’ Ruin?',
        problem: 'What single honest action could have saved Mathilde and her husband ten years of hardship?',
        steps: [
          'Instead of secretly buying a 36,000-franc real diamond replacement, Mathilde could have told Jeanne Forestier honestly that she lost the necklace.',
          'Jeanne would have revealed immediately that it was an imitation worth ~500 francs.',
        ],
        answerCheck: 'Links misplaced pride/secrecy directly to the tragedy ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Blaming Madame Forestier for tricking Mathilde',
        whyItHappens: 'Forgetting Jeanne lent the necklace generously without knowing Mathilde would lose it.',
        howToAvoid: 'Clarify Jeanne acted kindly; Mathilde’s own pride in refusing to confess caused the tragedy.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-27-1',
        difficulty: 'basic',
        question: 'Why was Mathilde unhappy when her husband excitedly brought home the Ministry ball invitation?',
        hint: 'Think of her clothes and jewellery.',
        solution: 'Instead of feeling pleased, she complained she had no proper evening dress or fine jewellery to wear among wealthy guests.',
      },
      {
        id: 'pq-10-eng-27-2',
        difficulty: 'intermediate',
        question: 'How did Monsieur Loisel’s behaviour contrast with Mathilde’s both before and after losing the necklace?',
        hint: 'Consider his patience, 400 francs, and years of extra work.',
        solution: 'He was simple, caring, and sacrificial—giving up his 400-franc hunting savings for her dress and working evenings copying manuscripts for ten years without blaming her.',
      },
      {
        id: 'pq-10-eng-27-3',
        difficulty: 'challenging',
        question: 'Explain how the final twist reinforces Maupassant’s theme about appearances vs reality.',
        hint: 'Compare the illusion of the ball with the real value of the necklace.',
        solution: 'Just as Mathilde chased superficial glamour at the ball, the sparkling necklace itself was an illusion of wealth—proving that chasing appearances and hiding behind pride can ruin real lives.',
      },
    ],
    recap: ['Can I explain the irony of the ending and the dangers of vanity and secrecy?'],
    verification: { source: 'NCERT Class 10 Footprints Without Feet Ch. 7 study guide', status: 'verified-core' },
  },

  '10:english:bholi': {
    topicTitle: 'Bholi: Education, Confidence & Self-Respect',
    duration: '18 mins',
    description: 'Follow Sulekha ("Bholi") from a neglected, stammering child to an educated young woman who rejects a greedy groom.',
    objectives: [
      'Trace how schooling and her teacher’s patient kindness transform Bholi’s self-worth.',
      'Analyse Bholi’s courageous refusal to marry Bishamber Nath when he demands dowry.',
    ],
    prerequisites: ['Understanding character transformation and social critique in Indian fiction.'],
    keyFormulasOrConcepts: [
      { label: 'Name Shift', formulaOrRule: '"Bholi" (simpleton) → reclaiming her true name "Sulekha" through education and dignity.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. From Neglect to Self-Respect',
        content: [
          'Neglected after a childhood fall left her slow and smallpox pockmarks marred her face, Sulekha is nicknamed "Bholi" and barely taught to speak without stammering. Her father Ramlal sends her to the village primary school mainly to satisfy the Tehsildar—expecting no groom would want an educated girl anyway.',
          'At school, a gentle teacher speaks warmly and predicts Bholi will outshine everyone through books. Years later, greedy middle-aged grocer Bishamber Nath spots Bholi’s pockmarks at the wedding mandap and demands ₹5,000 dowry to marry her. Refusing to watch her father humiliated, Bholi flings the garland into the fire, rejects the greedy coward cleanly without stammering, and resolves to teach at her old school and care for her parents.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Bholi Stopped Stammering at the Mandap',
        problem: 'Why did Bholi speak in a steady, clear voice without stammering when rejecting Bishamber?',
        steps: [
          'Her earlier stammer stemmed from fear, mockery, and feeling worthless.',
          'Years of education and her teacher’s encouragement replaced fear with self-respect—so when defending her own and her father’s dignity, fear vanished.',
        ],
        answerCheck: 'Links emotional confidence from education directly to speech clarity ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Ramlal sent Bholi to school because he believed in girls’ education',
        whyItHappens: 'Forgetting his initial motive.',
        howToAvoid: 'Remember Ramlal feared disobeying the Tehsildar and assumed Bholi’s looks meant her marriage chances couldn’t get worse.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-28-1',
        difficulty: 'basic',
        question: 'Why did Bholi’s parents agree to Bishamber Nath’s marriage proposal despite his age and limp?',
        hint: 'Consider his wealth and lack of dowry demand initially.',
        solution: 'Bishamber had a big shop, a house, and bank savings, and originally asked for no dowry—so Ramlal feared no better match would come for pockmarked Bholi.',
      },
      {
        id: 'pq-10-eng-28-2',
        difficulty: 'intermediate',
        question: 'How did the village schoolteacher transform Bholi’s life?',
        hint: 'Contrast the teacher’s tone with her family’s.',
        solution: 'Unlike her scolding family, the teacher spoke softly with encouragement, gave her a picture book, and promised that regular learning would cure her fear and win her respect.',
      },
      {
        id: 'pq-10-eng-28-3',
        difficulty: 'challenging',
        question: 'Why is the teacher’s quiet pride at the end—like an artist admiring her masterpiece—fitting for the story?',
        hint: 'Compare Bholi’s first day at school with her stand at the mandap.',
        solution: 'On day one, Bholi sat terrified in a corner unable to say her own name; at the end, she stands up against dowry greed with dignity and purpose—showing education’s true goal is building independent moral character.',
      },
    ],
    recap: ['Can I contrast Bholi’s early fear with Sulekha’s principled stand against dowry?'],
    verification: { source: 'NCERT Class 10 Footprints Without Feet Ch. 9 study guide', status: 'verified-core' },
  },

  '10:english:the book that saved the earth': {
    topicTitle: 'The Book That Saved the Earth: Comic Sci-Fi & Misreading',
    duration: '16 mins',
    description: 'Enjoy Claire Boiko’s comic play in which pompous Martian ruler Think-Tank misinterprets a Mother Goose nursery-rhyme book.',
    objectives: [
      'Identify how Noodle’s quiet tact contrasts with Think-Tank’s arrogant bluster.',
      'Explain how literal misreading of nursery rhymes ("Mistress Mary", "Hey Diddle Diddle", "Humpty Dumpty") scares off the Martian invasion.',
    ],
    prerequisites: ['Drama format (stage directions, narration by Historian) and comic irony.'],
    keyFormulasOrConcepts: [
      { label: 'Comic Misunderstanding', formulaOrRule: 'Think-Tank mistakes books for "sandwiches" → ear-communication devices → Earth’s terrifying high-tech military codes!' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Pomposity Meets Mother Goose',
        content: [
          'Presented from a 25th-century museum by a Historian, the play flashes back to 2040 when Great and Mighty Think-Tank plots to invade Earth. His probe crew lands in a public library and guesses books are sandwiches until apprentice Noodle gently suggests Earthlings read them.',
          'Reading "Mother Goose" aloud, Think-Tank takes silly rhymes dead seriously: "Mistress Mary" sounds like Earthlings grow silver and explosives in gardens; "Hey Diddle Diddle" sounds like cows jumping to the Moon; and Humpty Dumpty’s picture looks like Think-Tank’s own huge egg-shaped head—convincing him Earth plans to capture Mars Central Control and causing him to flee to Alpha Centauri!',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'How Noodle Outshines Think-Tank Politely',
        problem: 'How does Noodle correct Think-Tank’s ridiculous mistakes without making Think-Tank angry?',
        steps: [
          'Noodle always starts humbly ("Excuse me... an insignificant bit of data floated into my mind").',
          'Think-Tank immediately claims Noodle’s smart ideas as his own—letting Noodle actually guide the crew peacefully while flattering his boss.',
        ],
        answerCheck: 'Captures Noodle’s diplomatic phrasing and Think-Tank’s vanity ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking the Martian crew actually understood English poetry',
        whyItHappens: 'Forgetting they needed "vitamins" just to decode words literally without grasping whimsy.',
        howToAvoid: 'Explain that taking playful rhymes literally is the exact source of the comedy.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-10-eng-29-1',
        difficulty: 'basic',
        question: 'What did Think-Tank first guess books were when Captain Omega held one up in the library?',
        hint: 'He thought of food.',
        solution: 'He insisted books were "sandwiches"—two slices of bread with filling inside—and ordered Omega and Iota to take a bite.',
      },
      {
        id: 'pq-10-eng-29-2',
        difficulty: 'intermediate',
        question: 'Which nursery rhyme finally terrified Think-Tank into cancelling the invasion and evacuating Mars?',
        hint: 'Think of a wall and an egg-shaped drawing.',
        solution: 'Humpty Dumpty: seeing the egg-headed illustration resembling himself and reading "had a great fall", Think-Tank panicked that Earthlings were plotting to overthrow him.',
      },
      {
        id: 'pq-10-eng-29-3',
        difficulty: 'challenging',
        question: 'Why was Noodle eventually chosen as the wise ruler of Mars in the 25th century?',
        hint: 'Contrast Noodle’s curiosity and tact with Think-Tank’s arrogance.',
        solution: 'Unlike Think-Tank—who boasted, refused to listen openly, and misread everything in panic—Noodle was observant, humble, and willing to learn, eventually fostering friendly cultural contact between Mars and Earth.',
      },
    ],
    recap: ['Can I explain how Think-Tank’s literal misreading of Mother Goose saved Earth?'],
    verification: { source: 'NCERT Class 10 Footprints Without Feet Ch. 10 drama study guide', status: 'verified-core' },
  },
};
