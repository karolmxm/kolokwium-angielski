(function () {
  'use strict';

  const STORAGE_KEY = 'kolokwiumLab_v1';

  // --- Persistent Storage ---
  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) throw new Error('empty');
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme || 'light',
        history: Array.isArray(parsed.history) ? parsed.history : [],
        mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
        recentIds: Array.isArray(parsed.recentIds) ? parsed.recentIds : [],
        masteredFlashcards: Array.isArray(parsed.masteredFlashcards) ? parsed.masteredFlashcards : []
      };
    } catch (_) {
      return {
        theme: 'light',
        history: [],
        mistakes: [],
        recentIds: [],
        masteredFlashcards: []
      };
    }
  }

  let store = loadStore();

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  // --- App State ---
  const state = {
    view: 'home', // 'home' | 'exam' | 'study' | 'stats'
    config: {
      length: 'standard', // 'short' | 'standard' | 'long'
      maskDifficulty: 'standard', // 'easy' | 'standard' | 'hard'
      timerMinutes: 0, // 0 | 25 | 35 | 45
      strictMode: false,
      prioritizeMistakes: true,
      seed: '',
      customTopics: ['gps', 'otis', 'space'],
      customTypes: ['maskedMatch', 'plToEnMasked', 'wordMatch', 'abcd', 'contextFill'],
      customItemsPerTask: 6,
      wordMatchDistractors: 0
    },
    exam: null,
    answers: {}, // { [task.uid]: { [item.id]: value } }
    hintsUsed: 0,
    graded: null,
    reviewOnlyWrong: false,
    activeBlank: null, // { taskUid, itemId, inputEl }
    activePairItem: null, // { taskUid, itemId }
    timer: {
      intervalId: null,
      remainingSec: 0,
      startedAt: 0,
      elapsedSec: 0
    },
    study: {
      subTab: 'glossary', // 'glossary' | 'flashcards'
      topicFilter: 'all',
      search: '',
      blurPl: false,
      fcMode: 'en-pl', // 'en-pl' | 'pl-en' | 'def-en'
      fcIndex: 0,
      fcFlipped: false,
      fcDeck: []
    }
  };

  // --- Utilities ---
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function getTotalBankStats() {
    const d = window.EXAM_DATA;
    const topics = [d.gps, d.otis, d.space];
    let questions = 0;
    let glossary = 0;
    for (const t of topics) {
      questions +=
        (t.maskedMatch || []).length +
        (t.plToEnMasked || []).length +
        (t.wordMatch || []).length +
        (t.abcd || []).length +
        (t.contextFill || []).length +
        (t.collocations || []).length;
      glossary += (t.glossary || []).length;
    }
    return { questions, glossary };
  }

  function getAllGlossary() {
    const d = window.EXAM_DATA;
    const list = [];
    for (const topic of [d.gps, d.otis, d.space]) {
      for (const entry of topic.glossary || []) {
        list.push(
          Object.assign({}, entry, {
            topicId: topic.id,
            topicShort: topic.shortName,
            badgeClass: topic.badgeClass,
            uid: `${topic.id}:${entry.en}`
          })
        );
      }
    }
    return list;
  }

  function findItemMetaById(itemId) {
    const d = window.EXAM_DATA;
    const types = ['maskedMatch', 'plToEnMasked', 'wordMatch', 'abcd', 'contextFill', 'collocations'];
    for (const topic of [d.gps, d.otis, d.space]) {
      for (const t of types) {
        const found = (topic[t] || []).find((x) => x.id === itemId);
        if (found) {
          return {
            topicShort: topic.shortName,
            badgeClass: topic.badgeClass,
            type: t,
            label:
              found.answer ||
              found.term ||
              (found.left ? `${found.left} ${found.right}` : found.question),
            pl: found.pl || found.plHint || ''
          };
        }
      }
    }
    return null;
  }

  // --- Theme & Nav Updates ---
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', store.theme);
  }

  function updateNavUI() {
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      const target = btn.getAttribute('data-view');
      const active = state.view === target || (state.view === 'exam' && target === 'home');
      btn.classList.toggle('is-active', active);
    });
    const badge = document.getElementById('nav-mistakes-badge');
    if (badge) {
      if (store.mistakes.length > 0) {
        badge.hidden = false;
        badge.textContent = String(store.mistakes.length);
      } else {
        badge.hidden = true;
      }
    }
  }

  // --- Timer Management ---
  function stopTimer() {
    if (state.timer.intervalId) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
  }

  function startTimer(minutes) {
    stopTimer();
    state.timer.startedAt = Date.now();
    state.timer.elapsedSec = 0;
    state.timer.remainingSec = minutes > 0 ? minutes * 60 : 0;

    state.timer.intervalId = setInterval(() => {
      state.timer.elapsedSec = Math.floor((Date.now() - state.timer.startedAt) / 1000);
      if (minutes > 0) {
        state.timer.remainingSec = Math.max(0, minutes * 60 - state.timer.elapsedSec);
        const el = document.getElementById('exam-timer-display');
        if (el) {
          el.textContent = formatTime(state.timer.remainingSec);
          const pill = el.closest('.timer-pill');
          if (pill) pill.classList.toggle('is-warning', state.timer.remainingSec <= 300);
        }
        if (state.timer.remainingSec === 0) {
          stopTimer();
          showToast('Czas minął! Automatyczne sprawdzanie kolokwium...');
          submitExam();
        }
      } else {
        const el = document.getElementById('exam-timer-display');
        if (el) el.textContent = formatTime(state.timer.elapsedSec);
      }
    }, 1000);
  }

  // --- Exam Lifecycle ---
  function startNewExam(mode, overrideConfig) {
    if (mode === 'mistakes' && store.mistakes.length === 0) {
      showToast('Brak zapisanych błędów — świetnie! Wygeneruj najpierw kolokwium.');
      return;
    }

    const cfg = Object.assign(
      {
        mode,
        length: state.config.length,
        maskDifficulty: state.config.maskDifficulty,
        timerMinutes: state.config.timerMinutes,
        strictMode: state.config.strictMode,
        prioritizeMistakes: state.config.prioritizeMistakes,
        seed: mode === 'mistakes' ? '' : state.config.seed,
        topics: state.config.customTopics,
        taskTypes: state.config.customTypes,
        itemsPerTask: state.config.customItemsPerTask,
        wordMatchDistractors: state.config.wordMatchDistractors,
        mistakeIds: store.mistakes.slice(),
        recentIds: store.recentIds.slice()
      },
      overrideConfig || {}
    );

    const exam = window.ExamEngine.generateExam(cfg);
    if (!exam.tasks.length) {
      showToast('Nie udało się wygenerować zadań dla wybranych ustawień.');
      return;
    }

    // Clear one-time seed input after starting so next exam gets a fresh draw unless user enters again
    state.config.seed = '';

    state.exam = exam;
    state.answers = {};
    for (const t of exam.tasks) {
      state.answers[t.uid] = {};
    }
    state.hintsUsed = 0;
    state.graded = null;
    state.reviewOnlyWrong = false;
    state.activeBlank = null;
    state.activePairItem = null;
    state.view = 'exam';

    startTimer(exam.timerMinutes);
    render();
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  }

  function countAnswered() {
    if (!state.exam) return { answered: 0, total: 0 };
    let answered = 0;
    let total = 0;

    for (const task of state.exam.tasks) {
      const ans = state.answers[task.uid] || {};
      for (const item of task.items) {
        total += 1;
        const val = ans[item.id];
        if (task.type === 'maskedMatch') {
          if (val && ((val.text && val.text.trim()) || val.letter)) {
            if (val.text && val.text.trim() && val.letter) answered += 1;
          }
        } else if (task.type === 'abcd') {
          if (val !== undefined && val !== null && val !== '') answered += 1;
        } else {
          if (typeof val === 'string' && val.trim().length > 0) answered += 1;
        }
      }
    }
    return { answered, total };
  }

  function isTaskFullyAnswered(task) {
    const ans = state.answers[task.uid] || {};
    return task.items.every((item) => {
      const val = ans[item.id];
      if (task.type === 'maskedMatch') return Boolean(val && val.text && val.text.trim() && val.letter);
      if (task.type === 'abcd') return val !== undefined && val !== null && val !== '';
      return typeof val === 'string' && val.trim().length > 0;
    });
  }

  function updateExamProgressDOM() {
    if (!state.exam) return;
    const { answered, total } = countAnswered();
    const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
    const fill = document.getElementById('exam-progress-fill');
    const txt = document.getElementById('exam-progress-text');
    if (fill) fill.style.width = `${pct}%`;
    if (txt) txt.textContent = `${answered} / ${total} zadań`;

    state.exam.tasks.forEach((task) => {
      const pill = document.querySelector(`.jump-pill[data-jump="${task.uid}"]`);
      if (pill) pill.classList.toggle('is-complete', isTaskFullyAnswered(task));
    });
  }

  function submitExam() {
    if (!state.exam || state.graded) return;
    stopTimer();
    const result = window.ExamEngine.gradeExam(state.exam, state.answers);
    state.graded = result;

    // Update persistent history, recentIds & mistake list
    const mistakeSet = new Set(store.mistakes);
    for (const id of result.correctItemIds) mistakeSet.delete(id);
    for (const id of result.wrongItemIds) mistakeSet.add(id);
    store.mistakes = Array.from(mistakeSet);

    // Keep track of recently seen item IDs (last 110 items) so consecutive exams stay fresh
    const seenNow = [];
    for (const t of state.exam.tasks) {
      for (const item of t.items) seenNow.push(item.id);
    }
    store.recentIds = seenNow.concat(store.recentIds.filter((id) => !seenNow.includes(id))).slice(0, 110);

    store.history.unshift({
      id: Date.now(),
      date: new Date().toISOString(),
      mode: state.exam.mode,
      title: state.exam.title,
      seed: state.exam.seed,
      earned: result.earnedPoints,
      max: result.maxPoints,
      percent: result.percent,
      grade: result.gradeInfo.grade,
      elapsedSec: state.timer.elapsedSec,
      hintsUsed: state.hintsUsed,
      byTopic: result.byTopic
    });
    store.history = store.history.slice(0, 40);
    saveStore();

    render();
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  }

  // --- Rendering Helpers ---
  function renderMaskTokens(tokens) {
    return tokens
      .map((t) => {
        if (t.char === ' ') {
          return `<span class="mask-char is-space">&nbsp;</span>`;
        }
        if (!t.isAlpha) {
          return `<span class="mask-char is-sep">${escapeHtml(t.char)}</span>`;
        }
        if (t.revealed) {
          return `<span class="mask-char">${escapeHtml(t.char)}</span>`;
        }
        return `<span class="mask-char is-hidden">_</span>`;
      })
      .join('');
  }

  // =========================================================================
  // VIEW 1: HOME / GENERATOR
  // =========================================================================
  function renderHomeView() {
    const stats = getTotalBankStats();
    const d = window.EXAM_DATA;
    const mistakeCount = store.mistakes.length;

    return `
      <section class="hero">
        <div class="hero-content">
          <div class="hero-eyebrow">Unit 1 · Technology in Use · B1+/B2</div>
          <h1>Generator przykładowych kolokwiów z angielskiego</h1>
          <p>
            Ćwicz dokładnie na bazie swoich materiałów PDF: <strong>GPS</strong>, <strong>OTIS Gen2™</strong> i <strong>Space Elevator</strong>.
            Każde kliknięcie losuje świeży arkusz dopasowany do realnych typów zadań z kolokwium.
          </p>
        </div>
        <div class="hero-metrics">
          <div class="metric-pill">
            <div class="metric-pill-val">${stats.questions}</div>
            <div class="metric-pill-lbl">Pytań w bazie</div>
          </div>
          <div class="metric-pill">
            <div class="metric-pill-val">${stats.glossary}</div>
            <div class="metric-pill-lbl">Fiszek EN–PL</div>
          </div>
          <div class="metric-pill">
            <div class="metric-pill-val">${store.history.length}</div>
            <div class="metric-pill-lbl">Ukończonych prób</div>
          </div>
        </div>
      </section>

      <!-- 3 Quick-Launch Preset Cards -->
      <section class="preset-grid">
        <article class="preset-card is-featured">
          <div>
            <div class="preset-top">
              <span class="badge badge-accent">Polecane · Wzór ze zdjęcia</span>
              <span class="badge badge-neutral">6 zadań</span>
            </div>
            <h3>Kolokwium — Grupa A</h3>
            <p>Dokładny układ zadań ze screena z Discorda, z losowymi pytaniami za każdym razem.</p>
            <ul class="preset-outline">
              <li><span class="dot dot-gps"></span><strong>Z1–Z2 GPS:</strong> znaki + opis (+4 błędne), PL → EN</li>
              <li><span class="dot dot-otis"></span><strong>Z3–Z4 OTIS:</strong> wyraz–opis, test ABCD</li>
              <li><span class="dot dot-space"></span><strong>Z5–Z6 Space Elevator:</strong> bank słów, wyraz–opis</li>
            </ul>
          </div>
          <button class="btn btn-primary" data-action="launch-groupA" type="button">
            Generuj kolokwium (Grupa A)
          </button>
        </article>

        <article class="preset-card">
          <div>
            <div class="preset-top">
              <span class="badge badge-space">Wariant niespodzianka</span>
              <span class="badge badge-neutral">6 zadań</span>
            </div>
            <h3>Kolokwium — Grupa B</h3>
            <p>Wszystkie 3 tematy w przetasowanych formatach — przygotowanie na inną grupę!</p>
            <ul class="preset-outline">
              <li><span class="dot dot-space"></span>Space Elevator / OTIS w formacie znaków i ABCD</li>
              <li><span class="dot dot-gps"></span>GPS w formacie banku słów, wyraz–opis i ABCD</li>
              <li><span class="dot dot-otis"></span>Dodatkowo kolokacje techniczne z PDF-ów</li>
            </ul>
          </div>
          <button class="btn btn-secondary" data-action="launch-groupB" type="button">
            Generuj kolokwium (Grupa B)
          </button>
        </article>

        <article class="preset-card">
          <div>
            <div class="preset-top">
              <span class="badge ${mistakeCount > 0 ? 'badge-err' : 'badge-ok'}">
                ${mistakeCount > 0 ? `${mistakeCount} do powtórki` : 'Czyste konto'}
              </span>
              <span class="badge badge-neutral">Inteligentny tryb</span>
            </div>
            <h3>Powtórka błędów</h3>
            <p>
              ${
                mistakeCount > 0
                  ? 'Automatyczny mini-test złożony z pytań, które sprawiły Ci wcześniej trudność.'
                  : 'Rozwiąż pierwsze kolokwium — tutaj automatycznie trafią wszystkie pytania wymagające utrwalenia.'
              }
            </p>
            <ul class="preset-outline">
              <li><span class="dot dot-gps"></span>Zapisuje postęp lokalnie w przeglądarce</li>
              <li><span class="dot dot-otis"></span>Usuwa pytanie z listy po poprawnej odpowiedzi</li>
              <li><span class="dot dot-space"></span>Idealne na szybką powtórkę przed wejściem na salę</li>
            </ul>
          </div>
          <button class="btn ${mistakeCount > 0 ? 'btn-danger-soft' : 'btn-secondary'}" data-action="launch-mistakes" type="button" ${mistakeCount === 0 ? 'disabled' : ''}>
            ${mistakeCount > 0 ? `Poćwicz błędy (${mistakeCount})` : 'Brak błędów do powtórki'}
          </button>
        </article>
      </section>

      <!-- Settings & Custom Exam Builder -->
      <section class="config-grid">
        <div class="card">
          <div class="section-head">
            <h2>Ustawienia arkusza</h2>
            <span>Dotyczy Grupy A, B i własnego zestawu</span>
          </div>

          <div class="form-row">
            <label class="form-label">Długość kolokwium</label>
            <div class="segmented">
              ${[
                ['short', 'Krótki (~30 pkt)'],
                ['standard', 'Standard (~48 pkt)'],
                ['long', 'Pełny (~64 pkt)']
              ]
                .map(
                  ([val, label]) => `
                <button type="button" class="seg-btn ${state.config.length === val ? 'is-active' : ''}" data-cfg="length" data-val="${val}">${label}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="form-row">
            <label class="form-label">Liczba podanych liter (Z1 i Z2)</label>
            <div class="segmented">
              ${[
                ['easy', 'Więcej (~48%)'],
                ['standard', 'Standard (~38%)'],
                ['hard', 'Trudny (~26%)']
              ]
                .map(
                  ([val, label]) => `
                <button type="button" class="seg-btn ${state.config.maskDifficulty === val ? 'is-active' : ''}" data-cfg="maskDifficulty" data-val="${val}">${label}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="form-row">
            <label class="form-label">Limit czasu (Timer)</label>
            <div class="segmented">
              ${[
                [0, 'Bez limitu'],
                [25, '25 min'],
                [35, '35 min'],
                [45, '45 min']
              ]
                .map(
                  ([val, label]) => `
                <button type="button" class="seg-btn ${state.config.timerMinutes === val ? 'is-active' : ''}" data-cfg="timerMinutes" data-val="${val}">${label}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="form-row">
            <label class="toggle-line">
              <span>
                <strong>Tryb ścisłego kolokwium</strong>
                <small>Wyłącza przyciski podpowiedzi „+1 litera” podczas rozwiązywania</small>
              </span>
              <input type="checkbox" id="cfg-strict-mode" ${state.config.strictMode ? 'checked' : ''} />
            </label>
          </div>

          <div class="form-row">
            <label class="toggle-line">
              <span>
                <strong>Priorytet dla trudnych pytań</strong>
                <small>Częściej losuje pytania, w których wcześniej zdarzyły się pomyłki</small>
              </span>
              <input type="checkbox" id="cfg-prioritize-mistakes" ${state.config.prioritizeMistakes ? 'checked' : ''} />
            </label>
          </div>

          <div class="form-row">
            <label class="form-label" for="cfg-seed-input">Kod arkusza / Seed (opcjonalnie)</label>
            <div class="seed-row">
              <input class="input-inline" id="cfg-seed-input" type="text" placeholder="np. A-4821 (zostaw puste dla losowego)" value="${escapeHtml(state.config.seed)}" />
            </div>
          </div>
        </div>

        <div class="card">
          <div class="section-head">
            <h2>Własny zestaw treningowy</h2>
            <span>Wybierz konkretne tematy i typy zadań</span>
          </div>

          <div class="form-row">
            <label class="form-label">Tematy do przećwiczenia</label>
            <div class="check-pills">
              ${[d.gps, d.otis, d.space]
                .map((topic) => {
                  const checked = state.config.customTopics.includes(topic.id);
                  return `
                  <label class="check-pill ${checked ? 'is-checked' : ''}">
                    <input type="checkbox" data-custom-topic="${topic.id}" ${checked ? 'checked' : ''} />
                    <span>${topic.shortName}</span>
                  </label>`;
                })
                .join('')}
            </div>
          </div>

          <div class="form-row">
            <label class="form-label">Typy zadań</label>
            <div class="check-pills">
              ${Object.entries(window.ExamEngine.TASK_META)
                .map(([key, meta]) => {
                  const checked = state.config.customTypes.includes(key);
                  return `
                  <label class="check-pill ${checked ? 'is-checked' : ''}">
                    <input type="checkbox" data-custom-type="${key}" ${checked ? 'checked' : ''} />
                    <span>${meta.shortLabel}</span>
                  </label>`;
                })
                .join('')}
            </div>
          </div>

          <div class="form-row">
            <label class="form-label">Pytań na jedno zadanie</label>
            <div class="segmented">
              ${[4, 6, 8, 10]
                .map(
                  (n) => `
                <button type="button" class="seg-btn ${state.config.customItemsPerTask === n ? 'is-active' : ''}" data-cfg="customItemsPerTask" data-val="${n}">${n} pytań</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="form-row">
            <label class="form-label">Dodatkowe błędne definicje w „Wyraz – Opis”</label>
            <div class="segmented">
              ${[
                [0, 'Brak (1:1)'],
                [2, '+2 błędne'],
                [4, '+4 błędne']
              ]
                .map(
                  ([n, lbl]) => `
                <button type="button" class="seg-btn ${state.config.wordMatchDistractors === n ? 'is-active' : ''}" data-cfg="wordMatchDistractors" data-val="${n}">${lbl}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="form-row" style="margin-top: 1.25rem;">
            <button class="btn btn-primary" style="width: 100%;" data-action="launch-custom" type="button">
              Generuj własny zestaw treningowy
            </button>
          </div>
        </div>
      </section>

      <!-- 3 Source PDF Coverage Cards -->
      <section class="topics-strip">
        ${[d.gps, d.otis, d.space]
          .map((t) => {
            const totalQ =
              t.maskedMatch.length +
              t.plToEnMasked.length +
              t.wordMatch.length +
              t.abcd.length +
              t.contextFill.length +
              t.collocations.length;
            return `
            <div class="topic-info-card">
              <span class="badge ${t.badgeClass}">${t.shortName}</span>
              <h4>${t.name}</h4>
              <p>${t.summary}</p>
              <div class="topic-info-meta">${totalQ} pytań · ${t.glossary.length} fiszek · źródło: PDF</div>
            </div>`;
          })
          .join('')}
      </section>
    `;
  }

  // =========================================================================
  // VIEW 2: ACTIVE EXAM & GRADING
  // =========================================================================
  function renderExamView() {
    const exam = state.exam;
    if (!exam) return renderHomeView();

    const { answered, total } = countAnswered();
    const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
    const isGraded = Boolean(state.graded);

    const timerLabel =
      exam.timerMinutes > 0
        ? formatTime(state.timer.remainingSec)
        : formatTime(state.timer.elapsedSec);

    return `
      <!-- Print-only formal university header -->
      <div class="print-only print-exam-header">
        <h1>${escapeHtml(exam.title)} — Kod: ${escapeHtml(exam.seed)}</h1>
        <div style="font-size: 0.9rem; color: #333;">${escapeHtml(exam.subtitle)} · Maks. punktów: ${exam.totalPoints}</div>
        <div class="print-student-fields">
          <div class="print-field">Imię i nazwisko:</div>
          <div class="print-field">Nr indeksu:</div>
          <div class="print-field">Grupa:</div>
          <div class="print-field">Wynik: ___ / ${exam.totalPoints}</div>
        </div>
      </div>

      <!-- Sticky Exam Toolbar -->
      <div class="exam-bar no-print">
        <div class="exam-bar-row">
          <div class="exam-bar-left">
            <button class="btn btn-ghost btn-sm" data-action="back-home" type="button">← Menu</button>
            <span class="exam-title-mini">${escapeHtml(exam.title)}</span>
            <button class="seed-pill" data-action="copy-seed" type="button" title="Kliknij, aby skopiować kod arkusza">#${escapeHtml(exam.seed)}</button>
            ${exam.strictMode ? `<span class="badge badge-warn">Tryb ścisły</span>` : ''}
          </div>
          <div class="exam-bar-right">
            <div class="timer-pill ${exam.timerMinutes > 0 && state.timer.remainingSec <= 300 && !isGraded ? 'is-warning' : ''}" title="${exam.timerMinutes > 0 ? 'Pozostały czas' : 'Czas rozwiązywania'}">
              <span>⏱</span>
              <span id="exam-timer-display">${timerLabel}</span>
            </div>
            <button class="btn btn-secondary btn-sm" data-action="print-exam" type="button" title="Drukuj arkusz lub zapisz jako PDF">🖨 Drukuj</button>
            ${
              !isGraded
                ? `<button class="btn btn-primary btn-sm" data-action="submit-exam" type="button">✓ Sprawdź kolokwium</button>`
                : `<button class="btn btn-primary btn-sm" data-action="regenerate-same-mode" type="button">↻ Nowe kolokwium</button>`
            }
          </div>
        </div>

        <div class="progress-strip">
          <div class="progress-track">
            <div class="progress-fill" id="exam-progress-fill" style="width: ${isGraded ? state.graded.percent : pct}%"></div>
          </div>
          <span class="progress-text" id="exam-progress-text">
            ${
              isGraded
                ? `${state.graded.earnedPoints} / ${state.graded.maxPoints} pkt (${state.graded.percent}%)`
                : `${answered} / ${total} zadań`
            }
          </span>
          <div class="task-jump-pills">
            ${exam.tasks
              .map((task) => {
                const done = isGraded
                  ? state.graded.taskResults.find((tr) => tr.uid === task.uid).percent === 100
                  : isTaskFullyAnswered(task);
                return `<button type="button" class="jump-pill ${done ? 'is-complete' : ''}" data-jump="${task.uid}">Z${task.taskNumber} · ${task.topicShort}</button>`;
              })
              .join('')}
          </div>
        </div>
      </div>

      ${isGraded ? renderResultsBanner(state.graded) : ''}

      <div class="exam-tasks">
        ${exam.tasks.map((task) => renderTaskCard(task)).join('')}
      </div>

      ${
        !isGraded
          ? `
        <div class="card no-print" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
          <div>
            <strong>Gotowy do sprawdzenia?</strong>
            <div style="font-size:0.85rem;color:var(--text-secondary);">System oceni wszystkie zadania, wystawi ocenę akademicką i pokaże pełny klucz z wyjaśnieniami.</div>
          </div>
          <button class="btn btn-primary" data-action="submit-exam" type="button">Sprawdź kolokwium →</button>
        </div>`
          : ''
      }
    `;
  }

  function renderResultsBanner(res) {
    const wrongCount = res.wrongItemIds.length;
    return `
      <section class="results-banner no-print">
        <div class="results-top">
          <div class="grade-box">
            <div class="grade-circle ${res.gradeInfo.cls}">${res.gradeInfo.grade}</div>
            <div class="grade-meta">
              <h2>${res.gradeInfo.label} · ${res.percent}%</h2>
              <p>
                Zdobyto <strong>${res.earnedPoints} / ${res.maxPoints} pkt</strong>
                · Czas: <strong>${formatTime(state.timer.elapsedSec)}</strong>
                ${state.hintsUsed > 0 ? `· Podpowiedzi literowe: <strong>${state.hintsUsed}</strong>` : ''}
              </p>
            </div>
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" data-action="toggle-wrong-filter" type="button">
              ${state.reviewOnlyWrong ? 'Pokaż wszystkie pytania' : `Pokaż tylko błędne (${wrongCount})`}
            </button>
            ${
              wrongCount > 0
                ? `<button class="btn btn-danger-soft btn-sm" data-action="retry-mistakes-now" type="button">Poćwicz błędne (${wrongCount})</button>`
                : ''
            }
            <button class="btn btn-primary btn-sm" data-action="regenerate-same-mode" type="button">Wygeneruj nowy arkusz</button>
          </div>
        </div>

        <div class="results-breakdown">
          ${res.byTopic
            .map((tp) => {
              const p = tp.max > 0 ? Math.round((tp.earned / tp.max) * 100) : 0;
              return `
              <div class="topic-score-card">
                <div class="topic-score-head">
                  <span class="badge ${tp.badgeClass}">${tp.shortName}</span>
                  <span style="font-family:var(--font-mono);">${tp.earned}/${tp.max} pkt (${p}%)</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${p}%"></div>
                </div>
              </div>`;
            })
            .join('')}
        </div>

        <div class="results-actions">
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            ${res.taskResults
              .map(
                (tr) => `
              <button type="button" class="jump-pill ${tr.percent >= 80 ? 'is-complete' : ''}" data-jump="${tr.uid}">
                Z${tr.taskNumber}: ${tr.earned}/${tr.max} pkt
              </button>`
              )
              .join('')}
          </div>
          <button class="btn btn-ghost btn-sm" data-action="retry-exact-seed" type="button">Rozwiąż ten sam arkusz ponownie</button>
        </div>
      </section>
    `;
  }

  function renderTaskCard(task) {
    const taskRes = state.graded
      ? state.graded.taskResults.find((tr) => tr.uid === task.uid)
      : null;

    let bodyHtml = '';
    if (task.type === 'maskedMatch') bodyHtml = renderMaskedMatchBody(task, taskRes);
    else if (task.type === 'plToEnMasked') bodyHtml = renderPlToEnBody(task, taskRes);
    else if (task.type === 'wordMatch') bodyHtml = renderWordMatchBody(task, taskRes);
    else if (task.type === 'collocations') bodyHtml = renderCollocationsBody(task, taskRes);
    else if (task.type === 'abcd') bodyHtml = renderAbcdBody(task, taskRes);
    else if (task.type === 'contextFill') bodyHtml = renderContextFillBody(task, taskRes);

    return `
      <section class="task-card" id="${task.uid}">
        <div class="task-header">
          <div class="task-header-main">
            <div class="task-badges">
              <span class="badge badge-neutral">Zadanie ${task.taskNumber}</span>
              <span class="badge ${task.badgeClass}">${task.topicShort}</span>
              ${
                task.type === 'maskedMatch'
                  ? `<span class="badge badge-warn">+${task.distractorCount} błędne opisy</span>`
                  : ''
              }
            </div>
            <h2>${escapeHtml(task.title)}</h2>
            <p class="task-instruction">${escapeHtml(task.instruction)}</p>
          </div>
          <div class="task-points-pill">
            ${taskRes ? `${taskRes.earned} / ${taskRes.max} pkt` : `${task.maxPoints} pkt`}
          </div>
        </div>
        ${bodyHtml}
      </section>
    `;
  }

  // Helper: map letter -> list of assigned item numbers for visual tracking
  function getAssignedMap(task) {
    const map = {};
    const ans = state.answers[task.uid] || {};
    for (const item of task.items) {
      const val = ans[item.id];
      const letter = task.type === 'maskedMatch' ? val && val.letter : val;
      if (letter) {
        if (!map[letter]) map[letter] = [];
        map[letter].push(item.num);
      }
    }
    return map;
  }

  // --- Task Type 1: Masked Completion + Matching (+4 distractors) ---
  function renderMaskedMatchBody(task, taskRes) {
    const assignedMap = getAssignedMap(task);
    const taskAns = state.answers[task.uid] || {};
    const isGraded = Boolean(taskRes);

    const leftHtml = task.items
      .map((item) => {
        const val = taskAns[item.id] || { text: '', letter: '' };
        const res = taskRes ? taskRes.items.find((r) => r.itemId === item.id) : null;
        const stateCls = res
          ? res.isFullyCorrect
            ? 'state-correct'
            : res.isPartial
            ? 'state-partial'
            : 'state-wrong'
          : '';
        const hideCls = state.reviewOnlyWrong && res && res.isFullyCorrect ? 'is-hidden-by-filter' : '';
        const activeCls =
          !isGraded &&
          state.activePairItem &&
          state.activePairItem.taskUid === task.uid &&
          state.activePairItem.itemId === item.id
            ? 'is-active-pair'
            : '';

        const hasHiddenLetters = item.maskTokens.some((t) => t.isAlpha && !t.revealed);

        return `
          <div class="q-item ${stateCls} ${hideCls} ${activeCls}" data-pair-row="${task.uid}::${item.id}">
            <div class="q-top-line">
              <span class="q-num">${item.num}.</span>
              <div class="q-sentence">
                ${escapeHtml(item.stemBefore)} <span style="color:var(--accent);font-weight:700;">[…]</span>${escapeHtml(item.stemAfter)}
              </div>
            </div>

            <div class="mask-row">
              <div class="mask-pattern" aria-label="Podpowiedź literowa">${renderMaskTokens(item.maskTokens)}</div>
              ${
                !isGraded && !state.exam.strictMode && hasHiddenLetters
                  ? `<span class="hint-btn-wrap"><button type="button" class="btn btn-ghost btn-xs" data-action="reveal-letter" data-task="${task.uid}" data-item="${item.id}">+1 litera</button></span>`
                  : ''
              }
            </div>

            <div class="q-controls">
              <input
                type="text"
                class="answer-input ${res ? (res.detail.textOk ? 'is-ok' : 'is-err') : ''}"
                placeholder="Wpisz brakujące słowo/wyrażenie..."
                value="${escapeHtml(val.text || '')}"
                data-input-type="maskedMatch-text"
                data-task="${task.uid}"
                data-item="${item.id}"
                autocomplete="off"
                spellcheck="false"
                ${isGraded ? 'disabled' : ''}
              />
              <select
                class="match-select ${res ? (res.detail.matchOk ? 'is-ok' : 'is-err') : ''}"
                data-input-type="maskedMatch-letter"
                data-task="${task.uid}"
                data-item="${item.id}"
                aria-label="Wybierz opis dla punktu ${item.num}"
                ${isGraded ? 'disabled' : ''}
              >
                <option value="">Opis: —</option>
                ${task.options
                  .map(
                    (opt) =>
                      `<option value="${opt.letter}" ${val.letter === opt.letter ? 'selected' : ''}>Opis ${opt.letter}</option>`
                  )
                  .join('')}
              </select>
            </div>

            ${
              res
                ? `
              <div class="q-feedback ${res.isFullyCorrect ? 'fb-ok' : res.isPartial ? 'fb-partial' : 'fb-err'}">
                <div>
                  ${res.detail.textOk ? '✓' : '✗'} Uzupełnienie: <span class="fb-answer">${escapeHtml(item.answer)}</span>
                  <span class="fb-note">(${escapeHtml(item.plHint)})</span>
                </div>
                <div>
                  ${res.detail.matchOk ? '✓' : '✗'} Poprawny opis: <span class="fb-answer">${item.correctLetter}</span> —
                  <span class="fb-note">${escapeHtml(item.correctDescription)}</span>
                </div>
              </div>`
                : ''
            }
          </div>`;
      })
      .join('');

    const rightHtml = `
      <div class="match-options-panel">
        <div class="match-options-head">
          <span>Opisy do dopasowania (${task.options.length})</span>
          <span class="badge badge-warn">${task.distractorCount} błędne</span>
        </div>
        <div class="desc-list">
          ${task.options
            .map((opt) => {
              const assignedNums = assignedMap[opt.letter] || [];
              const distractorCls = isGraded && opt.isDistractor ? 'is-distractor-revealed' : '';
              return `
              <div
                class="desc-item ${!isGraded ? 'is-clickable' : ''} ${assignedNums.length && !isGraded ? 'is-assigned' : ''} ${distractorCls}"
                data-action="pick-desc"
                data-task="${task.uid}"
                data-letter="${opt.letter}"
                title="${!isGraded ? 'Kliknij wiersz po lewej, a potem ten opis, aby przypisać' : ''}"
              >
                <span class="desc-letter">${opt.letter}</span>
                <span>
                  ${escapeHtml(opt.text)}
                  ${isGraded && opt.isDistractor ? ' <strong style="color:var(--warn);">(dodatkowy / błędny)</strong>' : ''}
                </span>
                ${
                  assignedNums.length
                    ? `<span class="desc-assigned-tag">→ #${assignedNums.join(', #')}</span>`
                    : ''
                }
              </div>`;
            })
            .join('')}
        </div>
      </div>`;

    return `<div class="match-layout"><div class="match-items">${leftHtml}</div>${rightHtml}</div>`;
  }

  // --- Task Type 2: PL -> EN with letter hints ---
  function renderPlToEnBody(task, taskRes) {
    const taskAns = state.answers[task.uid] || {};
    const isGraded = Boolean(taskRes);

    return `
      <div class="match-items">
        ${task.items
          .map((item) => {
            const val = taskAns[item.id] || '';
            const res = taskRes ? taskRes.items.find((r) => r.itemId === item.id) : null;
            const stateCls = res ? (res.isFullyCorrect ? 'state-correct' : 'state-wrong') : '';
            const hideCls = state.reviewOnlyWrong && res && res.isFullyCorrect ? 'is-hidden-by-filter' : '';
            const hasHiddenLetters = item.maskTokens.some((t) => t.isAlpha && !t.revealed);

            return `
            <div class="q-item ${stateCls} ${hideCls}">
              <div class="q-top-line">
                <span class="q-num">${item.num}.</span>
                <div class="q-sentence">
                  ${escapeHtml(item.sentenceBefore)}
                  <span class="pl-cue">PL: ${escapeHtml(item.pl)}</span>
                  ${escapeHtml(item.sentenceAfter)}
                </div>
              </div>

              <div class="mask-row">
                <div class="mask-pattern" aria-label="Podpowiedź literowa">${renderMaskTokens(item.maskTokens)}</div>
                ${
                  !isGraded && !state.exam.strictMode && hasHiddenLetters
                    ? `<span class="hint-btn-wrap"><button type="button" class="btn btn-ghost btn-xs" data-action="reveal-letter" data-task="${task.uid}" data-item="${item.id}">+1 litera</button></span>`
                    : ''
                }
              </div>

              <div class="q-controls">
                <input
                  type="text"
                  class="answer-input ${res ? (res.isFullyCorrect ? 'is-ok' : 'is-err') : ''}"
                  placeholder="Wpisz tłumaczenie po angielsku..."
                  value="${escapeHtml(val)}"
                  data-input-type="text"
                  data-task="${task.uid}"
                  data-item="${item.id}"
                  autocomplete="off"
                  spellcheck="false"
                  ${isGraded ? 'disabled' : ''}
                />
              </div>

              ${
                res
                  ? `
                <div class="q-feedback ${res.isFullyCorrect ? 'fb-ok' : 'fb-err'}">
                  <div>${res.isFullyCorrect ? '✓ Poprawnie!' : '✗ Poprawna odpowiedź:'} <span class="fb-answer">${escapeHtml(item.answer)}</span></div>
                  ${item.explanation ? `<div class="fb-note">${escapeHtml(item.explanation)}</div>` : ''}
                </div>`
                  : ''
              }
            </div>`;
          })
          .join('')}
      </div>`;
  }

  // --- Task Type 3 / 6: Word -> Definition Matching ---
  function renderWordMatchBody(task, taskRes) {
    const assignedMap = getAssignedMap(task);
    const taskAns = state.answers[task.uid] || {};
    const isGraded = Boolean(taskRes);

    const leftHtml = task.items
      .map((item) => {
        const val = taskAns[item.id] || '';
        const res = taskRes ? taskRes.items.find((r) => r.itemId === item.id) : null;
        const stateCls = res ? (res.isFullyCorrect ? 'state-correct' : 'state-wrong') : '';
        const hideCls = state.reviewOnlyWrong && res && res.isFullyCorrect ? 'is-hidden-by-filter' : '';
        const activeCls =
          !isGraded &&
          state.activePairItem &&
          state.activePairItem.taskUid === task.uid &&
          state.activePairItem.itemId === item.id
            ? 'is-active-pair'
            : '';

        return `
          <div class="q-item ${stateCls} ${hideCls} ${activeCls}" data-pair-row="${task.uid}::${item.id}">
            <div class="wm-row">
              <div class="wm-term-wrap">
                <span class="q-num">${item.num}.</span>
                <span class="wm-term">${escapeHtml(item.term)}</span>
              </div>
              <select
                class="match-select ${res ? (res.isFullyCorrect ? 'is-ok' : 'is-err') : ''}"
                data-input-type="letter"
                data-task="${task.uid}"
                data-item="${item.id}"
                aria-label="Wybierz definicję dla ${escapeHtml(item.term)}"
                ${isGraded ? 'disabled' : ''}
              >
                <option value="">Wybierz —</option>
                ${task.options
                  .map(
                    (opt) =>
                      `<option value="${opt.letter}" ${val === opt.letter ? 'selected' : ''}>${opt.letter}</option>`
                  )
                  .join('')}
              </select>
            </div>
            ${
              res
                ? `
              <div class="q-feedback ${res.isFullyCorrect ? 'fb-ok' : 'fb-err'}">
                <div>
                  ${res.isFullyCorrect ? '✓ Poprawnie:' : '✗ Poprawna para:'}
                  <span class="fb-answer">${item.correctLetter}</span>
                  <span class="fb-note">(${escapeHtml(item.pl)}) — ${escapeHtml(item.correctDefinition)}</span>
                </div>
              </div>`
                : ''
            }
          </div>`;
      })
      .join('');

    const rightHtml = `
      <div class="match-options-panel">
        <div class="match-options-head">
          <span>Definicje (${task.options.length})</span>
          <span style="font-weight:500;font-size:0.75rem;">Kliknij hasło → kliknij opis</span>
        </div>
        <div class="desc-list">
          ${task.options
            .map((opt) => {
              const assignedNums = assignedMap[opt.letter] || [];
              const distractorCls = isGraded && opt.isDistractor ? 'is-distractor-revealed' : '';
              return `
              <div
                class="desc-item ${!isGraded ? 'is-clickable' : ''} ${assignedNums.length && !isGraded ? 'is-assigned' : ''} ${distractorCls}"
                data-action="pick-desc"
                data-task="${task.uid}"
                data-letter="${opt.letter}"
              >
                <span class="desc-letter">${opt.letter}</span>
                <span>
                  ${escapeHtml(opt.text)}
                  ${isGraded && opt.isDistractor ? ' <strong style="color:var(--warn);">(dodatkowa)</strong>' : ''}
                </span>
                ${
                  assignedNums.length
                    ? `<span class="desc-assigned-tag">→ #${assignedNums.join(', #')}</span>`
                    : ''
                }
              </div>`;
            })
            .join('')}
        </div>
      </div>`;

    return `<div class="match-layout"><div class="match-items">${leftHtml}</div>${rightHtml}</div>`;
  }

  // --- Bonus Task: Technical Collocations ---
  function renderCollocationsBody(task, taskRes) {
    const assignedMap = getAssignedMap(task);
    const taskAns = state.answers[task.uid] || {};
    const isGraded = Boolean(taskRes);

    const leftHtml = task.items
      .map((item) => {
        const val = taskAns[item.id] || '';
        const res = taskRes ? taskRes.items.find((r) => r.itemId === item.id) : null;
        const stateCls = res ? (res.isFullyCorrect ? 'state-correct' : 'state-wrong') : '';
        const hideCls = state.reviewOnlyWrong && res && res.isFullyCorrect ? 'is-hidden-by-filter' : '';
        const activeCls =
          !isGraded &&
          state.activePairItem &&
          state.activePairItem.taskUid === task.uid &&
          state.activePairItem.itemId === item.id
            ? 'is-active-pair'
            : '';

        return `
          <div class="q-item ${stateCls} ${hideCls} ${activeCls}" data-pair-row="${task.uid}::${item.id}">
            <div class="wm-row">
              <div class="wm-term-wrap">
                <span class="q-num">${item.num}.</span>
                <span class="wm-term">${escapeHtml(item.left)} + …</span>
              </div>
              <select
                class="match-select ${res ? (res.isFullyCorrect ? 'is-ok' : 'is-err') : ''}"
                data-input-type="letter"
                data-task="${task.uid}"
                data-item="${item.id}"
                ${isGraded ? 'disabled' : ''}
              >
                <option value="">Wybierz —</option>
                ${task.options
                  .map(
                    (opt) =>
                      `<option value="${opt.letter}" ${val === opt.letter ? 'selected' : ''}>${opt.letter}. ${escapeHtml(opt.text)}</option>`
                  )
                  .join('')}
              </select>
            </div>
            ${
              res
                ? `
              <div class="q-feedback ${res.isFullyCorrect ? 'fb-ok' : 'fb-err'}">
                <div>${res.isFullyCorrect ? '✓' : '✗'} <span class="fb-answer">${escapeHtml(item.left)} ${escapeHtml(item.right)}</span> <span class="fb-note">(${escapeHtml(item.pl)})</span></div>
              </div>`
                : ''
            }
          </div>`;
      })
      .join('');

    const rightHtml = `
      <div class="match-options-panel">
        <div class="match-options-head"><span>Drugi człon kolokacji</span></div>
        <div class="desc-list">
          ${task.options
            .map((opt) => {
              const assignedNums = assignedMap[opt.letter] || [];
              return `
              <div
                class="desc-item ${!isGraded ? 'is-clickable' : ''} ${assignedNums.length && !isGraded ? 'is-assigned' : ''}"
                data-action="pick-desc"
                data-task="${task.uid}"
                data-letter="${opt.letter}"
              >
                <span class="desc-letter">${opt.letter}</span>
                <span style="font-weight:600;">${escapeHtml(opt.text)}</span>
                ${
                  assignedNums.length
                    ? `<span class="desc-assigned-tag">→ #${assignedNums.join(', #')}</span>`
                    : ''
                }
              </div>`;
            })
            .join('')}
        </div>
      </div>`;

    return `<div class="match-layout"><div class="match-items">${leftHtml}</div>${rightHtml}</div>`;
  }

  // --- Task Type 4: ABCD Multiple Choice ---
  function renderAbcdBody(task, taskRes) {
    const taskAns = state.answers[task.uid] || {};
    const isGraded = Boolean(taskRes);

    return `
      <div class="abcd-list">
        ${task.items
          .map((item) => {
            const val = taskAns[item.id];
            const chosenIdx = val !== undefined && val !== null && val !== '' ? Number(val) : -1;
            const res = taskRes ? taskRes.items.find((r) => r.itemId === item.id) : null;
            const stateCls = res ? (res.isFullyCorrect ? 'state-correct' : 'state-wrong') : '';
            const hideCls = state.reviewOnlyWrong && res && res.isFullyCorrect ? 'is-hidden-by-filter' : '';

            return `
            <div class="q-item ${stateCls} ${hideCls}">
              <div class="q-top-line">
                <span class="q-num">${item.num}.</span>
                <div class="q-sentence" style="font-weight:600;">${escapeHtml(item.question)}</div>
              </div>
              <div class="abcd-options">
                ${item.options
                  .map((opt, idx) => {
                    let optCls = '';
                    if (!isGraded) {
                      if (chosenIdx === idx) optCls = 'is-selected';
                    } else {
                      if (idx === item.correctIndex) optCls = 'is-correct-choice';
                      else if (idx === chosenIdx) optCls = 'is-wrong-choice';
                    }
                    return `
                    <button
                      type="button"
                      class="abcd-opt ${optCls}"
                      data-action="pick-abcd"
                      data-task="${task.uid}"
                      data-item="${item.id}"
                      data-idx="${idx}"
                      ${isGraded ? 'disabled' : ''}
                    >
                      <span class="abcd-letter">${opt.letter}</span>
                      <span>${escapeHtml(opt.text)}</span>
                    </button>`;
                  })
                  .join('')}
              </div>
              ${
                res
                  ? `
                <div class="q-feedback ${res.isFullyCorrect ? 'fb-ok' : 'fb-err'}">
                  <div>
                    ${res.isFullyCorrect ? '✓ Poprawna odpowiedź!' : `✗ Poprawna odpowiedź: <span class="fb-answer">${item.correctLetter}. ${escapeHtml(item.correctText)}</span>`}
                  </div>
                  ${item.explanation ? `<div class="fb-note">${escapeHtml(item.explanation)}</div>` : ''}
                </div>`
                  : ''
              }
            </div>`;
          })
          .join('')}
      </div>`;
  }

  // --- Task Type 5: Word Bank in Context ---
  function isBankWordUsed(task, bankWord) {
    const taskAns = state.answers[task.uid] || {};
    const normBank = window.ExamEngine.normalizeText(bankWord);
    const stem = normBank.length > 4 ? normBank.slice(0, Math.max(4, normBank.length - 1)) : normBank;

    for (const val of Object.values(taskAns)) {
      if (typeof val !== 'string' || !val.trim()) continue;
      const normVal = window.ExamEngine.normalizeText(val);
      if (normVal === normBank) return true;
      // Match simple inflections (control -> controlled, withstand -> withstanding, reduce -> reduces)
      if (!normBank.includes(' ') && normVal.startsWith(stem) && normVal.length <= normBank.length + 4) {
        return true;
      }
    }
    return false;
  }

  function renderContextFillBody(task, taskRes) {
    const taskAns = state.answers[task.uid] || {};
    const isGraded = Boolean(taskRes);

    const bankHtml = `
      <div class="word-bank">
        <div class="word-bank-head">
          <span>Bank wyrazów (kliknij lukę, a potem wyraz, lub wpisz ręcznie)</span>
          <span class="badge badge-warn">${task.extraWordsCount} wyrazy dodatkowe</span>
        </div>
        <div class="word-bank-chips">
          ${task.wordBank
            .map((w) => {
              const used = isBankWordUsed(task, w);
              return `<button type="button" class="bank-chip ${used ? 'is-used' : ''}" data-action="insert-bank-word" data-task="${task.uid}" data-word="${escapeHtml(w)}" ${isGraded ? 'disabled' : ''}>${escapeHtml(w)}</button>`;
            })
            .join('')}
        </div>
      </div>`;

    const itemsHtml = task.items
      .map((item) => {
        const val = taskAns[item.id] || '';
        const res = taskRes ? taskRes.items.find((r) => r.itemId === item.id) : null;
        const stateCls = res ? (res.isFullyCorrect ? 'state-correct' : 'state-wrong') : '';
        const hideCls = state.reviewOnlyWrong && res && res.isFullyCorrect ? 'is-hidden-by-filter' : '';

        return `
          <div class="q-item ${stateCls} ${hideCls}">
            <div class="q-top-line">
              <span class="q-num">${item.num}.</span>
              <div class="q-sentence">
                ${escapeHtml(item.sentenceBefore)}
                <input
                  type="text"
                  class="inline-blank ${res ? (res.isFullyCorrect ? 'is-ok' : 'is-err') : ''}"
                  value="${escapeHtml(val)}"
                  placeholder="wpisz wyraz..."
                  data-input-type="context-blank"
                  data-task="${task.uid}"
                  data-item="${item.id}"
                  autocomplete="off"
                  spellcheck="false"
                  ${isGraded ? 'disabled' : ''}
                />
                ${escapeHtml(item.sentenceAfter)}
              </div>
            </div>
            ${
              res
                ? `
              <div class="q-feedback ${res.isFullyCorrect ? 'fb-ok' : 'fb-err'}">
                <div>
                  ${res.isFullyCorrect ? '✓ Poprawnie!' : '✗ Poprawna odpowiedź:'}
                  <span class="fb-answer">${escapeHtml(item.answer)}</span>
                  ${item.needsFormChange ? `<span class="badge badge-neutral" style="margin-left:0.35rem;">forma od: ${escapeHtml(item.bankWord)}</span>` : ''}
                </div>
                ${item.explanation ? `<div class="fb-note">${escapeHtml(item.explanation)}</div>` : ''}
              </div>`
                : ''
            }
          </div>`;
      })
      .join('');

    return `${bankHtml}<div class="context-list">${itemsHtml}</div>`;
  }

  // =========================================================================
  // VIEW 3: STUDY (GLOSSARY & FLASHCARDS)
  // =========================================================================
  function getFilteredGlossary() {
    const all = getAllGlossary();
    const q = state.study.search.trim().toLowerCase();
    return all.filter((entry) => {
      if (state.study.topicFilter !== 'all' && entry.topicId !== state.study.topicFilter) {
        return false;
      }
      if (!q) return true;
      return (
        entry.en.toLowerCase().includes(q) ||
        entry.pl.toLowerCase().includes(q) ||
        entry.def.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q)
      );
    });
  }

  function ensureFlashcardDeck() {
    const filtered = getFilteredGlossary();
    if (!state.study.fcDeck.length || state.study.fcDeck._key !== `${state.study.topicFilter}`) {
      const deck = filtered.slice();
      deck._key = `${state.study.topicFilter}`;
      state.study.fcDeck = deck;
      state.study.fcIndex = 0;
      state.study.fcFlipped = false;
    }
    return state.study.fcDeck;
  }

  function renderGlossaryCardsHtml(list) {
    if (!list.length) {
      return `<div class="card" style="grid-column:1/-1;"><p style="margin:0;color:var(--text-secondary);">Brak haseł pasujących do wyszukiwania.</p></div>`;
    }
    return list
      .map(
        (item) => `
      <article class="glossary-card">
        <div class="glossary-head">
          <div class="glossary-en">${escapeHtml(item.en)}</div>
          <span class="badge ${item.badgeClass}">${item.topicShort}</span>
        </div>
        <div class="glossary-pl">${escapeHtml(item.pl)}</div>
        <div class="glossary-def">${escapeHtml(item.def)}</div>
        <div class="glossary-ex">„${escapeHtml(item.example)}”</div>
      </article>`
      )
      .join('');
  }

  function renderStudyView() {
    const masteredSet = new Set(store.masteredFlashcards);
    const allGlossary = getAllGlossary();

    const headerHtml = `
      <div class="study-toolbar">
        <div class="study-tabs">
          <button type="button" class="study-tab ${state.study.subTab === 'glossary' ? 'is-active' : ''}" data-study-tab="glossary">
            Słowniczek (${allGlossary.length})
          </button>
          <button type="button" class="study-tab ${state.study.subTab === 'flashcards' ? 'is-active' : ''}" data-study-tab="flashcards">
            Fiszki interaktywne
          </button>
        </div>

        <div class="segmented">
          ${[
            ['all', 'Wszystkie'],
            ['gps', 'GPS'],
            ['otis', 'OTIS'],
            ['space', 'Space Elevator']
          ]
            .map(
              ([id, lbl]) => `
            <button type="button" class="seg-btn ${state.study.topicFilter === id ? 'is-active' : ''}" data-study-topic="${id}">${lbl}</button>`
            )
            .join('')}
        </div>
      </div>
    `;

    if (state.study.subTab === 'glossary') {
      const list = getFilteredGlossary();
      return `
        ${headerHtml}
        <div class="glossary-filters">
          <input
            type="search"
            class="input-inline glossary-search"
            id="glossary-search-input"
            placeholder="Szukaj po angielsku, polsku lub po definicji..."
            value="${escapeHtml(state.study.search)}"
          />
          <button type="button" class="btn btn-secondary btn-sm" data-action="toggle-blur-pl">
            ${state.study.blurPl ? '👁 Pokaż tłumaczenia PL' : '🙈 Ukryj PL (sprawdź się)'}
          </button>
          <span class="badge badge-neutral" id="glossary-count-badge">Wyników: ${list.length}</span>
        </div>

        <div class="glossary-grid ${state.study.blurPl ? 'blur-translations' : ''}" id="glossary-grid">
          ${renderGlossaryCardsHtml(list)}
        </div>
      `;
    }

    // Flashcards Sub-tab
    const deck = ensureFlashcardDeck();
    if (!deck.length) {
      return `${headerHtml}<div class="card"><p>Brak fiszek dla wybranego filtra.</p></div>`;
    }
    const idx = Math.min(state.study.fcIndex, deck.length - 1);
    const card = deck[idx];
    const isMastered = masteredSet.has(card.uid);
    const masteredInDeck = deck.filter((c) => masteredSet.has(c.uid)).length;

    let frontTitle = card.en;
    let frontSub = card.category;
    let backTitle = card.pl;
    let backSub = `${card.def} — „${card.example}”`;

    if (state.study.fcMode === 'pl-en') {
      frontTitle = card.pl;
      frontSub = `Przetłumacz na angielski (${card.category})`;
      backTitle = card.en;
      backSub = `${card.def} — „${card.example}”`;
    } else if (state.study.fcMode === 'def-en') {
      frontTitle = card.def;
      frontSub = 'Jaki to termin techniczny?';
      backTitle = `${card.en} (${card.pl})`;
      backSub = `„${card.example}”`;
    }

    return `
      ${headerHtml}
      <div class="flashcard-wrap">
        <div class="flashcard-controls-top">
          <div class="segmented">
            ${[
              ['en-pl', 'EN → PL'],
              ['pl-en', 'PL → EN'],
              ['def-en', 'Definicja → Termin']
            ]
              .map(
                ([m, lbl]) => `
              <button type="button" class="seg-btn ${state.study.fcMode === m ? 'is-active' : ''}" data-fc-mode="${m}">${lbl}</button>`
              )
              .join('')}
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <span class="badge badge-ok">Opanowane: ${masteredInDeck}/${deck.length}</span>
            <button type="button" class="btn btn-secondary btn-xs" data-action="fc-shuffle">🔀 Tasuj</button>
          </div>
        </div>

        <div class="flashcard-scene">
          <div class="flashcard ${state.study.fcFlipped ? 'is-flipped' : ''}" id="active-flashcard" data-action="fc-flip" tabindex="0" role="button" aria-label="Odwróć fiszkę">
            <div class="flashcard-face flashcard-front">
              <div class="fc-tag-row">
                <span class="badge ${card.badgeClass}">${card.topicShort}</span>
                <span class="badge badge-neutral">${idx + 1} / ${deck.length}</span>
              </div>
              <div class="fc-main-text">${escapeHtml(frontTitle)}</div>
              <div class="fc-sub-text">${escapeHtml(frontSub)}</div>
              <div class="fc-hint-footer">Kliknij kartę lub naciśnij Spację, aby odkryć odpowiedź</div>
            </div>

            <div class="flashcard-face flashcard-back">
              <div class="fc-tag-row">
                <span class="badge ${card.badgeClass}">${card.topicShort}</span>
                <span class="badge ${isMastered ? 'badge-ok' : 'badge-neutral'}">${isMastered ? '✓ Opanowane' : 'W nauce'}</span>
              </div>
              <div class="fc-main-text">${escapeHtml(backTitle)}</div>
              <div class="fc-sub-text">${escapeHtml(backSub)}</div>
              <div class="fc-hint-footer">Oceń znajomość poniżej lub użyj strzałek ← / →</div>
            </div>
          </div>
        </div>

        <div class="flashcard-actions">
          <button type="button" class="btn btn-secondary" data-action="fc-prev">← Poprzednia</button>
          <button type="button" class="btn btn-danger-soft" data-action="fc-again">Do powtórki</button>
          <button type="button" class="btn btn-success" data-action="fc-know">✓ Umiem</button>
          <button type="button" class="btn btn-secondary" data-action="fc-next">Następna →</button>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // VIEW 4: STATS & HISTORY
  // =========================================================================
  function renderStatsView() {
    const hist = store.history;
    const totalAttempts = hist.length;
    const avgPct = totalAttempts
      ? Math.round(hist.reduce((a, h) => a + h.percent, 0) / totalAttempts)
      : 0;
    const bestPct = totalAttempts ? Math.max(...hist.map((h) => h.percent)) : 0;
    const bestGrade = totalAttempts ? window.ExamEngine.computeGrade(bestPct).grade : '—';

    // Aggregate topic accuracy across history
    const topicAgg = {
      gps: { name: 'GPS', badgeClass: 'badge-gps', earned: 0, max: 0 },
      otis: { name: 'OTIS', badgeClass: 'badge-otis', earned: 0, max: 0 },
      space: { name: 'Space Elevator', badgeClass: 'badge-space', earned: 0, max: 0 }
    };
    for (const h of hist) {
      for (const tp of h.byTopic || []) {
        if (topicAgg[tp.topicId]) {
          topicAgg[tp.topicId].earned += tp.earned;
          topicAgg[tp.topicId].max += tp.max;
        }
      }
    }

    const mistakeEntries = store.mistakes
      .map((id) => ({ id, meta: findItemMetaById(id) }))
      .filter((x) => x.meta);

    return `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Ukończone kolokwia</div>
          <div class="kpi-value">${totalAttempts}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Średni wynik</div>
          <div class="kpi-value">${totalAttempts ? `${avgPct}%` : '—'}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Najlepsza ocena</div>
          <div class="kpi-value">${bestGrade}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Błędy do powtórki</div>
          <div class="kpi-value" style="color:${store.mistakes.length ? 'var(--err)' : 'var(--ok)'};">${store.mistakes.length}</div>
        </div>
      </div>

      <div class="card" style="margin-bottom:1.35rem;">
        <div class="section-head">
          <h2>Gotowość według tematów</h2>
          <span>Średnia ze wszystkich ukończonych kolokwiów</span>
        </div>
        <div class="results-breakdown" style="margin:0;">
          ${Object.values(topicAgg)
            .map((tp) => {
              const p = tp.max > 0 ? Math.round((tp.earned / tp.max) * 100) : 0;
              return `
              <div class="topic-score-card">
                <div class="topic-score-head">
                  <span class="badge ${tp.badgeClass}">${tp.name}</span>
                  <span style="font-family:var(--font-mono);">${tp.max > 0 ? `${p}% (${tp.earned}/${tp.max} pkt)` : 'Brak danych'}</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${p}%"></div>
                </div>
              </div>`;
            })
            .join('')}
        </div>
      </div>

      <div class="card" style="margin-bottom:1.35rem;">
        <div class="section-head">
          <h2>Kolejka słabych punktów (${mistakeEntries.length})</h2>
          ${
            mistakeEntries.length > 0
              ? `<button class="btn btn-danger-soft btn-sm" data-action="launch-mistakes" type="button">Poćwicz teraz →</button>`
              : ''
          }
        </div>
        ${
          mistakeEntries.length === 0
            ? `<p style="color:var(--text-secondary);margin:0;">Nie masz obecnie żadnych błędnych pytań na liście powtórek.</p>`
            : `
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
            ${mistakeEntries
              .slice(0, 35)
              .map((m) => {
                const rawLabel = String(m.meta.label);
                const shortLabel = rawLabel.length > 46 ? `${rawLabel.slice(0, 46).trim()}…` : rawLabel;
                return `
              <span class="badge ${m.meta.badgeClass}" title="${escapeHtml(rawLabel)}">
                ${escapeHtml(m.meta.topicShort)}: ${escapeHtml(shortLabel)}
              </span>`;
              })
              .join('')}
          </div>`
        }
      </div>

      <div class="card">
        <div class="section-head">
          <h2>Historia podejść</h2>
          ${
            hist.length > 0
              ? `<button class="btn btn-ghost btn-xs" data-action="clear-history" type="button">Wyczyść historię</button>`
              : ''
          }
        </div>
        ${
          hist.length === 0
            ? `<p style="color:var(--text-secondary);margin:0;">Brak ukończonych prób. Wygeneruj swoje pierwsze kolokwium w zakładce Generator.</p>`
            : `
          <div class="history-table-wrap">
            <table class="history-table">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Arkusz</th>
                  <th>Kod</th>
                  <th>Wynik</th>
                  <th>Ocena</th>
                  <th>Czas</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${hist
                  .map((h) => {
                    const dt = new Date(h.date).toLocaleString('pl-PL', {
                      day: '2-digit',
                      month: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit'
                    });
                    const gCls = window.ExamEngine.computeGrade(h.percent).cls;
                    return `
                    <tr>
                      <td>${dt}</td>
                      <td><strong>${escapeHtml(h.title)}</strong></td>
                      <td><code style="font-family:var(--font-mono);">${escapeHtml(h.seed)}</code></td>
                      <td style="font-family:var(--font-mono);">${h.earned}/${h.max} pkt (${h.percent}%)</td>
                      <td><span class="badge ${gCls}">${h.grade}</span></td>
                      <td style="font-family:var(--font-mono);">${formatTime(h.elapsedSec)}</td>
                      <td>
                        ${
                          h.mode !== 'mistakes'
                            ? `<button type="button" class="btn btn-secondary btn-xs" data-action="replay-history" data-mode="${escapeHtml(h.mode)}" data-seed="${escapeHtml(h.seed)}">Powtórz</button>`
                            : ''
                        }
                      </td>
                    </tr>`;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>`
        }
      </div>
    `;
  }

  // --- Master Render ---
  function render() {
    applyTheme();
    updateNavUI();
    const root = document.getElementById('app-root');
    if (!root) return;

    if (state.view === 'home') root.innerHTML = renderHomeView();
    else if (state.view === 'exam') root.innerHTML = renderExamView();
    else if (state.view === 'study') root.innerHTML = renderStudyView();
    else if (state.view === 'stats') root.innerHTML = renderStatsView();
  }

  // --- Re-render only a single task card (preserves scroll/focus smoothly!) ---
  function refreshTaskCard(taskUid) {
    if (!state.exam) return;
    const task = state.exam.tasks.find((t) => t.uid === taskUid);
    const el = document.getElementById(taskUid);
    if (!task || !el) return;
    const taskRes = state.graded
      ? state.graded.taskResults.find((tr) => tr.uid === task.uid)
      : null;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = renderTaskCard(task, taskRes);
    el.replaceWith(wrapper.firstElementChild);
    updateExamProgressDOM();
  }

  // --- Event Delegation ---
  function bindEvents() {
    // Theme toggle
    document.getElementById('btn-theme-toggle').addEventListener('click', () => {
      store.theme = store.theme === 'dark' ? 'light' : 'dark';
      saveStore();
      applyTheme();
    });

    // Brand Home
    document.getElementById('btn-brand-home').addEventListener('click', () => {
      if (state.view === 'exam' && !state.graded && countAnswered().answered > 0) {
        if (!confirm('Masz niezapisane odpowiedzi w bieżącym kolokwium. Wrócić do menu?')) return;
      }
      stopTimer();
      state.view = 'home';
      render();
    });

    // Top Nav
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-view');
        if (state.view === 'exam' && target !== 'home' && !state.graded && countAnswered().answered > 0) {
          if (!confirm('Opuścić bieżące kolokwium? Dotychczasowe odpowiedzi zostaną utracone.')) return;
        }
        stopTimer();
        state.view = target;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Main Root Click Delegation
    const root = document.getElementById('app-root');

    root.addEventListener('click', (e) => {
      const target = e.target;

      // Config segmented buttons
      const segBtn = target.closest('[data-cfg]');
      if (segBtn) {
        const key = segBtn.getAttribute('data-cfg');
        const rawVal = segBtn.getAttribute('data-val');
        state.config[key] =
          key === 'timerMinutes' || key === 'customItemsPerTask' || key === 'wordMatchDistractors'
            ? Number(rawVal)
            : rawVal;
        render();
        return;
      }

      // Study sub-tabs & filters
      const studyTab = target.closest('[data-study-tab]');
      if (studyTab) {
        state.study.subTab = studyTab.getAttribute('data-study-tab');
        render();
        return;
      }

      const studyTopic = target.closest('[data-study-topic]');
      if (studyTopic) {
        state.study.topicFilter = studyTopic.getAttribute('data-study-topic');
        state.study.fcDeck = [];
        render();
        return;
      }

      const fcModeBtn = target.closest('[data-fc-mode]');
      if (fcModeBtn) {
        state.study.fcMode = fcModeBtn.getAttribute('data-fc-mode');
        state.study.fcFlipped = false;
        render();
        return;
      }

      // Jump to task
      const jumpBtn = target.closest('[data-jump]');
      if (jumpBtn) {
        const id = jumpBtn.getAttribute('data-jump');
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      // Named Actions
      const actionEl = target.closest('[data-action]');
      if (actionEl) {
        const action = actionEl.getAttribute('data-action');

        if (action === 'launch-groupA') {
          startNewExam('groupA');
          return;
        }
        if (action === 'launch-groupB') {
          startNewExam('groupB');
          return;
        }
        if (action === 'launch-mistakes') {
          startNewExam('mistakes');
          return;
        }
        if (action === 'launch-custom') {
          if (!state.config.customTopics.length || !state.config.customTypes.length) {
            showToast('Wybierz przynajmniej jeden temat i jeden typ zadania.');
            return;
          }
          startNewExam('custom');
          return;
        }
        if (action === 'back-home') {
          if (!state.graded && countAnswered().answered > 0) {
            if (!confirm('Wrócić do menu? Obecne odpowiedzi w tym arkuszu przepadną.')) return;
          }
          stopTimer();
          state.view = 'home';
          render();
          return;
        }
        if (action === 'copy-seed' && state.exam) {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(state.exam.seed).catch(() => {});
          }
          showToast(`Skopiowano kod arkusza: ${state.exam.seed}`);
          return;
        }
        if (action === 'print-exam') {
          window.print();
          return;
        }
        if (action === 'submit-exam') {
          const { answered, total } = countAnswered();
          if (answered < total) {
            const left = total - answered;
            if (!confirm(`Pozostało ${left} nieuzupełnionych punktów. Sprawdzić kolokwium mimo to?`)) {
              return;
            }
          }
          submitExam();
          return;
        }
        if (action === 'regenerate-same-mode' && state.exam) {
          startNewExam(state.exam.mode, { seed: '' });
          return;
        }
        if (action === 'retry-exact-seed' && state.exam) {
          startNewExam(state.exam.mode, { seed: state.exam.seed });
          return;
        }
        if (action === 'retry-mistakes-now' && state.graded) {
          startNewExam('mistakes', { mistakeIds: state.graded.wrongItemIds.slice() });
          return;
        }
        if (action === 'toggle-wrong-filter') {
          state.reviewOnlyWrong = !state.reviewOnlyWrong;
          render();
          return;
        }
        if (action === 'reveal-letter') {
          const taskUid = actionEl.getAttribute('data-task');
          const itemId = actionEl.getAttribute('data-item');
          const task = state.exam.tasks.find((t) => t.uid === taskUid);
          const item = task && task.items.find((i) => i.id === itemId);
          if (item && item.maskTokens) {
            const hidden = item.maskTokens.filter((t) => t.isAlpha && !t.revealed);
            if (hidden.length > 0) {
              hidden[0].revealed = true;
              state.hintsUsed += 1;
              refreshTaskCard(taskUid);
            }
          }
          return;
        }
        if (action === 'pick-abcd') {
          if (state.graded) return;
          const taskUid = actionEl.getAttribute('data-task');
          const itemId = actionEl.getAttribute('data-item');
          const idx = Number(actionEl.getAttribute('data-idx'));
          state.answers[taskUid][itemId] = idx;
          refreshTaskCard(taskUid);
          return;
        }
        if (action === 'pick-desc') {
          if (state.graded) return;
          const taskUid = actionEl.getAttribute('data-task');
          const letter = actionEl.getAttribute('data-letter');
          const task = state.exam.tasks.find((t) => t.uid === taskUid);
          if (!task) return;

          // Determine which item receives this description: active pair item in same task, or first unassigned item
          let targetItemId =
            state.activePairItem && state.activePairItem.taskUid === taskUid
              ? state.activePairItem.itemId
              : null;

          if (!targetItemId) {
            const firstEmpty = task.items.find((it) => {
              const cur = state.answers[taskUid][it.id];
              return task.type === 'maskedMatch' ? !(cur && cur.letter) : !cur;
            });
            if (firstEmpty) targetItemId = firstEmpty.id;
          }

          if (!targetItemId) {
            showToast('Kliknij najpierw konkretne pytanie po lewej, aby zmienić jego dopasowanie.');
            return;
          }

          if (task.type === 'maskedMatch') {
            const cur = state.answers[taskUid][targetItemId] || { text: '', letter: '' };
            state.answers[taskUid][targetItemId] = { text: cur.text, letter };
          } else {
            state.answers[taskUid][targetItemId] = letter;
          }

          // Advance activePairItem to next unassigned item in same task for super-fast flow
          const nextUnassigned = task.items.find((it) => {
            const cur = state.answers[taskUid][it.id];
            return task.type === 'maskedMatch' ? !(cur && cur.letter) : !cur;
          });
          state.activePairItem = nextUnassigned ? { taskUid, itemId: nextUnassigned.id } : null;
          refreshTaskCard(taskUid);
          return;
        }
        if (action === 'insert-bank-word') {
          if (state.graded) return;
          const taskUid = actionEl.getAttribute('data-task');
          const word = actionEl.getAttribute('data-word');
          const task = state.exam.tasks.find((t) => t.uid === taskUid);
          if (!task) return;

          let targetItemId =
            state.activeBlank && state.activeBlank.taskUid === taskUid
              ? state.activeBlank.itemId
              : null;

          if (!targetItemId) {
            const firstEmpty = task.items.find(
              (it) => !state.answers[taskUid][it.id] || !state.answers[taskUid][it.id].trim()
            );
            targetItemId = firstEmpty ? firstEmpty.id : task.items[0].id;
          }

          state.answers[taskUid][targetItemId] = word;
          refreshTaskCard(taskUid);

          // Focus the inserted input (so student can quickly adjust -ed/-ing if needed!)
          const updatedInput = document.querySelector(
            `input[data-input-type="context-blank"][data-task="${taskUid}"][data-item="${targetItemId}"]`
          );
          if (updatedInput) {
            updatedInput.focus();
            updatedInput.setSelectionRange(word.length, word.length);
            state.activeBlank = { taskUid, itemId: targetItemId };
          }
          return;
        }
        if (action === 'toggle-blur-pl') {
          state.study.blurPl = !state.study.blurPl;
          render();
          return;
        }
        if (action === 'fc-flip') {
          state.study.fcFlipped = !state.study.fcFlipped;
          const fc = document.getElementById('active-flashcard');
          if (fc) fc.classList.toggle('is-flipped', state.study.fcFlipped);
          return;
        }
        if (action === 'fc-prev') {
          const deck = ensureFlashcardDeck();
          state.study.fcIndex = (state.study.fcIndex - 1 + deck.length) % deck.length;
          state.study.fcFlipped = false;
          render();
          return;
        }
        if (action === 'fc-next') {
          const deck = ensureFlashcardDeck();
          state.study.fcIndex = (state.study.fcIndex + 1) % deck.length;
          state.study.fcFlipped = false;
          render();
          return;
        }
        if (action === 'fc-know') {
          const deck = ensureFlashcardDeck();
          const card = deck[state.study.fcIndex];
          if (card && !store.masteredFlashcards.includes(card.uid)) {
            store.masteredFlashcards.push(card.uid);
            saveStore();
          }
          state.study.fcIndex = (state.study.fcIndex + 1) % deck.length;
          state.study.fcFlipped = false;
          render();
          return;
        }
        if (action === 'fc-again') {
          const deck = ensureFlashcardDeck();
          const card = deck[state.study.fcIndex];
          if (card) {
            store.masteredFlashcards = store.masteredFlashcards.filter((u) => u !== card.uid);
            saveStore();
          }
          state.study.fcIndex = (state.study.fcIndex + 1) % deck.length;
          state.study.fcFlipped = false;
          render();
          return;
        }
        if (action === 'fc-shuffle') {
          const deck = ensureFlashcardDeck();
          for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
          }
          state.study.fcIndex = 0;
          state.study.fcFlipped = false;
          render();
          showToast('Przetasowano talię fiszek!');
          return;
        }
        if (action === 'replay-history') {
          const mode = actionEl.getAttribute('data-mode');
          const seed = actionEl.getAttribute('data-seed');
          startNewExam(mode, { seed });
          return;
        }
        if (action === 'clear-history') {
          if (confirm('Wyczyścić całą historię podejść i listę błędów?')) {
            store.history = [];
            store.mistakes = [];
            store.recentIds = [];
            saveStore();
            render();
            showToast('Historia została wyczyszczona.');
          }
          return;
        }
      }

      // Clicking a pair row sets it as active target for quick right-column description click
      const pairRow = target.closest('[data-pair-row]');
      if (pairRow && !state.graded) {
        const [taskUid, itemId] = pairRow.getAttribute('data-pair-row').split('::');
        const alreadyActive =
          state.activePairItem &&
          state.activePairItem.taskUid === taskUid &&
          state.activePairItem.itemId === itemId;
        if (!alreadyActive && target.tagName !== 'SELECT') {
          state.activePairItem = { taskUid, itemId };
          document
            .querySelectorAll(`#${taskUid} .q-item.is-active-pair`)
            .forEach((el) => el.classList.remove('is-active-pair'));
          pairRow.classList.add('is-active-pair');
        }
      }
    });

    // Focus tracking for Word Bank insertion
    root.addEventListener('focusin', (e) => {
      const el = e.target;
      if (el && el.getAttribute && el.getAttribute('data-input-type') === 'context-blank') {
        state.activeBlank = {
          taskUid: el.getAttribute('data-task'),
          itemId: el.getAttribute('data-item')
        };
      }
    });

    // Live Input Handling
    root.addEventListener('input', (e) => {
      const el = e.target;

      if (el.id === 'cfg-seed-input') {
        state.config.seed = el.value.toUpperCase();
        return;
      }

      if (el.id === 'glossary-search-input') {
        state.study.search = el.value;
        const list = getFilteredGlossary();
        const grid = document.getElementById('glossary-grid');
        const countBadge = document.getElementById('glossary-count-badge');
        if (grid) grid.innerHTML = renderGlossaryCardsHtml(list);
        if (countBadge) countBadge.textContent = `Wyników: ${list.length}`;
        return;
      }

      const inputType = el.getAttribute('data-input-type');
      if (!inputType || state.graded) return;

      const taskUid = el.getAttribute('data-task');
      const itemId = el.getAttribute('data-item');

      if (inputType === 'maskedMatch-text') {
        const cur = state.answers[taskUid][itemId] || { text: '', letter: '' };
        state.answers[taskUid][itemId] = { text: el.value, letter: cur.letter };
        updateExamProgressDOM();
      } else if (inputType === 'text') {
        state.answers[taskUid][itemId] = el.value;
        updateExamProgressDOM();
      } else if (inputType === 'context-blank') {
        state.answers[taskUid][itemId] = el.value;
        // Update word bank visual "used" state cleanly without losing input focus!
        const task = state.exam.tasks.find((t) => t.uid === taskUid);
        if (task) {
          document.querySelectorAll(`#${taskUid} .bank-chip`).forEach((chip) => {
            const word = chip.getAttribute('data-word');
            chip.classList.toggle('is-used', isBankWordUsed(task, word));
          });
        }
        updateExamProgressDOM();
      }
    });

    // Change Handling (Checkboxes & Selects)
    root.addEventListener('change', (e) => {
      const el = e.target;

      if (el.id === 'cfg-strict-mode') {
        state.config.strictMode = el.checked;
        return;
      }
      if (el.id === 'cfg-prioritize-mistakes') {
        state.config.prioritizeMistakes = el.checked;
        return;
      }

      const customTopic = el.getAttribute('data-custom-topic');
      if (customTopic) {
        if (el.checked) {
          if (!state.config.customTopics.includes(customTopic)) {
            state.config.customTopics.push(customTopic);
          }
        } else {
          state.config.customTopics = state.config.customTopics.filter((x) => x !== customTopic);
        }
        render();
        return;
      }

      const customType = el.getAttribute('data-custom-type');
      if (customType) {
        if (el.checked) {
          if (!state.config.customTypes.includes(customType)) {
            state.config.customTypes.push(customType);
          }
        } else {
          state.config.customTypes = state.config.customTypes.filter((x) => x !== customType);
        }
        render();
        return;
      }

      const inputType = el.getAttribute('data-input-type');
      if (!inputType || state.graded) return;

      const taskUid = el.getAttribute('data-task');
      const itemId = el.getAttribute('data-item');

      if (inputType === 'maskedMatch-letter') {
        const cur = state.answers[taskUid][itemId] || { text: '', letter: '' };
        state.answers[taskUid][itemId] = { text: cur.text, letter: el.value };
        refreshTaskCard(taskUid);
      } else if (inputType === 'letter') {
        state.answers[taskUid][itemId] = el.value;
        refreshTaskCard(taskUid);
      }
    });

    // Keyboard shortcuts for Flashcards
    document.addEventListener('keydown', (e) => {
      if (state.view !== 'study' || state.study.subTab !== 'flashcards') return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

      if (e.code === 'Space') {
        e.preventDefault();
        state.study.fcFlipped = !state.study.fcFlipped;
        const fc = document.getElementById('active-flashcard');
        if (fc) fc.classList.toggle('is-flipped', state.study.fcFlipped);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        const deck = ensureFlashcardDeck();
        state.study.fcIndex = (state.study.fcIndex + 1) % deck.length;
        state.study.fcFlipped = false;
        render();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        const deck = ensureFlashcardDeck();
        state.study.fcIndex = (state.study.fcIndex - 1 + deck.length) % deck.length;
        state.study.fcFlipped = false;
        render();
      }
    });
  }

  // --- Bootstrap ---
  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    render();
  });
})();
