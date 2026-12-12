(function () {
  'use strict';
  var KEY = 'cue_stories_settings_v1';
  var PREVIEW = 'cue-stories-settings-preview-v1';
  var AR = ["Cairo", "Tajawal", "IBM Plex Sans Arabic", "Noto Sans Arabic", "Almarai", "Readex Pro", "Alexandria", "Mada", "Rubik", "Vazirmatn", "Noto Naskh Arabic", "Noto Kufi Arabic", "Amiri", "Changa", "El Messiri", "Baloo Bhaijaan 2", "Markazi Text", "Harmattan"];
  var EN = ["Inter", "Roboto", "Open Sans", "Lato", "Nunito Sans", "Source Sans 3", "IBM Plex Sans", "Noto Sans", "Manrope", "Work Sans", "Instagram Sans", "Instagram Sans Bold", "Poppins", "Montserrat", "DM Sans", "Plus Jakarta Sans", "Outfit", "Atkinson Hyperlegible", "Lexend", "Literata"];
  var saved = new WeakMap(), fontLinks = Object.create(null), observer = null;
  var current = { version: 1, ar: 'default', en: 'default', arSize: 100, enSize: 100, arWeight: 'default', enWeight: 'default', alignment: 'default' };
  var TEXT_ROOT = '#text', SHEET_ROOT = '#sheet';
  var TEXT_TARGETS = '.en, .tr';
  var SHEET_TARGETS = '.sh-word, .sh-en, .sh-ar, .sh-exar, .cue-story-context-en, .cue-story-context-ar';

  function normalize(input) {
    input = input && typeof input === 'object' ? input : {};
    function font(value, choices) { return choices.indexOf(value) >= 0 ? value : 'default'; }
    function size(value) {
      if (typeof value !== 'number' && typeof value !== 'string') return 100;
      if (String(value).trim() === '') return 100;
      var n = Number(value);
      if (!Number.isFinite(n) || n < 25 || n > 200) return 100;
      return Math.round(n / 5) * 5;
    }
    function weight(value) {
      if (value === 'default' || value === undefined || value === null || value === '') return 'default';
      var n = Number(value);
      if (!Number.isFinite(n) || n < 300 || n > 900) return 'default';
      return Math.round(n / 100) * 100;
    }
    return { version: 1, ar: font(input.ar, AR), en: font(input.en, EN), arSize: size(input.arSize), enSize: size(input.enSize), arWeight: weight(input.arWeight), enWeight: weight(input.enWeight), alignment: ['center','left','right'].indexOf(input.alignment) >= 0 ? input.alignment : 'default' };
  }
  function readSaved() {
    try { return normalize(JSON.parse(window.localStorage.getItem(KEY) || '{}')); }
    catch (_) { return normalize(null); }
  }
  function langFor(el) { return el.matches('.tr, .sh-ar, .sh-exar') ? 'ar' : 'en'; }
  function ensureFont(name) {
    if (!name || fontLinks[name]) return;
    // Instagram is a Latin-only family, loaded separately from Google Fonts.
    if (name === 'Instagram Sans' || name === 'Instagram Sans Bold') {
      var filename = name === 'Instagram Sans Bold' ? 'Instagram%20Sans%20Bold.woff' : 'Instagram%20Sans.woff';
      var face = new FontFace(name, 'url(https://fonts.cdnfonts.com/s/93599/' + filename + ')', { style: 'normal', weight: '400', display: 'swap' });
      document.fonts.add(face);
      fontLinks[name] = face;
      face.load().catch(function () {});
      return;
    }
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(name).replace(/%20/g, '+') + ':wght@400;700&display=swap';
    link.dataset.cueStoriesFont = name;
    (document.head || document.documentElement).appendChild(link);
    fontLinks[name] = link;
  }
  function inRoot(el, rootSelector) {
    var root = document.querySelector(rootSelector);
    return !!root && root.contains(el);
  }
  function eligible(el) {
    return el && el.nodeType === 1 && ((el.matches(TEXT_TARGETS) && inRoot(el, TEXT_ROOT)) || (el.matches(SHEET_TARGETS) && inRoot(el, SHEET_ROOT)));
  }
  function restore(el, base) {
    el.style.fontSize = base.inlineSize;
    el.style.fontFamily = base.inlineFamily;
    el.style.fontWeight = base.inlineWeight;
    el.style.textAlign = base.inlineTextAlign;
  }
  function applyElement(el) {
    if (!eligible(el)) return;
    var base = saved.get(el);
    if (base) restore(el, base);
    else {
      var cs = window.getComputedStyle(el);
      base = { size: parseFloat(cs.fontSize) || 16, inlineSize: el.style.fontSize, inlineFamily: el.style.fontFamily, inlineWeight: el.style.fontWeight, inlineTextAlign: el.style.textAlign };
      saved.set(el, base);
    }
    var lang = langFor(el), scale = current[lang + 'Size'] / 100;
    var name = current[lang] === 'default' ? '' : current[lang];
    var weight = current[lang + 'Weight'];
    if (name) el.style.fontFamily = '"' + name.replace(/"/g, '') + '", sans-serif';
    if (scale !== 1) el.style.fontSize = (base.size * scale) + 'px';
    if (weight !== 'default') el.style.fontWeight = String(weight);
    if (el.matches(TEXT_TARGETS) && inRoot(el, TEXT_ROOT) && current.alignment !== 'default') el.style.textAlign = current.alignment;
  }
  function collect(root, selector) {
    if (!root) return [];
    var result = [];
    if (root.matches && root.matches(selector)) result.push(root);
    root.querySelectorAll(selector).forEach(function (el) { result.push(el); });
    return result;
  }
  function applyRoots() {
    var list = [];
    list = list.concat(collect(document.querySelector(TEXT_ROOT), TEXT_TARGETS));
    list = list.concat(collect(document.querySelector(SHEET_ROOT), SHEET_TARGETS));
    // Restore all owned values before measuring any baseline, preventing inherited scaling from a prior pass.
    list.forEach(function (el) { var base = saved.get(el); if (base) restore(el, base); });
    list.forEach(applyElement);
  }
  function setSettings(settings) {
    current = normalize(settings);
    if (current.ar !== 'default') ensureFont(current.ar);
    if (current.en !== 'default') ensureFont(current.en);
    applyRoots();
  }
  function init() {
    current = readSaved();
    setSettings(current);
    if (window.MutationObserver && !observer) {
      observer = new MutationObserver(function (records) {
        records.forEach(function (record) {
          record.addedNodes.forEach(function (node) {
            if (node.nodeType !== 1) return;
            // Restrict work to additions within the two verified reading roots.
            var textRoot = document.querySelector(TEXT_ROOT), sheetRoot = document.querySelector(SHEET_ROOT);
            if (textRoot && (textRoot === node || textRoot.contains(node))) collect(node, TEXT_TARGETS).forEach(applyElement);
            if (sheetRoot && (sheetRoot === node || sheetRoot.contains(node))) collect(node, SHEET_TARGETS).forEach(applyElement);
          });
        });
      });
      observer.observe(document.documentElement, { childList: true, subtree: true });
    }
  }
  window.addEventListener('storage', function (event) {
    if (event.key === KEY || event.key === null) setSettings(readSaved());
  });
  window.addEventListener('message', function (event) {
    if (window.parent === window || event.source !== window.parent || event.origin !== window.location.origin || !event.data || event.data.type !== PREVIEW) return;
    setSettings(event.data.settings);
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
  // Preview runtime never persists settings or modifies story content, audio, theme, or progress.
})();

/* CUE_STORY_CONTEXT_SHEET_V2 */
(function () {
  'use strict';
  var root = document.getElementById('text');
  var sheet = document.getElementById('sheet');
  if (!root || !sheet || !window.DATA || !Array.isArray(window.DATA.stories)) return;

  // Repair the one A2 record whose sentence translations were accidentally duplicated.
  var a2Repair = window.DATA.stories.find(function (story) { return story.code === 'A2-006'; });
  if (a2Repair) a2Repair.cl = [
    'في يوم السبت، سمعت لينا صندوقًا يسقط في الشقة المجاورة.',
    'كان جارها الجديد، السيد عمر، ينقل طاولة صغيرة وحده.',
    'عرضت لينا المساعدة، وحملاها معًا إلى المطبخ.',
    'دعاها إلى الشاي، لكنها كانت على وشك اللحاق بقطار.',
    'قبل أن تغادر، أعطاها ورقة عليها رقم هاتفه وشكرها بحرارة.',
    'جعلت بداية ودية المبنى يبدو مختلفًا.'
  ];

  var EXTRA = {
    aden:'عدن (اسم مدينة)', ate:'أكل', bad:'سيئ', barn:'حظيرة', bat:'خفاش؛ وقد تعني مضربًا بحسب السياق',
    bean:'فاصولياء', beans:'فاصولياء', bike:'دراجة', bite:'يعضّ؛ أو قضمة', branch:'غصن',
    broke:'كسر؛ أو انكسر', bush:'شجيرة', cafe:'مقهى', camera:'كاميرا', camps:'مخيمات',
    candles:'شموع', carrot:'جزرة', cheap:'رخيص', chicken:'دجاج', clap:'يصفّق',
    cough:'يسعل؛ أو سعال', cow:'بقرة', crunchy:'مقرمش', cry:'يبكي', cutting:'يقطع؛ أو التقطيع',
    dirty:'متّسخ', doctor:'طبيب', drives:'يقود', ducks:'بطّ؛ أو بطّات', eaten:'أُكِل؛ أو مأكول',
    eid:'عيد', elephant:'فيل', excited:'متحمّس', farther:'أبعد', fingers:'أصابع', fire:'نار',
    float:'يطفو', funny:'مضحك', gone:'ذهب؛ أو غادر', grandma:'الجدة', "grandma's":'الخاص بالجدة',
    grandpa:'الجد', grass:'عشب', grocery:'بقالة؛ أو مشتريات البقالة', guest:'ضيف', hang:'يعلّق',
    hay:'تبن', healthy:'صحي', hid:'أخفى؛ أو اختبأ', hits:'يضرب', hole:'ثقب', hoof:'حافر',
    juice:'عصير', jump:'يقفز', kick:'يركل', kicks:'يركل', leak:'تسرّب', lee:'لي (اسم عائلة)',
    lifts:'يرفع', loaf:'رغيف', loudspeaker:'مكبّر صوت', lunchbox:'علبة طعام', max:'ماكس (اسم شخص)',
    "max's":'الخاص بماكس', medicine:'دواء', mia:'ميا (اسم شخص)', "mia's":'الخاص بميا',
    misses:'يفتقد؛ أو يفوّت', mix:'يخلط', mixes:'يخلط', mom:'أم', mona:'منى (اسم شخص)',
    mountain:'جبل', mouse:'فأر', movie:'فيلم', my:'ـي؛ أو الخاص بي', nest:'عش', net:'شبكة',
    nice:'لطيف؛ أو جميل', noura:'نورة (اسم شخص)', oil:'زيت', parents:'الوالدان', plane:'طائرة',
    planning:'التخطيط؛ أو يخطط', plate:'طبق', pool:'مسبح', popcorn:'فشار', postcard:'بطاقة بريدية',
    prize:'جائزة', puddle:'بركة ماء صغيرة', rabbit:'أرنب', roots:'جذور', round:'مستدير؛ أو جولة',
    sad:'حزين', scare:'يخيف', seaside:'شاطئ البحر', setting:'إعداد؛ أو مكان بحسب السياق',
    sheep:'خروف؛ أو غنم', shell:'صدفة؛ أو قشرة', shells:'أصداف', shoot:'يطلق؛ أو يصوّر',
    snowball:'كرة ثلج', son:'ابن', spell:'يتهجّى', square:'مربّع', star:'نجمة؛ أو نجم',
    sweet:'حلو؛ أو لطيف', tennis:'التنس', test:'اختبار؛ أو يختبر', tie:'يربط؛ أو ربطة عنق',
    tonight:'الليلة', toy:'لعبة', turtle:'سلحفاة', unknown:'مجهول',
    unpacked:'أفرغ محتويات الحقيبة؛ أو فكّ التغليف', vet:'طبيب بيطري', wave:'موجة؛ أو يلوّح',
    waves:'أمواج؛ أو يلوّح', wheel:'عجلة', wife:'زوجة', wood:'خشب', yemen:'اليمن', yesterday:'أمس',
    background:'خلفية', bilal:'بلال (اسم شخص)', bunches:'عناقيد؛ أو مجموعات', chose:'اختار',
    code:'رمز؛ أو شفرة', complete:'كامل؛ أو يُكمل', confirmation:'تأكيد', direction:'اتجاه',
    doorway:'مدخل؛ أو فتحة الباب', due:'مستحق؛ أو بسبب', emergency:'حالة طوارئ',
    explanation:'شرح؛ أو تفسير', fair:'عادل؛ أو معرض بحسب السياق', farid:'فريد (اسم شخص)',
    fee:'رسوم', force:'قوة؛ أو يُجبر', forecast:'توقّع؛ أو نشرة جوية', glove:'قفاز',
    guess:'يخمّن؛ أو تخمين', guessing:'التخمين', guests:'ضيوف', hinges:'مفصلات',
    ingredient:'مكوّن', ink:'حبر', interview:'مقابلة', online:'عبر الإنترنت', organize:'ينظّم',
    password:'كلمة مرور', private:'خاص؛ أو سري', rana:'رنا (اسم شخص)',
    recognize:'يتعرّف على؛ أو يميّز', reliable:'موثوق', renew:'يجدّد', replace:'يستبدل',
    scanned:'مسح ضوئيًا', screw:'برغي؛ أو يربط ببرغي', sell:'يبيع', serious:'جادّ؛ أو خطير',
    sorted:'رتّب؛ أو مصنّف', squeak:'صرير؛ أو يصدر صريرًا', stepped:'خطا؛ أو داس',
    swap:'يبدّل؛ أو تبادل', third:'الثالث', tighten:'يشدّ؛ أو يحكم الإغلاق',
    tissue:'منديل ورقي؛ أو نسيج', tying:'يربط؛ أو الربط', usual:'معتاد',
    volunteers:'متطوّعون', zip:'سحّاب؛ أو يغلق بالسحّاب',
    bananas:'موز', "brother's":'الخاص بالأخ', cans:'علب', cats:'قطط', checking:'التحقّق؛ أو يفحص',
    "child's":'الخاص بالطفل', choosing:'الاختيار؛ أو يختار', counts:'يعدّ؛ أو عدد', evenly:'بالتساوي',
    explains:'يشرح', farmer:'مزارع', "father's":'الخاص بالأب', feeder:'معلف؛ أو وعاء طعام للحيوان',
    feeding:'إطعام؛ أو يطعم', fills:'يملأ', hats:'قبعات', helping:'المساعدة؛ أو يساعد',
    hides:'يخفي؛ أو يختبئ', laces:'أربطة الحذاء', leads:'يقود؛ أو يؤدي إلى', liked:'أحبّ؛ أو أعجب بـ',
    likes:'يحبّ؛ أو يعجبه', "lina's":'الخاص بلينا', listens:'يستمع', loves:'يحبّ', marks:'علامات؛ أو درجات',
    meets:'يلتقي', notebooks:'دفاتر', others:'آخرون', packing:'حزم الأمتعة؛ أو التعبئة',
    packs:'يحزم؛ أو يعبّئ', photos:'صور', picks:'يختار؛ أو يلتقط', plays:'يلعب؛ أو يعزف',
    poster:'ملصق؛ أو إعلان', pours:'يسكب', practices:'يتدرّب؛ أو يمارس', preparing:'يجهّز؛ أو التحضير',
    proudly:'بفخر', rained:'أمطرت', recorder:'مسجّل؛ أو آلة تسجيل', resting:'يستريح؛ أو الراحة',
    rests:'يستريح', "sami's":'الخاص بسامي', seats:'مقاعد', "sister's":'الخاص بالأخت',
    spending:'قضاء الوقت؛ أو الإنفاق', sticks:'أعواد؛ أو يلتصق', studies:'يدرس؛ أو دراسات',
    studying:'الدراسة؛ أو يدرس', talks:'يتحدث', throws:'يرمي', tidied:'رتّب؛ أو نظّف',
    watering:'يسقي؛ أو ريّ النباتات',
    "bag's":'الخاص بالحقيبة', charged:'شحن؛ أو اتهم بحسب السياق', collected:'جمع',
    counted:'عدّ؛ أو أحصى', "cousin's":'الخاص بابن/ابنة العم أو الخال', drinking:'الشرب؛ أو يشرب',
    "everyone's":'الخاص بالجميع', groups:'مجموعات', houses:'منازل', indoors:'في الداخل',
    lasts:'يستمر؛ أو يدوم', layer:'طبقة', matches:'يطابق؛ أو مباريات', pressing:'الضغط؛ أو يضغط',
    remembering:'التذكّر؛ أو يتذكّر', repairing:'إصلاح؛ أو يصلح', rested:'استراح',
    reviewed:'راجع؛ أو استعرض', risks:'مخاطر؛ أو يخاطر', sheets:'أوراق؛ أو ملاءات',
    windows:'نوافذ', workers:'عمّال'
  };

  function normalizeText(value) {
    return String(value || '').replace(/\s+/g, ' ').trim();
  }
  function currentStoryIndex() {
    var english = Array.prototype.map.call(root.querySelectorAll('.en'), function (el) {
      return el.textContent || '';
    }).join('\n\n');
    var normalized = normalizeText(english);
    return window.DATA.stories.findIndex(function (story) {
      return normalizeText(story.text) === normalized;
    });
  }
  function sentenceAt(story, offset) {
    var text = story.text || '', parts = [], start = 0;
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (ch !== '.' && ch !== '?' && ch !== '!') continue;
      if (ch === '.' && /\b(?:Mr|Mrs)$/.test(text.slice(Math.max(start, i - 4), i))) continue;
      var end = i + 1;
      while (end < text.length && /["'”’)]/.test(text.charAt(end))) end++;
      if (end === text.length || /\s/.test(text.charAt(end))) {
        parts.push({ start: start, end: end, text: text.slice(start, end).trim() });
        while (end < text.length && /\s/.test(text.charAt(end))) end++;
        start = end;
        i = end - 1;
      }
    }
    if (start < text.length) parts.push({ start: start, end: text.length, text: text.slice(start).trim() });
    var index = parts.findIndex(function (part) { return offset >= part.start && offset <= part.end; });
    if (index < 0) index = 0;
    return { en: parts[index] ? parts[index].text : text, ar: (story.cl && story.cl[index]) || (story.tr && story.tr[0]) || '' };
  }

  var lastWord = null;
  root.addEventListener('click', function (event) {
    var word = event.target.closest && event.target.closest('.w');
    if (word) lastWord = word;
  });

  function enhanceSheet() {
    if (!lastWord || !sheet.classList.contains('show')) return;
    var storyIndex = currentStoryIndex();
    if (storyIndex < 0) return;
    var story = window.DATA.stories[storyIndex];
    if (!story || story.level > 2) return;
    var offset = Number(lastWord.dataset.s || 0);
    var signature = story.code + ':' + offset;
    if (sheet.dataset.cueContextKey === signature && sheet.querySelector('.cue-story-context-card')) return;
    var meaning = sheet.querySelector('.sh-ar');
    if (!meaning) return;

    var key = String(lastWord.dataset.w || lastWord.textContent || '').toLowerCase().replace(/’/g, "'");
    var base = window.DATA.words && window.DATA.words[key] && window.DATA.words[key].a;
    var fallback = EXTRA[key];
    if ((!meaning.textContent || /لا توجد تفاصيل لهذه الكلمة/.test(meaning.textContent)) && fallback) meaning.textContent = fallback;

    if (base && base !== meaning.textContent) {
      var baseLabel = document.createElement('div');
      baseLabel.className = 'cue-sheet-label';
      baseLabel.textContent = 'المعنى الأساسي';
      var baseText = document.createElement('p');
      baseText.className = 'cue-sheet-meaning';
      baseText.textContent = base;
      meaning.parentNode.insertBefore(baseText, meaning);
      meaning.parentNode.insertBefore(baseLabel, baseText);
      var contextLabel = document.createElement('div');
      contextLabel.className = 'cue-sheet-label';
      contextLabel.textContent = 'المعنى في سياق القصة';
      meaning.parentNode.insertBefore(contextLabel, meaning);
    } else {
      var label = document.createElement('div');
      label.className = 'cue-sheet-label';
      label.textContent = 'المعنى بالعربية';
      meaning.parentNode.insertBefore(label, meaning);
    }

    var context = sentenceAt(story, offset);
    var card = document.createElement('section');
    card.className = 'cue-story-context-card';
    var title = document.createElement('div');
    title.className = 'cue-sheet-label';
    title.textContent = 'الجملة التي وردت فيها';
    var english = document.createElement('p');
    english.className = 'cue-story-context-en';
    english.dir = 'ltr';
    english.textContent = context.en;
    var translationTitle = document.createElement('div');
    translationTitle.className = 'cue-sheet-label cue-sheet-label-ar';
    translationTitle.textContent = 'الترجمة السياقية للجملة';
    var arabic = document.createElement('p');
    arabic.className = 'cue-story-context-ar';
    arabic.dir = 'rtl';
    arabic.textContent = context.ar;
    card.appendChild(title);
    card.appendChild(english);
    card.appendChild(translationTitle);
    card.appendChild(arabic);

    var example = sheet.querySelector('.sh-ex');
    if (example) example.remove();
    sheet.appendChild(card);
    sheet.dataset.cueContextKey = signature;
  }

  var observer = new MutationObserver(function () { enhanceSheet(); });
  observer.observe(sheet, { childList: true, subtree: true });
  root.addEventListener('click', function () { requestAnimationFrame(enhanceSheet); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') lastWord = null;
  });

  var arabicSerif = document.createElement('link');
  arabicSerif.rel = 'stylesheet';
  arabicSerif.href = 'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap';
  document.head.appendChild(arabicSerif);

  var style = document.createElement('style');
  style.textContent = [
    '.cue-sheet-label{margin:12px 0 4px;color:var(--muted);font-size:.78rem;font-weight:700;letter-spacing:.02em}',
    '.cue-sheet-meaning{margin:0 0 8px;font-family:"Noto Naskh Arabic","Amiri",Georgia,serif;font-size:1.22rem;line-height:1.8}',
    '.sh-ar{font-family:"Noto Naskh Arabic","Amiri",Georgia,serif;font-size:1.35rem;line-height:1.9}',
    '.cue-story-context-card{margin-top:14px;padding:14px;border:1px solid color-mix(in srgb,var(--accent) 30%,var(--line));border-radius:16px;background:color-mix(in srgb,var(--accent) 7%,var(--surface))}',
    '.cue-story-context-en{margin:0;color:var(--ink);font-family:"Literata",Georgia,"Times New Roman",serif;font-size:1.15rem;line-height:1.8;text-align:left;direction:ltr}',
    '.cue-story-context-ar{margin:6px 0 0;color:var(--ink);font-family:"Noto Naskh Arabic","Amiri",Georgia,serif;font-size:1.25rem;line-height:2;text-align:right;direction:rtl}',
    '.sh-exar{font-family:"Noto Naskh Arabic","Amiri",Georgia,serif}'
  ].join('\n');
  document.head.appendChild(style);
})();
