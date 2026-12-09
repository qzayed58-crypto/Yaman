/* Alphabet Forms is an ordinary, scrollable page flow mounted inside the Arabic home pane. */
(() => {
  'use strict';
  const SCRIPT = document.currentScript;
  const BASE = SCRIPT ? new URL('.', SCRIPT.src).href : '/arabic-letters/';
  const DATA_URL = new URL('vowel-letters.json', BASE).href;
  const stylesheetUrl = new URL('forms.css', BASE).href;
  if (!document.querySelector('link[data-cue-forms-styles]')) {
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet'; stylesheet.href = stylesheetUrl; stylesheet.dataset.cueFormsStyles = 'true';
    document.head.append(stylesheet);
  }
  const stripFinalMarks = word => String(word || '').replace(/[\u064b-\u065f\u0670\u06d6-\u06ed]+$/u, '');
  const nonJoiningNext = new Set(Array.from('اأإآٱدذرزوؤءىة'));
  const makeShape = (letter, position, mark) => {
    const joinsNext = !nonJoiningNext.has(letter);
    const joinsPrevious = letter !== 'ء';
    if (position === 'beginning') return `${letter}${mark || ''}${joinsNext ? 'ـ' : ''}`;
    if (position === 'middle') return `${joinsPrevious ? 'ـ' : ''}${letter}${mark || ''}${joinsNext ? 'ـ' : ''}`;
    return `${joinsPrevious ? 'ـ' : ''}${letter}${mark || ''}`;
  };
  const vowelAudio = (index, vowel, slot) => new URL(`phonics-audio/${index}-${vowel}-${slot}.mp3`, BASE).href;
  const alifAudio = filename => new URL(`phonics-audio/${filename}`, BASE).href;
  const vowelMeta = { a: { name: 'Fatha', glyph: 'َ' }, u: { name: 'Damma', glyph: 'ُ' }, e: { name: 'Kasra', glyph: 'ِ' } };
  const POSITION_LABELS = { first: 'Beginning', middle: 'Middle', last: 'End' };
  const ALIF_GROUPS = [
    {
      key: 'plain-alif',
      title: '1. Plain alif and alif maqṣūrah',
      summary: 'Long alif and final alif maqṣūrah share the long /ā/ sound, roughly like the vowel in English “father”; their written shapes and positions differ.',
      forms: [
        { glyph: 'ا', label: 'Plain alif' },
        { glyph: 'ـا', label: 'Connected before alif' },
        { glyph: 'ى', label: 'Alif maqṣūrah' }
      ],
      details: [
        { glyph: 'ا', label: 'Initial plain alif', position: 'At the beginning', text: 'The plain upright alif is written at the beginning of the word. It can carry an initial vowel mark, as shown in the example.', sample: { word: 'اِسْتَغْفَر', latin: 'Estaghfar', audio: '0-alif-1-3.mp3' } },
        { glyph: 'ـا', label: 'Long alif after a letter', position: 'In the middle of a word', text: 'A long-vowel alif follows a letter with fatḥa and adds /ā/. Alif does not join to the following letter, so the stroke stops here.', sample: { word: 'بَاب', latin: 'Bāb', audio: '2-a-1.mp3' } },
        { glyph: 'ى', label: 'Alif maqṣūrah', position: 'At the end of a word', text: 'This dotless-yaa-shaped form is word-final and has the same long /ā/ sound as long alif.', sample: { word: 'هُدَى', latin: 'Hudā', audio: '0-alif-1-2.mp3' } }
      ],
      suppliedNote: { word: 'كَتَب', latin: 'Katab', audio: '0-alif-1-1.mp3', text: 'Included from your supplied examples. This word has no alif, so it is kept as a separate example rather than used to illustrate an alif shape.' }
    },
    {
      key: 'hamza-alif',
      title: '2. Hamza on alif and standalone hamza',
      summary: 'Each hamza represents the glottal stop /ʔ/, roughly like the break in English “uh-oh”. Its seat and surrounding vowel can differ. Examples retain their internal marks, with no mark on the final letter.',
      forms: [
        { glyph: 'أ', label: 'Beginning' },
        { glyph: 'ـأ', label: 'Middle' },
        { glyph: 'ء', label: 'Standalone' }
      ],
      details: [
        { glyph: 'أ', label: 'Hamza on alif', position: 'At the beginning', text: 'The hamza sits above an alif at the start of the word. It represents /ʔ/; the surrounding vowel mark is shown in the example, not taught as a separate drill.', sample: { word: 'أَخَذ', latin: 'ʾakhathe', audio: '0-alif-2-1.mp3' } },
        { glyph: 'ـأ', label: 'Hamza on alif', position: 'In the middle', text: 'The hamza remains on an alif after another letter. The alif does not connect onward to the next letter.', sample: { word: 'سَأَل', latin: 'Saʾal', audio: '0-alif-2-2.mp3' } },
        { glyph: 'ء', label: 'Standalone hamza', position: 'At the end in this example', text: 'Here the hamza is written by itself, not on an alif, waaw, or yaa seat. The sound remains /ʔ/.', sample: { word: 'سَمَاء', latin: 'Samāʾ', audio: '0-alif-2-3.mp3' } }
      ]
    },
    {
      key: 'kasra-hamza',
      title: '3. Hamza with kasra: alif and yaa-seat forms',
      summary: 'The four shapes are kept distinct: initial إ; ئـ connected to what follows; ـئـ joined on both sides; and final ـئ joined to the preceding letter.',
      forms: [
        { glyph: 'إ', label: 'Beginning' },
        { glyph: 'ئـ', label: 'Middle · joins after' },
        { glyph: 'ـئـ', label: 'Middle · joins both sides' },
        { glyph: 'ـئ', label: 'End · joins before' }
      ],
      details: [
        { glyph: 'إ', label: 'Hamza below alif', position: 'At the beginning', text: 'Hamza sits below alif, with kasra written underneath. At the beginning, it represents /ʔi/: a glottal stop followed by a short vowel roughly like “i” in English “sit”.', sample: { word: 'إِلَى', latin: 'ʾelā', audio: '0-alif-3-1.mp3' } },
        { glyph: 'ئـ', label: 'Yaa-seat hamza', position: 'In the middle; connects to the next letter', text: 'Use this visible form when the preceding letter does not join forward, while the hamza-seat connects to the following letter. The example shows it after alif.', sample: { word: 'عَائِلَة', latin: 'ʿāʾela', audio: '0-alif-3-3.mp3' } },
        { glyph: 'ـئـ', label: 'Yaa-seat hamza', position: 'In the middle; joined on both sides', text: 'The hamza-seat is joined from the preceding letter and continues to the following letter. The seat changes the spelling shape, not the hamza sound /ʔ/.', sample: { word: 'بِئْر', latin: 'Beʾr', audio: '0-alif-3-2.mp3' } },
        { glyph: 'ـئ', label: 'Yaa-seat hamza', position: 'At the end; joined to the preceding letter', text: 'At the end of a word, the seat is connected from the preceding letter and has no joining stroke after it.', sample: { word: 'شَاطِئ', latin: 'Shāṭeʾ', audio: '0-alif-3-4.mp3' } }
      ]
    },
    {
      key: 'damma-waw',
      title: '4. Damma on alif and hamza on waaw',
      summary: 'The initial form keeps its damma: أُ, giving /ʔu/, roughly a glottal stop followed by the vowel in English “put”. The waaw-seat forms ؤ occur after another letter, not at a word start.',
      forms: [
        { glyph: 'أُ', label: 'Initial · damma retained' },
        { glyph: 'ـؤ', label: 'Middle · joins before' },
        { glyph: 'ؤ', label: 'Middle · after non-joining letter' }
      ],
      details: [
        { glyph: 'أُ', label: 'Hamza on alif with damma', position: 'At the beginning', text: 'Keep the damma above the hamza: أُ. This initial form has the /ʔu/ sequence; the damma is part of the written example.', sample: { word: 'أُخُوَّة', latin: 'ʾukhuwwa', audio: '7-u-2.mp3' } },
        { glyph: 'ـؤ', label: 'Hamza on waaw, connected form', position: 'In the middle after a joining letter', text: 'The waaw-seat form follows and connects from a letter that joins forward, as the seen does in the example.', sample: { word: 'سُؤَال', latin: 'Suʾāl', audio: '0-alif-4-2.mp3' } },
        { glyph: 'ؤ', label: 'Hamza on waaw, unjoined on its right', position: 'In the middle after a non-joining letter', text: 'This waaw-seat form follows a letter such as rāʾ that cannot join forward. The hamza is still in the middle of the word, not at its beginning.', sample: { word: 'رُؤْيَة', latin: 'Ruʾya', audio: '0-alif-4-1.mp3' } }
      ]
    },
    {
      key: 'maddah',
      title: '5. Alif maddah',
      summary: 'Maddah combines hamza and long alif /ʔā/: a glottal stop, like the break in “uh-oh”, followed by the long vowel in “father”. The initial and medial shapes are shown separately.',
      forms: [
        { glyph: 'آ', label: 'Beginning' },
        { glyph: 'ـآ', label: 'Middle' }
      ],
      details: [
        { glyph: 'آ', label: 'Alif maddah', position: 'At the beginning', text: 'The maddah mark over alif combines hamza with the long /ā/ sound, giving /ʔā/ at the start of the word.', sample: { word: 'آمَن', latin: 'ʾāman', audio: '0-alif-2-4.mp3' } },
        { glyph: 'ـآ', label: 'Alif maddah', position: 'In the middle after a joining letter', text: 'After a letter that joins forward, the preceding stroke meets alif maddah. The combined sound remains /ʔā/.', sample: { word: 'مَآل', latin: 'Maʾāl', audio: '0-alif-5-2.mp3' } }
      ]
    }
  ];

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined && text !== null) element.textContent = text;
    return element;
  }
  function addHighlightedLatin(element, sample) {
    const text = String(sample.latin || '');
    const target = String(sample.latinTarget || '');
    const start = Number(sample.latinTargetIndex);
    if (!target || !Number.isInteger(start) || start < 0 || text.slice(start, start + target.length) !== target) {
      element.textContent = text;
      return false;
    }
    element.append(document.createTextNode(text.slice(0, start)));
    const marked = node('span', 'cue-forms-latin-highlight', target);
    element.append(marked, document.createTextNode(text.slice(start + target.length)));
    return true;
  }
  function addHighlightedArabic(element, wordValue, targetLetter, position, vowel) {
    const text = String(wordValue || '');
    const target = String(targetLetter || '');
    if (!target) { element.textContent = text; return false; }
    const matches = [];
    let letterIndex = 0;
    let offset = 0;
    for (const character of Array.from(text)) {
      const end = offset + character.length;
      if (!/\p{M}/u.test(character)) {
        if (character === target) {
          let markedEnd = end;
          while (markedEnd < text.length) {
            const following = String.fromCodePoint(text.codePointAt(markedEnd));
            if (!/\p{M}/u.test(following)) break;
            markedEnd += following.length;
          }
          matches.push({ start: offset, end: markedEnd, letterIndex, marks: text.slice(end, markedEnd) });
        }
        letterIndex++;
      }
      offset = end;
    }
    if (!matches.length) { element.textContent = text; return false; }
    const lastLetterIndex = letterIndex - 1;
    let candidates = matches.filter(match => position === 'first' ? match.letterIndex === 0 : position === 'last' ? match.letterIndex === lastLetterIndex : match.letterIndex > 0 && match.letterIndex < lastLetterIndex);
    if (candidates.length > 1) {
      const vowelMark = vowelMeta[vowel]?.glyph || '';
      const vowelMatches = candidates.filter(match => vowelMark && match.marks.includes(vowelMark));
      if (vowelMatches.length === 1) candidates = vowelMatches;
    }
    if (candidates.length !== 1) { element.textContent = text; return false; }
    const highlighted = candidates[0];
    element.append(document.createTextNode(text.slice(0, highlighted.start)));
    element.append(node('span', 'cue-forms-arabic-highlight', text.slice(highlighted.start, highlighted.end)));
    element.append(document.createTextNode(text.slice(highlighted.end)));
    return true;
  }
  function wordSample(sample, noteText = '') {
    const wrapper = node('div', 'cue-forms-sample');
    const words = node('div', 'cue-forms-sample-words');
    const word = node('span', 'cue-forms-word', stripFinalMarks(sample.word)); word.lang = 'ar'; word.dir = 'rtl';
    const latin = node('span', 'cue-forms-latin', sample.latin || ''); latin.lang = 'en'; latin.dir = 'ltr';
    words.append(word, latin);
    if (noteText) { const note = node('span', 'cue-forms-sample-note', noteText); words.append(note); }
    const status = node('span', 'cue-forms-audio-status', ''); status.dataset.cueLoadingPhrase = '1'; status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
    const button = node('button', 'cue-forms-audio', 'Listen'); button.type = 'button';
    button.setAttribute('aria-label', `Listen to ${stripFinalMarks(sample.word)}`);
    const source = sample.audio.startsWith('http') ? sample.audio : new URL(`phonics-audio/${sample.audio}`, BASE).href;
    button.dataset.audioSrc = source;
    button.addEventListener('click', () => {
      status.textContent = '';
      document.querySelectorAll('audio[data-cue-forms-audio]').forEach(audio => { audio.pause(); audio.currentTime = 0; audio.remove(); });
      const audio = new Audio(source); audio.preload = 'none'; audio.dataset.cueFormsAudio = 'true';
      audio.addEventListener('error', () => { status.textContent = 'Audio could not be played. Please try again.'; }, { once: true });
      document.body.append(audio);
      const playback = audio.play();
      if (playback && typeof playback.catch === 'function') playback.catch(() => { status.textContent = 'Audio could not be played. Please try again.'; });
    });
    wrapper.append(words, button, status);
    return wrapper;
  }
  function renderAlifPage() {
    const page = node('section', 'cue-forms-page cue-forms-alif-page');
    page.append(node('h2', 'cue-forms-page-title', 'Alif and hamza forms'));
    page.append(node('p', 'cue-forms-page-intro', 'Five distinct groups. Compare the shapes side by side, then read where each one appears and how its sound relates to English.'));
    const groups = node('div', 'cue-forms-groups');
    ALIF_GROUPS.forEach((group, groupIndex) => {
      const card = node('article', 'cue-forms-card cue-alif-group-card');
      card.dataset.group = group.key;
      card.append(node('h3', 'cue-forms-card-title', group.title));
      card.append(node('p', 'cue-forms-group-summary', group.summary));
      const glyphs = node('div', 'cue-forms-glyphs');
      glyphs.dir = 'rtl'; glyphs.style.gridTemplateColumns = `repeat(${group.forms.length}, minmax(0, 1fr))`;
      group.forms.forEach(form => {
        const cell = node('div', 'cue-forms-glyph-cell');
        const glyph = node('span', 'cue-forms-glyph', form.glyph); glyph.lang = 'ar'; glyph.dir = 'rtl';
        const label = node('small', 'cue-forms-glyph-label', form.label);
        cell.append(glyph, label); glyphs.append(cell);
      });
      card.append(glyphs);
      const details = node('div', 'cue-forms-details');
      group.details.forEach(detail => {
        const row = node('article', 'cue-forms-detail');
        const shape = node('span', 'cue-forms-detail-shape', detail.glyph); shape.lang = 'ar'; shape.dir = 'rtl';
        const copy = node('div', 'cue-forms-detail-copy');
        copy.append(node('h4', 'cue-forms-detail-title', `${detail.label} · ${detail.position}`));
        copy.append(node('p', 'cue-forms-explanation', detail.text));
        row.append(shape, copy, wordSample(detail.sample));
        details.append(row);
      });
      card.append(details);
      if (group.suppliedNote) {
        const note = node('aside', 'cue-forms-supplied-note');
        note.append(node('p', 'cue-forms-note-copy', group.suppliedNote.text));
        note.append(wordSample(group.suppliedNote, 'Supplied example'));
        card.append(note);
      }
      groups.append(card);
    });
    page.append(groups);
    return page;
  }
  function renderVowelPage(item, pageIndex) {
    const page = node('section', 'cue-forms-page cue-forms-letter-page');
    const heading = node('h2', 'cue-forms-page-title', `${item.letter} · ${item.name || ''}`); heading.lang = 'ar'; heading.dir = 'rtl';
    page.append(heading, node('p', 'cue-forms-page-intro', 'Three vowel cards. Each example shows the letter in its written position, with a transliteration and its own audio.'));
    for (const vowel of ['a', 'u', 'e']) {
      const meta = vowelMeta[vowel];
      const card = node('article', 'cue-forms-card cue-forms-vowel-card');
      card.dataset.vowel = vowel;
      card.append(node('h3', 'cue-forms-card-title', `${meta.name} · ${meta.glyph}`));
      if (Number(item.index) === 28 && vowel === 'e') card.append(node('p', 'cue-forms-page-intro', 'Standard Arabic words do not normally begin with yāʾ carrying a short kasra. يَد shows the initial yāʾ in a valid word; the separate shape above isolates يِ.'));
      const examples = node('div', 'cue-forms-examples');
      const list = item.examples && Array.isArray(item.examples[vowel]) ? item.examples[vowel] : [];
      const defaultPositions = ['first', 'middle', 'last'];
      defaultPositions.forEach((fallback, index) => {
        const sample = list[index];
        const entry = node('article', 'cue-forms-example');
        if (!sample) { entry.append(node('span', 'cue-forms-word cue-forms-missing', 'Example unavailable')); examples.append(entry); return; }
        const position = sample.position || fallback;
        entry.append(node('span', 'cue-forms-position', POSITION_LABELS[position] || 'Middle'));
        const shapePosition = position === 'first' ? 'beginning' : position === 'last' ? 'end' : 'middle';
        const shape = node('span', 'cue-forms-shape', makeShape(item.letter, shapePosition, meta.glyph)); shape.lang = 'ar'; shape.dir = 'rtl';
        const word = node('span', 'cue-forms-word'); word.lang = 'ar'; word.dir = 'rtl';
        addHighlightedArabic(word, sample.word || '', item.letter, position, vowel);
        const latin = node('span', 'cue-forms-latin', ''); latin.lang = 'en'; latin.dir = 'ltr';
        addHighlightedLatin(latin, sample);
        const status = node('span', 'cue-forms-audio-status', ''); status.dataset.cueLoadingPhrase = '1'; status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
        const button = node('button', 'cue-forms-audio', 'Listen'); button.type = 'button';
        button.setAttribute('aria-label', `Listen to ${sample.word || ''}`);
        const source = vowelAudio(Number(item.index), vowel, index + 1); button.dataset.audioSrc = source;
        button.addEventListener('click', () => {
          status.textContent = '';
          document.querySelectorAll('audio[data-cue-forms-audio]').forEach(audio => { audio.pause(); audio.currentTime = 0; audio.remove(); });
          const audio = new Audio(source); audio.preload = 'none'; audio.dataset.cueFormsAudio = 'true';
          audio.addEventListener('error', () => { status.textContent = 'Audio could not be played. Please try again.'; }, { once: true });
          document.body.append(audio);
          const playback = audio.play();
          if (playback && typeof playback.catch === 'function') playback.catch(() => { status.textContent = 'Audio could not be played. Please try again.'; });
        });
        entry.append(shape, word, latin, button, status); examples.append(entry);
      });
      card.append(examples); page.append(card);
    }
    return page;
  }

  function mount(container, onBack, customDataUrl) {
    if (!container) return false;
    let rows = null;
    let pageNumber = 0;
    const flow = node('div', 'cue-forms-flow');
    const status = node('p', 'cue-forms-status', 'Loading vowel examples…'); status.dataset.cueLoadingPhrase = '1'; status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
    const pageHost = node('div', 'cue-forms-content');
    const nav = node('nav', 'cue-forms-nav'); nav.setAttribute('aria-label', 'Alphabet Forms pages'); nav.dir = 'ltr';
    const previous = node('button', 'cue-forms-prev', 'Previous'); previous.type = 'button';
    const count = node('span', 'cue-forms-count', 'Page 1 of 28'); count.setAttribute('aria-live', 'polite');
    const next = node('button', 'cue-forms-next', 'Next'); next.type = 'button';
    nav.append(previous, count, next); flow.append(status, pageHost, nav); container.append(flow);
    function stopAudio() {
      document.querySelectorAll('audio[data-cue-forms-audio]').forEach(audio => { audio.pause(); audio.currentTime = 0; audio.remove(); });
    }
    function render(scrollToTop = false) {
      stopAudio();
      pageHost.replaceChildren();
      previous.disabled = pageNumber === 0;
      next.disabled = pageNumber === 27;
      count.textContent = `Page ${pageNumber + 1} of 28`;
      if (pageNumber === 0) {
        status.textContent = 'Alif and hamza forms · five separate groups';
        pageHost.append(renderAlifPage());
      } else {
        if (!rows) { status.textContent = 'Vowel examples are unavailable. Please try again.'; return; }
        const item = rows.find(row => Number(row.index) === pageNumber + 1);
        if (!item) { status.textContent = 'Vowel examples for this letter are unavailable.'; return; }
        status.textContent = '';
        pageHost.append(renderVowelPage(item, pageNumber));
      }
      if (scrollToTop) pageHost.querySelector('.cue-forms-page-title')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    previous.addEventListener('click', () => { if (pageNumber > 0) { pageNumber--; render(true); } });
    next.addEventListener('click', () => { if (pageNumber < 27) { pageNumber++; render(true); } });
    render();
    fetch(customDataUrl || DATA_URL).then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    }).then(data => {
      if (!Array.isArray(data) || data.length !== 27) throw new Error('Expected 27 remaining letters');
      rows = data.slice().sort((a, b) => Number(a.index) - Number(b.index));
      if (rows.some((row, index) => Number(row.index) !== index + 2)) throw new Error('Letter indices are incomplete');
      if (flow.isConnected && pageNumber !== 0) render();
    }).catch(() => {
      rows = null;
      status.textContent = 'Vowel examples are unavailable. Please try again.';
    });
    flow.addEventListener('cue-forms-back', () => { stopAudio(); if (typeof onBack === 'function') onBack(); });
    return true;
  }
  window.CueAlphabetForms = { mount };
})();
