/* بطاقتان في أول كل درس من دروس المستويات A1 وA2 وB1: شرح بالخطوات، ثم أمثلة أخرى في جدول.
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

/* ===== المستوى الثاني A2: تُضاف البطاقتان قبل بطاقات الدرس الأصلية ===== */
var A2 = {
33: { intro: 'في الأمر نبدأ بالفعل مباشرة، وفي النهي نضع Don’t قبله.',
  steps: [['اختر الفعل بأصله', '{v:sit}', 'يجلس'], ['ابدأ الجملة به دون فاعل', '{v:Sit} here.', 'اجلس هنا.'], ['للنهي ضع Don’t أولًا', '{n:Don’t} {v:sit} here.', 'لا تجلس هنا.'], ['للأدب أضف please', 'Please {v:sit} here.', 'اجلس هنا من فضلك.']],
  tip: 'الفاعل You مفهوم ولا نكتبه.', try: ['(لا تركض)', '{n:Don’t} {v:run}.', 'لا تركض.'],
  cols: 'o:أمر,n:نهي', rows: [['Stand up.|Don’t stand up.','قف · لا تقف'],['Close the window.|Don’t close the window.','أغلق النافذة · لا تغلقها'],['Come here.|Don’t come here.','تعال هنا · لا تأتِ'],['Take this bag.|Don’t take this bag.','خذ الحقيبة · لا تأخذها']] },
34: { intro: 'إذا كان الفاعل والمفعول به شخصًا واحدًا استعملنا ضمير self.',
  steps: [['الفاعل', '{s:She}', 'هي'], ['الفعل', '{s:She} {v:sees}', 'هي ترى'], ['إذا رأت نفسها: herself', '{s:She} {v:sees} {o:herself}.', 'هي ترى نفسها.']],
  tip: 'المفرد ينتهي بـ self والجمع بـ selves.', try: ['We enjoyed ___.', '{s:We} {v:enjoyed} {o:ourselves}.', 'استمتعنا.'],
  cols: 's,v,o:الضمير الانعكاسي', rows: [['I|taught|myself.','علّمت نفسي.'],['You|can wash|yourself.','تستطيع أن تغسل نفسك.'],['He|blamed|himself.','لام نفسه.'],['The cat|cleans|itself.','القطة تنظف نفسها.'],['They|introduced|themselves.','عرّفوا بأنفسهم.']] },
35: { intro: 'للمستقبل نضع will ثم الفعل بأصله، مع كل الضمائر.',
  steps: [['الفاعل', '{s:I}', 'أنا'], ['ثم will', '{s:I} {h:will}', 'أنا سـ'], ['ثم الفعل الأساسي', '{s:I} {h:will} {v:call} you.', 'سأتصل بك.'], ['النفي: will not = won’t', '{s:I} {h:won’t} {v:call}.', 'لن أتصل.'], ['السؤال: قدّم will', '{h:Will} {s:you} {v:call}?', 'هل ستتصل؟']],
  tip: 'لا تضف s ولا to بعد will.', try: ['He / travel', '{s:He} {h:will} {v:travel}.', 'سيسافر.'],
  cols: 's,h,v,o', rows: [['She|will|bake|a cake.','ستخبز كعكة.'],['We|will|move|next month.','سننتقل الشهر القادم.'],['It|will|rain|tonight.','ستمطر الليلة.'],['They|won’t|arrive|early.','لن يصلوا باكرًا.']] },
36: { intro: 'ترتيب السؤال: أداة، ثم مساعد، ثم فاعل، ثم فعل.',
  steps: [['أداة الاستفهام', '{q:Where}', 'أين'], ['المساعد بحسب الزمن', '{q:Where} {h:do}', ''], ['الفاعل', '{q:Where} {h:do} {s:you}', ''], ['الفعل بأصله', '{q:Where} {h:do} {s:you} {v:live}?', 'أين تسكن؟']],
  tip: 'المضارع do / does · الماضي did · المستقبل will.', try: ['(الماضي) أين سكنت؟', '{q:Where} {h:did} {s:you} {v:live}?', 'أين سكنت؟'],
  cols: 'q,h,s,v', rows: [['What|does|he|sell?','ماذا يبيع؟'],['When|did|they|leave?','متى غادروا؟'],['Why|do|you|study?','لماذا تدرس؟'],['How|will|she|travel?','كيف ستسافر؟'],['Where|did|we|park?','أين أوقفنا السيارة؟']] },
37: { intro: 'في الماضي يصير am / is إلى was، وare إلى were.',
  steps: [['جملة الحاضر', '{s:He} {h:is} busy.', 'هو مشغول.'], ['بدّل is بـ was', '{s:He} {h:was} busy.', 'كان مشغولًا.'], ['النفي', '{s:He} {h:was} {n:not} busy.', 'لم يكن مشغولًا.'], ['السؤال', '{h:Was} {s:he} busy?', 'هل كان مشغولًا؟']],
  tip: 'was مع I · He · She · It، وwere مع You · We · They.', try: ['They ___ late.', '{s:They} {h:were} late.', 'كانوا متأخرين.'],
  cols: 's,h,o', rows: [['I|was|in Riyadh.','كنت في الرياض.'],['It|was|a long day.','كان يومًا طويلًا.'],['You|were|very kind.','كنت لطيفًا جدًا.'],['We|were|neighbors.','كنا جيرانًا.'],['They|weren’t|at home.','لم يكونوا في البيت.']] },
38: { intro: 'أداة الربط تصل جملتين، ومعناها يحدد اختيارها.',
  steps: [['للتعارض: but', 'He is small, {l:but} he is strong.', 'صغير لكنه قوي.'], ['للسبب: because', 'I slept {l:because} I was tired.', 'نمت لأني كنت متعبًا.'], ['للنتيجة: so', 'I was tired, {l:so} I slept.', 'كنت متعبًا لذلك نمت.'], ['للشرط: if', '{l:If} you call, I will answer.', 'إذا اتصلت سأجيب.']],
  tip: 'because يأتي بعدها السبب، وso يأتي بعدها النتيجة.', try: ['She is rich, ___ she is not happy.', 'She is rich, {l:but} she is not happy.', 'غنية لكنها ليست سعيدة.'],
  cols: 'o:الجملة الأولى,l:الرابط,o:الجملة الثانية', rows: [['It was late,|so|we left.','تأخر الوقت فغادرنا.'],['Call me|when|you arrive.','اتصل بي عندما تصل.'],['We played|although|it rained.','لعبنا مع أنها أمطرت.'],['I will go|even if|it is far.','سأذهب حتى لو كان بعيدًا.']] },
39: { intro: 'نستخدمه لما يحدث الآن: am / is / are ثم الفعل مع ing.',
  steps: [['الفاعل', '{s:She}', 'هي'], ['المساعد المناسب', '{s:She} {h:is}', ''], ['الفعل + ing', '{s:She} {h:is} {v:reading} now.', 'هي تقرأ الآن.'], ['النفي: not بعد المساعد', '{s:She} {h:is} {n:not} {v:reading}.', 'هي لا تقرأ الآن.'], ['السؤال: قدّم المساعد', '{h:Is} {s:she} {v:reading}?', 'هل تقرأ الآن؟']],
  tip: 'أفعال مثل know وwant وlike لا تأخذ ing غالبًا.', try: ['They / swim / now', '{s:They} {h:are} {v:swimming} now.', 'يسبحون الآن.'],
  cols: 's,h,v,o', rows: [['I|am|waiting|for you.','أنا أنتظرك.'],['He|is|driving|to work.','يقود إلى العمل.'],['We|are|painting|the wall.','ندهن الجدار.'],['The baby|isn’t|sleeping|now.','الطفل ليس نائمًا الآن.']] },
40: { intro: 'ما كان مستمرًا في وقت من الماضي: was / were ثم الفعل مع ing.',
  steps: [['حدد وقتًا ماضيًا', 'at nine last night', 'الساعة التاسعة ليلة أمس'], ['الفاعل و was / were', '{s:I} {h:was}', 'كنت'], ['الفعل + ing', '{s:I} {h:was} {v:reading} at nine.', 'كنت أقرأ الساعة التاسعة.'], ['النفي والسؤال', '{s:I} {h:was}{n:n’t} {v:reading}. · {h:Were} {s:you} {v:reading}?', 'لم أكن أقرأ. · هل كنت تقرأ؟']],
  tip: 'was للمفرد، وwere مع You وWe وThey.', try: ['We / cook / at noon', '{s:We} {h:were} {v:cooking} at noon.', 'كنا نطبخ ظهرًا.'],
  cols: 's,h,v,o', rows: [['She|was|studying|all evening.','كانت تدرس طوال المساء.'],['They|were|running|in the park.','كانوا يركضون في المنتزه.'],['It|was|raining|at dawn.','كانت تمطر فجرًا.'],['He|wasn’t|listening|to me.','لم يكن يستمع إليّ.']] },
41: { intro: 'للسؤال نقدّم am / is / are أو was / were فقط.',
  steps: [['جملة مستمرة', '{s:He} {h:is} {v:working}.', 'هو يعمل.'], ['قدّم المساعد', '{h:Is} {s:he} {v:working}?', 'هل يعمل؟'], ['الماضي بالطريقة نفسها', '{h:Was} {s:he} {v:working}?', 'هل كان يعمل؟'], ['أضف أداة الاستفهام أولًا', '{q:Why} {h:was} {s:he} {v:working}?', 'لماذا كان يعمل؟']],
  tip: 'لا تضف do أو did مع الأزمنة المستمرة.', try: ['They are waiting.', '{h:Are} {s:they} {v:waiting}?', 'هل ينتظرون؟'],
  cols: 'q,h,s,v', rows: [['What|are|you|doing?','ماذا تفعل؟'],['Where|is|she|going?','إلى أين تذهب؟'],['Who|are|they|calling?','بمن يتصلون؟'],['What|were|you|watching?','ماذا كنت تشاهد؟']] },
42: { intro: 'البسيط للعادة أو الحدث المنتهي، والمستمر لما كان أثناء وقوعه.',
  steps: [['عادة: مضارع بسيط', '{s:He} {v:walks} every day.', 'يمشي كل يوم.'], ['الآن: مضارع مستمر', '{s:He} {h:is} {v:walking} now.', 'يمشي الآن.'], ['انتهى: ماضٍ بسيط', '{s:He} {v:walked} yesterday.', 'مشى أمس.'], ['كان مستمرًا: ماضٍ مستمر', '{s:He} {h:was} {v:walking} at six.', 'كان يمشي الساعة السادسة.']],
  tip: 'كلمة الزمن تدلك: every day · now · yesterday · at six.', try: ['Look! It ___ (rain).', '{s:It} {h:is} {v:raining}.', 'إنها تمطر.'],
  cols: 'o:البسيط,o:المستمر', rows: [['I drink coffee.|I am drinking coffee.','عادة · الآن'],['She works here.|She is working here today.','دائمًا · اليوم'],['We played.|We were playing.','انتهى · كان مستمرًا'],['He slept.|He was sleeping.','نام · كان نائمًا']] },
44: { intro: 'الفعل الناقص يضيف معنى، وبعده الفعل بأصله.',
  steps: [['اختر المعنى', 'can · must · should', 'يستطيع · يجب · ينبغي'], ['ضعه بعد الفاعل', '{s:You} {h:should}', 'ينبغي أن'], ['ثم الفعل بأصله', '{s:You} {h:should} {v:rest}.', 'ينبغي أن ترتاح.'], ['النفي والسؤال', '{s:You} {h:should}{n:n’t} {v:go}. · {h:Should} {s:I} {v:go}?', 'لا ينبغي أن تذهب. · هل أذهب؟']],
  tip: 'لا s ولا to ولا do مع الأفعال الناقصة.', try: ['(يستطيع) He ___ drive.', '{s:He} {h:can} {v:drive}.', 'يستطيع القيادة.'],
  cols: 's,h,v,o', rows: [['She|can|speak|English.','تستطيع التحدث بالإنجليزية.'],['I|could|swim|at five.','كنت أستطيع السباحة في الخامسة.'],['You|must|wear|a belt.','يجب أن تربط الحزام.'],['It|might|snow|tonight.','قد تثلج الليلة.'],['May|I|sit|here?','هل يمكنني الجلوس هنا؟']] },
45: { intro: 'have وhas هنا بمعنى «عنده»، وhad للماضي.',
  steps: [['I · You · We · They مع have', '{s:I} {v:have} a car.', 'عندي سيارة.'], ['He · She · It مع has', '{s:He} {v:has} a car.', 'عنده سيارة.'], ['الماضي had للجميع', '{s:He} {v:had} a car.', 'كان عنده سيارة.'], ['النفي والسؤال بـ do', '{s:He} {h:does}{n:n’t} {v:have} a car. · {q:Does} {s:he} {v:have} a car?', 'ليس عنده. · هل عنده؟']],
  tip: 'بعد doesn’t وDoes نقول have لا has.', try: ['Sara ___ two cats.', '{s:Sara} {v:has} two cats.', 'عند سارة قطتان.'],
  cols: 's,v,o', rows: [['We|have|a big family.','عندنا عائلة كبيرة.'],['She|has|long hair.','شعرها طويل.'],['They|had|a farm.','كانت عندهم مزرعة.'],['The house|has|three rooms.','في البيت ثلاث غرف.']] },
46: { intro: 'ضمير الملكية يغني عن صفة الملكية والاسم معًا.',
  steps: [['جملة بصفة ملكية', 'This is {o:my} pen.', 'هذا قلمي.'], ['احذف الاسم وغيّر my إلى mine', 'This pen is {o:mine}.', 'هذا القلم لي.'], ['للسؤال عن المالك: Whose', '{q:Whose} pen is this?', 'لمن هذا القلم؟']],
  tip: 'لا يأتي اسم بعد mine وyours وhers.', try: ['It is her bag. It is ___.', 'It is {o:hers}.', 'إنها لها.'],
  cols: 'o:الفاعل,o:صفة + اسم,o:ضمير ملكية', rows: [['I|my key|mine','مفتاحي · لي'],['you|your seat|yours','مقعدك · لك'],['he|his car|his','سيارته · له'],['she|her room|hers','غرفتها · لها'],['we|our land|ours','أرضنا · لنا'],['they|their idea|theirs','فكرتهم · لهم']] },
47: { intro: 'الاسم الموصول يربط جملتين عن الشيء نفسه.',
  steps: [['جملتان', 'I know a man. He is a pilot.', 'أعرف رجلًا. هو طيار.'], ['احذف الضمير المكرر He', 'I know a man … is a pilot.', ''], ['ضع who مكانه', 'I know a man {l:who} is a pilot.', 'أعرف رجلًا يعمل طيارًا.']],
  tip: 'who للشخص · which للشيء · where للمكان · whose للملكية.', try: ['This is the pen ___ I bought.', 'This is the pen {l:which} I bought.', 'هذا القلم الذي اشتريته.'],
  cols: 'o:الاسم,l:الموصول,o:التكملة', rows: [['the girl|who|won','البنت التي فازت'],['the bus|which|stops here','الحافلة التي تقف هنا'],['the city|where|I was born','المدينة التي وُلدت فيها'],['the man|whose|car is red','الرجل الذي سيارته حمراء'],['the day|when|we met','اليوم الذي التقينا فيه']] },
48: { intro: 'حدث في الماضي وأثره باقٍ: have / has ثم التصريف الثالث.',
  steps: [['الفاعل و have / has', '{s:She} {h:has}', 'هي قد'], ['التصريف الثالث', '{s:She} {h:has} {v:opened} the door.', 'لقد فتحت الباب.'], ['النفي', '{s:She} {h:has}{n:n’t} {v:opened} it.', 'لم تفتحه.'], ['السؤال', '{h:Has} {s:she} {v:opened} it?', 'هل فتحته؟']],
  tip: 'has مع He وShe وIt، وhave مع الباقي.', try: ['I / lose / my key', '{s:I} {h:have} {v:lost} my key.', 'لقد أضعت مفتاحي.'],
  cols: 's,h,v:V3,o', rows: [['I|have|seen|this film.','لقد شاهدت هذا الفيلم.'],['He|has|broken|the glass.','لقد كسر الكأس.'],['We|have|cleaned|the house.','لقد نظفنا البيت.'],['They|have|just|arrived.','وصلوا للتو.']] },
49: { intro: 'for للمدة، وsince لنقطة البداية، وever / never للخبرة.',
  steps: [['شيء مستمر حتى الآن', '{s:I} {h:have} {v:worked} here…', 'أعمل هنا…'], ['مدة: for', '…{l:for} two years.', 'منذ سنتين (مدة).'], ['بداية: since', '…{l:since} 2024.', 'منذ 2024.'], ['الخبرة: ever / never', '{h:Have} {s:you} ever {v:flown}? · {s:I} {h:have} {n:never} {v:flown}.', 'هل طرت يومًا؟ · لم أطر قط.']],
  tip: 'for + كم استمر، وsince + متى بدأ.', try: ['___ Monday', '{l:since} Monday', 'منذ الإثنين'],
  cols: 'l:for / since,o:الزمن', rows: [['for|ten minutes','منذ عشر دقائق'],['for|a week','منذ أسبوع'],['since|8 o’clock','منذ الساعة الثامنة'],['since|Ramadan','منذ رمضان'],['since|I was a child','منذ كنت طفلًا']] },
50: { intro: 'الزمن المنتهي يأخذ الماضي البسيط، والأثر الباقي يأخذ المضارع التام.',
  steps: [['هل ذكرت وقتًا انتهى؟', '{s:I} {v:ate} at one.', 'أكلت الساعة الواحدة.'], ['هل المهم الأثر الآن؟', '{s:I} {h:have} {v:eaten}.', 'لقد أكلت (ولست جائعًا).'], ['السؤال بحسب الزمن', '{q:Did} {s:you} {v:go} yesterday? · {h:Have} {s:you} {v:gone} yet?', 'هل ذهبت أمس؟ · هل ذهبت بعد؟']],
  tip: 'مع yesterday وlast وago لا تستخدم have.', try: ['She ___ (come) yesterday.', '{s:She} {v:came} yesterday.', 'جاءت أمس.'],
  cols: 'o:ماضٍ بسيط,o:مضارع تام', rows: [['I lost it last week.|I have lost it.','أضعته الأسبوع الماضي · أضعته (ومازال مفقودًا)'],['He wrote it in May.|He has written three books.','كتبه في مايو · كتب ثلاثة كتب حتى الآن'],['We met in 2020.|We have met before.','التقينا في 2020 · التقينا من قبل']] },
51: { intro: 'للنية أو التوقع: am / is / are ثم going to ثم الفعل.',
  steps: [['الفاعل والمساعد', '{s:We} {h:are}', 'نحن'], ['ثم going to', '{s:We} {h:are} going to', 'سوف'], ['ثم الفعل بأصله', '{s:We} {h:are} going to {v:travel}.', 'سوف نسافر.'], ['النفي والسؤال', '{s:We} {h:are} {n:not} going to {v:travel}. · {h:Are} {s:we} going to {v:travel}?', 'لن نسافر. · هل سنسافر؟']],
  tip: 'going to للخطة أو ما تراه قادمًا، وwill لقرار اللحظة.', try: ['He / buy / a house', '{s:He} {h:is} going to {v:buy} a house.', 'سوف يشتري بيتًا.'],
  cols: 's,h,o,v', rows: [['I|am|going to|call her.','سأتصل بها.'],['She|is|going to|be a doctor.','ستصبح طبيبة.'],['It|is|going to|rain.','ستمطر (الغيوم تدل).'],['They|aren’t|going to|come.','لن يأتوا.']] },
53: { intro: 'have to واجب تفرضه الظروف أو القوانين، وبعده الفعل بأصله.',
  steps: [['I · You · We · They: have to', '{s:I} {h:have to} {v:study}.', 'يجب أن أدرس.'], ['He · She · It: has to', '{s:He} {h:has to} {v:study}.', 'يجب أن يدرس.'], ['النفي: لا يلزم', '{s:He} {h:does}{n:n’t} {h:have to} {v:study}.', 'لا يلزمه أن يدرس.'], ['السؤال', '{q:Does} {s:he} {h:have to} {v:study}?', 'هل يجب أن يدرس؟']],
  tip: 'mustn’t تعني ممنوع، وdon’t have to تعني لا يلزم.', try: ['She ___ work. (have to)', '{s:She} {h:has to} {v:work}.', 'يجب أن تعمل.'],
  cols: 's,h,v,o', rows: [['We|have to|leave|now.','يجب أن نغادر الآن.'],['She|has to|take|her medicine.','يجب أن تأخذ دواءها.'],['I|had to|walk|home.','اضطررت أن أمشي إلى البيت.'],['You|don’t have to|pay|.','لا يلزمك الدفع.']] },
54: { intro: 'المقارنة بين اثنين بـ er وthan، والتفضيل على الجميع بـ the وest.',
  steps: [['الصفة', '{o:fast}', 'سريع'], ['بين اثنين: er + than', 'A car is {o:faster than} a bike.', 'السيارة أسرع من الدراجة.'], ['على الجميع: the + est', 'A plane is {o:the fastest}.', 'الطائرة هي الأسرع.'], ['الصفة الطويلة: more / most', '{o:more useful} · {o:the most useful}', 'أكثر فائدة · الأكثر فائدة']],
  tip: 'شواذ: good → better → the best.', try: ['old → ?', '{o:older} · {o:the oldest}', 'أكبر سنًا · الأكبر'],
  cols: 'o:الصفة,o:المقارنة,o:التفضيل', rows: [['short|shorter|the shortest','قصير'],['hot|hotter|the hottest','حار'],['easy|easier|the easiest','سهل'],['bad|worse|the worst','سيئ'],['famous|more famous|the most famous','مشهور']] },
55: { intro: 'نختار كلمة الكمية بحسب الاسم: معدود أم غير معدود.',
  steps: [['هل الاسم معدود؟', '{o:many} chairs · {o:a few} chairs', 'كراسي كثيرة · بضعة كراسي'], ['غير معدود؟', '{o:much} milk · {o:a little} milk', 'حليب كثير · قليل من الحليب'], ['أكثر من اللازم: too', 'This tea is {o:too} hot.', 'الشاي حار أكثر من اللازم.'], ['كافٍ: enough', 'He is old {o:enough}.', 'هو كبير بما يكفي.']],
  tip: 'enough بعد الصفة وقبل الاسم: enough money.', try: ['How ___ sugar?', '{q:How much} sugar?', 'كم من السكر؟'],
  cols: 'o:الكلمة,o:معدود,o:غير معدود', rows: [['كثير|many cars|much water','سيارات · ماء'],['قليل|a few days|a little time','أيام · وقت'],['بعض|some eggs|some rice','بيض · أرز'],['كثير من|a lot of friends|a lot of money','أصدقاء · مال']] },
56: { intro: 'الفعل الأول يحدد شكل الفعل الثاني.',
  steps: [['want وأمثاله + to', '{s:I} {v:want} to {v:drive}.', 'أريد أن أقود.'], ['enjoy وأمثاله + ing', '{s:I} {v:enjoy} {v:driving}.', 'أستمتع بالقيادة.'], ['الناقص + الأصل', '{s:I} {h:can} {v:drive}.', 'أستطيع القيادة.'], ['بعد حرف الجر + ing', '{s:I} am good {l:at} {v:driving}.', 'أنا جيد في القيادة.']],
  tip: 'احفظ الفعل الأول مع شكل ما بعده.', try: ['She hopes ___ (win).', '{s:She} {v:hopes} to {v:win}.', 'تأمل أن تفوز.'],
  cols: 's,v:الفعل الأول,o:ما بعده', rows: [['We|decided|to stay.','قررنا البقاء.'],['He|needs|to sleep.','يحتاج أن ينام.'],['She|finished|cooking.','أنهت الطبخ.'],['They|love|reading.','يحبون القراءة.'],['You|should|wait.','ينبغي أن تنتظر.']] },
57: { intro: 'الصفري للحقائق، والأول لاحتمال في المستقبل.',
  steps: [['الشرط: If + مضارع بسيط', '{l:If} you {v:freeze} water,', 'إذا جمّدت الماء،'], ['حقيقة دائمة: مضارع', '…it {v:becomes} ice.', 'يصبح ثلجًا.'], ['احتمال قادم: will', '{l:If} it {v:rains}, {s:I} {h:will} {v:stay}.', 'إذا أمطرت سأبقى.'], ['unless = إذا لم', '{l:Unless} you {v:hurry}, you will be late.', 'إن لم تسرع ستتأخر.']],
  tip: 'لا تضع will بعد If مباشرة.', try: ['If he ___ (study), he will pass.', 'If he {v:studies}, he {h:will} {v:pass}.', 'إذا درس سينجح.'],
  cols: 'o:الشرط,o:النتيجة', rows: [['If you heat butter,|it melts.','إذا سخنت الزبدة ذابت.'],['If I am tired,|I sleep early.','إذا تعبت نمت باكرًا.'],['If she calls,|I will answer.','إذا اتصلت سأرد.'],['If we don’t leave,|we will miss the bus.','إذا لم نغادر ستفوتنا الحافلة.']] },
58: { intro: 'الكلمات العامة: some / any / no / every، وللموافقة: So وNeither.',
  steps: [['إثبات: some', 'I see {o:someone}.', 'أرى شخصًا ما.'], ['نفي وسؤال: any', 'I don’t see {o:anyone}.', 'لا أرى أحدًا.'], ['وأنا كذلك (مثبت)', 'I am happy. {o:So am I}.', 'وأنا كذلك.'], ['وأنا كذلك (منفي)', 'I don’t smoke. {o:Neither do I}.', 'ولا أنا.']],
  tip: 'no- تحمل النفي وحدها: I see nothing.', try: ['I can swim. So ___ I.', 'So {h:can} I.', 'وأنا كذلك.'],
  cols: 'o:شيء,o:شخص,o:مكان', rows: [['something|someone|somewhere','some: شيء ما · شخص ما · مكان ما'],['anything|anyone|anywhere','any: أي شيء · أي أحد · أي مكان'],['nothing|no one|nowhere','no: لا شيء · لا أحد · لا مكان'],['everything|everyone|everywhere','every: كل شيء · الجميع · كل مكان']] },
59: { intro: 'الصفة تصف الاسم، والظرف يصف الفعل.',
  steps: [['صفة قبل الاسم', 'a {o:careful} driver', 'سائق حذر'], ['أضف ly للصفة', 'careful → careful{o:ly}', 'حذر ← بحذر'], ['ضع الظرف مع الفعل', '{s:He} {v:drives} {o:carefully}.', 'يقود بحذر.']],
  tip: 'شواذ: good → well · fast → fast · hard → hard.', try: ['She sings ___ (beautiful).', '{s:She} {v:sings} {o:beautifully}.', 'تغني بشكل جميل.'],
  cols: 'o:الصفة,o:الظرف,o:مثال', rows: [['quick|quickly|run quickly','يركض بسرعة'],['quiet|quietly|talk quietly','يتكلم بهدوء'],['happy|happily|play happily','يلعب بسعادة'],['good|well|cook well','يطبخ جيدًا'],['late|late|come late','يأتي متأخرًا']] }
};
Object.keys(A2).forEach(function (k) { A2[k].keep = true; D[k] = A2[k]; });
/* المستوى الثالث B1 من grammar-b1-cards.js */
var B1 = window.CUE_B1 || {};
Object.keys(B1).forEach(function (k) { B1[k].keep = true; D[k] = B1[k]; });

