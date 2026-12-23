(function () {
  'use strict';
  if (!document.getElementById('pane-home')) return;

  const cards = [
    {
      title: 'ما الضمائر الشخصية؟',
      body: 'الضمير كلمة قصيرة نستخدمها بدل اسم الشخص أو الشيء، حتى لا نكرر الاسم في كل جملة. في هذا الدرس نتعلم الضمائر التي تأتي فاعلًا.',
      rule: 'name → pronoun',
      examples: [['Mona is a student. She is kind.', 'منى طالبة. هي لطيفة.']],
      note: 'سنبدأ بمعرفة من يتكلم، ومن نخاطب، ومن نتحدث عنه.'
    },
    {
      title: 'عندما أتحدث عن نفسي',
      body: 'نستخدم I عندما نتحدث عن أنفسنا وحدنا، ونستخدم We عندما نتحدث عن أنفسنا مع شخص آخر أو أكثر.',
      rule: 'I = أنا　 |　 We = نحن',
      examples: [['I am ready.', 'أنا مستعد.'], ['We are friends.', 'نحن أصدقاء.']],
      note: 'يُكتب الضمير I دائمًا بحرف كبير، حتى لو جاء في وسط الجملة.'
    },
    {
      title: 'عندما أخاطب شخصًا',
      body: 'نستخدم You مع الشخص الذي نتحدث إليه. وتصلح You لمخاطبة شخص واحد أو مجموعة؛ فلا تتغير صيغة الضمير.',
      rule: 'You = أنتَ / أنتِ / أنتم',
      examples: [['You are my friend.', 'أنت صديقي.'], ['You are good students.', 'أنتم طلاب جيدون.']],
      note: 'السياق هو الذي يوضح هل نخاطب شخصًا واحدًا أم أكثر.'
    },
    {
      title: 'عندما أتحدث عن شخص',
      body: 'إذا تحدثنا عن شخص آخر، نستخدم He للمذكر وShe للمؤنث. وكلاهما يشير إلى شخص واحد.',
      rule: 'He = هو　 |　 She = هي',
      examples: [['Ali is a teacher. He is kind.', 'علي معلم. هو لطيف.'], ['Sara is happy. She is smiling.', 'سارة سعيدة. هي تبتسم.']],
      note: 'نختار He أو She بحسب الشخص الذي نتحدث عنه، لا بحسب المتكلم.'
    },
    {
      title: 'عندما أتحدث عن شيء أو حيوان',
      body: 'نستخدم It بدل اسم مفرد لغير الإنسان، مثل شيء أو حيوان أو حالة الطقس.',
      rule: 'It = هو / هي لغير الإنسان',
      examples: [['The book is new. It is new.', 'الكتاب جديد. هو جديد.'], ['The cat is small. It is small.', 'القطة صغيرة. هي صغيرة.']],
      note: 'نستخدم It مع الحيوان عندما لا نحدد جنسه أو لا نريد التركيز عليه.'
    },
    {
      title: 'عندما أتحدث عن أكثر من واحد',
      body: 'نستخدم They عندما نتحدث عن شخصين أو أكثر، أو عن أشياء جمع.',
      rule: 'They = هم / هن / هي (للجمع)',
      examples: [['The boys are here. They are here.', 'الأولاد هنا. هم هنا.'], ['The books are new. They are new.', 'الكتب جديدة. هي جديدة.']],
      note: 'They للجمع، أما He وShe وIt فتُستخدم للمفرد.'
    },
    {
      title: 'أين يأتي الضمير في الجملة؟',
      body: 'عندما يكون الضمير هو الفاعل، يأتي غالبًا قبل الفعل. فهو يوضح لنا من الذي يقوم بالفعل أو من نتحدث عنه.',
      rule: 'Subject + Verb + ...',
      examples: [['She reads a book.', 'هي تقرأ كتابًا.'], ['They play football.', 'هم يلعبون كرة القدم.'], ['I like tea.', 'أنا أحب الشاي.']],
      note: 'في الجملة العادية يأتي ضمير الفاعل قبل الفعل.'
    },
    {
      title: 'كيف أختار الضمير المناسب؟',
      body: 'انظر إلى الاسم أولًا: هل هو المتكلم، أم الشخص الذي تخاطبه، أم شخص أو شيء تتحدث عنه؟ ثم استبدل الاسم بالضمير المناسب.',
      rule: 'Ali → He　 |　 Sara → She　 |　 the dog → It',
      examples: [['Ali is my brother. He is tall.', 'علي أخي. هو طويل.'], ['Sara and I are friends. We are happy.', 'سارة وأنا صديقان. نحن سعيدان.'], ['The children are outside. They are playing.', 'الأطفال في الخارج. هم يلعبون.']],
      note: 'بهذه الطريقة نستخدم الضمير بدل تكرار الاسم.'
    }
  ];

  const style = document.createElement('style');
  style.id = 'cue-a1-pronoun-cards-style';
  style.textContent = `
    .gr .gr-card.cue-a1-pronoun-card { display:flex!important; flex-direction:column!important; gap:1rem!important; height:auto!important; min-height:0!important; padding:clamp(1rem,4vw,1.4rem)!important; border:1px solid var(--edge)!important; border-radius:22px!important; background:var(--surface)!important; box-shadow:var(--shadow)!important; overflow:visible!important; }
    .gr .cue-a1-pronoun-card .cue-a1-title { margin:0!important; color:var(--ink)!important; font-size:clamp(1.15rem,3.8vw,1.35rem)!important; font-weight:800!important; line-height:1.5!important; }
    .gr .cue-a1-pronoun-card .cue-a1-copy { margin:0!important; color:var(--body)!important; font-size:1rem!important; font-weight:500!important; line-height:2!important; }
    .gr .cue-a1-pronoun-card .cue-a1-rule { margin:0!important; padding:.8rem .65rem!important; border:1px solid var(--edge)!important; border-radius:15px!important; background:var(--brand-soft)!important; color:var(--brand)!important; font-family:var(--f-display)!important; font-size:clamp(1rem,3.6vw,1.2rem)!important; font-weight:800!important; line-height:1.7!important; text-align:center!important; direction:ltr!important; overflow-wrap:anywhere!important; }
    .gr .cue-a1-pronoun-card .cue-a1-example { display:grid!important; gap:.35rem!important; margin:0!important; padding:.8rem .9rem!important; border:1px solid var(--edge)!important; border-radius:15px!important; background:var(--tint)!important; }
    .gr .cue-a1-pronoun-card .cue-a1-en { margin:0!important; color:var(--ink)!important; font-family:var(--f-display)!important; font-size:1.05rem!important; font-weight:750!important; line-height:1.65!important; direction:ltr!important; text-align:left!important; }
    .gr .cue-a1-pronoun-card .cue-a1-ar { margin:0!important; color:var(--body)!important; font-size:.96rem!important; font-weight:600!important; line-height:1.8!important; text-align:right!important; }
    .gr .cue-a1-pronoun-card .cue-a1-note { margin:0!important; padding:.7rem .85rem!important; border-inline-start:4px solid var(--accent)!important; border-radius:12px!important; background:var(--tint)!important; color:var(--body)!important; font-size:.9rem!important; font-weight:500!important; line-height:1.9!important; }
  `;
  document.head.appendChild(style);

  const pane = document.getElementById('pane-home');
  let active = false;
  let scheduled = false;
  function schedule() {
    if (!active || scheduled) return;
    scheduled = true;
    setTimeout(function () { scheduled = false; render(); }, 35);
  }
  function render() {
    if (!active) return;
    const counter = pane.querySelector('.gr-count');
    const card = pane.querySelector('.gr-card');
    if (!counter || !card) return;
    const match = counter.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);
    if (!match) return;
    const number = Number(match[1]);
    const data = cards[number - 1];
    if (!data || card.dataset.cueA1PronounCard === String(number)) return;
    const examples = data.examples.map(function (item) {
      return '<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">' + item[0] + '</p><p class="cue-a1-ar" dir="rtl">' + item[1] + '</p></div>';
    }).join('');
    card.className = 'gr-card cue-a1-pronoun-card';
    card.dataset.cueA1PronounCard = String(number);
    card.innerHTML = '<h2 class="cue-a1-title">' + data.title + '</h2>' +
      '<p class="cue-a1-copy">' + data.body + '</p>' +
      '<p class="cue-a1-rule">' + data.rule + '</p>' + examples +
      '<p class="cue-a1-note"><b>تذكّر:</b> ' + data.note + '</p>';
  }

  pane.addEventListener('click', function (event) {
    const target = event.target && event.target.closest ? event.target.closest('[data-act]') : null;
    if (!target) return;
    const action = target.dataset.act;
    if (action === 'open') {
      active = target.dataset.i === '0';
      if (active) schedule();
    } else if (action === 'levels' || action === 'list') {
      active = false;
    } else if (action === 'next' || action === 'prev') {
      schedule();
    }
  });
  const observer = new MutationObserver(schedule);
  observer.observe(pane, { childList:true, subtree:true, characterData:true });
})();

