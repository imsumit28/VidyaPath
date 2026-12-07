import type { ChapterLessonMap } from './types';

export const CLASS_9_SST_LESSONS: ChapterLessonMap = {
  'top-9-sst-1-1': {
    topicTitle: 'The French Revolution: Estates, 1789 & Abolition of Monarchy',
    duration: '24 mins',
    description: 'Trace the social, economic, and political crisis of Old Regime France, the Declaration of Rights (1789), Jacobin rule, and lasting democratic ideals.',
    objectives: [
      'Explain why the Third Estate bore the full tax burden under the Old Regime.',
      'Trace 1789 milestones: Estates-General, Tennis Court Oath, Storming of the Bastille, and Declaration of the Rights of Man and Citizen.',
      'Evaluate the Reign of Terror under Robespierre and the revolution’s legacy for liberty, equality, and women’s rights.',
    ],
    prerequisites: ['Basic idea of absolute monarchy and feudal privileges.'],
    keyFormulasOrConcepts: [
      { label: 'Three Estates', formulaOrRule: '1st (Clergy) & 2nd (Nobility): tax-exempt privileges | 3rd (90% peasants, artisans, middle class): paid Taille & Tithe' },
      { label: '1789 Turning Points', formulaOrRule: '20 June: Tennis Court Oath | 14 July: Storming of the Bastille | 4 Aug: Feudalism abolished | Aug: Rights Declaration' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Causes & 1789 Outbreak',
        content: [
          'By 1789 France faced empty coffers (wars, American Independence debt, Versailles upkeep), population growth driving bread prices up (subsistence crisis), and rising resentment among educated Third Estate professionals (middle class) influenced by Locke, Montesquieu, and Rousseau.',
          'When Louis XVI convened the Estates-General with one vote per Estate instead of one vote per member, Third Estate delegates walked out, swore the Tennis Court Oath to draft a constitution, and Parisian crowds stormed the Bastille fortress on 14 July 1789.',
        ],
      },
      {
        sectionTitle: '2. Republic, Reign of Terror & Women’s Struggle',
        content: [
          'The 1791 Constitution created a constitutional monarchy with "active" (tax-paying male) vs "passive" citizens. Later, radical Jacobins led by Maximilien Robespierre declared a Republic (1792), executed Louis XVI, and enforced strict price controls and equality—yet executed thousands by guillotine during the Reign of Terror (1793–94).',
          'French women formed political clubs (like the Society of Revolutionary and Republican Women) and Olympe de Gouges wrote a Declaration of the Rights of Woman; though Jacobins closed women’s clubs, French women finally won voting rights in 1946.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Analysing the Estates-General Voting Dispute',
        problem: 'Why did the Third Estate reject the traditional voting rule at the Estates-General in May 1789?',
        steps: [
          'Under Old Regime rules, each Estate had 1 collective vote—so Clergy + Nobility always outvoted the Third Estate 2 to 1 on tax exemptions.',
          'The Third Estate (600 delegates representing ~98% of France) demanded each member vote individually in a single assembly ("one person, one vote").',
        ],
        answerCheck: 'Explains the 2-to-1 structural deadlock clearly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking the 1791 Constitution gave every French adult the vote',
        whyItHappens: 'Forgetting the active/passive citizen divide.',
        howToAvoid: 'Only men over 25 paying taxes equal to 3 days of a labourer’s wage were "active" voters; women and poorer men remained passive citizens.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-1-1',
        difficulty: 'basic',
        question: 'Distinguish between Tithe and Taille in pre-1789 France.',
        hint: 'One went to the Church, the other to the King’s treasury.',
        solution: 'Tithe was a religious tax (about one-tenth of agricultural produce) levied by the Church; Taille was a direct land/income tax paid to the state—both paid by the Third Estate.',
      },
      {
        id: 'pq-9-sst-1-2',
        difficulty: 'intermediate',
        question: 'How did philosophers like Montesquieu and Rousseau inspire the French Revolution?',
        hint: 'Separation of powers and social contract.',
        solution: 'Montesquieu argued for dividing government into legislative, executive, and judicial powers instead of royal absolutism; Rousseau argued government rests on a social contract with the people.',
      },
      {
        id: 'pq-9-sst-1-3',
        difficulty: 'challenging',
        question: 'Evaluate the legacy of the French Revolution for both Europe and colonised peoples.',
        hint: 'Connect abolition of feudalism and democratic rights with anti-colonial leaders.',
        solution: 'Liberty, equality before law, and popular sovereignty spread across Europe, eroding feudalism and divine-right monarchy; later, anti-colonial thinkers like Tipu Sultan and Raja Rammohun Roy engaged with revolutionary ideas of rights and constitutionalism.',
      },
    ],
    recap: ['Can I explain the 3 Estates, 1789 events, Reign of Terror, and limits of 1791 rights?'],
    verification: { source: 'NCERT Class 9 History Ch. 1 core sequence', status: 'verified-core' },
  },

  '9:social-science:socialism in europe and the russian revolution': {
    topicTitle: '1917 Russian Revolutions: February, October & Soviet Transformation',
    duration: '24 mins',
    description: 'Contrast liberals, radicals, and conservatives; trace the 1905 and 1917 Russian revolutions; and examine Lenin’s Bolshevik policies and Stalin’s collectivisation.',
    objectives: [
      'Compare liberal, radical, conservative, and socialist ideas in 19th-century Europe.',
      'Explain causes of the 1905 Bloody Sunday and 1917 February & October Revolutions.',
      'Trace Bolshevik transformation (banks/land nationalisation, Civil War) and Stalin’s Five-Year Plans & collectivisation.',
    ],
    prerequisites: ['French Revolution ideals and early industrial factory conditions.'],
    keyFormulasOrConcepts: [
      { label: 'Two 1917 Revolutions', formulaOrRule: 'February 1917: Tsar abdicates, Provisional Govt + Soviets | October 1917: Bolsheviks (Lenin) seize power' },
      { label: 'Lenin’s April Theses', formulaOrRule: '1. End WWI immediately | 2. Transfer land to peasants | 3. Nationalise banks' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Industrial Distress & 1917 Turning Points',
        content: [
          'Industrialisation brought long hours and low wages; socialists (Robert Owen, Karl Marx) argued workers must replace private capitalist profit with collective social ownership.',
          'Russia under Tsar Nicholas II suffered autocracy, peasant land hunger, and catastrophic WWI defeats/shortages. In Feb 1917, women-led textile strikes and mutinying soldiers toppled the Tsar. When the Provisional Government continued the war, Lenin’s Bolsheviks rallied workers and soldiers around "Peace, Land, Bread" and seized power in October 1917.',
        ],
      },
      {
        sectionTitle: '2. Civil War, Five-Year Plans & Collectivisation',
        content: [
          'After winning the Civil War against anti-Bolshevik "Whites", the USSR introduced centralised Five-Year Plans (rapid steel/electricity growth) and under Stalin forced peasants into collective farms ("kolkhoz")—crushing resistant wealthier peasants ("kulaks"), yet suffering disastrous grain harvests and famine (1930–33).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'February vs October 1917',
        problem: 'Distinguish the aims and outcomes of the February Revolution and the October Revolution in Russia.',
        steps: [
          'February 1917: Spontaneous bread strikes and soldier mutiny overthrew Tsar Nicholas II’s autocracy and created a liberal-led Provisional Government alongside worker/soldier Soviets.',
          'October 1917: Organised Bolshevik uprising led by Lenin and Trotsky overthrew the Provisional Government, withdrew from WWI, nationalised banks/industry, and distributed land to peasants.',
        ],
        answerCheck: 'Clearly separates anti-Tsarist February from anti-Provisional-Govt Bolshevik October ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing European "liberals" with modern universal-suffrage democrats',
        whyItHappens: 'Using modern meanings.',
        howToAvoid: 'In 19th-century Europe, liberals wanted parliamentary limits on monarchs yet opposed votes for women and poor non-propertied men (radicals wanted broader suffrage).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-2-1',
        difficulty: 'basic',
        question: 'What were the three demands in Lenin’s "April Theses"?',
        hint: 'War, land, and banks.',
        solution: 'Immediate Russian withdrawal from World War I, transfer of land to the peasants, and nationalisation of all banks.',
      },
      {
        id: 'pq-9-sst-2-2',
        difficulty: 'intermediate',
        question: 'Why did the Tsarist autocracy collapse in February 1917?',
        hint: 'Consider WWI losses, food/fuel shortages, and army mutiny.',
        solution: 'Massive WWI casualties, disrupted railways, severe bread and fuel shortages in Petrograd, and refusal of garrison troops to fire on striking workers/women left Tsar Nicholas II powerless to rule.',
      },
      {
        id: 'pq-9-sst-2-3',
        difficulty: 'challenging',
        question: 'Why did Stalin launch collectivisation of agriculture, and why did many peasants resist it?',
        hint: 'Consider grain supply to cities and forced loss of private plots/livestock.',
        solution: 'Fearing grain hoarding by rich peasants ("kulaks") would starve industrial towns, Stalin forced small farms into large mechanised collective farms (kolkhoz). Angry peasants slaughtered livestock and burned crops rather than surrender land and independence, triggering severe famine.',
      },
    ],
    recap: ['Can I distinguish Feb vs Oct 1917 and explain Five-Year Plans and collectivisation?'],
    verification: { source: 'NCERT Class 9 History Ch. 2 core sequence', status: 'verified-core' },
  },

  '9:social-science:nazism and the rise of hitler': {
    topicTitle: 'Weimar Crisis, Nazi Ideology, Totalitarian State & Holocaust',
    duration: '24 mins',
    description: 'Trace how WWI defeat, the Treaty of Versailles, and the 1929 Depression undermined Weimar democracy and enabled Nazi racial dictatorship.',
    objectives: [
      'Explain why Germans resented the Treaty of Versailles and why the Weimar Republic struggled.',
      'Analyse how the 1929 Great Depression helped Hitler win mass electoral support by 1932–33.',
      'Explain Nazi racial hierarchy, youth indoctrination, and the persecution culminating in the Holocaust.',
    ],
    prerequisites: ['First World War alliances and Great Depression basics.'],
    keyFormulasOrConcepts: [
      { label: 'Enabling Act (March 1933)', formulaOrRule: 'Sidelined Parliament and gave Hitler dictatorial powers to rule by decree, banning all other parties.' },
      { label: 'Nazi Ideology Pillars', formulaOrRule: 'Racial hierarchy (Nordic "Aryan" vs Jews/others) + Lebensraum (living space) + total loyalty to Führer' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. From Weimar Fragility to 1933 Dictatorship',
        content: [
          'After WWI defeat, Germany’s new Weimar Republic had to sign the harsh Treaty of Versailles (losing 13% territory, colonies, military strength, and paying £6 billion reparations). Hyperinflation in 1923 and the 1929 Wall Street Crash wiped out savings and pushed unemployment to 6 million.',
          'Using propaganda rallies, radio, and promises of jobs and restored pride, the Nazi Party surged to 37% in 1932; appointed Chancellor in Jan 1933, Hitler used the Reichstag Fire Decree and Enabling Act (March 1933) to crush civil liberties, unions, and opposition.',
        ],
      },
      {
        sectionTitle: '2. Racial State, Youth & The Holocaust',
        content: [
          'Nazi pseudo-science ranked "Nordic German Aryans" at the top and targeted Jews as racial enemies—moving from boycott and Nuremberg Laws (stripping citizenship) to ghettos and industrial extermination camps during WWII (the Holocaust, killing 6 million Jews alongside millions of Poles, Russians, Roma, and disabled people).',
          'Schools were purged of Jewish teachers, textbooks taught racial hatred, boys joined Jungvolk/Hitler Youth, and girls were told their primary role was bearing "racially pure" children.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why the 1929 Crash Transformed Nazi Support',
        problem: 'The Nazi Party won under 3% of votes in 1928 yet became the largest party in 1932. What changed?',
        steps: [
          'After 1929, US loans stopped, German factories shut, unemployment hit 6 million, and middle-class savings vanished.',
          'Weimar coalition cabinets fell repeatedly via Article 48 instability, making desperate voters susceptible to Hitler’s promises of employment and strong order.',
        ],
        answerCheck: 'Links economic collapse + Weimar constitutional instability to Nazi rise ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Claiming Hitler conquered Germany purely by military coup before 1933',
        whyItHappens: 'Forgetting how he entered office.',
        howToAvoid: 'Note he was appointed Chancellor legally in January 1933 after electoral gains, and THEN dismantled democracy via the Fire Decree and Enabling Act.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-3-1',
        difficulty: 'basic',
        question: 'State three harsh terms imposed on Germany by the Treaty of Versailles (1919).',
        hint: 'Territory, army/resources, and reparations.',
        solution: 'Germany lost overseas colonies, 13% of its territories (including Alsace-Lorraine, Rhineland demilitarisation, and coal-rich Saar/Ruhr pressures), had its army severely restricted, and was declared guilty for the war and fined £6 billion in reparations.',
      },
      {
        id: 'pq-9-sst-3-2',
        difficulty: 'intermediate',
        question: 'What was the Enabling Act of March 1933, and how did it end Weimar democracy?',
        hint: 'Think of Parliament, decrees, and rival parties.',
        solution: 'Passed after arresting opponents, the Enabling Act sidelined the Reichstag Parliament and gave Hitler power to rule by decree, allowing him to ban all political parties and trade unions except the Nazis and establish total state control.',
      },
      {
        id: 'pq-9-sst-3-3',
        difficulty: 'challenging',
        question: 'How did the Nazi state use schools and youth organisations to shape children’s thinking?',
        hint: 'Separate teachers/textbooks, Hitler Youth, and gender roles.',
        solution: 'Politically unreliable and Jewish teachers were dismissed, children were segregated, textbooks rewrote science and history to preach racial hierarchy and hatred of Jews, boys underwent aggressive physical/military conditioning in Jungvolk and Hitler Youth, and girls were trained to become obedient mothers of "Aryan" children.',
      },
    ],
    recap: ['Can I connect Versailles + 1929 Depression to the 1933 Enabling Act and Nazi racial policies?'],
    verification: { source: 'NCERT Class 9 History Ch. 3 core sequence', status: 'verified-core' },
  },

  '9:social-science:forest society and colonialism': {
    topicTitle: 'Colonial Forestry, Commercial Timber & Tribal Rebellions',
    duration: '18 mins',
    description: 'Understand how railway sleepers and ship timber drove colonial forest laws, affecting shifting cultivators, hunters, and forest rebellions in Bastar and Java.',
    objectives: [
      'Explain why British India cleared forests for railways, ships, and tea/coffee plantations.',
      'Analyse how the 1865/1878 Forest Acts divided forests and banned traditional grazing, hunting, and shifting cultivation.',
      'Compare Bastar’s 1910 rebellion (Gunda Dhur) with Java’s Saminist resistance under Dutch rule.',
    ],
    prerequisites: ['Colonial economic exploitation in India (Class 8 History).'],
    keyFormulasOrConcepts: [
      { label: 'Scientific Forestry', formulaOrRule: 'Replaced diverse natural forests with single-species straight rows (teak, sal) for commercial timber.' },
      { label: '1878 Forest Act Classes', formulaOrRule: 'Reserved (best timber; no villager access) | Protected | Village forests' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Railways, Scientific Forestry & Livelihoods Lost',
        content: [
          'From the 1850s, expanding railways needed ~1,760–2,000 wooden sleepers per mile plus locomotive fuelwood. Dietrich Brandis set up the Indian Forest Service (1864); the 1878 Act banned villagers from cutting wood, grazing cattle, or collecting fruit/roots in Reserved Forests.',
          'Banning "swidden" (shifting cultivation—podu, jhum, bewar) displaced forest communities who had rotated ash-fertilised plots sustainably, while colonial officials handed big-game hunting bounties yet criminalised local subsistence hunting.',
        ],
      },
      {
        sectionTitle: '2. Resistance in Bastar (1910) & Java',
        content: [
          'In Bastar (Chhattisgarh), when the British proposed reserving two-thirds of forests and stopping shifting cultivation, Dhurwa communities led by Gunda Dhur circulated mango boughs and chillies as rebellion signals, forcing the British to suspend reservation temporarily.',
          'In Dutch-ruled Java, Kalangs resisted and Surontiko Samin argued the state did not create wind, water, earth, or wood and refused taxes.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Colonial Foresters Hated Shifting Cultivation',
        problem: 'Give two reasons why European foresters banned shifting cultivation.',
        steps: [
          'Foresters feared burning cleared patches could spread fire and destroy valuable commercial timber.',
          'Mobile cultivators were harder to tax than settled plough farmers.',
        ],
        answerCheck: 'Covers both commercial timber risk and tax administration ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assuming "scientific forestry" meant protecting biodiversity',
        whyItHappens: 'Misreading the word "scientific".',
        howToAvoid: 'Clarify colonial "scientific forestry" meant monoculture plantations (teak/sal) for timber yield—reducing ecological diversity and food/medicine plants used by locals.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-4-1',
        difficulty: 'basic',
        question: 'Why did the British need vast quantities of Indian timber in the 19th century?',
        hint: 'Think of ships and transport tracks.',
        solution: 'To build Royal Navy ships after English oak forests dwindled, and to supply millions of wooden sleepers and fuel for India’s expanding railway network.',
      },
      {
        id: 'pq-9-sst-4-2',
        difficulty: 'intermediate',
        question: 'How did the 1878 Forest Act transform the daily lives of forest villagers?',
        hint: 'Consider fuel, grazing, hunting, and shifting cultivation.',
        solution: 'Reserved forests barred villagers from gathering fuelwood, grazing cattle, hunting small game, or practising shifting cultivation—turning everyday survival activities into punishable crimes.',
      },
      {
        id: 'pq-9-sst-4-3',
        difficulty: 'challenging',
        question: 'Compare the causes and methods of resistance in Bastar (1910) with Samin’s challenge in Java.',
        hint: 'Armed uprising vs non-violent tax/labour refusal.',
        solution: 'Both arose from colonial forest monopolies displacing local people. In Bastar, communities organised secretly with mango boughs/chillies, looted bazaars, and attacked officials before British troops crushed them (though forcing concessions). In Java, Surontiko Samin led a peaceful philosophical refusal of taxes and forced timber labour, arguing nature belonged to no state.',
      },
    ],
    recap: ['Can I explain how railways and the 1878 Forest Act impacted forest communities in Bastar and Java?'],
    verification: { source: 'NCERT Class 9 History Ch. 4 core sequence', status: 'verified-core' },
  },

  '9:social-science:pastoralists in the modern world': {
    topicTitle: 'Nomadic Pastoralism, Colonial Borders & Grazing Restrictions',
    duration: '18 mins',
    description: 'Follow seasonal movements of Indian and African pastoralists (Gujjar Bakarwals, Gaddis, Dhangars, Raikas, Maasai) and how modern borders/laws reshaped grazing.',
    objectives: [
      'Connect pastoral seasonal migration to mountain snows and monsoon dry/wet cycles.',
      'Explain how colonial Waste Land Rules, Forest Acts, Grazing Tax, and Criminal Tribes Act squeezed pastoralists.',
      'Compare Indian pastoral adaptations with East African Maasai land loss.',
    ],
    prerequisites: ['Colonial forest policies (Ch. 4).'],
    keyFormulasOrConcepts: [
      { label: 'Why Pastoralists Move', formulaOrRule: 'Seasonal pasture regeneration: prevents overgrazing and matches snowmelt (mountains) or monsoon grass (plains).' },
      { label: 'Four Colonial Pressures', formulaOrRule: 'Waste Land Rules → cultivation | Forest Acts → grazing permits | Criminal Tribes Act (1871) | Grazing Tax' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Indian & African Pastoral Rhythms Under Pressure',
        content: [
          'Mountain pastoralists (Gujjar Bakarwals of Jammu & Kashmir, Gaddis of Himachal) graze high alpine meadows in summer and descend to low Siwalik scrub in winter. Plateau/arid pastoralists (Maharashtra’s Dhangars, Karnataka/Andhra’s Gollas/Kurumas, Rajasthan’s Raikas) move between dry scrub and wet coastal/harvested stubble fields—providing valuable manure to farmers.',
          'Colonial governments treated uncultivated pastures as "wasteland", turned them into taxed farms or Reserved Forests, restricted movement with passes, and branded nomadic groups under the Criminal Tribes Act (1871).',
          'In East Africa, colonial borders cut Maasailand in half between British Kenya and German Tanganyika, handing best grazing lands to white settlers and game reserves (Serengeti, Maasai Mara), trapping cattle in drought-prone areas.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Mutual Benefit Between Dhangars and Konkan Farmers',
        problem: 'Why did Konkan peasants welcome Dhangar shepherds onto their fields after the kharif rice harvest?',
        steps: [
          'Dhangar flocks grazed on leftover paddy stubble while their droppings richly manured the fields before the next rabi crop.',
          'In return, Konkan peasants gave rice and grain to the shepherds to carry back to the dry plateau.',
        ],
        answerCheck: 'Shows symbiotic ecological and economic exchange ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assuming nomadic pastoralists wandered aimlessly',
        whyItHappens: 'Misunderstanding "nomadic".',
        howToAvoid: 'Emphasise that pastoralists followed strict, calculated seasonal routes timed to rainfall, snowmelt, and soil recovery.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-5-1',
        difficulty: 'basic',
        question: 'Why do Gujjar Bakarwals move from the Siwalik hills to high Kashmir mountains every summer?',
        hint: 'Match snowmelt and winter cold.',
        solution: 'When winter snow melts by April, lush high-altitude mountain pastures open up; in winter they return to warm low Siwalik foothills where dry scrub keeps herds fed.',
      },
      {
        id: 'pq-9-sst-5-2',
        difficulty: 'intermediate',
        question: 'State three colonial policies that restricted pastoral movement and reduced grazing lands in India.',
        hint: 'Waste Land Rules, Forest Acts, and Taxes/Criminal Tribes Act.',
        solution: '(1) Waste Land Rules converted grazing grounds into cultivated revenue land; (2) Forest Acts banned or permit-restricted entry into Reserved/Protected forests; (3) Grazing Tax charged per animal, while the 1871 Criminal Tribes Act forced many nomads into notified settlements.',
      },
      {
        id: 'pq-9-sst-5-3',
        difficulty: 'challenging',
        question: 'How did colonial borders and wildlife reserves worsen drought losses for the Maasai?',
        hint: 'Compare open seasonal movement with fenced-in drought zones.',
        solution: 'Before colonialism, Maasai herders survived droughts by moving cattle to distant wetter pastures. Once colonial borders, white-settler ranches, and wildlife parks (like Serengeti) fenced them into ~40% poorer semi-arid zones, cattle could no longer migrate out during drought—causing massive starvation.',
      },
    ],
    recap: ['Can I explain seasonal pastoral migrations and how colonial laws impacted both Indian herders and the Maasai?'],
    verification: { source: 'NCERT Class 9 History Ch. 5 core sequence', status: 'verified-core' },
  },

  '9:social-science:india – size and location': {
    topicTitle: 'India’s Latitudinal/Longitudinal Extent, IST & Neighbourhood',
    duration: '18 mins',
    description: 'Locate India’s hemispheres, Tropic of Cancer, 82°30′E Standard Meridian, and strategic Indian Ocean trade position.',
    objectives: [
      'State India’s latitudinal (8°4′N–37°6′N) and longitudinal (68°7′E–97°25′E) span and total area (3.28 million sq km).',
      'Explain why 82°30′E is India’s Standard Meridian (eliminating the ~2-hour Gujarat–Arunachal lag).',
      'Explain why day-night duration varies more in Kashmir than Kanyakumari, and India’s central Indian Ocean position.',
    ],
    prerequisites: ['Latitude, longitude, and time zones (4 minutes per 1° longitude).'],
    keyFormulasOrConcepts: [
      { label: 'India Coordinates & Rank', formulaOrRule: '8°4′N to 37°6′N | 68°7′E to 97°25′E | 7th largest country (2.4% world land area)' },
      { label: 'Standard Meridian (IST)', formulaOrRule: '82°30′E (passes through Mirzapur, UP) → 5 hrs 30 min ahead of GMT' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Size, Time Lag & Daylight Differences',
        content: [
          'India spans ~30° of latitude and ~30° of longitude. Because Earth rotates 1° every 4 minutes, 30° across Gujarat to Arunachal Pradesh creates a ~2-hour sunrise/sunset difference—so 82°30′E is used nationwide for uniform Indian Standard Time (IST).',
          'Near the Equator (Kanyakumari at ~8°N), day and night stay close to 12 hours year-round; farther north in Kashmir (~37°N), tilted Earth angles make summer days much longer and winter nights much longer.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Calculating Time Offset for 82°30′E',
        problem: 'Verify mathematically why IST (82°30′E) is 5 hours 30 minutes ahead of 0° GMT.',
        steps: [
          'Earth rotates 360° in 24 hours → 15° per hour (or 4 minutes per 1°).',
          '82.5° × 4 min/degree = 330 minutes.',
          '330 minutes ÷ 60 = 5 hours 30 minutes ahead (east of Greenwich).',
        ],
        answerCheck: '5 × 60 + 30 = 330 minutes = 82.5 × 4 ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing why east-west km width differs slightly from north-south km length despite both being ~30°',
        whyItHappens: 'Assuming longitudes stay evenly spaced.',
        howToAvoid: 'Latitudes remain ~111 km apart, whereas longitudes converge toward the poles—making India’s N–S length (3,214 km) slightly longer than E–W width (2,933 km).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-6-1',
        difficulty: 'basic',
        question: 'Name the latitude that divides India into almost two equal parts, and state India’s rank in world land area.',
        hint: '23°30′N.',
        solution: 'The Tropic of Cancer (23°30′N) divides India roughly in half. India is the 7th largest country by area (3.28 million sq km).',
      },
      {
        id: 'pq-9-sst-6-2',
        difficulty: 'intermediate',
        question: 'Why is there a two-hour sunrise lag between Arunachal Pradesh and Gujarat, yet clocks show the exact same time?',
        hint: '30° longitude × 4 minutes vs Standard Meridian.',
        solution: 'Their ~30° longitudinal separation creates a 120-minute (2-hour) solar time difference, yet both follow the Standard Meridian 82°30′E (IST) so all Indian watches stay uniform.',
      },
      {
        id: 'pq-9-sst-6-3',
        difficulty: 'challenging',
        question: 'Explain why the difference between day and night durations is barely felt at Kanyakumari but strongly felt in Kashmir.',
        hint: 'Compare distance from the Equator.',
        solution: 'Kanyakumari lies near the Equator (8°4′N), where the circle of illumination always splits parallels nearly in half (~12 h day/night). Kashmir lies around 37°N, where Earth’s 23.5° axial tilt produces large seasonal swings in daylight length.',
      },
    ],
    recap: ['Can I verify IST (5h 30m) from 82°30′E and explain daylight variation with latitude?'],
    verification: { source: 'NCERT Class 9 Geography Ch. 1 core concepts', status: 'verified-core' },
  },

  '9:social-science:physical features of india': {
    topicTitle: 'Six Physiographic Divisions of India',
    duration: '22 mins',
    description: 'Compare India’s six major physiographic divisions—Himalayas, Northern Plains, Peninsular Plateau, Indian Desert, Coastal Plains, and Islands.',
    objectives: [
      'Compare the three parallel Himalayan ranges (Himadri, Himachal, Shiwaliks).',
      'Distinguish northern plain relief belts (Bhabar, Terai, Bhangar, Khadar) and Western vs Eastern Ghats.',
      'Contrast Andaman & Nicobar (elevated submarine mountain islands) with Lakshadweep (coral islands).',
    ],
    prerequisites: ['Basic map reading of Indian mountains, rivers, and coasts.'],
    keyFormulasOrConcepts: [
      { label: 'Three Himalayan Ranges', formulaOrRule: 'Himadri (Great/Inner, ~6000 m, snowbound) | Himachal (Lesser, hill stations/valleys) | Shiwaliks (Outer, unconsolidated gravel, Duns)' },
      { label: 'Plains Relief Belts', formulaOrRule: 'Bhabar (pebble belt; streams disappear) → Terai (marshy re-emergence) → Bhangar (old alluvium) → Khadar (new fertile floodplains)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Young Fold Mountains & Ancient Plateau',
        content: [
          'The Himalayas are geologically young fold mountains with sharp peaks and deep valleys, whereas the Peninsular Plateau is an ancient crystalline igneous/metamorphic landmass (Central Highlands + Deccan Plateau, including fertile volcanic Deccan Trap black soil).',
          'Western Ghats (continuous, higher 900–1600 m, crossed only via passes like Thal/Bhor/Pal Ghats; highest peak Anamudi) contrast with Eastern Ghats (lower ~600 m, discontinuous and cut by east-flowing rivers like Godavari/Krishna; Mahendragiri).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Comparing Western and Eastern Ghats',
        problem: 'Give three clear geographical differences between the Western Ghats and Eastern Ghats.',
        steps: [
          'Continuity: Western Ghats are continuous and crossed only through passes; Eastern Ghats are discontinuous and dissected by rivers draining into the Bay of Bengal.',
          'Elevation: Western Ghats average 900–1600 m (rising southward to Anamudi 2,695 m); Eastern Ghats average ~600 m.',
          'Rainfall: Western Ghats trigger heavy orographic monsoon rain on their western slopes.',
        ],
        answerCheck: 'Covers continuity, elevation, and monsoon effect cleanly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing Bhabar and Terai',
        whyItHappens: 'Both sit at the Himalayan foothills.',
        howToAvoid: 'Bhabar = coarse pebble strip right below Shiwaliks where rivers sink underground; Terai = wet marshy forest belt just south of Bhabar where streams resurface.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-7-1',
        difficulty: 'basic',
        question: 'Name the three parallel ranges of the Himalayas from north to south.',
        hint: 'Innermost, middle, outermost.',
        solution: 'Himadri (Great/Inner Himalayas), Himachal (Lesser Himalayas), and Shiwaliks (Outer Himalayas).',
      },
      {
        id: 'pq-9-sst-7-2',
        difficulty: 'intermediate',
        question: 'Distinguish between the Western Coastal Plain and Eastern Coastal Plain of India.',
        hint: 'Compare width, river landforms (estuaries vs deltas), and divisions.',
        solution: 'The Western Coastal Plain (Konkan, Kannad, Malabar) is narrow and wedged between Western Ghats and Arabian Sea with estuaries; the Eastern Coastal Plain (Northern Circar, Coromandel) is much wider and flatter with large fertile river deltas (Mahanadi, Godavari, Krishna, Kaveri).',
      },
      {
        id: 'pq-9-sst-7-3',
        difficulty: 'challenging',
        question: 'How do India’s diverse physiographic divisions complement each other economically?',
        hint: 'Connect Himalayas (water/forest), Plains (grain), Plateau (minerals), and Coasts/Islands (ports).',
        solution: 'The northern mountains supply perennial river water and forest wealth; the northern plains act as the country’s granary; the Peninsular Plateau holds rich metallic/coal minerals supporting industry; and coastal plains and islands enable ports, fisheries, and maritime trade.',
      },
    ],
    recap: ['Can I contrast the 3 Himalayan ranges, 4 plain belts, 2 Ghats, and 2 island groups?'],
    verification: { source: 'NCERT Class 9 Geography Ch. 2 core concepts', status: 'verified-core' },
  },

  '9:social-science:drainage': {
    topicTitle: 'Himalayan vs Peninsular Rivers & River Pollution',
    duration: '20 mins',
    description: 'Compare perennial Himalayan river systems (Indus, Ganga, Brahmaputra) with seasonal Peninsular rivers, lakes, and river conservation.',
    objectives: [
      'Contrast Himalayan (perennial, long, meandering, deep gorges) and Peninsular (seasonal, shorter, shallower) rivers.',
      'Trace the major courses of Indus, Ganga, Brahmaputra, Narmada/Tapi (west-flowing rift valleys), and Godavari/Mahanadi/Krishna/Kaveri.',
      'Explain natural vs human-made lakes and causes/remedies of river pollution.',
    ],
    prerequisites: ['India’s mountains and plateau relief (Ch. 2).'],
    keyFormulasOrConcepts: [
      { label: 'Himalayan vs Peninsular', formulaOrRule: 'Himalayan: rain + snowmelt (perennial), large basins/deltas | Peninsular: rainfall-dependent (seasonal)' },
      { label: 'West-Flowing Rift Rivers', formulaOrRule: 'Narmada & Tapi flow west into the Arabian Sea through rift valleys, forming estuaries (not deltas).' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Major River Systems & Lakes',
        content: [
          'The Ganga originates from Bhagirathi (Gangotri) and Alaknanda joining at Devaprayag, joined by Yamuna, Ghaghara, Gandak, Kosi, and Son before forming the Sundarban Delta with the Brahmaputra (known as Tsangpo in Tibet, Dihang in Arunachal).',
          'Peninsular rivers: Godavari ("Dakshin Ganga") is the largest peninsular river; Narmada and Tapi flow west through rift valleys into estuaries rather than deltas.',
          'Lakes moderate climate, regulate river flow, generate hydel power, and support tourism (freshwater Wular tectonic lake, Dal, Nainital; saltwater Sambhar).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Brahmaputra Carries More Silt in Assam Than Tibet',
        problem: 'Why does the Brahmaputra carry far less water and silt in Tibet than in Assam?',
        steps: [
          'Tibet is a cold, dry region, so the Tsangpo has low water volume and modest erosion.',
          'Entering high-rainfall Arunachal Pradesh and Assam, heavy monsoon rains and numerous tributaries swell its flow and erode soft Himalayan sediments into braided channels and river islands (Majuli).',
        ],
        answerCheck: 'Connects dry cold Tibetan plateau vs high-rainfall Assam valley ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Listing Narmada and Tapi as forming deltas on the east coast',
        whyItHappens: 'Assuming all large Indian rivers flow east.',
        howToAvoid: 'Remember Narmada and Tapi flow WEST through hard-rock rift valleys and form ESTUARIES in the Arabian Sea.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-8-1',
        difficulty: 'basic',
        question: 'Which two large peninsular rivers flow westward into the Arabian Sea and form estuaries?',
        hint: 'They flow through rift valleys in central-western India.',
        solution: 'The Narmada and the Tapi.',
      },
      {
        id: 'pq-9-sst-8-2',
        difficulty: 'intermediate',
        question: 'State three major differences between Himalayan and Peninsular rivers.',
        hint: 'Source of water, length/erosion, and seasonal flow.',
        solution: 'Himalayan rivers are perennial (fed by both snowmelt and rain), have long courses with active erosion, meanders, and oxbow lakes, and carry huge silt loads. Peninsular rivers are mostly seasonal (rain-fed), shorter and shallower, and cut straighter courses across hard rock.',
      },
      {
        id: 'pq-9-sst-8-3',
        difficulty: 'challenging',
        question: 'Why are rivers vital for India’s economy, and what drives river pollution?',
        hint: 'Irrigation, navigation, hydel power vs untreated sewage/effluents.',
        solution: 'Rivers supply fresh water for irrigation, drinking, hydroelectricity, and inland navigation. Growing urbanisation and industrialisation discharge untreated domestic sewage and toxic factory effluents directly into rivers, reducing self-cleansing capacity as heavy water extraction lowers river flow.',
      },
    ],
    recap: ['Can I contrast Himalayan vs Peninsular rivers and trace Ganga, Brahmaputra, and Narmada/Godavari?'],
    verification: { source: 'NCERT Class 9 Geography Ch. 3 core concepts', status: 'verified-core' },
  },

  '9:social-science:climate': {
    topicTitle: 'Climate Controls, Indian Monsoon Mechanism & Seasons',
    duration: '24 mins',
    description: 'Explain the six climate controls, how ITCZ, Tibetan heating, and jet streams drive India’s advancing/retreating monsoon, and India’s four seasons.',
    objectives: [
      'Explain the six factors controlling any place’s climate (latitude, altitude, pressure/winds, distance from sea, ocean currents, relief).',
      'Explain the monsoon mechanism (differential heating, ITCZ shift, Tibetan plateau, Coriolis deflection).',
      'Compare India’s four seasons: Cold Weather, Hot Weather ("loo", "Kaal Baisakhi"), Advancing Monsoon, and Retreating Monsoon ("October heat").',
    ],
    prerequisites: ['Latitude, air pressure (high → low), and Coriolis deflection basics.'],
    keyFormulasOrConcepts: [
      { label: 'Climate vs Weather', formulaOrRule: 'Weather = day-to-day atmospheric state | Climate = sum total of weather over a long area and period (>30 yrs)' },
      { label: 'Monsoon Drivers', formulaOrRule: 'Differential land-sea heating + Summer ITCZ shift over Ganga plains + SW cross-equatorial trade winds' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Why India Has a Monsoon Climate',
        content: [
          'Lying astride the Tropic of Cancer with the Himalayas blocking freezing Central Asian winds, India maintains a warm tropical-monsoon regime.',
          'In summer, intense heating over northern India creates low pressure (shifting the ITCZ—monsoon trough—northward), drawing moist SE trade winds from the southern Indian Ocean across the Equator, where Coriolis force deflects them right into SW Monsoon winds splitting into the Arabian Sea and Bay of Bengal branches.',
          'By Oct–Nov, southward sun retreat brings high-pressure transition ("October heat": hot days, humid land) and retreating NE winds picking up moisture over the Bay of Bengal to bring winter rain to the Tamil Nadu/Coromandel coast.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Explaining Regional Monsoon Rainfall Contrasts',
        problem: 'Why does western Rajasthan receive scanty rainfall while Mawsynram (Meghalaya) receives the world’s highest?',
        steps: [
          'In Meghalaya, funnel-shaped Khasi hills trap moisture-laden Bay of Bengal monsoon winds, forcing intense orographic uplift and rain.',
          'In Rajasthan, the Aravalli hills run PARALLEL to the Arabian Sea monsoon winds rather than blocking them, and heated dry air raises moisture-holding capacity without condensation.',
        ],
        answerCheck: 'Explains relief orientation (funnel barrier vs parallel hills) accurately ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Tamil Nadu gets most rain in June–July from the SW Monsoon',
        whyItHappens: 'Assuming all India gets rain from the same branch.',
        howToAvoid: 'Tamil Nadu lies in the rain shadow of the Western Ghats during June–Sept and receives its main rainfall in Oct–Dec from the Retreating (NE) Monsoon and Bay of Bengal cyclones.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-9-1',
        difficulty: 'basic',
        question: 'Name the six major controls of climate at any place.',
        hint: 'Latitude, height, winds, ocean proximity, currents, and hills.',
        solution: 'Latitude, altitude, pressure and wind system, distance from the sea (continentality), ocean currents, and relief features.',
      },
      {
        id: 'pq-9-sst-9-2',
        difficulty: 'intermediate',
        question: 'What causes "October heat" during the retreating monsoon season?',
        hint: 'Think of clear skies alongside still-moist ground.',
        solution: 'As the monsoon withdraws in October–November, skies clear and daytime temperatures rise while the land remains damp—creating oppressive, humid weather known as October heat.',
      },
      {
        id: 'pq-9-sst-9-3',
        difficulty: 'challenging',
        question: 'Why do the Himalayas play a critical role in keeping India warmer in winter and wetter in summer than Central Asia?',
        hint: 'Consider northern cold winds and southern moisture-bearing monsoon winds.',
        solution: 'In winter, the towering Himalayas act as a barrier blocking freezing cold winds from Central Asia, keeping northern India much milder than comparable latitudes. In summer, they act as a wall trapping SW Monsoon clouds and forcing heavy precipitation across the northern plains.',
      },
    ],
    recap: ['Can I explain the 6 climate controls, monsoon wind shift, and why Tamil Nadu gets winter/retreating rain?'],
    verification: { source: 'NCERT Class 9 Geography Ch. 4 core concepts', status: 'verified-core' },
  },

  '9:social-science:natural vegetation and wildlife': {
    topicTitle: 'Five Natural Vegetation Types & Biodiversity Conservation',
    duration: '18 mins',
    description: 'Classify India’s five major vegetation zones by rainfall and altitude, and understand biosphere reserves and wildlife conservation.',
    objectives: [
      'Match Tropical Evergreen, Tropical Deciduous (Moist/Dry), Thorn Forests, Montane Forests, and Mangrove Forests to rainfall/relief and signature trees.',
      'Explain why Tropical Deciduous (monsoon) forests are India’s most widespread vegetation.',
      'Identify biosphere reserves and why preserving biodiversity matters.',
    ],
    prerequisites: ['Indian rainfall distribution (Ch. 4).'],
    keyFormulasOrConcepts: [
      { label: 'Vegetation by Rainfall', formulaOrRule: '>200 cm: Evergreen (ebony/mahogany) | 70–200 cm: Deciduous (teak/sal) | <70 cm: Thorn (acacia/cactus) | Tidal: Mangroves (Sundari)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Five Forest Types & Conservation',
        content: [
          'Evergreen (>200 cm rain: Western Ghats, NE India, islands) stays lush year-round; Deciduous (70–200 cm, India’s largest cover) sheds leaves for 6–8 weeks in dry summer to conserve water (teak, sal, shisham, sandalwood); Thorn (<70 cm NW India) has deep roots, thick stems, and spines; Montane shifts with altitude (wet temperate → coniferous pine/deodar → alpine grasslands → tundra); Mangroves (Ganga-Brahmaputra Sundarbans) anchor tidal mud with tangled roots.',
          'India protects biodiversity via 18 Biosphere Reserves (e.g., Nilgiri, Sundarbans, Nanda Devi, Gulf of Mannar), National Parks, Wildlife Sanctuaries, and projects for tigers, rhinos, and lions.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Matching Adaptations to Rainfall Zones',
        problem: 'Compare leaf and root adaptations of Tropical Thorn trees versus Tropical Evergreen trees.',
        steps: [
          'Thorn forests (<70 cm): long taproots reach deep groundwater; thick succulent stems store water; small leaves/spines reduce transpiration.',
          'Evergreen forests (>200 cm): multi-layered dense tall canopies (>60 m) compete for sunlight and never shed all leaves simultaneously.',
        ],
        answerCheck: 'Directly links moisture scarcity vs abundance to plant structure ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Tropical Deciduous trees shed leaves because of extreme cold',
        whyItHappens: 'Applying temperate autumn habits to Indian monsoon forests.',
        howToAvoid: 'In India, deciduous trees shed leaves for 6–8 weeks in the DRY SUMMER to cut transpiration water loss.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-10-1',
        difficulty: 'basic',
        question: 'Which forest type is the most widespread in India, and name two commercially important trees found in it.',
        hint: 'Also called monsoon forests (70–200 cm rain).',
        solution: 'Tropical Deciduous Forests (monsoon forests), with teak and sal (also bamboo, shisham, sandalwood).',
      },
      {
        id: 'pq-9-sst-10-2',
        difficulty: 'intermediate',
        question: 'Why do trees in Tropical Evergreen forests never appear bare at any single time of year?',
        hint: 'Think of shedding timing across species.',
        solution: 'Abundant year-round moisture and warmth mean there is no single dry season forcing all trees to shed together; different species shed leaves at different times.',
      },
      {
        id: 'pq-9-sst-10-3',
        difficulty: 'challenging',
        question: 'How does vegetation change as you climb from 1000 m to above 3600 m in the Himalayas?',
        hint: 'Follow temperature drop with altitude.',
        solution: 'Wet temperate broadleaf forests (oak, chestnut, 1000–2000 m) give way to temperate coniferous forests (pine, deodar, silver fir, spruce, 1500–3000 m), then silver fir/junipers/birches and alpine grasslands (3600 m+), and finally mosses/lichens in alpine tundra near the snowline.',
      },
    ],
    recap: ['Can I match all five Indian vegetation zones to rainfall/altitude and key species?'],
    verification: { source: 'NCERT Class 9 Geography Ch. 5 core concepts', status: 'verified-core' },
  },

  '9:social-science:population': {
    topicTitle: 'Population Size, Distribution, Growth Processes & National Policy',
    duration: '18 mins',
    description: 'Understand uneven population distribution, birth/death/migration growth drivers, age structure, and the National Population Policy.',
    objectives: [
      'Explain why population density varies sharply across plains, hills, and arid zones.',
      'Distinguish absolute population growth from annual growth rate, and compare birth rate, death rate, and migration.',
      'Explain age composition (dependent vs working-age), adolescent needs, and NPP 2000.',
    ],
    prerequisites: ['Reading bar/pie population data and percentages.'],
    keyFormulasOrConcepts: [
      { label: 'Three Population Change Processes', formulaOrRule: 'Natural Increase = Birth Rate − Death Rate  |  Total Change includes Migration (internal + international)' },
      { label: 'Three Age Groups', formulaOrRule: 'Children (<15 yrs, dependent) | Working Age (15–59 yrs, productive) | Aged (>59 yrs)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Density, Growth & Adolescent Focus',
        content: [
          'Fertile alluvial plains with flat relief and abundant rainfall (UP, Bihar, West Bengal, Kerala) hold dense populations, whereas rugged Himalayan terrain and arid desert tracts are sparsely populated.',
          'Rapid growth after 1951 came largely from falling death rates via better healthcare while birth rates declined more slowly; internal rural-to-urban migration expands city populations through push factors (rural poverty/unemployment) and pull factors (city jobs and education).',
          'National Population Policy (NPP 2000) promotes free/compulsory schooling up to 14, reducing infant/maternal mortality, universal immunisation, delayed marriage, and informed adolescent nutrition/health.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Growth Rate Can Fall Even While Absolute Population Rises',
        problem: 'India’s annual population growth rate began declining after 1981, yet millions of people were still added each decade. How is that possible?',
        steps: [
          'Even a smaller percentage rate applied to a huge existing base population (over 800 million to 1+ billion) produces a large absolute addition.',
          'Example: 2% of 500 million = 10 million/yr, while 1.5% of 1,000 million = 15 million/yr.',
        ],
        answerCheck: 'Distinguishes percentage rate from large base population ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Saying internal migration changes the total population of India',
        whyItHappens: 'Confusing internal with international migration.',
        howToAvoid: 'Internal migration (village to city, state to state) changes REGIONAL distribution, NOT total national population.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-11-1',
        difficulty: 'basic',
        question: 'Name the three main processes responsible for change in population size.',
        hint: 'Births, deaths, and movement.',
        solution: 'Birth rate, death rate, and migration.',
      },
      {
        id: 'pq-9-sst-11-2',
        difficulty: 'intermediate',
        question: 'Why are Northern Plains and Kerala so densely populated compared to Arunachal Pradesh or Rajasthan?',
        hint: 'Consider relief, soil fertility, and rainfall.',
        solution: 'Northern Plains and Kerala offer level terrain, fertile soils, and abundant rainfall/water supporting intensive farming and industry, whereas Arunachal’s steep rugged mountains and Rajasthan’s arid climate limit dense settlement.',
      },
      {
        id: 'pq-9-sst-11-3',
        difficulty: 'challenging',
        question: 'Why do adolescents (ages 10–19, roughly one-fifth of India’s population) require special nutrition and educational investment?',
        hint: 'Connect future workforce health with anaemia and early marriage.',
        solution: 'Adolescents represent India’s future working-age resource, yet high anaemia among adolescent girls and school dropouts hurt long-term productivity; NPP 2000 addresses their nutrition, delayed marriage, and reproductive awareness.',
      },
    ],
    recap: ['Can I distinguish growth rate vs absolute increase and explain NPP 2000 goals?'],
    verification: { source: 'NCERT Class 9 Geography Ch. 6 core concepts', status: 'verified-core' },
  },

  '9:social-science:what is democracy? why democracy?': {
    topicTitle: 'Defining Democracy, Key Features & Arguments For/Against',
    duration: '18 mins',
    description: 'Distinguish genuine democracy from sham elections using four core criteria, and weigh arguments for democracy.',
    objectives: [
      'State the four essential features of democracy (elected rulers decide, free/fair competition, one person–one vote–one value, rule of law & rights).',
      'Identify why countries holding rigged/one-party/military-veto elections fail democratic tests.',
      'Explain why democracy outperforms alternatives (accountability, better decisions, conflict resolution, citizen dignity, self-correction).',
    ],
    prerequisites: ['Basic idea of elections and citizenship.'],
    keyFormulasOrConcepts: [
      { label: 'Four Pillars of Democracy', formulaOrRule: '1. Final power with elected leaders | 2. Free & fair choice | 3. Universal equal vote | 4. Rule of law & rights' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Four Tests of Genuine Democracy',
        content: [
          'Simply holding "elections" is NOT enough: Pakistan under Musharraf’s 2002 LFO left real power with unelected military; China’s one-party system denies real opposition; Mexico’s PRI historically used dirty tricks; pre-2015 Saudi Arabia denied women the vote; Fiji weighted indigenous votes higher; Zimbabwe under Mugabe crushed opposition media and courts.',
          'Why democracy? Amartya Sen noted no large famine hit independent democratic India (unlike 1958–61 China) because a free press and opposition force governments to respond. Democracy also resolves diversity peacefully, protects citizen dignity, and lets voters correct mistakes.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Testing Whether a Country Is Democratic',
        problem: 'Country Z holds elections every five years with universal adult voting, yet a military council can veto any parliamentary bill and the ruling party jails critical journalists. Is Country Z democratic?',
        steps: [
          'Check Pillar 1: Final decision-making power does NOT rest with elected representatives (military veto violates it).',
          'Check Pillar 4: Jailing journalists violates rule of law and fundamental rights needed for fair competition.',
          'Conclusion: Holding elections alone does not make Country Z a democracy.',
        ],
        answerCheck: 'Evaluates against specific democratic criteria rather than superficial voting ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Claiming democracy eliminates poverty or corruption magically',
        whyItHappens: 'Idealising democracy.',
        howToAvoid: 'Note democracy is not a magical cure-all; it simply ensures rulers remain accountable to citizens and mistakes can be corrected.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-12-1',
        difficulty: 'basic',
        question: 'State the four defining features of a democracy.',
        hint: 'Rulers, elections, equal vote, and rights/rule of law.',
        solution: '(1) Rulers elected by people take all major decisions; (2) elections offer a fair, free chance to change current rulers; (3) every adult citizen has one vote of equal value; (4) elected government rules within constitutional limits and citizens’ rights.',
      },
      {
        id: 'pq-9-sst-12-2',
        difficulty: 'intermediate',
        question: 'Why did China’s 1958–61 famine contrast sharply with independent India’s food record, according to economists?',
        hint: 'Compare opposition parties and press freedom.',
        solution: 'Democratic India’s multi-party opposition, free press, and electoral accountability forced governments to respond swiftly to food scarcity, whereas authoritarian censorship delayed response in China.',
      },
      {
        id: 'pq-9-sst-12-3',
        difficulty: 'challenging',
        question: 'Why is democracy said to allow room to correct its own mistakes?',
        hint: 'Consider public discussion and changing rulers.',
        solution: 'In a democracy, mistakes cannot stay hidden for long—open debate allows either the rulers to change their decision, or citizens to vote the rulers out at the next election.',
      },
    ],
    recap: ['Can I test any political system against all four features of democracy?'],
    verification: { source: 'NCERT Class 9 Political Science Ch. 1 core concepts', status: 'verified-core' },
  },

  '9:social-science:constitutional design': {
    topicTitle: 'South Africa’s Transition & Making of India’s Constitution',
    duration: '20 mins',
    description: 'Understand why nations need constitutions through South Africa’s post-apartheid settlement and India’s Constituent Assembly and Preamble values.',
    objectives: [
      'Explain how South Africa built trust between Black majority and white minority via a supreme Constitution.',
      'State the four functions of a constitution.',
      'Trace India’s Constituent Assembly (1946–49) and define Preamble terms (Sovereign, Socialist, Secular, Democratic, Republic, Justice, Liberty, Equality, Fraternity).',
    ],
    prerequisites: ['Basic meaning of democracy and fundamental rights.'],
    keyFormulasOrConcepts: [
      { label: 'Constitution’s Four Roles', formulaOrRule: '1. Generates trust | 2. Specifies government power | 3. Limits power & protects rights | 4. Expresses shared ideals' },
      { label: 'Republic vs Secular', formulaOrRule: 'Republic: elected Head of State (not hereditary) | Secular: citizens have complete freedom of any religion; no official state religion' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. South Africa & India’s Constituent Assembly',
        content: [
          'After decades of apartheid oppression, Nelson Mandela and South African leaders forgave past atrocities and drafted a Constitution giving equal rights while reassuring the white minority against confiscation—showing why a constitution is a binding rulebook of mutual trust.',
          'India’s Constituent Assembly (299 members chaired by Dr Rajendra Prasad; Drafting Committee chaired by Dr B.R. Ambedkar) drew inspiration from the 1928 Motilal Nehru Report, 1931 Karachi Resolution, parliamentary practice, US Bill of Rights, French ideals, and 1935 Government of India Act—adopting the Constitution on 26 November 1949 (enforced 26 January 1950).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why India’s 75-Year-Old Constitution Still Commands Respect',
        problem: 'Why do Indians continue to accept a Constitution drafted back in 1946–49?',
        steps: [
          'The Constituent Assembly represented India’s geographic, social, and ideological diversity broadly and deliberated transparently for 114 days across 3 years.',
          'No large social group has ever questioned its legitimacy, and constitutional amendments keep it adaptable without losing core values.',
        ],
        answerCheck: 'Covers broad representation, transparent debate, and adaptability ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing Adoption Day (26 Nov 1949) with Enforcement/Republic Day (26 Jan 1950)',
        whyItHappens: 'Both dates appear in the Preamble/history.',
        howToAvoid: '26 Nov 1949 = Adopted by Assembly; 26 Jan 1950 = Came into force (honouring 1930 Purna Swaraj pledge).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-13-1',
        difficulty: 'basic',
        question: 'Who was the President of India’s Constituent Assembly, and who chaired its Drafting Committee?',
        hint: 'First President of India and chief architect of the Constitution.',
        solution: 'Dr Rajendra Prasad was President of the Constituent Assembly; Dr B.R. Ambedkar chaired the Drafting Committee.',
      },
      {
        id: 'pq-9-sst-13-2',
        difficulty: 'intermediate',
        question: 'Explain the terms "Sovereign", "Secular", and "Republic" in the Preamble.',
        hint: 'External independence, religion, and elected Head of State.',
        solution: 'Sovereign: people have supreme right to decide internal and external matters without outside dictation. Secular: no official religion; government treats all religious beliefs equally. Republic: the Head of State is elected, not a hereditary monarch.',
      },
      {
        id: 'pq-9-sst-13-3',
        difficulty: 'challenging',
        question: 'Why did South Africa need a formal written Constitution after dismantling apartheid in 1994?',
        hint: 'Consider fears held by both the Black majority and the white minority.',
        solution: 'The Black majority wanted firm guarantees that majority rule and social/economic rights could never be taken away; the white minority feared revenge and loss of property. A supreme Constitution protected rights for everyone equally and bound future governments.',
      },
    ],
    recap: ['Can I define all key Preamble values and explain why constitutions are essential?'],
    verification: { source: 'NCERT Class 9 Political Science Ch. 2 core concepts', status: 'verified-core' },
  },

  '9:social-science:electoral politics': {
    topicTitle: 'Reserved Constituencies, Election Process & Independent Election Commission',
    duration: '20 mins',
    description: 'Understand how Indian elections work from constituencies and voters’ lists to the Model Code of Conduct and independent Election Commission.',
    objectives: [
      'Explain why India uses reserved constituencies for Scheduled Castes and Scheduled Tribes.',
      'Trace the steps of an election (voters’ list/EPIC, nominations, campaign, polling, counting).',
      'Explain why India’s independent Election Commission (ECI) guarantees democratic elections and list remaining challenges (money, muscle, dynastic tickets).',
    ],
    prerequisites: ['Democratic equality and parliamentary elections (Ch. 1).'],
    keyFormulasOrConcepts: [
      { label: 'Model Code of Conduct', formulaOrRule: 'Bans using places of worship, government vehicles/officials, or announcing new projects once elections are declared.' },
      { label: 'ECI Independence', formulaOrRule: 'Chief Election Commissioner is appointed by President yet NOT answerable to the ruling government and practically impossible to remove.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Electoral System & Fair Competition',
        content: [
          'India divides the country into single-member constituencies (543 Lok Sabha seats). Reserved constituencies ensure SC and ST voices are not squeezed out by dominant groups—every voter in a reserved constituency votes, while candidates must belong to that community.',
          'To ensure fair competition, candidates must declare criminal cases, assets/liabilities, and educational qualifications publicly; spending limits apply; and the Election Commission controls transfers of officials, orders repolls if booth capturing occurs, and enforces the Model Code of Conduct.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Reserved Constituencies Don’t Violate Universal Suffrage',
        problem: 'Are non-SC/ST residents barred from voting in an SC/ST reserved constituency?',
        steps: [
          'No! Every adult citizen living in that constituency votes on the exact same general voters’ list.',
          'Reservation applies ONLY to who can stand as a candidate (ensuring weaker sections win fair parliamentary representation).',
        ],
        answerCheck: 'Distinguishes reserved constituencies clearly from colonial separate electorates ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing reserved constituencies with separate electorates',
        whyItHappens: 'Thinking only SC/ST voters vote there.',
        howToAvoid: 'In India’s reserved constituencies, ALL citizens vote together; only the candidates belong to SC/ST.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-14-1',
        difficulty: 'basic',
        question: 'What three details must every candidate declare legally in an affidavit when filing election nominations?',
        hint: 'Cases, money, and education.',
        solution: '(1) Serious criminal cases pending against them; (2) details of assets and liabilities of themselves and their family; (3) educational qualifications.',
      },
      {
        id: 'pq-9-sst-14-2',
        difficulty: 'intermediate',
        question: 'State three powers of the Election Commission of India (ECI) that make Indian elections free and fair.',
        hint: 'Schedule, Model Code, and government machinery.',
        solution: '(1) Controls every stage from announcement to results; (2) enforces the Model Code of Conduct and punishes violators; (3) directs government officers on election duty (who report to ECI, not ministers) and orders repolls if polling is rigged.',
      },
      {
        id: 'pq-9-sst-14-3',
        difficulty: 'challenging',
        question: 'Give two pieces of evidence showing Indian elections are democratic, and two challenges still needing reform.',
        hint: 'Voter turnout/defeats of incumbents vs money power/tickets.',
        solution: 'Evidence: high voter turnout among poor/rural citizens and frequent defeat of ruling parties (~half of sitting MPs/MLAs lose). Challenges: rich candidates and big parties enjoy money advantages, candidates with criminal links sometimes secure tickets, and family-dominated tickets limit smaller parties and independents.',
      },
    ],
    recap: ['Can I explain reserved constituencies, ECI powers, and Model Code rules?'],
    verification: { source: 'NCERT Class 9 Political Science Ch. 3 core concepts', status: 'verified-core' },
  },

  '9:social-science:working of institutions': {
    topicTitle: 'Parliament, Political vs Permanent Executive & Independent Judiciary',
    duration: '22 mins',
    description: 'Trace how major policy decisions work across Parliament (Lok Sabha vs Rajya Sabha), Prime Minister & Cabinet, civil servants, and Supreme Court.',
    objectives: [
      'Compare powers of Lok Sabha and Rajya Sabha (especially money bills and No-Confidence motions).',
      'Distinguish the Political Executive (elected ministers) from the Permanent Executive (IAS/civil servants).',
      'Explain the role of the Prime Minister, President, and independent Judiciary (judicial review, PIL).',
    ],
    prerequisites: ['Elections and Constitution basics (Ch. 2–3).'],
    keyFormulasOrConcepts: [
      { label: 'Lok Sabha Supremacy', formulaOrRule: 'Controls Money Bills (Rajya Sabha can delay only 14 days), joint sittings (larger numbers), and Council of Ministers.' },
      { label: 'Political vs Permanent Executive', formulaOrRule: 'Ministers decide overall policy (democratic mandate) | Civil servants advise and implement continuously.' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Legislature, Executive & Judiciary in Action',
        content: [
          'Using the 1990 Mandal Commission 27% SEBC reservation order as a case study: Parliament debates laws and controls funds/executives; the Prime Minister heads the Cabinet (collective responsibility to Lok Sabha); the President acts as nominal Head of State on Cabinet advice.',
          'Judiciary: Supreme Court and High Courts have independence (fixed tenure, difficult impeachment removal, no executive interference) and power of judicial review (declaring unconstitutional laws invalid) plus Public Interest Litigation (PIL) to protect public rights.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Ministers Overrule Career Civil Servants',
        problem: 'IAS officers have deeper administrative expertise than many ministers. Why does the Constitution give the minister the final say?',
        steps: [
          'In a democracy, elected representatives carry the mandate of the people and are accountable to voters at the next election.',
          'Civil servants provide expert technical options, while the minister decides policy aligned with public priorities.',
        ],
        answerCheck: 'Connects democratic accountability directly to political executive authority ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking the President of India exercises independent executive power like the US President',
        whyItHappens: 'Using the same title across presidential vs parliamentary systems.',
        howToAvoid: 'India follows a parliamentary system: the President is formal Head of State acting on the binding advice of the Council of Ministers headed by the Prime Minister (except narrow discretionary moments like a hung Lok Sabha).',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-15-1',
        difficulty: 'basic',
        question: 'In what three ways is the Lok Sabha more powerful than the Rajya Sabha?',
        hint: 'Joint sessions, Money Bills, and Council of Ministers.',
        solution: '(1) In a joint sitting, Lok Sabha’s larger membership prevails; (2) Rajya Sabha cannot reject Money Bills and can only delay or suggest changes within 14 days; (3) the Council of Ministers is accountable only to the Lok Sabha and falls on a Lok Sabha No-Confidence motion.',
      },
      {
        id: 'pq-9-sst-15-2',
        difficulty: 'intermediate',
        question: 'Distinguish between the Political Executive and Permanent Executive.',
        hint: 'Elected tenure vs career civil service.',
        solution: 'The Political Executive consists of elected leaders (PM and Ministers) serving for a limited term who make major policy decisions. The Permanent Executive consists of appointed civil servants (IAS/IPS etc.) who remain in office across government changes and assist ministers with expertise and implementation.',
      },
      {
        id: 'pq-9-sst-15-3',
        difficulty: 'challenging',
        question: 'How does the Indian Constitution safeguard the independence of the Judiciary?',
        hint: 'Consider appointment, removal (impeachment), and judicial review.',
        solution: 'Judges are appointed through senior judicial consultation (collegium) rather than purely political whim, cannot be removed easily (requiring an impeachment motion passed by two-thirds majority in both Houses), have protected salaries/tenure, and hold power of judicial review.',
      },
    ],
    recap: ['Can I explain Lok Sabha vs Rajya Sabha, Political vs Permanent Executive, and Judicial Review?'],
    verification: { source: 'NCERT Class 9 Political Science Ch. 4 core concepts', status: 'verified-core' },
  },

  '9:social-science:democratic rights': {
    topicTitle: 'Six Fundamental Rights & Constitutional Remedies',
    duration: '20 mins',
    description: 'Understand why rights matter through prison-abuse cases, master India’s six Fundamental Rights, and explain why Article 32 is the "heart and soul".',
    objectives: [
      'Explain why citizens need enforceable rights even in an elected democracy.',
      'Identify all six Fundamental Rights in India’s Constitution with concrete protections.',
      'Explain writs, PIL, and why Dr Ambedkar called the Right to Constitutional Remedies the "heart and soul".',
    ],
    prerequisites: ['Judiciary independence (Ch. 4).'],
    keyFormulasOrConcepts: [
      { label: 'Six Fundamental Rights', formulaOrRule: '1. Equality | 2. Freedom | 3. Against Exploitation | 4. Freedom of Religion | 5. Cultural & Educational | 6. Constitutional Remedies' },
      { label: 'Arrest Safeguards (Art. 22)', formulaOrRule: 'Informed of reason | Presented before magistrate within 24 hours | Right to consult a lawyer' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Six Fundamental Rights in Daily Life',
        content: [
          'Without enforceable rights (as shown by Guantanamo Bay detention without trial, Saudi Arabia’s ban on political parties/public non-Muslim worship, or Kosovo ethnic cleansing), even elected majorities can crush minorities.',
          'India guarantees: Equality (equal law, no discrimination, abolition of untouchability, equal public job opportunity); Freedom (6 freedoms under Art. 19 + life/personal liberty + arrest rules); Against Exploitation (bans human trafficking, begar/forced labour, and hazardous child labour under 14); Religion; Cultural/Educational (minorities can conserve language/script and run schools); Constitutional Remedies (moving Supreme Court/High Courts directly via writs/PIL).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Matching Violations to Fundamental Rights',
        problem: 'Identify which Fundamental Right is violated if: (a) a factory employs 11-year-olds in hazardous firework making; (b) a qualified citizen is denied a public job solely because of caste.',
        steps: [
          '(a) Hazardous child labour below age 14 violates the Right Against Exploitation.',
          '(b) Caste-based exclusion from public employment violates the Right to Equality.',
        ],
        answerCheck: 'Maps specific constitutional protections accurately ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Thinking Right to Freedom means unlimited freedom to slander or incite violence',
        whyItHappens: 'Forgetting reasonable restrictions.',
        howToAvoid: 'Every freedom stops where it harms public order, morality, national security, or another citizen’s rights.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-16-1',
        difficulty: 'basic',
        question: 'List the three safeguards guaranteed to any person arrested or detained by police in India.',
        hint: 'Reason, 24-hour magistrate rule, and legal counsel.',
        solution: '(1) Must be informed of the reasons for arrest; (2) must be produced before the nearest magistrate within 24 hours; (3) has the right to consult a lawyer for defence.',
      },
      {
        id: 'pq-9-sst-16-2',
        difficulty: 'intermediate',
        question: 'Why did Dr B.R. Ambedkar call the Right to Constitutional Remedies the "heart and soul" of our Constitution?',
        hint: 'What good is a right on paper if nobody enforces it?',
        solution: 'Without a court remedy, the other five Fundamental Rights would be empty promises. This right lets any citizen directly approach the High Court or Supreme Court (or file a PIL) to enforce rights and strike down unconstitutional laws.',
      },
      {
        id: 'pq-9-sst-16-3',
        difficulty: 'challenging',
        question: 'Why are Cultural and Educational Rights specifically framed to protect minorities rather than only majorities?',
        hint: 'Who naturally enjoys numbers and political influence in democracy?',
        solution: 'The language, culture, and religion of majorities are naturally secure through numbers and electoral influence, whereas small minority groups face assimilation or neglect—so the Constitution guarantees minorities the right to preserve their language/script and establish educational institutions.',
      },
    ],
    recap: ['Can I name all 6 Fundamental Rights and explain Art. 22 arrest rights and Art. 32 remedies?'],
    verification: { source: 'NCERT Class 9 Political Science Ch. 5 core concepts', status: 'verified-core' },
  },

  '9:social-science:the story of village palampur': {
    topicTitle: 'Factors of Production, Multiple Cropping & Rural Non-Farm Work',
    duration: '18 mins',
    description: 'Use the hypothetical village Palampur to analyse land, labour, physical/human capital, Green Revolution impacts, and non-farm livelihoods.',
    objectives: [
      'Identify the four factors of production: Land, Labour, Physical Capital (fixed vs working), and Human Capital.',
      'Compare traditional farming with multiple cropping and modern HYV farming.',
      'Evaluate unequal land distribution and why rural non-farm activities (dairy, small shops, transport) need expansion.',
    ],
    prerequisites: ['Basic farming crops and rural jobs.'],
    keyFormulasOrConcepts: [
      { label: 'Four Factors of Production', formulaOrRule: 'Land (fixed) | Labour | Physical Capital (Fixed: tools/machines; Working: raw materials/cash) | Human Capital' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Raising Output on Fixed Land',
        content: [
          'Since village land area is fixed, farmers raise output either by multiple cropping (growing >1 crop a year on the same plot using irrigation: jowar/bajra in kharif, potato in Oct–Dec, wheat in rabi) or by modern farming (HYV seeds + chemical fertilisers + pesticides + tubewells).',
          'Green Revolution boosted wheat/rice yields, yet overusing chemical fertilisers and tubewells lowered groundwater tables and killed soil microbes—while small farmers (<2 ha) often had to borrow at high interest for costly inputs, unlike medium/large farmers selling surplus grain.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Fixed Capital vs Working Capital',
        problem: 'Classify into Fixed Capital or Working Capital: (a) Tractor, (b) Seeds and fertilisers, (c) Cash for daily wages, (d) Threshing machine.',
        steps: [
          'Tractor and threshing machine are used repeatedly over many years → Fixed Capital.',
          'Seeds, fertilisers, and cash for wages are used up in one production cycle → Working Capital.',
        ],
        answerCheck: 'Multi-year tools = Fixed; single-cycle inputs/cash = Working ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing multiple cropping with modern farming methods',
        whyItHappens: 'Both raise annual output per hectare.',
        howToAvoid: 'Multiple cropping = growing 2–3 different crops per year on the same land; Modern farming = using HYV seeds, machinery, chemical fertilisers, and pesticides.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-17-1',
        difficulty: 'basic',
        question: 'Name the four factors of production and give one example of working capital in farming.',
        hint: 'Land, labour, physical capital, human capital.',
        solution: 'The four factors are Land, Labour, Physical Capital, and Human Capital. Working capital example: seeds, fertilisers, or money needed for wages during the season.',
      },
      {
        id: 'pq-9-sst-17-2',
        difficulty: 'intermediate',
        question: 'How do small farmers in Palampur arrange capital for farming compared to medium and large farmers?',
        hint: 'Compare own savings from surplus grain with high-interest borrowing.',
        solution: 'Medium and large farmers sell surplus harvest in the market and save earnings for next season’s working capital. Small farmers have little surplus after family food needs and must borrow from large farmers or traders at steep interest rates.',
      },
      {
        id: 'pq-9-sst-17-3',
        difficulty: 'challenging',
        question: 'Explain two ecological problems caused by excessive use of modern farming inputs during the Green Revolution.',
        hint: 'Consider groundwater and soil fertility.',
        solution: 'Continuous tubewell irrigation lowered groundwater tables, while heavy chemical fertilisers leached into water and killed soil bacteria/microorganisms—reducing natural soil fertility and forcing farmers to spend more each year.',
      },
    ],
    recap: ['Can I distinguish fixed vs working capital and multiple cropping vs HYV modern farming?'],
    verification: { source: 'NCERT Class 9 Economics Ch. 1 core concepts', status: 'verified-core' },
  },

  '9:social-science:people as resource': {
    topicTitle: 'Human Capital Formation, Economic Sectors & Unemployment',
    duration: '18 mins',
    description: 'Understand how education, training, and health turn population into human capital, and distinguish seasonal, disguised, and educated unemployment.',
    objectives: [
      'Explain why investing in education and healthcare yields high returns like physical capital.',
      'Classify economic (market vs non-market) vs non-economic activities.',
      'Compare seasonal, disguised, and urban educated unemployment.',
    ],
    prerequisites: ['Human capital as a factor of production (Ch. 1).'],
    keyFormulasOrConcepts: [
      { label: 'Human Capital', formulaOrRule: 'Stock of skills, education, health, and productive knowledge embodied in people.' },
      { label: 'Three Unemployment Types', formulaOrRule: 'Seasonal (farm off-season) | Disguised (extra workers adding 0 output) | Educated (degree holders lacking matching jobs)' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Virtuous Cycle vs Vicious Cycle',
        content: [
          'Educated, healthy parents invest in their children’s schooling and nutrition, creating a "virtuous cycle" (like Japan’s rapid growth despite scarce natural minerals—by investing heavily in people!). Uneducated, unhealthy parents often struggle to provide schooling, trapping children in a "vicious cycle".',
          'Market activities earn pay/profit; non-market activities produce for self-consumption; unpaid domestic care is excluded from national income unless performed for pay.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Identifying Disguised vs Seasonal Unemployment',
        problem: 'A small 2-hectare plot needs 4 people to farm it, yet all 7 family members work on it. During 4 dry months after harvest, none of them has farm work. Identify both unemployment types.',
        steps: [
          '3 extra family members add zero extra output → Disguised unemployment.',
          '4 jobless dry months between harvest and sowing → Seasonal unemployment.',
        ],
        answerCheck: 'Distinguishes surplus family labour from off-season inactivity cleanly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Calling someone who chooses not to work (or an 8-year-old child) "unemployed"',
        whyItHappens: 'Ignoring workforce age and willingness.',
        howToAvoid: 'Unemployment applies ONLY to people in the workforce (15–59 years) who are WILLING to work at prevailing wages yet cannot find jobs.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-18-1',
        difficulty: 'basic',
        question: 'How is human resource superior to land and physical capital?',
        hint: 'Who puts land and machines to work?',
        solution: 'Land and capital cannot become useful on their own; educated and healthy human beings organise and operate them to create value.',
      },
      {
        id: 'pq-9-sst-18-2',
        difficulty: 'intermediate',
        question: 'Why does India’s large number of unemployed graduates pose a paradox alongside rural disguised unemployment?',
        hint: 'Compare skill mismatch with surplus farm labour.',
        solution: 'In rural areas, too many people depend on limited land (disguised/seasonal unemployment). In cities, rapid expansion of degrees without matching practical/technical job creation leaves educated youth unemployed—wasting costly human capital.',
      },
      {
        id: 'pq-9-sst-18-3',
        difficulty: 'challenging',
        question: 'Why did countries like Japan prosper despite importing almost all their natural resources?',
        hint: 'Think of efficiency, technology, and human capital.',
        solution: 'Japan invested heavily in universal education and healthcare, producing a skilled, healthy workforce that used technology efficiently to add high value to imported raw materials.',
      },
    ],
    recap: ['Can I distinguish disguised, seasonal, and educated unemployment and explain human capital?'],
    verification: { source: 'NCERT Class 9 Economics Ch. 2 core concepts', status: 'verified-core' },
  },

  '9:social-science:poverty as a challenge': {
    topicTitle: 'Poverty Line, Vulnerable Groups, Causes & Anti-Poverty Programmes',
    duration: '20 mins',
    description: 'Understand multidimensional poverty (social exclusion and vulnerability), how the poverty line is measured, causes in India, and poverty-alleviation programmes.',
    objectives: [
      'Explain social exclusion, vulnerability, and calorie/income-based poverty lines.',
      'Identify the most vulnerable social and economic groups in India.',
      'Analyse historical, demographic, and inequality causes of poverty and evaluate MGNREGA/PMRY/AAY.',
    ],
    prerequisites: ['Rural vs urban employment (Ch. 2).'],
    keyFormulasOrConcepts: [
      { label: 'Calorie Norms (Historical Baseline)', formulaOrRule: 'Rural: 2400 kcal/person/day (more physical labour) | Urban: 2100 kcal/person/day' },
      { label: 'Social Exclusion vs Vulnerability', formulaOrRule: 'Exclusion: pushed out of equal benefits/facilities | Vulnerability: higher probability of staying/falling poor' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Measuring Poverty, Causes & Remedies',
        content: [
          'Poverty means more than empty stomachs—it includes lack of clean water, sanitation, schooling, healthcare, and dignity. The poverty line estimates minimum consumption expenditure (higher money threshold in cities due to higher prices, even though rural workers need 2400 calories vs urban 2100).',
          'Most vulnerable groups: Scheduled Castes, Scheduled Tribes, rural landless agricultural labourers, and urban casual workers; within households, women, elderly, and female infants often suffer unequal access.',
          'Causes: colonial destruction of traditional handicrafts, high population growth outpacing jobs, unequal land distribution/land reform failure, and social spending debt. Anti-poverty approach combines economic growth with targeted schemes like MGNREGA (2005, 100 days guaranteed wage work), PMRY, REGP, SGSY, PMGY, and Antyodaya Anna Yojana (AAY).',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Why Rural Calorie Requirement Exceeds Urban Yet Urban Rupee Threshold Is Higher',
        problem: 'Explain why rural poverty norms use 2400 kcal while urban norms use 2100 kcal, yet the urban rupee poverty line is higher.',
        steps: [
          'Calories: Rural work generally involves heavier physical labour, requiring ~2400 kcal/day versus ~2100 kcal in urban areas.',
          'Rupee cost: Essential food, housing, and services cost significantly more in cities than in villages, raising the minimum monthly expenditure needed.',
        ],
        answerCheck: 'Explains both the calorie difference and the price-level difference cleanly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing "vulnerability" with "social exclusion"',
        whyItHappens: 'Both describe poverty risk.',
        howToAvoid: 'Social exclusion = being denied equal social opportunities/facilities (e.g., caste discrimination); Vulnerability = greater probability of certain communities/widows/disabled remaining or becoming poor during crises.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-19-1',
        difficulty: 'basic',
        question: 'Identify two social groups and two economic groups most vulnerable to poverty in India.',
        hint: 'Castes/tribes and casual/landless workers.',
        solution: 'Social groups: Scheduled Castes (SCs) and Scheduled Tribes (STs). Economic groups: rural agricultural labour households and urban casual labour households.',
      },
      {
        id: 'pq-9-sst-19-2',
        difficulty: 'intermediate',
        question: 'Why did the Green Revolution reduce poverty in Punjab and Haryana but not equally across all Indian states?',
        hint: 'Consider irrigation and land reform differences.',
        solution: 'Punjab and Haryana benefited from canal/tubewell irrigation and wheat/rice adoption, whereas rain-fed states and states where land reforms failed (like parts of eastern/central India) saw slower agricultural income gains.',
      },
      {
        id: 'pq-9-sst-19-3',
        difficulty: 'challenging',
        question: 'Why is economic growth alone insufficient to eliminate poverty without targeted anti-poverty programmes?',
        hint: 'Think of the poorest households lacking skills, assets, or market access.',
        solution: 'Rapid GDP growth creates opportunities primarily for educated, skilled, or asset-owning households, whereas landless labourers, remote tribals, and disabled/elderly households may be bypassed—requiring targeted wage guarantees (MGNREGA), subsidised grain (AAY), and schooling/healthcare investments.',
      },
    ],
    recap: ['Can I explain calorie vs rupee poverty thresholds, vulnerability, and targeted anti-poverty schemes?'],
    verification: { source: 'NCERT Class 9 Economics Ch. 3 core concepts', status: 'verified-core' },
  },

  '9:social-science:food security in india': {
    topicTitle: 'Three Dimensions of Food Security, Buffer Stock & PDS',
    duration: '18 mins',
    description: 'Define availability, accessibility, and affordability of food; explain MSP, Buffer Stock, Public Distribution System (PDS), and cooperative roles.',
    objectives: [
      'Define the three dimensions of food security: Availability, Accessibility, and Affordability.',
      'Explain how FCI builds Buffer Stock at Minimum Support Price (MSP) and distributes it via Fair Price Shops (PDS).',
      'Evaluate PDS achievements alongside challenges (rotting grain, leakage, regional/crop imbalance) and cooperatives (Amul, Mother Dairy, ADS).',
    ],
    prerequisites: ['Green Revolution and poverty concepts (Ch. 1 & 3).'],
    keyFormulasOrConcepts: [
      { label: 'Three Dimensions', formulaOrRule: 'Availability (production + imports + stocks) | Accessibility (within reach) | Affordability (enough money for nutritious food)' },
      { label: 'MSP & Issue Price', formulaOrRule: 'MSP: pre-announced price paid to farmers by FCI | Issue Price: lower subsidised price charged at ration shops' },
    ],
    studyNotes: [
      {
        sectionTitle: '1. Food Security, Buffer Stock & PDS Reform',
        content: [
          'The 1943 Bengal Famine killed ~30 lakh people not simply from crop drop, but from price spikes hitting landless labourers and fishermen. Food security means all people at all times have physical and economic access to nutritious food—covering both chronic hunger (long-term low income) and seasonal hunger (agricultural off-seasons).',
          'Through the Food Corporation of India (FCI), government buys surplus wheat/rice from farmers at pre-announced MSP to maintain a Buffer Stock and sells it at a low Issue Price through ~5.5 lakh Fair Price (Ration) Shops under PDS (Antyodaya AAY for poorest of poor, BPL, APL).',
          'Critiques: overflowing FCI godowns while hunger persists, diversion/black-marketing by some dealers, and ecological strain from concentrating MSP procurement on water-intensive wheat/rice in Punjab/Haryana.',
        ],
      },
    ],
    workedExamples: [
      {
        title: 'How Buffer Stock & PDS Stabilise Both Farmers and Poor Consumers',
        problem: 'How does the FCI procurement system help both farmers and low-income families?',
        steps: [
          'Farmers receive a pre-announced Minimum Support Price (MSP) before sowing, guaranteeing a fair return even during bumper harvests.',
          'Low-income families buy staple grains at a lower subsidised Issue Price at Fair Price Shops, protecting them from market price spikes and shortages.',
        ],
        answerCheck: 'Links MSP (farmer incentive) and Issue Price (consumer affordability) cleanly ✓.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Confusing MSP with Issue Price',
        whyItHappens: 'Both are government-set grain prices.',
        howToAvoid: 'MSP = price paid TO farmers when FCI buys grain; Issue Price = lower subsidised price paid BY ration-card buyers at Fair Price Shops.',
      },
    ],
    practiceQuestions: [
      {
        id: 'pq-9-sst-20-1',
        difficulty: 'basic',
        question: 'State the three dimensions of food security.',
        hint: 'Production/supply, reach, and buying power.',
        solution: 'Availability of food (domestic production, imports, and prior stocks), Accessibility (within physical reach without barriers), and Affordability (sufficient income/purchasing power for safe, nutritious food).',
      },
      {
        id: 'pq-9-sst-20-2',
        difficulty: 'intermediate',
        question: 'Distinguish between chronic hunger and seasonal hunger.',
        hint: 'Persistent inadequate diet vs harvest-cycle joblessness.',
        solution: 'Chronic hunger results from diets persistently inadequate in quantity/quality due to very low regular income. Seasonal hunger is tied to cycles of food growing and harvesting in rural areas (or monsoon construction slowdowns in cities).',
      },
      {
        id: 'pq-9-sst-20-3',
        difficulty: 'challenging',
        question: 'Explain two major criticisms of the Public Distribution System (PDS) despite its success in preventing famines.',
        hint: 'Consider FCI storage waste, dealer diversion, and wheat/rice bias.',
        solution: '(1) FCI godowns sometimes overflow with rotting or rat-damaged grain far above buffer norms while hunger remains, and dishonest dealers divert good grain to open markets; (2) concentrated MSP procurement on wheat and rice led farmers in Punjab/Haryana to neglect coarse grains (millets) and over-pump groundwater.',
      },
    ],
    recap: ['Can I distinguish MSP vs Issue Price, chronic vs seasonal hunger, and PDS strengths/flaws?'],
    verification: { source: 'NCERT Class 9 Economics Ch. 4 core concepts', status: 'verified-core' },
  },
};
