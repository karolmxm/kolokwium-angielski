window.EXAM_DATA = window.EXAM_DATA || {};

window.EXAM_DATA.gps = {
  id: 'gps',
  name: 'GPS – Applications & Functions',
  shortName: 'GPS',
  badgeClass: 'badge-gps',
  sourcePdf: 'GPS_materiały dla studentów.pdf',
  summary:
    'Zastosowania GPS (lotnictwo, żegluga, rolnictwo, nauka, geodezja, wojsko), czasowniki funkcji (allow, enable, ensure, prevent) oraz słownictwo z Cambridge Unit 1.',

  // ZADANIE 1: Dokończ zdanie (podane litery) + dopasuj opis (z 4 dodatkowymi błędnymi)
  maskedMatch: [
    {
      id: 'gps-mm-1',
      stemBefore: 'Creating detailed maps of terrain and landforms is part of',
      stemAfter: '.',
      answer: 'topographical surveying',
      description: 'Mapping surface features of the Earth with high precision.',
      plHint: 'pomiary topograficzne'
    },
    {
      id: 'gps-mm-2',
      stemBefore: 'Searching for natural underground resources relies heavily on',
      stemAfter: '.',
      answer: 'geological exploration',
      description: 'Applications in mining and the oil industry.',
      plHint: 'badania geologiczne'
    },
    {
      id: 'gps-mm-3',
      stemBefore: 'Constructing bridges, highways and large buildings requires',
      stemAfter: '.',
      answer: 'civil engineering',
      description: 'Setting out positions and levels of new structures.',
      plHint: 'inżynieria lądowa'
    },
    {
      id: 'gps-mm-4',
      stemBefore: 'Modern commercial jets depend on advanced',
      stemAfter: '.',
      answer: 'avionics equipment',
      description: 'Air traffic control, flight navigation and autopilot systems.',
      plHint: 'wyposażenie awioniczne'
    },
    {
      id: 'gps-mm-5',
      stemBefore: 'Captains sailing through busy ports use',
      stemAfter: '.',
      answer: 'maritime applications',
      description: 'Navigation and safety at sea for boats and ships.',
      plHint: 'zastosowania morskie'
    },
    {
      id: 'gps-mm-6',
      stemBefore: 'Logistics companies install GPS in',
      stemAfter: '.',
      answer: 'cars and trucks',
      description: 'Highway navigation and real-time vehicle tracking.',
      plHint: 'samochody i ciężarówki'
    },
    {
      id: 'gps-mm-7',
      stemBefore: 'To calculate a location from orbital signals, a user needs a GPS',
      stemAfter: '.',
      answer: 'receiver',
      description: 'A piece of equipment that collects signals and data from satellites.',
      plHint: 'odbiornik'
    },
    {
      id: 'gps-mm-8',
      stemBefore: 'Pilots and captains rely on GPS for accurate',
      stemAfter: '.',
      answer: 'navigation',
      description: 'The process of determining a path or course, especially for ships or planes.',
      plHint: 'nawigacja'
    },
    {
      id: 'gps-mm-9',
      stemBefore: 'Establishing legal property borders is the responsibility of a',
      stemAfter: '.',
      answer: 'surveyor',
      description: 'A specialist responsible for mapping and measuring land or sea features.',
      plHint: 'geodeta'
    },
    {
      id: 'gps-mm-10',
      stemBefore: 'Port authorities use GPS to position and map',
      stemAfter: '.',
      answer: 'dredging',
      description: 'The removal of sediment from the bottom of rivers or harbours to deepen waterways.',
      plHint: 'pogłębianie (dna)'
    },
    {
      id: 'gps-mm-11',
      stemBefore: 'Receivers installed on solid bedrock monitor the motion of a',
      stemAfter: '.',
      answer: 'tectonic plate',
      description: 'A massive slab of solid rock forming part of the Earth’s crust.',
      plHint: 'płyta tektoniczna'
    },
    {
      id: 'gps-mm-12',
      stemBefore: 'During autumn on large farms, GPS guides every',
      stemAfter: '.',
      answer: 'harvester',
      description: 'A large agricultural vehicle used to gather crops during harvest.',
      plHint: 'kombajn'
    },
    {
      id: 'gps-mm-13',
      stemBefore: 'Wildlife researchers track roaming animals by fitting them with a GPS',
      stemAfter: '.',
      answer: 'collar',
      description: 'A band placed around an animal’s neck for identification or tracking purposes.',
      plHint: 'obroża (lokalizacyjna)'
    },
    {
      id: 'gps-mm-14',
      stemBefore: 'High-accuracy marine GPS helps captains avoid hitting a known',
      stemAfter: '.',
      answer: 'obstacle',
      description: 'Something that stands in the way or hinders progress, such as rocks or shallow waters.',
      plHint: 'przeszkoda'
    },
    {
      id: 'gps-mm-15',
      stemBefore: 'Mapping soil sample locations reveals which fields are most',
      stemAfter: '.',
      answer: 'fertile',
      description: 'Capable of producing abundant crops or supporting strong plant growth.',
      plHint: 'żyzny'
    },
    {
      id: 'gps-mm-16',
      stemBefore: 'Earth scientists study climate-driven landscape changes by placing receivers on a',
      stemAfter: '.',
      answer: 'glacier',
      description: 'A large mass of ice that moves slowly over land, studied to track environmental changes.',
      plHint: 'lodowiec'
    },
    {
      id: 'gps-mm-17',
      stemBefore: 'Before high-accuracy GPS, surveying instruments required direct',
      stemAfter: '.',
      answer: 'line-of-sight',
      accepted: ['line of sight'],
      description: 'An unobstructed visual path required between two measuring instruments.',
      plHint: 'linia wzroku / bezpośrednia widoczność'
    },
    {
      id: 'gps-mm-18',
      stemBefore: 'Setting up a stationary GPS unit over a single point creates a',
      stemAfter: '.',
      answer: 'reference marker',
      description: 'A fixed known geographical point used as a baseline for further measurements.',
      plHint: 'punkt odniesienia / reper'
    }
  ],

  extraDistractorDescriptions: [
    'A device used to measure atmospheric pressure inside an aircraft cabin.',
    'The process of broadcasting commercial television signals across oceans.',
    'A mechanical braking system designed to stop vertical passenger lifts.',
    'A high-voltage cable transmitting solar power from orbit to Earth.',
    'Software used exclusively to calculate fuel prices for shipping companies.',
    'A waterproof container used to store harvested grain over winter.',
    'An underground tunnel built to shelter military vehicles from storms.',
    'A chemical method used to remove salt from seawater for irrigation.'
  ],

  // ZADANIE 2: Tłumaczenie z polskiego na angielski w lekkim kontekście z podanymi literami
  plToEnMasked: [
    {
      id: 'gps-pl-1',
      sentenceBefore: 'Modern agricultural machinery with GPS lets farmers keep working in',
      sentenceAfter: 'such as fog or darkness.',
      pl: 'warunkach słabej widoczności',
      answer: 'low-visibility conditions',
      accepted: ['low visibility conditions'],
      explanation: 'Kolokacja z tekstu „Farming” i Task 2: low-visibility conditions.'
    },
    {
      id: 'gps-pl-2',
      sentenceBefore: 'Earth scientists install GPS receivers on solid bedrock to measure',
      sentenceAfter: 'across the world.',
      pl: 'ruch płyt tektonicznych',
      answer: 'tectonic plate motion',
      explanation: 'Z tekstu „Science” i Task 2: tectonic plate motion.'
    },
    {
      id: 'gps-pl-3',
      sentenceBefore: 'Farmers rely on repeat planting season after season to maximise their',
      sentenceAfter: '.',
      pl: 'produkcję plonów / upraw',
      answer: 'crop production',
      accepted: ['crop productions'],
      explanation: 'Z tekstu „Farming” i Task 2: crop production.'
    },
    {
      id: 'gps-pl-4',
      sentenceBefore: 'With high-accuracy GPS, farmers can map',
      sentenceAfter: 'to find out where fields are most fertile.',
      pl: 'miejsca poboru próbek gleby',
      answer: 'soil sample locations',
      explanation: 'Z tekstu „Farming” i Task 2: soil sample locations.'
    },
    {
      id: 'gps-pl-5',
      sentenceBefore: 'The military fits GPS to missiles and vehicles for precise',
      sentenceAfter: 'in all weather conditions.',
      pl: 'śledzenia i naprowadzania',
      answer: 'tracking and guidance',
      explanation: 'Z tekstu „Military” i Task 2: tracking and guidance.'
    },
    {
      id: 'gps-pl-6',
      sentenceBefore: 'When fitted to ships, GPS helps captains',
      sentenceAfter: 'unfamiliar harbours and shipping channels.',
      pl: 'nawigować przez / przepływać przez',
      answer: 'navigate through',
      explanation: 'Z tekstu „Marine” i Task 2: navigate through.'
    },
    {
      id: 'gps-pl-7',
      sentenceBefore: 'GPS receivers allow detailed',
      sentenceAfter: 'to be created for many different industries.',
      pl: 'mapy cyfrowe',
      answer: 'digital maps',
      explanation: 'Z tekstu „Applications of GPS” i Task 2: digital maps.'
    },
    {
      id: 'gps-pl-8',
      sentenceBefore: 'Surveyors are',
      sentenceAfter: 'and measuring features on the Earth’s surface and underwater.',
      pl: 'odpowiedzialni za mapowanie',
      answer: 'responsible for mapping',
      explanation: 'Z tekstu „Surveying” i Task 2: responsible for mapping.'
    },
    {
      id: 'gps-pl-9',
      sentenceBefore: 'Advanced GPS receivers provide positions with',
      sentenceAfter: ', down to a single centimetre.',
      pl: 'wysoką dokładnością',
      answer: 'high accuracy',
      explanation: 'Kolokacja z Task 2: high accuracy.'
    },
    {
      id: 'gps-pl-10',
      sentenceBefore: 'Many',
      sentenceAfter: 'around the world use GPS to manage battlefield resources in real time.',
      pl: 'siły zbrojne / wojskowe',
      answer: 'military forces',
      explanation: 'Z tekstu „Military” i Task 2: military forces.'
    },
    {
      id: 'gps-pl-11',
      sentenceBefore: 'An alarm sounds on the boat and',
      sentenceAfter: 'it from drifting unnoticed.',
      pl: 'powstrzymuje / zapobiega',
      answer: 'prevents',
      explanation: 'Cambridge Ex 4a: prevent sth/sb from -ing = stops.'
    },
    {
      id: 'gps-pl-12',
      sentenceBefore: 'Receiving at least three signals simultaneously',
      sentenceAfter: 'that the receiver can function anywhere on Earth.',
      pl: 'zapewnia / gwarantuje',
      answer: 'ensures',
      explanation: 'Cambridge Ex 4a–c: ensure = make sure.'
    },
    {
      id: 'gps-pl-13',
      sentenceBefore: 'There is a special setting on the GPS device that',
      sentenceAfter: 'it to detect movement.',
      pl: 'pozwala (z bezokolicznikiem „to”)',
      answer: 'allows',
      explanation: 'Cambridge Ex 4a: allows it to detect (permits).'
    },
    {
      id: 'gps-pl-14',
      sentenceBefore: 'The core function of your GPS receiver is to',
      sentenceAfter: 'you to locate your precise geographical position.',
      pl: 'umożliwić',
      answer: 'enable',
      explanation: 'Cambridge Ex 4c: enable sb to do sth = permit.'
    },
    {
      id: 'gps-pl-15',
      sentenceBefore: 'Most devices are already accurate enough, so manufacturers try to make them more',
      sentenceAfter: '.',
      pl: 'przyjazne dla użytkownika',
      answer: 'user-friendly',
      accepted: ['user friendly'],
      explanation: 'Cambridge Ex 2b: słowa pochodne od „use” -> user-friendly.'
    },
    {
      id: 'gps-pl-16',
      sentenceBefore: 'From the',
      sentenceAfter: 'point of view, ease of use is now the main selling point.',
      pl: 'użytkownika końcowego (dopełniacz)',
      answer: "end-user's",
      accepted: ["end-users'", 'end user’s', "end user's"],
      explanation: "Cambridge Ex 2b: from the end-user's point of view."
    },
    {
      id: 'gps-pl-17',
      sentenceBefore: 'Boats use high-accuracy GPS to avoid',
      sentenceAfter: 'in shallow waterways.',
      pl: 'wpadnięcia na mieliznę',
      answer: 'running aground',
      explanation: 'Z tekstu „Marine”: without running aground or hitting known obstacles.'
    },
    {
      id: 'gps-pl-18',
      sentenceBefore: 'Airline operators use GPS to pre-select the safest, fastest and most',
      sentenceAfter: 'routes.',
      pl: 'oszczędne paliwowo / paliwooszczędne',
      answer: 'fuel-efficient',
      accepted: ['fuel efficient'],
      explanation: 'Z tekstu „Aviation”: safest, fastest and most fuel-efficient routes.'
    },
    {
      id: 'gps-pl-19',
      sentenceBefore: 'Earth scientists attach GPS receivers to glaciers and',
      sentenceAfter: 'to study how landscapes change over time.',
      pl: 'osuwisk ziemi',
      answer: 'landslips',
      explanation: 'Z tekstu „Science”: physical features such as glaciers or landslips.'
    },
    {
      id: 'gps-pl-20',
      sentenceBefore: 'GPS is used to position and map',
      sentenceAfter: 'operations in rivers, wharfs and sandbars.',
      pl: 'pogłębiania (dna)',
      answer: 'dredging',
      explanation: 'Z tekstu „Marine” i Task 1: dredging operations.'
    },
    {
      id: 'gps-pl-21',
      sentenceBefore: 'Typical',
      sentenceAfter: 'handheld GPS receivers are usually accurate to about 5 metres.',
      pl: 'cywilne',
      answer: 'civilian',
      explanation: 'Z tekstu „Applications of GPS”: Typical civilian handheld GPS receivers.'
    },
    {
      id: 'gps-pl-22',
      sentenceBefore: 'Scientists fit wild animals with GPS',
      sentenceAfter: 'that automatically log their movement via satellite.',
      pl: 'obroże',
      answer: 'collars',
      explanation: 'Z tekstu „Science” i Task 1: GPS collars or tags.'
    },
    {
      id: 'gps-pl-23',
      sentenceBefore: 'A',
      sentenceAfter: 'uses GPS to determine land boundaries and map the sea floor.',
      pl: 'geodeta',
      answer: 'surveyor',
      explanation: 'Z tekstu „Surveying” i Task 1: Surveyor.'
    },
    {
      id: 'gps-pl-24',
      sentenceBefore: 'The availability of high-accuracy GPS has reduced the need for',
      sentenceAfter: 'between surveying instruments.',
      pl: 'bezpośredniej widoczności / linii wzroku',
      answer: 'line-of-sight',
      accepted: ['line of sight'],
      explanation: 'Z tekstu „Surveying”: historically required line-of-sight.'
    },
    {
      id: 'gps-pl-25',
      sentenceBefore: 'GPS can be set up over a single point to establish a',
      sentenceAfter: '.',
      pl: 'punkt odniesienia',
      answer: 'reference marker',
      explanation: 'Z tekstu „Surveying”: establish a reference marker.'
    },
    {
      id: 'gps-pl-26',
      sentenceBefore: 'Then you’ve got associated applications,',
      sentenceAfter: 'that are related to navigating.',
      pl: 'zastosowania (od słowa „use”)',
      answer: 'uses',
      explanation: 'Cambridge Ex 2b: associated applications, uses that are related to navigating.'
    }
  ],

  // ZADANIE 3 / 6: Wyraz – Opis
  wordMatch: [
    {
      id: 'gps-wm-1',
      term: 'Receiver',
      definition: 'A piece of equipment that collects signals and data from satellites.',
      pl: 'odbiornik'
    },
    {
      id: 'gps-wm-2',
      term: 'Navigation',
      definition: 'The process of determining a path or course, especially for ships or planes.',
      pl: 'nawigacja'
    },
    {
      id: 'gps-wm-3',
      term: 'Surveyor',
      definition: 'A person responsible for mapping and measuring land or sea features.',
      pl: 'geodeta'
    },
    {
      id: 'gps-wm-4',
      term: 'Dredging',
      definition: 'The removal of sediment from the bottom of rivers or harbours to deepen waterways.',
      pl: 'pogłębianie dna'
    },
    {
      id: 'gps-wm-5',
      term: 'Tectonic plate',
      definition: 'A massive slab of solid rock forming part of the Earth’s crust.',
      pl: 'płyta tektoniczna'
    },
    {
      id: 'gps-wm-6',
      term: 'Harvester',
      definition: 'A large agricultural vehicle used to gather crops during harvest.',
      pl: 'kombajn'
    },
    {
      id: 'gps-wm-7',
      term: 'Collar',
      definition: 'A band placed around an animal’s neck for identification or tracking purposes.',
      pl: 'obroża lokalizacyjna'
    },
    {
      id: 'gps-wm-8',
      term: 'Obstacle',
      definition: 'Something that stands in the way or hinders progress, such as rocks or shallow waters.',
      pl: 'przeszkoda'
    },
    {
      id: 'gps-wm-9',
      term: 'Fertile',
      definition: 'Capable of producing abundant crops or supporting plant growth.',
      pl: 'żyzny'
    },
    {
      id: 'gps-wm-10',
      term: 'Glacier',
      definition: 'A large mass of ice that moves slowly over land, often studied to track environmental changes.',
      pl: 'lodowiec'
    },
    {
      id: 'gps-wm-11',
      term: 'Topographical surveying',
      definition: 'Mapping surface features of the land.',
      pl: 'pomiary topograficzne'
    },
    {
      id: 'gps-wm-12',
      term: 'Geological exploration',
      definition: 'Applications in mining and the oil industry.',
      pl: 'badania geologiczne'
    },
    {
      id: 'gps-wm-13',
      term: 'Civil engineering',
      definition: 'Setting out positions and levels of new structures.',
      pl: 'inżynieria lądowa'
    },
    {
      id: 'gps-wm-14',
      term: 'Avionics equipment',
      definition: 'Air traffic control, navigation and autopilot systems.',
      pl: 'awionika'
    },
    {
      id: 'gps-wm-15',
      term: 'Maritime applications',
      definition: 'Navigation and safety at sea.',
      pl: 'zastosowania morskie'
    },
    {
      id: 'gps-wm-16',
      term: 'Ensure',
      definition: 'To make sure that something happens or is true.',
      pl: 'zapewnić, zagwarantować'
    },
    {
      id: 'gps-wm-17',
      term: 'Prevent',
      definition: 'To stop something from happening or someone from doing something.',
      pl: 'zapobiegać, powstrzymywać'
    },
    {
      id: 'gps-wm-18',
      term: 'Enable',
      definition: 'To permit or make it possible for someone or something to do a task.',
      pl: 'umożliwiać'
    }
  ],

  // ZADANIE 4: ABCD (uzupełnianie luk w zdaniach pojedynczym wyrazem)
  abcd: [
    {
      id: 'gps-mc-1',
      question: 'An alarm sounds to warn the crew and ______ the boat from drifting unnoticed.',
      options: ['ensures', 'allows', 'prevents', 'enables'],
      correctIndex: 2,
      explanation: 'Cambridge Ex 4a: prevent sth from -ing (powstrzymywać przed czymś).'
    },
    {
      id: 'gps-mc-2',
      question: 'The GPS constellation consists of 30 dedicated satellites which ______ receivers can function anywhere on Earth.',
      options: ['prevent', 'ensure', 'allow', 'enable'],
      correctIndex: 1,
      explanation: 'Cambridge Ex 4c: ensure + zdanie podrzędne (bez „to” i bez dopełnienia „you to”).'
    },
    {
      id: 'gps-mc-3',
      question: 'To ______ errors from occurring due to external factors, the device receives four separate signals.',
      options: ['ensure', 'enable', 'prevent', 'allow'],
      correctIndex: 2,
      explanation: 'Cambridge Ex 4c: prevent errors from occurring.'
    },
    {
      id: 'gps-mc-4',
      question: 'There is a special setting on the GPS unit that ______ it to detect unexpected movement.',
      options: ['prevents', 'ensures', 'allows', 'stops'],
      correctIndex: 2,
      explanation: 'Cambridge Ex 4a #1: allows it to detect movement (allow + dopełnienie + to).'
    },
    {
      id: 'gps-mc-5',
      question: 'High-accuracy marine GPS ______ captains to navigate safely through unfamiliar harbours.',
      options: ['ensures', 'prevents', 'enables', 'stops'],
      correctIndex: 2,
      explanation: 'Cambridge Ex 4a–c: enable + dopełnienie + to (umożliwiać komuś coś).'
    },
    {
      id: 'gps-mc-6',
      question: 'Receiving four separate satellite signals ______ extremely precise positioning.',
      options: ['prevents', 'ensures', 'allows', 'permits'],
      correctIndex: 1,
      explanation: 'Cambridge Ex 4c (4): ensure extremely precise positioning (= makes sure).'
    },
    {
      id: 'gps-mc-7',
      question: 'From the end-______ point of view, ease of operation is now the main selling point.',
      options: ['use', 'uses', "user's", 'useful'],
      correctIndex: 2,
      explanation: "Cambridge Ex 2b: from the end-user's point of view."
    },
    {
      id: 'gps-mc-8',
      question: 'Most GPS devices are already accurate enough, so manufacturers try to make them more ______.',
      options: ['user-friendly', 'useful', 'using', 'used'],
      correctIndex: 0,
      explanation: 'Cambridge Ex 2b #3: „The key is to make them more user-friendly.”'
    },
    {
      id: 'gps-mc-9',
      question: 'GPS has many associated applications and ______ related to navigating and tracking.',
      options: ['users', 'uses', 'useful', 'using'],
      correctIndex: 1,
      explanation: 'Cambridge Ex 2b #1: „associated applications, uses that are related to navigating”.'
    },
    {
      id: 'gps-mc-10',
      question: 'Logistics companies build tracking systems you can ______ for monitoring delivery vehicles.',
      options: ['user', 'useful', 'use', 'uses'],
      correctIndex: 2,
      explanation: 'Cambridge Ex 2b #2: „tracking systems you can use for monitoring delivery vehicles”.'
    },
    {
      id: 'gps-mc-11',
      question: 'Typical ______ handheld GPS receivers provide positions accurate to about 5 metres.',
      options: ['civilian', 'tectonic', 'fertile', 'shallow'],
      correctIndex: 0,
      explanation: 'Strona 1: „Typical civilian handheld GPS receivers are usually accurate to about 5 metres”.'
    },
    {
      id: 'gps-mc-12',
      question: 'Highly advanced GPS receivers are capable of providing positions accurate to within a ______.',
      options: ['centimetre', 'kilometre', 'mile', 'decade'],
      correctIndex: 0,
      explanation: 'Strona 1 & Fast Facts: zaawansowane odbiorniki GPS osiągają dokładność do 1 centymetra.'
    },
    {
      id: 'gps-mc-13',
      question: 'GPS allows airline operators to pre-select the safest, fastest and most ______ routes.',
      options: ['fertile', 'fuel-efficient', 'shallow', 'tectonic'],
      correctIndex: 1,
      explanation: 'Strona 1 (Aviation): safest, fastest and most fuel-efficient routes.'
    },
    {
      id: 'gps-mc-14',
      question: 'In marine operations, GPS is used to position and map ______ operations in rivers, wharfs and sandbars.',
      options: ['dredging', 'sowing', 'roaming', 'drifting'],
      correctIndex: 0,
      explanation: 'Strona 1 (Marine): „position and map dredging operations in rivers, wharfs and sandbars”.'
    },
    {
      id: 'gps-mc-15',
      question: 'Boats fitted with high-accuracy GPS can navigate shipping channels without hitting known ______.',
      options: ['obstacles', 'glaciers', 'harvesters', 'collars'],
      correctIndex: 0,
      explanation: 'Strona 1 (Marine): „without running aground or hitting known obstacles”.'
    },
    {
      id: 'gps-mc-16',
      question: 'Farmers rely on repeat planting with GPS guidance to maximise their ______ production.',
      options: ['crop', 'crust', 'route', 'soil'],
      correctIndex: 0,
      explanation: 'Strona 1 (Farming) & Task 2: maximise crop production.'
    },
    {
      id: 'gps-mc-17',
      question: 'Mapping soil sample locations allows farmers to see where their fields are most ______.',
      options: ['fertile', 'shallow', 'civilian', 'underway'],
      correctIndex: 0,
      explanation: 'Strona 1 (Farming) & Task 1: fertile = capable of producing abundant crops.'
    },
    {
      id: 'gps-mc-18',
      question: 'In fog and darkness, GPS-guided agricultural machinery operates without needing ______ references.',
      options: ['visual', 'tectonic', 'military', 'marine'],
      correctIndex: 0,
      explanation: 'Strona 1 (Farming): „guided by its GPS position instead of visual references”.'
    },
    {
      id: 'gps-mc-19',
      question: 'Today, scientists fit roaming animals with GPS ______ that automatically log movement via satellite.',
      options: ['collars', 'harvesters', 'wharfs', 'glaciers'],
      correctIndex: 0,
      explanation: 'Strona 2 (Science) & Task 1: GPS collars or tags.'
    },
    {
      id: 'gps-mc-20',
      question: 'Earth scientists install GPS receivers on solid ______ to study very slow tectonic plate motion.',
      options: ['bedrock', 'sandbars', 'wharfs', 'collars'],
      correctIndex: 0,
      explanation: 'Strona 2 (Science): „installed on solid bedrock to help understand… tectonic plate motion”.'
    },
    {
      id: 'gps-mc-21',
      question: 'Scientists attach high-accuracy receivers to ______ and landslips to study how landscapes change.',
      options: ['glaciers', 'harvesters', 'receivers', 'missiles'],
      correctIndex: 0,
      explanation: 'Strona 2 (Science) & Task 1: physical features such as glaciers or landslips.'
    },
    {
      id: 'gps-mc-22',
      question: 'A ______ is responsible for determining land boundaries and mapping the sea floor.',
      options: ['surveyor', 'harvester', 'receiver', 'captain'],
      correctIndex: 0,
      explanation: 'Strona 2 (Surveying) & Task 1: surveyor = geodeta.'
    },
    {
      id: 'gps-mc-23',
      question: 'High-accuracy GPS has reduced the historical surveying need for direct ______ between instruments.',
      options: ['line-of-sight', 'dredging', 'guidance', 'bedrock'],
      correctIndex: 0,
      explanation: 'Strona 2 (Surveying): „historically required line-of-sight between their instruments”.'
    },
    {
      id: 'gps-mc-24',
      question: 'The military fits GPS to vehicles and missiles to provide tracking and ______ in all weather conditions.',
      options: ['guidance', 'dredging', 'planting', 'roaming'],
      correctIndex: 0,
      explanation: 'Strona 2 (Military) & Task 2: tracking and guidance.'
    }
  ],

  // ZADANIE 5: Wstaw podane wyrazy w kontekst (Bank słów + dystraktory)
  contextFill: [
    // Group: collocations (Task 2 p. 4)
    {
      id: 'gps-cf-1',
      group: 'collocations',
      bankWord: 'crop production',
      answer: 'crop production',
      sentenceBefore: 'Farmers use GPS to increase their',
      sentenceAfter: ', ensuring they plant seeds in optimal locations each season.',
      needsFormChange: false,
      explanation: 'Task 2 #1: increase crop production.'
    },
    {
      id: 'gps-cf-2',
      group: 'collocations',
      bankWord: 'tectonic plate motion',
      answer: 'tectonic plate motion',
      sentenceBefore: 'GPS is essential for scientists studying',
      sentenceAfter: 'by measuring tiny shifts in the Earth’s crust.',
      needsFormChange: false,
      explanation: 'Task 2 #2: studying tectonic plate motion.'
    },
    {
      id: 'gps-cf-3',
      group: 'collocations',
      bankWord: 'high accuracy',
      answer: 'high accuracy',
      sentenceBefore: 'Advanced GPS receivers provide',
      sentenceAfter: 'down to a single centimetre for surveying and science.',
      needsFormChange: false,
      explanation: 'Task 2: high accuracy.'
    },
    {
      id: 'gps-cf-4',
      group: 'collocations',
      bankWord: 'responsible for mapping',
      answer: 'responsible for mapping',
      sentenceBefore: 'GPS is used by surveyors who are',
      sentenceAfter: 'land boundaries and creating detailed maps for various projects.',
      needsFormChange: false,
      explanation: 'Task 2 #4: surveyors who are responsible for mapping.'
    },
    {
      id: 'gps-cf-5',
      group: 'collocations',
      bankWord: 'low-visibility conditions',
      answer: 'low-visibility conditions',
      sentenceBefore: 'Modern farming equipment with GPS helps farmers work in',
      sentenceAfter: 'like fog or darkness.',
      needsFormChange: false,
      explanation: 'Task 2 #5: work in low-visibility conditions.'
    },
    {
      id: 'gps-cf-6',
      group: 'collocations',
      bankWord: 'digital maps',
      answer: 'digital maps',
      sentenceBefore: 'GPS receivers allow',
      sentenceAfter: 'to be created, providing detailed geographic information for various industries.',
      needsFormChange: false,
      explanation: 'Task 2 #6: allow digital maps to be created.'
    },
    {
      id: 'gps-cf-7',
      group: 'collocations',
      bankWord: 'navigate through',
      answer: 'navigate through',
      sentenceBefore: 'Marine captains use GPS to',
      sentenceAfter: 'harbours and avoid obstacles like rocks or shallow areas.',
      needsFormChange: false,
      explanation: 'Task 2 #7: navigate through harbours.'
    },
    {
      id: 'gps-cf-8',
      group: 'collocations',
      bankWord: 'tracking and guidance',
      answer: 'tracking and guidance',
      sentenceBefore: 'The military utilises GPS for',
      sentenceAfter: 'of missiles and vehicles, allowing them to operate precisely under any conditions.',
      needsFormChange: false,
      explanation: 'Task 2 #8: tracking and guidance of missiles and vehicles.'
    },
    {
      id: 'gps-cf-9',
      group: 'collocations',
      bankWord: 'soil sample locations',
      answer: 'soil sample locations',
      sentenceBefore: 'With GPS, farmers can pinpoint',
      sentenceAfter: 'to determine which parts of their fields are the most fertile.',
      needsFormChange: false,
      explanation: 'Task 2 #9: pinpoint soil sample locations.'
    },
    {
      id: 'gps-cf-10',
      group: 'collocations',
      bankWord: 'military forces',
      answer: 'military forces',
      sentenceBefore: 'Many',
      sentenceAfter: 'around the world now use GPS to manage resources and monitor battlefield conditions.',
      needsFormChange: false,
      explanation: 'Task 2 #10: Many military forces around the world.'
    },
    // Group: verbs (Cambridge Ex 4a–c + reading verbs)
    {
      id: 'gps-cf-11',
      group: 'verbs',
      bankWord: 'allow',
      answer: 'allow',
      accepted: ['enable'],
      sentenceBefore: 'The core function of your GPS receiver is to',
      sentenceAfter: 'you to locate your precise geographical position.',
      needsFormChange: false,
      explanation: 'Cambridge Ex 4c (1): allow / enable you to locate.'
    },
    {
      id: 'gps-cf-12',
      group: 'verbs',
      bankWord: 'enable',
      answer: 'enable',
      accepted: ['allow'],
      sentenceBefore: 'To',
      sentenceAfter: 'the device to function, it receives at least three signals simultaneously.',
      needsFormChange: false,
      explanation: 'Cambridge Ex 4c (2): enable / allow the device to function.'
    },
    {
      id: 'gps-cf-13',
      group: 'verbs',
      bankWord: 'ensure',
      answer: 'ensure',
      sentenceBefore: 'Thirty dedicated satellites',
      sentenceAfter: 'receivers can function anywhere on Earth.',
      needsFormChange: false,
      explanation: 'Cambridge Ex 4c (3): ensure (that) receivers can function.'
    },
    {
      id: 'gps-cf-14',
      group: 'verbs',
      bankWord: 'prevent',
      answer: 'prevent',
      sentenceBefore: 'This device receives four separate signals to',
      sentenceAfter: 'errors from occurring due to external factors.',
      needsFormChange: false,
      explanation: 'Cambridge Ex 4c (5): prevent errors from occurring.'
    },
    {
      id: 'gps-cf-15',
      group: 'verbs',
      bankWord: 'transmit',
      answer: 'transmit',
      sentenceBefore: 'GPS collars automatically log animal movement and',
      sentenceAfter: 'the information via satellite back to researchers.',
      needsFormChange: false,
      explanation: 'Strona 2 (Science): transmit the information via satellite.'
    },
    {
      id: 'gps-cf-16',
      group: 'verbs',
      bankWord: 'pre-select',
      answer: 'pre-select',
      accepted: ['preselect'],
      sentenceBefore: 'GPS lets airline operators',
      sentenceAfter: 'the safest, fastest and most fuel-efficient routes to each destination.',
      needsFormChange: false,
      explanation: 'Strona 1 (Aviation): pre-select the safest, fastest routes.'
    },
    {
      id: 'gps-cf-17',
      group: 'verbs',
      bankWord: 'maximise',
      answer: 'maximise',
      accepted: ['maximize'],
      sentenceBefore: 'Farmers rely on repeat planting season after season to',
      sentenceAfter: 'their crop production.',
      needsFormChange: false,
      explanation: 'Strona 1 (Farming): maximise crop production.'
    },
    {
      id: 'gps-cf-18',
      group: 'verbs',
      bankWord: 'establish',
      answer: 'establish',
      sentenceBefore: 'Surveyors can set up a GPS receiver over a single point to',
      sentenceAfter: 'a reference marker.',
      needsFormChange: false,
      explanation: 'Strona 2 (Surveying): establish a reference marker.'
    }
  ],

  extraBankWords: {
    collocations: [
      'visual references',
      'shipping channels',
      'solid bedrock',
      'reference marker',
      'repeat planting'
    ],
    verbs: ['relocate', 'roam', 'drift', 'detect', 'monitor']
  },

  // BONUS: Kolokacje techniczne
  collocations: [
    { id: 'gps-col-1', left: 'topographical', right: 'surveying', pl: 'pomiary topograficzne' },
    { id: 'gps-col-2', left: 'geological', right: 'exploration', pl: 'badania geologiczne' },
    { id: 'gps-col-3', left: 'civil', right: 'engineering', pl: 'inżynieria lądowa' },
    { id: 'gps-col-4', left: 'avionics', right: 'equipment', pl: 'wyposażenie awioniczne' },
    { id: 'gps-col-5', left: 'maritime', right: 'applications', pl: 'zastosowania morskie' },
    { id: 'gps-col-6', left: 'tectonic plate', right: 'motion', pl: 'ruch płyt tektonicznych' },
    { id: 'gps-col-7', left: 'low-visibility', right: 'conditions', pl: 'warunki słabej widoczności' },
    { id: 'gps-col-8', left: 'soil sample', right: 'locations', pl: 'miejsca próbek gleby' },
    { id: 'gps-col-9', left: 'crop', right: 'production', pl: 'produkcja plonów' },
    { id: 'gps-col-10', left: 'digital', right: 'maps', pl: 'mapy cyfrowe' },
    { id: 'gps-col-11', left: 'reference', right: 'marker', pl: 'punkt odniesienia' },
    { id: 'gps-col-12', left: 'shipping', right: 'channels', pl: 'kanały żeglugowe' },
    { id: 'gps-col-13', left: 'dredging', right: 'operations', pl: 'prace pogłębiarskie' },
    { id: 'gps-col-14', left: 'solid', right: 'bedrock', pl: 'lita skała macierzysta' }
  ],

  // SŁOWNICZEK I FISZKI
  glossary: [
    { en: 'receiver', pl: 'odbiornik', def: 'A piece of equipment that collects signals and data from satellites.', example: 'Typical civilian handheld GPS receivers are accurate to about 5 metres.', category: 'GPS Podstawy' },
    { en: 'navigation', pl: 'nawigacja', def: 'The process of determining a path or course, especially for ships or planes.', example: 'GPS provides real-time navigation for pilots and ship captains.', category: 'GPS Podstawy' },
    { en: 'high accuracy', pl: 'wysoka dokładność', def: 'Very precise measurement, down to within a centimetre.', example: 'High accuracy GPS is fitted to boats and surveying tools.', category: 'GPS Podstawy' },
    { en: 'digital maps', pl: 'mapy cyfrowe', def: 'Electronic maps storing geographical features.', example: 'GPS receivers allow digital maps to be created quickly.', category: 'GPS Podstawy' },
    { en: 'avionics equipment', pl: 'wyposażenie awioniczne', def: 'Air traffic control, navigation and autopilot systems.', example: 'Commercial aircraft rely on modern avionics equipment.', category: 'Zastosowania (Cambridge)' },
    { en: 'topographical surveying', pl: 'pomiary topograficzne', def: 'Mapping surface features of the land.', example: 'Topographical surveying produces detailed elevation maps.', category: 'Zastosowania (Cambridge)' },
    { en: 'geological exploration', pl: 'badania geologiczne', def: 'Applications in mining and the oil industry.', example: 'GPS supports geological exploration in remote regions.', category: 'Zastosowania (Cambridge)' },
    { en: 'civil engineering', pl: 'inżynieria lądowa', def: 'Setting out positions and levels of new structures.', example: 'Civil engineering projects use GPS to lay out bridge foundations.', category: 'Zastosowania (Cambridge)' },
    { en: 'maritime applications', pl: 'zastosowania morskie', def: 'Navigation and safety at sea.', example: 'Maritime applications include port navigation and man-overboard alarms.', category: 'Zastosowania (Cambridge)' },
    { en: 'dredging', pl: 'pogłębianie (dna)', def: 'The removal of sediment from the bottom of rivers or harbours to deepen waterways.', example: 'GPS maps dredging operations in rivers, wharfs and sandbars.', category: 'Żegluga i Rolnictwo' },
    { en: 'running aground', pl: 'wejście na mieliznę', def: 'Hitting the bottom of a shallow body of water with a ship.', example: 'High-accuracy GPS helps ships navigate without running aground.', category: 'Żegluga i Rolnictwo' },
    { en: 'obstacle', pl: 'przeszkoda', def: 'Something that stands in the way or hinders progress, such as rocks or shallow waters.', example: 'Captains use GPS to avoid known obstacles in unfamiliar harbours.', category: 'Żegluga i Rolnictwo' },
    { en: 'harvester', pl: 'kombajn', def: 'A large agricultural vehicle used to gather crops during harvest.', example: 'A GPS-guided harvester can operate accurately at night.', category: 'Żegluga i Rolnictwo' },
    { en: 'fertile', pl: 'żyzny', def: 'Capable of producing abundant crops or supporting plant growth.', example: 'Soil sample locations show which parts of a field are most fertile.', category: 'Żegluga i Rolnictwo' },
    { en: 'low-visibility conditions', pl: 'warunki słabej widoczności', def: 'Weather or light situations like fog or darkness.', example: 'GPS allows farmers to keep working in low-visibility conditions.', category: 'Żegluga i Rolnictwo' },
    { en: 'crop production', pl: 'produkcja plonów', def: 'The amount of agricultural crops grown and harvested.', example: 'Repeat planting with GPS helps maximise crop production.', category: 'Żegluga i Rolnictwo' },
    { en: 'soil sample locations', pl: 'miejsca poboru próbek gleby', def: 'Exact spots in a field where soil is tested.', example: 'Farmers map soil sample locations with high-accuracy GPS.', category: 'Żegluga i Rolnictwo' },
    { en: 'surveyor', pl: 'geodeta', def: 'A person responsible for mapping and measuring land or sea features.', example: 'Surveyors determine land boundaries and monitor changes in structures.', category: 'Nauka i Geodezja' },
    { en: 'line-of-sight', pl: 'bezpośrednia widoczność / linia wzroku', def: 'An unobstructed visual path between instruments.', example: 'GPS has reduced the historical need for line-of-sight in surveying.', category: 'Nauka i Geodezja' },
    { en: 'reference marker', pl: 'punkt odniesienia', def: 'A fixed point set up as a measurement baseline.', example: 'GPS can be set up over a single point to establish a reference marker.', category: 'Nauka i Geodezja' },
    { en: 'tectonic plate', pl: 'płyta tektoniczna', def: 'A massive slab of solid rock forming part of the Earth’s crust.', example: 'GPS on solid bedrock measures slow tectonic plate motion.', category: 'Nauka i Geodezja' },
    { en: 'glacier', pl: 'lodowiec', def: 'A large mass of ice moving slowly over land.', example: 'Earth scientists place receivers on glaciers to study speed of movement.', category: 'Nauka i Geodezja' },
    { en: 'landslips', pl: 'osuwiska ziemi', def: 'Masses of earth or rock sliding down a slope.', example: 'Monitoring landslips helps scientists understand landscape changes.', category: 'Nauka i Geodezja' },
    { en: 'collar', pl: 'obroża (lokalizacyjna)', def: 'A band placed around an animal’s neck for tracking purposes.', example: 'GPS collars log an animal’s movement automatically.', category: 'Nauka i Geodezja' },
    { en: 'tracking and guidance', pl: 'śledzenie i naprowadzanie', def: 'Following position and directing vehicles or missiles to targets.', example: 'Military hardware uses GPS for tracking and guidance in all weather.', category: 'Wojsko i Funkcje' },
    { en: 'ensure', pl: 'zapewniać, gwarantować', def: 'Make sure that something happens.', example: '30 satellites ensure receivers can function anywhere on Earth.', category: 'Wojsko i Funkcje' },
    { en: 'allow / enable', pl: 'pozwalać / umożliwiać', def: 'Permit or make it possible to do something (+ object + to).', example: 'The setting allows the GPS to detect movement.', category: 'Wojsko i Funkcje' },
    { en: 'prevent', pl: 'zapobiegać, powstrzymywać', def: 'Stop something from happening (+ object + from + -ing).', example: 'An alarm prevents the boat from drifting unnoticed.', category: 'Wojsko i Funkcje' },
    { en: 'user-friendly', pl: 'przyjazny dla użytkownika', def: 'Easy for the end-user to operate and understand.', example: 'The key is to make GPS devices more user-friendly.', category: 'Wojsko i Funkcje' }
  ]
};
