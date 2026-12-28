/* ردّ اختبارات المستوى الأول: القاعدة مطبّقة على الجواب الصحيح، بالمصطلح الإنجليزي ومعناه العربي. */
(function () {
'use strict';

function set(s) { var o = {}; s.split(' ').forEach(function (w) { o[w] = 1; }); return o; }
var PRON = set('i you he she it we they');
var OBJ = set('me him them us');
var DEM = set('this that these those');
var POSS = set('my your his her its our their');
var DET = set('a an the');
var BE = set('am is are');
var DOAUX = set('do does did');
var NEGAUX = set("don't doesn't didn't isn't aren't");
var QW = set('what who where when why how');
var PREP = set('in on at under behind beside between with without for about of front');
var CONJ = set('and or then but');
var TIME = set('yesterday today night week now');
var NUM = set('one two three four five six seven eight eighteen twenty sixteen fourteen forty sixty hundred thousand many much');
var ADJ = set('angry beautiful big black blue brave busy cold easy empty fine friendly good green happy hot late new nice old ready red sleepy small smart strong tired white last');
var VERB = set('come planned tried try ate bought buy came clean cleaned cook cooked cooks cover cried drank drink drinks eat eats go has have like liked likes loved need open opened opens order play played plays read reads run runs saw see sees sing sings sleep sleeps stopped study studied swim swims talk talked tried visit visited waited walk walked want wanted wants watch watched watches work worked works write writes wrote went');
var PROPER = set('ahmed ali mohammed mona sara omar zaid huda');
var SHORT = { "i'm": ['I', "'m (am)"], "he's": ['He', "'s (is)"], "she's": ['She', "'s (is)"], "it's": ['It', "'s (is)"], "we're": ['We', "'re (are)"], "they're": ['They', "'re (are)"] };

var TERM = {
  S: ['Subject', 'الفاعل', 'من يقوم بالفعل أو من نتحدث عنه', 's'],
  H: ['Helping verb', 'الفعل المساعد', 'يأتي مع الفاعل ليكمل الجملة أو ليكوّن النفي والسؤال', 'h'],
  V: ['Verb', 'الفعل', 'الكلمة التي تدل على العمل', 'v'],
  N: ['not', 'أداة النفي', 'تنفي الجملة', 'n'],
  Q: ['Question word', 'أداة الاستفهام', 'تسأل عن معلومة', 'q'],
  O: ['Object', 'المفعول به', 'من أو ما وقع عليه الفعل', 'o'],
  C: ['Complement', 'التكملة', 'تكمل المعنى بعد am / is / are', 'o'],
  P: ['Preposition', 'حرف الجر', 'يبيّن المكان أو العلاقة', 'l'],
  L: ['Conjunction', 'أداة الربط', 'تربط كلمتين أو جملتين', 'l'],
  T: ['Time', 'ظرف الزمان', 'يبيّن متى حدث الفعل', 'o'],
  X: ['Infinitive', 'المصدر (أن / لكي + فعل)', 'to ثم الفعل بأصله', 'v'],
  Y: ['Yes / No', 'نعم / لا', 'بداية الإجابة القصيرة', 'o'],
  art: ['Article', 'أداة التعريف أو التنكير', 'a / an للنكرة، the للمعرفة', 'h'],
  adj: ['Adjective', 'الصفة', 'تصف الاسم وتأتي قبله', 'v'],
  noun: ['Noun', 'الاسم', 'اسم شخص أو شيء أو مكان', 's'],
  plural: ['Plural noun', 'اسم جمع', 'أكثر من واحد', 's'],
  num: ['Number', 'العدد', 'يأتي قبل الاسم', 'q'],
  poss: ['Possessive adjective', 'صفة الملكية', 'تأتي قبل الشيء المملوك', 'q'],
  owner: ['Possessive (’s)', 'المالك', 'نضيف ’s للمالك قبل الشيء', 'q'],
  dem: ['Demonstrative', 'اسم الإشارة', 'يشير إلى قريب أو بعيد', 'q'],
  pron: ['Subject pronoun', 'ضمير الفاعل', 'يأتي قبل الفعل', 's'],
  obj: ['Object pronoun', 'ضمير المفعول به', 'يأتي بعد الفعل أو حرف الجر', 'o'],
  suffix: ['Plural ending', 'علامة الجمع', 'نضيفها إلى آخر المفرد', 'n'],
  vowel: ['Vowel', 'حرف علّة', 'a · e · i · o · u', 'n'],
  verb: ['Verb', 'الفعل', 'يدل على العمل', 'v'],
  aux: ['Helping verb', 'الفعل المساعد', 'am / is / are / do / does / did', 'h'],
  neg: ['Negative', 'أداة النفي', 'not · don’t · doesn’t · didn’t', 'n'],
  qw: ['Question word', 'أداة الاستفهام', 'تأتي في أول السؤال', 'q'],
  prep: ['Preposition', 'حرف الجر', 'يبيّن المكان أو العلاقة', 'l'],
  conj: ['Conjunction', 'أداة الربط', 'تربط كلمتين أو جملتين', 'l']
};

function text(h) {
  var d = document.createElement('div');
  d.innerHTML = String(h || '').replace(/<(br|\/p|\/div|small)[^>]*>/gi, ' $&');
  return d.textContent.replace(/\s+/g, ' ').trim();
}
function prs(h) {
  var d = document.createElement('div'); d.innerHTML = String(h || '');
  return Array.prototype.map.call(d.querySelectorAll('.pr'), function (e) { return e.textContent.trim(); });
}
function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function isEnglish(t) { return !!t && /[A-Za-z]/.test(t) && !/[؀-ۿ]/.test(t); }
function words(t) { return t.replace(/’/g, "'").match(/[A-Za-z]+(?:'[a-z]*)?/g) || []; }

function base(w) {
  w = w.toLowerCase();
  if (BE[w] || DOAUX[w] || NEGAUX[w]) return 'aux';
  if (w === 'not' || w === 'no') return 'neg';
  if (PRON[w]) return 'pron';
  if (OBJ[w]) return 'obj';
  if (DEM[w]) return 'dem';
  if (POSS[w]) return 'poss';
  if (DET[w]) return 'art';
  if (QW[w]) return 'qw';
  if (w === 'to') return 'to';
  if (PREP[w]) return 'prep';
  if (CONJ[w]) return 'conj';
  if (TIME[w]) return 'time';
  if (NUM[w]) return 'num';
  if (/'s$|s'$/.test(w)) return 'owner';
  if (VERB[w]) return 'verb';
  if (ADJ[w]) return 'adj';
  return 'noun';
}
function isPlural(w) { return /^(men|women|children|people|feet|teeth)$/i.test(w) || (/s$/i.test(w) && !/^(bus|glass|dress|class|news)$/i.test(w)); }

/* نوع كل كلمة بحسب ما قبلها وما بعدها */
function tag(ws) {
  var t = ws.map(base);
  for (var i = 0; i < ws.length; i++) {
    var w = ws[i].toLowerCase(), prev = i ? t[i - 1] : '', next = i + 1 < ws.length ? base(ws[i + 1]) : '';
    var afterDet = prev === 'art' || prev === 'poss' || prev === 'num' || prev === 'adj' || prev === 'owner' || (prev === 'dem' && i > 1);
    if (t[i] === 'verb' && afterDet) t[i] = (next === 'noun') ? 'adj' : 'noun';
    if (w === 'clean' && (prev === 'art' || (i && BE[ws[i - 1].toLowerCase()]) || next === 'noun')) t[i] = 'adj';
    if (w === 'orange') t[i] = next === 'noun' ? 'adj' : 'noun';
    if (w === 'cold' && next === 'noun') t[i] = 'adj';
    if (w === 'her' && (!next || /prep|conj|time|art|pron/.test(next))) t[i] = 'obj';
    if (w === 'it' || w === 'you') { if (prev === 'verb' || prev === 'prep' || prev === 'to') t[i] = 'obj'; }
    if ((w === 'cook' || w === 'drink') && prev === 'art') t[i] = 'noun';
  }
  return t;
}

/* تقسيم الجملة إلى أجزاء: [الرمز، الكلمات] */
function parts(sentence) {
  var list = String(sentence).match(/[^.?!]+[.?!]*/g) || [];
  if (list.length > 1) {
    var all = [];
    for (var n = 0; n < list.length; n++) { var one = clause(list[n]); if (!one) return null; all = all.concat(one); }
    return all;
  }
  return clause(sentence);
}
function clause(sentence) {
  var ws = [];
  words(sentence).forEach(function (w) { var s = SHORT[w.toLowerCase()]; if (s) ws.push(s[0], s[1]); else ws.push(w); });
  var t = ws.map(function (w) { return /^'(m|s|re) /.test(w) ? 'aux' : null; });
  var tg = tag(ws.map(function (w) { return /^'(m|s|re) /.test(w) ? 'is' : w; }));
  t = tg;
  var hasVerb = t.indexOf('verb') >= 0 || t.indexOf('aux') >= 0;
  if (!hasVerb) return null;
  var out = [], lastPhrase = 'O', question = /\?\s*$/.test(sentence) || /^(am|is|are|do|does|did|what|who|where|when|why|how)$/.test((ws[0] || '').toLowerCase()), subjectDone = false, be = false, i = 0;
  function push(k, w) {
    var last = out[out.length - 1];
    if (last && last[0] === k && (k === 'S' || k === 'O' || k === 'C' || k === 'T')) last[1] += ' ' + w;
    else out.push([k, w]);
  }
  function phrase(k) { /* مجموعة اسمية واحدة */
    while (i < ws.length && /art|poss|num|adj|owner/.test(t[i])) push(k, ws[i++]);
    if (i < ws.length && /noun|pron|obj|dem/.test(t[i])) {
      var head = t[i]; push(k, ws[i++]);
      if (head === 'dem' && /adj|noun/.test(t[i] || '') && !(k === 'S' && i === ws.length - 1 && t[i] === 'noun' && /this|these|those/i.test(ws[i - 1]) && ws.length < 4)) {
        while (t[i] === 'adj') push(k, ws[i++]);
        if (t[i] === 'noun') push(k, ws[i++]);
      }
    }
    if (t[i] === 'conj' && ws[i].toLowerCase() === 'and' && /noun/.test(t[i + 1] || '') && t[i - 1] === 'noun' && k === 'S') { push(k, ws[i++]); push(k, ws[i++]); }
  }
  while (i < ws.length) {
    var w = ws[i], x = t[i], lw = w.toLowerCase();
    if (lw === 'yes' || (lw === 'no' && i === 0)) { push('Y', w); i++; continue; }
    if (x === 'qw') {
      if (lw === 'how' && i + 1 < ws.length && /^(many|much|old)$/i.test(ws[i + 1])) { push('Q', w + ' ' + ws[i + 1]); var old = /^old$/i.test(ws[i + 1]); i += 2; if (!old) phrase('S'); continue; }
      push('Q', w); i++; continue;
    }
    if (x === 'aux') {
      be = !!BE[lw] || /^'/.test(w) || /^(isn't|aren't)$/.test(lw);
      push('H', w); i++;
      if (question && !subjectDone && i < ws.length && t[i] !== 'neg') { phrase('S'); subjectDone = true; }
      continue;
    }
    if (x === 'neg') { push('N', w); i++; continue; }
    if (x === 'conj') {
      push('L', w); i++;
      if (lw === 'then' || t[i + 1] === 'verb' || t[i + 1] === 'aux') { subjectDone = false; be = false; }
      else if (t[i] !== 'verb' && t[i] !== 'aux') phrase(out.length > 1 && out[out.length - 2][0] === 'S' ? 'S' : lastPhrase);
      continue;
    }
    if (x === 'to') {
      if (t[i + 1] === 'verb') { push('X', w + ' ' + ws[i + 1]); i += 2; be = false; continue; }
      push('P', w); i++; phrase('O'); lastPhrase = 'O'; continue;
    }
    if (x === 'prep') {
      if (lw === 'front') { i++; continue; }
      if (lw === 'in' && t[i + 1] === 'prep' && /^front$/i.test(ws[i + 1])) { push('P', 'in front of'); i += 3; } else { push('P', w); i++; }
      phrase('O'); continue;
    }
    if (lw === 'every' && i + 1 < ws.length) { push('T', w + ' ' + ws[i + 1]); i += 2; continue; }
    if (x === 'time') { push('T', w); i++; continue; }
    if (lw === 'last' && t[i + 1] === 'time') { push('T', w + ' ' + ws[i + 1]); i += 2; continue; }
    if (x === 'verb') { push('V', w); i++; subjectDone = true; be = false; continue; }
    if (!subjectDone && !question) {
      while (i < ws.length && !/verb|aux|neg/.test(t[i])) push('S', ws[i++]);
      subjectDone = true; continue;
    }
    lastPhrase = be ? 'C' : (out.length ? 'O' : 'S'); push(lastPhrase, w); i++;
  }
  return out;
}

/* عبارة بلا فعل: نسمّي كل كلمة */
function phraseParts(t) {
  if (/^in front of$/i.test(t)) return [['prep', 'in front of']];
  var ws = words(t), tg = tag(ws);
  return ws.map(function (w, i) {
    var k = tg[i];
    if (k === 'noun' && isPlural(w)) k = 'plural';
    if (k === 'to' || (k === 'prep')) k = 'prep';
    if (/^e?s$/.test(w) && i) k = 'suffix';
    if (k === 'time') k = 'noun';
    if (PROPER[w.toLowerCase()]) k = 'noun';
    return [TERM[k] ? k : 'noun', w];
  });
}

/* الجملة أو الكلمة الصحيحة المستخرجة من السؤال */
function answer(q) {
  var html = String(q.html || ''), shown = prs(html), exp = prs(q.exp || q.info);
  var whole = function (l) { return l.filter(function (s) { return isEnglish(s) && words(s).length > 2 && s.indexOf('___') < 0 && s.indexOf('/') < 0; }); };
  if (q.multi) {
    var pron = text(q.pron), post = text(q.post), joined = q.correct.join(' ');
    if (!pron && !post && !q.ordered) return { list: q.correct };
    return { s: [pron, joined, post].filter(Boolean).join(' ') };
  }
  var ok = q.opts.filter(function (o) { return o.ok; })[0], a = ok ? text(ok.t) : '';
  var gap = shown.filter(function (s) { return s.indexOf('___') >= 0; })[0];
  if (isEnglish(a) && gap && words(a).length < 3) return { s: gap.replace(/_{2,}/, a).replace(/\s*\(.*\)\s*$/, ''), focus: a };
  if (isEnglish(a)) return { s: a, more: whole(exp)[0] };
  var full = whole(exp);
  if (full.length) return { s: full[full.length - 1] };
  var said = shown.filter(isEnglish)[0];
  if (a === 'صح' || a === 'خطأ') {
    var good = exp.filter(isEnglish).filter(function (s) { return s.indexOf('/') < 0; });
    var sample = /حذف الفعل/.test(html) ? 'I am fine.' : /المفعول به بعد الفعل/.test(html) ? 'I read a book.' : '';
    return { s: whole(exp)[0] || good[good.length - 1] || (a === 'صح' ? said : '') || sample };
  }
  return { s: said || '' };
}

function row(k, w) {
  var d = TERM[k];
  return '<li class="qr-' + d[3] + '"><span class="qr-w" dir="ltr">' + esc(w) + '</span><span class="qr-t"><b><bdi dir="ltr">' + d[0] + '</bdi> (' + d[1] + ')</b><small>' + d[2] + '</small></span></li>';
}
function box(formula, rows) {
  return '<div class="qr"><div class="qr-h">القاعدة <bdi dir="ltr">(Rule)</bdi></div>' +
    (formula ? '<div class="qr-f" dir="ltr">' + formula + '</div>' : '') + '<ul>' + rows + '</ul></div>';
}
function formulaOf(p) {
  return p.map(function (x) { return '<span class="qr-' + TERM[x[0]][3] + '">' + TERM[x[0]][0] + '</span>'; }).join(' <i>+</i> ');
}
function sentenceBox(s) {
  var p = parts(s);
  if (!p) return '';
  return box(formulaOf(p), p.map(function (x) { return row(x[0], x[1]); }).join(''));
}

window.cueQuizRule = function (q) {
  try {
    var a = answer(q);
    if (a.list) {
      var p = a.list.map(function (w) { return /^[aeiou]$/.test(w) && a.list.length > 2 ? ['vowel', w] : [TERM[base(w)] ? base(w) : 'noun', w]; });
      return box('', p.map(function (x) { return row(x[0], x[1]); }).join(''));
    }
    var s = a.s;
    if (!s) return '';
    var ws = words(s);
    if (ws.length === 1) {
      var w = ws[0], extra = a.more ? sentenceBox(a.more) : '';
      if (extra) return extra;
      var sh = SHORT[w.toLowerCase()];
      if (sh) return box(formulaOf([['S', ''], ['H', '']]), row('S', sh[0]) + row('H', sh[1]));
      var k = base(w);
      if (w === 'to') k = 'prep';
      if (/^e?s$/.test(w)) k = 'suffix';
      if (/جمع/.test(q.html) && /s$/i.test(w) && !/^(is|his|s|es)$/i.test(w)) k = 'plural';
      if (k === 'noun' && isPlural(w)) k = 'plural';
      if (/^(her)$/i.test(w) && /ضمير المفعول/.test(q.html)) k = 'obj';
      if (/^(it|you)$/i.test(w) && /ضمير المفعول/.test(q.html)) k = 'obj';
      return box('', row(TERM[k] ? k : 'noun', w));
    }
    var out = sentenceBox(s);
    if (out) return out;
    var pp = phraseParts(s);
    return box(formulaOf(pp), pp.map(function (x) { return row(x[0], x[1]); }).join(''));
  } catch (e) { return ''; }
};

var C = { s: ['#1d4ed8', '#dbe7ff', '#a9c6ff', '#1c2f57'], h: ['#9a4a06', '#ffedd5', '#fdc57b', '#4a2d0c'], v: ['#166534', '#dcfce7', '#86e3a8', '#123d26'], n: ['#b91c1c', '#fee2e2', '#ffaaaa', '#4d1c1c'], q: ['#6d28d9', '#ede9fe', '#cdb6ff', '#33215c'], l: ['#0e6377', '#cffafe', '#8fe1f0', '#0f3a44'], o: ['#334155', '#e5e9f0', '#cbd5e1', '#2b3548'] };
var css = '.qr{text-align:right;direction:rtl;margin:0 0 10px}.qr-h{font-weight:800;font-size:16px;margin-bottom:6px}' +
  '.qr-f{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin-bottom:8px;font-weight:800;font-size:14px}.qr-f span{border-radius:8px;padding:2px 8px}.qr-f i{font-style:normal;opacity:.6}' +
  '.qr ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}' +
  '.qr li{display:flex;gap:10px;align-items:center}.qr-w{flex:none;min-width:62px;max-width:45%;text-align:center;border-radius:8px;padding:4px 8px;font-weight:800;font-size:17px}' +
  '.qr-t{display:flex;flex-direction:column;line-height:1.5;font-size:14px}.qr-t small{font-size:12.5px;opacity:.8}';
Object.keys(C).forEach(function (k) {
  var c = C[k], sel = '.qr li.qr-' + k + ' .qr-w,.qr-f .qr-' + k;
  css += sel + '{color:' + c[0] + ';background:' + c[1] + '}';
  css += sel.split(',').map(function (x) { return 'html[data-theme="dark"] ' + x; }).join(',') + '{color:' + c[2] + ';background:' + c[3] + '}';
});
var st = document.createElement('style'); st.id = 'cue-a1-quiz-rule'; st.textContent = css; document.head.appendChild(st);

/* للفحص الآلي */
window.cueQuizRule.answer = answer;
window.cueQuizRule.parts = parts;
window.cueQuizRule.lib = { answer: answer, text: text, prs: prs, esc: esc, words: words, isEnglish: isEnglish, box: box, row: row, formulaOf: formulaOf, TERM: TERM };
})();