/* CUE_A1_LESSON_2_CARDS_V1: structured sequence for Personal Pronoun Groups. */
(function () {
  'use strict';
  const pane = document.getElementById('pane-home');
  if (!pane) return;
  const cards = [
    { title:'لماذا نقسم الضمائر؟', body:'بعد أن تعرفنا إلى الضمائر الشخصية، سنرتبها في مجموعات. يساعدنا هذا التقسيم على معرفة الضمير المناسب، وسيساعدنا لاحقًا في اختيار الفعل المساعد.', rule:'3 مجموعات رئيسية', examples:[['I / He / She / It / You / We / They','الضمائر الشخصية السبعة']], note:'سنصنف الضمائر بحسب طريقة استخدامها في هذا الدرس.' },
    { title:'المجموعة الأولى: المتكلم', body:'المتكلم هو الشخص الذي يتحدث. في هذا التقسيم نضع I وحده؛ لأنه يشير إلى المتكلم عندما يتحدث عن نفسه.', rule:'I = أنا', examples:[['I am a student.','أنا طالب.'],['I like English.','أنا أحب الإنجليزية.']], note:'هذه المجموعة تضم ضميرًا واحدًا فقط: I.' },
    { title:'المجموعة الثانية: المفرد الغائب', body:'الغائب هو شخص أو شيء نتحدث عنه، وليس الشخص الذي نخاطبه. وتضم هذه المجموعة ثلاثة ضمائر للمفرد: للمذكر، وللمؤنث، ولغير الإنسان.', rule:'He = هو　 |　 She = هي　 |　 It = لغير الإنسان', examples:[['He is Ali.','هو علي.'],['She is Sara.','هي سارة.'],['It is a book.','إنه كتاب.']], note:'هذه المجموعة مخصصة للمفرد الغائب.' },
    { title:'المجموعة الثالثة: ضمائر الجمع', body:'تضم هذه المجموعة You وWe وThey وفق تصنيف الدرس. نستخدم We عندما نضم أنفسنا إلى المجموعة، وThey عندما نتحدث عن مجموعة غائبة.', rule:'You　 |　 We　 |　 They', examples:[['You are students.','أنتم طلاب.'],['We are friends.','نحن أصدقاء.'],['They are here.','هم هنا.']], note:'You قد يخاطب شخصًا واحدًا أو أكثر، لكنه موضوع هنا ضمن هذه المجموعة التعليمية.' },
    { title:'افهم الفرق بين المجموعات', body:'اسأل نفسك: هل أتحدث عن نفسي؟ أم عن شخص أو شيء غائب؟ أم عن مجموعة؟ الإجابة تساعدك على تحديد المجموعة بسرعة.', rule:'I → المتكلم　 |　 He / She / It → المفرد الغائب　 |　 You / We / They → المجموعة الثالثة', examples:[['I am ready.','أنا مستعد.'],['She is kind.','هي لطيفة.'],['They are happy.','هم سعداء.']], note:'لا تخلط بين المتكلم والغائب: I للمتكلم، أما He وShe وIt فلما نتحدث عنه.' },
    { title:'مراجعة المجموعات الثلاث', body:'راجع أسماء المجموعات والضمائر التي تنتمي إلى كل واحدة قبل الانتقال إلى الدرس التالي.', rule:'1) I　　2) He / She / It　　3) You / We / They', examples:[['I → المتكلم','I = أنا'],['He / She / It → المفرد الغائب','هو / هي / لغير الإنسان'],['You / We / They → المجموعة الثالثة','أنت / نحن / هم']], note:'احفظ المجموعات بهذا الترتيب؛ سنستخدمها في درس am وis وare.' }
  ];
  let active = false, queued = false;
  function schedule(){ if(!active||queued)return; queued=true; setTimeout(function(){queued=false;render();},35); }
  function render(){
    if(!active)return;
    const count=pane.querySelector('.gr-count'), card=pane.querySelector('.gr-card');
    if(!count||!card)return;
    const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);
    if(!m)return;
    const n=Number(m[1]), d=cards[n-1];
    if(!d||card.dataset.cueA1Lesson2===String(n))return;
    const examples=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');
    card.className='gr-card cue-a1-pronoun-card';
    card.dataset.cueA1Lesson2=String(n);
    card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule">'+d.rule+'</p>'+examples+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';
  }
  pane.addEventListener('click',function(e){
    const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;
    const a=t.dataset.act;
    if(a==='open'){active=t.dataset.i==='1';if(active)schedule();}
    else if(a==='levels'||a==='list')active=false;
    else if(a==='next'||a==='prev')schedule();
  });
  new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_3_CARDS_V1: am / is / are, built as a connected learning sequence. */
(function () {
  'use strict';
  const pane=document.getElementById('pane-home'); if(!pane)return;
  const cards=[
    {title:'ما الأفعال المساعدة am وis وare؟',body:'نستخدم am وis وare مع الضمائر لتكوين جملة صحيحة. ويتغير الفعل المساعد بحسب الضمير الذي يأتي قبله.',rule:'Subject + am / is / are',examples:[['I am ready.','أنا مستعد.'],['She is kind.','هي لطيفة.'],['They are here.','هم هنا.']],note:'لا نختَر الفعل عشوائيًا؛ الضمير هو الذي يحدد الفعل المساعد.'},
    {title:'الفعل am مع I',body:'يأتي الفعل المساعد am مع الضمير I فقط. لا نستخدم am مع He أو She أو أي ضمير آخر.',rule:'I + am',examples:[['I am happy.','أنا سعيد.'],['I am a student.','أنا طالب.']],note:'احفظ هذه العلاقة: I يأتي معه am.'},
    {title:'الفعل is مع المفرد الغائب',body:'نستخدم is مع He وShe وIt؛ أي عندما نتحدث عن شخص واحد أو شيء واحد غائب.',rule:'He / She / It + is',examples:[['He is tall.','هو طويل.'],['She is a teacher.','هي معلمة.'],['It is cold.','الجو بارد.']],note:'كل ضمير من هذه الضمائر يأتي معه is.'},
    {title:'الفعل are مع المجموعة الثالثة',body:'نستخدم are مع You وWe وThey. ويظل are نفسه سواء خاطبنا شخصًا واحدًا بـYou أو مجموعة.',rule:'You / We / They + are',examples:[['You are welcome.','أنت مرحب بك.'],['We are friends.','نحن أصدقاء.'],['They are busy.','هم مشغولون.']],note:'احفظ أن You وWe وThey تأتي معها are.'},
    {title:'جدول اختيار الفعل المساعد',body:'هذا ملخص العلاقات الثلاث. ابدأ بالضمير، ثم اختر الفعل المساعد الموجود أمامه.',rule:'I → am\nHe / She / It → is\nYou / We / They → are',examples:[['I am','أنا'],['She is','هي'],['We are','نحن']],note:'إذا حفظت هذا الجدول، فستتمكن من اختيار الفعل المساعد في الجمل البسيطة.'},
    {title:'اختصارات الأفعال المساعدة',body:'في الكتابة والمحادثة نستخدم كثيرًا اختصارات am وis وare. علامة الفاصلة العليا (’) تحل محل الحرف المحذوف.',rule:"I'm　 He's　 She's　 It's\nYou're　 We're　 They're",examples:[['I am → I’m','أنا'],['He is → He’s','هو'],['They are → They’re','هم']],note:'الاختصار لا يغير المعنى؛ إنه طريقة أقصر لكتابة الصيغة نفسها.'},
    {title:'كيف أختار الصيغة في جملة؟',body:'حدد الضمير أولًا، ثم أضف الفعل المساعد الصحيح، وبعده أكمل الجملة بكلمة أو وصف مناسب.',rule:'Pronoun + correct be verb + rest',examples:[['I am tired.','أنا متعب.'],['The room is clean.','الغرفة نظيفة.'],['The children are happy.','الأطفال سعداء.']],note:'انتبه إلى أن الاسم يمكن أن يحل محل الضمير: The room مفرد، لذلك نستخدم is.'},
    {title:'أخطاء شائعة يجب تجنبها',body:'لا تحذف الفعل المساعد من الجملة الإنجليزية، ولا تضع فعلًا مساعدًا لا يناسب الضمير.',rule:'I am ✓　 |　 He is ✓　 |　 They are ✓',examples:[['I am ready. ✓','أنا مستعد.'],['He are ready. ✗','الصحيح: He is ready.'],['They is ready. ✗','الصحيح: They are ready.']],note:'راجع الضمير قبل كتابة am أو is أو are.'},
    {title:'مراجعة الدرس',body:'أكمل القاعدة في ذهنك: I يأتي معه am، وHe وShe وIt تأتي معها is، وYou وWe وThey تأتي معها are.',rule:'I am　 |　 He / She / It is　 |　 You / We / They are',examples:[['I’m fine.','أنا بخير.'],['She’s here.','هي هنا.'],['We’re ready.','نحن مستعدون.']],note:'أصبحت الآن جاهزًا للدرس التالي: إضافة كلمة بعد am أو is أو are.'}
  ];
  let active=false,queued=false;
  function schedule(){if(!active||queued)return;queued=true;setTimeout(function(){queued=false;render();},35);}
  function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=Number(m[1]),d=cards[n-1];if(!d||card.dataset.cueA1Lesson3===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson3=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
  pane.addEventListener('click',function(e){const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='2';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
  new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_4_CARDS_V1: adding a word after am / is / are. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'كيف نبني جملة كاملة؟',body:'بعد اختيار الضمير والفعل المساعد، يمكننا إضافة كلمة تكمل المعنى؛ مثل وصف أو اسم. لا نترك الفعل المساعد خارج الجملة الإنجليزية.',rule:'Subject + am / is / are + word',examples:[['I am fine.','أنا بخير.'],['She is kind.','هي لطيفة.'],['They are students.','هم طلاب.']],note:'تتكون الجملة هنا من ضمير، ثم فعل مساعد، ثم كلمة تكمل المعنى.'},
{title:'مع I نستخدم am ثم الكلمة',body:'عندما تبدأ الجملة بـI، نضع am بعدها، ثم نضيف الكلمة التي نريد قولها.',rule:'I am + word',examples:[['I am fine.','أنا بخير.'],['I am happy.','أنا سعيد.'],['I am a teacher.','أنا معلم.']],note:'لا نحذف am في الإنجليزية، حتى لو لم نترجمها بكلمة مستقلة في العربية.'},
{title:'مع He وShe وIt نستخدم is',body:'إذا كان الضمير He أو She أو It، نضع is بعده، ثم نضيف الكلمة المناسبة.',rule:'He / She / It + is + word',examples:[['He is fine.','هو بخير.'],['She is tall.','هي طويلة.'],['It is hot.','الجو حار.']],note:'الفعل المساعد is يأتي بعد الضمير مباشرة.'},
{title:'مع You وWe وThey نستخدم are',body:'إذا بدأنا بـYou أو We أو They، نستخدم are ثم نضيف الكلمة التي تكمل الجملة.',rule:'You / We / They + are + word',examples:[['You are welcome.','أنت مرحب بك.'],['We are hungry.','نحن جائعون.'],['They are ready.','هم مستعدون.']],note:'تذكر أن are تأتي مع الضمائر الثلاثة في هذه المجموعة.'},
{title:'لماذا لا تظهر كلمة «أكون» في الترجمة؟',body:'في العربية نقول غالبًا «أنا بخير» بدل «أنا أكون بخير». لكن الإنجليزية تحتاج إلى الفعل المساعد في هذه الجملة.',rule:'I am fine. ≠ I fine.',examples:[['I am fine.','أنا بخير.'],['He is ready.','هو مستعد.'],['We are here.','نحن هنا.']],note:'قد لا نترجم am أو is أو are بكلمة منفصلة، لكن يجب كتابتها في الإنجليزية.'},
{title:'انتبه: حذف الفعل المساعد خطأ',body:'لا تكتب الضمير ثم الكلمة مباشرة في هذا النوع من الجمل. يجب أن تضع الفعل المساعد المناسب بينهما.',rule:'I am fine. ✓\nI fine. ✗',examples:[['She is happy. ✓','هي سعيدة.'],['She happy. ✗','هذه صياغة غير صحيحة.'],['They are busy. ✓','هم مشغولون.']],note:'راجع وجود am أو is أو are قبل الكلمة التي تكمل الجملة.'},
{title:'طبّق القاعدة على جمل جديدة',body:'ابدأ بتحديد الضمير، واختر الفعل المساعد، ثم أضف وصفًا أو اسمًا. بهذه الخطوات تستطيع تكوين جمل كثيرة.',rule:'Pronoun → be verb → word',examples:[['I am a student.','أنا طالب.'],['The room is clean.','الغرفة نظيفة.'],['My friends are funny.','أصدقائي مرحون.']],note:'إذا كان الفاعل اسمًا مفردًا مثل The room نستخدم is، وإذا كان جمعًا مثل My friends نستخدم are.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson4===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson4=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='3';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_5_CARDS_V1: guided adjective practice for all seven subject pronouns. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'كيف نضيف وصفًا إلى الجملة؟',body:'تدرّب الآن على استخدام الضمير مع الفعل المساعد ثم صفة تصف الشخص أو الشيء. تذكّر أن الفعل المساعد يتغير بحسب الضمير.',rule:'Pronoun + am / is / are + adjective',examples:[['I am hungry.','أنا جائع.'],['He is tall.','هو طويل.'],['We are happy.','نحن سعداء.']],note:'الصفة تأتي بعد الفعل المساعد في أمثلة هذا الدرس.'},
{title:'تدريب مع I am',body:'مع I نستخدم am، ثم نختار صفة مناسبة. يمكن أن نصف شعورنا أو حالتنا.',rule:'I am + adjective',examples:[['I am hungry.','أنا جائع.'],['I am tired.','أنا متعب.'],['I am ready.','أنا مستعد.'],['I am happy.','أنا سعيد.']],note:'لا تقل I is أو I are؛ الصيغة الصحيحة هي I am.'},
{title:'تدريب مع He is',body:'نستخدم He is عندما نصف شخصًا مذكرًا واحدًا. اختر صفة تناسب المعنى.',rule:'He is + adjective',examples:[['He is tall.','هو طويل.'],['He is strong.','هو قوي.'],['He is smart.','هو ذكي.'],['He is busy.','هو مشغول.']],note:'He مفرد مذكر، لذلك يأتي معه is.'},
{title:'تدريب مع She is',body:'نستخدم She is عندما نصف شخصًا مؤنثًا واحدًا. انتبه إلى أن ترجمة الصفة العربية تتغير لتناسب المؤنث.',rule:'She is + adjective',examples:[['She is beautiful.','هي جميلة.'],['She is kind.','هي طيبة.'],['She is smart.','هي ذكية.'],['She is happy.','هي سعيدة.']],note:'في الإنجليزية لا تتغير الصفة هنا بسبب التأنيث، لكن ترجمتها العربية قد تتغير.'},
{title:'تدريب مع It is',body:'نستخدم It is لوصف شيء أو حيوان أو حالة الطقس عندما نتحدث عنها بصيغة المفرد غير الإنسان.',rule:'It is + adjective',examples:[['It is big.','هو كبير.'],['It is small.','هو صغير.'],['It is cold.','الجو بارد.'],['It is new.','إنه جديد.']],note:'اختر ترجمة عربية تناسب الشيء أو السياق الذي تتحدث عنه.'},
{title:'تدريب مع You are',body:'نستخدم You are عند مخاطبة شخص أو مجموعة. في هذا التدريب نضيف صفة بعد are.',rule:'You are + adjective',examples:[['You are ready.','أنت مستعد.'],['You are brave.','أنت شجاع.'],['You are nice.','أنت لطيف.']],note:'You قد تعني أنت أو أنتم، والسياق يحدد المقصود.'},
{title:'تدريب مع We are وThey are',body:'نستخدم We are عندما نتحدث عن أنفسنا مع آخرين، وThey are عندما نتحدث عن مجموعة أخرى.',rule:'We are / They are + adjective',examples:[['We are happy.','نحن سعداء.'],['We are busy.','نحن مشغولون.'],['They are tall.','هم طوال.'],['They are friendly.','هم ودودون.']],note:'كلا الضميرين يأتي معه are، لكن معنى الضمير يختلف.'},
{title:'كوّن جملة من ثلاثة أجزاء',body:'اختر الضمير أولًا، ثم الفعل المساعد الصحيح، ثم الصفة. لا تبدأ بالصفة ولا تحذف الفعل المساعد.',rule:'I → am　 |　 He / She / It → is\nYou / We / They → are',examples:[['I am sleepy.','أنا نعسان.'],['She is busy.','هي مشغولة.'],['They are tired.','هم متعبون.']],note:'عند تغيير الضمير، افحص الفعل المساعد من جديد قبل إكمال الجملة.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson5===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson5=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='4';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_6_CARDS_V1: articles a, an and the. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'ما أدوات a وan وthe؟',body:'تأتي هذه الكلمات قبل الأسماء. نستخدم a وan عندما نتحدث عن اسم نكرة، ونستخدم the عندما نتحدث عن اسم معروف أو محدد.',rule:'a / an = نكرة\nthe = معرفة',examples:[['a book','كتاب'],['an apple','تفاحة'],['the book','الكتاب']],note:'ابدأ بتحديد: هل الاسم نكرة أم معرفة؟ ثم اختر الأداة.'},
{title:'متى نستخدم an؟',body:'نستخدم an قبل الاسم المفرد النكرة الذي يبدأ بحرف علة. حروف العلة في هذا المستوى هي خمسة أحرف.',rule:'an + a / e / i / o / u',examples:[['an apple','تفاحة'],['an egg','بيضة'],['an idea','فكرة'],['an umbrella','مظلة']],note:'انظر إلى أول حرف مكتوب في الاسم عند تطبيق قاعدة هذا الدرس.'},
{title:'أمثلة إضافية على an',body:'إذا بدأ الاسم المفرد النكرة بحرف علة، نضع an قبله. انتبه إلى أول حرف في كل مثال.',rule:'an + noun beginning with a vowel',examples:[['an orange','برتقالة'],['an office','مكتب'],['an animal','حيوان'],['an island','جزيرة']],note:'لا نضع an بعد الاسم؛ مكانها قبل الاسم مباشرة.'},
{title:'متى نستخدم a؟',body:'نستخدم a قبل الاسم المفرد النكرة الذي يبدأ بحرف ساكن، أي بحرف ليس من حروف العلة الخمسة.',rule:'a + consonant sound / letter',examples:[['a book','كتاب'],['a car','سيارة'],['a dog','كلب'],['a pen','قلم']],note:'في أمثلة هذا الدرس نركز على الحرف الأول المكتوب.'},
{title:'أمثلة إضافية على a',body:'تظهر الأداة a قبل أسماء كثيرة تبدأ بحرف ساكن. الحرف y يُعامل هنا بوصفه حرفًا ساكنًا.',rule:'a + b / c / d / f / g ...',examples:[['a house','بيت'],['a window','نافذة'],['a teacher','معلم'],['a year','سنة']],note:'نقول a year لأن كلمة year تبدأ بحرف y.'},
{title:'ما وظيفة the؟',body:'نستخدم the عندما يكون الاسم معرفة أو محددًا. تقابلها غالبًا «الـ» التعريف في العربية.',rule:'the + definite noun',examples:[['the book','الكتاب'],['the car','السيارة'],['the apple','التفاحة'],['the sun','الشمس']],note:'تبقى the كما هي، سواء بدأ الاسم بحرف علة أم بحرف ساكن.'},
{title:'الفرق بين a وan وthe',body:'a وan أداتا تنكير ولا تقابلهما كلمة مستقلة غالبًا في العربية. أما the فتدل على التعريف وتُترجم غالبًا بـ«الـ».',rule:'a book = كتاب\nan apple = تفاحة\nthe book = الكتاب',examples:[['a car','سيارة'],['the car','السيارة'],['an egg','بيضة'],['the egg','البيضة']],note:'تغير الأداة قد يغير المعنى من شيء غير محدد إلى شيء محدد.'},
{title:'the لا تتغير مع الحرف الأول',body:'على عكس a وan، لا نختار the بحسب أول حرف في الاسم. نستخدم the قبل الاسم المعروف سواء بدأ بحرف علة أم ساكن.',rule:'the + vowel / consonant',examples:[['the apple','التفاحة'],['the egg','البيضة'],['the book','الكتاب'],['the car','السيارة']],note:'لا تكتب an apple إذا كنت تقصد تفاحة محددة سبق الحديث عنها؛ استخدم the apple.'},
{title:'هل نستخدم a وan مع الجمع؟',body:'لا نستخدم a أو an قبل الاسم الجمع؛ فهما تأتيان مع الاسم المفرد المعدود. أما the فيمكن أن تأتي مع المفرد أو الجمع.',rule:'a book ✓　 |　 a books ✗\nthe books ✓',examples:[['books','كتب'],['apples','تفاحات'],['the books','الكتب'],['the apples','التفاحات']],note:'احذف a أو an قبل الاسم الجمع، لكن يمكنك استخدام the إذا كان الجمع معروفًا أو محددًا.'},
{title:'ملخص اختيار الأداة',body:'حدد أولًا إن كان الاسم نكرة أو معرفة. إذا كان نكرة ومفردًا، اختر a أو an بحسب الحرف الأول. وإذا كان معرفة، استخدم the.',rule:'a → مفرد نكرة + حرف ساكن\nan → مفرد نكرة + حرف علة\nthe → معرفة، مفرد أو جمع',examples:[['a table','طاولة'],['an orange','برتقالة'],['the table','الطاولة'],['the tables','الطاولات']],note:'هذه هي الخريطة الأساسية للأدوات الثلاث في هذا الدرس.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson6===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson6=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='5';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_7_CARDS_V1: adjectives with articles and nouns. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'ما الصفة؟',body:'الصفة كلمة تصف الاسم وتخبرنا كيف يكون الشخص أو الشيء؛ مثل كبير أو صغير أو جديد أو أحمر.',rule:'adjective = صفة',examples:[['big','كبير'],['small','صغير'],['new','جديد'],['red','أحمر']],note:'الصفة تضيف معلومة عن الاسم الذي تصفه.'},
{title:'أين تأتي الصفة في الإنجليزية؟',body:'في الإنجليزية تأتي الصفة قبل الاسم الذي تصفه. وهذا يختلف عن الترتيب الشائع في العربية، حيث تأتي الصفة بعد الاسم.',rule:'Adjective + Noun',examples:[['red car','سيارة حمراء'],['big house','بيت كبير'],['new book','كتاب جديد'],['small dog','كلب صغير']],note:'تذكر: الإنجليزية تبدأ بالصفة ثم الاسم، أما العربية فتقول الاسم ثم الصفة.'},
{title:'لا تضع الصفة بعد الاسم',body:'إذا أردت وصف اسم، فلا تضع الصفة بعده في هذا التركيب. قدّم الصفة على الاسم.',rule:'red car ✓　 |　 car red ✗',examples:[['big house ✓','بيت كبير'],['house big ✗','ترتيب غير صحيح'],['new book ✓','كتاب جديد']],note:'الترتيب الصحيح هو الصفة أولًا ثم الاسم.'},
{title:'الصفة لا تأخذ s في الجمع',body:'عندما يصبح الاسم جمعًا، تبقى الصفة في الإنجليزية كما هي. نضيف علامة الجمع إلى الاسم، لا إلى الصفة.',rule:'adjective + plural noun',examples:[['a big house','بيت كبير'],['big houses','بيوت كبيرة'],['red cars','سيارات حمراء']],note:'لا تضف s إلى الصفة لمجرد أن الاسم بعدها جمع.'},
{title:'خطأ شائع: جمع الصفة',body:'لا تكتب الصفة بصيغة الجمع في الإنجليزية. اجعلها كما هي، واجمع الاسم فقط.',rule:'red cars ✓　 |　 reds cars ✗',examples:[['big houses ✓','بيوت كبيرة'],['bigs houses ✗','خطأ'],['new books ✓','كتب جديدة']],note:'الصفة لا تتغير مع المفرد أو الجمع في هذه القاعدة.'},
{title:'ترتيب الأداة والصفة والاسم',body:'عندما نستخدم أداة مع صفة واسم، تأتي الأداة أولًا، ثم الصفة، ثم الاسم.',rule:'a / an / the + Adjective + Noun',examples:[['a big house','بيت كبير'],['the big house','البيت الكبير'],['a red car','سيارة حمراء']],note:'لا تضع الأداة بين الصفة والاسم.'},
{title:'متى نستخدم a مع الصفة؟',body:'إذا كانت الصفة هي أول كلمة بعد الأداة وتبدأ بحرف ساكن، نستخدم a، حتى لو بدأ الاسم بحرف علة.',rule:'a + adjective beginning with a consonant',examples:[['a red apple','تفاحة حمراء'],['a big egg','بيضة كبيرة'],['a small orange','برتقالة صغيرة']],note:'انظر إلى أول حرف في الصفة، لا إلى أول حرف في الاسم.'},
{title:'متى نستخدم an مع الصفة؟',body:'إذا كانت الصفة هي أول كلمة بعد الأداة وتبدأ بحرف علة، نستخدم an، حتى لو بدأ الاسم بحرف ساكن.',rule:'an + adjective beginning with a vowel',examples:[['an old house','بيت قديم'],['an empty bag','حقيبة فارغة'],['an easy question','سؤال سهل']],note:'في هذا التركيب، الاختيار يتبع الصفة لأنها تأتي مباشرة بعد الأداة.'},
{title:'قارن: الأداة تتبع الصفة',body:'قد تتغير الأداة عندما نضيف صفة؛ لأن أول كلمة بعد الأداة أصبحت الصفة بدل الاسم.',rule:'a car → an old car\nan apple → a red apple',examples:[['a car','سيارة'],['an old car','سيارة قديمة'],['an apple','تفاحة'],['a red apple','تفاحة حمراء']],note:'لا تعتمد على أول حرف في الاسم وحده؛ افحص أول كلمة بعد الأداة.'},
{title:'استخدام the مع الصفة',body:'نستخدم the قبل الصفة والاسم عندما نتحدث عن شيء معروف أو محدد. ولا تتغير the بحسب أول حرف في الصفة.',rule:'the + adjective + noun',examples:[['the red car','السيارة الحمراء'],['the big house','البيت الكبير'],['the old book','الكتاب القديم']],note:'في العربية قد تظهر «الـ» في الاسم والصفة، لكن the تأتي مرة واحدة قبل الصفة.'},
{title:'الأدوات مع الاسم الجمع',body:'لا نستخدم a أو an قبل الاسم الجمع. ويمكن استخدام the قبل الصفة والاسم الجمع إذا كانت المجموعة محددة.',rule:'big houses ✓　 |　 the big houses ✓\na big houses ✗',examples:[['red cars','سيارات حمراء'],['the red cars','السيارات الحمراء'],['a red car','سيارة حمراء']],note:'a وan للمفرد المعدود، أما the فتصلح للمفرد والجمع.'},
{title:'ملخص ترتيب الكلمات',body:'رتب الكلمات بهذه الطريقة: الأداة، ثم الصفة، ثم الاسم. اختر a أو an بحسب بداية الصفة، واستخدم the للتعريف.',rule:'Article + Adjective + Noun',examples:[['a small dog','كلب صغير'],['an old book','كتاب قديم'],['the new books','الكتب الجديدة']],note:'تأكد من ثلاثة أمور: الأداة المناسبة، والصفة قبل الاسم، وعدم جمع الصفة.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson7===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson7=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='6';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_8_CARDS_V1: sentence-building sequence from pronoun to full noun phrase. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'كيف تتطور الجملة خطوةً خطوة؟',body:'في هذا الدرس سنبني جملة تدريجيًا: نبدأ بالضمير، ثم الفعل المساعد، ثم الاسم، وبعد ذلك نضيف الصفة أو نستخدم أداة التعريف.',rule:'Pronoun → be verb → article → adjective → noun',examples:[['I','أنا'],['I am','أنا أكون'],['I am a teacher.','أنا معلم.'],['I am a smart teacher.','أنا معلم ذكي.']],note:'كل خطوة تضيف جزءًا جديدًا إلى الجملة، مع المحافظة على ترتيب الكلمات.'},
{title:'نبني الجملة مع I',body:'نبدأ بالضمير I، ثم نضيف am. بعد ذلك نضع أداة تنكير قبل الاسم المفرد، ويمكننا إضافة صفة قبل الاسم.',rule:'I + am + a + adjective + noun',examples:[['I am.','أنا أكون.'],['I am a teacher.','أنا معلم.'],['I am the teacher.','أنا المعلم.'],['I am a smart teacher.','أنا معلم ذكي.'],['I am the smart teacher.','أنا المعلم الذكي.']],note:'smart تبدأ بحرف ساكن، لذلك نستخدم a قبلها.'},
{title:'نبني الجملة مع He',body:'مع He نستخدم is. ثم نضيف أداة واسمًا مفردًا، ويمكننا تقديم صفة قبل الاسم.',rule:'He + is + a + adjective + noun',examples:[['He is a doctor.','هو طبيب.'],['He is the doctor.','هو الطبيب.'],['He is a kind doctor.','هو طبيب لطيف.'],['He is the kind doctor.','هو الطبيب اللطيف.']],note:'He يأتي معه is، وkind تبدأ بحرف ساكن فتأتي بعدها a.'},
{title:'نبني الجملة مع She',body:'مع She نستخدم is أيضًا. في المثال التالي يبدأ الاسم engineer بحرف علة، لكن عند إضافة الصفة smart تصبح هي أول كلمة بعد الأداة.',rule:'She + is + an / a + adjective + noun',examples:[['She is an engineer.','هي مهندسة.'],['She is the engineer.','هي المهندسة.'],['She is a smart engineer.','هي مهندسة ذكية.'],['She is the smart engineer.','هي المهندسة الذكية.']],note:'من دون صفة نقول an engineer، ومع smart نقول a smart engineer لأن الأداة تتبع الصفة.'},
{title:'نبني الجملة مع It',body:'نستخدم is مع It. وعندما نضيف الصفة old، نختار an لأن old تبدأ بحرف علة.',rule:'It + is + a / an + adjective + noun',examples:[['It is a car.','إنها سيارة.'],['It is the car.','إنها السيارة.'],['It is an old car.','إنها سيارة قديمة.'],['It is the old car.','إنها السيارة القديمة.']],note:'الأداة تتبع أول كلمة بعدها: a car، لكن an old car.'},
{title:'نبني الجملة مع You',body:'نستخدم are مع You حتى عندما نخاطب شخصًا واحدًا. ثم نضيف الاسم والصفة بالترتيب نفسه.',rule:'You + are + a + adjective + noun',examples:[['You are a student.','أنت طالب.'],['You are the student.','أنت الطالب.'],['You are a good student.','أنت طالب جيد.'],['You are the good student.','أنت الطالب الجيد.']],note:'good تبدأ بحرف ساكن، لذلك نستخدم a.'},
{title:'نبني الجملة مع We وThey',body:'مع We وThey نستخدم are. والأسماء في المثالين جمع، لذلك لا نضع a أو an قبلها، وتبقى الصفة كما هي.',rule:'We / They + are + adjective + plural noun',examples:[['We are teachers.','نحن معلمون.'],['We are smart teachers.','نحن معلمون أذكياء.'],['They are students.','هم طلاب.'],['They are good students.','هم طلاب جيدون.'],['They are the good students.','هم الطلاب الجيدون.']],note:'لا تستخدم a أو an مع teachers أو students؛ فهما اسمان جمع.'},
{title:'ملخص بناء الجملة',body:'راجع ترتيب الأجزاء: الضمير، ثم الفعل المساعد المناسب، ثم الأداة عند الحاجة، ثم الصفة، ثم الاسم. لا تجمع الصفة ولا تستخدم a أو an مع الجمع.',rule:'Pronoun + am / is / are + Article + Adjective + Noun',examples:[['I am a smart teacher.','أنا معلم ذكي.'],['She is a smart engineer.','هي مهندسة ذكية.'],['It is an old car.','إنها سيارة قديمة.'],['They are good students.','هم طلاب جيدون.']],note:'اختر الفعل بحسب الضمير، والأداة بحسب أول كلمة بعدها، وتذكر أن the تصلح مع المفرد والجمع.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson8===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson8=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='7';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_9_CARDS_V1: plural nouns, countable and uncountable nouns. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'كيف نحول الاسم المفرد إلى جمع؟',body:'الاسم المفرد يدل على واحد، أما الجمع فيدل على اثنين أو أكثر. في كثير من الأسماء نضيف s إلى نهاية الاسم.',rule:'singular noun + s = plural noun',examples:[['book → books','كتاب → كتب'],['car → cars','سيارة → سيارات'],['student → students','طالب → طلاب'],['pen → pens','قلم → أقلام']],note:'هذه هي القاعدة العامة، لكن بعض النهايات تحتاج إلى es.'},
{title:'متى نضيف es؟',body:'إذا انتهى الاسم بأحد هذه الأصوات أو الحروف، نضيف es بدل s وحدها لتسهيل النطق.',rule:'s / x / z / ch / sh + es',examples:[['bus → buses','حافلة → حافلات'],['box → boxes','صندوق → صناديق'],['watch → watches','ساعة → ساعات'],['dish → dishes','صحن → صحون'],['glass → glasses','كوب → أكواب']],note:'لاحظ أن النهاية es تُضاف إلى الاسم كله.'},
{title:'أمثلة على الأسماء التي تأخذ s',body:'تُستخدم قاعدة s مع أسماء الأشخاص والأشياء والوظائف التي لا تنتهي بالنهايات الخاصة بقاعدة es.',rule:'noun + s',examples:[['girl → girls','بنت → بنات'],['friend → friends','صديق → أصدقاء'],['doctor → doctors','طبيب → أطباء'],['apple → apples','تفاحة → تفاحات'],['table → tables','طاولة → طاولات']],note:'أضف s إلى الاسم، ولا تضفها إلى الصفة التي تصفه.'},
{title:'ما الاسم غير المعدود؟',body:'بعض الأسماء لا نعدها عادةً وحدات منفصلة، مثل الماء والهواء والحليب والأرز والخبز. تبقى هذه الكلمات كما هي ولا نجمعها بإضافة s أو es.',rule:'water / air / milk / rice / bread',examples:[['water','ماء'],['milk','حليب'],['rice','أرز'],['bread','خبز']],note:'لا تقل waters أو milks في هذا المعنى الأساسي، ولا تستخدم a أو an مباشرة مع هذه الأسماء.'},
{title:'كيف نعدّ الأشياء غير المعدودة؟',body:'يمكننا عدّ الوعاء أو الوحدة التي تحتوي على الشيء، ثم نستخدم of قبل الاسم غير المعدود. نجمع الوحدة، ونترك الاسم غير المعدود كما هو.',rule:'number + plural unit + of + uncountable noun',examples:[['a glass of water','كوب ماء'],['two glasses of water','كوبان من الماء'],['three cups of milk','ثلاثة أكواب من الحليب'],['four bottles of water','أربع زجاجات ماء'],['two pieces of bread','قطعتان من الخبز']],note:'glass تصبح glasses، لكن water تبقى water.'},
{title:'مراجعة قواعد الجمع',body:'اجمع الاسم المعدود بإضافة s في الحالة العامة، أو es إذا انتهى بالنهايات المحددة. أما الاسم غير المعدود فيبقى كما هو، ويمكن عد وحداته.',rule:'book → books\nbox → boxes\nwater → water\nglass of water → glasses of water',examples:[['one book → two books','كتاب واحد → كتابان'],['one bus → two buses','حافلة واحدة → حافلتان'],['milk → milk','حليب → حليب'],['one bottle → two bottles','زجاجة واحدة → زجاجتان']],note:'لا تخلط بين جمع الوعاء وجمع المادة التي بداخله.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson9===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson9=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='8';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_10_CARDS_V1: pronoun changes, adjectives and uncountable nouns. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'غيّر الضمير وعدّل الفعل المساعد',body:'يمكنك إبقاء معنى الجملة وتغيير الضمير. عندها يجب أن تغيّر الفعل المساعد ليتناسب مع الضمير الجديد. وإذا أصبح الفاعل جمعًا، نحذف a ونستخدم الاسم الجمع.',rule:'I am / He is / She is / You are\nWe are / They are',examples:[['I am a teacher.','أنا معلم.'],['He is a teacher.','هو معلم.'],['She is a teacher.','هي معلمة.'],['We are teachers.','نحن معلمون.']],note:'غيّر الضمير والفعل المساعد معًا، وانتبه إلى أداة التنكير مع الجمع.'},
{title:'الصفة لا تتغير مع الجمع',body:'تبقى الصفة في الإنجليزية بالشكل نفسه مع المفرد والجمع. الذي يتغير هو الاسم، أما الصفة فلا نضيف إليها s.',rule:'good → good\ntall → tall\nhappy → happy',examples:[['He is good.','هو جيد.'],['They are good.','هم جيدون.'],['She is tall.','هي طويلة.'],['They are tall.','هم طوال.'],['We are happy.','نحن سعداء.']],note:'قد تتغير نهاية الصفة في الترجمة العربية، لكنها لا تتغير في الإنجليزية.'},
{title:'لا تستخدم a أو an قبل صفة وحدها',body:'تأتي a أو an قبل اسم مفرد معدود، وليس قبل صفة لا يتبعها اسم. إذا انتهت الجملة بالصفة، فلا نضع أداة تنكير قبلها.',rule:'I am good. ✓\nI am a good. ✗',examples:[['I am good.','أنا جيد.'],['He is tall.','هو طويل.'],['They are kind.','هم طيبون.']],note:'إذا أضفت اسمًا بعد الصفة، يمكن استخدام الأداة قبل الصفة: I am a good teacher.'},
{title:'الاسم غير المعدود لا يأخذ a أو an',body:'أسماء مثل water وair وmilk وrice وsugar وbread لا نستخدم معها a أو an مباشرة في هذا المعنى؛ لأنها أسماء غير معدودة.',rule:'water / air / milk / rice / sugar / bread',examples:[['water','ماء'],['milk','حليب'],['rice','أرز'],['bread','خبز']],note:'نكتب الاسم غير المعدود من دون أداة تنكير: I need water.'},
{title:'عدّ الوحدة بدل المادة',body:'إذا أردنا تحديد كمية من اسم غير معدود، نذكر وحدة يمكن عدّها، مثل كوب أو زجاجة أو قطعة. نستخدم a قبل الوحدة المفردة، ونجمع الوحدة عند زيادة العدد.',rule:'a glass of water\ntwo glasses of water',examples:[['a cup of milk','فنجان حليب'],['a bottle of water','زجاجة ماء'],['a piece of bread','قطعة خبز'],['two glasses of water','كوبان من الماء']],note:'نجمع glass إلى glasses، لكن كلمة water تبقى كما هي.'},
{title:'استخدام the مع الاسم غير المعدود',body:'يمكن استخدام the قبل اسم غير معدود عندما نقصد شيئًا محددًا أو معروفًا. أما a وan فلا تستخدمان مباشرة معه.',rule:'the + uncountable noun',examples:[['the water','الماء المحدد'],['the air','الهواء'],['the milk','الحليب'],['the rice','الأرز'],['cold water','ماء بارد'],['the cold water','الماء البارد']],note:'يمكن أن تأتي الصفة قبل الاسم غير المعدود، ويمكن أن نستخدم the قبل العبارة كلها.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson10===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson10=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='9';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_12_CARDS_V1: demonstratives this, that, these and those. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'ما أدوات الإشارة؟',body:'نستخدم أدوات الإشارة لنتحدث عن شخص أو شيء ونوضح هل هو قريب منا أم بعيد، وهل هو مفرد أم جمع.',rule:'this / that = مفرد\nthese / those = جمع',examples:[['This is a book.','هذا كتاب.'],['That is a house.','ذلك بيت.'],['These are books.','هذه كتب.'],['Those are houses.','تلك بيوت.']],note:'اختر الأداة بحسب العدد والمسافة.'},
{title:'This للمفرد القريب',body:'نستخدم this للإشارة إلى شخص أو شيء واحد قريب منا. وبعدها نستخدم is، ثم الاسم المفرد.',rule:'This + is + a / an + singular noun',examples:[['This is a book.','هذا كتاب.'],['This is a pen.','هذا قلم.'],['This is a car.','هذه سيارة.'],['This is an apple.','هذه تفاحة.']],note:'نترجم this إلى هذا أو هذه بحسب جنس الاسم في العربية.'},
{title:'That للمفرد البعيد',body:'نستخدم that للإشارة إلى شخص أو شيء واحد بعيد عنا. وبعدها نستخدم is، ثم الاسم المفرد.',rule:'That + is + a / an + singular noun',examples:[['That is a house.','ذلك بيت.'],['That is a bag.','تلك حقيبة.'],['That is a car.','تلك سيارة.'],['That is an egg.','تلك بيضة.']],note:'نترجم that إلى ذلك أو تلك بحسب جنس الاسم في العربية.'},
{title:'الفرق بين This وThat',body:'كلتاهما للمفرد، ويأتي بعدهما is. الفرق بينهما هو المسافة: this للقريب وthat للبعيد.',rule:'near → this\nfar → that',examples:[['This is a bag.','هذه حقيبة قريبة.'],['That is a bag.','تلك حقيبة بعيدة.'],['This is a pen.','هذا قلم قريب.'],['That is a pen.','ذلك قلم بعيد.']],note:'لا تغيّر is؛ لأن الأداتين للمفرد.'},
{title:'These للجمع القريب',body:'نستخدم these للإشارة إلى شخصين أو أشياء متعددة قريبة منا. وبعدها نستخدم are، ويأتي الاسم بصيغة الجمع دون a أو an.',rule:'These + are + plural noun',examples:[['These are books.','هذه كتب.'],['These are cars.','هذه سيارات.'],['These are apples.','هذه تفاحات.'],['These are students.','هؤلاء طلاب.']],note:'نستخدم «هؤلاء» غالبًا مع الأشخاص، و«هذه» مع الأشياء.'},
{title:'Those للجمع البعيد',body:'نستخدم those للإشارة إلى أشخاص أو أشياء متعددة بعيدة عنا. وبعدها نستخدم are، ويأتي الاسم بصيغة الجمع.',rule:'Those + are + plural noun',examples:[['Those are houses.','تلك بيوت.'],['Those are bags.','تلك حقائب.'],['Those are eggs.','تلك بيضات.'],['Those are girls.','أولئك بنات.']],note:'نستخدم «أولئك» مع الأشخاص، و«تلك» مع الأشياء.'},
{title:'الفرق بين These وThose',body:'كلتاهما للجمع، ويأتي بعدهما are. الفرق في المسافة: these للقريب وthose للبعيد.',rule:'near → these\nfar → those',examples:[['These are pens.','هذه أقلام قريبة.'],['Those are pens.','تلك أقلام بعيدة.'],['These are girls.','هؤلاء بنات قريبات.'],['Those are girls.','أولئك بنات بعيدات.']],note:'لا تستخدم is مع الجمع، ولا تضع a أو an قبل الاسم الجمع.'},
{title:'مراجعة القاعدة وتجنب الأخطاء',body:'تذكر أن this وthat للمفرد مع is، وأن these وthose للجمع مع are. نضع a أو an قبل الاسم المفرد فقط، ولا نضعهما قبل الجمع.',rule:'This / That + is + a / an + noun\nThese / Those + are + plural noun',examples:[['This is a bag. ✓','هذه حقيبة.'],['This are a bag. ✗','خطأ: استخدم is.'],['These are pens. ✓','هذه أقلام.'],['These are a pen. ✗','خطأ: اجمع الاسم واحذف a.']],note:'العدد هو الذي يحدد is أو are، والمسافة هي التي تحدد this/that أو these/those.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson12===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson12=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='11';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_13_CARDS_V1: possessive adjectives. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'ما صفات الملكية؟',body:'نستخدم صفات الملكية لنبين أن شيئًا يخص شخصًا أو شيئًا. في الإنجليزية تأتي كلمة الملكية قبل الاسم ومنفصلة عنه، بينما قد تكون في العربية لاحقة متصلة بآخر الاسم.',rule:'my / your / his / her / its / our / their',examples:[['my pen','قلمي'],['your book','كتابك'],['his car','سيارته'],['our house','بيتنا']],note:'صفة الملكية تأتي قبل الاسم مباشرة في الإنجليزية.'},
{title:'My للمتكلم I',body:'نستخدم my عندما يكون الشيء ملكًا للمتكلم، أي الشخص الذي يقول I. تأتي my قبل الاسم.',rule:'I → my',examples:[['my pen','قلمي'],['my book','كتابي'],['my bag','حقيبتي']],note:'في العربية تأتي ياء الملكية بعد الاسم، أما my فتأتي قبله.'},
{title:'Your للمخاطب You',body:'نستخدم your عندما نتحدث عن شيء يخص الشخص الذي نخاطبه. وتبقى your نفسها سواء خاطبنا شخصًا واحدًا أو أكثر.',rule:'You → your',examples:[['your pen','قلمك'],['your car','سيارتك'],['your house','بيتك']],note:'السياق يوضح هل المقصود كاف المفرد أم كاف الجمع.'},
{title:'His للضمير He',body:'نستخدم his لبيان أن الشيء يخص شخصًا مذكرًا نتحدث عنه، أي الشخص الذي نعبر عنه بالضمير He.',rule:'He → his',examples:[['his book','كتابه'],['his bag','حقيبته'],['his car','سيارته']],note:'اختر his عندما يكون صاحب الشيء هو الشخص المذكر الذي نتحدث عنه.'},
{title:'Her للضمير She',body:'نستخدم her عندما يكون الشيء ملكًا لشخص مؤنث نتحدث عنه، أي الشخص الذي نعبر عنه بالضمير She.',rule:'She → her',examples:[['her pen','قلمها'],['her house','بيتها'],['her bag','حقيبتها']],note:'Her هنا صفة ملكية تأتي قبل الاسم، وليست ضمير مفعول به في هذا الدرس.'},
{title:'Its للشيء أو الحيوان',body:'نستخدم its لبيان أن شيئًا يخص حيوانًا أو شيئًا غير إنسان. وقد نترجمها إلى ه أو ها بحسب الاسم في العربية.',rule:'It → its',examples:[['its name','اسمه / اسمها'],['its tail','ذيله / ذيلها'],['its color','لونه / لونها']],note:'انتبه: its للملكية ولا تحتوي على فاصلة عليا.'},
{title:'Our للمتكلم مع الآخرين',body:'نستخدم our عندما يكون الشيء ملكًا لنا نحن ومجموعة معنا؛ أي عندما نستخدم الضمير We.',rule:'We → our',examples:[['our house','بيتنا'],['our car','سيارتنا'],['our books','كتبنا']],note:'Our تقابل غالبًا اللاحقة نا في العربية.'},
{title:'Their للغائبين',body:'نستخدم their عندما يكون الشيء ملكًا لمجموعة من الأشخاص أو الأشياء التي نتحدث عنها، أي مع الضمير They.',rule:'They → their',examples:[['their pen','قلمهم'],['their house','بيتهم'],['their cars','سياراتهم']],note:'Their تبقى كما هي مع الاسم المفرد أو الجمع.'},
{title:'قواعد مهمة لصفات الملكية',body:'تأتي صفة الملكية قبل الاسم، ولا نضع a أو an قبلها، ولا نضيف s إليها عندما يكون الاسم جمعًا. الاسم وحده هو الذي يتغير إلى الجمع.',rule:'my pen / my pens\nnot: a my pen / mys pens',examples:[['my pen','قلمي'],['my pens','أقلامي'],['their book','كتابهم'],['their books','كتبهم']],note:'لا تخلط بين its وit’s: الأولى للملكية، والثانية اختصار it is.'},
{title:'حلّل جملة كاملة',body:'انظر إلى الجملة التالية: أداة الإشارة تحدد الشيء، والفعل المساعد يتبعها، ثم تأتي صفة الملكية قبل الاسم.',rule:'This + is + my + pen',examples:[['This is my pen.','هذا قلمي.'],['These are your pens.','هذه أقلامك.'],['This is their house.','هذا بيتهم.']],note:'في الإنجليزية my وyour وtheir كلمات مستقلة قبل الاسم، وفي العربية تتصل علامة الملكية بآخر الاسم.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson13===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson13=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='12';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_14_CARDS_V1: forming negatives with not. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'كيف ننفي الجملة؟',body:'لنفي جملة تحتوي على am أو is أو are، نضع not مباشرة بعد الفعل المساعد. ويبقى ترتيب بقية الجملة كما هو.',rule:'Subject + am / is / are + not + ...',examples:[['He is a doctor.','هو طبيب.'],['He is not a doctor.','هو ليس طبيبًا.'],['They are students.','هم طلاب.'],['They are not students.','هم ليسوا طلابًا.']],note:'مكان not ثابت: تأتي بعد الفعل المساعد مباشرة.'},
{title:'النفي مع I: am not',body:'مع الضمير I نستخدم am not. لا نستخدم is not أو are not معه.',rule:'I + am + not',examples:[['I am not tired.','أنا لست متعبًا.'],['I am not a teacher.','أنا لست معلمًا.'],['I am not ready.','أنا لست مستعدًا.']],note:'الفعل المساعد am يبقى كما هو، ونضيف not بعده.'},
{title:'النفي مع He وShe وIt',body:'مع He وShe وIt نستخدم is not. ينطبق ذلك على الشخص المذكر والمؤنث والشيء المفرد.',rule:'He / She / It + is + not',examples:[['He is not tall.','هو ليس طويلًا.'],['She is not a student.','هي ليست طالبة.'],['It is not cold.','الجو ليس باردًا.']],note:'لا تقل He are not؛ الضمير المفرد الغائب يأتي معه is.'},
{title:'النفي مع You وWe وThey',body:'مع You وWe وThey نستخدم are not. وإذا كان الاسم جمعًا، يبقى جمعًا ولا نضع قبله a أو an.',rule:'You / We / They + are + not',examples:[['You are not late.','أنت لست متأخرًا.'],['We are not busy.','نحن لسنا مشغولين.'],['They are not teachers.','هم ليسوا معلمين.']],note:'are not هي الصيغة المناسبة لهذه الضمائر الثلاثة.'},
{title:'الاختصارات في النفي',body:'في الاستعمال اليومي نختصر is not إلى isn’t، وare not إلى aren’t. ومع I نقول I’m not.',rule:"is not → isn't\nare not → aren't\nI am not → I'm not",examples:[["He isn't a doctor.",'هو ليس طبيبًا.'],["They aren't students.",'هم ليسوا طلابًا.'],["I'm not a teacher.",'أنا لست معلمًا.']],note:'لا تستخدم amn’t؛ الاختصار الشائع هو I’m not.'},
{title:'النفي مع الصفات وأدوات الإشارة',body:'نضع not بعد am أو is أو are سواء جاءت بعدها صفة أو أداة ملكية واسم أو أداة إشارة.',rule:'be verb + not + rest',examples:[['I am not happy.','أنا لست سعيدًا.'],['This is not my pen.','هذا ليس قلمي.'],['These are not your books.','هذه ليست كتبك.'],['That is not her car.','تلك ليست سيارتها.']],note:'إذا جاءت صفة وحدها، فلا نضع a أو an قبلها: I am not happy.'},
{title:'أخطاء شائعة في ترتيب not',body:'لا تضع not قبل الفعل المساعد، ولا تستخدم فعلًا مساعدًا لا يناسب الضمير. الترتيب الصحيح هو الضمير ثم الفعل ثم not.',rule:'He is not ✓\nHe not is ✗\nThey are not ✓\nThey not are ✗',examples:[['She is not ready. ✓','هي ليست مستعدة.'],['She not is ready. ✗','ترتيب غير صحيح.'],['He is not a doctor. ✓','هو ليس طبيبًا.'],['He are not a doctor. ✗','الصحيح: He is not.']],note:'راجع الفعل المساعد أولًا، ثم ضع not بعده مباشرة.'},
{title:'تحليل جملة منفية',body:'في الجملة المنفية نحدد الفاعل، ثم الفعل المساعد المناسب، ثم not، ثم بقية الجملة. لا نحذف الفعل المساعد.',rule:'She + is + not + a doctor',examples:[['She is not a doctor.','هي ليست طبيبة.'],['They are not teachers.','هم ليسوا معلمين.'],["I'm not ready.",'أنا لست مستعدًا.']],note:'هذه القاعدة تنطبق على الجمل التي تستخدم am وis وare.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson14===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson14=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='13';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_15_CARDS_V1: yes/no questions with am, is and are. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'كيف نصنع سؤالًا إجابته نعم أو لا؟',body:'لتحويل جملة فيها am أو is أو are إلى سؤال، ننقل الفعل المساعد إلى بداية الجملة قبل الفاعل.',rule:'Statement: He is a teacher.\nQuestion: Is he a teacher?',examples:[['They are students.','هم طلاب.'],['Are they students?','هل هم طلاب؟'],['She is ready.','هي مستعدة.'],['Is she ready?','هل هي مستعدة؟']],note:'ابدأ السؤال بالفعل المساعد، واستخدم علامة الاستفهام في النهاية.'},
{title:'الأسئلة مع Am',body:'يأتي Am مع الضمير I فقط. عند السؤال نضع Am أولًا، ثم I، ثم بقية الجملة.',rule:'Am + I + ... ?',examples:[['I am a student.','أنا طالب.'],['Am I a student?','هل أنا طالب؟'],['I am late.','أنا متأخر.'],['Am I late?','هل أنا متأخر؟']],note:'Am لا يأتي مع He أو She أو We؛ فهو خاص بالضمير I.'},
{title:'الأسئلة مع Is',body:'نستخدم Is في بداية السؤال عندما يكون الفاعل He أو She أو It، وكذلك مع الاسم المفرد وأداة الإشارة المفردة.',rule:'Is + he / she / it + ... ?',examples:[['He is a teacher.','هو معلم.'],['Is he a teacher?','هل هو معلم؟'],['She is happy.','هي سعيدة.'],['Is she happy?','هل هي سعيدة؟'],['This is a pen.','هذا قلم.'],['Is this a pen?','هل هذا قلم؟']],note:'يأتي الفاعل بعد Is مباشرة.'},
{title:'الأسئلة مع Are',body:'نستخدم Are في بداية السؤال مع You وWe وThey، ومع أدوات الإشارة للجمع these وthose.',rule:'Are + you / we / they + ... ?',examples:[['You are ready.','أنت مستعد.'],['Are you ready?','هل أنت مستعد؟'],['They are students.','هم طلاب.'],['Are they students?','هل هم طلاب؟'],['These are your books.','هذه كتبك.'],['Are these your books?','هل هذه كتبك؟']],note:'لا تستخدم Is مع الجمع؛ اختر Are.'},
{title:'كيف نجيب بإجابة قصيرة؟',body:'يمكن أن نجيب عن السؤال بـYes أو No، ثم نذكر الضمير والفعل المساعد. لا نحتاج إلى إعادة الجملة كلها.',rule:'Yes, + subject + be verb.\nNo, + subject + be verb + not.',examples:[['Is he a teacher?','هل هو معلم؟'],['Yes, he is.','نعم، هو كذلك.'],['No, he isn’t.','لا، ليس كذلك.'],['Are you a student?','هل أنت طالب؟'],['Yes, I am.','نعم، أنا كذلك.']],note:'في الإجابة الإيجابية نستخدم الفعل كاملًا: Yes, he is. ولا نختصره إلى He’s.'},
{title:'الأسئلة مع الإشارة والملكية',body:'نفس القاعدة تنطبق عندما تحتوي الجملة على أداة إشارة أو صفة ملكية. انقل الفعل المساعد إلى البداية واترك بقية الكلمات في ترتيبها.',rule:'Is / Are + demonstrative + possessive + noun?',examples:[['Is this my pen?','هل هذا قلمي؟'],['Are these your books?','هل هذه كتبك؟'],['Is that her car?','هل تلك سيارتها؟'],['Are those their bags?','هل تلك حقائبهم؟']],note:'This وThat مفرد، لذلك نستخدم Is؛ أما These وThose فجمع، لذلك نستخدم Are.'},
{title:'أخطاء شائعة في السؤال',body:'لا تترك الفعل المساعد في مكانه بعد الفاعل، ولا تكرره مرتين. ولا تستخدم فعلًا لا يناسب الضمير.',rule:'Is he a teacher? ✓\nHe is a teacher? ✗\nIs he is a teacher? ✗',examples:[['Are they students? ✓','هل هم طلاب؟'],['Is they students? ✗','الصحيح: Are they students?'],['Is he a teacher? ✓','هل هو معلم؟'],['Are he a teacher? ✗','الصحيح: Is he a teacher?']],note:'الفعل المساعد يظهر مرة واحدة فقط، في بداية السؤال.'},
{title:'حلّل سؤالًا وجوابه',body:'في السؤال Are they students? انتقل are إلى البداية، ثم جاء الضمير they، ثم الاسم الجمع. ويمكن الإجابة باختصار.',rule:'Are + they + students?',examples:[['Are they students?','هل هم طلاب؟'],['Yes, they are.','نعم، هم كذلك.'],["No, they aren't.",'لا، ليسوا كذلك.']],note:'الإجابة القصيرة تكرر الضمير والفعل المساعد، ولا تعيد كلمة students.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson15===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson15=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='14';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_16_CARDS_V1: basic question words. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'ما أدوات الاستفهام؟',body:'نستخدم أدوات الاستفهام عندما نريد معرفة معلومة محددة، وليس مجرد إجابة بنعم أو لا. لكل أداة معنى وسؤال مختلف.',rule:'What = ما / ماذا\nWho = من\nWhere = أين\nWhen = متى\nWhy = لماذا\nHow = كيف',examples:[['What is this?','ما هذا؟'],['Who is he?','من هو؟'],['Where are you?','أين أنت؟'],['When is the lesson?','متى الدرس؟']],note:'تأتي أداة الاستفهام في بداية السؤال.'},
{title:'What للسؤال عن الأشياء',body:'نستخدم What للسؤال عن شيء أو معلومة. وبعدها يأتي الفعل المساعد، ثم الفاعل.',rule:'What + is / are + subject?',examples:[['What is this?','ما هذا؟'],['What is that?','ما ذلك؟'],['What are these?','ما هذه؟'],['What is your name?','ما اسمك؟']],note:'نستخدم is مع المفرد وare مع الجمع.'},
{title:'Who للسؤال عن الأشخاص',body:'نستخدم Who عندما نريد معرفة الشخص أو الأشخاص. يأتي بعدها الفعل المساعد ثم الضمير أو الاسم.',rule:'Who + is / are + ...?',examples:[['Who is he?','من هو؟'],['Who is she?','من هي؟'],['Who are you?','من أنت؟'],['Who are they?','من هم؟']],note:'اختر is أو are بحسب الشخص أو المجموعة التي تسأل عنها.'},
{title:'Where للسؤال عن المكان',body:'نستخدم Where عندما نسأل عن مكان شخص أو شيء. بعد أداة الاستفهام نضع الفعل المساعد ثم الفاعل.',rule:'Where + is / are + subject?',examples:[['Where is my bag?','أين حقيبتي؟'],['Where are my books?','أين كتبي؟'],['Where is he?','أين هو؟'],['Where are you?','أين أنت؟']],note:'my bag مفرد، لذلك is؛ أما my books جمع، لذلك are.'},
{title:'When للسؤال عن الزمان',body:'نستخدم When عندما نسأل عن وقت حدوث شيء أو موعده. في هذا المستوى نستخدمها مع am أو is أو are بحسب الفاعل.',rule:'When + is / are + subject?',examples:[['When is the lesson?','متى الدرس؟'],['When is your birthday?','متى عيد ميلادك؟'],['When are the classes?','متى الحصص؟']],note:'When تسأل عن الوقت أو الموعد، لا عن المكان.'},
{title:'Why للسؤال عن السبب',body:'نستخدم Why عندما نريد معرفة السبب. يأتي بعدها الفعل المساعد ثم الفاعل، ويمكن أن تأتي صفة في نهاية السؤال.',rule:'Why + am / is / are + subject?',examples:[['Why are you happy?','لماذا أنت سعيد؟'],['Why is she sad?','لماذا هي حزينة؟'],['Why are they late?','لماذا هم متأخرون؟']],note:'غالبًا يبدأ الجواب عن السبب بكلمة because.'},
{title:'How للسؤال عن الحال أو الطريقة',body:'نستخدم How للسؤال عن الحال أو الطريقة. ومن أشهر الأسئلة في الإنجليزية How are you? للسؤال عن حال الشخص.',rule:'How + am / is / are + subject?',examples:[['How are you?','كيف حالك؟'],['How is he?','كيف حاله؟'],['How is your mother?','كيف حال والدتك؟'],['How are they?','كيف حالهم؟']],note:'لا تخلط بين How التي تسأل عن الكيفية وWhere التي تسأل عن المكان.'},
{title:'ترتيب السؤال وتجنب الأخطاء',body:'ضع أداة الاستفهام أولًا، ثم الفعل المساعد، ثم الفاعل، ثم بقية السؤال. لا تضع الفاعل قبل الفعل المساعد في هذا النوع من الأسئلة.',rule:'Question word + am / is / are + subject + ...?',examples:[['What is this? ✓','ما هذا؟'],['What this is? ✗','ترتيب غير صحيح.'],['Where are my books? ✓','أين كتبي؟'],['Where is my books? ✗','الصحيح: Where are my books?'],['Who are you? ✓','من أنت؟']],note:'ابدأ بأداة السؤال، ثم اختر الفعل المساعد المناسب للفاعل.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson16===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson16=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='15';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_17_CARDS_V1: numbers and countable/uncountable nouns. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'ما الاسم المعدود؟',body:'الاسم المعدود هو اسم نستطيع عدّ أفراده واحدًا واحدًا، مثل كتاب أو سيارة أو طالب. يمكن أن نضع قبله رقمًا.',rule:'one book\ntwo books\nthree cars',examples:[['one book','كتاب واحد'],['two books','كتابان'],['three cars','ثلاث سيارات'],['five students','خمسة طلاب']],note:'بعد one نستخدم الاسم المفرد، ومع الأعداد الأكبر من واحد نستخدم الاسم الجمع.'},
{title:'ما الاسم غير المعدود؟',body:'الاسم غير المعدود لا نعدّه مباشرة بالأرقام في معناه الأساسي؛ مثل الماء والحليب والأرز والسكر والهواء.',rule:'water / milk / rice / sugar / air',examples:[['water','ماء'],['milk','حليب'],['rice','أرز'],['sugar','سكر']],note:'لا نضع رقمًا أو a/an مباشرة قبل هذه الأسماء، ولا نضيف لها s.'},
{title:'كيف أميز بين النوعين؟',body:'جرّب أن تضع two قبل الاسم. إذا كانت العبارة طبيعية مثل two books فالاسم معدود. أما two waters في المعنى الأساسي للماء فليست الصيغة المعتادة.',rule:'two + countable plural noun',examples:[['two books ✓','كتابان'],['two cars ✓','سيارتان'],['two waters ✗','غير صحيح في المعنى الأساسي'],['a book ✓','كتاب واحد'],['a water ✗','غير صحيح في المعنى الأساسي']],note:'قد تستخدم أسماء مثل coffee بصيغة الجمع في المقاهي للدلالة على أكواب؛ وهذا استعمال يقصد به الوحدات.'},
{title:'الأعداد من صفر إلى عشرة',body:'تعرف إلى الأعداد الأساسية من صفر إلى عشرة، واحفظ كتابتها بالحروف.',rule:'0–10',examples:[['zero = 0','صفر'],['one = 1','واحد'],['two = 2','اثنان'],['three = 3','ثلاثة'],['four = 4','أربعة'],['five = 5','خمسة'],['six = 6','ستة'],['seven = 7','سبعة'],['eight = 8','ثمانية'],['nine = 9','تسعة'],['ten = 10','عشرة']],note:'يمكنك كتابة العدد بالأرقام أو بالحروف بحسب نوع النص.'},
{title:'الأعداد من أحد عشر إلى عشرين',body:'احفظ هذه الأعداد؛ فلكل واحد منها كتابة خاصة. كثير من الأعداد من ثلاثة عشر إلى تسعة عشر تنتهي بـteen.',rule:'11–20',examples:[['eleven = 11','أحد عشر'],['twelve = 12','اثنا عشر'],['thirteen = 13','ثلاثة عشر'],['fourteen = 14','أربعة عشر'],['fifteen = 15','خمسة عشر'],['sixteen = 16','ستة عشر'],['seventeen = 17','سبعة عشر'],['eighteen = 18','ثمانية عشر'],['nineteen = 19','تسعة عشر'],['twenty = 20','عشرون']],note:'لا تخلط بين fifteen (15) وfifty (50).'},
{title:'العشرات حتى مئة',body:'هذه أسماء العشرات الشائعة. لاحظ أن forty تُكتب من دون حرف u بعد o.',rule:'20 / 30 / 40 / 50 ... 100',examples:[['twenty = 20','عشرون'],['thirty = 30','ثلاثون'],['forty = 40','أربعون'],['fifty = 50','خمسون'],['sixty = 60','ستون'],['seventy = 70','سبعون'],['eighty = 80','ثمانون'],['ninety = 90','تسعون'],['one hundred = 100','مئة']],note:'اكتب forty وليس fourty.'},
{title:'الأعداد المركبة من 21 إلى 99',body:'نكتب العشرات أولًا، ثم شرطة قصيرة، ثم الآحاد. ترتيب الكلمات في الإنجليزية يبدأ بالعشرات، بعكس ترتيبها المعتاد في العربية.',rule:'tens + hyphen + units',examples:[['twenty-one = 21','واحد وعشرون'],['thirty-five = 35','خمسة وثلاثون'],['forty-eight = 48','ثمانية وأربعون'],['sixty-two = 62','اثنان وستون'],['ninety-nine = 99','تسعة وتسعون']],note:'لا تنسَ الشرطة بين العشرات والآحاد: twenty-one.'},
{title:'المئات والآلاف والملايين',body:'نستخدم hundred للمئة وthousand للألف وmillion للمليون. عندما يأتي رقم قبل هذه الكلمات لا نضيف إليها s.',rule:'one hundred / two hundred\none thousand / one million',examples:[['one hundred','مئة'],['two hundred and fifty','مئتان وخمسون'],['one thousand','ألف'],['three thousand','ثلاثة آلاف'],['one million','مليون']],note:'في الإنجليزية البريطانية تُستخدم and غالبًا بعد hundred قبل بقية العدد، ويمكن حذفها في الأمريكية.'},
{title:'الرقم مع الاسم المعدود',body:'يأتي الرقم قبل الاسم. مع one نستخدم المفرد، ومع رقم أكبر من واحد نستخدم الجمع بإضافة النهاية المناسبة.',rule:'one + singular noun\nnumber greater than one + plural noun',examples:[['one book','كتاب واحد'],['two books','كتابان'],['six days','ستة أيام'],['four hours','أربع ساعات'],['ten pens','عشرة أقلام']],note:'لا تضع a بعد الرقم، ولا تترك الاسم مفردًا بعد two أو five.'},
{title:'الرقم مع الصفة وأداة التعريف',body:'عندما نصف اسمًا بالصفة، يأتي الرقم قبل الصفة ثم الاسم. ويمكن أن تأتي the قبل الرقم، أو صفة الملكية قبل الرقم.',rule:'number + adjective + plural noun',examples:[['three big books','ثلاثة كتب كبيرة'],['the two red cars','السيارتان الحمراوان'],['my four friends','أصدقائي الأربعة']],note:'لا تضع الصفة قبل الرقم في هذا التركيب: three big books، وليس big three books.'},
{title:'الرقم مع الضمير',body:'يمكن وضع الرقم بعد بعض الضمائر لتحديد عدد الأشخاص. مع You نستخدم are، ومع We وThey نستخدم are أيضًا.',rule:'You two / We three / They four',examples:[['You two are friends.','أنتما صديقان.'],['You three are students.','أنتم الثلاثة طلاب.'],['We two are brothers.','نحن الاثنان أخوان.'],['They three are happy.','هم الثلاثة سعداء.']],note:'يبقى الفعل are كما هو مع You وWe وThey.'},
{title:'How many وHow much',body:'نسأل عن عدد الأشياء المعدودة باستخدام How many، وعن كمية الأشياء غير المعدودة باستخدام How much.',rule:'How many + plural countable noun?\nHow much + uncountable noun?',examples:[['How many books?','كم كتابًا؟'],['How many hours?','كم ساعة؟'],['How much water?','كم من الماء؟'],['How much milk?','كم من الحليب؟']],note:'لا تقل How much books أو How many water في هذه القاعدة.'},
{title:'ملخص الأعداد والأسماء',body:'حدد نوع الاسم أولًا. المعدود يمكن أن نضع قبله رقمًا ويأتي جمعًا بعد one. وغير المعدود لا نعدّه مباشرة، بل نستخدم وحدة مثل كوب أو زجاجة عند الحاجة.',rule:'four books → How many books?\nwater → How much water?\ntwo glasses of water',examples:[['four books','أربعة كتب'],['some water','بعض الماء'],['two glasses of water','كوبان من الماء'],['twenty-one students','واحد وعشرون طالبًا']],note:'تذكّر أن of ستأتي في درس لاحق عند الحديث عن الوحدات والكميات.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson17===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson17=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='16';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_18_CARDS_V1: possession with 's and of. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'كيف نعبّر عن الملكية؟',body:'نستخدم تراكيب الملكية لنبين لمن يخص الشيء. في العربية نقول «كتاب علي»، أما الإنجليزية فلها أكثر من طريقة لترتيب المالك والشيء المملوك.',rule:"Ali's book\nthe door of the house",examples:[['Ali’s book','كتاب علي'],['Sara’s bag','حقيبة سارة'],['the door of the house','باب البيت']],note:'سنتعلم استخدام ’s، ثم of، ثم الجمع بينهما.'},
{title:'الملكية بإضافة ’s',body:'عندما يكون المالك شخصًا أو حيوانًا، نضيف ’s إلى اسم المالك، ثم نذكر الشيء المملوك بعده.',rule:"owner + ’s + possession",examples:[['Ali’s book','كتاب علي'],['Sara’s bag','حقيبة سارة'],['the teacher’s pen','قلم المعلم'],['my brother’s car','سيارة أخي']],note:'في الإنجليزية نبدأ بالمالك ثم الشيء المملوك؛ وهذا عكس ترتيب العبارة العربية.'},
{title:'الملكية مع أسماء الجمع',body:'إذا انتهى جمع الاسم بحرف s، نضيف الفاصلة العليا فقط. أما الجمع الشاذ الذي لا ينتهي بـs، فنضيف ’s.',rule:"boys’ bags\nchildren’s books",examples:[['the boy’s bag','حقيبة الولد'],['the boys’ bags','حقائب الأولاد'],['the children’s books','كتب الأطفال']],note:'مع الاسم المفرد نضيف ’s، ومع الجمع المنتهي بـs نضيف ’ فقط.'},
{title:'ملكية متتابعة بأكثر من مالك',body:'قد يكون للشيء مالك يخصه شيء آخر. نضيف ’s بعد كل مالك، ثم نضع الشيء المملوك الأخير في نهاية العبارة.',rule:"first owner’s + second owner’s + thing",examples:[['Ali’s father','والد علي'],['Ali’s father’s car','سيارة والد علي'],['Sara’s mother’s bag','حقيبة أم سارة'],['my brother’s friend’s book','كتاب صديق أخي']],note:'لا تضف ’s إلى الشيء المملوك الأخير؛ الإضافة تكون بعد أسماء المالكين.'},
{title:'الملكية باستخدام of',body:'نستخدم of كثيرًا مع الأشياء والأماكن. نذكر الشيء المملوك أولًا، ثم of، ثم المالك؛ وهذا يشبه ترتيب العربية.',rule:'the thing + of + the owner',examples:[['the door of the house','باب البيت'],['the color of the car','لون السيارة'],['the name of the school','اسم المدرسة']],note:'تأتي of بين الشيء والمالك، ولا تضعها في بداية العبارة.'},
{title:'Of بمعنى «من» مع الكميات',body:'نستخدم of بعد وحدة معدودة مثل كوب أو زجاجة أو قطعة، ثم نذكر الاسم غير المعدود. هنا يمكن ترجمتها إلى «من».',rule:'a + unit + of + uncountable noun',examples:[['a glass of water','كوب من الماء'],['a cup of tea','فنجان من الشاي'],['a bottle of milk','زجاجة من الحليب'],['a piece of bread','قطعة من الخبز']],note:'إذا جمعنا الكمية، نجمع الوحدة فقط: two glasses of water؛ ولا نجمع water.'},
{title:'متى أستخدم ’s ومتى أستخدم of؟',body:'في هذا المستوى نستخدم ’s غالبًا مع الأشخاص والحيوانات، ونستخدم of غالبًا مع الأشياء والأماكن. هذه قاعدة إرشادية شائعة وليست قاعدة بلا استثناء.',rule:"people / animals → ’s\nthings / places → of",examples:[['the teacher’s pen','قلم المعلم'],['the dog’s tail','ذيل الكلب'],['the door of the house','باب البيت'],['the name of the school','اسم المدرسة']],note:'قد توجد استثناءات؛ اختر التركيب الطبيعي بحسب نوع المالك والعبارة.'},
{title:'تكرار of في سلسلة الملكية',body:'قد نحتاج إلى أكثر من of عندما نذكر الشيء ثم مالكه ثم مالك ذلك المالك. نكرر of بين كل جزء والجزء الذي يليه.',rule:'thing + of + owner + of + owner',examples:[['the door of the house','باب البيت'],['the color of the door of the house','لون باب البيت'],['the name of the owner of the shop','اسم صاحب المحل']],note:'هذا التركيب ممكن، لكن لا تكثر من سلاسل of الطويلة في الكلام اليومي.'},
{title:'الجمع بين ’s وof',body:'يمكن أن نستخدم الطريقتين في عبارة واحدة: نبدأ بالشيء، ثم of، ثم اسم المالك الذي يحمل ’s.',rule:"the thing + of + owner’s + noun",examples:[['the color of Ali’s car','لون سيارة علي'],['the name of Sara’s school','اسم مدرسة سارة'],['the door of my brother’s room','باب غرفة أخي']],note:'ضع of قبل المالك، ثم استخدم ’s بعد اسم المالك نفسه.'},
{title:'ملخص تراكيب الملكية',body:'راجع الطرق الثلاث: ’s مع المالك، وof مع الشيء والمالك، وإمكان تكرار التركيب أو الجمع بينهما. ولا تخلط بين علامة الملكية واختصار is.',rule:"Ali’s book\nthe door of the house\nthe color of Ali’s car",examples:[['Ali’s book','كتاب علي'],['the door of the house','باب البيت'],['two glasses of water','كوبان من الماء'],['the color of Sara’s car','لون سيارة سارة']],note:'إذا جاءت ’s قبل اسم مملوك فهي غالبًا علامة ملكية، أما في Ali’s a teacher فهي اختصار Ali is.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson18===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson18=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='17';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_19_CARDS_V1: cumulative sentence development review. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'نبدأ بالجملة الأساسية',body:'سنستخدم جملة واحدة ونطوّرها تدريجيًا. في البداية نحدد الشيء الذي نتحدث عنه، ثم الفعل المساعد، ثم الأداة والصفة والاسم.',rule:'It + is + a + new + book',examples:[['It is a new book.','إنه كتاب جديد.']],note:'هذه الجملة تجمع الضمير والفعل المساعد والأداة والصفة والاسم.'},
{title:'نستبدل It بأداة إشارة',body:'إذا كان الكتاب قريبًا منا، نستبدل It بأداة الإشارة This. وبما أن This مفرد، يبقى الفعل المساعد is.',rule:'This + is + a + new + book',examples:[['It is a new book.','إنه كتاب جديد.'],['This is a new book.','هذا كتاب جديد.']],note:'غيّرنا الضمير فقط، وبقيت بقية الجملة كما هي.'},
{title:'نضيف صفة الملكية my',body:'نستبدل أداة التنكير a بصفة الملكية my عندما نقول إن الكتاب يخصنا. تأتي my قبل الصفة والاسم.',rule:'This + is + my + new + book',examples:[['This is a new book.','هذا كتاب جديد.'],['This is my new book.','هذا كتابي الجديد.']],note:'لا نضع a قبل my؛ لأن صفة الملكية تعرّف الاسم.'},
{title:'نحوّل الجملة إلى النفي',body:'لنفي الجملة نضيف not بعد الفعل المساعد is مباشرة، ولا نغيّر بقية الكلمات.',rule:'This + is + not + my + new + book',examples:[['This is my new book.','هذا كتابي الجديد.'],['This is not my new book.','هذا ليس كتابي الجديد.']],note:'مكان not بعد الفعل المساعد مباشرة.'},
{title:'نحوّل الجملة إلى سؤال نعم أو لا',body:'لصياغة سؤال إجابته نعم أو لا، ننقل is إلى بداية الجملة قبل أداة الإشارة this.',rule:'Is + this + my + new + book?',examples:[['This is my new book.','هذا كتابي الجديد.'],['Is this my new book?','هل هذا كتابي الجديد؟']],note:'نقلنا is إلى البداية، ولم نكرر الفعل المساعد.'},
{title:'نسأل عن مكان الكتاب',body:'إذا أردنا السؤال عن المكان، نضع Where أولًا، ثم is، ثم بقية الجملة. لا نحتاج إلى This في هذا السؤال.',rule:'Where + is + my + new + book?',examples:[['This is my new book.','هذا كتابي الجديد.'],['Where is my new book?','أين كتابي الجديد؟']],note:'ترتيب السؤال: أداة الاستفهام ثم الفعل المساعد ثم الفاعل.'},
{title:'نجعل الكتاب اثنين',body:'عندما يصبح الكتابان اثنين، نستخدم are بدل is، ونضع الرقم بعد صفة الملكية، ثم نجمع الاسم.',rule:'Where + are + my + two + new + books?',examples:[['Where is my new book?','أين كتابي الجديد؟'],['Where are my two new books?','أين كتاباي الجديدان؟']],note:'الاسم جمع، لذلك نستخدم are وbooks، وتبقى الصفة new دون تغيير.'},
{title:'نستبدل my باسم المالك',body:'يمكن أن نستبدل my باسم شخص مع ’s. نضع المالك أولًا ثم الشيء المملوك، وتبقى بقية الجملة كما هي.',rule:"Where are + Ali’s + two + new + books?",examples:[['Where are my two new books?','أين كتاباي الجديدان؟'],['Where are Ali’s two new books?','أين كتابا علي الجديدان؟']],note:'نضع Ali’s مكان my، ولا نضع ’s على books.'},
{title:'نضيف مالكًا آخر',body:'إذا كان الكتابان يخصان والد علي، نضيف ’s إلى كل مالك: Ali’s father’s، ثم نذكر الشيء المملوك في النهاية.',rule:"Ali’s + father’s + two + new + books",examples:[['Ali’s father','والد علي'],['Ali’s father’s books','كتب والد علي'],['Where are Ali’s father’s two new books?','أين كتابا والد علي الجديدان؟']],note:'نضيف ’s لكل مالك، ولا نضيفها إلى الاسم الأخير الذي يدل على الشيء المملوك.'},
{title:'نستخدم of بدل ’s',body:'يمكن التعبير عن الملكية باستخدام of. نضع الشيء المملوك أولًا، ثم of، ثم المالك؛ وهذا الترتيب يشبه العربية.',rule:'the two new books + of + Ali’s father',examples:[['Ali’s father’s books','كتب والد علي'],['the books of Ali’s father','كتب والد علي'],['Where are the two new books of Ali’s father?','أين كتابا والد علي الجديدان؟']],note:'مع of يأتي المملوك أولًا ثم المالك.'},
{title:'نكرر of في علاقة متتابعة',body:'يمكن أن نستخدم of أكثر من مرة عندما نذكر غلاف شيء، ثم الشيء نفسه، ثم مالكه. نكرر of بين كل علاقة.',rule:'the cover + of + the new book + of + the teacher',examples:[['the cover of the book','غلاف الكتاب'],['the book of the teacher','كتاب المعلم'],['Where is the cover of the new book of the teacher?','أين غلاف كتاب المعلم الجديد؟']],note:'الفعل is مفرد هنا لأن الفاعل الأساسي cover مفرد.'},
{title:'مراجعة تطور الجملة كاملة',body:'راجع كيف أضفنا كل قاعدة إلى الجملة السابقة: أداة الإشارة، والملكية، والنفي، والسؤال، والعدد، ثم تراكيب المضاف إليه.',rule:'This → my → not → Is...? → Where...?\nnumber → ’s → ’s chain → of',examples:[['This is my new book.','هذا كتابي الجديد.'],['This is not my new book.','هذا ليس كتابي الجديد.'],['Where are my two new books?','أين كتاباي الجديدان؟'],['Where are the two new books of Ali’s father?','أين كتابا والد علي الجديدان؟']],note:'كل خطوة تضيف قاعدة جديدة، مع الحفاظ على ترتيب الكلمات الذي تعلمته.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson19===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson19=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='18';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_21_CARDS_V1: subject + verb in the present simple. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'ما الفعل؟',body:'الفعل كلمة تدل على عمل أو حركة أو نشاط يقوم به شخص أو حيوان أو شيء؛ مثل العمل واللعب والركض والنوم.',rule:'verb = فعل',examples:[['work','يعمل'],['play','يلعب'],['run','يركض'],['sleep','ينام'],['swim','يسبح'],['sing','يغني']],note:'في الجملة نحتاج إلى فاعل يوضح من يقوم بالفعل.'},
{title:'ترتيب الجملة الفعلية',body:'تتكون الجملة الفعلية الأساسية هنا من فاعل ثم فعل. نكتب الفاعل أولًا، ثم الفعل بعده مباشرة.',rule:'Subject + Verb',examples:[['I work.','أنا أعمل.'],['They run.','هم يركضون.'],['We sleep.','نحن ننام.']],note:'لا تضع الفعل قبل الفاعل في الجملة الخبرية العادية.'},
{title:'الفعل مع I وYou وWe وThey',body:'مع هذه الضمائر الأربعة نستخدم الفعل بصيغته الأساسية دون إضافة s في نهاية الفعل.',rule:'I / You / We / They + base verb',examples:[['I work.','أنا أعمل.'],['You work.','أنت تعمل.'],['We work.','نحن نعمل.'],['They work.','هم يعملون.']],note:'يبقى الفعل work كما هو مع هذه الضمائر.'},
{title:'الفعل مع He وShe وIt',body:'مع ضمائر المفرد الغائب He وShe وIt نضيف s إلى نهاية الفعل في المضارع البسيط.',rule:'He / She / It + verb + s',examples:[['He works.','هو يعمل.'],['She works.','هي تعمل.'],['It works.','إنه يعمل.']],note:'علامة s هنا تدل على أن الفاعل مفرد غائب.'},
{title:'متى نضيف s ومتى لا نضيفها؟',body:'إذا نسيت s مع He أو She أو It تصبح الجملة غير صحيحة. وكذلك لا نضيف s إلى الفعل مع I أو You أو We أو They.',rule:'He works ✓　 |　 He work ✗\nI work ✓　 |　 I works ✗',examples:[['She plays. ✓','هي تلعب.'],['She play. ✗','خطأ: نضيف s.'],['They play. ✓','هم يلعبون.'],['They plays. ✗','خطأ: لا نضيف s.']],note:'حدد الفاعل أولًا، ثم قرر هل يحتاج الفعل إلى s.'},
{title:'الضمائر السبعة مع فعل واحد',body:'قارن الضمائر السبعة مع الفعل run. ستلاحظ أن أربعة ضمائر تستخدم run، وثلاثة تستخدم runs.',rule:'I / You / We / They → run\nHe / She / It → runs',examples:[['I run.','أنا أركض.'],['You run.','أنت تركض.'],['We run.','نحن نركض.'],['They run.','هم يركضون.'],['He runs.','هو يركض.'],['She runs.','هي تركض.'],['It runs.','إنه يركض.']],note:'المجموعة التي تأخذ s هي He وShe وIt فقط.'},
{title:'الأسماء المفردة مثل He وShe',body:'يمكن أن يكون الفاعل اسم شخص بدل الضمير. إذا كان اسمًا لشخص واحد، نعامله مثل He أو She ونضيف s إلى الفعل.',rule:'one person’s name + verb + s',examples:[['Ali works.','علي يعمل.'],['Ahmed plays.','أحمد يلعب.'],['Sara sings.','سارة تغني.'],['Mona runs.','منى تركض.']],note:'علي وأحمد اسمان مفردان، وسارة ومنى اسمان مفردان؛ لذلك نضيف s.'},
{title:'الأسماء الجمع مثل They',body:'إذا كان الفاعل اسمًا جمعًا أو أكثر من شخص، نعامله مثل They. لذلك نستخدم الفعل دون s.',rule:'plural subject + base verb',examples:[['The boys work.','الأولاد يعملون.'],['The girls play.','الفتيات يلعبن.'],['The students swim.','الطلاب يسبحون.'],['Ali and Sara sing.','علي وسارة يغنيان.']],note:'The boys وThe girls وAli and Sara تدل على أكثر من شخص، لذلك لا نضيف s إلى الفعل.'},
{title:'ملخص قاعدة Subject + Verb',body:'اكتب الفاعل أولًا ثم الفعل. استخدم الفعل الأساسي مع I وYou وWe وThey، وأضف s مع He وShe وIt ومع اسم الشخص المفرد.',rule:'I / You / We / They + verb\nHe / She / It + verb-s\nplural names + verb',examples:[['We play.','نحن نلعب.'],['He plays.','هو يلعب.'],['Sara plays.','سارة تلعب.'],['The children play.','الأطفال يلعبون.']],note:'هذه القاعدة هي أساس تكوين الجملة في المضارع البسيط.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson21===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson21=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='20';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_22_CARDS_V1: subject + verb + object. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'ما المفعول به؟',body:'المفعول به هو الشخص أو الشيء الذي يقع عليه الفعل. نضعه بعد الفعل مباشرة لتكتمل الجملة.',rule:'Subject + Verb + Object',examples:[['I read a book.','أنا أقرأ كتابًا.'],['She drinks water.','هي تشرب ماءً.'],['They open the door.','هم يفتحون الباب.']],note:'ترتيب الجملة الإنجليزية هنا: الفاعل ثم الفعل ثم المفعول به.'},
{title:'كيف نحدد المفعول به؟',body:'اسأل بعد الفعل: ماذا؟ أو مَن؟ الكلمة التي تجيب عن السؤال في هذا التركيب هي المفعول به.',rule:'Who / What + after the verb?',examples:[['He reads a book.','هو يقرأ كتابًا.'],['Who reads? → He','من يقرأ؟ هو: الفاعل.'],['What does he read? → a book','ماذا يقرأ؟ كتابًا: المفعول به.']],note:'الفاعل يقوم بالفعل، أما المفعول به فيقع عليه الفعل.'},
{title:'أفعال يأتي بعدها مفعول به',body:'بعض الأفعال تحتاج إلى شيء يقع عليه الفعل حتى تكتمل الفكرة، مثل يقرأ كتابًا، ويشرب ماءً، ويفتح الباب.',rule:'read / drink / open / eat / write / see',examples:[['read a book','يقرأ كتابًا'],['drink water','يشرب ماءً'],['open the door','يفتح الباب'],['eat an apple','يأكل تفاحة'],['write a letter','يكتب رسالة'],['see a bird','يرى طائرًا']],note:'أفعال مثل sleep وrun يمكن أن تكتمل دون مفعول به.'},
{title:'المفعول به مع I وYou وWe وThey',body:'مع هذه الضمائر نستخدم الفعل بصيغته الأساسية دون s، ثم نضع المفعول به بعده.',rule:'I / You / We / They + base verb + object',examples:[['I eat an apple.','أنا آكل تفاحة.'],['You read a book.','أنت تقرأ كتابًا.'],['We write letters.','نحن نكتب رسائل.'],['They drink water.','هم يشربون ماءً.']],note:'يبقى الفعل دون s مع هذه الضمائر.'},
{title:'المفعول به مع He وShe وIt',body:'مع He وShe وIt نضيف s إلى الفعل في المضارع البسيط، ثم يأتي المفعول به بعد الفعل.',rule:'He / She / It + verb-s + object',examples:[['He reads a book.','هو يقرأ كتابًا.'],['She writes a letter.','هي تكتب رسالة.'],['It eats an apple.','إنه يأكل تفاحة.'],['He opens the door.','هو يفتح الباب.']],note:'إضافة المفعول به لا تلغي قاعدة s مع المفرد الغائب.'},
{title:'الأسماء بدل الضمائر',body:'يمكن أن يكون الفاعل اسم شخص أو مجموعة. الاسم المفرد يعامل مثل He أو She، والاسم الجمع يعامل مثل They.',rule:'Ali → He → verb-s\nThe boys → They → base verb',examples:[['Ali reads a book.','علي يقرأ كتابًا.'],['Sara drinks milk.','سارة تشرب حليبًا.'],['The boys eat bread.','الأولاد يأكلون خبزًا.'],['Ali and Sara open the door.','علي وسارة يفتحان الباب.']],note:'عند استبدال الاسم بالضمير المناسب، يبقى معنى الجملة وترتيبها.'},
{title:'أنواع المفعول به',body:'قد يكون المفعول به اسمًا مفردًا نكرة، أو معرفة، أو جمعًا، أو اسمًا غير معدود. نختار الأداة بحسب نوع الاسم.',rule:'a / an + singular countable\nthe + definite\nplural / uncountable: no a/an',examples:[['I read a book.','أنا أقرأ كتابًا.'],['I eat an apple.','أنا آكل تفاحة.'],['I open the door.','أنا أفتح الباب.'],['I see birds.','أنا أرى طيورًا.'],['I drink water.','أنا أشرب ماءً.']],note:'لا نضع a أو an قبل الاسم الجمع أو غير المعدود.'},
{title:'ترتيب الكلمات في الإنجليزية والعربية',body:'في العربية يمكن أن تبدأ الجملة بالفعل، ثم الفاعل، ثم المفعول به. أما في الإنجليزية فنبدأ بالفاعل، ثم الفعل، ثم المفعول به.',rule:'English: Subject + Verb + Object\nArabic: Verb + Subject + Object (often)',examples:[['Ali reads a book.','علي يقرأ كتابًا.'],['Sara drinks milk.','سارة تشرب حليبًا.'],['The children open the door.','الأطفال يفتحون الباب.']],note:'لا تنقل ترتيب الكلمات العربية حرفيًا إلى الإنجليزية.'},
{title:'ملخص قاعدة Subject + Verb + Object',body:'حدد من يقوم بالفعل، ثم اختر الفعل المناسب للفاعل، ثم أضف المفعول به. تذكر s مع He وShe وIt فقط.',rule:'I / You / We / They + verb + object\nHe / She / It + verb-s + object',examples:[['We read books.','نحن نقرأ كتبًا.'],['She reads a book.','هي تقرأ كتابًا.'],['He opens the door.','هو يفتح الباب.'],['They drink water.','هم يشربون ماءً.']],note:'المفعول به يأتي بعد الفعل مباشرة في الجملة الأساسية.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson22===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson22=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='21';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_23_CARDS_V1: common connectors and, then, or, with, without. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'ما أدوات الربط؟',body:'أدوات الربط كلمات نستخدمها لربط كلمتين أو أكثر، أو لربط جملتين. تساعدنا على التعبير عن الأفكار بوضوح.',rule:'and = و\nthen = ثم\nor = أو\nwith = مع\nwithout = بدون',examples:[['tea and milk','شاي وحليب'],['eat, then sleep','يأكل، ثم ينام'],['tea or milk','شاي أو حليب']],note:'كل أداة لها وظيفة مختلفة؛ اخترها بحسب العلاقة التي تريد التعبير عنها.'},
{title:'And لربط شيئين',body:'نستخدم and بمعنى «و» لنجمع بين اسمين أو شيئين أو شخصين.',rule:'A + and + B',examples:[['tea and milk','شاي وحليب'],['a book and a pen','كتاب وقلم'],['bread and rice','خبز وأرز'],['Ali and Sara','علي وسارة']],note:'تأتي and بين العنصرين اللذين نريد جمعهما.'},
{title:'And لربط أجزاء الجملة',body:'يمكن أن نستخدم and لربط فاعلين، أو مفعولين به، أو فعلين. انتبه إلى أن الفاعل المركب من شخصين يعامل معاملة الجمع.',rule:'subject + verb + and + ...',examples:[['Ali and Sara read.','علي وسارة يقرآن.'],['I eat bread and rice.','أنا آكل خبزًا وأرزًا.'],['I read and write.','أنا أقرأ وأكتب.'],['He reads and writes.','هو يقرأ ويكتب.']],note:'مع He وShe وIt نضيف s إلى كل فعل في المضارع البسيط.'},
{title:'Then لترتيب الأحداث',body:'نستخدم then بمعنى «ثم» لنبين أن حدثًا يأتي بعد حدث آخر. نذكر الحدث الأول ثم then ثم الحدث التالي.',rule:'First action, then second action',examples:[['I eat, then I sleep.','أنا آكل، ثم أنام.'],['She reads, then she writes.','هي تقرأ، ثم تكتب.'],['We run, then we swim.','نحن نركض، ثم نسبح.']],note:'يمكن وضع فاصلة قبل then عندما تربط بين جملتين.'},
{title:'Or للاختيار بين شيئين',body:'نستخدم or بمعنى «أو» عندما نعرض خيارًا أو بديلًا بين شيئين أو أكثر.',rule:'A + or + B',examples:[['tea or milk','شاي أو حليب'],['a book or a pen','كتاب أو قلم'],['I want tea or milk.','أنا أريد شايًا أو حليبًا.'],['She reads a book or a letter.','هي تقرأ كتابًا أو رسالة.']],note:'استخدم or عندما يكون المقصود الاختيار، وليس الجمع.'},
{title:'With بمعنى «مع»',body:'نستخدم with لذكر شخص أو شيء يكون مع شخص أو شيء آخر، أو يرافقه.',rule:'with = مع',examples:[['bread with cheese','خبز مع جبن'],['tea with milk','شاي مع حليب'],['He plays with Ali.','هو يلعب مع علي.'],['We sleep with the cat.','نحن ننام مع القط.']],note:'تأتي with قبل الاسم أو الشخص الذي يرافق غيره.'},
{title:'Without بمعنى «بدون»',body:'نستخدم without بمعنى «بدون» لبيان أن شيئًا غير موجود أو أن الفعل يحدث من دونه.',rule:'without = بدون',examples:[['tea without sugar','شاي بدون سكر'],['bread without cheese','خبز بدون جبن'],['They play without a ball.','هم يلعبون بدون كرة.'],['He reads without a pen.','هو يقرأ بدون قلم.']],note:'تأتي without قبل الشيء غير الموجود أو غير المستخدم.'},
{title:'الفرق بين With وWithout',body:'with تعني أن الشيء موجود أو مصاحب، أما without فتعني أنه غير موجود أو غير مصاحب.',rule:'with = مع\nwithout = بدون',examples:[['tea with sugar','شاي مع سكر'],['tea without sugar','شاي بدون سكر'],['I play with a ball.','أنا ألعب مع كرة.'],['I play without a ball.','أنا ألعب بدون كرة.']],note:'تغيير أداة الربط يغيّر معنى العبارة.'},
{title:'ملخص أدوات الربط الخمس',body:'استخدم and للجمع، وthen لترتيب الأحداث، وor للاختيار، وwith للمصاحبة، وwithout لغياب شيء.',rule:'and → addition\nthen → sequence\nor → choice\nwith → together\nwithout → absence',examples:[['bread and cheese','خبز وجبن'],['eat, then sleep','يأكل، ثم ينام'],['tea or milk','شاي أو حليب'],['tea with milk','شاي مع حليب'],['tea without milk','شاي بدون حليب']],note:'حدد العلاقة بين الجزأين قبل اختيار أداة الربط.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson23===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson23=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='22';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_24_CARDS_V1: prepositions of place. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'ما حروف الجر المكانية؟',body:'حرف الجر كلمة تأتي قبل الاسم لتوضح مكان شخص أو شيء بالنسبة إلى شيء آخر. في هذا الدرس نتعلم أشهر حروف الجر المكانية.',rule:'in / on / at / under / behind\nin front of / beside / between',examples:[['in','في / داخل'],['on','على'],['at','عند'],['under','تحت'],['behind','خلف'],['in front of','أمام'],['beside','بجانب'],['between','بين']],note:'احفظ معنى كل حرف جر، ثم لاحظ مكان الشيء في المثال.'},
{title:'أين يأتي حرف الجر في الجملة؟',body:'في الجملة التي تستخدم am أو is أو are، يأتي حرف الجر بعد الفعل المساعد، ثم يأتي الاسم الذي يحدد المكان.',rule:'Subject + am / is / are + Preposition + Noun',examples:[['The pen is in the bag.','القلم في الحقيبة.'],['The book is on the table.','الكتاب على الطاولة.'],['The cat is under the chair.','القط تحت الكرسي.']],note:'قد لا نترجم الفعل المساعد بكلمة مستقلة في العربية، لكنه ضروري في الإنجليزية.'},
{title:'In بمعنى في أو داخل',body:'نستخدم in عندما يكون الشيء داخل مكان أو داخل شيء آخر، مثل قلم داخل حقيبة أو ماء داخل كوب.',rule:'in = inside',examples:[['The pen is in the bag.','القلم في الحقيبة.'],['The cat is in the box.','القط داخل الصندوق.'],['The water is in the glass.','الماء في الكوب.'],['The books are in the bag.','الكتب في الحقيبة.']],note:'تخيل أن الشيء موجود داخل حدود المكان أو الوعاء.'},
{title:'On بمعنى على سطح',body:'نستخدم on عندما يكون الشيء فوق سطح ويلامسه، مثل كتاب على طاولة أو هاتف على سرير.',rule:'on = on a surface',examples:[['The book is on the table.','الكتاب على الطاولة.'],['The phone is on the bed.','الهاتف على السرير.'],['The cup is on the desk.','الكوب على المكتب.'],['The pictures are on the wall.','الصور على الجدار.']],note:'الفرق المهم: on للسطح، وin للداخل.'},
{title:'الفرق بين In وOn',body:'إذا كان الشيء داخل شيء آخر نستخدم in. وإذا كان فوق سطح ويلامسه نستخدم on.',rule:'inside → in\non a surface → on',examples:[['The water is in the glass.','الماء داخل الكوب.'],['The glass is on the table.','الكوب على الطاولة.'],['The books are in the bag.','الكتب في الحقيبة.'],['The books are on the desk.','الكتب على المكتب.']],note:'اسأل نفسك: هل الشيء داخل الوعاء أم فوق سطحه؟'},
{title:'At بمعنى عند',body:'نستخدم at مع مكان محدد أو نقطة معروفة، مثل البيت أو المدرسة أو الباب أو موقف الحافلة.',rule:'at = at a specific place',examples:[['He is at home.','هو في البيت.'],['She is at school.','هي في المدرسة.'],['I am at the door.','أنا عند الباب.'],['We are at the bus stop.','نحن عند موقف الحافلة.']],note:'نقول at home وat school غالبًا دون the، لكن نقول at the door.'},
{title:'Under وBehind',body:'نستخدم under عندما يكون الشيء أسفل شيء آخر، ونستخدم behind عندما يكون خلفه.',rule:'under = تحت\nbehind = خلف',examples:[['The cat is under the table.','القط تحت الطاولة.'],['The ball is under the bed.','الكرة تحت السرير.'],['The dog is behind the door.','الكلب خلف الباب.'],['The car is behind the house.','السيارة خلف البيت.']],note:'اختر under للموقع الأسفل، وbehind للموقع الخلفي.'},
{title:'In Front Of وBeside',body:'نستخدم in front of بمعنى أمام، وهي مكونة من ثلاث كلمات. ونستخدم beside بمعنى بجانب.',rule:'in front of = أمام\nbeside = بجانب',examples:[['The car is in front of the house.','السيارة أمام البيت.'],['The boy is in front of the teacher.','الولد أمام المعلم.'],['The bag is beside the chair.','الحقيبة بجانب الكرسي.'],['The shop is beside the bank.','المتجر بجانب البنك.']],note:'اكتب in front of كاملة؛ لا تحذف of.'},
{title:'Between بمعنى بين',body:'نستخدم between عندما يكون شخص أو شيء في موقع يفصل بين شيئين أو أكثر.',rule:'between = between two or more things',examples:[['The pen is between the books.','القلم بين الكتب.'],['The house is between the shop and the bank.','البيت بين المتجر والبنك.'],['I am between my friends.','أنا بين أصدقائي.']],note:'بعد between نذكر الأشياء التي يقع الشيء بينها.'},
{title:'مراجعة حروف الجر المكانية',body:'راجع المعاني الأساسية، وتذكر أن حرف الجر يأتي بعد am أو is أو are وقبل الاسم الذي يحدد المكان.',rule:'in = داخل\non = على سطح\nat = عند\nunder = تحت\nbehind = خلف\nin front of = أمام\nbeside = بجانب\nbetween = بين',examples:[['The cat is in the box.','القط داخل الصندوق.'],['The book is on the table.','الكتاب على الطاولة.'],['The shoes are under the chair.','الحذاءان تحت الكرسي.'],['The car is behind the house.','السيارة خلف البيت.']],note:'لا تحفظ الترجمة وحدها؛ اربط كل حرف جر بالصورة المكانية التي يصفها.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson24===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson24=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='23';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_26_CARDS_V1: object pronouns. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'ما ضمائر المفعول به؟',body:'ضمير المفعول به يحل محل الاسم الذي يقع عليه الفعل. نستخدمه بدل تكرار الاسم، ويأتي غالبًا بعد الفعل مباشرة.',rule:'Subject + Verb + Object Pronoun',examples:[['I see Ali. → I see him.','أنا أرى عليًا. → أنا أراه.'],['She likes the book. → She likes it.','هي تحب الكتاب. → هي تحبه.']],note:'ضمير الفاعل يأتي قبل الفعل، أما ضمير المفعول به فيأتي بعده.'},
{title:'الضميران Me وYou',body:'نستخدم me بدل I عندما يكون المتكلم مفعولًا به. أما you فتبقى كما هي سواء كانت فاعلًا أم مفعولًا به.',rule:'I → me\nYou → you',examples:[['She sees me.','هي تراني.'],['He likes me.','هو يحبني.'],['I see you.','أنا أراك.'],['We like you.','نحن نحبك.']],note:'لا تغيّر you؛ فهي نفسها في موقع الفاعل والمفعول به.'},
{title:'الضمائر Him وHer وIt',body:'نستخدم him بدل he، وher بدل she، وit بدل it عندما يكون الضمير مفعولًا به.',rule:'He → him\nShe → her\nIt → it',examples:[['I see him.','أنا أراه.'],['They want her.','هم يريدونها.'],['We like it.','نحن نحبه / نحبها.'],['She wants it.','هي تريده / تريدها.']],note:'نستخدم him للمذكر، وher للمؤنث، وit للشيء أو الحيوان غير الإنسان.'},
{title:'الضميران Us وThem',body:'نستخدم us بدل we عندما نكون مفعولًا به، ونستخدم them بدل they عندما نتحدث عن مجموعة تقع عليها الأفعال.',rule:'We → us\nThey → them',examples:[['She sees us.','هي ترانا.'],['He likes us.','هو يحبنا.'],['I see them.','أنا أراهم.'],['We want them.','نحن نريدهم.']],note:'Us وthem يحلان محل مجموعة أو أكثر من شخص في موقع المفعول به.'},
{title:'استبدل اسم الشخص بضمير',body:'إذا كان المفعول به اسم رجل واحد نستخدم him، وإذا كان اسم امرأة واحدة نستخدم her. أما الشيء المفرد غير الإنسان فنستخدم it.',rule:'Ali → him\nSara → her\nthe book → it',examples:[['I see Ali. → I see him.','أنا أرى عليًا. → أنا أراه.'],['I see Sara. → I see her.','أنا أرى سارة. → أنا أراها.'],['I like the book. → I like it.','أنا أحب الكتاب. → أنا أحبه.']],note:'نضع الضمير بعد الفعل في مكان الاسم الذي استبدلناه.'},
{title:'استبدل الجمع بضمير Them',body:'إذا كان المفعول به اسمًا جمعًا أو أكثر من شخص، يمكن استبداله بالضمير them.',rule:'plural object → them',examples:[['I see Ali and Sara. → I see them.','أنا أرى عليًا وسارة. → أنا أراهما.'],['She likes the boys. → She likes them.','هي تحب الأولاد. → هي تحبهم.'],['He wants the books. → He wants them.','هو يريد الكتب. → هو يريدها.']],note:'لا نغيّر الفعل عند استبدال المفعول به بضمير؛ يبقى الفاعل هو الذي يحدد شكل الفعل.'},
{title:'الفرق بين ضمير الفاعل والمفعول به',body:'ضمير الفاعل يسبق الفعل ويخبرنا من يقوم به. ضمير المفعول به يأتي بعد الفعل ويخبرنا بمن أو بماذا وقع الفعل.',rule:'Subject pronoun + verb + object pronoun',examples:[['I see her.','أنا أراها.'],['She sees me.','هي تراني.'],['He likes them.','هو يحبهم.']],note:'لا تقل I see she أو She sees I؛ استخدم her وme بعد الفعل.'},
{title:'جدول مراجعة الضمائر',body:'احفظ كل ضمير فاعل مع ضمير المفعول به المقابل له. ثم تذكر أن ضمير المفعول به يأتي بعد الفعل.',rule:'I → me\nYou → you\nHe → him\nShe → her\nIt → it\nWe → us\nThey → them',examples:[['I know him.','أنا أعرفه.'],['She knows us.','هي تعرفنا.'],['They know you.','هم يعرفونك.'],['We know them.','نحن نعرفهم.']],note:'عند بناء الجملة، حدد أولًا من يقوم بالفعل، ثم اختر ضمير المفعول به المناسب.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson26===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson26=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='25';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_27_CARDS_V1: present simple negatives with don't and doesn't. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'كيف ننفي الفعل في المضارع البسيط؟',body:'لنفي جملة تحتوي على فعل عادي، نستخدم do أو does مع not قبل الفعل الأساسي. وبعد أداة النفي يبقى الفعل دون s.',rule:'Subject + do / does + not + base verb',examples:[['I work. → I do not work.','أنا أعمل. → أنا لا أعمل.'],['She plays. → She does not play.','هي تلعب. → هي لا تلعب.']],note:'في النفي تحمل do أو does علامة الشخص، لذلك يعود الفعل إلى صيغته الأساسية.'},
{title:'Don’t مع I وYou وWe وThey',body:'نستخدم don’t، وهي اختصار do not، مع I وYou وWe وThey. يأتي بعدها الفعل الأساسي دون s.',rule:"I / You / We / They + don't + base verb",examples:[['I don’t work.','أنا لا أعمل.'],['You don’t play.','أنت لا تلعب.'],['We don’t run.','نحن لا نركض.'],['They don’t sleep.','هم لا ينامون.']],note:'الفاصلة العليا في don’t تحل محل حرف محذوف من do not.'},
{title:'Doesn’t مع He وShe وIt',body:'نستخدم doesn’t، وهي اختصار does not، مع He وShe وIt. وبعدها نستخدم الفعل الأساسي دون s.',rule:"He / She / It + doesn't + base verb",examples:[['He doesn’t work.','هو لا يعمل.'],['She doesn’t play.','هي لا تلعب.'],['It doesn’t run.','إنه لا يركض.']],note:'لا تقل He doesn’t works؛ لأن does تحمل علامة s، لذلك يبقى الفعل work.'},
{title:'أخطاء شائعة في النفي',body:'لا تجمع بين don’t وdoesn’t مع الفاعل نفسه، ولا تضع s على الفعل بعد doesn’t. ولا تضع not وحدها قبل الفعل في هذا التركيب.',rule:"He doesn't work. ✓\nHe don't work. ✗\nHe doesn't works. ✗",examples:[['I don’t work. ✓','أنا لا أعمل.'],['I doesn’t work. ✗','الصحيح: I don’t work.'],['She doesn’t play. ✓','هي لا تلعب.'],['She doesn’t plays. ✗','الصحيح: She doesn’t play.']],note:'اختر أداة النفي بحسب الفاعل، ثم استخدم الفعل بصيغته الأساسية.'},
{title:'النفي مع المفعول به',body:'إذا كان للفعل مفعول به، نضعه بعد الفعل كما في الجملة المثبتة. أداة النفي تأتي قبل الفعل، والمفعول به يأتي بعده.',rule:"Subject + don't / doesn't + verb + object",examples:[['I don’t eat bread.','أنا لا آكل خبزًا.'],['She doesn’t drink milk.','هي لا تشرب حليبًا.'],['He doesn’t like it.','هو لا يحبه.'],['They don’t see me.','هم لا يرونني.']],note:'لا تنقل المفعول به إلى ما قبل الفعل.'},
{title:'النفي مع الأسماء',body:'إذا كان الفاعل اسم شخص واحد نستخدم doesn’t، وإذا كان الفاعل اسمين أو اسم جمع نستخدم don’t.',rule:"Ali / Sara → doesn't\nAli and Sara / The boys → don't",examples:[['Ali doesn’t work.','علي لا يعمل.'],['Sara doesn’t play.','سارة لا تلعب.'],['Ali and Sara don’t work.','علي وسارة لا يعملان.'],['The boys don’t play.','الأولاد لا يلعبون.']],note:'عامل الاسم المفرد مثل He أو She، والاسم الجمع مثل They.'},
{title:'لا تخلط بين Don’t وBe Not',body:'نستخدم don’t وdoesn’t لنفي الأفعال العادية مثل work وplay وeat. أما am وis وare فننفيها بوضع not بعدها مباشرة.',rule:"ordinary verb → don't / doesn't\nam / is / are → am not / is not / are not",examples:[['She doesn’t work.','هي لا تعمل.'],['She is not tired.','هي ليست متعبة.'],['I don’t play.','أنا لا ألعب.'],['I am not tired.','أنا لست متعبًا.']],note:'لا تقل She doesn’t is tired أو I don’t am tired.'},
{title:'ملخص قاعدة النفي',body:'حدد الفاعل: مع I وYou وWe وThey استخدم don’t، ومع He وShe وIt استخدم doesn’t. ثم ضع الفعل الأساسي دون s، وبعده المفعول به إن وجد.',rule:"I / You / We / They + don't + verb\nHe / She / It + doesn't + verb",examples:[['We don’t eat apples.','نحن لا نأكل التفاح.'],['He doesn’t drink water.','هو لا يشرب الماء.'],['Ali doesn’t read books.','علي لا يقرأ كتبًا.'],['The children don’t sleep.','الأطفال لا ينامون.']],note:'تذكّر أن don’t وdoesn’t خاصتان بنفي الأفعال العادية في المضارع البسيط.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson27===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson27=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='26';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_28_CARDS_V1: present simple questions with do and does. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'كيف نسأل عن الأفعال في المضارع البسيط؟',body:'لصياغة سؤال إجابته نعم أو لا عن فعل عادي، نضع Do أو Does في بداية السؤال، ثم الفاعل، ثم الفعل الأساسي دون s.',rule:'Do / Does + Subject + base verb + ?',examples:[['You work. → Do you work?','أنت تعمل. → هل تعمل؟'],['She plays. → Does she play?','هي تلعب. → هل تلعب؟']],note:'نبدأ بـDo أو Does، ولا نستخدم هذه الطريقة مع am أو is أو are.'},
{title:'Do مع I وYou وWe وThey',body:'نستخدم Do مع I وYou وWe وThey. يأتي بعدها الفاعل، ثم الفعل بصيغته الأساسية.',rule:'Do + I / You / We / They + verb?',examples:[['Do I work?','هل أعمل؟'],['Do you play?','هل تلعب؟'],['Do we run?','هل نركض؟'],['Do they sleep?','هل ينامون؟']],note:'يبقى الفعل دون s بعد Do.'},
{title:'Does مع He وShe وIt',body:'نستخدم Does مع He وShe وIt. وبعد Does نضع الفاعل ثم الفعل الأساسي دون s.',rule:'Does + He / She / It + base verb?',examples:[['Does he work?','هل يعمل؟'],['Does she play?','هل تلعب؟'],['Does it run?','هل يركض؟']],note:'Does تحمل علامة s، لذلك لا نضيف s إلى الفعل بعدها.'},
{title:'أخطاء شائعة في السؤال',body:'لا تضف s إلى الفعل بعد Does، ولا تستخدم Do مع المفرد الغائب، ولا تترك الفعل المساعد خارج السؤال.',rule:'Does he work? ✓\nDoes he works? ✗\nDo he work? ✗',examples:[['Do you work? ✓','هل تعمل؟'],['Does you work? ✗','الصحيح: Do you work?'],['Does she play? ✓','هل تلعب؟'],['Does she plays? ✗','الصحيح: Does she play?']],note:'اختر Do أو Does أولًا، ثم استخدم الفعل الأساسي.'},
{title:'السؤال مع المفعول به',body:'إذا كان للفعل مفعول به، نضعه بعد الفعل كما في الجملة المثبتة. لا نغيّر ترتيب المفعول به.',rule:'Do / Does + subject + verb + object?',examples:[['Do you eat bread?','هل تأكل خبزًا؟'],['Does she drink milk?','هل تشرب الحليب؟'],['Does he like it?','هل يحبه؟'],['Do they see me?','هل يرونني؟']],note:'المفعول به أو ضميره يأتي بعد الفعل.'},
{title:'الأسئلة مع أسماء الأشخاص والمجموعات',body:'إذا كان الفاعل اسم شخص واحد نستخدم Does، وإذا كان اسمين أو اسم جمع نستخدم Do.',rule:'Ali / Sara → Does\nAli and Sara / The boys → Do',examples:[['Does Ali work?','هل يعمل علي؟'],['Does Sara play?','هل تلعب سارة؟'],['Do Ali and Sara work?','هل يعمل علي وسارة؟'],['Do the boys play?','هل يلعب الأولاد؟']],note:'عامل الاسم المفرد مثل He أو She، والجمع مثل They.'},
{title:'الإجابات القصيرة',body:'نجيب بـYes أو No، ثم نذكر الضمير والفعل المساعد. لا نكرر الفعل الأساسي في الإجابة القصيرة.',rule:'Yes, + subject + do / does.\nNo, + subject + don’t / doesn’t.',examples:[['Do you work?','هل تعمل؟'],['Yes, I do. / No, I don’t.','نعم. / لا.'],['Does she work?','هل تعمل؟'],['Yes, she does. / No, she doesn’t.','نعم. / لا.'],['Do they play?','هل يلعبون؟'],['Yes, they do. / No, they don’t.','نعم. / لا.']],note:'لا تجب Yes, I work في نمط الإجابة القصيرة الذي نتدرب عليه؛ استخدم Yes, I do.'},
{title:'الفرق بين Do/Does وIs/Are',body:'نستخدم Do وDoes مع الأفعال العادية مثل work وplay وeat. أما am وis وare فنقدمها مباشرة إلى بداية السؤال.',rule:'ordinary verb → Do / Does\nam / is / are → move the be verb',examples:[['Does she work?','هل تعمل؟'],['Is she tired?','هل هي متعبة؟'],['Do you play?','هل تلعب؟'],['Are you ready?','هل أنت مستعد؟']],note:'لا تقل Does she is tired أو Do you are ready.'},
{title:'ملخص أسئلة المضارع البسيط',body:'حدد الفاعل: استخدم Do مع I وYou وWe وThey، واستخدم Does مع He وShe وIt. ثم ضع الفعل الأساسي دون s، وأضف المفعول به إن وجد.',rule:'Do + I / You / We / They + verb?\nDoes + He / She / It + verb?',examples:[['Do we eat apples?','هل نأكل التفاح؟'],['Does he drink water?','هل يشرب الماء؟'],['Do the children sleep?','هل ينام الأطفال؟']],note:'هذه القاعدة خاصة بالسؤال عن الأفعال العادية في المضارع البسيط.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson28===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson28=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='27';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_29_CARDS_V1: past simple affirmative, verb form 2. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'التصاريف الثلاثة للفعل',body:'لكثير من الأفعال الإنجليزية ثلاثة تصاريف. نستخدم التصريف الأول في المضارع، والتصريف الثاني في الماضي البسيط، أما الثالث فله استخدامات أخرى سندرسها لاحقًا.',rule:'V1 = base form\nV2 = past simple\nV3 = past participle',examples:[['work – worked – worked','يعمل – عمل'],['play – played – played','يلعب – لعب'],['go – went – gone','يذهب – ذهب'],['eat – ate – eaten','يأكل – أكل']],note:'هذا الدرس يركز على التصريف الثاني V2.'},
{title:'قاعدة الجملة في الماضي',body:'في الجملة المثبتة بالماضي البسيط نستخدم التصريف الثاني للفعل بعد الفاعل مباشرة. ولا يتغير التصريف بحسب الضمير.',rule:'Subject + Verb 2',examples:[['I worked.','أنا عملت.'],['He worked.','هو عمل.'],['They worked.','هم عملوا.'],['Sara worked.','سارة عملت.']],note:'لا نضيف s إلى الفعل في الماضي مع He أو She أو It.'},
{title:'الأفعال المنتظمة: إضافة ed',body:'في كثير من الأفعال المنتظمة نضيف ed إلى نهاية الفعل لتكوين التصريف الثاني.',rule:'verb + ed',examples:[['work → worked','يعمل → عمل'],['play → played','يلعب → لعب'],['walk → walked','يمشي → مشى'],['open → opened','يفتح → فتح'],['clean → cleaned','ينظف → نظف'],['cook → cooked','يطبخ → طبخ']],note:'في الأفعال المنتظمة يكون التصريف الثاني والثالث متشابهين غالبًا.'},
{title:'الفعل الذي ينتهي بحرف e',body:'إذا كان الفعل ينتهي بحرف e، نضيف d فقط؛ لأن حرف e موجود بالفعل في نهاية الكلمة.',rule:'verb ending in e + d',examples:[['like → liked','يحب → أحب'],['live → lived','يعيش → عاش'],['love → loved','يحب → أحب'],['move → moved','ينقل → نقل'],['dance → danced','يرقص → رقص'],['arrive → arrived','يصل → وصل']],note:'لا تكتب likeded؛ أضف d فقط بعد e.'},
{title:'الفعل الذي ينتهي بحرف y',body:'إذا انتهى الفعل بحرف y وقبله حرف ساكن، نحذف y ونضيف ied. أما إذا سبق y حرف علة، فنضيف ed فقط.',rule:'consonant + y → ied\nvowel + y → yed',examples:[['study → studied','يدرس → درس'],['cry → cried','يبكي → بكى'],['try → tried','يحاول → حاول'],['carry → carried','يحمل → حمل'],['play → played','يلعب → لعب'],['enjoy → enjoyed','يستمتع → استمتع']],note:'قارن study وplay: في study قبل y حرف ساكن، وفي play قبل y حرف علة.'},
{title:'متى نضاعف الحرف الأخير؟',body:'في بعض الأفعال القصيرة التي تنتهي بنمط حرف ساكن ثم حرف علة ثم حرف ساكن، نكرر الحرف الأخير قبل إضافة ed.',rule:'C + V + C → double final consonant + ed',examples:[['stop → stopped','يتوقف → توقف'],['plan → planned','يخطط → خطط'],['shop → shopped','يتسوق → تسوق']],note:'هذه قاعدة إملائية لها شروط تتعلق بطول الكلمة وموقع النبر؛ الأمثلة هنا من الأفعال القصيرة الشائعة.'},
{title:'الأفعال غير المنتظمة',body:'بعض الأفعال لا تتبع قاعدة ed، بل يتغير شكلها في الماضي. يجب حفظ التصريف الثاني لكل فعل.',rule:'irregular verb → memorize V2',examples:[['go → went','يذهب → ذهب'],['eat → ate','يأكل → أكل'],['see → saw','يرى → رأى'],['drink → drank','يشرب → شرب'],['write → wrote','يكتب → كتب'],['come → came','يأتي → أتى'],['buy → bought','يشتري → اشترى'],['have → had','يملك → امتلك']],note:'لا تقل goed أو eated؛ استخدم went وate.'},
{title:'كلمات تدل على الماضي',body:'تساعدنا بعض الكلمات على معرفة أن الجملة تتحدث عن الماضي، وغالبًا تأتي في نهاية الجملة.',rule:'yesterday / last night / last week / ago',examples:[['I worked yesterday.','أنا عملت أمس.'],['She slept last night.','هي نامت الليلة الماضية.'],['We visited last week.','نحن زرنا الأسبوع الماضي.'],['They went two days ago.','هم ذهبوا قبل يومين.']],note:'تأتي ago بعد المدة: two days ago = قبل يومين.'},
{title:'الماضي مع المفعول به',body:'يمكن أن يأتي بعد الفعل الماضي مفعول به كما في المضارع. يبقى ترتيب الجملة: فاعل ثم التصريف الثاني ثم المفعول به.',rule:'Subject + Verb 2 + Object',examples:[['I ate an apple.','أنا أكلت تفاحة.'],['She drank water.','هي شربت ماءً.'],['We cleaned the room.','نحن نظفنا الغرفة.'],['He wrote a letter.','هو كتب رسالة.'],['They bought a car.','هم اشتروا سيارة.']],note:'الفعل في التصريف الثاني لا يتغير مع المفرد أو الجمع.'},
{title:'أخطاء شائعة في الماضي',body:'لا تستخدم صيغة المضارع مع كلمة تدل على الماضي، ولا تضف ed إلى فعل غير منتظم، ولا تطبق قاعدة الإملاء بطريقة خاطئة.',rule:'worked ✓　 |　 works ✗ (yesterday)\nwent ✓　 |　 goed ✗\nstudied ✓　 |　 studyed ✗',examples:[['He worked yesterday. ✓','هو عمل أمس.'],['He works yesterday. ✗','الصحيح: worked.'],['I went home. ✓','أنا ذهبت إلى البيت.'],['I goed home. ✗','الصحيح: went.']],note:'تأكد هل الفعل منتظم أم غير منتظم قبل كتابة الماضي.'},
{title:'ملخص الماضي البسيط المثبت',body:'ابدأ بالفاعل، ثم ضع التصريف الثاني. الأفعال المنتظمة تأخذ ed أو d أو ied أو تضاعف الحرف الأخير وفق القاعدة، أما غير المنتظمة فيجب حفظها.',rule:'Subject + V2 + (Object) + time expression',examples:[['She studied yesterday.','هي درست أمس.'],['He stopped the car.','هو أوقف السيارة.'],['They went home.','هم ذهبوا إلى البيت.'],['We bought a book last week.','نحن اشترينا كتابًا الأسبوع الماضي.']],note:'التصريف الثاني واحد مع جميع الضمائر؛ لا تضف s في الماضي.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson29===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson29=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='28';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();


/* CUE_A1_LESSON_30_CARDS_V1: past simple negatives and questions with did. */
(function(){
'use strict';const pane=document.getElementById('pane-home');if(!pane)return;
const cards=[
{title:'كيف ننفي ونسأل في الماضي؟',body:'في النفي والسؤال نستخدم did مع جميع الضمائر. وعندما نستخدم did يعود الفعل إلى التصريف الأول، لأن did هي التي تحمل معنى الماضي.',rule:"Negative: Subject + didn't + V1\nQuestion: Did + Subject + V1?",examples:[['She worked yesterday.','هي عملت أمس.'],["She didn't work yesterday.",'هي لم تعمل أمس.'],['Did she work yesterday?','هل عملت أمس؟']],note:'لا نستخدم التصريف الثاني بعد did أو didn’t.'},
{title:'ما الذي يتغير في الجملة؟',body:'في الجملة المثبتة نستخدم التصريف الثاني. في النفي نضيف didn’t بعد الفاعل ونرجع إلى التصريف الأول. وفي السؤال نضع Did في البداية ونستخدم التصريف الأول.',rule:'worked → didn’t work → Did ... work?',examples:[['She worked yesterday.','هي عملت أمس.'],["She didn't work yesterday.",'هي لم تعمل أمس.'],['Did she work yesterday?','هل عملت أمس؟'],['They cleaned the room.','هم نظفوا الغرفة.'],["They didn't clean the room.",'هم لم ينظفوا الغرفة.'],['Did they clean the room?','هل نظفوا الغرفة؟']],note:'الماضي يظهر في did، لذلك لا نحتاج إلى ed أو التصريف الثاني في النفي والسؤال.'},
{title:'النفي باستخدام Didn’t',body:'نستخدم didn’t، وهي اختصار did not، مع جميع الضمائر. يأتي بعدها الفعل الأساسي دون ed أو أي صيغة ماضٍ.',rule:"Subject + didn't + Verb 1",examples:[['I didn’t work.','أنا لم أعمل.'],['She didn’t play.','هي لم تلعب.'],['They didn’t walk.','هم لم يمشوا.'],['He didn’t go.','هو لم يذهب.']],note:'didn’t لا تتغير مع I أو He أو They؛ إنها نفسها مع الجميع.'},
{title:'النفي مع المفعول به',body:'إذا احتوت الجملة على مفعول به، نضعه بعد الفعل الأساسي كما هو. وينطبق ذلك على الأفعال المنتظمة وغير المنتظمة.',rule:"Subject + didn't + V1 + Object",examples:[['I didn’t eat an apple.','أنا لم آكل تفاحة.'],['She didn’t drink milk.','هي لم تشرب الحليب.'],['We didn’t see the film.','نحن لم نشاهد الفيلم.'],['He didn’t write a letter.','هو لم يكتب رسالة.']],note:'نقول didn’t eat وليس didn’t ate؛ لأن الفعل يعود إلى التصريف الأول.'},
{title:'السؤال باستخدام Did',body:'لصياغة سؤال عن حدث في الماضي، نضع Did في بداية الجملة، ثم الفاعل، ثم الفعل الأساسي.',rule:'Did + Subject + Verb 1 + ?',examples:[['Did you work?','هل عملت؟'],['Did she play?','هل لعبت؟'],['Did they walk?','هل مشوا؟'],['Did he go?','هل ذهب؟']],note:'Did واحدة مع جميع الضمائر، والفعل بعدها دون ed.'},
{title:'السؤال مع المفعول به',body:'يمكن أن يأتي المفعول به بعد الفعل في السؤال، ولا نغير ترتيبه. نبدأ بـDid ثم الفاعل ثم الفعل ثم المفعول به.',rule:'Did + Subject + Verb 1 + Object?',examples:[['Did you eat the apple?','هل أكلت التفاحة؟'],['Did she drink tea?','هل شربت الشاي؟'],['Did they see the car?','هل شاهدوا السيارة؟'],['Did he write the letter?','هل كتب الرسالة؟']],note:'المفعول به يأتي بعد الفعل كما في الجملة المثبتة.'},
{title:'الإجابات القصيرة',body:'نجيب عن سؤال الماضي بـYes أو No، ثم الضمير، ثم did أو didn’t. لا نعيد الفعل الأساسي في الإجابة القصيرة.',rule:"Yes, + subject + did.\nNo, + subject + didn't.",examples:[['Did you work?','هل عملت؟'],['Yes, I did.','نعم.'],["No, I didn't.",'لا.'],['Did she play?','هل لعبت؟'],['Yes, she did. / No, she didn’t.','نعم. / لا.']],note:'استخدم did في الإجابة الإيجابية، وdidn’t في الإجابة السلبية.'},
{title:'Did مع الأسماء المفردة والجمع',body:'لا تتغير did بحسب عدد الأشخاص. نستخدمها مع اسم شخص واحد، ومع اسمين أو مجموعة.',rule:'Did + Ali + V1?\nDid + Ali and Sara + V1?',examples:[['Did Ali work yesterday?','هل عمل علي أمس؟'],["Ali didn't work yesterday.",'علي لم يعمل أمس.'],['Did Ali and Sara play?','هل لعب علي وسارة؟'],["The boys didn't walk.",'الأولاد لم يمشوا.']],note:'Did ثابتة مع المفرد والجمع؛ لا تستخدم does في الماضي.'},
{title:'أخطاء شائعة في الماضي',body:'لا تستخدم التصريف الثاني بعد did أو didn’t. ولا تنفِ الجملة بوضع not وحدها قبل الفعل في هذا التركيب.',rule:"didn't + V1 ✓\nDidn't + V2 ✗\nDid + subject + V1? ✓",examples:[['He didn’t work. ✓','هو لم يعمل.'],['He didn’t worked. ✗','الصحيح: didn’t work.'],['Did he go? ✓','هل ذهب؟'],['Did he went? ✗','الصحيح: Did he go?']],note:'حتى الأفعال غير المنتظمة تعود إلى التصريف الأول بعد did: go وليس went.'},
{title:'الفرق بين المضارع والماضي في النفي والسؤال',body:'في المضارع البسيط نستخدم do أو does، أما في الماضي البسيط فنستخدم did مع الجميع. وبعد أداة المساعدة نستخدم الفعل الأساسي.',rule:'Present: do / does + V1\nPast: did + V1',examples:[['Does she work?','هل تعمل؟'],['Did she work?','هل عملت؟'],["She doesn't work.",'هي لا تعمل.'],["She didn't work.",'هي لم تعمل.']],note:'لا تستخدم do أو does عندما يكون السؤال أو النفي عن الماضي.'},
{title:'ملخص النفي والسؤال في الماضي',body:'للنفي استخدم didn’t بعد الفاعل، وللسؤال استخدم Did في البداية. في الحالتين استخدم التصريف الأول للفعل، ثم أضف المفعول به إن وجد.',rule:"Subject + didn't + V1\nDid + Subject + V1?",examples:[['They didn’t buy a car.','هم لم يشتروا سيارة.'],['Did they buy a car?','هل اشتروا سيارة؟'],['Yes, they did.','نعم.'],["No, they didn't.",'لا.']],note:'did تحمل معنى الماضي؛ لذلك لا تجمع معها التصريف الثاني.'}
];
let active=false,queued=false;function schedule(){if(!active||queued)return;queued=true;setTimeout(()=>{queued=false;render();},35);}
function render(){if(!active)return;const count=pane.querySelector('.gr-count'),card=pane.querySelector('.gr-card');if(!count||!card)return;const m=count.textContent.match(/البطاقة\s*(\d+)\s*من\s*(\d+)/);if(!m)return;const n=+m[1],d=cards[n-1];if(!d||card.dataset.cueA1Lesson30===String(n))return;const ex=d.examples.map(x=>'<div class="cue-a1-example"><p class="cue-a1-en" dir="ltr">'+x[0]+'</p><p class="cue-a1-ar" dir="rtl">'+x[1]+'</p></div>').join('');card.className='gr-card cue-a1-pronoun-card';card.dataset.cueA1Lesson30=String(n);card.innerHTML='<h2 class="cue-a1-title">'+d.title+'</h2><p class="cue-a1-copy">'+d.body+'</p><p class="cue-a1-rule" style="white-space:pre-line">'+d.rule+'</p>'+ex+'<p class="cue-a1-note"><b>تذكّر:</b> '+d.note+'</p>';}
pane.addEventListener('click',e=>{const t=e.target&&e.target.closest?e.target.closest('[data-act]'):null;if(!t)return;const a=t.dataset.act;if(a==='open'){active=t.dataset.i==='29';if(active)schedule();}else if(a==='levels'||a==='list')active=false;else if(a==='next'||a==='prev')schedule();});
new MutationObserver(schedule).observe(pane,{childList:true,subtree:true,characterData:true});
})();
