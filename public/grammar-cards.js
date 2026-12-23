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