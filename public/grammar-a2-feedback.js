/* ردّ اختبارات المستوى الثاني A2: القاعدة مطبّقة على الجواب الصحيح. يعتمد على grammar-a1-feedback.js */
(function () {
'use strict';
var L = window.cueQuizRule && window.cueQuizRule.lib;
if (!L) return;

function set(s) { var o = {}; s.split(' ').forEach(function (w) { o[w] = 1; }); return o; }

var extra = {
  V1: ['Base verb', 'الفعل بأصله: التصريف الأول', 'بدون s ولا ed ولا ing', 'v'],
  Vs: ['Verb + s', 'فعل مضارع مع He / She / It', 'نضيف s أو es للمفرد الغائب', 'v'],
  V2: ['Past verb (V2)', 'الفعل الماضي (التصريف الثاني)', 'حدث وانتهى', 'v'],
  V3: ['Past participle (V3)', 'التصريف الثالث', 'يأتي بعد have / has / had', 'v'],
  G: ['Verb + ing', 'الفعل مع ing', 'للاستمرار، أو بعد أفعال وحروف جر معيّنة', 'v'],
  BE: ['be', 'فعل الكينونة', 'am / is / are للحاضر، was / were للماضي', 'h'],
  DO: ['do / does / did', 'الفعل المساعد', 'للنفي والسؤال، وبعده الفعل بأصله', 'h'],
  HV: ['have / has / had', 'مساعد المضارع التام', 'يأتي بعده التصريف الثالث', 'h'],
  WILL: ['will', 'مساعد المستقبل', 'يأتي بعده الفعل بأصله', 'h'],
  MD: ['Modal verb', 'الفعل الناقص', 'يضيف معنى (قدرة، وجوب، نصيحة، احتمال) وبعده الفعل بأصله', 'h'],
  HT: ['have to', 'الوجوب', 'واجب تفرضه الظروف، وبعده الفعل بأصله', 'h'],
  GT: ['going to', 'المستقبل المنوي', 'خطة أو توقّع، وبعده الفعل بأصله', 'h'],
  TO: ['to + verb', 'المصدر', 'to ثم الفعل بأصله', 'v'],
  HAS: ['have / has / had', 'فعل الملكية', 'بمعنى «عنده»', 'v'],
  ADV: ['Adverb', 'الظرف / الحال', 'يصف الفعل أو يقوّي الصفة', 'o'],
  FRQ: ['Adverb', 'ظرف', 'مثل just / already / never / ever / yet', 'o'],
  CMP: ['Comparative', 'صيغة المقارنة', 'بين اثنين: er أو more ثم than', 'o'],
  SUP: ['Superlative', 'صيغة التفضيل', 'على الجميع: the ثم est أو most', 'o'],
  AS: ['as … as', 'مثل (للتساوي)', 'تقارن بين متساويين', 'l'],
  THAN: ['than', 'أداة المقارنة', 'بمعنى «من»', 'l'],
  QNT: ['Quantifier', 'كلمة الكمية', 'تحدد الكثرة أو القلة', 'q'],
  DEG: ['too / enough', 'درجة الكفاية', 'too أكثر من اللازم، وenough كافٍ', 'n'],
  IND: ['Indefinite pronoun', 'ضمير غير محدد', 'some / any / no / every + one / thing / where', 's'],
  RFL: ['Reflexive pronoun', 'الضمير الانعكاسي', 'الفاعل والمفعول به شخص واحد', 'o'],
  PSP: ['Possessive pronoun', 'ضمير الملكية', 'لا يأتي بعده اسم', 'q'],
  REL: ['Relative pronoun', 'اسم الموصول', 'يربط الاسم بما يصفه', 'l'],
  SO: ['So / Neither', 'وأنا كذلك', 'So للمثبت، وNeither للمنفي', 'l'],
  TM: ['Time expression', 'عبارة الزمن', 'تدل على الوقت وتساعد في اختيار الزمن', 'o'],
  SINCE: ['since + start', 'منذ (نقطة البداية)', 'يأتي بعدها متى بدأ الأمر', 'l'],
  FOR: ['for + duration', 'لمدة', 'يأتي بعدها طول المدة', 'l'],
  PL: ['Place', 'المكان', 'يبيّن أين', 'o'],
  PP: ['Prepositional phrase', 'شبه الجملة (جار ومجرور)', 'حرف جر وما بعده', 'l'],
  PLS: ['please', 'للتأدّب', 'تجعل الطلب لطيفًا', 'o'],
  END: ['Word ending', 'نهاية الكلمة', 'تضاف إلى آخر الكلمة', 'n']
};
/* المستوى الثالث B1 */
extra.USED = ['used to', 'عادة أو حالة في الماضي', 'انتهت الآن، وبعدها الفعل بأصله', 'h'];
extra.BUT = ['used to', 'معتاد على', 'مع be أو get، وبعدها اسم أو verb + ing', 'h'];
extra.BEEN = ['been', 'التصريف الثالث من be', 'يأتي بعد have / has / had', 'h'];
extra.BEING = ['being', 'be مع ing', 'في المبني للمجهول المستمر', 'h'];
extra.PV = ['Past participle (V3)', 'التصريف الثالث', 'بعد be: مبني للمجهول', 'v'];
Object.keys(extra).forEach(function (k) { L.TERM[k] = extra[k]; });

var PRON = set('i you he she it we they');
var OBJ = set('me him them us');
var POSSA = set('my your his her its our their');
var POSSP = set('mine yours hers ours theirs');
var RFL = set('myself yourself himself herself itself ourselves yourselves themselves');
var IND = set('someone something somewhere anyone anything nobody nothing nowhere everyone everything everywhere');
var DET = set('a an the');
var DEM = set('this that these those');
var BE = set("am is are was were be isn't aren't wasn't weren't");
var DO = set("do does did don't doesn't didn't");
var HAVE = set("have has had haven't hasn't");
var MD = set("can could must should may might would can't couldn't mustn't shouldn't");
var WILL = set("will won't");
var QW = set('whom what who where when why how which whose');
var PREP = set('in on at to of about with without by from for outside near under since before after up out than');
var CONJ = set('and but or so because although if unless when while');
var NUM = set('one two three four five six seven eight nine ten twice');
var QNT = set('much many some any more most');
var ADV = set('quickly slowly quietly carefully easily beautifully badly correctly happily well very really hardly');
var FRQ = set('twice just already never ever yet also still even');
var TIMEW = set('yesterday today tonight tomorrow now soon');
var TIMEN = set("morning night day days week weeks month months year years autumn summer winter hour hours friday fridays sunday sundays dhuhr ramadan moment o'clock time minutes childhood");
var PLACE = set('here there home outside');
var ADJ = set('long worse worst afraid bad beautiful best better big bigger biggest blue busy careful cheap cheaper chinese cold colder early easier easy empty expensive famous fast faster fine fixed forbidden happier happiest happy hard heavy hot hungry interested interesting last late light new next nice old older oldest purple quick quiet ready red right sick slow small smaller sweet tall taller tallest tired wet young youngest good kind short');
var CMP = set('better bigger cheaper colder easier faster happier older smaller taller worse slower shorter younger');
var SUP = set('best biggest happiest oldest tallest youngest worst fastest smallest');
/* أفعال: الأصل ثم الماضي ثم التصريف الثالث */
var VLIST = 'arrive arrived arrived|mix mixed mixed|touch touched touched|answer answered answered|ask asked asked|bake baked baked|be was been|blame blamed blamed|brush brushed brushed|buy bought bought|call called called|clean cleaned cleaned|close closed closed|come came come|cook cooked cooked|cut cut cut|decide decided decided|do did done|draw drew drawn|drink drank drunk|drive drove driven|eat ate eaten|enjoy enjoyed enjoyed|find found found|finish finished finished|fix fixed fixed|forget forgot forgotten|get got got|go went gone|have had had|hear heard heard|heat heated heated|help helped helped|hope hoped hoped|hurry hurried hurried|hurt hurt hurt|introduce introduced introduced|keep kept kept|knock knocked knocked|know knew known|learn learned learned|leave left left|let let let|like liked liked|listen listened listened|live lived lived|look looked looked|lose lost lost|make made made|meet met met|melt melted melted|mind minded minded|miss missed missed|need needed needed|open opened opened|park parked parked|pass passed passed|pay paid paid|plan planned planned|play played played|pray prayed prayed|rain rained rained|read read read|remember remembered remembered|rest rested rested|run ran run|see saw seen|sell sold sold|sing sang sung|sit sat sat|sleep slept slept|smell smelled smelled|smoke smoked smoked|solve solved solved|speak spoke spoken|stay stayed stayed|stop stopped stopped|study studied studied|swim swam swum|take took taken|talk talked talked|teach taught taught|thank thanked thanked|travel traveled travelled|try tried tried|use used used|visit visited visited|wait waited waited|wake woke woken|walk walked walked|want wanted wanted|wash washed washed|wear wore worn|win won won|work worked worked|write wrote written';
VLIST += '|admit admitted admitted|advise advised advised|afford afforded afforded|agree agreed agreed|announce announced announced|apologise apologised apologised|avoid avoided avoided|begin began begun|break broke broken|bring brought brought|build built built|cancel cancelled cancelled|catch caught caught|complain complained complained|consider considered considered|continue continued continued|cry cried cried|decide decided decided|deliver delivered delivered|deny denied denied|depend depended depended|discover discovered discovered|encourage encouraged encouraged|explain explained explained|fail failed failed|feel felt felt|fill filled filled|find found found|fly flew flown|forget forgot forgotten|give gave given|grow grew grown|happen happened happened|hear heard heard|hope hoped hoped|hurry hurried hurried|imagine imagined imagined|invent invented invented|invite invited invited|keep kept kept|know knew known|leave left left|listen listened listened|live lived lived|lock locked locked|make made made|manage managed managed|meet met met|offer offered offered|paint painted painted|pay paid paid|pick picked picked|practice practiced practiced|promise promised promised|rain rained rained|refuse refused refused|remember remembered remembered|remind reminded reminded|repair repaired repaired|risk risked risked|save saved saved|say said said|see saw seen|sell sold sold|send sent sent|serve served served|shout shouted shouted|sleep slept slept|speak spoke spoken|steal stole stolen|suggest suggested suggested|switch switched switched|take took taken|tell told told|think thought thought|threaten threatened threatened|train trained trained|try tried tried|turn turned turned|understand understood understood|wake woke woken|warn warned warned|win won won|wish wished wished|write wrote written';
var V = {};
VLIST.split('|').forEach(function (g) {
  var f = g.split(' '), b = f[0];
  (V[b] = V[b] || {}).V1 = 1; (V[f[1]] = V[f[1]] || {}).V2 = 1; (V[f[2]] = V[f[2]] || {}).V3 = 1;
  var s = /(s|sh|ch|o|x|z)$/.test(b) ? b + 'es' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ies' : b + 's';
  (V[s] = V[s] || {}).Vs = 1;
  var ing = /ie$/.test(b) ? b.slice(0, -2) + 'ying' : /[^e]e$/.test(b) ? b.slice(0, -1) + 'ing' : /^(run|sit|swim|stop|plan|cut|get|win|forget|begin|admit|put)$/.test(b) ? b + b.slice(-1) + 'ing' : b + 'ing';
  (V[ing] = V[ing] || {}).G = 1;
});
V.has = { Vs: 1 }; V.does = { Vs: 1 };
var NOUNVERB = set('answer call clean cook draw drink help knock look mind miss park pass plan play rain rest run smoke study swim talk use visit wait walk wash work sleep sit drive heat stop open close');

function lower(w) { return w.toLowerCase().replace(/’/g, "'"); }
function tokens(s) { return String(s).replace(/’/g, "'").match(/\d+|[A-Za-z]+(?:'[a-z]*)?|'[a-z]+|[.,?!;]/g) || []; }

function analyze(sentence) {
  var w = tokens(sentence), n = w.length, lw = w.map(lower), out = [];
  var SH = { "i'm": ['I', "'m"], "he's": ['He', "'s"], "she's": ['She', "'s"], "it's": ['It', "'s"], "we're": ['We', "'re"], "they're": ['They', "'re"] };
  for (var k = 0; k < n; k++) if (SH[lw[k]]) { w.splice(k, 1, SH[lw[k]][0], SH[lw[k]][1]); lw = w.map(lower); n = w.length; }

  var st;
  function reset() { st = { subj: false, verb: null, aux: null, q: false, start: true }; }
  function isQ(from) { for (var j = from; j < n; j++) if (/[.?!]/.test(w[j])) return w[j] === '?'; return false; }
  function push(k, t, merge) {
    var last = out[out.length - 1];
    if (merge && last && last[0] === k) last[1] += ' ' + t; else out.push([k, t]);
    st.start = false;
  }
  function isWord(j) { return j < n && !/^[.,?!;]$/.test(w[j]); }
  function isVerbForm(j) { return isWord(j) && !!V[lw[j]]; }
  function nounish(j) { return isWord(j) && !/^(please|enough|too|either|twice)$/.test(lw[j]) && !PRON[lw[j]] && !OBJ[lw[j]] && !(NUM[lw[j]] && TIMEN[lw[j + 1]]) && !V[lw[j]] && !PREP[lw[j]] && !CONJ[lw[j]] && !TIMEW[lw[j]] && !ADV[lw[j]] && !FRQ[lw[j]] && !BE[lw[j]] && !DO[lw[j]] && !MD[lw[j]] && !WILL[lw[j]] && !HAVE[lw[j]]; }
  function skipAdv(j) { while (isWord(j) && (FRQ[lw[j]] || lw[j] === 'not')) j++; return j; }
  function hasVerbAhead(j) { j = skipAdv(j); return isVerbForm(j) && !!(V[lw[j]].V1 || V[lw[j]].V3 || V[lw[j]].G); }

  /* مجموعة اسمية تبدأ عند i */
  function np(i) {
    var j = i, head = '';
    while (isWord(j)) {
      var x = lw[j];
      if (j > i && timeEnd(j)) break;
      if (DET[x] || POSSA[x] && !(x === 'his' && !(nounish(j + 1) || NOUNVERB[lw[j + 1]])) && !(x === 'her' && !(nounish(j + 1) || NOUNVERB[lw[j + 1]])) || /'s$/.test(x) || NUM[x] || /^\d+$/.test(x) || QNT[x] || x === 'few' || x === 'little' || x === 'lot' || (x === 'of' && lw[j - 1] === 'lot') || (DEM[x] && j === i && nounish(j + 1) && !POSSA[lw[j + 1]]) || (ADJ[x] && nounish(j + 1) && !timeEnd(j + 1)) || (V[x] && (V[x].V3 || V[x].G) && j > i && DET[lw[j - 1]] && nounish(j + 1))) { j++; continue; }
      break;
    }
    if (isWord(j) && (PRON[lw[j]] || OBJ[lw[j]] || DEM[lw[j]] || IND[lw[j]] || RFL[lw[j]] || POSSP[lw[j]] || nounish(j) || (V[lw[j]] && j > i && (DET[lw[j - 1]] || POSSA[lw[j - 1]] || ADJ[lw[j - 1]] || QNT[lw[j - 1]])) || (NOUNVERB[lw[j]] && j > i))) { head = lw[j]; j++; }
    if (head && !PRON[head] && !OBJ[head] && isWord(j) && !V[lw[j]] && /^(door|class|homework)$/.test(lw[j])) j++;
    return j > i ? j : i + 1;
  }
  function phrase(k, i) {
    var j = np(i), words = w.slice(i, j).join(' ');
    if (j - i === 1) {
      var x = lw[i];
      if (IND[x]) k = 'IND'; else if (RFL[x]) k = 'RFL'; else if (POSSP[x] || (x === 'his' && !(nounish(i + 1) || NOUNVERB[lw[i + 1]])) || /'s$/.test(x)) k = 'PSP';
      else if (ADJ[x] && k !== 'S') k = CMP[x] ? 'CMP' : SUP[x] ? 'SUP' : 'adj';
    }
    push(k, words); return j;
  }
  /* عبارة زمن تبدأ عند i */
  function timeEnd(i) {
    var x = lw[i], j = i;
    if (x === 'at' && lw[i + 1] === 'the' && lw[i + 2] === 'moment') return i + 3;
    if (x === 'right' && lw[i + 1] === 'now') return i + 2;
    if (/^(last|next|every|this)$/.test(x) && TIMEN[lw[i + 1]]) return i + 2;
    if (x === 'at' && (lw[i + 1] === 'that' || lw[i + 1] === 'this') && lw[i + 2] === 'time') return i + 3;
    if (x === 'at' || x === 'in' || x === 'on') {
      j = i + 1; if (lw[j] === 'the') j++;
      if ((NUM[lw[j]] || /^\d+$/.test(lw[j] || '')) && lw[j + 1] === "o'clock") return j + 2;
      if (/^\d+$/.test(lw[j] || '')) return j + 1;
      if (NUM[lw[j]] && TIMEN[lw[j + 1]]) return j + 2;
      if (TIMEN[lw[j]]) return j + 1;
      return 0;
    }
    if ((NUM[x] || x === 'a' || x === 'an') && TIMEN[lw[i + 1]] && lw[i + 2] === 'ago') return i + 3;
    if (TIMEW[x]) return i + 1;
    return 0;
  }

  reset();
  for (var i = 0; i < w.length;) {
    n = w.length;
    var x = lw[i];
    if (/^[.?!;]$/.test(x)) { reset(); i++; continue; }
    if (x === ',') { st.subj = false; st.verb = null; st.aux = null; st.start = true; st.q = false; i++; continue; }
    if (st.start) st.q = isQ(i);
    var nx = lw[i + 1] || '', pv = lw[i - 1] || '';
    if ((st.verb || (st.subj && ADJ[pv])) && (/^(i|he|she|we|they)$/.test(x) || ((x === 'you' || x === 'it') && (BE[nx] || MD[nx] || WILL[nx] || DO[nx])))) { st.subj = false; st.verb = null; st.aux = null; }
    if (x === 'that' && !st.start && i > 0 && nounish(i - 1) && !DET[nx] && (isVerbForm(i + 1) || PRON[nx] || (/^[A-Z]/.test(w[i + 1] || '') && isVerbForm(i + 2)))) { push('REL', w[i]); st.verb = null; st.aux = null; st.subj = !(PRON[nx] || /^[A-Z]/.test(w[i + 1] || '')); i++; continue; }
    var te = timeEnd(i);
    if (te) { push('TM', w.slice(i, te).join(' ')); i = te; continue; }
    if ((x === 'used' || x === 'use') && nx === 'to') {
      var accustomed = st.aux === 'BE' || /^(get|gets|getting|got)$/.test(pv);
      push(accustomed ? 'BUT' : 'USED', w[i] + ' ' + w[i + 1]); st.aux = accustomed ? null : 'MD'; st.verb = accustomed ? 'BE' : null; i += 2; continue;
    }
    if (x === 'been' || x === 'being') { push(x === 'been' ? 'BEEN' : 'BEING', w[i]); st.aux = 'BE'; st.verb = null; i++; continue; }
    if (x === 'that' && /^(said|told|me|him|her|knew|know|think|thought|admitted|explained|complained|warned)$/.test(pv) && (PRON[nx] || DET[nx] || /^[A-Z]/.test(w[i + 1] || ''))) { push('L', w[i]); st.verb = null; st.aux = null; st.subj = false; st.start = true; st.q = false; i++; continue; }
    if (x === 'please') { push('PLS', w[i]); st.start = true; i++; continue; }
    if (x === 'yes' || (x === 'no' && st.start && /^[,.]$/.test(nx))) { push('Y', w[i]); i++; continue; }
    if ((x === 'so' || x === 'neither') && st.start && (BE[nx] || DO[nx] || HAVE[nx] || MD[nx] || WILL[nx])) {
      push('SO', w[i]); push(BE[nx] ? 'BE' : DO[nx] ? 'DO' : HAVE[nx] ? 'HV' : WILL[nx] ? 'WILL' : 'MD', w[i + 1]); i += 2; if (isWord(i)) i = phrase('S', i); continue;
    }
    if (x === 'even' && nx === 'if') { push('L', w[i] + ' ' + w[i + 1]); st.subj = false; st.verb = null; st.aux = null; i += 2; continue; }
    /* أدوات الاستفهام والوصل */
    if (QW[x]) {
      if (st.start && st.q) {
        if (x === 'how' && /^(much|many|long|old)$/.test(nx)) { push('Q', w[i] + ' ' + w[i + 1]); i += 2; if (/^(much|many)$/.test(nx) && nounish(i)) i = phrase('O', i); continue; }
        if (x === 'whose' && nounish(i + 1)) { push('Q', w[i] + ' ' + w[i + 1]); i += 2; continue; }
        push('Q', w[i]); i++; if (x === 'who' && isVerbForm(i)) st.subj = true; continue;
      }
      if (x !== 'when' || /^(day|moment|time|year)$/.test(pv)) {
        push('REL', w[i]); st.verb = null; st.aux = null; st.start = false; st.subj = !(PRON[nx] || DET[nx] || POSSA[nx]); if (x === 'whose' && isWord(i + 1)) { push('S', w[i + 1]); st.subj = true; i++; } i++; continue;
      }
    }
    if (CONJ[x] && !(x === 'so' && (ADJ[nx] || ADV[nx]))) {
      var role0 = st.verb ? 'O' : 'S';
      push('L', w[i]); st.verb = null; st.aux = null; st.subj = false; st.start = x !== 'and';
      if ((x === 'and' || x === 'or') && !PRON[nx] && !isVerbForm(i + 1)) { st.subj = true; i++; if (isWord(i)) i = phrase(role0, i); continue; }
      st.start = true; st.q = false; i++; continue;
    }
    if (x === 'not') { push('N', w[i]); i++; continue; }
    /* الأفعال المساعدة */
    var aux = null;
    if (BE[x] || x === "'m" || x === "'s" || x === "'re") aux = 'BE';
    else if (WILL[x]) aux = 'WILL';
    else if (MD[x]) aux = 'MD';
    else if (DO[x] && st.aux !== 'WILL' && st.aux !== 'MD' && (st.q && !st.verb || /n't$/.test(x) || nx === 'not' || hasVerbAhead(i + 1))) aux = 'DO';
    else if (HAVE[x]) {
      if (nx === 'to' || (/n't$/.test(x) && nx === 'to')) { push('HT', w[i] + ' ' + w[i + 1]); st.aux = 'HT'; st.verb = null; i += 2; continue; }
      var j = skipAdv(i + 1), perfect = isVerbForm(j) && V[lw[j]].V3;
      if (!perfect && st.q) { var e = np(i + 1); e = skipAdv(e); perfect = isVerbForm(e) && !!V[lw[e]].V3; }
      if (perfect) aux = 'HV';
      else if (st.aux === 'HV' || st.aux === 'DO' || st.aux === 'WILL' || st.aux === 'MD' || st.aux === 'GT') aux = null;
      else if (/n't$/.test(x)) aux = 'HV';
      else { push('HAS', w[i]); st.verb = 'HAS'; st.subj = true; i++; continue; }
    }
    if (aux) {
      push(aux, w[i]); st.aux = aux; if (aux === 'BE') st.verb = null; i++;
      if (st.q && !st.subj && isWord(i) && lw[i] !== 'not' && !PREP[lw[i]]) { i = phrase('S', i); st.subj = true; }
      continue;
    }
    if (x === 'going' && nx === 'to' && st.aux === 'BE' && isVerbForm(i + 2)) { push('GT', 'going to'); st.aux = 'GT'; i += 2; continue; }
    if (x === 'to' && isVerbForm(i + 1) && V[nx].V1) { push('TO', w[i] + ' ' + w[i + 1]); st.verb = 'TO'; st.aux = null; i += 2; continue; }
    if ((x === 'since' || x === 'for')) {
      var dur = x === 'for' && (NUM[nx] || /^\d+$/.test(nx) || (nx === 'a' && TIMEN[lw[i + 2]]) || TIMEN[nx]);
      if (x === 'since' || dur) { var e2 = np(i + 1); push(x === 'since' ? 'SINCE' : 'FOR', w.slice(i, e2).join(' ')); i = e2; continue; }
    }
    if ((x === 'down' || x === 'up' || x === 'out') && st.verb) { push('ADV', w[i]); i++; continue; }
    if (x === 'than') { push('THAN', w[i]); i++; if (isWord(i)) i = phrase('O', i); continue; }
    if (x === 'as' && ADJ[nx] && lw[i + 2] === 'as') { push('AS', 'as'); push('adj', w[i + 1]); push('AS', 'as'); i += 3; if (isWord(i)) i = phrase('O', i); continue; }
    if (PREP[x]) {
      if (!isWord(i + 1) || BE[nx]) { push('prep', w[i]); i++; continue; }
      if (V[nx] && V[nx].G) { push('prep', w[i]); push('G', w[i + 1]); i += 2; continue; }
      var e3 = np(i + 1); push('PP', w.slice(i, e3).join(' ')); i = e3; continue;
    }
    if (x === 'more' || x === 'most') { if (ADJ[nx] || ADV[nx]) { push(x === 'more' ? 'CMP' : 'SUP', w[i] + ' ' + w[i + 1]); i += 2; continue; } }
    if (x === 'the' && (SUP[nx] || nx === 'most') && !nounish(i + 2) && nx !== 'most') { push('SUP', w[i] + ' ' + w[i + 1]); i += 2; continue; }
    if (x === 'too') { if (ADJ[nx] || ADV[nx] || nx === 'much' || nx === 'many') push('DEG', w[i]); else push('ADV', w[i]); i++; continue; }
    if (x === 'enough') { push('DEG', w[i]); i++; continue; }
    if (x === 'either') { push('ADV', w[i]); i++; continue; }
    if (FRQ[x]) { push('FRQ', w[i]); i++; continue; }
    if (ADV[x]) { push('ADV', w[i]); i++; continue; }
    if ((x === 'fast' || x === 'hard' || x === 'late' || x === 'early') && st.verb && st.verb !== 'BE' && (!nounish(i + 1) || timeEnd(i + 1))) { push('ADV', w[i]); i++; continue; }
    if (PLACE[x] && st.subj && x !== 'outside') { push('PL', w[i]); i++; continue; }
    /* الفعل الرئيسي */
    var v = V[x], asVerb = false;
    if (v) {
      var afterDet = DET[pv] || POSSA[pv] || ADJ[pv] || QNT[pv];
      if (!afterDet) asVerb = st.start || st.aux && !st.verb || !st.verb && st.subj || (PRON[pv] && !st.verb) || st.verb === 'HAS' && false || (v.G && (st.verb || pv === 'keeps')) || (st.verb && /^(let|help|make)$/.test(lw[i - 2] || '') && v.V1) || (!st.verb && !st.q && i > 0 && !DEM[x]);
    }
    if (asVerb) {
      var kind;
      if ((st.aux === 'HV') && v.V3) kind = 'V3';
      else if (v.G) kind = 'G';
      else if (st.aux === 'BE' && v.V3 && !v.V1) kind = 'PV';
      else if (st.aux === 'BE' && x === 'fixed') kind = 'V3';
      else if (st.aux || (v.V1 && (st.start || st.q))) kind = 'V1';
      else if (v.Vs) kind = 'Vs';
      else if (v.V2 && !v.V1) kind = 'V2';
      else if (v.V2 && v.V1 && /^(he|she|it)$/.test(pv)) kind = 'V2';
      else if (v.V1) kind = 'V1';
      else if (v.V2) kind = 'V2';
      else kind = 'V3';
      push(kind, w[i]); st.verb = kind; st.subj = true; st.aux = null; i++; continue;
    }
    if (ADJ[x] && !nounish(i + 1)) { push(CMP[x] ? 'CMP' : SUP[x] ? 'SUP' : 'adj', w[i]); i++; continue; }
    /* اسم أو ضمير */
    var role = st.verb === 'BE' ? 'C' : st.verb ? 'O' : st.aux === 'BE' && st.subj ? 'C' : st.subj ? 'O' : 'S';
    if (role === 'S') st.subj = true;
    i = phrase(role, i);
  }
  return out;
}

var SINGLE = { ing: 'END', ier: 'END', ily: 'END', ly: 'END', er: 'END', est: 'END', s: 'END', es: 'END', "'s": 'owner' };
function single(word, q) {
  var x = lower(word), v = V[x];
  if (SINGLE[x]) return SINGLE[x];
  if (x === 'been') return 'BEEN'; if (x === 'being') return 'BEING';
  if (x === 'used') return /معتاد|يعتاد|be used|get used/.test(L.text(q.html) + L.text(q.exp || q.info)) ? 'BUT' : 'USED';
  if (RFL[x]) return 'RFL'; if (IND[x]) return 'IND'; if (POSSP[x]) return 'PSP';
  if (CMP[x]) return 'CMP'; if (SUP[x]) return 'SUP';
  if (DET[x]) return 'art'; if (x === 'than') return 'THAN'; if (x === 'not' || x === 'no') return 'neg';
  if (BE[x]) return 'BE'; if (WILL[x]) return 'WILL'; if (MD[x]) return 'MD'; if (DO[x]) return 'DO';
  if (HAVE[x]) return /ملكي|لدي|عند/.test(L.text(q.html)) ? 'HAS' : 'HV';
  if (x === 'since') return 'SINCE'; if (x === 'for') return 'FOR';
  if (x === 'too' || x === 'enough') return 'DEG';
  if (x === 'so' || x === 'neither') return /وأنا|neither|so am|so do/i.test(L.text(q.html)) ? 'SO' : 'L';
  if (QW[x]) return /موصول|الذي|التي|حيث/.test(L.text(q.html) + L.text(q.exp || q.info)) ? 'REL' : 'Q';
  if (CONJ[x] || x === 'also') return x === 'also' ? 'ADV' : 'L';
  if (FRQ[x]) return 'FRQ'; if (ADV[x] || x === 'either') return 'ADV';
  if (QNT[x]) return 'QNT'; if (TIMEW[x]) return 'TM';
  if (PREP[x]) return 'prep'; if (PRON[x]) return 'pron'; if (OBJ[x]) return 'obj'; if (POSSA[x]) return 'poss';
  if (ADJ[x]) return 'adj';
  if (v) return v.G ? 'G' : v.V3 && !v.V1 ? 'V3' : v.V2 && !v.V1 ? 'V2' : v.Vs ? 'Vs' : 'V1';
  return 'noun';
}
var PHRASES = [[/^a lot of$/i, 'QNT'], [/^a few$/i, 'QNT'], [/^a little$/i, 'QNT'], [/^(many|much) \w+$/i, 'QNT'], [/^going to$/i, 'GT'], [/^have to$|^has to$|^had to$/i, 'HT'], [/^how (much|many|long|old)$/i, 'Q'], [/^even if$/i, 'L'], [/^(more|most) \w+$/i, function (s) { return /^more/i.test(s) ? 'CMP' : 'SUP'; }], [/^since \w+$/i, 'SINCE'], [/^for (\w+ )?\w+s$/i, 'FOR'], [/^(last|next|every|this) \w+$/i, 'TM']];

var ENG = /[A-Za-z]/, AR = /[؀-ۿ]/;
/* الجملة الإنجليزية الصحيحة المناسبة للسؤال */
function pick(q) {
  var ok = (q.opts || []).filter(function (o) { return o.ok; })[0], a = ok ? L.text(ok.t) : '';
  var shown = L.prs(q.html).filter(L.isEnglish), expRaw = String(q.exp || q.info || ''), exp = L.prs(expRaw).filter(L.isEnglish);
  var bad = {};
  (L.text(expRaw).match(/لا (?:نقول|يصح)\s+[A-Za-z][A-Za-z' ]*/g) || []).forEach(function (m) { bad[m.replace(/^\S+ \S+\s+/, '').trim().toLowerCase()] = 1; });
  function longest(list) { return list.filter(function (s) { return !/\bverb\b|\bsubject\b/i.test(s) && s.indexOf('___') < 0 && s.indexOf('/') < 0 && !bad[s.replace(/[.?!]+$/, '').trim().toLowerCase()]; }).sort(function (x, y) { return L.words(y).length - L.words(x).length; })[0]; }
  if (a === 'صح') { var s1 = longest(shown), e1 = longest(exp); return { s: (s1 && L.words(s1).length > 2 ? s1 : e1 && L.words(e1).length > 2 ? e1 : s1 || e1) || (/المضارع التام/.test(L.text(q.html)) ? 'I have lost my key.' : '') }; }
  if (a === 'خطأ') {
    var wrong = shown.map(function (s) { return s.toLowerCase().replace(/[.?!]+$/, '').trim(); });
    var good = exp.filter(function (s) { return wrong.indexOf(s.toLowerCase().replace(/[.?!]+$/, '').trim()) < 0; });
    return { s: longest(good) || longest(exp) || longest(shown) || (/التصريف الثالث/.test(L.text(q.html)) ? 'I have eaten.' : '') };
  }
  if (a && !ENG.test(a)) return { s: longest(exp) || longest(shown) || (L.text(q.html).match(/[A-Za-z][A-Za-z' ]*/) || [''])[0].trim() };
  var r = L.answer(q);
  if (r.s && L.words(r.s).length < 2) { var full = longest(exp); if (full && L.words(full).length > 2 && full.toLowerCase().indexOf(r.s.toLowerCase()) >= 0) return { s: full }; }
  return r;
}

window.cueQuizRuleA2 = function (q) {
  try {
    var a = pick(q);
    if (a.list) return L.box('', a.list.map(function (w) { return L.row(single(w, q), w); }).join(''));
    var s = String(a.s || '').replace(/\s*\(.*?\)/g, '').trim();
    if (!s || AR.test(s)) return '';
    for (var i = 0; i < PHRASES.length; i++) if (PHRASES[i][0].test(s)) { var k = PHRASES[i][1]; if (typeof k === 'function') k = k(s); return L.box('', L.row(k, s)); }
    var p = L.words(s).length === 1 ? [[single(L.words(s)[0] || s, q), s.replace(/[.?!]+$/, '')]] : analyze(s);
    if (/^'s$/.test(s)) p = [['owner', s]];
    if (!p.length) return '';
    if (L.words(s).length > 1 && p.every(function (x) { return !/^(V1|Vs|V2|V3|G|BE|DO|HV|WILL|MD|HT|GT|TO|HAS)$/.test(x[0]); }) && p.some(function (x) { return x[0] === 'S'; })) p = L.words(s).map(function (w) { return [single(w, q), w]; });
    return L.box(p.length > 1 ? L.formulaOf(p) : '', p.map(function (x) { return L.row(L.TERM[x[0]] ? x[0] : 'noun', x[1]); }).join(''));
  } catch (e) { return ''; }
};
window.cueQuizRuleA2.pick = pick;
window.cueQuizRuleA2.analyze = analyze;
})();
