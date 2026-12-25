/* English Teacher: basics path design + grammar sequence links. */
(function(){var s=document.createElement('style');s.id='cue-grammar-sequence-v1';s.textContent="\n.cue-path-map{margin:14px 0 18px;padding:16px;border:1px solid var(--edge,#d8e2ef);border-radius:20px;background:linear-gradient(145deg,rgba(8,107,237,.07),rgba(16,185,129,.07));text-align:right}\n.cue-path-map h2{margin:0 0 4px;font-size:20px;line-height:1.5}\n.cue-path-map p{margin:0 0 12px;color:var(--muted,#5b6b7f);line-height:1.8;font-size:14.5px}\n.cue-path-phases{display:flex;flex-wrap:wrap;gap:8px;align-items:center}\n.cue-path-phase{padding:7px 11px;border-radius:99px;background:var(--surface,#fff);border:1px solid var(--edge,#d8e2ef);font-weight:750;font-size:13.5px;line-height:1.5}\n.cue-path-arrow{opacity:.55;font-weight:900}\n.cue-lesson-bridge{display:block;margin-top:7px;padding-top:7px;border-top:1px dashed rgba(90,110,140,.28);color:var(--muted,#5b6b7f);font-size:12.5px;line-height:1.75;font-weight:600}\n.cue-study-bridge{margin:12px 0 0;padding:12px 14px;border:1px solid var(--edge,#d8e2ef);border-radius:16px;background:rgba(8,107,237,.055);text-align:right;line-height:1.85;font-size:14.5px}\n.cue-study-bridge b{color:var(--brand,#086bed)}\n.cue-lesson-nav{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}\n.cue-lesson-nav button{min-height:52px;padding:10px 12px;border-radius:15px;border:2px solid var(--brand,#086bed);background:var(--surface,#fff);color:var(--ink,#17233b);font:inherit;font-weight:800;line-height:1.55;cursor:pointer}\n.cue-lesson-nav button:last-child{background:var(--brand,#086bed);color:#fff}\n.cue-lesson-nav button:disabled{opacity:.42;cursor:default}\n/* Grammar cards redesign: wider capacity, clearer order. Content unchanged. */\n.gr{max-width:min(46rem,100%)!important;width:100%}\n.gr .gr-count{order:-2;font-size:15px}\n.gr .gr-card{width:100%;box-sizing:border-box}\n.gr .gr-card.cue-a1-pronoun-card{display:grid!important;grid-template-columns:1fr;gap:14px!important;padding:clamp(20px,4.5vw,32px)!important;border:1px solid var(--edge)!important;border-top:6px solid var(--brand)!important;border-radius:26px!important;text-align:right!important;align-items:stretch!important;justify-content:start!important}\n.gr .cue-a1-pronoun-card .cue-a1-title{font-size:clamp(24px,5.6vw,32px)!important;line-height:1.45!important;padding-bottom:12px;border-bottom:1px solid var(--edge)}\n.gr .cue-a1-pronoun-card .cue-a1-copy{font-size:clamp(17px,4.2vw,19px)!important;line-height:2.05!important}\n.gr .cue-a1-pronoun-card .cue-a1-rule{position:relative;padding:20px 16px 16px!important;border-radius:18px!important;font-size:clamp(18px,4.6vw,23px)!important;line-height:1.75!important}\n.gr .cue-a1-pronoun-card .cue-a1-rule::before{content:'القاعدة';position:absolute;top:-11px;inset-inline-start:16px;padding:1px 10px;border-radius:99px;background:var(--brand);color:#fff;font-family:var(--f-ar,inherit);font-size:12px;font-weight:800;line-height:1.7;direction:rtl}\n.gr .cue-a1-pronoun-card .cue-a1-example{padding:14px 16px!important;border-radius:16px!important;gap:5px!important;align-content:start}\n.gr .cue-a1-pronoun-card .cue-a1-en{font-size:clamp(17px,4.4vw,20px)!important;line-height:1.6!important}\n.gr .cue-a1-pronoun-card .cue-a1-ar{font-size:16px!important;line-height:1.85!important}\n.gr .cue-a1-pronoun-card .cue-a1-note{padding:14px 16px!important;border-radius:16px!important;font-size:15.5px!important;line-height:1.95!important}\n.gr .gr-nav{position:sticky;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:5;padding:8px;border:1px solid var(--edge);border-radius:20px;background:color-mix(in srgb,var(--surface) 92%,transparent);backdrop-filter:blur(8px)}\n.gr .gr-nav .gr-btn{min-height:56px;border-radius:15px;font-size:17px}\n@media(min-width:680px){\n .gr .gr-card.cue-a1-pronoun-card{grid-template-columns:1fr 1fr}\n .gr .cue-a1-pronoun-card .cue-a1-title,.gr .cue-a1-pronoun-card .cue-a1-copy,.gr .cue-a1-pronoun-card .cue-a1-rule,.gr .cue-a1-pronoun-card .cue-a1-note{grid-column:1/-1}\n}\n\n@media(max-width:520px){.cue-lesson-nav{grid-template-columns:1fr}.cue-path-map{padding:14px}}\n";document.head.appendChild(s);})();