/* رسم الفكرة: محطات متتابعة على خط */
/* معنى كل زمن وترجمته، يظهر في أول بطاقة من دروس الأزمنة */
var MEAN = {
20: ['المضارع البسيط: عادة تتكرر أو حقيقة ثابتة. لا يعني أن الشيء يحدث الآن وأنا أتكلم.', 'بالفعل المضارع: I play = ألعب (عادةً).'],
26: ['المضارع البسيط المنفي: هذا الشيء ليس من عادتي، أو ليس حقيقة.', 'بـ «لا»: I don’t smoke = لا أدخّن.'],
27: ['السؤال في المضارع البسيط: نسأل عن عادة أو حقيقة، لا عن شيء يحدث الآن.', 'بـ «هل»: Do you swim? = هل تسبح؟'],
28: ['الماضي البسيط: شيء حدث وانتهى في وقت مضى، وغالبًا نعرف متى (yesterday).', 'بالفعل الماضي: I played = لعبتُ.'],
29: ['نفي الماضي وسؤاله: نتكلم عن شيء في وقت مضى وانتهى.', 'النفي بـ «لم»: I didn’t go = لم أذهب. والسؤال بـ «هل».'],
35: ['المستقبل بـ will: شيء لم يحدث بعد. قرار لحظة الكلام، أو توقّع، أو وعد.', 'بـ «سـ» أو «سوف»: I will help = سأساعد.'],
37: ['الماضي من am / is / are: حال كانت في وقت مضى.', 'بـ «كان»: I was tired = كنت متعبًا.'],
39: ['المضارع المستمر: الشيء يحدث الآن، وقت الكلام، ولم ينتهِ بعد.', 'بالمضارع مع «الآن»: I am reading = أنا أقرأ الآن.'],
40: ['الماضي المستمر: شيء كان يحدث في لحظة معيّنة من الماضي، وكان مستمرًا وقتها.', 'بـ «كان + مضارع»: I was reading = كنت أقرأ.'],
41: ['السؤال في المستمر: am / is / are لما يحدث الآن، وwas / were لما كان يحدث وقتها.', 'Are you reading? = هل تقرأ الآن؟ و Were you reading? = هل كنت تقرأ؟'],
42: ['البسيط للعادة أو للحدث المنتهي، والمستمر لشيء كان أو ما زال في أثناء حدوثه.', 'I read = أقرأ (عادةً)، أما I am reading = أقرأ الآن.'],
48: ['المضارع التام: شيء سبق أن عملته أو حدث، ولا نحدد متى، وله صلة بالوقت الحالي.', 'غالبًا بـ «لقد» أو «قد»: I have seen it = لقد رأيته.'],
49: ['مع since وfor: حالة بدأت في الماضي وما زالت مستمرة حتى وقت الكلام.', 'بالمضارع مع «منذ»: I have lived here for a year = أسكن هنا منذ سنة.'],
50: ['الماضي البسيط: حدث انتهى في وقت محدد. المضارع التام: حدث سبق، دون تحديد وقته، وأثره يهمنا الآن.', 'I ate at two = أكلت في الثانية. I have eaten = لقد أكلت.'],
51: ['المستقبل بـ going to: شيء لم يحدث بعد، لكني نويته من قبل أو أرى علامته الآن.', 'بـ «سـ» أو «أنوي أن»: I am going to travel = سأسافر / أنوي السفر.'],
81: ['المضارع التام المستمر: الشيء بدأ في الماضي، وما زال مستمرًا حتى الآن، وقت الكلام.', 'غالبًا بالمضارع مع «منذ»: I have been waiting for an hour = أنتظر منذ ساعة.'],
82: ['الماضي التام: شيء حدث وانتهى قبل حدث آخر في الماضي.', 'غالبًا بـ «كان قد»: I had left = كنت قد غادرت.'],
83: ['الماضي التام المستمر: شيء بدأ قبل لحظة في الماضي، وظلّ مستمرًا حتى تلك اللحظة.', 'غالبًا بـ «كان + مضارع + منذ»: I had been waiting for an hour = كنت أنتظر منذ ساعة.'],
86: ['المستقبل المستمر: شيء سيكون مستمرًا في وقت قادم. المستقبل التام: شيء سيكون قد اكتمل قبل وقت قادم.', 'I will be working = سأكون أعمل. I will have finished = سأكون قد انتهيت.'],
};
Object.keys(MEAN).forEach(function (k) { if (D[k]) D[k].mean = MEAN[k]; });
/* مقدمات هذه الدروس تكرر المعنى نفسه فنحذفها */
[39, 40, 81, 82, 83].forEach(function (k) { if (D[k]) D[k].intro = ''; });

