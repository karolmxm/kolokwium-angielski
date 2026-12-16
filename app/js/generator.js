(function () {
  'use strict';

  // --- Seeded PRNG (Mulberry32) ---
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function createRng(seedStr) {
    let a = hashSeed(String(seedStr));
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(array, rng) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function randomCode(prefix) {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `${prefix}-${num}`;
  }

  // --- UK/US & punctuation normalization ---
  const SPELLING_MAP = [
    [/\bstabilize\b/g, 'stabilise'],
    [/\bstabilizing\b/g, 'stabilising'],
    [/\bstabilized\b/g, 'stabilised'],
    [/\bstabilization\b/g, 'stabilisation'],
    [/\bmaximize\b/g, 'maximise'],
    [/\bmaximizing\b/g, 'maximising'],
    [/\butilize\b/g, 'utilise'],
    [/\butilizes\b/g, 'utilises'],
    [/\butilizing\b/g, 'utilising'],
    [/\bharbor\b/g, 'harbour'],
    [/\bharbors\b/g, 'harbours'],
    [/\bmeter\b/g, 'metre'],
    [/\bmeters\b/g, 'metres'],
    [/\bcentimeter\b/g, 'centimetre'],
    [/\bcentimeters\b/g, 'centimetres'],
    [/\bdefense\b/g, 'defence'],
    [/\bcenter\b/g, 'centre'],
    [/\brevolutionized\b/g, 'revolutionised'],
    [/\bminimize\b/g, 'minimise'],
    [/\boptimize\b/g, 'optimise']
  ];

  function normalizeText(str) {
    if (!str) return '';
    let s = String(str)
      .toLowerCase()
      .trim()
      .replace(/[’‘`]/g, "'")
      .replace(/[–—]/g, '-')
      .replace(/\s+/g, ' ');
    for (const [pattern, replacement] of SPELLING_MAP) {
      s = s.replace(pattern, replacement);
    }
    return s;
  }

  function normalizeLoose(str) {
    return normalizeText(str)
      .replace(/-/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function isTextAnswerCorrect(userInput, canonical, acceptedList) {
    const normUser = normalizeText(userInput);
    if (!normUser) return false;
    const looseUser = normalizeLoose(userInput);

    const targets = [canonical].concat(acceptedList || []);
    return targets.some((t) => {
      return normalizeText(t) === normUser || normalizeLoose(t) === looseUser;
    });
  }

  // --- Smart Letter Masking ---
  // Returns array of { char, revealed, isAlpha }
  function createLetterMask(answer, rng, difficulty) {
    // difficulty: 'easy' (~48% shown), 'standard' (~38% shown), 'hard' (~26% shown)
    const ratio = difficulty === 'easy' ? 0.48 : difficulty === 'hard' ? 0.26 : 0.38;
    const tokens = [];
    // Split into words and separators while preserving exact characters
    const parts = answer.split(/(\s+|-)/);

    for (const part of parts) {
      if (!part) continue;
      if (/^(\s+|-)$/.test(part)) {
        for (const ch of part) {
          tokens.push({ char: ch, revealed: true, isAlpha: false });
        }
        continue;
      }

      const chars = Array.from(part);
      const alphaIndices = [];
      chars.forEach((ch, idx) => {
        if (/[a-zA-Z]/.test(ch)) alphaIndices.push(idx);
      });

      const revealedSet = new Set();
      const len = alphaIndices.length;

      if (len === 1) {
        revealedSet.add(alphaIndices[0]);
      } else if (len === 2) {
        revealedSet.add(alphaIndices[0]);
      } else if (len === 3) {
        revealedSet.add(alphaIndices[0]);
        if (difficulty === 'easy') {
          revealedSet.add(alphaIndices[2]);
        }
      } else if (len === 4) {
        revealedSet.add(alphaIndices[0]);
        const pick = rng() < 0.5 ? alphaIndices[2] : alphaIndices[3];
        revealedSet.add(pick);
      } else if (len >= 5) {
        revealedSet.add(alphaIndices[0]);
        const targetCount = Math.max(2, Math.min(len - 2, Math.round(len * ratio)));
        // Candidate indices (exclude index 0)
        const candidates = alphaIndices.slice(1);
        // Spread picks so we avoid long uncovered stretches and avoid 3 in a row
        const shuffledCandidates = shuffle(candidates, rng);

        // First pass: prefer non-adjacent to already revealed
        for (const idx of shuffledCandidates) {
          if (revealedSet.size >= targetCount) break;
          const prevRev = revealedSet.has(idx - 1);
          const nextRev = revealedSet.has(idx + 1);
          if (!prevRev && !nextRev) {
            revealedSet.add(idx);
          }
        }
        // Second pass if still short: allow single adjacency, avoid triple
        for (const idx of shuffledCandidates) {
          if (revealedSet.size >= targetCount) break;
          if (revealedSet.has(idx)) continue;
          const tripleBefore = revealedSet.has(idx - 1) && revealedSet.has(idx - 2);
          const tripleAfter = revealedSet.has(idx + 1) && revealedSet.has(idx + 2);
          const bridge = revealedSet.has(idx - 1) && revealedSet.has(idx + 1);
          if (!tripleBefore && !tripleAfter && !bridge) {
            revealedSet.add(idx);
          }
        }
        // Guarantee at least 2 hidden letters
        while (revealedSet.size > len - 2) {
          const removable = Array.from(revealedSet).filter((i) => i !== alphaIndices[0]);
          if (!removable.length) break;
          revealedSet.delete(removable[removable.length - 1]);
        }
      }

      chars.forEach((ch, idx) => {
        const isAlpha = /[a-zA-Z]/.test(ch);
        tokens.push({
          char: ch,
          revealed: !isAlpha || revealedSet.has(idx),
          isAlpha
        });
      });
    }

    return tokens;
  }

  function maskTokensToPlainText(tokens) {
    return tokens.map((t) => (t.revealed ? t.char : '_')).join(' ');
  }

  // --- Weighted selection prioritizing unseen & mistake items ---
  function pickItems(pool, count, rng, options) {
    const opts = options || {};
    const mistakes = new Set(opts.mistakeIds || []);
    const recent = new Set(opts.recentIds || []);
    const prioritizeMistakes = Boolean(opts.prioritizeMistakes);

    if (pool.length <= count) {
      return shuffle(pool, rng);
    }

    const bucketMistakes = [];
    const bucketFresh = [];
    const bucketRecent = [];

    for (const item of pool) {
      if (prioritizeMistakes && mistakes.has(item.id)) {
        bucketMistakes.push(item);
      } else if (!recent.has(item.id)) {
        bucketFresh.push(item);
      } else {
        bucketRecent.push(item);
      }
    }

    const ordered = []
      .concat(shuffle(bucketMistakes, rng))
      .concat(shuffle(bucketFresh, rng))
      .concat(shuffle(bucketRecent, rng));

    return ordered.slice(0, count);
  }

  // --- Task Builders ---
  const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWX'.split('');

  const TASK_META = {
    maskedMatch: {
      titlePl: 'Dokończ zdanie (podane znaki) i dopasuj opis',
      shortLabel: 'Znaki + Opis (+4 błędne)',
      instructionPl:
        'Uzupełnij brakujące litery w każdym zdaniu, a następnie wybierz pasujący opis z listy (uwaga: 4 opisy są dodatkowe i błędne).'
    },
    plToEnMasked: {
      titlePl: 'Tłumaczenie PL → EN w kontekście (podane znaki)',
      shortLabel: 'PL → EN ze znakami',
      instructionPl:
        'Przetłumacz podane polskie wyrażenia na język angielski, korzystając z kontekstu zdania i podanych liter.'
    },
    wordMatch: {
      titlePl: 'Dopasuj wyraz do opisu (Wyraz – Opis)',
      shortLabel: 'Wyraz – Opis',
      instructionPl:
        'Połącz każdy termin techniczny z jego poprawną definicją w języku angielskim.'
    },
    abcd: {
      titlePl: 'Test jednokrotnego wyboru (ABCD)',
      shortLabel: 'Test ABCD',
      instructionPl:
        'Wybierz jedną poprawną odpowiedź (A, B, C lub D) pasującą do zdania lub pytania.'
    },
    contextFill: {
      titlePl: 'Wstaw podane wyrazy w kontekst (Bank słów)',
      shortLabel: 'Wyrazy w kontekst',
      instructionPl:
        'Uzupełnij luki w zdaniach wyrazami z banku słów. Kilka wyrazów jest dodatkowych (nieużywanych). W razie potrzeby dostosuj formę gramatyczną.'
    },
    collocations: {
      titlePl: 'Kolokacje techniczne (Połącz pary)',
      shortLabel: 'Kolokacje techniczne',
      instructionPl:
        'Połącz wyrazy z lewej kolumny z odpowiednimi słowami z prawej kolumny, aby utworzyć poprawne wyrażenia techniczne.'
    }
  };

  function buildMaskedMatchTask(topicData, count, rng, opts) {
    const distractorCount = opts.distractors != null ? opts.distractors : 4;
    const chosen = pickItems(topicData.maskedMatch, count, rng, opts);
    const chosenIds = new Set(chosen.map((c) => c.id));
    const chosenDescs = new Set(chosen.map((c) => c.description));

    // Build distractor pool from unused items' descriptions + extraDistractorDescriptions
    const unusedRealDescs = topicData.maskedMatch
      .filter((item) => !chosenIds.has(item.id) && !chosenDescs.has(item.description))
      .map((item) => ({
        text: item.description,
        isDistractor: true,
        sourceTerm: item.answer
      }));

    const dedicatedDistractors = (topicData.extraDistractorDescriptions || []).map((txt) => ({
      text: txt,
      isDistractor: true,
      sourceTerm: null
    }));

    // Mix realistic unused real descriptions (up to 2) + dedicated wrong ones for realistic difficulty
    const realPickCount = Math.min(2, unusedRealDescs.length, distractorCount);
    const pickedDistractors = shuffle(unusedRealDescs, rng)
      .slice(0, realPickCount)
      .concat(shuffle(dedicatedDistractors, rng).slice(0, Math.max(0, distractorCount - realPickCount)));

    // If still short, pad from remaining unusedRealDescs
    if (pickedDistractors.length < distractorCount) {
      const already = new Set(pickedDistractors.map((d) => d.text));
      for (const d of shuffle(unusedRealDescs, rng)) {
        if (pickedDistractors.length >= distractorCount) break;
        if (!already.has(d.text)) {
          pickedDistractors.push(d);
          already.add(d.text);
        }
      }
    }

    const optionEntries = chosen
      .map((item) => ({
        text: item.description,
        isDistractor: false,
        itemId: item.id
      }))
      .concat(pickedDistractors.slice(0, distractorCount));

    const shuffledOptions = shuffle(optionEntries, rng).map((entry, idx) => ({
      letter: LETTERS[idx],
      text: entry.text,
      isDistractor: entry.isDistractor,
      itemId: entry.itemId || null
    }));

    const items = chosen.map((item, idx) => {
      const matchingOpt = shuffledOptions.find((o) => o.itemId === item.id);
      return {
        num: idx + 1,
        id: item.id,
        stemBefore: item.stemBefore,
        stemAfter: item.stemAfter || '.',
        answer: item.answer,
        accepted: item.accepted || [],
        plHint: item.plHint,
        maskTokens: createLetterMask(item.answer, rng, opts.maskDifficulty || 'standard'),
        correctLetter: matchingOpt.letter,
        correctDescription: matchingOpt.text,
        points: 2
      };
    });

    return {
      type: 'maskedMatch',
      topicId: topicData.id,
      topicShort: topicData.shortName,
      topicName: topicData.name,
      badgeClass: topicData.badgeClass,
      title: TASK_META.maskedMatch.titlePl,
      instruction: `Uzupełnij brakujące litery kończące każde zdanie, a następnie dopasuj odpowiedni opis z listy (uwaga: ${pickedDistractors.length} opisy są dodatkowe i błędne).`,
      distractorCount: pickedDistractors.length,
      options: shuffledOptions,
      items,
      maxPoints: items.length * 2
    };
  }

  function buildPlToEnMaskedTask(topicData, count, rng, opts) {
    const chosen = pickItems(topicData.plToEnMasked, count, rng, opts);
    const items = chosen.map((item, idx) => ({
      num: idx + 1,
      id: item.id,
      sentenceBefore: item.sentenceBefore,
      sentenceAfter: item.sentenceAfter,
      pl: item.pl,
      answer: item.answer,
      accepted: item.accepted || [],
      explanation: item.explanation || '',
      maskTokens: createLetterMask(item.answer, rng, opts.maskDifficulty || 'standard'),
      points: 1
    }));

    return {
      type: 'plToEnMasked',
      topicId: topicData.id,
      topicShort: topicData.shortName,
      topicName: topicData.name,
      badgeClass: topicData.badgeClass,
      title: TASK_META.plToEnMasked.titlePl,
      instruction: TASK_META.plToEnMasked.instructionPl,
      items,
      maxPoints: items.length
    };
  }

  function buildWordMatchTask(topicData, count, rng, opts) {
    const extraDistractors = opts.wordMatchDistractors || 0;
    const chosen = pickItems(topicData.wordMatch, count, rng, opts);
    const chosenIds = new Set(chosen.map((c) => c.id));

    let optionEntries = chosen.map((item) => ({
      text: item.definition,
      itemId: item.id,
      isDistractor: false
    }));

    if (extraDistractors > 0) {
      const pool = shuffle(
        topicData.wordMatch
          .filter((w) => !chosenIds.has(w.id))
          .map((w) => ({ text: w.definition, itemId: null, isDistractor: true }))
          .concat(
            (topicData.extraDistractorDescriptions || []).map((t) => ({
              text: t,
              itemId: null,
              isDistractor: true
            }))
          ),
        rng
      ).slice(0, extraDistractors);
      optionEntries = optionEntries.concat(pool);
    }

    const shuffledOptions = shuffle(optionEntries, rng).map((entry, idx) => ({
      letter: LETTERS[idx],
      text: entry.text,
      itemId: entry.itemId,
      isDistractor: entry.isDistractor
    }));

    const items = chosen.map((item, idx) => {
      const opt = shuffledOptions.find((o) => o.itemId === item.id);
      return {
        num: idx + 1,
        id: item.id,
        term: item.term,
        pl: item.pl,
        correctLetter: opt.letter,
        correctDefinition: opt.text,
        points: 1
      };
    });

    return {
      type: 'wordMatch',
      topicId: topicData.id,
      topicShort: topicData.shortName,
      topicName: topicData.name,
      badgeClass: topicData.badgeClass,
      title: TASK_META.wordMatch.titlePl,
      instruction:
        extraDistractors > 0
          ? `Dopasuj każdy termin techniczny (1–${items.length}) do jego definicji (uwaga: ${extraDistractors} opisy są dodatkowe).`
          : `Dopasuj każdy termin techniczny (1–${items.length}) do jego poprawnej definicji (${LETTERS[0]}–${LETTERS[shuffledOptions.length - 1]}).`,
      options: shuffledOptions,
      items,
      maxPoints: items.length
    };
  }

  function buildAbcdTask(topicData, count, rng, opts) {
    const chosen = pickItems(topicData.abcd, count, rng, opts);
    const items = chosen.map((item, idx) => {
      // Shuffle options while preserving correct index
      const indexedOpts = item.options.map((text, origIdx) => ({
        text,
        isCorrect: origIdx === item.correctIndex
      }));
      const shuffled = shuffle(indexedOpts, rng);
      const newCorrectIndex = shuffled.findIndex((o) => o.isCorrect);

      return {
        num: idx + 1,
        id: item.id,
        question: item.question,
        options: shuffled.map((o, i) => ({
          letter: LETTERS[i],
          text: o.text
        })),
        correctIndex: newCorrectIndex,
        correctLetter: LETTERS[newCorrectIndex],
        correctText: shuffled[newCorrectIndex].text,
        explanation: item.explanation || '',
        points: 1
      };
    });

    return {
      type: 'abcd',
      topicId: topicData.id,
      topicShort: topicData.shortName,
      topicName: topicData.name,
      badgeClass: topicData.badgeClass,
      title: TASK_META.abcd.titlePl,
      instruction: TASK_META.abcd.instructionPl,
      items,
      maxPoints: items.length
    };
  }

  function buildContextFillTask(topicData, count, rng, opts) {
    // Group items by grammatical pool so word bank is coherent
    const groups = {};
    for (const item of topicData.contextFill) {
      const g = item.group || 'default';
      if (!groups[g]) groups[g] = [];
      groups[g].push(item);
    }
    const groupNames = Object.keys(groups);
    // Pick a group that has enough items (or largest group)
    const eligibleGroups = groupNames.filter((g) => groups[g].length >= Math.min(count, 5));
    const chosenGroupName =
      eligibleGroups.length > 0
        ? eligibleGroups[Math.floor(rng() * eligibleGroups.length)]
        : groupNames[0];

    const groupPool = groups[chosenGroupName];
    const chosen = pickItems(groupPool, Math.min(count, groupPool.length), rng, opts);
    const usedBankWords = new Set(chosen.map((c) => c.bankWord.toLowerCase()));

    // Add 3-4 extra unused distractor words from the same group!
    const extraCount = opts.bankDistractors != null ? opts.bankDistractors : 4;
    const candidateExtras = []
      .concat(
        groupPool
          .filter((item) => !usedBankWords.has(item.bankWord.toLowerCase()))
          .map((item) => item.bankWord)
      )
      .concat((topicData.extraBankWords && topicData.extraBankWords[chosenGroupName]) || []);

    const uniqueExtras = [];
    const seenExtra = new Set(usedBankWords);
    for (const w of shuffle(candidateExtras, rng)) {
      const low = w.toLowerCase();
      if (!seenExtra.has(low)) {
        seenExtra.add(low);
        uniqueExtras.push(w);
      }
      if (uniqueExtras.length >= extraCount) break;
    }

    const wordBank = shuffle(
      chosen.map((c) => c.bankWord).concat(uniqueExtras),
      rng
    );

    const anyFormChange = chosen.some((c) => c.needsFormChange);

    const items = chosen.map((item, idx) => ({
      num: idx + 1,
      id: item.id,
      bankWord: item.bankWord,
      answer: item.answer,
      accepted: item.accepted || [],
      sentenceBefore: item.sentenceBefore,
      sentenceAfter: item.sentenceAfter,
      needsFormChange: Boolean(item.needsFormChange),
      explanation: item.explanation || '',
      points: 1
    }));

    return {
      type: 'contextFill',
      topicId: topicData.id,
      topicShort: topicData.shortName,
      topicName: topicData.name,
      badgeClass: topicData.badgeClass,
      title: TASK_META.contextFill.titlePl,
      instruction: `Uzupełnij luki wyrazami z banku słów. ${uniqueExtras.length} wyrazy są dodatkowe (nie używaj ich).${
        anyFormChange ? ' Uwaga: część wyrazów wymaga zmiany formy gramatycznej (np. -ed / -ing / -s)!' : ''
      }`,
      wordBank,
      extraWordsCount: uniqueExtras.length,
      anyFormChange,
      items,
      maxPoints: items.length
    };
  }

  function buildCollocationsTask(topicData, count, rng, opts) {
    // Deduplicate right-side words so every match is 100% unambiguous
    const shuffledPool = pickItems(topicData.collocations, topicData.collocations.length, rng, opts);
    const chosen = [];
    const usedRight = new Set();
    const usedLeft = new Set();
    for (const item of shuffledPool) {
      if (chosen.length >= count) break;
      const rLow = item.right.toLowerCase();
      const lLow = item.left.toLowerCase();
      if (!usedRight.has(rLow) && !usedLeft.has(lLow)) {
        usedRight.add(rLow);
        usedLeft.add(lLow);
        chosen.push(item);
      }
    }

    const shuffledOptions = shuffle(
      chosen.map((item) => ({ text: item.right, itemId: item.id })),
      rng
    ).map((entry, idx) => ({
      letter: LETTERS[idx],
      text: entry.text,
      itemId: entry.itemId
    }));

    const items = chosen.map((item, idx) => {
      const opt = shuffledOptions.find((o) => o.itemId === item.id);
      return {
        num: idx + 1,
        id: item.id,
        left: item.left,
        right: item.right,
        pl: item.pl,
        correctLetter: opt.letter,
        points: 1
      };
    });

    return {
      type: 'collocations',
      topicId: topicData.id,
      topicShort: topicData.shortName,
      topicName: topicData.name,
      badgeClass: topicData.badgeClass,
      title: TASK_META.collocations.titlePl,
      instruction: TASK_META.collocations.instructionPl,
      options: shuffledOptions,
      items,
      maxPoints: items.length
    };
  }

  function buildTaskByType(type, topicData, count, rng, opts) {
    switch (type) {
      case 'maskedMatch':
        return buildMaskedMatchTask(topicData, count, rng, opts);
      case 'plToEnMasked':
        return buildPlToEnMaskedTask(topicData, count, rng, opts);
      case 'wordMatch':
        return buildWordMatchTask(topicData, count, rng, opts);
      case 'abcd':
        return buildAbcdTask(topicData, count, rng, opts);
      case 'contextFill':
        return buildContextFillTask(topicData, count, rng, opts);
      case 'collocations':
        return buildCollocationsTask(topicData, count, rng, opts);
      default:
        return buildAbcdTask(topicData, count, rng, opts);
    }
  }

  // --- Main Exam Generator ---
  function generateExam(config) {
    const data = window.EXAM_DATA;
    const mode = config.mode || 'groupA'; // 'groupA' | 'groupB' | 'custom' | 'mistakes'
    const length = config.length || 'standard'; // 'short' | 'standard' | 'long'
    const prefix = mode === 'groupA' ? 'A' : mode === 'groupB' ? 'B' : mode === 'mistakes' ? 'M' : 'C';
    const seed = (config.seed && config.seed.trim()) || randomCode(prefix);
    const rng = createRng(seed);

    const scale = length === 'short' ? 0.65 : length === 'long' ? 1.35 : 1.0;
    const sCount = (base, min, max) => Math.max(min, Math.min(max, Math.round(base * scale)));

    const opts = {
      maskDifficulty: config.maskDifficulty || 'standard',
      prioritizeMistakes: Boolean(config.prioritizeMistakes),
      mistakeIds: config.mistakeIds || [],
      recentIds: config.recentIds || [],
      distractors: 4,
      bankDistractors: 4,
      wordMatchDistractors: config.wordMatchDistractors || 0
    };

    const tasks = [];
    let title = 'Kolokwium z języka angielskiego technicznego';
    let subtitle = 'Unit 1: Technology in Use (GPS • OTIS • Space Elevator)';

    if (mode === 'groupA') {
      title = 'Kolokwium — Grupa A (Wzór z arkusza)';
      subtitle = 'Dokładny układ 6 zadań ze zdjęcia: GPS (Z1–Z2), OTIS (Z3–Z4), Space Elevator (Z5–Z6)';
      // Exact structure from typy zadan.jpg
      tasks.push(buildTaskByType('maskedMatch', data.gps, sCount(6, 4, 8), rng, opts));
      tasks.push(buildTaskByType('plToEnMasked', data.gps, sCount(7, 4, 10), rng, opts));
      tasks.push(buildTaskByType('wordMatch', data.otis, sCount(7, 5, 10), rng, opts));
      tasks.push(buildTaskByType('abcd', data.otis, sCount(8, 5, 12), rng, opts));
      tasks.push(buildTaskByType('contextFill', data.space, sCount(7, 5, 10), rng, opts));
      tasks.push(buildTaskByType('wordMatch', data.space, sCount(7, 5, 10), rng, opts));
    } else if (mode === 'groupB') {
      title = 'Kolokwium — Grupa B (Wariant mieszany)';
      subtitle = 'Wszystkie 3 tematy (GPS, OTIS, Space Elevator) w przetasowanych formatach zadań';
      const variant = rng() < 0.5 ? 0 : 1;
      if (variant === 0) {
        tasks.push(buildTaskByType('maskedMatch', data.space, sCount(6, 4, 8), rng, opts));
        tasks.push(buildTaskByType('plToEnMasked', data.otis, sCount(7, 4, 10), rng, opts));
        tasks.push(buildTaskByType('wordMatch', data.gps, sCount(7, 5, 10), rng, opts));
        tasks.push(buildTaskByType('abcd', data.space, sCount(8, 5, 12), rng, opts));
        tasks.push(buildTaskByType('contextFill', data.otis, sCount(7, 5, 10), rng, opts));
        tasks.push(buildTaskByType('collocations', data.gps, sCount(7, 5, 10), rng, opts));
      } else {
        tasks.push(buildTaskByType('maskedMatch', data.otis, sCount(6, 4, 8), rng, opts));
        tasks.push(buildTaskByType('plToEnMasked', data.space, sCount(7, 4, 10), rng, opts));
        tasks.push(buildTaskByType('contextFill', data.gps, sCount(7, 5, 10), rng, opts));
        tasks.push(buildTaskByType('abcd', data.gps, sCount(8, 5, 12), rng, opts));
        tasks.push(buildTaskByType('collocations', data.space, sCount(7, 5, 10), rng, opts));
        tasks.push(buildTaskByType('wordMatch', data.otis, sCount(7, 5, 10), rng, opts));
      }
    } else if (mode === 'mistakes') {
      title = 'Powtórka słabych punktów';
      subtitle = 'Zadania wygenerowane na podstawie pytań, w których wcześniej pojawiły się błędy';
      const mistakeSet = new Set(config.mistakeIds || []);
      const allTopics = [data.gps, data.otis, data.space];
      const types = ['maskedMatch', 'plToEnMasked', 'wordMatch', 'abcd', 'contextFill', 'collocations'];

      for (const topic of allTopics) {
        for (const t of types) {
          const matching = (topic[t] || []).filter((item) => mistakeSet.has(item.id));
          if (matching.length > 0) {
            // Create a temporary filtered copy so matching mistakes are guaranteed
            if (t === 'maskedMatch' || t === 'wordMatch' || t === 'collocations') {
              // Ensure at least 3 items for matching tasks to remain meaningful
              const tempOpts = Object.assign({}, opts, { prioritizeMistakes: true });
              tasks.push(buildTaskByType(t, topic, Math.max(3, Math.min(8, matching.length + 2)), rng, tempOpts));
            } else {
              const filteredTopic = Object.assign({}, topic, { [t]: matching });
              tasks.push(buildTaskByType(t, filteredTopic, Math.min(10, matching.length), rng, opts));
            }
          }
        }
      }
    } else {
      // Custom generator
      title = 'Zestaw treningowy (Własna konfiguracja)';
      const selectedTopics = (config.topics && config.topics.length ? config.topics : ['gps', 'otis', 'space'])
        .map((id) => data[id])
        .filter(Boolean);
      const selectedTypes =
        config.taskTypes && config.taskTypes.length
          ? config.taskTypes
          : ['maskedMatch', 'plToEnMasked', 'wordMatch', 'abcd', 'contextFill'];
      const perTask = config.itemsPerTask || 6;

      subtitle = `Tematy: ${selectedTopics.map((t) => t.shortName).join(', ')} • ${selectedTypes.length} typy zadań`;

      // Distribute tasks cleanly across chosen topics & types
      const pairs = [];
      for (const topic of selectedTopics) {
        for (const type of selectedTypes) {
          pairs.push({ topic, type });
        }
      }
      // Keep max 9 tasks so exam stays crisp
      const cappedPairs = pairs.slice(0, 9);
      for (const pair of cappedPairs) {
        tasks.push(buildTaskByType(pair.type, pair.topic, perTask, rng, opts));
      }
    }

    // Number tasks sequentially 1..N
    tasks.forEach((task, idx) => {
      task.taskNumber = idx + 1;
      task.uid = `task-${idx + 1}`;
    });

    const totalPoints = tasks.reduce((acc, t) => acc + t.maxPoints, 0);
    const totalQuestions = tasks.reduce((acc, t) => acc + t.items.length, 0);

    return {
      seed,
      mode,
      title,
      subtitle,
      createdAt: new Date().toISOString(),
      timerMinutes: config.timerMinutes || 0,
      strictMode: Boolean(config.strictMode),
      tasks,
      totalPoints,
      totalQuestions
    };
  }

  // --- Academic Grading Scale (Polish university standard) ---
  function computeGrade(percent) {
    if (percent >= 90) return { grade: '5.0', label: 'Bardzo dobry', passed: true, cls: 'grade-5' };
    if (percent >= 80) return { grade: '4.5', label: 'Dobry plus', passed: true, cls: 'grade-45' };
    if (percent >= 70) return { grade: '4.0', label: 'Dobry', passed: true, cls: 'grade-4' };
    if (percent >= 60) return { grade: '3.5', label: 'Dostateczny plus', passed: true, cls: 'grade-35' };
    if (percent >= 50) return { grade: '3.0', label: 'Dostateczny (Zaliczone)', passed: true, cls: 'grade-3' };
    return { grade: '2.0', label: 'Niedostateczny (Do poprawy)', passed: false, cls: 'grade-2' };
  }

  // --- Grade an Exam Submission ---
  // userAnswers shape: { [task.uid]: { [item.id]: value } }
  // For maskedMatch: value = { text: string, letter: string }
  // For plToEnMasked / contextFill: value = string
  // For wordMatch / collocations: value = letter ('A'..'Z')
  // For abcd: value = index (0..3) or null
  function gradeExam(exam, userAnswers) {
    let earnedPoints = 0;
    const byTopic = {};
    const wrongItemIds = [];
    const correctItemIds = [];
    const taskResults = [];

    for (const task of exam.tasks) {
      if (!byTopic[task.topicId]) {
        byTopic[task.topicId] = {
          topicId: task.topicId,
          shortName: task.topicShort,
          badgeClass: task.badgeClass,
          earned: 0,
          max: 0
        };
      }

      const taskAns = (userAnswers && userAnswers[task.uid]) || {};
      let taskEarned = 0;
      const itemResults = [];

      for (const item of task.items) {
        const raw = taskAns[item.id];
        let earned = 0;
        let max = item.points || 1;
        let isFullyCorrect = false;
        let detail = {};

        if (task.type === 'maskedMatch') {
          const textVal = (raw && raw.text) || '';
          const letterVal = (raw && raw.letter) || '';
          const textOk = isTextAnswerCorrect(textVal, item.answer, item.accepted);
          const matchOk = letterVal.toUpperCase() === item.correctLetter;
          earned = (textOk ? 1 : 0) + (matchOk ? 1 : 0);
          isFullyCorrect = textOk && matchOk;
          detail = { textOk, matchOk, textVal, letterVal };
        } else if (task.type === 'plToEnMasked' || task.type === 'contextFill') {
          const textVal = typeof raw === 'string' ? raw : '';
          const ok = isTextAnswerCorrect(textVal, item.answer, item.accepted);
          earned = ok ? 1 : 0;
          isFullyCorrect = ok;
          detail = { textVal, ok };
        } else if (task.type === 'wordMatch' || task.type === 'collocations') {
          const letterVal = typeof raw === 'string' ? raw.toUpperCase() : '';
          const ok = letterVal === item.correctLetter;
          earned = ok ? 1 : 0;
          isFullyCorrect = ok;
          detail = { letterVal, ok };
        } else if (task.type === 'abcd') {
          const chosenIdx = raw !== undefined && raw !== null && raw !== '' ? Number(raw) : -1;
          const ok = chosenIdx === item.correctIndex;
          earned = ok ? 1 : 0;
          isFullyCorrect = ok;
          detail = { chosenIdx, ok };
        }

        taskEarned += earned;
        earnedPoints += earned;
        byTopic[task.topicId].earned += earned;
        byTopic[task.topicId].max += max;

        if (isFullyCorrect) {
          correctItemIds.push(item.id);
        } else {
          wrongItemIds.push(item.id);
        }

        itemResults.push({
          itemId: item.id,
          earned,
          max,
          isFullyCorrect,
          isPartial: earned > 0 && earned < max,
          detail
        });
      }

      taskResults.push({
        uid: task.uid,
        taskNumber: task.taskNumber,
        type: task.type,
        topicId: task.topicId,
        topicShort: task.topicShort,
        title: task.title,
        earned: taskEarned,
        max: task.maxPoints,
        percent: task.maxPoints > 0 ? Math.round((taskEarned / task.maxPoints) * 100) : 0,
        items: itemResults
      });
    }

    const percent = exam.totalPoints > 0 ? Math.round((earnedPoints / exam.totalPoints) * 100) : 0;
    const gradeInfo = computeGrade(percent);

    return {
      earnedPoints,
      maxPoints: exam.totalPoints,
      percent,
      gradeInfo,
      byTopic: Object.values(byTopic),
      taskResults,
      wrongItemIds,
      correctItemIds
    };
  }

  window.ExamEngine = {
    TASK_META,
    createLetterMask,
    maskTokensToPlainText,
    normalizeText,
    isTextAnswerCorrect,
    generateExam,
    gradeExam,
    computeGrade
  };
})();
