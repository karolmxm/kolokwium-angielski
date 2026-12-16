window.EXAM_DATA = window.EXAM_DATA || {};

window.EXAM_DATA.otis = {
  id: 'otis',
  name: 'OTIS – Emphasising Technical Advantages',
  shortName: 'OTIS',
  badgeClass: 'badge-otis',
  sourcePdf: '30 X OTIS materiały dla studenta.pdf',
  summary:
    'Historia OTIS, technologia płaskich pasów Gen2™, słownictwo windowe, synonimy zalet technicznych oraz przysłówki wzmacniające (dramatically, considerably, entirely, exceptionally).',

  // ZADANIE 3 / 6: Wyraz – Opis
  wordMatch: [
    {
      id: 'otis-wm-1',
      term: 'Flat belt',
      definition: 'A flat, reinforced belt used in the Gen2™ elevator system instead of traditional steel cables.',
      pl: 'płaski pas nośny'
    },
    {
      id: 'otis-wm-2',
      term: 'Sheave',
      definition: 'A grooved wheel that helps guide and move an elevator’s belt or rope.',
      pl: 'koło cierne / krążek linowy'
    },
    {
      id: 'otis-wm-3',
      term: 'Hoistway',
      definition: 'The vertical shaft where the elevator moves up and down.',
      pl: 'szyb windowy'
    },
    {
      id: 'otis-wm-4',
      term: 'Coated',
      definition: 'Covered with a protective layer to increase durability or reduce friction.',
      pl: 'powlekany, pokryty powłoką'
    },
    {
      id: 'otis-wm-5',
      term: 'Compact',
      definition: 'Small and space-saving, but still efficient.',
      pl: 'kompaktowy, zwarty'
    },
    {
      id: 'otis-wm-6',
      term: 'Economical',
      definition: 'Cost-effective; using less money or resources.',
      pl: 'ekonomiczny, oszczędny'
    },
    {
      id: 'otis-wm-7',
      term: 'Maintenance',
      definition: 'The process of keeping machines or systems in good working condition through regular checks and repairs.',
      pl: 'konserwacja, serwisowanie'
    },
    {
      id: 'otis-wm-8',
      term: 'Steel cords',
      definition: 'Strong metal wires used for lifting and supporting heavy loads.',
      pl: 'linki stalowe (rdzeń pasa)'
    },
    {
      id: 'otis-wm-9',
      term: 'Durability',
      definition: 'The ability of a material or product to last a long time without breaking or wearing out.',
      pl: 'trwałość, wytrzymałość'
    },
    {
      id: 'otis-wm-10',
      term: 'Sealed',
      definition: 'Tightly closed or covered to prevent air, water, or other substances from entering.',
      pl: 'uszczelniony, hermetyczny'
    },
    {
      id: 'otis-wm-11',
      term: 'Conventional',
      definition: 'Standard, usual or traditional (compared with newer designs).',
      pl: 'konwencjonalny, tradycyjny'
    },
    {
      id: 'otis-wm-12',
      term: 'Eliminates',
      definition: 'Gets rid of something completely (e.g. a negative effect or extra room).',
      pl: 'eliminuje, całkowicie usuwa'
    },
    {
      id: 'otis-wm-13',
      term: 'Superior',
      definition: 'Better than competing products, or the best in quality/comfort.',
      pl: 'lepszy, wyższej klasy'
    },
    {
      id: 'otis-wm-14',
      term: 'Energy-efficient',
      definition: 'Having low energy or power consumption while operating effectively.',
      pl: 'energooszczędny'
    },
    {
      id: 'otis-wm-15',
      term: 'Enhanced',
      definition: 'Improved in performance, reliability or quality compared with an older model.',
      pl: 'ulepszony, zwiększony'
    },
    {
      id: 'otis-wm-16',
      term: 'Reduces',
      definition: 'Decreases an amount, such as power consumption, wear or operating costs.',
      pl: 'zmniejsza, redukuje'
    },
    {
      id: 'otis-wm-17',
      term: 'Safety brake',
      definition: 'A groundbreaking mechanical device invented by Elisha Otis to stop an elevator if the cable fails.',
      pl: 'hamulec bezpieczeństwa'
    },
    {
      id: 'otis-wm-18',
      term: 'Lubrication',
      definition: 'Applying oil or grease to moving mechanical parts to reduce friction and wear.',
      pl: 'smarowanie'
    },
    {
      id: 'otis-wm-19',
      term: 'Pulse™ system',
      definition: 'An automated OTIS system that continuously monitors steel cords inside belts and reports faults.',
      pl: 'system ciągłego monitorowania pasów'
    },
    {
      id: 'otis-wm-20',
      term: 'Wear',
      definition: 'Gradual damage or thinning of mechanical parts caused by friction and continuous use.',
      pl: 'zużycie (mechaniczne)'
    }
  ],

  extraDistractorDescriptions: [
    'A satellite network used to track aircraft positions over the ocean.',
    'An offshore floating platform secured by automated mooring lines.',
    'The horizontal roof antenna that broadcasts Wi-Fi across a skyscraper.',
    'A manual crank used by operators to pull ropes during power outages.',
    'A chemical coating designed to make soil more fertile for agriculture.',
    'The emergency parachute attached to the top of a modern lift cabin.'
  ],

  // ZADANIE 4: ABCD (Vocabulary, Emphasising adverbs, Gen2 facts, History)
  abcd: [
    {
      id: 'otis-mc-1',
      question: 'We’ve come up with a ______ unique profile for the new pump design.',
      options: ['significantly', 'completely', 'considerably', 'dramatically'],
      correctIndex: 1,
      explanation: 'Cambridge Ex 12c #1: „completely unique” (przymiotnik „unique” jest bezstopniowy, łączy się z completely/totally/entirely).'
    },
    {
      id: 'otis-mc-2',
      question: 'The new flat-belt design ______ reduces vibration and wear.',
      options: ['completely', 'entirely', 'dramatically', 'totally'],
      correctIndex: 2,
      explanation: 'Cambridge Ex 12c #2: „dramatically reduces vibration” (znacznie zmniejsza; nie da się zredukować drgań całkowicie w 100%).'
    },
    {
      id: 'otis-mc-3',
      question: 'Machines like these can never be ______ free from vibration.',
      options: ['highly', 'entirely', 'considerably', 'dramatically'],
      correctIndex: 1,
      explanation: 'Cambridge Ex 12c #3: „entirely free from vibration” (całkowicie wolne od drgań).'
    },
    {
      id: 'otis-mc-4',
      question: 'Thanks to the crowned sheave, the new elevator runs ______ smoothly.',
      options: ['dramatically', 'entirely', 'extremely', 'totally'],
      correctIndex: 2,
      explanation: 'Cambridge Ex 12c #4: „runs extremely smoothly” (wyjątkowo płynnie).'
    },
    {
      id: 'otis-mc-5',
      question: 'Another advantage of the new profile is that it’s ______ lighter than the previous model.',
      options: ['entirely', 'completely', 'considerably', 'totally'],
      correctIndex: 2,
      explanation: 'Cambridge Ex 12c #5: ze stopniem wyższym (lighter) używamy „considerably” lub „significantly”.'
    },
    {
      id: 'otis-mc-6',
      question: 'Compared with our previous range, the gearless motor is ______ efficient.',
      options: ['totally', 'highly', 'entirely', 'completely'],
      correctIndex: 1,
      explanation: 'Cambridge Ex 12c #6: „highly efficient” (wysoce wydajny).'
    },
    {
      id: 'otis-mc-7',
      question: 'Trials so far suggest the coated flat-belt design is ______ durable.',
      options: ['completely', 'totally', 'exceptionally', 'entirely'],
      correctIndex: 2,
      explanation: 'Cambridge Ex 12c #7: „exceptionally durable” (wyjątkowo trwały).'
    },
    {
      id: 'otis-mc-8',
      question: 'We expect the Gen2™ system to be ______ more reliable than rival units.',
      options: ['entirely', 'completely', 'significantly', 'totally'],
      correctIndex: 2,
      explanation: 'Cambridge Ex 12c #8: przed stopniem wyższym „more reliable” używamy „significantly” (lub „considerably”).'
    },
    {
      id: 'otis-mc-9',
      question: 'Which pair of emphasising adverbs are synonyms of „completely”?',
      options: [
        'considerably / dramatically',
        'entirely / totally',
        'exceptionally / highly',
        'significantly / extremely'
      ],
      correctIndex: 1,
      explanation: 'Cambridge Ex 12d: entirely / totally = completely.'
    },
    {
      id: 'otis-mc-10',
      question: 'Which pair of emphasising adverbs are synonyms of „significantly”?',
      options: [
        'entirely / totally',
        'exceptionally / highly',
        'considerably / dramatically',
        'completely / extremely'
      ],
      correctIndex: 2,
      explanation: 'Cambridge Ex 12d: considerably / dramatically = significantly.'
    },
    {
      id: 'otis-mc-11',
      question: 'Which pair of emphasising adverbs are synonyms of „extremely”?',
      options: [
        'exceptionally / highly',
        'entirely / totally',
        'considerably / dramatically',
        'completely / significantly'
      ],
      correctIndex: 0,
      explanation: 'Cambridge Ex 12d: exceptionally / highly = extremely.'
    },
    {
      id: 'otis-mc-12',
      question: 'How thick is the patented OTIS Gen2™ flat belt, and how long does it last compared to conventional steel cables?',
      options: [
        '10 mm thick; lasts twice as long',
        '3 mm thick; lasts up to three times longer',
        '15 mm thick; lasts five times longer',
        '1 mm thick; lasts the same time'
      ],
      correctIndex: 1,
      explanation: 'Cambridge p. 10 (OTIS text): „It is just 3mm thick. Yet it is stronger than conventional steel cables. It lasts up to three times longer.”'
    },
    {
      id: 'otis-mc-13',
      question: 'Why is the Gen2™ system cleaner for the environment than conventional elevators?',
      options: [
        'It runs exclusively on solar panels.',
        'Neither the belt nor the gearless machine with permanently sealed bearings requires any lubrication.',
        'It uses biodegradable wooden sheaves.',
        'It only operates in low-rise buildings.'
      ],
      correctIndex: 1,
      explanation: 'Cambridge p. 10 (Protecting the environment): nie wymaga smarowania (no lubrication) dzięki uszczelnionym łożyskom i powlekanemu pasowi.'
    },
    {
      id: 'otis-mc-14',
      question: 'By how much can the Gen2™ permanent-magnet synchronous motor reduce power consumption over conventional geared machines?',
      options: ['Up to 10 percent', 'Up to 15 percent', 'Up to 50 percent', 'Up to 90 percent'],
      correctIndex: 2,
      explanation: 'Cambridge p. 10: do 50% względem tradycyjnych maszyn z przekładnią (geared) i 15% względem innych maszyn z magnesami trwałymi.'
    },
    {
      id: 'otis-mc-15',
      question: 'What does the OTIS Pulse™ system do?',
      options: [
        'Plays music inside the elevator to improve ride comfort.',
        'Continuously monitors the status of the belts’ steel cords and automatically reports faults.',
        'Lubricates the gearless machine every 24 hours.',
        'Calculates passenger weight before closing the doors.'
      ],
      correctIndex: 1,
      explanation: 'Cambridge p. 10 (Reliable by design): system Pulse™ stale monitoruje stan stalowych linek w pasach i automatycznie zgłasza usterki.'
    },
    {
      id: 'otis-mc-16',
      question: 'Where is the compact, energy-efficient Gen2™ machine installed?',
      options: [
        'In a separate rooftop machine room',
        'Underground beneath the building',
        'Inside the hoistway itself, eliminating the need for a machine room',
        'Attached to the outside of the building'
      ],
      correctIndex: 2,
      explanation: 'Cambridge p. 10: maszyna mieści się w samym szybie (hoistway), eliminując potrzebę maszynowni (machine room).'
    },
    {
      id: 'otis-mc-17',
      question: 'The flat, coated-steel belt completely ______ the metal-to-metal effect of conventional systems.',
      options: ['enhances', 'eliminates', 'increases', 'seals'],
      correctIndex: 1,
      explanation: 'Cambridge p. 10: „totally eliminates the metal-to-metal effect”.'
    },
    {
      id: 'otis-mc-18',
      question: 'Which word is a synonym of „standard, usual”?',
      options: ['superior', 'enhanced', 'conventional', 'economical'],
      correctIndex: 2,
      explanation: 'Cambridge Ex 11b: conventional = standard, usual.'
    },
    {
      id: 'otis-mc-19',
      question: 'Which word means „a grooved wheel that helps guide and move an elevator’s belt or rope”?',
      options: ['Hoistway', 'Sheave', 'Bearing', 'Cord'],
      correctIndex: 1,
      explanation: 'OTIS PDF str. 3: Sheave = a grooved wheel that guides and moves an elevator’s belt or rope.'
    },
    {
      id: 'otis-mc-20',
      question: 'The elevator moves up and down inside the ______, which is built into the building.',
      options: ['sheave', 'flat belt', 'hoistway', 'bearing'],
      correctIndex: 2,
      explanation: 'OTIS PDF str. 3 Ex B #5: hoistway = szyb windowy.'
    },
    {
      id: 'otis-mc-21',
      question: 'The machine components are tightly ______ to prevent dust and moisture from causing damage.',
      options: ['coated', 'sealed', 'grooved', 'geared'],
      correctIndex: 1,
      explanation: 'OTIS PDF str. 3 Ex B #10: tightly sealed = szczelnie zamknięte.'
    },
    {
      id: 'otis-mc-22',
      question: 'Where did Elisha Otis give his famous public demonstration of the safety brake in 1854?',
      options: [
        'The Eiffel Tower in Paris',
        'The New York World’s Fair',
        'The Empire State Building',
        'The London Industrial Expo'
      ],
      correctIndex: 1,
      explanation: 'OTIS PDF str. 2 (History of OTIS): publiczna demonstracja na New York World’s Fair w 1854 r.'
    },
    {
      id: 'otis-mc-23',
      question: 'Before Elisha Otis invented the safety brake, what were elevators mainly used for?',
      options: [
        'Transporting office workers in skyscrapers',
        'Transporting freight and goods rather than people',
        'Lifting spacecraft to orbit',
        'Carrying tourists up observation towers'
      ],
      correctIndex: 1,
      explanation: 'OTIS PDF str. 2 (True/False #2): przed hamulcem bezpieczeństwa windy służyły głównie do towarów, nie ludzi.'
    },
    {
      id: 'otis-mc-24',
      question: 'When did OTIS introduce the first electric elevator?',
      options: ['1853', '1889', '1903', '1950'],
      correctIndex: 1,
      explanation: 'OTIS PDF str. 2: pierwsza winda elektryczna – 1889 (bezdźwigniowa/gearless traction – 1903, automatyczne bez operatorów – lata 50. XX w.).'
    },
    {
      id: 'otis-mc-25',
      question: 'What innovation did OTIS introduce in the 1950s?',
      options: [
        'The first wooden safety brake',
        'The 3 mm polyurethane flat belt',
        'Automatic elevators that no longer required human operators',
        'Solar-powered elevators'
      ],
      correctIndex: 2,
      explanation: 'OTIS PDF str. 2 (True/False #8): w latach 50. wprowadzono windy automatyczne niewymagające windziarzy.'
    },
    {
      id: 'otis-mc-26',
      question: 'When describing technical advantages, it is useful to emphasise performance levels that make the technology ______ to the competition.',
      options: ['conventional', 'superior', 'reduced', 'sealed'],
      correctIndex: 1,
      explanation: 'Cambridge Ex 12a (d): superior to the competition.'
    }
  ],

  // ZADANIE 1 (dla Grupy B / treningu): Masked completion + match with 4 distractors
  maskedMatch: [
    {
      id: 'otis-mm-1',
      stemBefore: 'Instead of traditional steel cables, the Gen2™ system uses a 3 mm',
      stemAfter: '.',
      answer: 'flat belt',
      description: 'A flat, reinforced drive component replacing conventional round ropes.',
      plHint: 'płaski pas'
    },
    {
      id: 'otis-mm-2',
      stemBefore: 'To guide the drive belt quietly and smoothly, the machine uses a crowned',
      stemAfter: '.',
      answer: 'sheave',
      description: 'A grooved wheel that helps guide and move an elevator’s belt or rope.',
      plHint: 'koło cierne / krążek'
    },
    {
      id: 'otis-mm-3',
      stemBefore: 'Because the Gen2™ motor is so small, it fits directly inside the',
      stemAfter: '.',
      answer: 'hoistway',
      description: 'The vertical shaft built into a building where the elevator moves up and down.',
      plHint: 'szyb windowy'
    },
    {
      id: 'otis-mm-4',
      stemBefore: 'Inside the polyurethane belt, heavy loads are lifted by strong',
      stemAfter: '.',
      answer: 'steel cords',
      description: 'Strong metal wires embedded inside the belt for lifting and supporting loads.',
      plHint: 'linki stalowe'
    },
    {
      id: 'otis-mm-5',
      stemBefore: 'Regular technical checks and timely repairs are part of elevator',
      stemAfter: '.',
      answer: 'maintenance',
      description: 'The process of keeping machines in good working condition through regular inspections.',
      plHint: 'konserwacja'
    },
    {
      id: 'otis-mm-6',
      stemBefore: 'Lasting up to three times longer than cables proves the belt’s',
      stemAfter: '.',
      answer: 'durability',
      description: 'The ability of a material or product to last a long time without breaking or wearing out.',
      plHint: 'trwałość'
    },
    {
      id: 'otis-mm-7',
      stemBefore: 'Because it cuts power consumption by up to 50%, the system is',
      stemAfter: '.',
      answer: 'energy-efficient',
      accepted: ['energy efficient'],
      description: 'Operating effectively while having significantly lower electricity consumption.',
      plHint: 'energooszczędny'
    },
    {
      id: 'otis-mm-8',
      stemBefore: 'In 1853, Elisha Otis transformed vertical transport by inventing a',
      stemAfter: '.',
      answer: 'safety brake',
      description: 'A locking mechanism that stops an elevator car from falling if the cable snaps.',
      plHint: 'hamulec bezpieczeństwa'
    },
    {
      id: 'otis-mm-9',
      stemBefore: 'Permanently sealed bearings mean the Gen2™ system needs no oil or',
      stemAfter: '.',
      answer: 'lubrication',
      description: 'Applying grease or oil to mechanical parts in order to reduce friction.',
      plHint: 'smarowanie'
    },
    {
      id: 'otis-mm-10',
      stemBefore: 'Because it lowers both energy use and operating costs, the system is',
      stemAfter: '.',
      answer: 'economical',
      description: 'Cost-effective; using less money and fewer resources over its lifespan.',
      plHint: 'ekonomiczny'
    },
    {
      id: 'otis-mm-11',
      stemBefore: 'To keep dust and moisture out, the machine bearings are permanently',
      stemAfter: '.',
      answer: 'sealed',
      description: 'Tightly closed or covered to prevent air, water, or contaminants from entering.',
      plHint: 'uszczelniony'
    },
    {
      id: 'otis-mm-12',
      stemBefore: 'To prevent metal-to-metal contact, the steel cords are',
      stemAfter: '.',
      answer: 'coated',
      description: 'Covered with a protective layer to increase lifespan and reduce friction.',
      plHint: 'powlekany'
    }
  ],

  // ZADANIE 2 (dla Grupy B / treningu): PL -> EN z podanymi literami
  plToEnMasked: [
    {
      id: 'otis-pl-1',
      sentenceBefore: 'The elevator moves up and down inside the',
      sentenceAfter: ', which is built into the building.',
      pl: 'szybie windowym',
      answer: 'hoistway',
      explanation: 'OTIS PDF str. 3: hoistway = szyb windowy.'
    },
    {
      id: 'otis-pl-2',
      sentenceBefore: 'A smooth-surface crowned',
      sentenceAfter: 'improves ride comfort and reduces noise.',
      pl: 'koło cierne / krążek linowy',
      answer: 'sheave',
      explanation: 'OTIS PDF str. 3: sheave = koło cierne z rowkiem.'
    },
    {
      id: 'otis-pl-3',
      sentenceBefore: 'The Gen2™ system uses a coated',
      sentenceAfter: 'instead of round steel ropes.',
      pl: 'płaski pas',
      answer: 'flat belt',
      explanation: 'OTIS PDF str. 3–4: flat belt.'
    },
    {
      id: 'otis-pl-4',
      sentenceBefore: 'Unlike traditional cables, the belt contains',
      sentenceAfter: 'covered with a protective layer.',
      pl: 'linki stalowe',
      answer: 'steel cords',
      explanation: 'OTIS PDF str. 3: steel cords.'
    },
    {
      id: 'otis-pl-5',
      sentenceBefore: 'The',
      sentenceAfter: 'of the new belt allows it to last up to three times longer.',
      pl: 'trwałość',
      answer: 'durability',
      explanation: 'OTIS PDF str. 3: durability.'
    },
    {
      id: 'otis-pl-6',
      sentenceBefore: 'Regular',
      sentenceAfter: 'is necessary to ensure the elevator operates safely.',
      pl: 'konserwacja / serwisowanie',
      answer: 'maintenance',
      explanation: 'OTIS PDF str. 3: maintenance.'
    },
    {
      id: 'otis-pl-7',
      sentenceBefore: 'The flat, coated-steel belt totally',
      sentenceAfter: 'the metal-to-metal effect of older systems.',
      pl: 'eliminuje',
      answer: 'eliminates',
      explanation: 'Cambridge Ex 11b: eliminates = gets rid of.'
    },
    {
      id: 'otis-pl-8',
      sentenceBefore: 'This system is much quieter than',
      sentenceAfter: 'geared elevator machines.',
      pl: 'konwencjonalne / tradycyjne',
      answer: 'conventional',
      explanation: 'Cambridge Ex 11b: conventional = standard, usual.'
    },
    {
      id: 'otis-pl-9',
      sentenceBefore: 'Smooth sheaves and minimal moving parts',
      sentenceAfter: 'reduce mechanical wear.',
      pl: 'radykalnie / drastycznie',
      answer: 'dramatically',
      explanation: 'Cambridge p. 10 & Ex 12c: dramatically reduce wear/vibration.'
    },
    {
      id: 'otis-pl-10',
      sentenceBefore: 'The gearless machine with permanently',
      sentenceAfter: 'bearings requires no lubrication.',
      pl: 'uszczelnionymi',
      answer: 'sealed',
      explanation: 'Cambridge p. 10 & str. 3: permanently sealed bearings.'
    },
    {
      id: 'otis-pl-11',
      sentenceBefore: 'Neither the belt nor the gearless machine requires any',
      sentenceAfter: ', making it cleaner for the environment.',
      pl: 'smarowania',
      answer: 'lubrication',
      explanation: 'Cambridge p. 10: requires no lubrication.'
    },
    {
      id: 'otis-pl-12',
      sentenceBefore: 'The new profile is',
      sentenceAfter: 'lighter than the older design.',
      pl: 'znacznie / zauważalnie',
      answer: 'considerably',
      explanation: 'Cambridge Ex 12c #5: considerably lighter.'
    },
    {
      id: 'otis-pl-13',
      sentenceBefore: 'Trials suggest that the Gen2™ belt is',
      sentenceAfter: 'durable.',
      pl: 'wyjątkowo',
      answer: 'exceptionally',
      explanation: 'Cambridge Ex 12c #7: exceptionally durable.'
    },
    {
      id: 'otis-pl-14',
      sentenceBefore: 'The system delivers',
      sentenceAfter: 'ride comfort compared to rival units.',
      pl: 'wyższej klasy / lepszy',
      answer: 'superior',
      explanation: 'Cambridge Ex 11b: superior ride comfort.'
    },
    {
      id: 'otis-pl-15',
      sentenceBefore: 'Otis invented a groundbreaking',
      sentenceAfter: 'that prevented elevators from falling if the cable snapped.',
      pl: 'hamulec bezpieczeństwa',
      answer: 'safety brake',
      explanation: 'OTIS PDF str. 1–2: safety brake.'
    },
    {
      id: 'otis-pl-16',
      sentenceBefore: 'The new drive motor is more',
      sentenceAfter: ', allowing it to fit inside the elevator shaft.',
      pl: 'kompaktowy',
      answer: 'compact',
      explanation: 'OTIS PDF str. 3 Ex B #3: compact.'
    }
  ],

  // ZADANIE 5 (dla Grupy B / treningu): Word bank in context
  contextFill: [
    // Group: vocab (PDF str. 3 Ex B)
    {
      id: 'otis-cf-1',
      group: 'vocab',
      bankWord: 'flat belt',
      answer: 'flat belt',
      sentenceBefore: 'The',
      sentenceAfter: 'elevator system eliminates the need for conventional steel cables.',
      needsFormChange: false,
      explanation: 'OTIS str. 3 Ex B #1.'
    },
    {
      id: 'otis-cf-2',
      group: 'vocab',
      bankWord: 'sheave',
      answer: 'sheave',
      sentenceBefore: 'A smooth-surface',
      sentenceAfter: 'improves ride comfort and reduces noise.',
      needsFormChange: false,
      explanation: 'OTIS str. 3 Ex B #2.'
    },
    {
      id: 'otis-cf-3',
      group: 'vocab',
      bankWord: 'compact',
      answer: 'compact',
      sentenceBefore: 'The new energy-efficient machine is more',
      sentenceAfter: ', allowing it to fit inside the elevator shaft.',
      needsFormChange: false,
      explanation: 'OTIS str. 3 Ex B #3.'
    },
    {
      id: 'otis-cf-4',
      group: 'vocab',
      bankWord: 'coated',
      answer: 'coated',
      sentenceBefore: 'The metal components are',
      sentenceAfter: 'to reduce friction and extend their lifespan.',
      needsFormChange: false,
      explanation: 'OTIS str. 3 Ex B #4.'
    },
    {
      id: 'otis-cf-5',
      group: 'vocab',
      bankWord: 'hoistway',
      answer: 'hoistway',
      sentenceBefore: 'The elevator moves up and down inside the',
      sentenceAfter: ', which is built into the building.',
      needsFormChange: false,
      explanation: 'OTIS str. 3 Ex B #5.'
    },
    {
      id: 'otis-cf-6',
      group: 'vocab',
      bankWord: 'economical',
      answer: 'economical',
      sentenceBefore: 'The Gen2™ system is more',
      sentenceAfter: 'because it reduces energy consumption and operating costs.',
      needsFormChange: false,
      explanation: 'OTIS str. 3 Ex B #6.'
    },
    {
      id: 'otis-cf-7',
      group: 'vocab',
      bankWord: 'maintenance',
      answer: 'maintenance',
      sentenceBefore: 'Regular',
      sentenceAfter: 'is necessary to ensure the elevator operates safely and efficiently.',
      needsFormChange: false,
      explanation: 'OTIS str. 3 Ex B #7.'
    },
    {
      id: 'otis-cf-8',
      group: 'vocab',
      bankWord: 'steel cords',
      answer: 'steel cords',
      sentenceBefore: 'Unlike traditional cables, the Gen2™ system uses',
      sentenceAfter: 'coated with a protective layer for extra strength.',
      needsFormChange: false,
      explanation: 'OTIS str. 3 Ex B #8.'
    },
    {
      id: 'otis-cf-9',
      group: 'vocab',
      bankWord: 'durability',
      answer: 'durability',
      sentenceBefore: 'The',
      sentenceAfter: 'of the new belt allows it to last up to three times longer than steel cables.',
      needsFormChange: false,
      explanation: 'OTIS str. 3 Ex B #9.'
    },
    {
      id: 'otis-cf-10',
      group: 'vocab',
      bankWord: 'sealed',
      answer: 'sealed',
      sentenceBefore: 'The machine components are tightly',
      sentenceAfter: 'to prevent dust and moisture from causing damage.',
      needsFormChange: false,
      explanation: 'OTIS str. 3 Ex B #10.'
    },
    // Group: advantages (Cambridge Ex 11c & 12a)
    {
      id: 'otis-cf-11',
      group: 'advantages',
      bankWord: 'energy-efficient',
      answer: 'energy-efficient',
      accepted: ['energy efficient'],
      sentenceBefore: 'The highly',
      sentenceAfter: 'gearless machine uses a permanent-magnet synchronous motor.',
      needsFormChange: false,
      explanation: 'Cambridge Ex 11c (1).'
    },
    {
      id: 'otis-cf-12',
      group: 'advantages',
      bankWord: 'reduce',
      answer: 'reduces',
      sentenceBefore: 'The permanent-magnet motor',
      sentenceAfter: 'power consumption by as much as 50 percent.',
      needsFormChange: true,
      explanation: 'Cambridge Ex 11c (2): trzecia osoba liczby pojedynczej -> reduces.'
    },
    {
      id: 'otis-cf-13',
      group: 'advantages',
      bankWord: 'conventional',
      answer: 'conventional',
      sentenceBefore: 'Unlike visual inspections of',
      sentenceAfter: 'steel ropes, the Pulse™ system monitors belts automatically.',
      needsFormChange: false,
      explanation: 'Cambridge Ex 11c (6): conventional steel ropes.'
    },
    {
      id: 'otis-cf-14',
      group: 'advantages',
      bankWord: 'enhance',
      answer: 'enhance',
      sentenceBefore: 'To further',
      sentenceAfter: 'reliability and safety, Otis developed the Pulse™ monitoring system.',
      needsFormChange: false,
      explanation: 'Cambridge Ex 11c (5): to further enhance reliability.'
    },
    {
      id: 'otis-cf-15',
      group: 'advantages',
      bankWord: 'superior',
      answer: 'superior',
      sentenceBefore: 'With flat-belt technology, Otis has created a',
      sentenceAfter: 'system that is quiet, clean and economical.',
      needsFormChange: false,
      explanation: 'Cambridge Ex 11c (7): a superior system.'
    },
    {
      id: 'otis-cf-16',
      group: 'advantages',
      bankWord: 'eliminate',
      answer: 'eliminates',
      sentenceBefore: 'Fitting the compact motor inside the hoistway',
      sentenceAfter: 'the need for a separate machine room.',
      needsFormChange: true,
      explanation: 'Cambridge Ex 11c (8): eliminates the need for a machine room.'
    }
  ],

  extraBankWords: {
    vocab: ['lubrication', 'machine room', 'safety brake', 'vibration'],
    advantages: ['outdated', 'fragile', 'noisy', 'geared']
  },

  // BONUS: Kolokacje techniczne
  collocations: [
    { id: 'otis-col-1', left: 'flat', right: 'belt', pl: 'płaski pas' },
    { id: 'otis-col-2', left: 'steel', right: 'cords', pl: 'linki stalowe' },
    { id: 'otis-col-3', left: 'safety', right: 'brake', pl: 'hamulec bezpieczeństwa' },
    { id: 'otis-col-4', left: 'gearless', right: 'machine', pl: 'maszyna bezreduktorowa' },
    { id: 'otis-col-5', left: 'sealed', right: 'bearings', pl: 'uszczelnione łożyska' },
    { id: 'otis-col-6', left: 'crowned', right: 'sheave', pl: 'wypukłe koło cierne' },
    { id: 'otis-col-7', left: 'ride', right: 'comfort', pl: 'komfort jazdy' },
    { id: 'otis-col-8', left: 'power', right: 'consumption', pl: 'zużycie energii' },
    { id: 'otis-col-9', left: 'machine', right: 'room', pl: 'maszynownia' },
    { id: 'otis-col-10', left: 'operating', right: 'costs', pl: 'koszty eksploatacji' },
    { id: 'otis-col-11', left: 'visual', right: 'inspections', pl: 'kontrole wzrokowe' },
    { id: 'otis-col-12', left: 'dramatically', right: 'reduces', pl: 'radykalnie zmniejsza' },
    { id: 'otis-col-13', left: 'exceptionally', right: 'durable', pl: 'wyjątkowo trwały' },
    { id: 'otis-col-14', left: 'completely', right: 'unique', pl: 'całkowicie unikalny' }
  ],

  // SŁOWNICZEK I FISZKI
  glossary: [
    { en: 'flat belt', pl: 'płaski pas nośny', def: 'A 3 mm thick reinforced belt replacing traditional steel cables in Gen2™ elevators.', example: 'The Gen2™ flat belt lasts up to three times longer than steel cables.', category: 'Technologia Gen2™' },
    { en: 'sheave', pl: 'koło cierne / krążek linowy', def: 'A grooved wheel that guides and moves an elevator’s belt or rope.', example: 'A smooth-surface crowned machine sheave improves ride comfort.', category: 'Technologia Gen2™' },
    { en: 'hoistway', pl: 'szyb windowy', def: 'The vertical shaft where the elevator moves up and down.', example: 'The compact machine can be contained inside the hoistway.', category: 'Technologia Gen2™' },
    { en: 'coated', pl: 'powlekany', def: 'Covered with a protective layer to increase durability or reduce friction.', example: 'The steel cords are coated with polyurethane.', category: 'Technologia Gen2™' },
    { en: 'steel cords', pl: 'linki stalowe', def: 'Strong metal wires used for lifting and supporting heavy loads.', example: 'The Pulse™ system continuously monitors the belts’ steel cords.', category: 'Technologia Gen2™' },
    { en: 'compact', pl: 'kompaktowy', def: 'Small and space-saving, but still efficient.', example: 'The flexible belt enables a more compact machine.', category: 'Technologia Gen2™' },
    { en: 'economical', pl: 'ekonomiczny', def: 'Cost-effective; using less money or resources.', example: 'The Gen2™ system is clean, reliable and economical.', category: 'Technologia Gen2™' },
    { en: 'maintenance', pl: 'konserwacja / serwis', def: 'Keeping machines in good working condition through regular checks and repairs.', example: 'Pulse™ reports belt faults directly to maintenance personnel.', category: 'Technologia Gen2™' },
    { en: 'durability', pl: 'trwałość', def: 'The ability of a material or product to last a long time without wearing out.', example: 'Minimal moving parts increase durability and efficiency.', category: 'Technologia Gen2™' },
    { en: 'sealed', pl: 'uszczelniony', def: 'Tightly closed to prevent air, water or dust from entering.', example: 'Permanently sealed bearings require no lubrication.', category: 'Technologia Gen2™' },
    { en: 'lubrication', pl: 'smarowanie', def: 'Applying oil or grease to moving parts to cut friction.', example: 'Neither the belt nor the gearless machine requires lubrication.', category: 'Technologia Gen2™' },
    { en: 'wear', pl: 'zużycie (mechaniczne)', def: 'Gradual damage caused by friction and use.', example: 'Smooth crowned sheaves dramatically reduce wear.', category: 'Technologia Gen2™' },
    { en: 'conventional', pl: 'konwencjonalny, tradycyjny', def: 'Standard, usual.', example: 'It reduces power use by up to 50% over conventional geared machines.', category: 'Zalety techniczne' },
    { en: 'eliminates', pl: 'eliminuje', def: 'Gets rid of completely.', example: 'The coated belt totally eliminates the metal-to-metal effect.', category: 'Zalety techniczne' },
    { en: 'superior', pl: 'lepszy, wyższej klasy', def: 'Better than alternatives / the best.', example: 'The result is exceptionally quiet operation and superior ride comfort.', category: 'Zalety techniczne' },
    { en: 'energy-efficient', pl: 'energooszczędny', def: 'Has low energy consumption.', example: 'The energy-efficient motor cuts building operating costs.', category: 'Zalety techniczne' },
    { en: 'enhanced', pl: 'ulepszony', def: 'Improved compared with older models.', example: 'This enhanced technology frees up valuable space.', category: 'Zalety techniczne' },
    { en: 'reduces', pl: 'zmniejsza, redukuje', def: 'Decreases.', example: 'Gen2™ reduces building and system operating costs.', category: 'Zalety techniczne' },
    { en: 'entirely / totally', pl: 'całkowicie (synonimy: completely)', def: 'Synonyms of „completely” (e.g. entirely free from vibration, completely unique).', example: 'Machines like these can never be entirely free from vibration.', category: 'Przysłówki wzmacniające' },
    { en: 'considerably / dramatically', pl: 'znacznie / drastycznie (synonimy: significantly)', def: 'Synonyms of „significantly” (e.g. considerably lighter, dramatically reduces).', example: 'The new profile is considerably lighter than the old design.', category: 'Przysłówki wzmacniające' },
    { en: 'exceptionally / highly', pl: 'wyjątkowo / wysoce (synonimy: extremely)', def: 'Synonyms of „extremely” (e.g. exceptionally durable, highly efficient).', example: 'Trials suggest the design is exceptionally durable.', category: 'Przysłówki wzmacniające' },
    { en: 'safety brake', pl: 'hamulec bezpieczeństwa', def: 'Device demonstrated by Elisha Otis (1853/1854) that stops a lift if the cable snaps.', example: 'Otis’s safety brake built public confidence in elevators.', category: 'Historia OTIS' }
  ]
};