(function(){
'use strict';
var ORDER=[{"i": 0, "ar": "الضمائر الشخصية", "lvl": 0}, {"i": 1, "ar": "أقسام الضمائر الشخصية", "lvl": 0}, {"i": 2, "ar": "الأفعال المساعدة", "lvl": 0}, {"i": 3, "ar": "إضافة كلمة بعد am / is / are", "lvl": 0}, {"i": 4, "ar": "تمارين على ما سبق", "lvl": 0}, {"i": 5, "ar": "أدوات التعريف والتنكير", "lvl": 0}, {"i": 6, "ar": "الصفة مع أدوات التعريف والتنكير", "lvl": 0}, {"i": 7, "ar": "تطبيقات عملية على ما سبق", "lvl": 0}, {"i": 8, "ar": "الجمع بإضافة s و es", "lvl": 0}, {"i": 9, "ar": "تغيير الضمير والصفة وغير المعدود", "lvl": 0}, {"i": 10, "ar": "اختبار مراجعة لكل ما سبق", "lvl": 0}, {"i": 11, "ar": "أدوات الإشارة", "lvl": 0}, {"i": 12, "ar": "صفات الملكية", "lvl": 0}, {"i": 13, "ar": "النفي بـ not", "lvl": 0}, {"i": 14, "ar": "السؤال بالفعل المساعد", "lvl": 0}, {"i": 15, "ar": "أدوات الاستفهام", "lvl": 0}, {"i": 16, "ar": "الأعداد والمعدود وغير المعدود", "lvl": 0}, {"i": 17, "ar": "المضاف إليه", "lvl": 0}, {"i": 18, "ar": "مراجعة تطور الجملة", "lvl": 0}, {"i": 19, "ar": "الاختبار الشامل", "lvl": 0}, {"i": 20, "ar": "الجملة الفعلية", "lvl": 0}, {"i": 21, "ar": "المفعول به", "lvl": 0}, {"i": 22, "ar": "أدوات الربط الشائعة", "lvl": 0}, {"i": 23, "ar": "حروف الجر", "lvl": 0}, {"i": 24, "ar": "مراجعة تسلسل الجملة", "lvl": 0}, {"i": 25, "ar": "ضمائر المفعول به", "lvl": 0}, {"i": 26, "ar": "النفي في المضارع البسيط", "lvl": 0}, {"i": 27, "ar": "السؤال في المضارع البسيط", "lvl": 0}, {"i": 28, "ar": "الجملة الفعلية في الماضي", "lvl": 0}, {"i": 29, "ar": "النفي والسؤال في الماضي", "lvl": 0}, {"i": 30, "ar": "to · for · about", "lvl": 0}, {"i": 31, "ar": "مراجعة الدروس 26 – 31", "lvl": 0}, {"i": 32, "ar": "اختبار المستوى الأول A1", "lvl": 0}, {"i": 33, "ar": "الأمر والنهي", "lvl": 1}, {"i": 34, "ar": "الضمائر الانعكاسية", "lvl": 1}, {"i": 35, "ar": "المستقبل البسيط", "lvl": 1}, {"i": 36, "ar": "السؤال بأدوات الاستفهام", "lvl": 1}, {"i": 37, "ar": "الجملة الاسمية في الماضي", "lvl": 1}, {"i": 38, "ar": "أدوات الربط: but, so, because ...", "lvl": 1}, {"i": 39, "ar": "المضارع المستمر", "lvl": 1}, {"i": 40, "ar": "الماضي المستمر", "lvl": 1}, {"i": 41, "ar": "السؤال في الزمنين المستمرين", "lvl": 1}, {"i": 42, "ar": "مقارنة البسيط والمستمر", "lvl": 1}, {"i": 43, "ar": "اختبار شامل على ما سبق", "lvl": 1}, {"i": 44, "ar": "الأفعال الناقصة", "lvl": 1}, {"i": 45, "ar": "have / has للملكية", "lvl": 1}, {"i": 46, "ar": "ضمائر الملكية", "lvl": 1}, {"i": 47, "ar": "الأسماء الموصولة", "lvl": 1}, {"i": 48, "ar": "المضارع التام", "lvl": 1}, {"i": 49, "ar": "since و for والفرق عن الماضي", "lvl": 1}, {"i": 50, "ar": "المضارع التام أم الماضي البسيط؟", "lvl": 1}, {"i": 51, "ar": "المستقبل بـ going to", "lvl": 1}, {"i": 52, "ar": "اختبار على الدروس 12 – 19", "lvl": 1}, {"i": 53, "ar": "الواجب: have to", "lvl": 1}, {"i": 54, "ar": "المقارنة وصيغة التفضيل", "lvl": 1}, {"i": 55, "ar": "كلمات الكمية و too / enough", "lvl": 1}, {"i": 56, "ar": "الفعل بعد الفعل: to و ing", "lvl": 1}, {"i": 57, "ar": "الجملة الشرطية: صفر وأولى", "lvl": 1}, {"i": 58, "ar": "something و anyone و so / neither", "lvl": 1}, {"i": 59, "ar": "الظروف", "lvl": 1}, {"i": 60, "ar": "اختبار المستوى الثاني A2", "lvl": 1}, {"i": 61, "ar": "المضارع التام المستمر", "lvl": 2}, {"i": 62, "ar": "الماضي التام", "lvl": 2}, {"i": 63, "ar": "الماضي التام المستمر", "lvl": 2}, {"i": 64, "ar": "اختبار على الدروس 1 – 3", "lvl": 2}, {"i": 65, "ar": "used to و be used to و get used to", "lvl": 2}, {"i": 66, "ar": "المستقبل المستمر والمستقبل التام", "lvl": 2}, {"i": 67, "ar": "جمل الوقت في المستقبل", "lvl": 2}, {"i": 68, "ar": "الجملة الشرطية الثانية", "lvl": 2}, {"i": 69, "ar": "الجملة الشرطية الثالثة", "lvl": 2}, {"i": 70, "ar": "الشرطية المختلطة و wish", "lvl": 2}, {"i": 71, "ar": "اختبار على الدروس 5 – 10", "lvl": 2}, {"i": 72, "ar": "المبني للمجهول (1)", "lvl": 2}, {"i": 73, "ar": "المبني للمجهول (2)", "lvl": 2}, {"i": 74, "ar": "الكلام المنقول (1): الجمل الخبرية", "lvl": 2}, {"i": 75, "ar": "الكلام المنقول (2): الأسئلة والأوامر", "lvl": 2}, {"i": 76, "ar": "اختبار على الدروس 12 – 15", "lvl": 2}, {"i": 77, "ar": "أفعال الاستنتاج", "lvl": 2}, {"i": 78, "ar": "الأفعال الناقصة في الماضي", "lvl": 2}, {"i": 79, "ar": "الجمل الموصولة", "lvl": 2}, {"i": 80, "ar": "الفعل بعد الفعل (ing أو to)", "lvl": 2}, {"i": 81, "ar": "الأسئلة الذيلية وغير المباشرة", "lvl": 2}, {"i": 82, "ar": "أدوات التعريف والمحددات", "lvl": 2}, {"i": 83, "ar": "أدوات الربط", "lvl": 2}, {"i": 84, "ar": "الأفعال المركبة وحروف الجر", "lvl": 2}, {"i": 85, "ar": "الاختبار الشامل لمستوى B1", "lvl": 2}, {"i": 86, "ar": "السببي", "lvl": 3}, {"i": 87, "ar": "المبني للمجهول المتقدم", "lvl": 3}, {"i": 88, "ar": "الجمل الشرطية المتقدمة", "lvl": 3}, {"i": 89, "ar": "اختبار على الدروس 1 – 3", "lvl": 3}, {"i": 90, "ar": "الأفعال الناقصة المتقدمة", "lvl": 3}, {"i": 91, "ar": "أفعال النقل وأنماطها", "lvl": 3}, {"i": 92, "ar": "الجمل الموصولة المتقدمة", "lvl": 3}, {"i": 93, "ar": "اختبار على الدروس 5 – 7", "lvl": 3}, {"i": 94, "ar": "المستقبل في الماضي وأشكال المستقبل", "lvl": 3}, {"i": 95, "ar": "أفعال يتغير معناها", "lvl": 3}, {"i": 96, "ar": "المقارنات المتقدمة", "lvl": 3}, {"i": 97, "ar": "الصفات المتقدمة", "lvl": 3}, {"i": 98, "ar": "اختبار على الدروس 9 – 12", "lvl": 3}, {"i": 99, "ar": "المحددات والكميات والمطابقة", "lvl": 3}, {"i": 100, "ar": "الروابط المتقدمة", "lvl": 3}, {"i": 101, "ar": "الأفعال المركبة وحروف الجر التابعة", "lvl": 3}, {"i": 102, "ar": "التراكيب الثابتة والتعابير", "lvl": 3}, {"i": 103, "ar": "اختبار على الدروس 14 – 17", "lvl": 3}, {"i": 104, "ar": "الرسمي وغير الرسمي والأخطاء الشائعة", "lvl": 3}, {"i": 105, "ar": "الاختبار الشامل لمستوى B2", "lvl": 3}, {"i": 106, "ar": "جمل الفاعل المختصرة", "lvl": 4}, {"i": 107, "ar": "العكس في الجملة", "lvl": 4}, {"i": 108, "ar": "الجمل المشطورة والتأكيد", "lvl": 4}, {"i": 109, "ar": "الحذف والاستبدال", "lvl": 4}, {"i": 110, "ar": "التفضيل والصيغة الأمرية المضمرة", "lvl": 4}, {"i": 111, "ar": "اختبار على الدروس 1 – 5", "lvl": 4}, {"i": 112, "ar": "التسمية الاسمية", "lvl": 4}, {"i": 113, "ar": "التحوّط والتلطيف", "lvl": 4}, {"i": 114, "ar": "العبارات الاسمية المعقدة", "lvl": 4}, {"i": 115, "ar": "التنازل والتعميم", "lvl": 4}, {"i": 116, "ar": "الأزمنة المتقدمة في السرد", "lvl": 4}, {"i": 117, "ar": "اختبار على الدروس 7 – 10", "lvl": 4}, {"i": 118, "ar": "الروابط الأكاديمية", "lvl": 4}, {"i": 119, "ar": "أنماط الأفعال المتقدمة", "lvl": 4}, {"i": 120, "ar": "أدوات التعريف المتقدمة", "lvl": 4}, {"i": 121, "ar": "علامات الترقيم والأسلوب", "lvl": 4}, {"i": 122, "ar": "اختبار على الدروس 12 – 15", "lvl": 4}, {"i": 123, "ar": "التراكيب والتعابير المتقدمة", "lvl": 4}, {"i": 124, "ar": "الأفعال المركبة المتقدمة", "lvl": 4}, {"i": 125, "ar": "كلمات متشابهة وفروق دقيقة", "lvl": 4}, {"i": 126, "ar": "اختبار على الدروس 17 – 19", "lvl": 4}, {"i": 127, "ar": "الأسلوب الأكاديمي", "lvl": 4}, {"i": 128, "ar": "الاختبار الشامل لمستوى C1", "lvl": 4}];
var PHASES={
 'A1':['الضمائر والجملة الاسمية','الأدوات والصفات والجمع','الإشارة والملكية','النفي والسؤال','الأعداد والملكية','الجملة الفعلية والمفعول به','المضارع ثم الماضي','مراجعة واختبار A1'],
 'A2':['الأمر والضمائر الانعكاسية','المستقبل وأسئلة Wh','was / were والروابط','المستمر ومقارنته بالبسيط','الأفعال الناقصة وhave / has','الموصول والمضارع التام','going to والواجب والمقارنة','الكمية والشرط والظروف','مراجعة واختبار A2'],
 'B1':['الأزمنة التامة','العادات والمستقبل','الشرطية','المبني للمجهول','الكلام المنقول','الاستنتاج والروابط','مراجعة واختبار B1'],
 'B2':['السببي والمجهول المتقدم','الشرطية والأفعال الناقصة','النقل والموصول المتقدم','المقارنات والصفات','الكمية والروابط والأفعال المركبة','الأسلوب واختبار B2'],
 'C1':['الجمل المختصرة والعكس والتأكيد','الأسماء المعقدة والتحوّط','السرد والروابط الأكاديمية','التراكيب والأسلوب الأكاديمي','مراجعة واختبار C1']
};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function pane(){return document.getElementById('pane-home');}
function currentIndex(){
 var v=null;try{v=sessionStorage.getItem('cueGrammarLessonIndex');}catch(e){}
 var n=Number(v);return Number.isInteger(n)&&ORDER[n]?n:-1;
}
function openLesson(i){
 if(!ORDER[i])return;
 try{sessionStorage.setItem('cueGrammarLessonIndex',String(i));}catch(e){}
 var p=pane();if(!p)return;
 var list=p.querySelector('[data-act="list"]');
 if(list)list.click();
 setTimeout(function(){
   var p2=pane();if(!p2)return;
   var b=p2.querySelector('[data-act="open"][data-i="'+i+'"]');
   if(b){b.click();window.scrollTo(0,0);}
 },90);
}
function enhanceList(p){
 var buttons=[].slice.call(p.querySelectorAll('button.gr-lesson[data-act="open"][data-i]'));
 if(buttons.length<3)return;
 var h1=p.querySelector('h1');var heading=h1?h1.textContent.trim():'';
 var code=(heading.match(/A1|A2|B1|B2|C1/)||[])[0];
 if(code&&PHASES[code]&&!p.querySelector('.cue-path-map')){
   var map=document.createElement('section');map.className='cue-path-map';
   map.innerHTML='<h2>خريطة الطريق في '+code+'</h2><p>الدروس مرتبة من الأسهل، وكل درس يبني على ما قبله ويمهّد لما بعده. اتبع الترتيب، ولا تنتقل إلى مرحلة جديدة قبل مراجعة ما قبلها.</p><div class="cue-path-phases">'+PHASES[code].map(function(x,i){return (i?'<span class="cue-path-arrow" aria-hidden="true">←</span>':'')+'<span class="cue-path-phase">'+esc(x)+'</span>';}).join('')+'</div>';
   var sub=p.querySelector('.gr-sub');
   if(sub&&sub.parentNode)sub.parentNode.insertBefore(map,sub.nextSibling);
   else if(h1&&h1.parentNode)h1.parentNode.insertBefore(map,h1.nextSibling);
 }
 buttons.forEach(function(b,pos){
   if(b.querySelector('.cue-lesson-bridge'))return;
   var idx=Number(b.dataset.i),cur=ORDER[idx];if(!cur)return;
   var prev=ORDER[idx-1]&&ORDER[idx-1].lvl===cur.lvl?ORDER[idx-1]:null;
   var next=ORDER[idx+1]&&ORDER[idx+1].lvl===cur.lvl?ORDER[idx+1]:null;
   var text=!prev&&next?'بداية الطريق ← يمهّد لـ: '+next.ar:prev&&next?'يبني على: '+prev.ar+' ← يمهّد لـ: '+next.ar:prev?'يبني على: '+prev.ar+' ← نهاية هذا المستوى':'';
   if(!text)return;
   var s=document.createElement('small');s.className='cue-lesson-bridge';s.textContent=text;
   var host=b.querySelector('.gr-lt')||b;host.appendChild(s);
 });
}
function enhanceStudy(p){
 var count=p.querySelector('.gr-count'),nav=p.querySelector('.gr-nav');
 if(!count||!nav)return;
 var m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;
 var cardNo=+m[1],total=+m[2],idx=currentIndex();if(idx<0)return;
 var cur=ORDER[idx],prev=ORDER[idx-1]&&ORDER[idx-1].lvl===cur.lvl?ORDER[idx-1]:null,next=ORDER[idx+1]&&ORDER[idx+1].lvl===cur.lvl?ORDER[idx+1]:null;
 var key=idx+':'+cardNo+':'+total;
 if(p.dataset.cueBridgeKey===key)return;
 p.querySelectorAll('.cue-study-bridge,.cue-lesson-nav').forEach(function(x){x.remove();});
 p.dataset.cueBridgeKey=key;
 if(cardNo===total){
   var row=document.createElement('div');row.className='cue-lesson-nav';
   row.innerHTML='<button type="button" data-cue-lesson-go="'+(prev?prev.i:'')+'" '+(prev?'':'disabled')+'>الدرس السابق'+(prev?'<br>'+esc(prev.ar):'')+'</button><button type="button" data-cue-lesson-go="'+(next?next.i:'')+'" '+(next?'':'disabled')+'>الدرس التالي'+(next?'<br>'+esc(next.ar):'')+'</button>';
   nav.parentNode.insertBefore(row,nav.nextSibling);
 }
}
function run(){var p=pane();if(!p)return;enhanceList(p);enhanceStudy(p);}
document.addEventListener('click',function(e){
 var open=e.target&&e.target.closest?e.target.closest('button.gr-lesson[data-act="open"][data-i]'):null;
 if(open){try{sessionStorage.setItem('cueGrammarLessonIndex',open.dataset.i);}catch(err){}}
 var go=e.target&&e.target.closest?e.target.closest('[data-cue-lesson-go]'):null;
 if(go&&go.dataset.cueLessonGo!==''){e.preventDefault();openLesson(Number(go.dataset.cueLessonGo));}
},true);
var queued=false;
function schedule(){if(queued)return;queued=true;setTimeout(function(){queued=false;run();},60);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',schedule);else schedule();
new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
})();


/* Basics: design + sequence of the four sections only. Lesson content untouched. */
(function(){
'use strict';
var STEPS=[['تعرّف على شكل الحرف','ابدأ هنا'],['اسمع صوت كل حرف وميّزه','بعد معرفة الشكل'],['اجمع الحروف في صوت واحد','بعد نطق الحروف'],['قسّم الكلمة ثم اقرأها','الخطوة الأخيرة']];
var CSS='.cue-basics-head{max-width:34rem;margin:6px auto 4px;text-align:center}'
+'.cue-basics-head h2{margin:0 0 4px;font-size:clamp(24px,6vw,34px);line-height:1.35}'
+'.cue-basics-head p{margin:0;color:var(--mut);font-size:15px;line-height:1.8}'
+'.hub.cue-basics-path{display:grid!important;grid-template-columns:1fr!important;gap:14px!important;max-width:34rem;margin:18px auto 30px!important;padding:0 2px;justify-items:stretch!important}'
+'.hub.cue-basics-path .hub-card{position:relative;display:grid!important;grid-template-columns:74px minmax(0,1fr) auto;align-items:center;gap:14px;width:100%!important;max-width:none!important;min-height:118px;padding:18px;border-radius:24px;text-align:right;overflow:hidden;box-shadow:0 5px 0 rgba(0,0,0,.24),0 18px 32px -18px rgba(0,0,0,.55);transition:transform .16s ease,box-shadow .16s ease}'
+'.hub.cue-basics-path .hub-card:hover{transform:translateY(-3px)}'
+'.hub.cue-basics-path .hub-card:active{transform:translateY(2px)}'
+'.hub.cue-basics-path .hub-card::after{content:"";position:absolute;inset-inline-end:-34px;top:-44px;width:118px;height:118px;border-radius:50%;background:rgba(255,255,255,.14)}'
+'.hub.cue-basics-path .hub-g{position:relative;z-index:1;display:grid;place-items:center;width:74px;min-width:74px;min-height:64px;padding:8px 4px;border:1px solid rgba(255,255,255,.35);border-radius:18px;background:rgba(255,255,255,.2);font-size:27px;line-height:1.15;overflow-wrap:anywhere}'
+'.hub.cue-basics-path .hub-t{position:relative;z-index:1;display:grid;gap:2px;min-width:0}'
+'.hub.cue-basics-path .hub-t b{font-size:clamp(21px,5.4vw,27px);line-height:1.35}'
+'.hub.cue-basics-path .hub-t small{font-size:14.5px;line-height:1.65;opacity:.94}'
+'.hub.cue-basics-path .hub-goal{font-weight:700;opacity:1}'
+'.hub.cue-basics-path .hub-step{position:relative;z-index:1;display:grid;place-items:center;gap:1px;min-width:58px;padding:8px 6px;border-radius:16px;background:rgba(0,0,0,.18);color:#fff;text-align:center}'
+'.hub.cue-basics-path .hub-step b{font-size:23px;line-height:1}'
+'.hub.cue-basics-path .hub-step small{font-size:11px;line-height:1.45;opacity:.95}'
+'.hub.cue-basics-path .hub-card:not(:last-child)::before{content:"↓";position:absolute;z-index:2;inset-inline-start:48px;bottom:-19px;width:28px;height:28px;display:grid;place-items:center;border-radius:50%;background:var(--card);color:var(--ac);font-weight:900;box-shadow:0 3px 10px rgba(0,0,0,.2)}'
+'@media(max-width:430px){.hub.cue-basics-path .hub-card{grid-template-columns:62px minmax(0,1fr);min-height:112px;padding:15px 14px}.hub.cue-basics-path .hub-g{width:62px;min-width:62px;font-size:23px}.hub.cue-basics-path .hub-step{grid-column:2;justify-self:start;display:flex;align-items:center;gap:7px;min-width:0;padding:4px 10px;border-radius:99px}.hub.cue-basics-path .hub-step b{font-size:15px}.hub.cue-basics-path .hub-card:not(:last-child)::before{inset-inline-start:34px}}'
+'@media(prefers-reduced-motion:reduce){.hub.cue-basics-path .hub-card{transition:none}}';
function enhance(doc){
 if(!doc||!doc.body)return;
 var hub=doc.querySelector('.hub');
 if(!hub)return;
 var cards=[].slice.call(hub.querySelectorAll('.hub-card[data-phonics-mode]'));
 if(cards.length!==4)return;
 if(!doc.getElementById('cue-basics-path-style')){
   var st=doc.createElement('style');st.id='cue-basics-path-style';st.textContent=CSS;doc.head.appendChild(st);
 }
 hub.classList.add('cue-basics-path');
 hub.setAttribute('aria-label','أقسام الأساسيات بالترتيب');
 var title=doc.querySelector('.ph-section-title');
 if(title&&!doc.querySelector('.cue-basics-head')){
   var head=doc.createElement('div');head.className='cue-basics-head';
   head.innerHTML='<h2>طريق الأساسيات</h2><p>أربع خطوات مرتبة من الأسهل: الشكل، ثم النطق، ثم الحروف المركبة، ثم تقطيع الكلمة.</p>';
   title.replaceWith(head);
 }
 cards.forEach(function(card,i){
   if(card.dataset.cueStep)return;
   card.dataset.cueStep=String(i+1);
   var name=(card.querySelector('.hub-t b')||{}).textContent||'';
   card.setAttribute('aria-label','الخطوة '+(i+1)+' من 4: '+name);
   var t=card.querySelector('.hub-t');
   if(t){
     var goal=doc.createElement('small');goal.className='hub-goal';goal.textContent=STEPS[i][0];
     var firstSmall=t.querySelector('small');
     if(firstSmall)t.insertBefore(goal,firstSmall);else t.appendChild(goal);
   }
   var step=doc.createElement('span');step.className='hub-step';step.setAttribute('aria-hidden','true');
   step.innerHTML='<b>'+(i+1)+'</b><small>من 4<br>'+STEPS[i][1]+'</small>';
   card.appendChild(step);
 });
}
function watchFrame(frame){
 if(!frame||frame.dataset.cueBasicsWatch)return;
 frame.dataset.cueBasicsWatch='1';
 function go(){
   try{
     var doc=frame.contentDocument;if(!doc)return;
     enhance(doc);
     if(doc.body&&!doc.body.dataset.cueBasicsObserver){
       doc.body.dataset.cueBasicsObserver='1';
       new MutationObserver(function(){enhance(doc);}).observe(doc.body,{childList:true,subtree:true});
     }
   }catch(e){}
 }
 frame.addEventListener('load',go);go();
}
function scan(){document.querySelectorAll('iframe').forEach(watchFrame);}
scan();
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
})();

