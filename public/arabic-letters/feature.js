/* Arabic lessons for English Teacher. Arabic routes live inside the home pane as ordinary pages. */
(() => {
  'use strict';
  const LANGUAGES = [
    { id: 'en', label: 'English', ready: true },
    { id: 'ar', label: 'Arabic', ready: true },
    { id: 'fr', label: 'French', ready: false },
    { id: 'zh', label: 'Chinese', ready: false },
    { id: 'es', label: 'Spanish', ready: false },
    { id: 'tr', label: 'Turkish', ready: false },
    { id: 'id', label: 'Indonesian', ready: false }
  ];
  const DEFINITIONS = {
    1: { before: 'Pronounced like the letter ', letter: 'A', middle: ' in the word ', word: 'And', wordHighlight: 'A' },
    2: { before: 'Like the letter ', letter: 'B', middle: ' in the word ', word: 'Bank', wordHighlight: 'B' },
    3: { before: 'Like the letter ', letter: 'T', middle: ' in the word ', word: 'Teacher', wordHighlight: 'T' },
    4: { before: 'Like the unvoiced sound of ', letter: 'Th', middle: ' in the word ', word: 'Thank', wordHighlight: 'Th' },
    5: { before: 'Like the letter ', letter: 'J', middle: ' in the word ', word: 'Joke', wordHighlight: 'J' },
    6: { before: 'Close to English ', letter: 'H', after: ', but not the same sound: the Arabic ḥāʾ is made deeper in the throat, where air passes through a narrow space and creates friction. Listen to the audio example.', noExample: true },
    7: { before: 'Often written ', letter: 'Kh', middle: ' in English transliteration, as in ', word: 'Khalid', wordHighlight: 'Kh', after: '. Listen to the audio example.' },
    8: { before: 'Like the letter ', letter: 'D', middle: ' in the word ', word: 'Do', wordHighlight: 'D' },
    9: { before: 'Like the voiced sound of ', letter: 'The', middle: ' in the word ', word: 'Their', wordHighlight: 'The' },
    10: { before: 'The English ', letter: 'R', middle: ' in ', word: 'Read', wordHighlight: 'R', after: ' is only a rough guide; the Arabic rāʾ is made with a quick tongue tap or trill. Listen to the audio example.' },
    11: { before: 'Like the letter ', letter: 'Z', middle: ' in the word ', word: 'Zebra', wordHighlight: 'Z' },
    12: { before: 'Like the letter ', letter: 'S', middle: ' in the word ', word: 'Same', wordHighlight: 'S' },
    13: { before: 'Like the sound ', letter: 'Sh', middle: ' in the word ', word: 'Shower', wordHighlight: 'Sh', after: '. Listen to the audio example.' },
    14: { before: 'Roughly like the ', letter: 'S', middle: ' in the word ', word: 'Some', wordHighlight: 'S', after: ', but the Arabic ṣād is heavier and more emphatic. Listen to the audio example.' },
    15: { before: 'The Arabic ḍād has no equivalent in English. Listen to the audio example.', noExample: true },
    16: { before: 'The Arabic ṭāʾ has no equivalent in English. Listen to the audio example.', noExample: true },
    17: { before: 'The Arabic ẓāʾ has no direct equivalent in English. It is a voiced, emphatic sound made with the tongue at the teeth and drawn back. Listen to the audio example.', noExample: true },
    18: { before: 'The Arabic ʿayn has no equivalent in English. It is a voiced sound made deep in the throat. Listen to the audio example.', noExample: true },
    19: { before: 'The Arabic ghayn has no equivalent in English, but it is closest to the French ', letter: 'R', after: ' sound. Listen to the audio example.', noExample: true },
    20: { before: 'Like the letter ', letter: 'F', middle: ' in the word ', word: 'Food', wordHighlight: 'F' },
    21: { before: 'A very rough comparison is the English ', letter: 'G', after: ' sound, but the Arabic qāf is voiceless and made farther back, at the uvula. Listen to the audio example.', noExample: true },
    22: { before: 'Like the English letter ', letter: 'K', after: '.', noExample: true },
    23: { before: 'Like the letter ', letter: 'L', middle: ' in the word ', word: 'Land', wordHighlight: 'L' },
    24: { before: 'Like the letter ', letter: 'M', middle: ' in the word ', word: 'Man', wordHighlight: 'M' },
    25: { before: 'Like the letter ', letter: 'N', middle: ' in the word ', word: 'Need', wordHighlight: 'N' },
    26: { before: 'Like the letter ', letter: 'H', middle: ' in the word ', word: 'Hard', wordHighlight: 'H' },
    27: { before: 'Like the letter ', letter: 'W', middle: ' in the word ', word: 'Want', wordHighlight: 'W' },
    28: { before: 'Like the letter ', letter: 'Y', middle: ' in the word ', word: 'Yes', wordHighlight: 'Y' }
  };
  const LETTER_NAMES = {
    1:'Alef',2:'Baa',3:'Taa',4:'Thaa',5:'Jeem',6:'Haa',7:'Khaa',8:'Daal',9:'Thaal',10:'Raa',11:'Zay',12:'Seen',13:'Sheen',14:'Saad',15:'Daad',16:'Taa (emphatic)',17:'Zhaa',18:'Ayn',19:'Ghayn',20:'Faa',21:'Qaaf',22:'Kaaf',23:'Laam',24:'Meem',25:'Noon',26:'Ha',27:'Waaw',28:'Yaa'
  };
  const EXAMPLES = {
    1:{translation:'Lion',pronunciation:'asad'},2:{translation:'House',pronunciation:'bayt'},
    3:{translation:'Apple',pronunciation:'tuffāḥa'},4:{translation:'Fox',pronunciation:"Tha'lab"},
    5:{translation:'Camel',pronunciation:'jamal'},6:{translation:'Horse',pronunciation:'ḥeṣān'},
    7:{translation:'Bread',pronunciation:'khubz'},8:{translation:'Bear',pronunciation:'dubb'},
    9:{translation:'Gold',pronunciation:'The_hab'},10:{translation:'Pomegranate',pronunciation:'rummān'},
    11:{translation:'Flower',pronunciation:'zahrah'},12:{translation:'Fish',pronunciation:'samakah'},
    13:{translation:'Sun',pronunciation:'shams'},14:{translation:'Falcon',pronunciation:'ṣaqr'},
    15:{translation:'Fog',pronunciation:'ḍabāb'},16:{translation:'Bird',pronunciation:'ṭāʾer'},
    17:{translation:'Envelope',pronunciation:'ẓarf'},18:{translation:'World',pronunciation:'ʿālam'},
    19:{translation:'Crow',pronunciation:'ghurāb'},20:{translation:'Elephant',pronunciation:'fīl'},
    21:{translation:'Moon',pronunciation:'qamar'},22:{translation:'Book',pronunciation:'ketāb'},
    23:{translation:'Lemon',pronunciation:'laymūn'},24:{translation:'Banana',pronunciation:'mawz'},
    25:{translation:'Star',pronunciation:'najmah'},26:{translation:'Crescent',pronunciation:'helāl'},
    27:{translation:'Rose',pronunciation:'wardah'},28:{translation:'Hand',pronunciation:'Yad'}
  };
  const TRANSLITERATION_PREFIX = {
    1:'A',2:'B',3:'T',4:'Th',5:'J',6:'Ḥ',7:'Kh',8:'D',9:'The',10:'R',11:'Z',12:'S',13:'Sh',14:'Ṣ',15:'Ḍ',16:'Ṭ',17:'Ẓ',18:'ʿ',19:'Gh',20:'F',21:'Q',22:'K',23:'L',24:'M',25:'N',26:'H',27:'W',28:'Y'
  };
  const SCRIPT = document.currentScript;
  const DEFAULT_DATA_URL = SCRIPT ? new URL('letters.json', SCRIPT.src).href : '/arabic-letters/letters.json';
  const boundTriggers = new WeakSet();
  let shellObserver = null;

  function init(options = {}) {
    const dataUrl = options.dataUrl || DEFAULT_DATA_URL;
    const audioBase = options.audioBase || '/arabic-letters/audio/';
    const imageBase = options.imageBase || '/arabic-letters/images/';

    function bindTrigger(trigger) {
      if (!trigger || boundTriggers.has(trigger)) return false;
      boundTriggers.add(trigger);
      trigger.dataset.arabicFeatureReady = 'true';
      trigger.setAttribute('role', 'button');
      trigger.setAttribute('tabindex', '0');
      trigger.setAttribute('aria-haspopup', 'menu');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-label', 'Choose a language');
      const textLabel = trigger.querySelector('span:last-child');
      if (textLabel) textLabel.textContent = 'Languages';

      let menu = null;
      let root = null;
      let host = null;
      let currentRows = [];
      let currentIndex = 0;

      function stopAudio() {
        if (!root) return;
        root.querySelectorAll('audio').forEach(audio => { audio.pause(); audio.currentTime = 0; });
      }
      function ensureRoot() {
        if (root && root.isConnected) return root;
        host = trigger.closest('#pane-home') || document.querySelector('#pane-home') || trigger.parentElement || document.body;
        host.classList.add('cue-arabic-view-active');
        root = document.createElement('section');
        root.className = 'cue-arabic-feature';
        root.setAttribute('aria-labelledby', 'cue-arabic-title');
        root.dir = 'ltr';
        root.dataset.theme = document.documentElement.dataset.theme || document.documentElement.getAttribute('data-theme') || 'auto';
        root.innerHTML = '<div class="cue-arabic-panel"><header class="cue-arabic-header"><button type="button" class="cue-back"><span aria-hidden="true">←</span><span></span></button><h1 id="cue-arabic-title" tabindex="-1"></h1></header><main class="cue-arabic-content"></main></div>';
        host.append(root);
        return root;
      }
      function setHeader(title, backLabel, action) {
        const header = root.querySelector('.cue-arabic-header');
        const h1 = header.querySelector('h1');
        const back = header.querySelector('.cue-back');
        h1.textContent = title;
        back.querySelector('span:last-child').textContent = backLabel;
        back.setAttribute('aria-label', backLabel);
        back.onclick = action;
      }
      function closeMenu(restore = false) {
        if (!menu) return;
        menu.remove(); menu = null;
        trigger.setAttribute('aria-expanded', 'false');
        if (restore) trigger.focus();
      }
      function exitArabicView() {
        if (!root) return;
        stopAudio();
        root.remove(); root = null; currentRows = []; currentIndex = 0;
        if (host) host.classList.remove('cue-arabic-view-active');
        host = null;
        trigger.focus();
      }
      function showHub() {
        ensureRoot();
        stopAudio();
        currentRows = []; currentIndex = 0;
        root.dataset.route = 'home';
        setHeader('Arabic lessons', 'Back to English', exitArabicView);
        const content = root.querySelector('.cue-arabic-content');
        content.innerHTML = '<section class="cue-arabic-hub"><p class="cue-hub-kicker">ARABIC LEARNING</p><h2 class="cue-hub-title">Choose a lesson</h2><p class="cue-hub-intro">Start with the alphabet, or explore how alif and hamza change shape in words.</p><div class="cue-hub-entries"><button type="button" class="cue-hub-entry" data-lesson="alphabet"><span class="cue-hub-icon" lang="ar" dir="rtl">ا ب ت</span><span class="cue-hub-copy"><strong>Alphabet</strong><small>The original 28-letter lesson, one letter at a time.</small></span><span class="cue-hub-arrow" aria-hidden="true">Open&nbsp;→</span></button><button type="button" class="cue-hub-entry" data-lesson="forms"><span class="cue-hub-icon" lang="ar" dir="rtl">أ إ ؤ آ</span><span class="cue-hub-copy"><strong>Alphabet Forms</strong><small>Alif and hamza forms, then vowel examples for the remaining letters.</small></span><span class="cue-hub-arrow" aria-hidden="true">Open&nbsp;→</span></button></div></section>';
        content.querySelector('[data-lesson="alphabet"]').addEventListener('click', showAlphabet);
        content.querySelector('[data-lesson="forms"]').addEventListener('click', showForms);
        root.querySelector('#cue-arabic-title').focus({ preventScroll: true });
      }
      function showAlphabet() {
        ensureRoot();
        stopAudio();
        currentRows = []; currentIndex = 0;
        root.dataset.route = 'alphabet';
        setHeader('Alphabet', 'Arabic menu', showHub);
        const content = root.querySelector('.cue-arabic-content');
        content.innerHTML = '<section class="cue-alphabet-hero" aria-labelledby="cue-alphabet-hero-title"><div class="cue-hero-copy"><p class="cue-hero-kicker">ENGLISH-LED ARABIC LESSONS</p><h2 id="cue-alphabet-hero-title">Meet the Arabic alphabet</h2><p>Listen, practise, and see every letter in a word.</p><span class="cue-hero-badge">28 letters</span></div><div class="cue-hero-sounds" aria-hidden="true"><span>ا</span><span>ب</span><span>ت</span></div></section><div class="cue-letter-stage" aria-live="polite" aria-atomic="true"><p class="cue-loading">Loading letters…</p></div>';
        const requestedRoot = root;
        fetch(dataUrl).then(response => {
          if (!response.ok) throw new Error(`Letter data unavailable (${response.status})`);
          return response.json();
        }).then(rows => {
          if (root !== requestedRoot || !root.isConnected || root.dataset.route !== 'alphabet') return;
          currentRows = Array.isArray(rows) ? rows.slice().sort((a, b) => Number(a.index) - Number(b.index)) : [];
          if (currentRows.length !== 28 || currentRows.some((row, index) => Number(row.index) !== index + 1)) throw new Error('Expected the original 28-letter lesson');
          renderCard(root.querySelector('.cue-letter-stage'));
          root.querySelector('#cue-arabic-title').focus({ preventScroll: true });
        }).catch(error => {
          if (root !== requestedRoot || !root.isConnected || root.dataset.route !== 'alphabet') return;
          const stage = root.querySelector('.cue-letter-stage');
          if (stage) { const message = document.createElement('p'); message.className = 'cue-error'; message.setAttribute('role', 'alert'); message.textContent = `Could not load the letters (${error.message}). Please try again.`; stage.replaceChildren(message); }
        });
      }
      function showForms() {
        ensureRoot();
        stopAudio();
        currentRows = []; currentIndex = 0;
        root.dataset.route = 'forms';
        setHeader('Alphabet Forms', 'Arabic menu', showHub);
        const content = root.querySelector('.cue-arabic-content');
        content.replaceChildren();
        if (!window.CueAlphabetForms || typeof window.CueAlphabetForms.mount !== 'function') {
          const error = document.createElement('p'); error.className = 'cue-error'; error.setAttribute('role', 'alert'); error.textContent = 'Alphabet Forms is unavailable right now. Please try again.'; content.append(error); return;
        }
        window.CueAlphabetForms.mount(content, showHub, options.formsDataUrl);
        root.querySelector('#cue-arabic-title').focus({ preventScroll: true });
      }
      function openMenu() {
        if (menu || root) return;
        menu = document.createElement('div');
        menu.className = 'cue-language-menu';
        menu.setAttribute('role', 'menu');
        menu.setAttribute('aria-label', 'Choose a language');
        LANGUAGES.forEach(lang => {
          const button = document.createElement('button');
          button.type = 'button'; button.className = 'cue-language-option';
          button.setAttribute('role', 'menuitem');
          button.textContent = lang.ready ? lang.label : `${lang.label} · Coming soon`;
          if (!lang.ready) { button.disabled = true; button.setAttribute('aria-disabled', 'true'); }
          button.addEventListener('click', () => {
            closeMenu();
            if (lang.id === 'ar') showHub();
            else if (lang.id === 'en') exitArabicView();
          });
          menu.append(button);
        });
        document.body.append(menu);
        const rect = trigger.getBoundingClientRect();
        menu.style.top = `${Math.min(rect.bottom + 8, innerHeight - menu.scrollHeight - 12)}px`;
        menu.style.left = `${Math.max(12, Math.min(rect.left, innerWidth - menu.offsetWidth - 12))}px`;
        trigger.setAttribute('aria-expanded', 'true');
        menu.querySelector('button:not(:disabled)')?.focus();
      }
      function renderCard(stage) {
        if (!stage || !currentRows.length) return;
        const item = currentRows[currentIndex];
        const itemIndex = Number(item.index);
        const meta = EXAMPLES[itemIndex];
        if (!meta) throw new Error(`Missing example illustration data for ${itemIndex}`);
        const card = document.createElement('article');
        card.className = 'cue-letter-card';
        card.setAttribute('aria-label', `Letter ${LETTER_NAMES[itemIndex]}`);
        card.dataset.index = String(itemIndex);

        const top = document.createElement('div'); top.className = 'cue-card-topline';
        const glyph = document.createElement('div'); glyph.className = 'cue-letter-glyph'; glyph.lang = 'ar'; glyph.dir = 'rtl'; glyph.textContent = item.letter;
        const title = document.createElement('h2'); title.className = 'cue-letter-name'; title.textContent = LETTER_NAMES[itemIndex] || 'Arabic letter';
        const letterAudioControl = document.createElement('div'); letterAudioControl.className = 'cue-letter-audio-control';

        const definitionBlock = document.createElement('section'); definitionBlock.className = 'cue-definition-block';
        const definitionLabel = document.createElement('h3'); definitionLabel.className = 'cue-section-label'; definitionLabel.textContent = 'Definition';
        const definition = document.createElement('p'); definition.className = 'cue-letter-definition'; definition.lang = 'en'; definition.dir = 'ltr';
        const hint = DEFINITIONS[itemIndex];
        if (hint) {
          definition.append(document.createTextNode(hint.before || ''));
          if (hint.letter) { const sound = document.createElement('span'); sound.className = 'cue-latin-highlight'; sound.textContent = hint.letter; definition.append(sound); }
          if (hint.noExample) definition.append(document.createTextNode(hint.after || ''));
          else {
            definition.append(document.createTextNode(hint.middle || ''));
            const words = hint.words || [hint.word];
            words.forEach((word, index) => {
              if (index) definition.append(document.createTextNode(hint.wordSeparator || ' or '));
              const sample = document.createElement('span'); sample.className = 'cue-latin-word'; sample.lang = 'en';
              const highlight = hint.wordHighlight || word.charAt(0);
              const marked = document.createElement('span'); marked.className = 'cue-latin-highlight'; marked.textContent = word.slice(0, highlight.length);
              sample.append(marked, document.createTextNode(word.slice(highlight.length))); definition.append(sample);
            });
            definition.append(document.createTextNode(hint.after || '.'));
          }
        }
        definitionBlock.append(definitionLabel, definition);

        const exampleBlock = document.createElement('section'); exampleBlock.className = 'cue-example-block';
        const exampleLabel = document.createElement('h3'); exampleLabel.className = 'cue-section-label'; exampleLabel.textContent = 'Example';
        const exampleArea = document.createElement('div'); exampleArea.className = 'cue-example-area'; exampleArea.dir = 'ltr';
        const illustration = document.createElement('img');
        illustration.className = 'cue-example-image'; illustration.src = `${imageBase}${itemIndex}.svg`;
        illustration.alt = `${meta.translation} illustration`; illustration.width = 220; illustration.height = 220; illustration.loading = 'lazy';
        const exampleCopy = document.createElement('div'); exampleCopy.className = 'cue-example-copy';
        const example = document.createElement('p'); example.className = 'cue-example'; example.lang = 'ar'; example.dir = 'rtl';
        const displayWord = removeFinalMark(item.word || '');
        const parts = graphemes(displayWord);
        const wanted = normalizedLetter(graphemes(item.letter || '')[0] || '');
        const targetIndex = parts.findIndex((part, index) => normalizedLetter(part) === wanted && (wanted !== 'ا' || index === 0));
        parts.forEach((part, index) => {
          if (index === targetIndex) { const highlight = document.createElement('span'); highlight.className = 'cue-word-highlight'; highlight.textContent = part; example.append(highlight); }
          else example.append(document.createTextNode(part));
        });
        const translation = document.createElement('p'); translation.className = 'cue-example-translation'; translation.lang = 'en'; translation.textContent = meta.translation;
        const transliterationText = String(meta.pronunciation || '').toLocaleLowerCase('en-US');
        const transliterationPrefix = TRANSLITERATION_PREFIX[itemIndex];
        if (!transliterationPrefix || !transliterationText.startsWith(transliterationPrefix.toLocaleLowerCase('en-US'))) throw new Error(`Invalid transliteration prefix for ${itemIndex}`);
        const transliteration = document.createElement('p'); transliteration.className = 'cue-example-transliteration'; transliteration.lang = 'en'; transliteration.dir = 'ltr';
        const phoneticPrefix = document.createElement('span'); phoneticPrefix.className = 'cue-latin-highlight'; phoneticPrefix.textContent = transliterationPrefix;
        transliteration.append(document.createTextNode('/'), phoneticPrefix, document.createTextNode(`${transliterationText.slice(transliterationPrefix.length)}/`));
        exampleCopy.append(example, translation, transliteration); exampleArea.append(illustration, exampleCopy); exampleBlock.append(exampleLabel, exampleArea);

        const status = document.createElement('span'); status.className = 'cue-audio-error'; status.setAttribute('role', 'alert'); status.hidden = true;
        let nextExampleRate = 1.0;
        function addAudio(kind, button, container) {
          const audio = document.createElement('audio'); audio.preload = 'none'; audio.src = `${audioBase}${itemIndex}-${kind}.mp3`;
          audio.dataset.kind = kind; audio.dataset.index = String(itemIndex); audio.playbackRate = 1; audio.preservesPitch = true;
          button.addEventListener('click', () => {
            status.hidden = true;
            root.querySelectorAll('audio').forEach(other => { if (other !== audio) { other.pause(); other.currentTime = 0; } });
            const rate = kind === 'word' ? nextExampleRate : 1.0;
            audio.playbackRate = rate; audio.preservesPitch = true;
            if (kind === 'word') nextExampleRate = rate === 1.0 ? 0.8 : 1.0;
            audio.currentTime = 0;
            try {
              const playback = audio.play();
              if (playback && typeof playback.catch === 'function') playback.catch(error => {
                if (error && error.name === 'AbortError') return;
                if (root && root.contains(card)) { status.textContent = `Audio could not be played: ${error.message || 'Check the file or audio settings.'}`; status.hidden = false; }
              });
            } catch (error) { status.textContent = `Audio could not be played: ${error.message || 'Check the file or audio settings.'}`; status.hidden = false; }
          });
          container.append(button, audio);
        }
        function speakerIcon() { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a7.5 7.5 0 0 1 0 10"/></svg>'; }
        const letterButton = document.createElement('button'); letterButton.type = 'button'; letterButton.className = 'cue-audio-button cue-letter-play';
        letterButton.setAttribute('aria-label', `Play ${LETTER_NAMES[itemIndex]} letter audio`); letterButton.innerHTML = `${speakerIcon()}<span class="cue-sr-only">Play letter audio</span>`;
        addAudio('letter', letterButton, letterAudioControl);
        const exampleControls = document.createElement('div'); exampleControls.className = 'cue-example-controls';
        const exampleButton = document.createElement('button'); exampleButton.type = 'button'; exampleButton.className = 'cue-audio-button cue-example-play';
        exampleButton.setAttribute('aria-label', 'Play Example'); exampleButton.innerHTML = `${speakerIcon()}<span>Play Example</span>`;
        addAudio('word', exampleButton, exampleControls);

        card.append(top, glyph, title, letterAudioControl, definitionBlock, exampleBlock, exampleControls, status);
        const nav = document.createElement('nav'); nav.className = 'cue-letter-navigation'; nav.setAttribute('aria-label', 'Letter navigation'); nav.dir = 'ltr';
        const previous = document.createElement('button'); previous.type = 'button'; previous.className = 'cue-nav-button cue-previous'; previous.textContent = 'Previous';
        previous.disabled = currentIndex === 0; previous.setAttribute('aria-label', 'Previous letter');
        previous.addEventListener('click', () => moveTo(currentIndex - 1, '.cue-nav-button.cue-previous'));
        const next = document.createElement('button'); next.type = 'button'; next.className = 'cue-nav-button cue-next'; next.textContent = 'Next';
        next.disabled = currentIndex === currentRows.length - 1; next.setAttribute('aria-label', 'Next letter');
        next.addEventListener('click', () => moveTo(currentIndex + 1, '.cue-nav-button.cue-next'));
        nav.append(previous, next);
        stage.replaceChildren(card, nav);
      }
      function graphemes(text) {
        const result = [];
        for (const char of Array.from(String(text || ''))) {
          if (/^[\u064b-\u065f\u0670\u06d6-\u06ed]$/u.test(char) && result.length) result[result.length - 1] += char;
          else result.push(char);
        }
        return result;
      }
      function normalizedLetter(grapheme) {
        return String(grapheme || '').replace(/[\u064b-\u065f\u0670\u06d6-\u06ed]/gu, '').replace(/ـ/gu, '').replace(/[أإآٱؤئء]/gu, 'ا');
      }
      function removeFinalMark(text) { return String(text || '').replace(/[\u064b-\u065f\u0670\u06d6-\u06ed]+$/gu, ''); }
      function moveTo(index, focusSelector) {
        if (!currentRows.length || !root || root.dataset.route !== 'alphabet') return;
        stopAudio();
        currentIndex = Math.max(0, Math.min(currentRows.length - 1, index));
        renderCard(root.querySelector('.cue-letter-stage'));
        const focusTarget = root.querySelector(focusSelector);
        if (focusTarget && !focusTarget.disabled) focusTarget.focus();
      }

      trigger.addEventListener('click', openMenu);
      trigger.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openMenu(); } });
      document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu) closeMenu(true); });
      document.addEventListener('click', event => { if (menu && !menu.contains(event.target) && !trigger.contains(event.target)) closeMenu(); });
      return true;
    }

    const bindShell = shell => { if (shell) bindTrigger(shell.querySelector('span.cue-language')); };
    bindShell(document.querySelector('#cue-home-shell'));
    if (!shellObserver && document.body) {
      shellObserver = new MutationObserver(records => {
        for (const record of records) for (const node of record.addedNodes) {
          if (node.nodeType !== Node.ELEMENT_NODE) continue;
          if (node.matches('#cue-home-shell')) bindShell(node);
          else if (node.querySelector) bindShell(node.querySelector('#cue-home-shell'));
        }
      });
      shellObserver.observe(document.body, { childList: true, subtree: true });
    }
    return true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init(), { once: true });
  else init();
  window.CueArabicFeature = { init };
})();
