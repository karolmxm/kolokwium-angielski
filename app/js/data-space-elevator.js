window.EXAM_DATA = window.EXAM_DATA || {};

window.EXAM_DATA.space = {
  id: 'space',
  name: 'Space Elevator – How Technology Works',
  shortName: 'Space Elevator',
  badgeClass: 'badge-space',
  sourcePdf: '22 X 2026 explaining how technology works_materiały dla studentów.pdf',
  summary:
    'Budowa windy kosmicznej, system kotwiczenia na morzu, napęd i zasilanie, czasowniki techniczne (ascend, descend, withstand, attach, support) oraz wyzwania inżynieryjne.',

  // ZADANIE 5: Wstaw podane wyrazy w kontekst (Bank słów + dystraktory)
  contextFill: [
    // Group: verbs (Space Elevator PDF p. 5 Ex 2 + p. 1 Ex 7a)
    {
      id: 'se-cf-1',
      group: 'verbs',
      bankWord: 'support',
      answer: 'support',
      sentenceBefore: 'The cable must be strong enough to',
      sentenceAfter: 'its own weight and the weight of the lift vehicles.',
      needsFormChange: false,
      explanation: 'Exercise 2 #1: support its own weight.'
    },
    {
      id: 'se-cf-2',
      group: 'verbs',
      bankWord: 'attach',
      answer: 'attach',
      sentenceBefore: 'Engineers need to',
      sentenceAfter: 'the cable securely to the offshore base station.',
      needsFormChange: false,
      explanation: 'Exercise 2 #2: attach the cable securely to...'
    },
    {
      id: 'se-cf-3',
      group: 'verbs',
      bankWord: 'ascend',
      answer: 'ascend',
      sentenceBefore: 'Lift vehicles will',
      sentenceAfter: 'the cable to reach higher altitudes.',
      needsFormChange: false,
      explanation: 'Exercise 2 #3: ascend = wspinać się / wznosić się.'
    },
    {
      id: 'se-cf-4',
      group: 'verbs',
      bankWord: 'descend',
      answer: 'descend',
      sentenceBefore: 'After delivering their payloads, the vehicles will',
      sentenceAfter: 'towards Earth.',
      needsFormChange: false,
      explanation: 'Exercise 2 #4: descend = zjeżdżać w dół / opadać.'
    },
    {
      id: 'se-cf-5',
      group: 'verbs',
      bankWord: 'control',
      answer: 'controlled',
      sentenceBefore: 'The entire system could be',
      sentenceAfter: 'remotely from a ground-based control centre.',
      needsFormChange: true,
      explanation: 'Exercise 2 #5: strona bierna „could be controlled remotely”.'
    },
    {
      id: 'se-cf-6',
      group: 'verbs',
      bankWord: 'reposition',
      answer: 'reposition',
      sentenceBefore: 'Powerful thrusters might be used to',
      sentenceAfter: 'the offshore platform during severe weather.',
      needsFormChange: false,
      explanation: 'Exercise 2 #6: reposition the offshore platform.'
    },
    {
      id: 'se-cf-7',
      group: 'verbs',
      bankWord: 'transport',
      answer: 'transport',
      sentenceBefore: 'The elevator could',
      sentenceAfter: 'satellites and other equipment into space.',
      needsFormChange: false,
      explanation: 'Exercise 2 #7: transport satellites into space.'
    },
    {
      id: 'se-cf-8',
      group: 'verbs',
      bankWord: 'withstand',
      answer: 'withstanding',
      sentenceBefore: 'Engineers must design a structure capable of',
      sentenceAfter: 'enormous wind loads.',
      needsFormChange: true,
      explanation: 'Exercise 2 #8: po „capable of” wymagana jest forma z końcówką -ing -> withstanding.'
    },
    {
      id: 'se-cf-9',
      group: 'verbs',
      bankWord: 'power',
      answer: 'power',
      sentenceBefore: 'An external energy source could',
      sentenceAfter: 'the lift vehicles.',
      needsFormChange: false,
      explanation: 'Exercise 2 #9: power the lift vehicles.'
    },
    {
      id: 'se-cf-10',
      group: 'verbs',
      bankWord: 'stabilise',
      answer: 'stabilise',
      accepted: ['stabilize'],
      sentenceBefore: 'Automated systems could help',
      sentenceAfter: 'the platform when cable tension changes.',
      needsFormChange: false,
      explanation: 'Exercise 2 #10: help stabilise (lub stabilize) the platform.'
    },
    {
      id: 'se-cf-11',
      group: 'verbs',
      bankWord: 'calculate',
      answer: 'calculate',
      sentenceBefore: 'The team must',
      sentenceAfter: 'the forces acting on the anchoring system before selecting suitable materials.',
      needsFormChange: false,
      explanation: 'Exercise 2 #11: calculate the forces.'
    },
    {
      id: 'se-cf-12',
      group: 'verbs',
      bankWord: 'connect',
      answer: 'connecting',
      sentenceBefore: 'The engineering challenge of',
      sentenceAfter: 'a satellite to Earth by cable is significant.',
      needsFormChange: true,
      explanation: 'Cambridge Ex 7a (1): po przyimku „of” -> connecting.'
    },
    {
      id: 'se-cf-13',
      group: 'verbs',
      bankWord: 'raise',
      answer: 'raised',
      sentenceBefore: 'How could climber vehicles be',
      sentenceAfter: 'into space up the cable?',
      needsFormChange: true,
      explanation: 'Cambridge Ex 7a (4): strona bierna „be raised”.'
    },
    {
      id: 'se-cf-14',
      group: 'verbs',
      bankWord: 'transmit',
      answer: 'transmit',
      sentenceBefore: 'One possible way round the weight problem is to',
      sentenceAfter: 'electricity wirelessly from the ground.',
      needsFormChange: false,
      explanation: 'Cambridge Ex 7a notes: transmit electricity wirelessly.'
    },
    // Group: dialogue (pp. 3–4 Dialogue technical phrases)
    {
      id: 'se-cf-15',
      group: 'dialogue',
      bankWord: 'automated mooring lines',
      answer: 'automated mooring lines',
      sentenceBefore: 'We could use a series of',
      sentenceAfter: 'with dynamic tension adjustments to hold the offshore base.',
      needsFormChange: false,
      explanation: 'Dialog str. 3–4: automated mooring lines.'
    },
    {
      id: 'se-cf-16',
      group: 'dialogue',
      bankWord: 'robotic tethers',
      answer: 'robotic tethers',
      sentenceBefore: 'We might install',
      sentenceAfter: 'that can be released or tightened based on the forces on the cable.',
      needsFormChange: false,
      explanation: 'Dialog str. 3–4: robotic tethers.'
    },
    {
      id: 'se-cf-17',
      group: 'dialogue',
      bankWord: 'traditional propellers',
      answer: 'traditional propellers',
      sentenceBefore: 'Because the cable is so heavy, I doubt',
      sentenceAfter: 'would generate enough thrust to move the base.',
      needsFormChange: false,
      explanation: 'Dialog str. 3–4: traditional propellers.'
    },
    {
      id: 'se-cf-18',
      group: 'dialogue',
      bankWord: 'maglev technology',
      answer: 'maglev technology',
      sentenceBefore: 'We could use magnetic propulsion, similar to',
      sentenceAfter: ', to reduce friction and help with movement.',
      needsFormChange: false,
      explanation: 'Dialog str. 3–4: similar to maglev technology.'
    },
    {
      id: 'se-cf-19',
      group: 'dialogue',
      bankWord: 'ocean currents and pressure',
      answer: 'ocean currents and pressure',
      sentenceBefore: 'A deep-water anchor would have to handle not only the cable’s weight but also',
      sentenceAfter: '.',
      needsFormChange: false,
      explanation: 'Dialog str. 3–4: ocean currents and pressure.'
    },
    {
      id: 'se-cf-20',
      group: 'dialogue',
      bankWord: 'stabilising pontoons',
      answer: 'stabilising pontoons',
      accepted: ['stabilizing pontoons', 'stabilising pontoons or arms', 'stabilizing pontoons or arms'],
      sentenceBefore: 'Engineers could combine a deep-water anchor with',
      sentenceAfter: 'to balance the tension on the offshore platform.',
      needsFormChange: false,
      explanation: 'Dialog str. 3–4: stabilising pontoons (or arms).'
    },
    {
      id: 'se-cf-21',
      group: 'dialogue',
      bankWord: 'solar or nuclear energy',
      answer: 'solar or nuclear energy',
      sentenceBefore: 'If we use an external power source like',
      sentenceAfter: ', we can combine it with energy storage for emergencies.',
      needsFormChange: false,
      explanation: 'Dialog str. 4: solar or nuclear energy.'
    },
    {
      id: 'se-cf-22',
      group: 'dialogue',
      bankWord: 'shipping lanes',
      answer: 'shipping lanes',
      sentenceBefore: 'Placing the base in deeper water farther offshore would reduce interruptions from busy',
      sentenceAfter: '.',
      needsFormChange: false,
      explanation: 'Dialog str. 3–4: fewer interruptions from shipping lanes.'
    },
    {
      id: 'se-cf-23',
      group: 'dialogue',
      bankWord: 'drilling into the ocean floor',
      answer: 'drilling into the ocean floor',
      sentenceBefore: 'Deep water would require a complex anchoring system such as',
      sentenceAfter: 'or creating an artificial island.',
      needsFormChange: false,
      explanation: 'Dialog str. 3–4: drilling into the ocean floor.'
    },
    {
      id: 'se-cf-24',
      group: 'dialogue',
      bankWord: 'tides and land interference',
      answer: 'tides and land interference',
      sentenceBefore: 'A shallow-water base near the coast would face environmental challenges like',
      sentenceAfter: '.',
      needsFormChange: false,
      explanation: 'Dialog str. 3–4: tides and land interference.'
    }
  ],

  extraBankWords: {
    verbs: ['orbit', 'launch', 'generate', 'tighten', 'release'],
    dialogue: ['artificial island', 'space debris', 'coastal weather', 'magnetic propulsion', 'wind loads']
  },

  // ZADANIE 6: Wyraz – Opis (Ex 1 p. 5 + Ex 6c p. 1 + kluczowe pojęcia)
  wordMatch: [
    {
      id: 'se-wm-1',
      term: 'Anchoring system',
      definition: 'A system used to hold a structure securely in position.',
      pl: 'system kotwiczenia'
    },
    {
      id: 'se-wm-2',
      term: 'Payload',
      definition: 'Equipment or cargo transported by a vehicle.',
      pl: 'ładunek użyteczny'
    },
    {
      id: 'se-wm-3',
      term: 'Propulsion',
      definition: 'The force that moves a vehicle or platform forward.',
      pl: 'napęd'
    },
    {
      id: 'se-wm-4',
      term: 'Geostationary orbit',
      definition: 'A type of orbit in which a satellite remains above the same point on Earth.',
      pl: 'orbita geostacjonarna'
    },
    {
      id: 'se-wm-5',
      term: 'Wind load',
      definition: 'Forces exerted on a structure by the wind.',
      pl: 'obciążenie wiatrem'
    },
    {
      id: 'se-wm-6',
      term: 'Thruster',
      definition: 'A device used to generate thrust and reposition a platform or spacecraft.',
      pl: 'silnik manewrowy'
    },
    {
      id: 'se-wm-7',
      term: 'Cable tension',
      definition: 'The amount of force pulling on a cable.',
      pl: 'naprężenie liny'
    },
    {
      id: 'se-wm-8',
      term: 'Offshore base station',
      definition: 'A platform located at sea that supports or controls equipment.',
      pl: 'morska stacja bazowa'
    },
    {
      id: 'se-wm-9',
      term: 'Repositioning',
      definition: 'The process of changing the position of a structure.',
      pl: 'zmiana położenia'
    },
    {
      id: 'se-wm-10',
      term: 'Active stabilisation',
      definition: 'A method of keeping a structure balanced and stable dynamically.',
      pl: 'aktywna stabilizacja'
    },
    {
      id: 'se-wm-11',
      term: 'Power supply',
      definition: 'A system that supplies energy to machinery.',
      pl: 'zasilanie'
    },
    {
      id: 'se-wm-12',
      term: 'Automated mooring lines',
      definition: 'Computer-controlled cables used to secure a floating platform.',
      pl: 'zautomatyzowane liny cumownicze'
    },
    {
      id: 'se-wm-13',
      term: 'Connecting',
      definition: 'Joining two parts or structures together.',
      pl: 'łączenie'
    },
    {
      id: 'se-wm-14',
      term: 'Raise',
      definition: 'Lift or make something go up.',
      pl: 'podnosić'
    },
    {
      id: 'se-wm-15',
      term: 'Transported',
      definition: 'Carried (objects or cargo) over a distance.',
      pl: 'transportowany'
    },
    {
      id: 'se-wm-16',
      term: 'Support',
      definition: 'Hold something firmly or bear its weight.',
      pl: 'podtrzymywać, utrzymywać ciężar'
    },
    {
      id: 'se-wm-17',
      term: 'Attached',
      definition: 'Fixed or fastened securely to another object.',
      pl: 'przymocowany'
    },
    {
      id: 'se-wm-18',
      term: 'Ascend',
      definition: 'Climb up toward a higher altitude.',
      pl: 'wznosić się'
    },
    {
      id: 'se-wm-19',
      term: 'Descend',
      definition: 'Climb down or move back toward Earth.',
      pl: 'opadać, zjeżdżać w dół'
    },
    {
      id: 'se-wm-20',
      term: 'Powered',
      definition: 'Provided with energy or moved by a force.',
      pl: 'zasilany, napędzany'
    },
    {
      id: 'se-wm-21',
      term: 'Controlled',
      definition: 'Driven or having movement directed (e.g. remotely).',
      pl: 'sterowany'
    },
    {
      id: 'se-wm-22',
      term: 'Counterweight',
      definition: 'A massive orbital station that keeps the tether taut using centrifugal force.',
      pl: 'przeciwwaga'
    },
    {
      id: 'se-wm-23',
      term: 'Carbon nanotubes',
      definition: 'An ultra-strong, lightweight composite material proposed for the space elevator tether.',
      pl: 'nanorurki węglowe'
    },
    {
      id: 'se-wm-24',
      term: 'Space debris',
      definition: 'Defunct objects and fragments orbiting Earth that pose a collision hazard.',
      pl: 'śmieci kosmiczne'
    }
  ],

  extraDistractorDescriptions: [
    'A grooved pulley wheel inside a conventional skyscraper hoistway.',
    'The removal of sand and mud from river bottoms to aid ship navigation.',
    'A handheld device providing civilian positioning accurate to 5 metres.',
    'A chemical lubricant sprayed onto steel cables every month.',
    'A slow-moving mass of ice studied by earth scientists.',
    'A radio signal used to map soil fertility across agricultural fields.'
  ],

  // ZADANIE 4 (dla Grupy B / treningu): ABCD (Ex 4 p. 6 + tekst i diagram)
  abcd: [
    {
      id: 'se-mc-1',
      question: 'A space elevator would use a cable to ______ payloads into orbit.',
      options: ['anchor', 'transport', 'stabilise', 'drill'],
      correctIndex: 1,
      explanation: 'Exercise 4 #1: transport payloads into orbit.'
    },
    {
      id: 'se-mc-2',
      question: 'The offshore base station must remain stable despite strong wind ______.',
      options: ['currents', 'tensions', 'loads', 'orbits'],
      correctIndex: 2,
      explanation: 'Exercise 4 #2: wind loads (obciążenie wiatrem).'
    },
    {
      id: 'se-mc-3',
      question: 'Engineers could use powerful ______ to move the base station.',
      options: ['payloads', 'tethers', 'satellites', 'thrusters'],
      correctIndex: 3,
      explanation: 'Exercise 4 #3: thrusters (silniki manewrowe).'
    },
    {
      id: 'se-mc-4',
      question: 'The cable must have an exceptionally high strength-to-______ ratio.',
      options: ['weight', 'altitude', 'energy', 'pressure'],
      correctIndex: 0,
      explanation: 'Exercise 4 #4: strength-to-weight ratio (stosunek wytrzymałości do masy).'
    },
    {
      id: 'se-mc-5',
      question: 'Automated mooring lines could be tightened or released to adjust cable ______.',
      options: ['altitude', 'tension', 'orbit', 'propulsion'],
      correctIndex: 1,
      explanation: 'Exercise 4 #5: cable tension (naprężenie liny).'
    },
    {
      id: 'se-mc-6',
      question: 'The base station could be moved to avoid dangerous weather or space ______.',
      options: ['equipment', 'currents', 'debris', 'pontoons'],
      correctIndex: 2,
      explanation: 'Exercise 4 #6: space debris (śmieci kosmiczne).'
    },
    {
      id: 'se-mc-7',
      question: 'One of the biggest challenges is providing a reliable ______ supply for the lift vehicles.',
      options: ['power', 'anchor', 'cable', 'wind'],
      correctIndex: 0,
      explanation: 'Exercise 4 #7: power supply (zasilanie).'
    },
    {
      id: 'se-mc-8',
      question: 'The engineering team is considering using ______ technology to reduce friction during movement.',
      options: ['drilling', 'mooring', 'tidal', 'maglev'],
      correctIndex: 3,
      explanation: 'Exercise 4 #8: maglev technology (lewitacja magnetyczna).'
    },
    {
      id: 'se-mc-9',
      question: 'An offshore station located in deep water may require a more complex ______ system.',
      options: ['payload', 'anchoring', 'satellite', 'transport'],
      correctIndex: 1,
      explanation: 'Exercise 4 #9: anchoring system (system kotwiczenia).'
    },
    {
      id: 'se-mc-10',
      question: 'The climber vehicle could be ______ remotely instead of carrying a human operator.',
      options: ['attached', 'descended', 'controlled', 'supported'],
      correctIndex: 2,
      explanation: 'Exercise 4 #10: controlled remotely.'
    },
    {
      id: 'se-mc-11',
      question: 'Approximately how high above Earth is geostationary orbit according to the article and diagram?',
      options: ['100 km', '2,000 km', '20,000 km', '35,790 km'],
      correctIndex: 3,
      explanation: 'Strona 1–2: orbita geostacjonarna znajduje się na wysokości ok. 35 786–35 790 km.'
    },
    {
      id: 'se-mc-12',
      question: 'Why is a self-contained energy source (fuel or batteries) problematic for climber vehicles?',
      options: [
        'It cannot operate near the equator.',
        'The heavy fuel or batteries add too much weight to power the vehicle.',
        'It causes ocean currents around the base.',
        'Batteries stop the counterweight from spinning.'
      ],
      correctIndex: 1,
      explanation: 'Cambridge Ex 7a notes: self-contained energy source problematic due to weight (heavy fuel or batteries).'
    },
    {
      id: 'se-mc-13',
      question: 'What keeps the space elevator tether taut from above?',
      options: [
        'Traditional propellers',
        'A massive counterweight station using centrifugal force',
        'Stabilising pontoons in shallow water',
        'Explosive rockets attached to the middle'
      ],
      correctIndex: 1,
      explanation: 'Diagram str. 2: Geostationary Station (Counterweight) keeps the tether taut using centrifugal force.'
    },
    {
      id: 'se-mc-14',
      question: 'Where should the base station ideally be located for maximum rotational speed?',
      options: ['Near the North Pole', 'Near Earth’s equator', 'On top of a glacier', 'In Low Earth Orbit'],
      correctIndex: 1,
      explanation: 'Diagram str. 2: Equatorial Base Station – located near Earth’s equator for maximum rotational speed.'
    },
    {
      id: 'se-mc-15',
      question: 'What is the main advantage of placing the offshore base station in deep water rather than shallow coastal water?',
      options: [
        'It is easier and cheaper to drill anchors.',
        'Greater stability and fewer interruptions from tides, coastal weather and shipping lanes.',
        'There are no ocean currents in deep water.',
        'Traditional propellers work better in deep water.'
      ],
      correctIndex: 1,
      explanation: 'Dialog str. 3: głęboka woda zapewnia większą stabilność i mniej zakłóceń (pływy, szlaki żeglugowe, wybrzeże).'
    },
    {
      id: 'se-mc-16',
      question: 'In 1979, who popularized the space elevator concept in the novel „The Fountains of Paradise”?',
      options: ['Elisha Otis', 'Arthur C. Clarke', 'Isaac Newton', 'James Watt'],
      correctIndex: 1,
      explanation: 'Strona 1 (Space elevators: preparing for takeoff): Arthur C. Clarke, 1979.'
    },
    {
      id: 'se-mc-17',
      question: 'According to the diagram, what is the Kármán line (100 km)?',
      options: [
        'The orbit of the International Space Station',
        'The edge of space',
        'The location of geostationary satellites',
        'The maximum depth of the ocean floor'
      ],
      correctIndex: 1,
      explanation: 'Diagram str. 2: 100 km – Kármán line (edge of space).'
    },
    {
      id: 'se-mc-18',
      question: 'Which phrase correctly completes: „The structure must ______ enormous wind loads.”?',
      options: ['ascend', 'withstand', 'descend', 'launch'],
      correctIndex: 1,
      explanation: 'Słowniczek str. 12: „The structure must withstand...” (Konstrukcja musi wytrzymywać...).'
    },
    {
      id: 'se-mc-19',
      question: 'Which phrase correctly completes: „The system must be capable ______ operating unmanned.”?',
      options: ['to', 'for', 'of', 'with'],
      correctIndex: 2,
      explanation: 'Słowniczek str. 12 & Ex 2 #8: capable of + -ing.'
    },
    {
      id: 'se-mc-20',
      question: 'What material is highlighted on the diagram as ultra-strong and lightweight for the tether?',
      options: ['Conventional steel ropes', 'Carbon nanotube composite', 'Solid bedrock', 'Polyurethane flat belts'],
      correctIndex: 1,
      explanation: 'Diagram str. 2 & Słowniczek str. 10: carbon nanotubes (nanorurki węglowe).'
    }
  ],

  // ZADANIE 1 (dla Grupy B / treningu): Masked completion + match with 4 distractors
  maskedMatch: [
    {
      id: 'se-mm-1',
      stemBefore: 'To hold the floating offshore base securely in position, engineers need a robust',
      stemAfter: '.',
      answer: 'anchoring system',
      description: 'A system used to hold a structure securely in position.',
      plHint: 'system kotwiczenia'
    },
    {
      id: 'se-mm-2',
      stemBefore: 'Satellites and station supplies carried up the tether are examples of a',
      stemAfter: '.',
      answer: 'payload',
      description: 'Equipment or cargo transported by a vehicle.',
      plHint: 'ładunek użyteczny'
    },
    {
      id: 'se-mm-3',
      stemBefore: 'The upper end of the tether is fixed to a satellite in',
      stemAfter: '.',
      answer: 'geostationary orbit',
      description: 'A type of orbit in which a satellite remains above the same point on Earth.',
      plHint: 'orbita geostacjonarna'
    },
    {
      id: 'se-mm-4',
      stemBefore: 'Because the cable acts like a massive sail, engineers must calculate the',
      stemAfter: '.',
      answer: 'wind load',
      description: 'Forces exerted on a structure by the wind.',
      plHint: 'obciążenie wiatrem'
    },
    {
      id: 'se-mm-5',
      stemBefore: 'To move an offshore platform out of a storm’s path, engineers install a powerful',
      stemAfter: '.',
      answer: 'thruster',
      description: 'A device used to generate thrust and manoeuvre a platform.',
      plHint: 'silnik manewrowy'
    },
    {
      id: 'se-mm-6',
      stemBefore: 'Robotic tethers can be tightened or released to control',
      stemAfter: '.',
      answer: 'cable tension',
      description: 'The amount of force pulling on a cable.',
      plHint: 'naprężenie liny'
    },
    {
      id: 'se-mm-7',
      stemBefore: 'Launching climbers from the ocean requires building an',
      stemAfter: '.',
      answer: 'offshore base station',
      description: 'A platform located at sea that supports or controls equipment.',
      plHint: 'morska stacja bazowa'
    },
    {
      id: 'se-mm-8',
      stemBefore: 'Keeping the platform balanced dynamically in rough seas requires',
      stemAfter: '.',
      answer: 'active stabilisation',
      accepted: ['active stabilization'],
      description: 'A method of keeping a structure balanced and stable.',
      plHint: 'aktywna stabilizacja'
    },
    {
      id: 'se-mm-9',
      stemBefore: 'To secure a floating platform automatically, engineers propose',
      stemAfter: '.',
      answer: 'automated mooring lines',
      description: 'Computer-controlled cables used to secure a floating platform.',
      plHint: 'zautomatyzowane liny cumownicze'
    },
    {
      id: 'se-mm-10',
      stemBefore: 'Keeping the 35,786 km tether taut requires a massive orbital',
      stemAfter: '.',
      answer: 'counterweight',
      description: 'A heavy mass at the top end of the tether using centrifugal force to maintain tension.',
      plHint: 'przeciwwaga'
    },
    {
      id: 'se-mm-11',
      stemBefore: 'Moving the entire base away from storms is known as',
      stemAfter: '.',
      answer: 'repositioning',
      description: 'The process of changing the position of a structure.',
      plHint: 'zmiana położenia'
    },
    {
      id: 'se-mm-12',
      stemBefore: 'Solar or nuclear generators could serve as the main',
      stemAfter: '.',
      answer: 'power supply',
      description: 'A system that supplies energy to machinery.',
      plHint: 'zasilanie'
    }
  ],

  // ZADANIE 2 (dla Grupy B / treningu): PL -> EN ze słowniczka str. 10–12
  plToEnMasked: [
    {
      id: 'se-pl-1',
      sentenceBefore: 'The cable stretches 35,790 km up to',
      sentenceAfter: '.',
      pl: 'orbity geostacjonarnej',
      answer: 'geostationary orbit',
      explanation: 'Słowniczek str. 10: geostationary orbit.'
    },
    {
      id: 'se-pl-2',
      sentenceBefore: 'The tether material must have a phenomenal',
      sentenceAfter: '.',
      pl: 'stosunek wytrzymałości do masy',
      answer: 'strength-to-weight ratio',
      accepted: ['strength to weight ratio'],
      explanation: 'Słowniczek str. 10 & Ex 4: strength-to-weight ratio.'
    },
    {
      id: 'se-pl-3',
      sentenceBefore: 'Engineers propose making the lightweight tether from',
      sentenceAfter: '.',
      pl: 'nanorurek węglowych',
      answer: 'carbon nanotubes',
      explanation: 'Słowniczek str. 10: carbon nanotubes.'
    },
    {
      id: 'se-pl-4',
      sentenceBefore: 'Satellites and astronauts are examples of a',
      sentenceAfter: 'carried into space.',
      pl: 'ładunku użytecznego',
      answer: 'payload',
      explanation: 'Słowniczek str. 10: payload.'
    },
    {
      id: 'se-pl-5',
      sentenceBefore: 'The orbital station acts as a',
      sentenceAfter: 'keeping the cable taut.',
      pl: 'przeciwwaga',
      answer: 'counterweight',
      explanation: 'Słowniczek str. 10 & Diagram str. 2: counterweight.'
    },
    {
      id: 'se-pl-6',
      sentenceBefore: 'The base station may need to move to avoid severe weather or',
      sentenceAfter: '.',
      pl: 'śmieci kosmicznych',
      answer: 'space debris',
      explanation: 'Słowniczek str. 11 & Ex 4: space debris.'
    },
    {
      id: 'se-pl-7',
      sentenceBefore: 'The structure must be strong enough to',
      sentenceAfter: 'enormous wind loads.',
      pl: 'wytrzymywać (obciążenia)',
      answer: 'withstand',
      explanation: 'Słowniczek str. 11–12: withstand.'
    },
    {
      id: 'se-pl-8',
      sentenceBefore: 'Solar power would only allow the climber vehicle to',
      sentenceAfter: 'slowly.',
      pl: 'wznosić się',
      answer: 'ascend',
      explanation: 'Słowniczek str. 11: ascend.'
    },
    {
      id: 'se-pl-9',
      sentenceBefore: 'After reaching orbit and unloading cargo, the vehicle will',
      sentenceAfter: 'back down the cable.',
      pl: 'opadać / zjeżdżać w dół',
      answer: 'descend',
      explanation: 'Słowniczek str. 11: descend.'
    },
    {
      id: 'se-pl-10',
      sentenceBefore: 'The platform could use',
      sentenceAfter: 'to adjust tension automatically.',
      pl: 'zautomatyzowanych lin cumowniczych',
      answer: 'automated mooring lines',
      explanation: 'Słowniczek str. 10: automated mooring lines.'
    },
    {
      id: 'se-pl-11',
      sentenceBefore: 'Powerful',
      sentenceAfter: 'could generate enough force to reposition the offshore base.',
      pl: 'silniki manewrowe',
      answer: 'thrusters',
      explanation: 'Słowniczek str. 10: thruster / thrusters.'
    },
    {
      id: 'se-pl-12',
      sentenceBefore: 'Engineers must evaluate the',
      sentenceAfter: 'of the space elevator concept before construction.',
      pl: 'wykonalność techniczną',
      answer: 'technical feasibility',
      explanation: 'Słowniczek str. 11: technical feasibility.'
    },
    {
      id: 'se-pl-13',
      sentenceBefore: 'Excessive cable tension during a storm could cause serious',
      sentenceAfter: '.',
      pl: 'uszkodzenie konstrukcji',
      answer: 'structural damage',
      explanation: 'Słowniczek str. 11: structural damage.'
    },
    {
      id: 'se-pl-14',
      sentenceBefore: 'A deep-water location reduces disturbances from busy',
      sentenceAfter: '.',
      pl: 'szlaków żeglugowych',
      answer: 'shipping lanes',
      explanation: 'Słowniczek str. 10: shipping lanes.'
    },
    {
      id: 'se-pl-15',
      sentenceBefore: 'Magnetic propulsion similar to',
      sentenceAfter: 'could reduce friction during movement.',
      pl: 'technologii lewitacji magnetycznej',
      answer: 'maglev technology',
      explanation: 'Słowniczek str. 10: maglev technology.'
    },
    {
      id: 'se-pl-16',
      sentenceBefore: 'Because of the huge cable weight,',
      sentenceAfter: 'would not be strong enough to move the platform.',
      pl: 'tradycyjne śruby napędowe',
      answer: 'traditional propellers',
      explanation: 'Słowniczek str. 10 & Dialog str. 3: traditional propellers.'
    },
    {
      id: 'se-pl-17',
      sentenceBefore: 'Lift vehicles could be',
      sentenceAfter: 'from a ground-based control centre.',
      pl: 'sterowane zdalnie',
      answer: 'remotely controlled',
      accepted: ['controlled remotely'],
      explanation: 'Słowniczek str. 10: remotely controlled.'
    },
    {
      id: 'se-pl-18',
      sentenceBefore: 'A heavy',
      sentenceAfter: 'like batteries or rocket fuel is problematic due to weight.',
      pl: 'niezależne źródło energii',
      answer: 'self-contained energy source',
      accepted: ['self contained energy source'],
      explanation: 'Słowniczek str. 10 & Ex 7a: self-contained energy source.'
    }
  ],

  // BONUS: Kolokacje techniczne (Exercise 3 p. 6 + ekstra)
  collocations: [
    { id: 'se-col-1', left: 'geostationary', right: 'orbit', pl: 'orbita geostacjonarna' },
    { id: 'se-col-2', left: 'offshore', right: 'station', pl: 'stacja morska' },
    { id: 'se-col-3', left: 'propulsion', right: 'system', pl: 'układ napędowy' },
    { id: 'se-col-4', left: 'wind', right: 'loads', pl: 'obciążenia wiatrem' },
    { id: 'se-col-5', left: 'external power', right: 'source', pl: 'zewnętrzne źródło zasilania' },
    { id: 'se-col-6', left: 'automated mooring', right: 'lines', pl: 'zautomatyzowane liny cumownicze' },
    { id: 'se-col-7', left: 'anchoring', right: 'system', pl: 'system kotwiczenia' },
    { id: 'se-col-8', left: 'magnetic', right: 'propulsion', pl: 'napęd magnetyczny' },
    { id: 'se-col-9', left: 'cable', right: 'tension', pl: 'naprężenie liny' },
    { id: 'se-col-10', left: 'robotic', right: 'cables', pl: 'robotyczne liny' },
    { id: 'se-col-11', left: 'solar', right: 'energy', pl: 'energia słoneczna' },
    { id: 'se-col-12', left: 'stabilising', right: 'pontoons', pl: 'pontony stabilizujące' },
    { id: 'se-col-13', left: 'strength-to-weight', right: 'ratio', pl: 'stosunek wytrzymałości do masy' },
    { id: 'se-col-14', left: 'space', right: 'debris', pl: 'śmieci kosmiczne' },
    { id: 'se-col-15', left: 'carbon', right: 'nanotubes', pl: 'nanorurki węglowe' },
    { id: 'se-col-16', left: 'structural', right: 'integrity', pl: 'integralność konstrukcji' }
  ],

  // SŁOWNICZEK I FISZKI (str. 10–12)
  glossary: [
    { en: 'space elevator', pl: 'winda kosmiczna', def: 'A theoretical system using a tether from Earth to orbit to raise payloads.', example: 'A space elevator could transport satellites without explosive rockets.', category: 'Budowa i działanie' },
    { en: 'cable / tether', pl: 'lina, kabel nośny', def: 'Ultra-strong lightweight line stretching from the equator to geostationary orbit.', example: 'The tether must support its own weight and a heavy load.', category: 'Budowa i działanie' },
    { en: 'climber vehicle', pl: 'pojazd wspinający się po linie', def: 'Lift vehicle ascending and descending the tether at 100–300 km/h.', example: 'Climber vehicles could be powered by electromagnetic force.', category: 'Budowa i działanie' },
    { en: 'geostationary orbit', pl: 'orbita geostacjonarna', def: 'Orbit at ~35,790 km where a satellite stays above the same point on Earth.', example: 'One end of the cable is attached to a satellite in geostationary orbit.', category: 'Budowa i działanie' },
    { en: 'payload', pl: 'ładunek użyteczny', def: 'Equipment, satellites, supplies or cargo transported by a vehicle.', example: 'After delivering their payloads, vehicles descend towards Earth.', category: 'Budowa i działanie' },
    { en: 'strength-to-weight ratio', pl: 'stosunek wytrzymałości do masy', def: 'Measure of how strong a material is relative to its mass.', example: 'The cable needs a phenomenal strength-to-weight ratio.', category: 'Budowa i działanie' },
    { en: 'carbon nanotubes', pl: 'nanorurki węglowe', def: 'Microscopic carbon structures with extreme tensile strength and low weight.', example: 'Carbon nanotubes are a leading candidate material for the tether.', category: 'Budowa i działanie' },
    { en: 'counterweight', pl: 'przeciwwaga', def: 'Massive orbital station keeping the tether taut via centrifugal force.', example: 'The counterweight rotates with Earth to keep the cable stretched.', category: 'Budowa i działanie' },
    { en: 'self-contained energy source', pl: 'niezależne źródło energii', def: 'On-board fuel or batteries carried inside the vehicle itself.', example: 'A self-contained energy source is problematic due to weight.', category: 'Budowa i działanie' },
    { en: 'anchoring system', pl: 'system kotwiczenia', def: 'System used to hold an offshore base station securely in position.', example: 'Deep water requires a much more complex anchoring system.', category: 'System mocowania' },
    { en: 'offshore base station', pl: 'morska stacja bazowa', def: 'Floating sea platform supporting and controlling the lower end of the cable.', example: 'An offshore base station can be repositioned away from storms.', category: 'System mocowania' },
    { en: 'automated mooring lines', pl: 'zautomatyzowane liny cumownicze', def: 'Computer-controlled cables securing a floating platform with dynamic tension.', example: 'Automated mooring lines tighten or release based on forces on the cable.', category: 'System mocowania' },
    { en: 'robotic tethers', pl: 'robotyczne liny mocujące', def: 'Actively adjusted securing cables responding to ocean and wind forces.', example: 'Robotic tethers help hold the platform steady.', category: 'System mocowania' },
    { en: 'cable tension', pl: 'naprężenie liny', def: 'The amount of pulling force acting along a cable.', example: 'Automated systems stabilise the platform when cable tension changes.', category: 'System mocowania' },
    { en: 'wind load', pl: 'obciążenie wiatrem', def: 'Forces exerted on a structure by strong winds.', example: 'The structure must be capable of withstanding enormous wind loads.', category: 'System mocowania' },
    { en: 'stabilising pontoons', pl: 'pontony stabilizujące', def: 'Floating support arms balancing tension on a marine platform.', example: 'A deep-water anchor could be combined with stabilising pontoons.', category: 'System mocowania' },
    { en: 'active stabilisation system', pl: 'aktywny system stabilizacji', def: 'Automated mechanism keeping a structure balanced in real time.', example: 'We could integrate an active stabilisation system to counter waves.', category: 'System mocowania' },
    { en: 'shipping lanes', pl: 'szlaki żeglugowe', def: 'Regular maritime routes used by commercial ships.', example: 'Deep water reduces interruptions from busy shipping lanes.', category: 'System mocowania' },
    { en: 'tides', pl: 'pływy morskie', def: 'Periodic rise and fall of sea levels.', example: 'Shallow coastal bases face challenges from tides and land interference.', category: 'System mocowania' },
    { en: 'propulsion', pl: 'napęd', def: 'The force that moves a vehicle or platform forward.', example: 'Magnetic propulsion could reduce friction under heavy cable loads.', category: 'Napęd i zasilanie' },
    { en: 'thruster', pl: 'silnik manewrowy', def: 'A device used to generate thrust for repositioning.', example: 'Powerful thrusters could reposition the offshore platform.', category: 'Napęd i zasilanie' },
    { en: 'maglev technology', pl: 'technologia lewitacji magnetycznej', def: 'Magnetic levitation used to reduce friction during movement.', example: 'The team is considering maglev technology to improve efficiency.', category: 'Napęd i zasilanie' },
    { en: 'traditional propellers', pl: 'tradycyjne śruby napędowe', def: 'Conventional marine blades providing propulsion.', example: 'Traditional propellers would not cut it under the weight of the cable.', category: 'Napęd i zasilanie' },
    { en: 'power supply', pl: 'zasilanie', def: 'A system providing electrical energy to machinery.', example: 'A reliable power supply is essential for climber vehicles.', category: 'Napęd i zasilanie' },
    { en: 'ascend', pl: 'wznosić się', def: 'Climb up to higher altitudes.', example: 'Lift vehicles will ascend the cable into orbit.', category: 'Czasowniki techniczne' },
    { en: 'descend', pl: 'opadać, zjeżdżać w dół', def: 'Climb down back towards Earth.', example: 'After delivering payloads, climbers descend the cable.', category: 'Czasowniki techniczne' },
    { en: 'withstand', pl: 'wytrzymywać, znosić obciążenia', def: 'Resist extreme forces without failing.', example: 'The structure must be capable of withstanding enormous wind loads.', category: 'Czasowniki techniczne' },
    { en: 'support', pl: 'podtrzymywać, utrzymywać ciężar', def: 'Hold something firmly and bear its weight.', example: 'The cable must support its own weight and a heavy load.', category: 'Czasowniki techniczne' },
    { en: 'attach', pl: 'mocować, przytwierdzać', def: 'Fix or fasten securely to something.', example: 'Engineers attach the cable securely to the base station.', category: 'Czasowniki techniczne' },
    { en: 'reposition', pl: 'zmieniać położenie', def: 'Move a platform or structure to a new safer position.', example: 'Thrusters can reposition the platform during severe weather.', category: 'Czasowniki techniczne' },
    { en: 'space debris', pl: 'śmieci kosmiczne', def: 'Orbiting junk and fragments that could strike the tether.', example: 'A mobile base station can move to avoid space debris.', category: 'Problemy techniczne' },
    { en: 'technical feasibility', pl: 'wykonalność techniczna', def: 'Whether an engineering concept can realistically be built.', example: 'Engineers still investigate the technical feasibility of space elevators.', category: 'Problemy techniczne' },
    { en: 'structural damage', pl: 'uszkodzenie konstrukcji', def: 'Physical harm weakening a structure’s integrity.', example: 'Reducing cable tension helps prevent structural damage.', category: 'Problemy techniczne' }
  ]
};
