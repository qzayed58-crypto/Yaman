/* بطاقتا البداية لدروس المستوى الثالث B1: رسم الفكرة + شرح بالخطوات، ثم أمثلة أخرى في جدول.
   نفس ترميز grammar-a1-cards.js، ومعه flow: [العنوان، المثال، الترجمة] لكل محطة في الرسم. */
window.CUE_B1 = {
81: { intro: 'عمل بدأ في الماضي وما زال مستمرًا حتى الآن.',
  flow: ['خط الزمن', [['بدأ قبل ساعة', '{s:I} {v:started} waiting.', 'بدأت أنتظر'], ['طوال المدة', '{s:I} {h:have been} {v:waiting} {l:for} an hour.', 'أنتظر منذ ساعة'], ['الآن', '{s:I} {h:am} still {v:waiting}.', 'ما زلت أنتظر']]],
  steps: [['اختر have أو has حسب الفاعل', '{s:She} {h:has}', 'مع he / she / it نضع has'], ['أضف been دائمًا', '{s:She} {h:has been}', 'لا تتغير'], ['ثم الفعل مع ing', '{s:She} {h:has been} {v:studying}.', 'هي تدرس (منذ فترة).'], ['حدّد المدة أو البداية', '{s:She} {h:has been} {v:studying} {l:since} morning.', 'هي تدرس منذ الصباح.']],
  tip: 'for مع طول المدة، وsince مع نقطة البداية.', try: ['It ___ (rain) for two hours.', '{s:It} {h:has been} {v:raining} {l:for} two hours.', 'تمطر منذ ساعتين.'],
  cols: 's:الفاعل,h:المساعد,v:الفعل,o:المدة', rows: [['I|have been|working|for a week', 'أعمل منذ أسبوع.'], ['He|has been|sleeping|since noon', 'هو نائم منذ الظهر.'], ['We|have been|waiting|for ages', 'ننتظر منذ وقت طويل.'], ['They|haven’t been|playing|lately', 'لم يلعبوا مؤخرًا.']] },

82: { intro: 'حدثان في الماضي: الأسبق منهما نضعه في الماضي التام.',
  flow: ['خط الزمن', [['الحدث الأول', 'The train {h:had} {v:left}.', 'غادر القطار'], ['الحدث الثاني', '{s:I} {v:arrived}.', 'وصلتُ'], ['الآن', '{s:I} {h:am} telling the story.', 'أحكي ما حدث']]],
  steps: [['حدّد أيّ الحدثين وقع أولًا', 'The film {h:had} {v:started}.', 'بدأ الفيلم (أولًا)'], ['الأسبق: had + التصريف الثالث', '{s:She} {h:had} {v:finished} her work.', 'كانت قد أنهت عملها.'], ['الأحدث: ماضٍ بسيط', '{l:When} {s:I} {v:called}, {s:she} {h:had} {v:left}.', 'عندما اتصلت كانت قد غادرت.']],
  tip: 'had لا تتغير مع أي فاعل.', try: ['When we arrived, they ___ (eat).', '{s:They} {h:had} {v:eaten}.', 'كانوا قد أكلوا.'],
  cols: 'l:الرابط,o:الحدث الأحدث,h:had,v:التصريف الثالث', rows: [['before|he called|had|left', 'غادرت قبل أن يتصل.'], ['after|we arrived|had|gone', 'ذهبوا (وتبيّن ذلك) بعد وصولنا.'], ['by the time|she woke|had|cooked', 'حين استيقظت كان قد طبخ.'], ['because|he was late|had|missed', 'تأخر لأنه كان قد فاته (الباص).']] },

83: { intro: 'عمل ظلّ مستمرًا حتى لحظة معيّنة في الماضي.',
  flow: ['خط الزمن', [['بدأ الانتظار', '{s:I} {v:started} waiting.', 'بدأت أنتظر'], ['استمر ساعة', '{s:I} {h:had been} {v:waiting}.', 'كنت أنتظر'], ['ثم حدث', 'The bus {v:came}.', 'جاءت الحافلة'], ['الآن', '{s:I} {h:am} at home.', 'أنا في البيت']]],
  steps: [['ضع had مع كل فاعل', '{s:He} {h:had}', ''], ['أضف been', '{s:He} {h:had been}', ''], ['ثم الفعل مع ing', '{s:He} {h:had been} {v:running}.', 'كان يركض.'], ['اربطه بنتيجته في الماضي', '{s:He} {v:was} tired {l:because} {s:he} {h:had been} {v:running}.', 'كان متعبًا لأنه كان يركض.']],
  tip: 'النتيجة في الماضي البسيط، والسبب المستمر قبلها بـ had been.', try: ['She ___ (cry), so her eyes were red.', '{s:She} {h:had been} {v:crying}.', 'كانت تبكي.'],
  cols: 'o:النتيجة,s:الفاعل,h:المساعد,v:السبب', rows: [['The ground was wet|it|had been|raining', 'كانت الأرض مبتلة لأنها كانت تمطر.'], ['He failed|he|hadn’t been|studying', 'رسب لأنه لم يكن يذاكر.'], ['They were hungry|they|had been|fasting', 'كانوا جائعين لأنهم كانوا صائمين.']] },

85: { title: 'used to وأخواتها', intro: 'ثلاثة تراكيب متشابهة الشكل ومختلفة المعنى.',
  flow: ['ثلاثة معانٍ', [['عادة انتهت', '{s:I} {h:used to} {v:play}.', 'كنت ألعب (ولم أعد)'], ['أصبحتُ معتادًا', '{s:I} {h:am used to} {v:playing}.', 'أنا معتاد على اللعب'], ['أتعوّد الآن', '{s:I} {h:am getting used to} {v:playing}.', 'بدأت أتعوّد على اللعب']]],
  steps: [['عادة قديمة: used to + فعل أول', '{s:She} {h:used to} {v:live} here.', 'كانت تسكن هنا.'], ['معتاد: be used to + ing', '{s:He} {h:is used to} {v:working} late.', 'هو معتاد على العمل متأخرًا.'], ['يتعوّد: get used to + ing', '{s:You} {h:will get used to} it.', 'ستتعوّد عليه.']],
  tip: 'بعد did وdidn’t نكتب use to بلا d.', try: ['I am used to ___ (get) up early.', '{s:I} {h:am used to} {v:getting up} early.', 'أنا معتاد على الاستيقاظ مبكرًا.'],
  cols: 'o:التركيب,v:بعده,o:مثال', rows: [['used to|verb 1|used to swim', 'كنت أسبح.'], ['be used to|verb-ing / noun|is used to noise', 'معتاد على الضجيج.'], ['get used to|verb-ing / noun|got used to waking', 'تعوّد على الاستيقاظ.'], ['didn’t use to|verb 1|didn’t use to read', 'لم أكن أقرأ.']] },

86: { intro: 'المستمر: عمل جارٍ في لحظة قادمة. التام: عمل ينتهي قبل موعد قادم.',
  flow: ['خط الزمن القادم', [['قبل الثامنة', '{s:I} {h:will have} {v:finished}.', 'سأكون قد أنهيت'], ['عند الثامنة', '{s:I} {h:will be} {v:watching} TV.', 'سأكون أشاهد التلفاز']]],
  steps: [['للعمل الجاري: will be + ing', '{s:She} {h:will be} {v:sleeping} {l:at} ten.', 'ستكون نائمة في العاشرة.'], ['للعمل المكتمل: will have + التصريف الثالث', '{s:She} {h:will have} {v:left} {l:by} ten.', 'ستكون قد غادرت قبل العاشرة.'], ['النفي: won’t في الحالتين', '{s:They} {h:won’t have} {v:arrived}.', 'لن يكونوا قد وصلوا.']],
  tip: 'at تناسب المستمر، وby (بحلول) تناسب التام.', try: ['By 2030, he ___ (finish) university.', '{s:He} {h:will have} {v:finished} university.', 'سيكون قد أنهى الجامعة.'],
  cols: 'l:الوقت,h:المساعد,v:الفعل,o:النوع', rows: [['at noon|will be|eating|مستمر', 'سأكون آكل وقت الظهر.'], ['this time tomorrow|will be|flying|مستمر', 'سأكون في الطائرة مثل هذا الوقت غدًا.'], ['by noon|will have|eaten|تام', 'سأكون قد أكلت قبل الظهر.'], ['by Friday|will have|written|تام', 'سأكون قد كتبت قبل الجمعة.']] },

87: { intro: 'الحدثان في المستقبل، لكن بعد كلمة الوقت نستخدم المضارع.',
  flow: ['ترتيب الحدثين', [['أولًا (مضارع)', '{l:When} {s:he} {v:arrives},', 'عندما يصل'], ['ثم (will)', '{s:I} {h:will} {v:call} you.', 'سأتصل بك']]],
  steps: [['ابدأ بكلمة الوقت', '{l:As soon as}', 'فور أن'], ['بعدها مضارع بسيط بلا will', '{l:As soon as} {s:she} {v:comes},', 'فور أن تأتي'], ['الجملة الأخرى بـ will', '{s:we} {h:will} {v:eat}.', 'سنأكل.']],
  tip: 'لا تضع will بعد when / before / after / until.', try: ['Wait until I ___ (finish).', '{l:until} {s:I} {v:finish}', 'حتى أنتهي'],
  cols: 'l:كلمة الوقت,v:المضارع,h:الجملة الرئيسية', rows: [['when|it stops|we will go', 'سنذهب عندما يتوقف.'], ['before|you leave|I will help', 'سأساعد قبل أن تغادر.'], ['after|we eat|we will study', 'سنذاكر بعد أن نأكل.'], ['until|he comes|she will wait', 'ستنتظر حتى يأتي.']] },

88: { intro: 'نتخيّل شيئًا غير واقعي الآن، ونتيجته.',
  flow: ['من الخيال إلى النتيجة', [['الواقع', '{s:I} {h:don’t} {v:have} a car.', 'ليس عندي سيارة'], ['نتخيّل', '{l:If} {s:I} {v:had} a car,', 'لو كانت عندي سيارة'], ['النتيجة', '{s:I} {h:would} {v:drive} to work.', 'لقدتُ إلى العمل']]],
  steps: [['بعد If: ماضٍ بسيط', '{l:If} {s:she} {v:studied},', 'لو ذاكرت'], ['في النتيجة: would + فعل أول', '{s:she} {h:would} {v:pass}.', 'لنجحت.'], ['مع be نفضّل were', '{l:If} {s:I} {v:were} you, {s:I} {h:would} {v:wait}.', 'لو كنت مكانك لانتظرت.']],
  tip: 'الشكل ماضٍ، لكن المعنى عن الحاضر أو المستقبل.', try: ['If I ___ (be) rich, I would travel.', '{l:If} {s:I} {v:were} rich', 'لو كنت غنيًا'],
  cols: 'l:الشرط,o:ماضٍ بسيط,h:المساعد,v:النتيجة', rows: [['If|it were cheaper,|would|buy', 'لو كان أرخص لاشتريته.'], ['If|we had time,|could|visit', 'لو كان عندنا وقت لاستطعنا الزيارة.'], ['If|he asked,|might|help', 'لو طلب فربما ساعدت.']] },

89: { intro: 'نتخيّل ماضيًا لم يحدث، ونتيجته التي لم تحدث.',
  flow: ['من الخيال إلى النتيجة', [['ما حدث فعلًا', '{s:I} {h:didn’t} {v:study}.', 'لم أذاكر'], ['نتخيّل العكس', '{l:If} {s:I} {h:had} {v:studied},', 'لو كنت ذاكرت'], ['النتيجة المتخيَّلة', '{s:I} {h:would have} {v:passed}.', 'لكنت نجحت']]],
  steps: [['بعد If: had + التصريف الثالث', '{l:If} {s:they} {h:had} {v:left} early,', 'لو غادروا مبكرًا'], ['النتيجة: would have + التصريف الثالث', '{s:they} {h:would have} {v:arrived}.', 'لكانوا وصلوا.'], ['للنفي أضف not', '{s:He} {h:wouldn’t have} {v:fallen}.', 'لما سقط.']],
  tip: 'لا تضع would بعد If.', try: ['If she had called, I ___ (answer).', '{s:I} {h:would have} {v:answered}.', 'لكنت أجبت.'],
  cols: 'o:النتيجة بـ,o:معناها,o:مثال', rows: [['would have|لكان|would have won', 'لكان فاز.'], ['could have|لاستطاع|could have won', 'لاستطاع أن يفوز.'], ['might have|لربما|might have won', 'لربما فاز.']] },

90: { intro: 'المختلطة: الشرط في زمن والنتيجة في زمن. وwish: نتمنى غير الواقع.',
  flow: ['ماضٍ يؤثر على الحاضر', [['الماضي', '{l:If} {s:I} {h:had} {v:saved} money,', 'لو كنت ادّخرت'], ['الحاضر', '{s:I} {h:would} {v:be} rich now.', 'لكنت غنيًا الآن']]],
  steps: [['ماضٍ ← نتيجة الآن', '{l:If} {s:he} {h:had} {v:slept}, {s:he} {h:would} {v:be} fine now.', 'لو نام لكان بخير الآن.'], ['wish للحاضر: ماضٍ بسيط', '{s:I} {v:wish} {s:I} {v:had} a car.', 'ليت عندي سيارة.'], ['wish للماضي: had + التصريف الثالث', '{s:I} {v:wish} {s:I} {h:had} {v:studied}.', 'ليتني ذاكرت.'], ['wish + would: الانزعاج', '{s:I} {v:wish} {s:you} {h:would} {v:stop}.', 'ليتك تتوقف.']],
  tip: 'بعد wish ارجع بالزمن خطوة إلى الوراء.', try: ['I don’t know. I wish I ___.', '{s:I} {v:wish} {s:I} {v:knew}.', 'ليتني أعرف.'],
  cols: 'o:الواقع,v:التمني', rows: [['I am short.|I wish I were tall.', 'ليتني طويل.'], ['I forgot.|I wish I had remembered.', 'ليتني تذكّرت.'], ['It is raining.|I wish it would stop.', 'ليته يتوقف.'], ['I have no time.|If only I had time!', 'يا ليت عندي وقتًا!']] },

92: { intro: 'نهتم بالشيء الذي وقع عليه الفعل، لا بمن فعله.',
  flow: ['التحويل', [['معلوم', '{s:Ali} {v:writes} {o:a letter}.', 'علي يكتب رسالة'], ['مجهول', '{o:A letter} {h:is} {v:written}.', 'تُكتَب رسالة']]],
  steps: [['قدّم المفعول به', '{o:A letter} ...', 'رسالة ...'], ['ضع be بزمن الجملة', '{o:A letter} {h:is} ...', ''], ['ثم التصريف الثالث', '{o:A letter} {h:is} {v:written}.', 'تُكتب رسالة.'], ['الفاعل بـ by إن كان مهمًا', '{o:A letter} {h:is} {v:written} {l:by} Ali.', 'يكتب الرسالةَ عليٌّ.']],
  tip: 'be تتبع الزمن والشيء الجديد، والفعل دائمًا تصريف ثالث.', try: ['They built the house. → The house ___.', 'The house {h:was} {v:built}.', 'بُني البيت.'],
  cols: 'o:الزمن,h:be,v:التصريف الثالث', rows: [['المضارع|am / is / are|cleaned', 'يُنظَّف.'], ['الماضي|was / were|cleaned', 'نُظِّف.'], ['المستقبل|will be|cleaned', 'سيُنظَّف.'], ['النفي|isn’t|cleaned', 'لا يُنظَّف.']] },

93: { intro: 'نفس المبني للمجهول، لكن be تأخذ كل الأزمنة.',
  flow: ['الثابت والمتغيّر', [['يتغيّر: be', '{h:is} · {h:has been} · {h:is being} · {h:must be}', 'حسب الزمن'], ['ثابت: التصريف الثالث', '{v:cleaned}', 'لا يتغير']]],
  steps: [['تام: has / have been', 'The room {h:has been} {v:cleaned}.', 'قد نُظفت الغرفة.'], ['مستمر: being', 'The room {h:is being} {v:cleaned}.', 'تُنظَّف الغرفة الآن.'], ['مع الناقص: modal + be', 'The room {h:must be} {v:cleaned}.', 'يجب أن تُنظَّف الغرفة.']],
  tip: 'اسأل: ما زمن الجملة؟ ثم ضع be بهذا الزمن.', try: ['They are building a school. → A school ___.', 'A school {h:is being} {v:built}.', 'تُبنى مدرسة الآن.'],
  cols: 'h:be,v:الفعل,o:متى', rows: [['has been|sold|انتهى وأثره باقٍ', 'قد بيع.'], ['had been|eaten|قبل حدث ماضٍ', 'كان قد أُكل.'], ['was being|repaired|جارٍ في الماضي', 'كان يُصلَّح.'], ['can be|served|إمكان', 'يمكن تقديمه.'], ['is going to be|opened|خطة', 'سيُفتتح.']] },

94: { intro: 'ننقل كلام شخص، فنرجع بالزمن خطوة ونغيّر الضمائر.',
  flow: ['التحويل', [['كلامه', '“{s:I} {v:like} tea.”', '«أنا أحب الشاي»'], ['نقلنا عنه', '{s:He} {v:said} {s:he} {v:liked} tea.', 'قال إنه يحب الشاي']]],
  steps: [['ابدأ بـ said', '{s:Sara} {v:said}', 'قالت سارة'], ['غيّر الضمير', '{s:Sara} {v:said} {s:she}', ''], ['ارجع بالزمن خطوة', '{s:Sara} {v:said} {s:she} {v:was} busy.', 'قالت سارة إنها مشغولة.'], ['غيّر كلمات الوقت', '{s:He} {v:said} {s:he} {h:would} {v:come} the next day.', 'قال إنه سيأتي في اليوم التالي.']],
  tip: 'told بعدها شخص، وsaid بلا شخص.', try: ['“I can help.” → He said he ___ help.', '{s:He} {h:could} {v:help}.', 'يستطيع المساعدة.'],
  cols: 'o:قبل النقل,o:بعد النقل', rows: [['am / is|was', 'أكون ← كنت'], ['work|worked', 'المضارع ← الماضي'], ['worked|had worked', 'الماضي ← الماضي التام'], ['will|would', 'سوف'], ['can|could', 'أستطيع'], ['today|that day', 'اليوم ← ذلك اليوم']] },

95: { intro: 'السؤال والأمر المنقولان لهما ترتيب خاص.',
  flow: ['التحويل', [['السؤال المباشر', '“{q:Where} {h:do} {s:you} {v:live}?”', '«أين تسكن؟»'], ['السؤال المنقول', '{s:He} {v:asked} {q:where} {s:I} {v:lived}.', 'سألني أين أسكن']]],
  steps: [['سؤال فيه أداة: أبقها ثم فاعل ثم فعل', '{s:She} {v:asked} {q:what} {s:I} {v:wanted}.', 'سألت ماذا أريد.'], ['سؤال نعم/لا: أضف if', '{s:She} {v:asked} {l:if} {s:I} {v:was} ready.', 'سألت هل أنا مستعد.'], ['الأمر: told + شخص + to', '{s:He} {v:told} me {l:to} {v:wait}.', 'أمرني أن أنتظر.'], ['النهي: not to', '{s:He} {v:told} me {n:not} {l:to} {v:go}.', 'أمرني ألا أذهب.']],
  tip: 'السؤال المنقول جملة عادية: لا do ولا علامة استفهام.', try: ['“Are you tired?” → He asked ___ I was tired.', '{s:He} {v:asked} {l:if} {s:I} {v:was} tired.', 'سألني هل أنا متعب.'],
  cols: 'v:فعل النقل,o:بعده,o:مثال', rows: [['admit / deny|verb-ing|denied taking it', 'أنكر أخذه.'], ['promise / refuse|to + verb|promised to call', 'وعد أن يتصل.'], ['advise / warn|شخص + to|advised me to rest', 'نصحني أن أرتاح.'], ['explain / admit|that + جملة|explained that it was late', 'وضّح أن الوقت متأخر.']] },

97: { intro: 'نخمّن بحسب الدليل، ودرجة تأكدنا تحدد الفعل الناقص.',
  flow: ['ميزان التأكد', [['متأكد أنه صحيح', 'He {h:must} {v:be} home.', 'لا بد أنه في البيت'], ['ربما', 'He {h:might} {v:be} home.', 'ربما هو في البيت'], ['متأكد أنه غير صحيح', 'He {h:can’t} {v:be} home.', 'لا يمكن أنه في البيت']]],
  steps: [['انظر إلى الدليل', 'The lights {v:are} on.', 'الأضواء مضاءة.'], ['اختر درجة التأكد', '{s:They} {h:must} ...', ''], ['ثم فعل أول', '{s:They} {h:must} {v:be} home.', 'لا بد أنهم في البيت.'], ['للحدث الجاري: be + ing', '{s:They} {h:must be} {v:watching} TV.', 'لا بد أنهم يشاهدون التلفاز.']],
  tip: 'عكس must في الاستنتاج هو can’t وليس mustn’t.', try: ['He just ate. He ___ be hungry.', '{s:He} {h:can’t} {v:be} hungry.', 'لا يمكن أنه جائع.'],
  cols: 'o:التأكد,h:الناقص,o:مثال', rows: [['قوي (نعم)|must|must be busy', 'لا بد أنه مشغول.'], ['ضعيف|may / might / could|might be late', 'ربما يتأخر.'], ['قوي (لا)|can’t|can’t be true', 'لا يمكن أن يكون صحيحًا.']] },

98: { intro: 'نفس أفعال الاستنتاج والنصح، لكن عن الماضي: نضيف have والتصريف الثالث.',
  flow: ['من الحاضر إلى الماضي', [['الآن', '{s:He} {h:must} {v:be} tired.', 'لا بد أنه متعب'], ['في الماضي', '{s:He} {h:must have} {v:been} tired.', 'لا بد أنه كان متعبًا']]],
  steps: [['اختر الناقص حسب المعنى', '{s:You} {h:should}', 'كان ينبغي'], ['أضف have دائمًا', '{s:You} {h:should have}', 'ليس has ولا had'], ['ثم التصريف الثالث', '{s:You} {h:should have} {v:called}.', 'كان ينبغي أن تتصل.']],
  tip: 'should have تعني أنه لم يحدث، وshouldn’t have تعني أنه حدث.', try: ['The streets are wet. It ___ (rain).', '{s:It} {h:must have} {v:rained}.', 'لا بد أنها أمطرت.'],
  cols: 'h:التركيب,o:المعنى,o:هل حدث؟', rows: [['must have|لا بد أنه|غالبًا نعم', 'He must have left. لا بد أنه غادر.'], ['can’t have|لا يمكن أنه|لا', 'He can’t have left. لا يمكن أنه غادر.'], ['might have|ربما|لا ندري', 'He might have left. ربما غادر.'], ['should have|كان ينبغي|لا', 'He should have left. كان ينبغي أن يغادر.'], ['needn’t have|لم يلزم|نعم', 'He needn’t have left. لم يكن يلزم أن يغادر.']] },

99: { intro: 'ندمج جملتين بكلمة تصف الاسم.',
  flow: ['دمج جملتين', [['جملتان', 'The man {v:is} kind. {s:He} {v:helped} me.', 'الرجل لطيف. هو ساعدني.'], ['جملة واحدة', 'The man {o:who} {v:helped} me {v:is} kind.', 'الرجل الذي ساعدني لطيف.']]],
  steps: [['حدّد الاسم المكرر', '{o:The man} ... {s:He}', 'الشخص نفسه'], ['اختر كلمة الوصل حسب الاسم', 'The man {o:who}', 'للشخص who'], ['احذف الضمير المكرر', 'The man {o:who} {v:helped} me', 'بلا he'], ['أكمل الجملة', 'The man {o:who} {v:helped} me {v:is} kind.', 'الرجل الذي ساعدني لطيف.']],
  tip: 'بين الفاصلتين (معلومة زائدة) لا نستخدم that.', try: ['The girl ___ bag is red is Sara.', 'The girl {o:whose} bag {v:is} red', 'البنت التي حقيبتها حمراء'],
  cols: 'o:كلمة الوصل,o:تعود على,o:مثال', rows: [['who|شخص|a man who sings', 'رجل يغني.'], ['which|شيء|a car which works', 'سيارة تعمل.'], ['that|شخص أو شيء|a film that I like', 'فيلم أحبه.'], ['whose|ملكية|a boy whose bike is new', 'ولد دراجته جديدة.'], ['where|مكان|a city where I live', 'مدينة أسكن فيها.'], ['when|زمن|a day when we met', 'يوم التقينا فيه.']] },

100: { intro: 'الفعل الأول يقرّر شكل الفعل الثاني.',
  flow: ['ثلاث طرق', [['بعده ing', '{s:I} {v:enjoy} {v:reading}.', 'أستمتع بالقراءة'], ['بعده to', '{s:I} {v:want} {l:to} {v:read}.', 'أريد أن أقرأ'], ['بعد حرف جر: ing', '{s:I} {v:am} good {l:at} {v:reading}.', 'أنا جيد في القراءة']]],
  steps: [['انظر إلى الفعل الأول', '{s:We} {v:finished} ...', 'أنهينا ...'], ['finish يأخذ ing', '{s:We} {v:finished} {v:cleaning}.', 'أنهينا التنظيف.'], ['decide يأخذ to', '{s:We} {v:decided} {l:to} {v:clean}.', 'قررنا أن ننظف.']],
  tip: 'بعد حرف الجر دائمًا ing.', try: ['She avoids ___ (eat) sugar.', '{s:She} {v:avoids} {v:eating} sugar.', 'تتجنب أكل السكر.'],
  cols: 'v:بعده ing,v:بعده to', rows: [['enjoy|want', 'يستمتع / يريد'], ['finish|decide', 'ينهي / يقرر'], ['avoid|hope', 'يتجنب / يأمل'], ['mind|plan', 'يمانع / يخطط'], ['keep|learn', 'يستمر / يتعلم'], ['suggest|promise', 'يقترح / يَعِد']] },

101: { intro: 'ذيل للتأكيد، أو سؤال مؤدّب داخل جملة.',
  flow: ['القلب', [['جملة مثبتة ← ذيل منفي', '{s:You} {v:are} ready, {h:aren’t} {s:you}?', 'أنت مستعد، أليس كذلك؟'], ['جملة منفية ← ذيل مثبت', '{s:You} {h:aren’t} ready, {h:are} {s:you}?', 'لست مستعدًا، أليس كذلك؟']]],
  steps: [['ابحث عن المساعد', '{s:He} {h:can} {v:swim},', 'يستطيع السباحة'], ['اعكس الإثبات والنفي', '{s:He} {h:can} {v:swim}, {h:can’t}', ''], ['أضف ضمير الفاعل', '{s:He} {h:can} {v:swim}, {h:can’t} {s:he}?', 'أليس كذلك؟'], ['السؤال المؤدّب بترتيب الخبر', '{h:Could} {s:you} {v:tell} me {q:where} the bank {v:is}?', 'هل تخبرني أين المصرف؟']],
  tip: 'لا يوجد مساعد؟ استخدم do / does / did.', try: ['She works here, ___?', '{h:doesn’t} {s:she}?', 'أليس كذلك؟'],
  cols: 'o:الجملة,h:الذيل', rows: [['You like tea,|don’t you?', 'ألا تحبه؟'], ['He went home,|didn’t he?', 'أليس كذلك؟'], ['I am late,|aren’t I?', 'ألست متأخرًا؟'], ['Let’s go,|shall we?', 'ما رأيكم؟'], ['Sit down,|will you?', 'هلّا جلست؟']] },

102: { intro: 'الكلمة التي قبل الاسم تخبرنا: أي واحد، وكم.',
  flow: ['من العام إلى المحدد', [['أيّ واحد', '{s:I} {v:saw} {o:a} cat.', 'رأيت قطة ما'], ['الذي عرفناه', '{o:The} cat {v:was} black.', 'القطة كانت سوداء'], ['بشكل عام', '{s:I} {v:like} cats.', 'أحب القطط (كلها)']]],
  steps: [['هل الاسم معدود مفرد؟', '{o:a} book · {o:an} apple', 'a / an حسب الصوت'], ['هل عرفناه من قبل؟', '{o:the} book', 'الكتاب المعروف'], ['معدود أم غير معدود؟', '{o:many} books · {o:much} water', 'كتب كثيرة · ماء كثير']],
  tip: 'a وan حسب صوت أول الكلمة لا حرفها.', try: ['He waited for ___ hour.', '{o:an} hour', 'ساعة'],
  cols: 'o:المحدِّد,o:مع,o:مثال', rows: [['many / a few|معدود جمع|a few friends', 'بعض الأصدقاء.'], ['much / a little|غير معدود|a little milk', 'قليل من الحليب.'], ['some|إثبات وعرض|some bread', 'بعض الخبز.'], ['any|نفي وسؤال|any money', 'أي مال.'], ['every / each|مفرد|every day', 'كل يوم.'], ['both / all|جمع|both hands', 'كلتا اليدين.']] },

103: { intro: 'كلمة تربط فكرتين وتبيّن العلاقة بينهما.',
  flow: ['اختر حسب العلاقة', [['سبب', '{s:I} {v:stayed} {l:because} {s:I} {v:was} ill.', 'لأني مريض'], ['نتيجة', '{s:I} {v:was} ill, {l:so} {s:I} {v:stayed}.', 'لذلك بقيت'], ['تعارض', '{l:Although} {s:I} {v:was} ill, {s:I} {v:went}.', 'مع أني مريض ذهبت']]],
  steps: [['حدّد العلاقة بين الفكرتين', 'It {v:was} cold. {s:We} {v:played}.', 'برد، ومع ذلك لعبنا.'], ['اختر الرابط', '{l:Although} it {v:was} cold, {s:we} {v:played}.', 'مع أن الجو بارد لعبنا.'], ['انظر ماذا بعده: جملة أم اسم', '{l:Despite} the cold, {s:we} {v:played}.', 'رغم البرد لعبنا.']],
  tip: 'because وalthough بعدهما جملة، وbecause of وdespite بعدهما اسم.', try: ['He was late ___ the traffic.', '{l:because of} the traffic', 'بسبب الزحام'],
  cols: 'o:العلاقة,l:+ جملة,l:+ اسم', rows: [['سبب|because|because of', 'لأن / بسبب'], ['تعارض|although|despite', 'مع أن / رغم'], ['غرض|so that|for', 'لكي / من أجل']] },

104: { title: 'الفعل المركب وحرف الجر', intro: 'كلمة صغيرة بعد الفعل قد تغيّر معناه كله.',
  flow: ['معنى جديد', [['الفعل وحده', '{s:I} {v:look}.', 'أنظر'], ['مع after', '{s:I} {v:look after} him.', 'أعتني به'], ['مع for', '{s:I} {v:look for} him.', 'أبحث عنه']]],
  steps: [['احفظ الفعل مع كلمته معًا', '{v:turn off}', 'يطفئ'], ['الاسم يأتي بعدهما أو بينهما', '{v:Turn off} the light. · {v:Turn} the light {v:off}.', 'أطفئ النور.'], ['الضمير بينهما دائمًا', '{v:Turn} it {v:off}.', 'أطفئه.']],
  tip: 'look after وأمثالها لا تنفصل: المفعول بعدها.', try: ['Your coat is there. Put ___.', '{v:Put} it {v:on}.', 'البسه.'],
  cols: 'v:التركيب,o:المعنى', rows: [['give up|يقلع عن', 'He gave up smoking. أقلع عن التدخين.'], ['find out|يكتشف', 'I found out. اكتشفت.'], ['pick up|يلتقط / يقلّ', 'Pick me up. خذني.'], ['afraid of|خائف من', 'afraid of dogs يخاف الكلاب.'], ['good at|ماهر في', 'good at maths ماهر في الرياضيات.'], ['wait for|ينتظر', 'Wait for me. انتظرني.']] }
};
