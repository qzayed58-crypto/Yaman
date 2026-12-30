/* English Teacher — A1 وA2 وB1: تلوين القاعدة حسب دور الكلمة، مع ترجمة صيغة القاعدة. */
(function(){
'use strict';
var LAST_A2_LESSON=60,B1_FIRST=81,B1_LAST=105;
function W(s){var o=Object.create(null);s.split(/\s+/).forEach(function(w){if(w)o[w]=1;});return o;}

var NAMES={s:'الفاعل',h:'الفعل المساعد',v:'الفعل',n:'النفي',q:'أداة السؤال',l:'الربط وحرف الجر'};

/* ---------- الإنجليزية ---------- */
var E_SUBJ=W('i you he she it we they');
var E_HELP=W('am is are was were be been do does did will would can could must should may might have has had');
var E_NEG=W('not never');
var E_Q=W('what who where when why how which whose whom');
var E_LINK=W('neither and or but so because although if then when in on at under behind beside between of to for about with without by from before after near since until unless');
var E_DET=W('a an the my your his her its our their this that these those one two three four five some any new old big small red many much no');
var E_VERB=W('arrive arrived arrives ate bake bought brush buy buys call called came carried carry carries clean cleaned cleaning cleans close closed come comes coming cook cooked cooking cooks cried cry cries cut dance danced dances dancing decided die dies done drank draw drawing draws drink drinking drinks drive drives driving dying earn eat eaten eating eats enjoy enjoyed enjoys enter find finds finish finished finishes forget forgets get gets give gives go goed goes going gone had has have help helped helping helps hurry hurt introduce keep keeps know knows known learn learned learning learns leave leaves lie lies like liked likes listen listens live lived lives living look looked looks lose lost love loved loves make makes making made meet meets melt melts met mind miss misses move moved moves need needs open opened opening opens pass passed pay pays plan planned plans play played playing plays pray prayed prays problem put puts puting rain rained raining rains read reading reads relax remember remembers rest run runing running runs sat saw say see seen sees shop shopped sing singing sings sit sits sitting sleep sleeping sleeps slept smell smells smile smiles smiling snow snows solve solved speak speaking speaks start started starts stay stayed stop stopped stopping stops studied studies study studying swim swimming swims take takes talk talked talking talks taught teach teaches thank touch travel travelled travelling travels tried tries try trying tying use used uses visit visited visiting visits wait waited waiting waits wake wakes walk walked walking walks want wanted wants wash washed washes washing watch watched watches watching water waters wear wears win wins won work worked working works write writes writing written wrote');

/* كلمات تأتي اسمًا أو فعلًا: لا تُعد فعلًا إلا بعد فاعل أو مساعد أو to */
var E_NOUNISH=W('water waters watch watches stop rain help');
var E_META=W('verb verbs noun subject sentence name names ordinary');
var E_LABEL=W('present past future negative question affirmative statement command simple continuous');
['went','answer','stay','let','heat','exercise','blamed','thank','brush'].forEach(function(w){E_VERB[w]=1;});
'admit admitted advise advised afford agree agreed announced apologise apologised ask asked asks avoid avoided begin began believe break breaks broke broken bring brought build built catch caught complain complained consider continue delayed deny denied depend encourage explain explained fail failed feel feeling felt fill filled find found forget forgot forgotten give gave given grow grown hate hear heard hope hoped hurried imagine invite invited keep kept know knowing known leave left listen lock locked manage married offer offered paid paint painted pick picked practice prefer promise promised refuse refused remember remind reminded repair repaired ring ringing risk save saved say said send sent serve served shout shouted shouting sell sold smoke smoking speak spoke spoken stand stands steal stole stolen suggest switch switches switched switching take takes took taken tell told threaten threatened turn turns turned turning understand understood warn warned wish wishes wished saw seen written wrote gone got'.split(' ').forEach(function(w){E_VERB[w]=1;});
function norm(w){return w.toLowerCase().replace(/’/g,"'");}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function span(role,text,used){if(used)used[role]=1;return '<span class="gc gc-'+role+'">'+esc(text)+'</span>';}

var PHRASES=[['would like','v'],['going to','h'],['have to','h'],['has to','h'],['had to','h'],['used to','h'],['get used to','h'],['gets used to','h'],['getting used to','h'],['got used to','h'],['even if','l'],['as soon as','l'],['at the moment',''],['right now',''],['a lot of',''],['a few',''],['a little',''],['how much','q'],['how many','q'],['how long','q'],['how often','q'],['how old','q'],['even though','l'],['because of','l'],['in order to','l'],['so that','l'],['by the time','l'],['in spite of','l'],['as a result','l'],['in addition','l']].map(function(p){return [p[0].split(' '),p[1]];});

var PV=Object.create(null);
[['look looks looked looking','at after for up'],['get gets got getting','up'],['wake wakes woke waking','up'],['sit sits sat sitting','down'],['stand stands stood standing','up'],['turn turns turned turning','on off'],['switch switches switched switching','on off'],['put puts putting','on off'],['take takes took taken taking','off after'],['pick picks picked picking','up'],['give gives gave given giving','up'],['find finds found finding','out'],['fill fills filled filling','in'],['break breaks broke broken','down'],['carry carries carried carrying','on'],['come comes came coming','back in'],['go goes went going','out']].forEach(function(g){g[0].split(' ').forEach(function(v){PV[v]=W(g[1]);});});

/* يلوّن جملة إنجليزية. used تُسجّل الأدوار الموجودة، و info تُسجّل وجود فاعل اسمي. */
function colorEn(text,used,info){
  if(info)info.books=/\bbooks\b/i.test(text);
  var parts=String(text).split(/([A-Za-z]+(?:['’][A-Za-z]+)*(?:['’](?![A-Za-z]))?)/);
  var roles=[],words=[],i;
  for(i=1;i<parts.length;i+=2)words.push(i);
  var start=true,prev='',nounStart=null,subjDone=false;
  words.forEach(function(ix,k){
    var w=norm(parts[ix]),r='';
    var gap=parts[ix-1]||'';
    if(/[.?!✓✗|]/.test(gap)){start=true;prev='';subjDone=false;nounStart=null;}
    var next=k+1<words.length?norm(parts[words[k+1]]):'';
    var after=parts[ix+1]||'';
    var nounish=E_NOUNISH[w]&&!(E_SUBJ[prev]||E_HELP[prev]||prev==='to'||prev==='not'||/n't$/.test(prev)||prev==='me'||(start&&(w==='stop'||/^(yourself|me|us|him|her|them)$/.test(k+1<words.length?norm(parts[words[k+1]]):''))));
    if(E_META[w]||(E_LABEL[w]&&/^\s*:/.test(after))){r='';}
    else if(/n't$/.test(w)){r='hn';}
    else if(/^(i|you|he|she|it|we|they)'(m|s|re|ll|ve|d)$/.test(w)){r='sh';}
    else if(w==='when'&&!(start&&/^[^.!]*[?؟=]/.test(text.slice(parts.slice(0,ix).join('').length)))){r='l';}
    else if(E_Q[w]&&(start||/[?؟]/.test(text)))r='q';
    else if(E_NEG[w]||(w==='no'&&/^,/.test(parts[ix+1]||'')))r='n';
    else if(E_SUBJ[w]){r=((E_VERB[prev]||/^(for|to|about|with|of|than|as)$/.test(prev))&&(w==='it'||w==='you'))?'':'s';}
    else if(E_HELP[w]){
      /* have / has / had / do فعل رئيسي إن لم يأتِ بعدها فعل */
      var main=/^(have|has|had|do|does|did)$/.test(w)&&!E_VERB[next]&&!(E_HELP[next]&&/^(have|has|had)$/.test(w))&&(!E_SUBJ[next]||(E_SUBJ[prev]&&/^(it|you)$/.test(next)))&&next!=='not'&&!(next===''&&!E_SUBJ[prev])&&!(E_SUBJ[prev]&&/^\s*[.\/]/.test(after))&&!(start&&/\?/.test(text))&&!/^(just|already|never|ever)$/.test(next);
      /* Yes, I have / قوائم الضمائر / have + verb 3 : مساعد */
      if(main&&(E_META[next]||(next===''&&(/\byes,/i.test(text)||/\b(i|he)\s*\/\s*(you|she)\b/i.test(text)))))main=false;
      r=main?'v':'h';
    }
    else if(E_VERB[w]&&!nounish&&!E_DET[prev]&&!/'s$/.test(prev)&&!(w==='clean'&&/^(is|are|am)$/.test(prev)))r='v';
    else if(E_LINK[w])r='l';
    /* فاعل اسمي في أول الجملة: The cat / Ali / My father قبل الفعل */
    if(start&&!r&&w!=='please'&&!/^\s*,/.test(parts[ix+1]||'')){nounStart=k;}
    if(!subjDone&&nounStart!==null&&(r==='h'||r==='v'||r==='hn')){
      for(var j=nounStart;j<k;j++){if(!roles[j])roles[j]='s';}
      if(info&&k>nounStart&&!start)info.noun=true;
      subjDone=true;nounStart=null;
    }
    if(r==='s'||r==='sh'){subjDone=true;nounStart=null;}
    roles[k]=r;prev=w;start=false;
  });
  /* «أود أن» معنى واحد: would و like بلون واحد حتى لو فصل بينهما الفاعل */
  var low=words.map(function(ix){return norm(parts[ix]);});
  function joined(a,b){for(var x=a;x<b;x++){if(!/^\s+$/.test(parts[words[x]+1]||''))return false;}return true;}
  var dPart='';
  low.forEach(function(w,a){
    if(!/^(would|wouldn't)$/.test(w)&&!/'d$/.test(w))return;
    for(var b=a+1;b<=a+3&&b<low.length;b++){
      if(low[b]!=='like'||!joined(a,b))continue;
      roles[b]='v';
      if(w==='would')roles[a]='v';
      else if(/'d$/.test(w))roles[a]='sv';
      break;
    }
  });
  /* العبارات التي لها معنى واحد تأخذ لونًا واحدًا */
  var units={};
  for(i=0;i<low.length;i++){
    for(var u2=0;u2<PHRASES.length;u2++){
      var ph=PHRASES[u2][0],len=ph.length,ok=i+len<=low.length;
      for(var x=0;ok&&x<len;x++)ok=ph[x]===low[i+x];
      if(!ok||!joined(i,i+len-1))continue;
      if(PHRASES[u2][0].join(' ')==='going to'&&!(E_VERB[low[i+2]]||low[i+2]==='be'))continue;
      units[i]=[len,PHRASES[u2][1]];
      if(PHRASES[u2][1]&&used)used[PHRASES[u2][1]]=1;
      i+=len-1;break;
    }
  }
  for(i=0;i<low.length;i++){
    var set=PV[low[i]];if(!set||units[i])continue;
    var at=/^(it|them|him|her)$/.test(low[i+1]||'')?i+2:i+1,pt=low[at];
    if(!pt||!set[pt]||!joined(i,at))continue;
    /* come in / go out: لا تُدمج إن تبعها اسم مثل in May */
    if((pt==='in'&&!/^(fill|fills|filled|filling)$/.test(low[i]))&&low[at+1]&&low[at+1]!=='now'&&joined(at,at+1))continue;
    units[i]=[at-i+1,'v'];if(used)used.v=1;i=at;
  }
  var k=0,out='';
  for(i=0;i<parts.length;i++){
    if(!(i%2)){out+=esc(parts[i]);continue;}
    if(units[k]){
      var n=units[k][0],ur=units[k][1],txt=parts.slice(i,i+2*n-1).join('');
      out+=ur?span(ur,txt,used):'<span class="gc-u">'+esc(txt)+'</span>';
      k+=n;i+=2*n-2;continue;
    }
    var t=parts[i],r=roles[k++];
    if(r==='sv'){var q=t.search(/['’]/);out+=span('s',t.slice(0,q),used)+span('v',t.slice(q),used);}
    else if(r==='hn'){var m=t.match(/^(.*?)(n['’]t)$/i);out+=span('h',m[1],used)+span('n',m[2],used);}
    else if(r==='sh'){var a=t.search(/['’]/);out+=span('s',t.slice(0,a),used)+span('h',t.slice(a),used);}
    else out+=r?span(r,t,used):esc(t);
  }
  return out;
}

/* ---------- العربية ---------- */
var A_SUBJ=W('أنا أنت أنتم أنتما أنتن هو هي هم هن نحن إنه إنها');
var A_HELP=W('سوف قد لقد كان كانت كنت كنا كانوا كنتم يكون تكون يكونون يمكن يمكنك يمكنني يمكنه أستطيع تستطيع يستطيع نستطيع يستطيعون يجب ينبغي ربما أن');
var A_NEG=W('لا ليس ليست ليسوا ليسا لست لستم لسنا لم لن فلن ولا');
var A_Q=W('هل ما ماذا من أين متى لماذا كيف أي كم لمن');
var A_LINK=W('و أو ثم لكن لكنه لكنها لكنني لأن لأنه لأنها لأنني لأنهم لذلك إذا لو عندما حين حيث في على عند تحت خلف أمام بجانب بين من إلى مع بدون عن قبل بعد حتى لكي كي لـ بـ منذ لمدة');
var A_VERB=W('آذى آذيت آكل أتذكر أتصل أتعلم أتى أتيت أجرب أجيب أحب أحبه أدرس أذهب أر أراك أراه أراها أراهم أراهما أردت أردنا أركض أره أرى أريد أزورها أساعد أساعدك أسبح أستمتع أستيقظ أسكن أشتري أشرب أضعت أعدت أعرف أعرفه أعمل أغادر أغلق أفتح أفعل أقرأ أقرأه أكل أكلت أكلتها أكلنا ألعب أنام أنتظر أنساك أنظف أنهت أنهيت أود أوقف اتصلت اجلس اجمع استخدم استمتع استمتعوا استمع استمعوا اشتراها اشترت اشتروا اشترى اشتريت اشترينا اضطرت اضطررت اعتن اغتسل اغسل افتح بدأ بكى تأتي تأخر تأكل تبتسم تبدو تتأخر تتبلل تتكلم تتوقف تثلج تحب تحبني تحبه تحبهم تحتاج تحدثنا تحدثوا تخف تدخل تدرس تذهب ترانا تراني ترتاح تركض تركضي ترى تريد تريده تريدها تزور تستخدم تستسلم تستيقظ تسرع تسكن تسوق تشتر تشتره تشتري تشرب تضع تطبخ تعال تعجبني تعرفنا تعشق تعلم تعمل تعيش تغادر تغني تفتح تفتحه تفضل تفعل تقابل تقرأ تكتب تلبس تلعب تلمسه تمانع تمشي تمطر تنام تناولت تنتظر تنظر تنظف توقف جئت جاءت جاؤوا جرحت جلست حاول حمل خذ خرجنا خطط درس درست دعني ذهب ذهبت ذهبنا ذهبوا رأى رأيت رأيته رأيناه رقص زار زارت زاروا زرتها زرنا سآكل سأبقى سأتصل سأذهب سأراها سأساعد سأعمل سأنام ساعد ساعدت ساعدته ساعده سافرنا ستأتي ستأكل ستذهب ستشرب ستطبخ ستعمل ستفعل ستلعب ستنام سخنت سكنت سنذهب سنزور سنعمل سننظف سيأتون سيأتي سيدرسون سيذهب سيذهبون سيشترون سيشرب سيصلون سيعمل سيعملون سيقابلون سيكتب سيلعب سيلعبون سيمشون سيمشي سينظفون شاهدنا شاهدوا شرب شربت شربوا صليت صنعت ضع طبخ طبخت عاش عاشت عقدنا علمت عمل عملت عملوا فازت فتح فستفوتك فستنجح فسنخرج فسنلعب قابلت قابلتها قرأته قرروا كتبت كتبنا لعب لعبت لعبوا مشوا مشى نأتي نأكل نام نامت نبقى نتحدث نحبك نحبه نحبها نخطط ندرس ندفع نرتدي نركض نريدهم نزور نسافر نسبح نستعجل نشاهد نشتري نضطر نضع نضيف نظف نظفنا نظفوا نعرف نعرفهم نعمل نغادر نقرأ نقل نكتب نكن نلعب نمارس نمت ننام ننتظر ننظف وصل وصلت وصلنا ويكتب يأتي يأكل يأكلوا يأكلون يبكي يتأخر يتأخروا يتحدث يتسوق يتوقف يجري يجلس يحاول يحب يحبنا يحبني يحبه يحبهم يحتاج يحمل يخطط يدرس يدرسوا يذهب يذهبوا يذوب يربط يرقص يركض يركضون يرونني يرى يريد يريدها يريدونها يسافرون يسبح يسبحون يسترخون يستلقي يستمتع يستمر يسقط يشتروا يشتري يشرب يشربان يشربون يصل يصنع يطبخ يعرف يعرفهم يعرفونك يعمل يعملان يعملون يعيش يغادر يغني يغنيان يفتح يفتحان يفتحون يقرآن يقرأ يقرؤون يقود يكتب يكذب يكسب يكفي يلزمك يلزمنا يلزمني يلزمها يلعب يلعبان يلعبن يلعبوا يلعبون يمشوا يمشي يملك يموت ينام ينامون ينظف ينظفوا ينقل ينهي');
function bare(w){return w.replace(/[\u064B-\u0655\u0670]/g,'');}

/* يلوّن كلمات عربية كاملة فقط، ولا يلوّن دورًا غير موجود في الجملة الإنجليزية. */
function colorAr(text,used,info){
  var parts=String(text).split(/([\u0621-\u065F\u0670]+)/),out='',first=true;
  if(/^\s*(خطأ|الصحيح|غير صحيح|ترتيب)/.test(bare(String(text))))return esc(text);
  var prevAr='';
  for(var i=0;i<parts.length;i++){
    if(!(i%2)){out+=esc(parts[i]);if(/[.؟!]/.test(parts[i]))first=true;continue;}
    var t=parts[i],w=bare(t),r='';
    if(w==='هل'&&used.h&&!used.q)r='h';
    else if(w==='أن'&&prevAr==='مع')r=used.l?'l':'';
    else if(w==='كتب'&&used.v&&!info.books)r='v';
    else if(used.q&&A_Q[w]&&(w!=='من'||first))r='q';
    else if(used.n&&A_NEG[w])r='n';
    else if(used.s&&A_SUBJ[w])r='s';
    else if(A_HELP[w]&&used.h)r='h';
    else if(A_VERB[w]&&(used.v||used.h))r='v';
    else if(used.l&&A_LINK[w])r='l';
    else if(first&&info.noun&&used.s)r='s';
    out+=r?span(r,t):esc(t);
    first=false;prevAr=w;
  }
  return out;
}

/* ---------- صيغة القاعدة ---------- */
var PART={'subject':'الفاعل','subject pronoun':'ضمير الفاعل','pronoun':'ضمير','verb':'الفعل','verb 1':'التصريف الأول','v1':'التصريف الأول','verb 2':'التصريف الثاني','v2':'التصريف الثاني','v3':'التصريف الثالث','verb 3':'التصريف الثالث','base verb':'الفعل المجرد','base verb (v1)':'الفعل المجرد','verb-ing':'الفعل + ing','v-ing':'الفعل + ing','ing':'اللاحقة ing','verb-s':'الفعل مع s','s':'اللاحقة s','es':'اللاحقة es','ed':'اللاحقة ed','d':'الحرف d','ied':'اللاحقة ied','yed':'اللاحقة yed','y':'الحرف y','main verb':'الفعل الأساسي','be verb':'فعل الكينونة','correct be verb':'فعل الكينونة المناسب','auxiliary':'الفعل المساعد','modal':'الفعل الناقص','object':'المفعول به','object (often)':'المفعول به (غالبًا)','(object)':'مفعول به (اختياري)','object pronoun':'ضمير المفعول','reflexive pronoun':'ضمير انعكاسي','noun':'اسم','singular noun':'اسم مفرد','plural noun':'اسم جمع','countable plural noun':'اسم جمع معدود','plural countable noun':'اسم جمع معدود','uncountable noun':'اسم غير معدود','singular countable':'مفرد معدود','definite noun':'اسم معرّف','definite':'معرّف','adjective':'صفة','article':'أداة التعريف أو التنكير','preposition':'حرف جر','time':'الوقت','time expression':'ظرف الزمن','place':'مكان','word':'كلمة','rest':'بقية الجملة','the rest':'بقية الجملة','number':'العدد','possessive':'صفة الملكية','demonstrative':'اسم الإشارة','possession':'المملوك','owner':'المالك','the owner':'المالك','thing':'الشيء','the thing':'الشيء','unit':'وحدة القياس','plural unit':'وحدة بصيغة الجمع','sentence':'جملة','reason':'السبب','result':'النتيجة','condition':'الشرط','imperative':'فعل الأمر','name':'الاسم','topic':'الموضوع','main clause':'الجملة الأساسية','yes':'نعم','no':'لا','not':'أداة النفي','if':'إذا','and':'و','or':'أو','of':'ـ (الملكية)','to':'إلى / أن','for':'لأجل / لمدة','about':'عن','also':'أيضًا','too':'أيضًا','so':'لذلك','because':'لأن','although':'مع أن','even if':'حتى لو','when':'عندما / متى','please':'من فضلك','by':'بنفسه','a':'أداة نكرة','an':'أداة نكرة','the':'أداة التعريف','a / an':'أداة نكرة','an / a':'أداة نكرة','a / an / the':'أداة','do / does':'المساعد do / does','did':'المساعد للماضي','will':'سوف',"won't":'لن','won’t':'لن',"didn't":'لم (للماضي)','didn’t':'لم (للماضي)',"doesn't":'لا (للمفرد)',"don't":'لا','don’t be':'لا تكن','be':'كن','is':'يكون','are':'يكونون','am':'أكون','am / is / are':'فعل الكينونة','is / are':'فعل الكينونة','was':'كان','were':'كانوا','was / were':'كان / كانوا','have':'يملك / قد','has':'يملك / قد','had':'كان يملك','have / has':'يملك / قد','must':'يجب','should':'ينبغي','can':'يستطيع','could':'استطاع / هل يمكن','might':'ربما','may i':'هل يمكنني','could you':'هل يمكنك','how many':'كم (للمعدود)','how much':'كم (لغير المعدود)','how':'كيف','what':'ماذا','where':'أين','who':'من','why':'لماذا','who / what':'من / ماذا','wh':'أداة السؤال','wh-word':'أداة السؤال','i':'أنا','you':'أنت','he':'هو','she':'هي','it':'هو / هي','we':'نحن','they':'هم','this':'هذا','that':'ذلك','these':'هؤلاء','those':'أولئك','my':'ـي (لي)','new':'جديد','two':'اثنان','one':'واحد','book':'كتاب','books':'كتب','students':'طلاب','pen':'قلم','the teacher':'المعلم','the cover':'الغلاف','the new book':'الكتاب الجديد','the two new books':'الكتابان الجديدان','ali':'علي','ali’s':'ملك علي','ali’s father':'والد علي','father’s':'ملك الأب','owner’s':'المالك + ’s','’s':'علامة الملكية','hyphen':'شرطة -','tens':'العشرات','units':'الآحاد','consonant':'حرف ساكن','vowel':'حرف علة','remove e':'احذف e','a / e / i / o / u':'حروف العلة','double final consonant':'ضاعف الساكن الأخير'};
var EXTRA={"sentence sentence":"جملة، ثم جملة","present simple will":"مضارع بسيط، ثم will","i am":"أنا + أكون","he is":"هو يكون","she is":"هي تكون","it is":"هو / هي يكون","you are":"أنت تكون","we are / they are":"نحن / هم + المساعد","b / c / d / f / g ...":"حروف ساكنة","b / c / d / f / g":"حروف ساكنة","s = plural noun":"s فيصير جمعًا","s / x / z / ch / sh":"اسم ينتهي بهذه الحروف","number greater than one":"عدد أكبر من واحد","first owner’s":"المالك الأول","second owner’s":"المالك الثاني","where are":"أين (جمع)","y → ied":"تصير y إلى ied","y → yed":"تبقى y ثم ed","c":"ساكن","v":"علة","c → double final consonant":"ضاعف الحرف الأخير","want / need / like":"يريد / يحتاج / يحب","go / walk / come":"يذهب / يمشي / يأتي","go to":"يذهب إلى","want to":"يريد أن","place → إلى":"المكان → إلى","place = إلى":"المكان = إلى","period of time":"مدة زمنية","talk / read / write":"يتحدث / يقرأ / يكتب","ed / d / ied / doubled consonant":"لاحقة الماضي","person / thing / duration":"شخص / شيء / مدة","object / place / phrase":"مفعول أو مكان أو عبارة","don’t be":"لا تكن","ali / sara / the boys":"علي / سارة / الأولاد","ali and sara":"علي وسارة","do / does / did / will":"فعل مساعد","do":"مساعد المضارع","does":"مساعد المفرد","sentence = عندما":"الجملة = عندما","sentence, sentence":"جملة ، جملة","present simple, will":"مضارع بسيط، ثم will","ie → y":"تصير ie إلى y","am not / isn’t / aren’t":"نفي الكينونة","wasn’t / weren’t":"لم يكن / لم يكونوا","v1 (or v1":"التصريف الأول (أو","s)":"مع s)","v1 · did":"التصريف الأول · Did","v-ing · was / were":"الفعل + ing · كان","don’t have":"لا يملك","doesn’t have":"لا يملك","don't have":"لا يملك","doesn't have":"لا يملك","v3 → present perfect":"التصريف الثالث → المضارع التام","after the verb":"بعد الفعل","don't / doesn't":"لا","don’t / doesn’t":"لا"};
Object.keys(EXTRA).forEach(function(k){PART[k]=EXTRA[k];});
var MORE={"present simple": "المضارع البسيط", "verb (present)": "الفعل (مضارع)", "verb 3": "التصريف الثالث", "haven't / hasn't": "لم (مع have / has)", "going to": "سوف / ينوي", "have to": "يلزم أن", "adverb": "الحال", "adverb (adjective ly)": "الحال (صفة + ly)", "er": "اللاحقة er للمقارنة", "est": "اللاحقة est للتفضيل", "than": "من", "ever": "من قبل", "since": "منذ", "how long": "منذ متى", "s": "اللاحقة s", "want": "يريد", "enjoy": "يستمتع بـ", "many": "كثير (للمعدود)", "much": "كثير (لغير المعدود)", "a few": "بعض (للمعدود)", "a little": "قليل (لغير المعدود)", "too": "أيضًا / أكثر من اللازم", "too much": "كثير جدًا (لغير المعدود)", "too many": "كثير جدًا (للمعدود)", "in": "في"};
Object.keys(MORE).forEach(function(k){PART[k]=MORE[k];});
PART.S='الفاعل';
var LABEL={'negative':'النفي','question':'السؤال','affirmative':'الإثبات','past':'الماضي','present':'الحاضر','future':'المستقبل','simple':'البسيط','continuous':'المستمر','statement':'الخبر','command':'الأمر','present simple':'المضارع البسيط','past simple':'الماضي البسيط','past continuous':'الماضي المستمر','english':'الإنجليزية','arabic':'العربية'};

function partAr(t){
  var raw=t.replace(/[?.,!]/g,'').trim();
  if(raw==='A')return 'الأول';
  if(raw==='B')return 'الثاني';
  var k=norm(t).replace(/[?.,!✓✗]/g,'').trim();
  if(PART[k])return PART[k];
  if(PART[k.replace(/'/g,'’')])return PART[k.replace(/'/g,'’')];
  if(k.indexOf('/')>-1){
    var seg=k.split('/').map(function(x){x=x.trim();return PART[x]||PART[x.replace(/'/g,'’')]||'';});
    if(seg.every(Boolean)){return seg.filter(function(x,i){return seg.indexOf(x)===i;}).join(' / ');}
  }
  if(/adjective beginning with a consonant/.test(k))return 'صفة تبدأ بحرف ساكن';
  if(/adjective beginning with a vowel/.test(k))return 'صفة تبدأ بحرف علة';
  if(/noun beginning with a vowel/.test(k))return 'اسم يبدأ بحرف علة';
  if(/^verb ending/.test(k))return 'فعل ينتهي بحرف e';
  if(/^consonant sound/.test(k))return 'صوت ساكن';
  if(/name/.test(k))return 'اسم شخص';
  if(/subject/.test(k))return 'الفاعل';
  if(/noun/.test(k))return 'اسم';
  if(/verb/.test(k))return 'الفعل';
  return '';
}
function partRole(t){
  if(/^[AB]$/.test(t)||/^(thing|the thing)$/i.test(t))return 'o';
  var k=norm(t).replace(/[?.,!]/g,'').trim();
  if(t==='S')return 's';
  if(/^(present simple|verb \(present\)|verb 3|want|enjoy)$/.test(k))return 'v';
  if(/^(have \/ has|going to|have to)$/.test(k))return 'h';
  if(/^(haven't \/ hasn't)$/.test(k))return 'n';
  if(/^(than|since|in)$/.test(k))return 'l';
  if(/object|reflexive|adjective|noun|article/.test(k)&&!/subject/.test(k))return 'o';
  if(/^(not|n't|don't|doesn't|didn't|won't|don’t|doesn’t|didn’t|won’t|don't \/ doesn't|don’t \/ doesn’t|wasn’t \/ weren’t|am not \/ isn’t \/ aren’t|no)$/.test(k))return 'n';
  if(/^(wh|wh-word|what|where|when|why|how|who|how many|how much|who \/ what)$/.test(k))return 'q';
  if(/^(subject|subject pronoun|pronoun|i|you|he|she|it|we|they|ali|ali \/ sara \/ the boys)$/.test(k)||/^((i|you|he|she|it|we|they|ali|sara)( \/ )?)+$/.test(k))return 's';
  if(/^(am|is|are|was|were|be|do|does|did|will|have|has|had|can|could|must|should|might|may i|could you|auxiliary|modal|be verb|correct be verb)( \/ (am|is|are|was|were|do|does|did|will|have|has))*$/.test(k))return 'h';
  if(/verb|^v\d|v-ing|imperative|ing$/.test(k))return 'v';
  if(/^(to|for|about|of|and|or|but|so|because|if|also|too|although|even if|preposition|by)( \/ (to|for|about))*$/.test(k))return 'l';
  return 'o';
}
function ruleLine(line,used,formula){
  var ar=(line.match(/[\u0621-\u064A]/g)||[]).length,en=(line.match(/[A-Za-z]/g)||[]).length;
  if((formula||line.indexOf('+')>-1)&&en){
    var label='',m=line.match(/^\s*([A-Za-z ]+):\s*(.*)$/),body=line;
    if(m){label=LABEL[norm(m[1]).trim()]||'';body=m[2];}
    var q=/\?\s*$/.test(body);
    var chips=body.replace(/\s*\?\s*$/,'').split('+').map(function(p){
      p=p.trim();if(!p)return '';
      if(/^[.…]+$/.test(p))return '<span class="gc-chip gc-b-o"><bdi class="gc-en">…</bdi><span class="gc-tr">بقية الجملة</span></span>';
      var role=partRole(p),tr=partAr(p);if(used&&role!=='o')used[role]=1;
      return '<span class="gc-chip gc-b-'+role+'"><bdi class="gc-en">'+esc(p)+'</bdi>'+(tr?'<span class="gc-tr">'+esc(tr)+'</span>':'')+'</span>';
    }).filter(Boolean);
    if(q&&chips.length)chips[chips.length-1]='<span class="gc-tail">'+chips[chips.length-1]+'<span class="gc-plus">?</span></span>';
    chips=chips.join('<span class="gc-plus">+</span>');
    return '<span class="gc-line">'+(label?'<span class="gc-label">'+label+'</span>':'')+'<span class="gc-formula">'+chips+'</span></span>';
  }
  if(!ar){
    var info={};
    return '<span class="gc-line"><bdi class="gc-en gc-plain" dir="ltr">'+colorEn(line,used,info)+'</bdi></span>';
  }
  return '<span class="gc-line"><span class="gc-plain" dir="auto">'+line.split(/([A-Za-z][A-Za-z'’ .?]*[A-Za-z.?]|[A-Za-z])/).map(function(x,i){return i%2?'<bdi dir="ltr">'+colorEn(x,used,{})+'</bdi>':esc(x);}).join('')+'</span></span>';
}

/* ---------- التطبيق على البطاقة ---------- */
var C={s:['#1d4ed8','#e8f0fe','#93b4f8'],h:['#b45309','#fff4e0','#f5c57a'],v:['#15803d','#e7f7ec','#8fd3a5'],n:['#c81e1e','#fdeaea','#f3a9a9'],q:['#7c3aed','#f2ebfe','#c4a8fa'],l:['#0e7490','#e3f6fa','#8cd3e2'],o:['#334155','#f1f5f9','#cbd5e1']};
var D={s:['#93b8ff','#172a52','#3b5ea8'],h:['#fbbf5c','#3a2a10','#8a6420'],v:['#6ee7a0','#11331f','#2f7a4b'],n:['#ff8f8f','#3d1a1a','#8f3b3b'],q:['#c4a6ff','#2a1d4a','#6a4bb0'],l:['#67dcf0','#0e3038','#2b7182'],o:['#dbe4f0','#1f2a3d','#465673']};
function css(){
  var out='';
  function theme(pre,P){Object.keys(P).forEach(function(k){
    out+=pre+'#pane-home .gr .gc-'+k+'{color:'+P[k][0]+'!important;font-weight:900}';
    out+=pre+'#pane-home .gr .gc-b-'+k+'{background:'+P[k][1]+';border-color:'+P[k][2]+';color:'+P[k][0]+'}';
  });}
  theme('',C);theme('html[data-theme="dark"] ',D);
  var R='#pane-home .gr .gr-card ';
  out+=R+'.cue-a1-rule.gc-rule,'+R+'.gr-rule.gc-rule{display:flex!important;flex-direction:column;gap:12px;background:transparent!important;border:2px dashed var(--edge,#cbd5e1)!important;padding:14px 10px!important;white-space:normal!important;color:inherit!important}';
  out+='.gc-line{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%}';
  out+='.gc-formula{display:flex;flex-wrap:wrap;direction:ltr;justify-content:center;align-items:stretch;gap:6px;max-width:100%}';
  out+='.gc-chip{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:8px 10px;border:2px solid;border-radius:14px;line-height:1.35;min-width:58px;max-width:100%}';
  out+='.gc-chip .gc-en{font-size:17px;font-weight:900;text-align:center}';
  out+='.gc-chip .gc-tr{font-size:13px;font-weight:700;direction:rtl;text-align:center}';
  out+='.gc-tail{display:flex;gap:6px}';
  out+='.gc-plus{align-self:center;font-weight:900;opacity:.55}';
  out+='.gc-label{font-size:13px;font-weight:800;opacity:.75}';
  out+='.gc-plain{font-size:18px;font-weight:800;text-align:center;line-height:1.9;color:var(--ink,inherit)}';
  out+=R+'.gr-box .pr,'+R+'.gr-box .gr-p-en,'+R+'.w-en{color:var(--ink,inherit)!important}';
  out+=R+'.gc-ex-ar{color:var(--ink,inherit)!important}';
  out+=R+'.gc-ex-ar{font-size:18px!important;line-height:2!important;font-weight:700;padding-top:8px;margin-top:6px!important;border-top:1px dashed var(--edge,#cbd5e1);width:100%}';
  /* المستوى الثاني: الكلمات داخل الشرح العربي بلا ألوان متعارضة مع ألوان الأدوار */
  var A=R.replace('.gr-card ','.gr-card.gc-a2 ');
  out+=A+':is(.gr-note,.gr-sdef,.gr-box-d,.gr-box-t,.gr-p-under){color:var(--ink,inherit)!important}';
  out+=A+':is(.gr-note,.gr-sdef,.gr-box-d,.gr-box-t,.gr-p-under) :is(.pr,.cr,.cb,.cue-hl){color:inherit!important;font-weight:900}';
  /* إبراز الكلمات لا يغيّر لون الدور */
  out+=R+'[data-gc] .cue-hl,'+R+'.gc .cue-hl,'+R+'.gc-u .cue-hl{color:inherit!important}';
  /* ما ليس له دور (مفعول، وقت...) بالأسود، لا بأزرق الفاعل */
  out+=A+'.gr-p-en,'+A+'.gr-p-en .ck,'+A+'.gr-p-en .gc-u{color:var(--ink,inherit)!important}';
  out+='.gc-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}';
  out+='.gc-key{padding:3px 11px;border:1px solid;border-radius:99px;font-size:12.5px;font-weight:800;line-height:1.7}';
  var s=document.createElement('style');s.id='gc-style';s.textContent=out;document.head.appendChild(s);
}
function lessonIndex(){try{var v=sessionStorage.getItem('cueGrammarLessonIndex');return v===null?-1:Number(v);}catch(e){return -1;}}
function apply(){
  var pane=document.getElementById('pane-home');if(!pane)return;
  var i=lessonIndex();if(i<0||(i>LAST_A2_LESSON&&(i<B1_FIRST||i>B1_LAST)))return;
  var card=pane.querySelector('.gr .gr-card');if(!card)return;
  var used={},changed=false;
  var a2=i>=33;
  if(a2)card.classList.add('gc-a2');
  card.querySelectorAll('.cue-a1-rule:not([data-gc])').forEach(function(el){
    el.dataset.gc='1';changed=true;
    var u={};
    el.innerHTML=el.textContent.split(/\n|\s*[|]\s*/).filter(function(x){return x.trim();}).map(function(x){return ruleLine(x.trim(),u);}).join('');
    el.classList.add('gc-rule');
  });
  card.querySelectorAll(a2?'.gr-rule:not([data-gc]):not(.cue-a1-rule)':'.gr-box .gr-rule:not([data-gc])').forEach(function(el){
    el.dataset.gc='1';changed=true;
    el.innerHTML=el.textContent.replace('(adjective + ly)','(adjective ly)').split(/\s+,\s+|\s{2}\/\s{2}/).filter(function(x){return x.trim();}).map(function(x){return ruleLine(x.trim(),{},true);}).join('');
    el.classList.add('gc-rule');
  });
  card.querySelectorAll('.cue-a1-en,.gr-en,.gr-p-en,.gr-r-en,.gr-phrase-en,.ex-en').forEach(function(en){
    /* ننتظر حتى يضيف سكربت التسلسل زر الصوت */
    if(en.dataset.gc||!(en.dataset.cueSay||(a2&&en.querySelector('.cr,.cb,.ck,.cue-hl'))))return;
    var text=en.textContent;if(!/[A-Za-z]/.test(text))return;
    en.dataset.gc='1';changed=true;
    var u={},info={};
    en.innerHTML=colorEn(text,u,info);
    var box=en.closest('.cue-a1-example,.gr-erow,.gr-pill')||card;
    var ar=box.querySelector('.cue-a1-ar,.gr-p-ar,.gr-ar,.gr-p-under');
    if(!ar&&box.nextElementSibling&&box.nextElementSibling.matches('.gr-p-under'))ar=box.nextElementSibling;
    if(ar&&!ar.dataset.gc){ar.dataset.gc='1';ar.innerHTML=colorAr(ar.textContent,u,info);ar.classList.add('gc-ex-ar');}
  });
  card.querySelectorAll('.gr-box .pr,.w-en').forEach(function(el){
    if(el.dataset.gc||el.children.length||!/[A-Za-z]/.test(el.textContent))return;
    el.dataset.gc='1';changed=true;el.innerHTML=colorEn(el.textContent,{},{});
  });
  if(!changed)return;
  var old=card.querySelector('.gc-legend');if(old)old.remove();
  Object.keys(NAMES).forEach(function(k){if(card.querySelector('.gc-'+k+',.gc-b-'+k))used[k]=1;});
  var keys=Object.keys(NAMES).filter(function(k){return used[k];});
  if(!keys.length)return;
  var lg=document.createElement('div');lg.className='gc-legend';lg.setAttribute('aria-label','دليل الألوان');
  lg.innerHTML=keys.map(function(k){return '<span class="gc-key gc-b-'+k+'">'+NAMES[k]+'</span>';}).join('');
  var anchor=card.querySelector('.gc-rule,.cue-a1-example,.gr-erow');
  while(anchor&&anchor.parentNode!==card)anchor=anchor.parentNode;
  card.insertBefore(lg,anchor||null);
}
var queued=false;
function schedule(){if(queued)return;queued=true;setTimeout(function(){queued=false;apply();},130);}
css();schedule();
new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
})();
