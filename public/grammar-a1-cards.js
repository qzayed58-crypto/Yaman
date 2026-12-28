/* بطاقتان في أول كل درس من دروس المستوى الأول A1: شرح بالخطوات، ثم أمثلة أخرى في جدول.
   الترميز في الأمثلة: {s:..} فاعل، {h:..} مساعد، {v:..} فعل، {n:..} نفي، {q:..} سؤال، {l:..} ربط/جر، {o:..} الكلمة المقصودة.
   كل خطوة: [العنوان، المثال، الترجمة] — try: [السؤال، الجواب، الترجمة] — كل صف في الجدول: [خلايا مفصولة بـ | ، الترجمة]. */
(function () {
'use strict';

var D = {
0: { intro: 'الضمير كلمة قصيرة نضعها مكان الاسم حتى لا نكرره.',
  steps: [
    ['ابدأ بجملة فيها اسم', '{o:Mona} is a student.', 'منى طالبة.'],
    ['لا تكرر الاسم، ضع ضميرًا مكانه', '{s:She} is kind.', 'هي لطيفة.'],
    ['اختر الضمير حسب صاحب الاسم', '{s:I} · {s:You} · {s:He} · {s:She} · {s:It} · {s:We} · {s:They}', 'أنا · أنت · هو · هي · لغير العاقل · نحن · هم']],
  tip: 'الضمير الفاعل يأتي قبل الفعل.',
  try: ['Omar is tall. ___ is strong.', '{s:He} is strong.', 'هو قوي.'],
  cols: 's:الضمير,o:بدلًا من',
  rows: [['He|Omar','هو: عمر'],['She|Huda','هي: هدى'],['It|the door','الباب (غير عاقل)'],['We|Sami and I','نحن: سامي وأنا'],['You|you and Ali','أنتم: أنت وعلي'],['They|the girls','هنّ: البنات']] },

1: { intro: 'نقسم الضمائر إلى ثلاث مجموعات حتى يسهل اختيار الفعل المساعد.',
  steps: [
    ['المتكلم وحده', '{s:I} like English.', 'أنا أحب الإنجليزية.'],
    ['المفرد الغائب: He وShe وIt', '{s:She} is Sara.', 'هي سارة.'],
    ['البقية: You وWe وThey', '{s:We} are friends.', 'نحن أصدقاء.']],
  tip: 'اسأل أولًا: هل هو متكلم، أم مفرد غائب، أم غير ذلك؟',
  try: ['في أي مجموعة الضمير It؟', 'المفرد الغائب', 'مع He وShe.'],
  cols: 'o:المجموعة,s:الضمير,o:مثال',
  rows: [['المتكلم|I|I am new.','أنا جديد.'],['المفرد الغائب|He|He is a pilot.','هو طيار.'],['المفرد الغائب|It|It is a phone.','إنه هاتف.'],['المجموعة الثالثة|You|You are early.','أنت مبكر.'],['المجموعة الثالثة|They|They are cousins.','هم أبناء عم.']] },

2: { intro: 'am وis وare أفعال مساعدة، ونختار واحدًا منها حسب الضمير.',
  steps: [
    ['مع I نضع am', '{s:I} {h:am} ready.', 'أنا مستعد.'],
    ['مع He وShe وIt نضع is', '{s:She} {h:is} kind.', 'هي لطيفة.'],
    ['مع You وWe وThey نضع are', '{s:They} {h:are} here.', 'هم هنا.']],
  tip: 'لا تحذف am / is / are من الجملة الإنجليزية، حتى لو لم تظهر في العربية.',
  try: ['We ___ busy.', '{s:We} {h:are} busy.', 'نحن مشغولون.'],
  cols: 's,h,o',
  rows: [['I|am|thirsty.','أنا عطشان.'],['He|is|a driver.','هو سائق.'],['She|is|at work.','هي في العمل.'],['It|is|hot today.','الجو حار اليوم.'],['We|are|classmates.','نحن زملاء صف.'],['They|are|tired.','هم متعبون.']] },

3: { intro: 'الجملة الكاملة: ضمير، ثم فعل مساعد، ثم كلمة تكمل المعنى.',
  steps: [
    ['ابدأ بالضمير', '{s:I}', 'أنا'],
    ['ضع الفعل المساعد المناسب', '{s:I} {h:am}', 'أنا (أكون)'],
    ['أكمل بوصف أو اسم', '{s:I} {h:am} fine.', 'أنا بخير.']],
  tip: 'لا نترجم am بكلمة «أكون»، لكنها ضرورية في الإنجليزية.',
  try: ['رتّب: happy / is / He', '{s:He} {h:is} happy.', 'هو سعيد.'],
  cols: 's,h,o:التكملة',
  rows: [['I|am|a nurse.','أنا ممرض.'],['He|is|hungry.','هو جائع.'],['She|is|my aunt.','هي عمتي.'],['It|is|easy.','إنه سهل.'],['You|are|right.','أنت محق.'],['We|are|at home.','نحن في البيت.']] },

4: { intro: 'الصفة تخبرنا كيف يكون الفاعل، وتأتي بعد am / is / are.',
  steps: [
    ['حدد من تصف', '{s:He}', 'هو'],
    ['أضف الفعل المساعد', '{s:He} {h:is}', 'هو'],
    ['ضع الصفة في الآخر', '{s:He} {h:is} {o:tall}.', 'هو طويل.']],
  tip: 'الصفة لا تتغير مع المفرد أو الجمع أو المذكر أو المؤنث.',
  try: ['She / short', '{s:She} {h:is} {o:short}.', 'هي قصيرة.'],
  cols: 's,h,o:الصفة',
  rows: [['I|am|calm.','أنا هادئ.'],['He|is|polite.','هو مهذب.'],['She|is|clever.','هي ذكية.'],['It|is|clean.','إنه نظيف.'],['We|are|proud.','نحن فخورون.'],['They|are|quiet.','هم هادئون.']] },

5: { intro: 'a وan للشيء غير المحدد، وthe للشيء المعروف.',
  steps: [
    ['هل الاسم غير محدد ويبدأ بصوت ساكن؟ ضع a', '{o:a} car', 'سيارة'],
    ['هل يبدأ بصوت متحرك؟ ضع an', '{o:an} apple', 'تفاحة'],
    ['هل الشيء معروف للسامع؟ ضع the', '{o:the} car', 'السيارة']],
  tip: 'لا نضع a أو an قبل الجمع.',
  try: ['___ orange', '{o:an} orange', 'برتقالة'],
  cols: 'o:نكرة,o:معرفة,o:جمع',
  rows: [['a chair|the chair|chairs','كرسي · الكرسي · كراسي'],['a clock|the clock|clocks','ساعة · الساعة · ساعات'],['an ant|the ant|ants','نملة · النملة · نمل'],['an exam|the exam|exams','اختبار · الاختبار · اختبارات'],['an hour|the hour|hours','ساعة زمنية (حرف h لا يُنطق)']] },

6: { intro: 'الصفة تصف الاسم، وفي الإنجليزية تأتي قبله.',
  steps: [
    ['ابدأ بالاسم', 'house', 'بيت'],
    ['ضع الصفة قبله', '{o:big} house', 'بيت كبير'],
    ['ضع a أو an أو the في أول العبارة', 'a {o:big} house', 'بيت كبير']],
  tip: 'اختر a أو an حسب أول صوت في الصفة: an old car.',
  try: ['رتّب: car / red / a', 'a {o:red} car', 'سيارة حمراء'],
  cols: 'o:الأداة,o:الصفة,o:الاسم',
  rows: [['a|small|room','غرفة صغيرة'],['a|long|road','طريق طويل'],['an|old|chair','كرسي قديم'],['an|empty|box','صندوق فارغ'],['the|blue|sky','السماء الزرقاء'],['—|green|trees','أشجار خضراء']] },

7: { intro: 'نبني الجملة كلمةً بعد كلمة.',
  steps: [
    ['الفاعل والمساعد', '{s:I} {h:am}', 'أنا'],
    ['أضف الاسم مع أداته', '{s:I} {h:am} a teacher.', 'أنا معلم.'],
    ['أدخل الصفة قبل الاسم', '{s:I} {h:am} a {o:smart} teacher.', 'أنا معلم ذكي.'],
    ['إذا كان معروفًا استعمل the', '{s:I} {h:am} the {o:smart} teacher.', 'أنا المعلم الذكي.']],
  tip: 'الترتيب: فاعل ← مساعد ← أداة ← صفة ← اسم.',
  try: ['رتّب: a / He / nurse / good / is', '{s:He} {h:is} a {o:good} nurse.', 'هو ممرض جيد.'],
  cols: 's,h,o:الأداة والصفة,o:الاسم',
  rows: [['I|am|a new|student.','أنا طالب جديد.'],['He|is|a fast|runner.','هو عدّاء سريع.'],['She|is|an honest|girl.','هي فتاة صادقة.'],['It|is|a small|bird.','إنه طائر صغير.'],['You|are|the best|player.','أنت أفضل لاعب.']] },

8: { intro: 'لنحوّل المفرد إلى جمع نضيف s أو es.',
  steps: [
    ['في أغلب الأسماء أضف s', 'book → book{o:s}', 'كتاب ← كتب'],
    ['إذا انتهى بـ s أو x أو ch أو sh أضف es', 'box → box{o:es}', 'صندوق ← صناديق'],
    ['غير المعدود لا يُجمع', 'water', 'ماء'],
    ['نعدّه بالوعاء أو القطعة', 'two {o:glasses} of water', 'كأسان من الماء']],
  tip: 'بعد الجمع لا نضع a أو an.',
  try: ['class → ?', 'class{o:es}', 'صفوف'],
  cols: 'o:المفرد,o:الجمع',
  rows: [['chair|chairs','كرسي · كراسي'],['shop|shops','متجر · متاجر'],['brush|brushes','فرشاة · فراشي'],['peach|peaches','خوخة · خوخ'],['fox|foxes','ثعلب · ثعالب'],['dress|dresses','فستان · فساتين']] },

9: { intro: 'إذا تغيّر الضمير تغيّر الفعل المساعد معه.',
  steps: [
    ['جملة مفردة', '{s:He} {h:is} a teacher.', 'هو معلم.'],
    ['غيّر الضمير إلى جمع', '{s:We} {h:are} …', 'نحن …'],
    ['احذف a واجمع الاسم', '{s:We} {h:are} teacher{o:s}.', 'نحن معلمون.'],
    ['الصفة لا تُجمع', '{s:They} {h:are} good.', 'هم جيدون.']],
  tip: 'لا تقل a teachers ولا goods.',
  try: ['She is a doctor. ← They …', '{s:They} {h:are} doctors.', 'هم أطباء.'],
  cols: 'o:المفرد,o:الجمع',
  rows: [['I am a cook.|We are cooks.','أنا طباخ · نحن طباخون'],['He is a farmer.|They are farmers.','هو مزارع · هم مزارعون'],['It is a cat.|They are cats.','إنها قطة · إنها قطط'],['She is shy.|They are shy.','هي خجولة · هنّ خجولات']] },

11: { intro: 'نختار أداة الإشارة حسب المسافة والعدد.',
  steps: [
    ['قريب ومفرد: This', '{o:This} {h:is} a pen.', 'هذا قلم.'],
    ['بعيد ومفرد: That', '{o:That} {h:is} a house.', 'ذلك بيت.'],
    ['قريب وجمع: These', '{o:These} {h:are} books.', 'هذه كتب.'],
    ['بعيد وجمع: Those', '{o:Those} {h:are} houses.', 'تلك بيوت.']],
  tip: 'مع المفرد is، ومع الجمع are.',
  try: ['(قريب) ___ are keys.', '{o:These} {h:are} keys.', 'هذه مفاتيح.'],
  cols: 'o:الإشارة,h,o:الشيء',
  rows: [['This|is|a map.','هذه خريطة.'],['That|is|a bridge.','ذلك جسر.'],['This|is|an ice cream.','هذه مثلجات.'],['These|are|my shoes.','هذا حذائي.'],['Those|are|birds.','تلك طيور.']] },

12: { intro: 'كلمة الملكية تأتي قبل الاسم ومنفصلة عنه.',
  steps: [
    ['اعرف المالك', '{s:I} → {o:my}', 'أنا ← ـي'],
    ['ضع كلمة الملكية قبل الشيء', '{o:my} pen', 'قلمي'],
    ['أكمل الجملة', 'This {h:is} {o:my} pen.', 'هذا قلمي.']],
  tip: 'لا نضع a أو the مع my وyour: لا تقل the my book.',
  try: ['(هي) ___ bag is new.', '{o:Her} bag {h:is} new.', 'حقيبتها جديدة.'],
  cols: 's:المالك,o:الملكية,o:مثال',
  rows: [['I|my|my phone','هاتفي'],['you|your|your key','مفتاحك'],['he|his|his shirt','قميصه'],['she|her|her ring','خاتمها'],['it|its|its door','بابه'],['we|our|our school','مدرستنا'],['they|their|their garden','حديقتهم']] },

13: { intro: 'لنفي جملة فيها am أو is أو are نضع not بعدها مباشرة.',
  steps: [
    ['ابدأ بالجملة', '{s:He} {h:is} a doctor.', 'هو طبيب.'],
    ['ابحث عن am / is / are', '{s:He} {h:is} a doctor.', ''],
    ['ضع not بعدها', '{s:He} {h:is} {n:not} a doctor.', 'هو ليس طبيبًا.']],
  tip: 'الاختصار: isn’t · aren’t · I’m not.',
  try: ['They are students.', '{s:They} {h:are} {n:not} students.', 'هم ليسوا طلابًا.'],
  cols: 's,h,n,o',
  rows: [['I|am|not|hungry.','أنا لست جائعًا.'],['He|is|not|angry.','هو ليس غاضبًا.'],['She|is|not|at home.','هي ليست في البيت.'],['It|is|not|expensive.','إنه ليس غاليًا.'],['We|are|not|ready.','نحن لسنا مستعدين.'],['They|are|not|drivers.','هم ليسوا سائقين.']] },

14: { intro: 'للسؤال بـ نعم أو لا ننقل am / is / are إلى أول الجملة.',
  steps: [
    ['ابدأ بالجملة', '{s:She} {h:is} ready.', 'هي مستعدة.'],
    ['انقل المساعد إلى الأول', '{h:Is} {s:she} ready?', 'هل هي مستعدة؟'],
    ['أجب إجابة قصيرة', 'Yes, {s:she} {h:is}. / No, {s:she} {h:is}{n:n’t}.', 'نعم. / لا.']],
  tip: 'لا تنسَ علامة السؤال، ولا تضف do.',
  try: ['They are here.', '{h:Are} {s:they} here?', 'هل هم هنا؟'],
  cols: 'h,s,o',
  rows: [['Am|I|right?','هل أنا محق؟'],['Is|he|a pilot?','هل هو طيار؟'],['Is|it|cold?','هل الجو بارد؟'],['Are|you|busy?','هل أنت مشغول؟'],['Are|we|late?','هل نحن متأخرون؟'],['Are|they|at school?','هل هم في المدرسة؟']] },

15: { intro: 'أداة الاستفهام تسأل عن معلومة محددة، وتأتي أول الجملة.',
  steps: [
    ['اختر الأداة حسب ما تريد معرفته', '{q:Where}', 'أين (المكان)'],
    ['ضع بعدها am / is / are', '{q:Where} {h:are}', ''],
    ['ثم المسؤول عنه', '{q:Where} {h:are} {s:you}?', 'أين أنت؟']],
  tip: 'What للشيء · Who للشخص · Where للمكان · When للزمان · Why للسبب · How للحال.',
  try: ['(من) ___ is this man?', '{q:Who} {h:is} this man?', 'من هذا الرجل؟'],
  cols: 'q,h,s:المسؤول عنه',
  rows: [['What|is|your job?','ما عملك؟'],['Who|is|your teacher?','من معلمك؟'],['Where|is|the bank?','أين المصرف؟'],['When|is|the exam?','متى الاختبار؟'],['Why|are|you sad?','لماذا أنت حزين؟'],['How|is|your father?','كيف حال والدك؟']] },

16: { intro: 'المعدود نعدّه بالأرقام، وغير المعدود لا نعدّه مباشرة.',
  steps: [
    ['هل يمكن أن تقول: واحد، اثنان؟ فهو معدود', '{o:one} book · {o:two} books', 'كتاب · كتابان'],
    ['إذا لا، فهو غير معدود', 'water · rice', 'ماء · أرز'],
    ['اسأل عن العدد بـ How many', '{q:How many} books?', 'كم كتابًا؟'],
    ['واسأل عن الكمية بـ How much', '{q:How much} water?', 'كم من الماء؟']],
  tip: 'المعدود الجمع يأخذ s، وغير المعدود لا يأخذ s ولا a.',
  try: ['How ___ milk?', '{q:How much} milk?', 'كم من الحليب؟'],
  cols: 'o:الرقم,o:الإنجليزية,o:الاسم المعدود',
  rows: [['4|four|four chairs','أربعة كراسي'],['8|eight|eight eggs','ثماني بيضات'],['13|thirteen|thirteen boys','ثلاثة عشر ولدًا'],['30|thirty|thirty days','ثلاثون يومًا'],['45|forty-five|forty-five minutes','خمس وأربعون دقيقة'],['100|one hundred|one hundred pages','مئة صفحة']] },

17: { intro: 'نعبّر عن الملكية بطريقتين: ’s أو of.',
  steps: [
    ['للأشخاص والحيوانات: المالك + ’s', '{o:Ali’s} book', 'كتاب علي'],
    ['للجمع المنتهي بـ s نضع الفاصلة فقط', 'the {o:boys’} bags', 'حقائب الأولاد'],
    ['للأشياء غالبًا: الشيء + of + المالك', 'the door {l:of} the house', 'باب البيت']],
  tip: 'مع ’s يأتي المالك أولًا، ومع of يأتي المالك أخيرًا.',
  try: ['قلم + Huda', '{o:Huda’s} pen', 'قلم هدى'],
  cols: 'o:العبارة,o:الطريقة',
  rows: [['Omar’s car|’s','سيارة عمر'],['my mother’s ring|’s','خاتم أمي'],['the girls’ room|s’','غرفة البنات'],['the men’s shoes|’s','أحذية الرجال'],['the roof of the school|of','سقف المدرسة'],['the end of the story|of','نهاية القصة']] },

18: { intro: 'نطوّر جملة واحدة خطوة بعد خطوة.',
  steps: [
    ['الجملة الأساسية', '{s:It} {h:is} a new book.', 'إنه كتاب جديد.'],
    ['أضف الملكية', 'This {h:is} {o:my} new book.', 'هذا كتابي الجديد.'],
    ['انفِها', 'This {h:is} {n:not} my new book.', 'هذا ليس كتابي الجديد.'],
    ['اسأل عنها', '{h:Is} this my new book?', 'هل هذا كتابي الجديد؟'],
    ['اسأل عن المكان', '{q:Where} {h:is} my new book?', 'أين كتابي الجديد؟']],
  tip: 'غيّر شيئًا واحدًا في كل مرة.',
  try: ['انفِ: It is an old bag.', '{s:It} {h:is} {n:not} an old bag.', 'إنها ليست حقيبة قديمة.'],
  cols: 'o:الخطوة,o:الجملة',
  rows: [['أساسية|It is a red car.','إنها سيارة حمراء.'],['ملكية|This is our red car.','هذه سيارتنا الحمراء.'],['نفي|This is not our red car.','هذه ليست سيارتنا الحمراء.'],['سؤال|Is this our red car?','هل هذه سيارتنا الحمراء؟'],['مكان|Where is our red car?','أين سيارتنا الحمراء؟'],['جمع|Where are our red cars?','أين سياراتنا الحمراء؟']] },

20: { intro: 'الفعل يدل على عمل. في المضارع البسيط نضيف s مع He وShe وIt فقط.',
  steps: [
    ['ابدأ بالفاعل', '{s:I}', 'أنا'],
    ['ضع الفعل بعده', '{s:I} {v:work}.', 'أنا أعمل.'],
    ['مع He وShe وIt أضف s', '{s:He} {v:works}.', 'هو يعمل.']],
  tip: 'لا نضع am أو is مع الفعل هنا: لا تقل He is works.',
  try: ['She / run', '{s:She} {v:runs}.', 'هي تركض.'],
  cols: 's,v',
  rows: [['I|read.','أنا أقرأ.'],['You|write.','أنت تكتب.'],['We|walk.','نحن نمشي.'],['They|laugh.','هم يضحكون.'],['He|drives.','هو يقود.'],['She|cooks.','هي تطبخ.'],['The baby|cries.','الطفل يبكي.']] },

21: { intro: 'المفعول به هو ما يقع عليه الفعل، ويأتي بعده.',
  steps: [
    ['الفاعل', '{s:I}', 'أنا'],
    ['ثم الفعل', '{s:I} {v:read}', 'أنا أقرأ'],
    ['ثم المفعول به', '{s:I} {v:read} {o:a book}.', 'أنا أقرأ كتابًا.']],
  tip: 'لتعرف المفعول به اسأل: يقرأ ماذا؟',
  try: ['رتّب: milk / drinks / He', '{s:He} {v:drinks} {o:milk}.', 'هو يشرب الحليب.'],
  cols: 's,v,o:المفعول به',
  rows: [['I|wash|my hands.','أنا أغسل يديّ.'],['We|visit|our uncle.','نحن نزور عمنا.'],['They|build|a house.','هم يبنون بيتًا.'],['He|rides|a bike.','هو يركب دراجة.'],['She|makes|tea.','هي تعد الشاي.'],['Omar|kicks|the ball.','عمر يركل الكرة.']] },

22: { intro: 'أدوات الربط تصل بين كلمتين أو جملتين.',
  steps: [
    ['and للجمع', 'tea {l:and} milk', 'شاي وحليب'],
    ['or للاختيار', 'tea {l:or} milk', 'شاي أو حليب'],
    ['then للترتيب', '{s:I} {v:eat}, {l:then} {s:I} {v:sleep}.', 'آكل ثم أنام.'],
    ['with وwithout: مع وبدون', 'tea {l:with} milk · tea {l:without} milk', 'شاي مع حليب · شاي بدون حليب']],
  tip: 'إذا ربطت فاعلين بـ and صارا جمعًا: Ali and Sara read.',
  try: ['(أو) red ___ blue', 'red {l:or} blue', 'أحمر أو أزرق'],
  cols: 'o:الأول,l:الرابط,o:الثاني',
  rows: [['salt|and|pepper','ملح وفلفل'],['today|or|tomorrow','اليوم أو غدًا'],['I wash,|then|I pray.','أغتسل ثم أصلي.'],['a sandwich|with|cheese','شطيرة مع جبن'],['coffee|without|sugar','قهوة بدون سكر']] },

23: { intro: 'حرف الجر يبيّن أين الشيء، ويأتي قبل المكان.',
  steps: [
    ['ابدأ بالشيء', '{s:The pen}', 'القلم'],
    ['ثم is أو are', '{s:The pen} {h:is}', ''],
    ['ثم حرف الجر', '{s:The pen} {h:is} {l:in}', 'القلم في'],
    ['ثم المكان', '{s:The pen} {h:is} {l:in} the bag.', 'القلم في الحقيبة.']],
  tip: 'in داخل · on على · at عند · under تحت · behind خلف.',
  try: ['(تحت) The shoes are ___ the bed.', '{s:The shoes} {h:are} {l:under} the bed.', 'الحذاء تحت السرير.'],
  cols: 's:الشيء,h,l:حرف الجر,o:المكان',
  rows: [['The key|is|in|the drawer.','المفتاح في الدرج.'],['The clock|is|on|the wall.','الساعة على الجدار.'],['Ali|is|at|the door.','علي عند الباب.'],['The dog|is|behind|the tree.','الكلب خلف الشجرة.'],['The car|is|in front of|the shop.','السيارة أمام المتجر.'],['The bank|is|beside|the school.','المصرف بجانب المدرسة.'],['The lamp|is|between|the chairs.','المصباح بين الكرسيين.']] },

24: { keep: true, title: 'مراجعة: كيف تكبر الجملة؟', intro: 'نرتب الجملة: فاعل، ثم فعل، ثم مفعول به، ثم الإضافات.',
  steps: [
    ['فاعل وفعل', '{s:I} {v:read}', 'أنا أقرأ'],
    ['أضف المفعول به', '{s:I} {v:read} a book', 'أنا أقرأ كتابًا'],
    ['اربط مفعولين', '{s:I} {v:read} a book {l:and} a letter', 'أنا أقرأ كتابًا ورسالة'],
    ['أضف المكان', '{s:I} {v:read} a book {l:in} the room', 'أنا أقرأ كتابًا في الغرفة']],
  tip: 'مع He وShe وأي اسم مفرد: أضف s للفعل.',
  try: ['رتّب: tea / drinks / She / in the garden', '{s:She} {v:drinks} tea {l:in} the garden.', 'هي تشرب الشاي في الحديقة.'],
  cols: 's,v,o:المفعول به,l:الإضافة',
  rows: [['We|play|football|in the park.','نلعب الكرة في المنتزه.'],['He|writes|a letter|at night.','يكتب رسالة في الليل.'],['They|eat|rice and fish|at home.','يأكلون الأرز والسمك في البيت.'],['Huda|makes|a cake|with her mother.','تصنع هدى كعكة مع أمها.']] },

25: { intro: 'ضمير المفعول به يحل محل الاسم بعد الفعل.',
  steps: [
    ['جملة فيها اسم', '{s:I} {v:see} Ali.', 'أنا أرى عليًا.'],
    ['بدّل الاسم بضمير المفعول', '{s:I} {v:see} {o:him}.', 'أنا أراه.'],
    ['تذكّر: قبل الفعل ضمير فاعل، وبعده ضمير مفعول', '{s:He} {v:sees} {o:me}.', 'هو يراني.']],
  tip: 'I→me · he→him · she→her · we→us · they→them · you وit لا يتغيران.',
  try: ['She likes Sara. → She likes ___', '{s:She} {v:likes} {o:her}.', 'هي تحبها.'],
  cols: 's,v,o:ضمير المفعول',
  rows: [['He|helps|me.','هو يساعدني.'],['I|thank|you.','أنا أشكرك.'],['We|call|him.','نحن نتصل به.'],['They|invite|her.','هم يدعونها.'],['She|wants|it.','هي تريده.'],['Ali|knows|us.','علي يعرفنا.'],['I|miss|them.','أنا أشتاق إليهم.']] },

26: { intro: 'ننفي الفعل بـ don’t أو doesn’t، ويبقى الفعل بدون s.',
  steps: [
    ['ابدأ بالجملة', '{s:She} {v:plays}.', 'هي تلعب.'],
    ['اختر: doesn’t مع He وShe وIt، وdon’t مع الباقي', '{s:She} {h:does}{n:n’t}', ''],
    ['أعد الفعل بدون s', '{s:She} {h:does}{n:n’t} {v:play}.', 'هي لا تلعب.']],
  tip: 'don’t = do not · doesn’t = does not.',
  try: ['He smokes.', '{s:He} {h:does}{n:n’t} {v:smoke}.', 'هو لا يدخن.'],
  cols: 's,n:النفي,v,o',
  rows: [['I|don’t|drink|coffee.','أنا لا أشرب القهوة.'],['You|don’t|need|help.','أنت لا تحتاج مساعدة.'],['We|don’t|live|here.','نحن لا نسكن هنا.'],['He|doesn’t|speak|French.','هو لا يتكلم الفرنسية.'],['She|doesn’t|watch|TV.','هي لا تشاهد التلفاز.'],['They|don’t|work|on Friday.','هم لا يعملون يوم الجمعة.']] },

27: { intro: 'للسؤال عن فعل عادي نبدأ بـ Do أو Does.',
  steps: [
    ['ابدأ بالجملة', '{s:He} {v:works}.', 'هو يعمل.'],
    ['ضع Does مع He وShe وIt، وDo مع الباقي', '{q:Does} {s:he} …', 'هل هو …'],
    ['أعد الفعل بدون s', '{q:Does} {s:he} {v:work}?', 'هل يعمل؟'],
    ['أجب إجابة قصيرة', 'Yes, {s:he} {h:does}. / No, {s:he} {h:does}{n:n’t}.', 'نعم. / لا.']],
  tip: 'بعد Does لا تضف s للفعل.',
  try: ['They swim.', '{q:Do} {s:they} {v:swim}?', 'هل يسبحون؟'],
  cols: 'q,s,v,o',
  rows: [['Do|you|like|dates?','هل تحب التمر؟'],['Do|we|have|time?','هل لدينا وقت؟'],['Do|they|study|at night?','هل يدرسون ليلًا؟'],['Does|he|drive|a truck?','هل يقود شاحنة؟'],['Does|she|teach|math?','هل تدرّس الرياضيات؟'],['Does|it|open|today?','هل يفتح اليوم؟']] },

28: { intro: 'في الماضي نستخدم التصريف الثاني، وهو نفسه مع كل الضمائر.',
  steps: [
    ['ابدأ بالمضارع', '{s:I} {v:work}.', 'أنا أعمل.'],
    ['الفعل المنتظم: أضف ed', '{s:I} {v:worked}.', 'أنا عملت.'],
    ['الفعل غير المنتظم: احفظ شكله', 'go → {v:went}', 'يذهب ← ذهب'],
    ['أضف كلمة تدل على الماضي', '{s:He} {v:went} {o:yesterday}.', 'هو ذهب أمس.']],
  tip: 'yesterday أمس · last week الأسبوع الماضي · two days ago قبل يومين.',
  try: ['She / play / yesterday', '{s:She} {v:played} yesterday.', 'هي لعبت أمس.'],
  cols: 'o:V1,v:V2 الماضي,o:V3',
  rows: [['help|helped|helped','ساعد (منتظم)'],['close|closed|closed','أغلق (ينتهي بـ e)'],['cry|cried|cried','بكى (y ← ied)'],['plan|planned|planned','خطط (نضاعف الحرف)'],['take|took|taken','أخذ (غير منتظم)'],['come|came|come','جاء (غير منتظم)'],['buy|bought|bought','اشترى (غير منتظم)']] },

29: { intro: 'في نفي الماضي وسؤاله نستخدم did، ويعود الفعل إلى أصله.',
  steps: [
    ['ابدأ بالمثبت', '{s:She} {v:worked}.', 'هي عملت.'],
    ['للنفي: didn’t ثم الفعل الأساسي', '{s:She} {h:did}{n:n’t} {v:work}.', 'هي لم تعمل.'],
    ['للسؤال: Did في الأول', '{q:Did} {s:she} {v:work}?', 'هل عملت؟']],
  tip: 'لا تجمع did مع التصريف الثاني: didn’t go وليس didn’t went.',
  try: ['انفِ: He came.', '{s:He} {h:did}{n:n’t} {v:come}.', 'هو لم يأتِ.'],
  cols: 'o:مثبت,n:نفي,q:سؤال',
  rows: [['I slept.|I didn’t sleep.|Did I sleep?','نمت · لم أنم · هل نمت؟'],['He ran.|He didn’t run.|Did he run?','ركض · لم يركض · هل ركض؟'],['We won.|We didn’t win.|Did we win?','فزنا · لم نفز · هل فزنا؟'],['They left.|They didn’t leave.|Did they leave?','غادروا · لم يغادروا · هل غادروا؟']] },

30: { intro: 'معنى to وfor وabout يظهر من الكلمة التي تأتي بعدها.',
  steps: [
    ['to + فعل: أن / لكي', '{s:I} {v:want} {l:to} {v:sleep}.', 'أريد أن أنام.'],
    ['to + مكان: إلى', '{s:I} {v:go} {l:to} school.', 'أذهب إلى المدرسة.'],
    ['for + شخص أو مدة: لـ / لمدة', 'This {h:is} {l:for} you.', 'هذا لك.'],
    ['about + موضوع: عن', '{s:We} {v:talk} {l:about} books.', 'نتحدث عن الكتب.']],
  tip: 'بعد to (أن / لكي) يأتي الفعل بأصله.',
  try: ['I read ___ animals. (عن)', '{s:I} {v:read} {l:about} animals.', 'أقرأ عن الحيوانات.'],
  cols: 'o:البداية,l:الكلمة,o:التكملة',
  rows: [['She hopes|to|win.','تأمل أن تفوز.'],['I called|to|ask.','اتصلت لكي أسأل.'],['We walked|to|the market.','مشينا إلى السوق.'],['A letter|for|my father.','رسالة لأبي.'],['He stayed|for|a month.','بقي شهرًا.'],['Tell me|about|your day.','حدثني عن يومك.']] },

31: { keep: true, title: 'مراجعة الدروس 26 – 31', intro: 'جملة واحدة تمر على قواعد المراجعة كلها.',
  steps: [
    ['مضارع مثبت', '{s:He} {v:reads} it.', 'هو يقرؤه.'],
    ['نفي المضارع', '{s:He} {h:does}{n:n’t} {v:read} it.', 'هو لا يقرؤه.'],
    ['سؤال المضارع', '{q:Does} {s:he} {v:read} it?', 'هل يقرؤه؟'],
    ['الماضي', '{s:He} {v:read} it yesterday.', 'قرأه أمس.'],
    ['نفي الماضي وسؤاله', '{s:He} {h:did}{n:n’t} {v:read} it. · {q:Did} {s:he} {v:read} it?', 'لم يقرأه. · هل قرأه؟']],
  tip: 'بعد don’t وdoesn’t وdid يأتي الفعل بأصله.',
  try: ['انفِ: She bought it for me.', '{s:She} {h:did}{n:n’t} {v:buy} it {l:for} me.', 'لم تشتره لي.'],
  cols: 'o:الزمن,o:الجملة',
  rows: [['مضارع|They help us.','هم يساعدوننا.'],['نفي|They don’t help us.','هم لا يساعدوننا.'],['سؤال|Do they help us?','هل يساعدوننا؟'],['ماضٍ|They helped us.','ساعدونا.'],['نفي الماضي|They didn’t help us.','لم يساعدونا.'],['سؤال الماضي|Did they help us?','هل ساعدونا؟']] }
};

var ROLE = { s: 'الفاعل', h: 'المساعد', v: 'الفعل', n: 'النفي', q: 'السؤال', l: 'الربط والجر', o: 'البقية' };
var SPEAKER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.4 5.6a9 9 0 0 1 0 12.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function plain(t) { return t.replace(/\{[a-z]:([^}]*)\}/g, '$1'); }
function mark(t) { return esc(t).replace(/\{([a-z]):([^}]*)\}/g, '<span class="ga-$1">$2</span>'); }
/* يعزل المقاطع الإنجليزية داخل النص العربي حتى لا ينقلب ترتيبها */
function ar(t) { return esc(t).replace(/[A-Za-z](?:[A-Za-z0-9’' ·\/+→=-]*[A-Za-z0-9’])?/g, '<bdi dir="ltr">$&</bdi>'); }
function isArabic(t) { return /[؀-ۿ]/.test(t); }
function english(t) {
  if (isArabic(t)) return '<div class="ga-ar ga-strong" dir="rtl">' + mark(t) + '</div>';
  var say = /[A-Za-z]/.test(t) && t.indexOf('___') < 0
    ? '<button type="button" class="ga-say" aria-label="استمع" data-cue-say-text="' + esc(plain(t).replace(/[·→\/]/g, ', ')) + '">' + SPEAKER + '</button>' : '';
  return '<div class="ga-line"><div class="ga-en" dir="ltr">' + mark(t) + '</div>' + say + '</div>';
}
/* الصنف .say المخفي يمنع سكربت التسلسل من إضافة زر صوت زائد */
var NOSAY = '<span class="say" hidden></span>';

function stepsCard(d, title) {
  return '<div class="gr-card ga-card">' + NOSAY + '<h2>' + esc(title) + '</h2><p class="ga-intro">' + ar(d.intro) + '</p>' +
    d.steps.map(function (s, i) {
      return '<div class="ga-step"><div class="ga-head"><b>' + (i + 1) + '</b><span>' + ar(s[0]) + '</span></div>' + english(s[1]) +
        (s[2] ? '<div class="ga-ar">' + esc(s[2]) + '</div>' : '') + '</div>';
    }).join('') +
    '<div class="ga-try"><strong>جرّب بنفسك</strong>' +
      '<div class="ga-en" dir="' + (isArabic(d.try[0]) ? 'rtl' : 'ltr') + '">' + esc(d.try[0]) + '</div>' +
      '<details><summary>أظهر الجواب</summary>' + english(d.try[1]) + '<div class="ga-ar">' + esc(d.try[2]) + '</div></details></div>' +
    '<div class="ga-tip"><strong>تذكّر:</strong> ' + ar(d.tip) + '</div></div>';
}

function tableCard(d) {
  var cols = d.cols.split(',').map(function (c) { var p = c.split(':'); return { r: p[0], name: p[1] || ROLE[p[0]] }; });
  return '<div class="gr-card ga-card">' + NOSAY + '<h2>أمثلة أخرى في جدول</h2>' +
    '<table class="ga-table' + (cols.length > 3 ? ' ga-wide' : '') + '" dir="ltr"><thead><tr>' +
    cols.map(function (c) { return '<th class="ga-c-' + c.r + '" dir="rtl">' + c.name + '</th>'; }).join('') + '</tr></thead>' +
    d.rows.map(function (row) {
      return '<tbody><tr>' + row[0].split('|').map(function (cell, i) {
        return '<td class="ga-' + cols[i].r + '" dir="' + (isArabic(cell) ? 'rtl' : 'ltr') + '">' + esc(cell) + '</td>';
      }).join('') + '</tr><tr><td class="ga-tr" dir="rtl" colspan="' + cols.length + '">' + esc(row[1]) + '</td></tr></tbody>';
    }).join('') + '</table></div>';
}

var LIGHT = { s: ['#1d4ed8', '#dbe7ff'], h: ['#9a4a06', '#ffedd5'], v: ['#166534', '#dcfce7'], n: ['#b91c1c', '#fee2e2'], q: ['#6d28d9', '#ede9fe'], l: ['#0e6377', '#cffafe'], o: ['#334155', '#e5e9f0'] };
var DARK = { s: ['#a9c6ff', '#1c2f57'], h: ['#fdc57b', '#4a2d0c'], v: ['#86e3a8', '#123d26'], n: ['#ffaaaa', '#4d1c1c'], q: ['#cdb6ff', '#33215c'], l: ['#8fe1f0', '#0f3a44'], o: ['#cbd5e1', '#2b3548'] };

function css() {
  var out = '.gr .gr-card.ga-card{display:flex;flex-direction:column;gap:12px}' +
    '.ga-card .ga-intro{margin:0;font-size:17px;line-height:1.9}' +
    '.ga-step,.ga-try{border:1px solid var(--edge,#d8e2ef);border-radius:16px;padding:12px 14px}' +
    '.ga-head{display:flex;gap:8px;align-items:flex-start;font-weight:800;font-size:15.5px;line-height:1.7;margin-bottom:6px}' +
    '.ga-head b{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--brand,#086bed);color:#fff}' +
    '.ga-line{display:flex;align-items:center;justify-content:space-between;gap:8px;direction:ltr}' +
    '.ga-en{font-size:20px;font-weight:700;line-height:1.7;text-align:left}' +
    '.ga-en[dir=rtl]{text-align:right}' +
    '.ga-ar{font-size:16px;line-height:1.8}.ga-strong{font-size:18px;font-weight:700}' +
    '.ga-en span{border-radius:7px;padding:0 3px}' +
    '.gr .ga-card .ga-say{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--edge,#d8e2ef);background:transparent;color:inherit;display:grid;place-items:center;cursor:pointer}' +
    '.ga-say svg{width:20px;height:20px}' +
    '.ga-try summary{min-height:44px;line-height:44px;cursor:pointer;font-weight:800;color:var(--brand,#086bed)}' +
    '.ga-tip{border-radius:16px;padding:12px 14px;font-size:15.5px;line-height:1.9;background:#fdecec;color:#7a1f1f}' +
    'html[data-theme="dark"] .ga-tip{background:#4d1c1c;color:#ffd9d9}' +
    '.ga-table{width:100%;border-collapse:collapse;text-align:center;font-size:16px;font-weight:700;table-layout:auto}' +
    '.ga-table.ga-wide{font-size:14.5px}' +
    '.ga-table th{padding:8px 4px;font-size:13px;border:1px solid var(--edge,#d8e2ef)}' +
    '.ga-table td{padding:8px 4px;border:1px solid var(--edge,#d8e2ef);line-height:1.6;overflow-wrap:break-word}' +
    '.ga-table td.ga-tr{font-weight:500;font-size:15px;text-align:right;padding:4px 10px 10px;border-bottom:3px solid var(--edge,#d8e2ef)}';
  [['', LIGHT], ['html[data-theme="dark"] ', DARK]].forEach(function (t) {
    Object.keys(t[1]).forEach(function (k) {
      var fg = t[1][k][0], bg = t[1][k][1];
      if (k !== 'o') out += t[0] + '.gr .ga-card .ga-' + k + '{color:' + fg + '}';
      out += t[0] + '.gr .ga-card .ga-en .ga-' + k + '{color:' + fg + ';background:' + bg + '}';
      out += t[0] + '.gr .ga-card .ga-c-' + k + '{color:' + fg + ';background:' + bg + '}';
    });
  });
  var st = document.createElement('style'); st.id = 'cue-grammar-a1-cards'; st.textContent = out; document.head.appendChild(st);
}

/* تُستدعى من index.html بعد تعريف LESSONS مباشرة */
window.cueA1Cards = function (lessons) {
  css();
  Object.keys(D).forEach(function (key) {
    var lesson = lessons[key], d = D[key];
    if (!lesson || (lesson.lvl || 0) !== 0 || !lesson.cards.length) return;
    var render = lesson.card, original = lesson.cards, rest = lesson.cards.slice(d.keep ? 0 : 1);
    lesson.cards = [{ ga: 'steps' }, { ga: 'table' }].concat(rest);
    lesson.card = function (c) {
      if (c && c.ga === 'steps') return stepsCard(d, d.title || lesson.ar);
      if (c && c.ga === 'table') return tableCard(d);
      return render.apply(this, arguments).replace('<div class="gr-card', '<div data-a1-n="' + (original.indexOf(c) + 1) + '" class="gr-card');
    };
  });
};
})();