function mean(m) {
  if (!m) return '';
  return '<div class="ga-mean"><strong>معنى الزمن</strong><p>' + ar(m[0]) + '</p><strong>في العربية</strong><p>' + ar(m[1]).replace(/(: |\. |، أما | و )(?=<bdi)/g, '$1<br>').replace(/ = /g, '<br>') + '</p></div>';
}

function flow(f) {
  if (!f) return '';
  return '<div class="ga-flow"><div class="ga-flow-t">' + ar(f[0]) + '</div><ol>' + f[1].map(function (n) {
    return '<li><span class="ga-when">' + ar(n[0]) + '</span><div class="ga-en" dir="ltr">' + mark(n[1]) + '</div><div class="ga-ar">' + ar(n[2]) + '</div></li>';
  }).join('') + '</ol></div>';
}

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
  return '<div class="gr-card ga-card">' + NOSAY + '<h2>' + esc(title) + '</h2>' + (d.intro ? '<p class="ga-intro">' + ar(d.intro) + '</p>' : '') + mean(d.mean) + flow(d.flow) +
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
    '.ga-mean{border-radius:18px;padding:12px 14px;border:2px solid var(--brand,#086bed)}' +
    '.ga-mean strong{display:block;font-size:14px;font-weight:900;color:var(--brand,#086bed)}' +
    '.gr .ga-mean p{margin:2px 0 8px;font-size:16px;line-height:1.9}.gr .ga-mean p:last-child{margin-bottom:0}' +
    '.ga-flow{border-radius:18px;padding:12px 14px;background:rgba(8,107,237,.07)}' +
    '.ga-flow-t{font-weight:900;font-size:14px;color:var(--brand,#086bed);margin-bottom:8px}' +
    '.gr .ga-flow ol{list-style:none;margin:0;padding:0}' +
    '.gr .ga-flow li{position:relative;margin:0;padding:0 26px 14px 0}' +
    '.ga-flow li:last-child{padding-bottom:0}' +
    '.ga-flow li::before{content:"";position:absolute;right:2px;top:6px;width:13px;height:13px;border-radius:50%;background:var(--brand,#086bed)}' +
    '.ga-flow li:not(:last-child)::after{content:"";position:absolute;right:7px;top:23px;bottom:-2px;width:3px;border-radius:3px;background:var(--brand,#086bed);opacity:.3}' +
    '.ga-when{display:block;font-size:13px;font-weight:800;opacity:.75}' +
    '.gr .ga-flow .ga-en{font-size:18px}.ga-flow .ga-ar{font-size:14.5px}' +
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
    if (!lesson || (lesson.lvl || 0) > 2 || !lesson.cards.length) return;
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
