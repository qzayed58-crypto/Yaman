/* تنويع الاختبارات: أسئلة «اكتب الجملة» بلوحة مفاتيح داخل الموقع (بلا لوحة مفاتيح الجهاز)،
   مع خلط أنواع الأسئلة حتى لا يتكرر النوع نفسه متتاليًا.
   cueQuizMix(qs, lesson) تعيد قائمة بالعدد نفسه، يحلّ فيها سؤال كتابة محلّ بعض الأسئلة. */
(function () {
  var OK = /^[A-Za-z ,.?!']+$/, AR = /[\u0600-\u06FF]/;
  var live = null;

  function plain(h) { var d = document.createElement('div'); d.innerHTML = String(h == null ? '' : h); return d.textContent.replace(/\s+/g, ' ').trim(); }
  function norm(s) { return String(s).replace(/[\u2018\u2019]/g, "'").replace(/\s+([,.?!])/g, '$1').replace(/\s+/g, ' ').trim(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* جملة كاملة صالحة للكتابة، مع علامة الترقيم في آخرها */
  function sentence(s) {
    s = norm(plain(s));
    if (!OK.test(s) || s.indexOf('..') > -1 || !/^[A-Z]/.test(s) || s.split(' ').length < 2 || s.length > 56) return '';
    if (!/[.?!]$/.test(s)) s += /^(Do|Does|Did|Is|Am|Are|Was|Were|Can|Could|Will|Would|Have|Has|Had|Should|May|Where|What|Who|When|Why|How)\b/.test(s) ? '?' : '.';
    return s;
  }

  function arabic(q) {
    var m = plain(q.html).match(/«([^»]+)»/);
    return m && AR.test(m[1]) ? m[1] : '';
  }

  /* الجملة الصحيحة لسؤال موجود، إن كان جوابه جملة */
  function fromQuestion(q) {
    if (/خاطئ|الخطأ|غير الصحيح|غير صحيح/.test(plain(q.html))) return null;
    var raw = q.multi ? (q.ordered && !q.pron && !q.post ? (q.correct || []).join(' ') : '') : q.ans;
    var t = raw ? sentence(raw) : '';
    return t ? { t: t, ar: arabic(q) } : null;
  }

  /* أمثلة بطاقات الدرس: للدروس التي لا تكفي أسئلتها */
  function fromCards(lesson) {
    var out = [];
    (lesson.cards || []).forEach(function (c) {
      var d = document.createElement('div');
      try { d.innerHTML = lesson.card(c); } catch (e) { return; }
      d.querySelectorAll('.gr-p-en').forEach(function (en) {
        var t = sentence(en.textContent), a = en.parentNode.querySelector('.gr-p-ar');
        if (t) out.push({ t: t, ar: a ? a.textContent.replace(/\s+/g, ' ').trim() : '' });
      });
      function add(en, a) {
        var t = sentence(en), x = a ? a.textContent.replace(/\s+/g, ' ').trim() : '';
        if (t && AR.test(x)) out.push({ t: t, ar: x });
      }
      d.querySelectorAll('.ga-table tbody').forEach(function (body) {
        var cells = body.querySelectorAll('tr:first-child td');
        add(Array.prototype.map.call(cells, function (td) { return td.textContent.trim(); }).join(' '), body.querySelector('.ga-tr'));
      });
      d.querySelectorAll('.ga-step,.ga-flow li').forEach(function (box) {
        var en = box.querySelector('.ga-en'), a = box.querySelector('.ga-ar');
        if (en && a) add(en.textContent, a);
      });
    });
    return out;
  }

  function isOrd(q) { return !!(q.multi && q.ordered && !q.pron && !q.post); }

  /* كلمات الجملة لا تتكرر، لأن كل زر يمثل كلمة واحدة */
  function orderable(s) {
    var w = s.t.split(' ');
    return !!s.ar && w.length > 2 && w.length < 10 && w.every(function (x, i) { return w.indexOf(x) === i; });
  }

  function orderQ(s) {
    var w = s.t.split(' '), chips = shuffle(w.slice());
    if (chips.join(' ') === s.t) chips.reverse();
    return { multi: true, ordered: true, correct: w, chips: chips, cls: '', big: false, opts: null, ans: s.t,
      html: 'رتّب الكلمات لتكوّن الجملة:<br><b>«' + esc(s.ar) + '»</b>', exp: 'الترتيب الصحيح: <bdi dir="ltr">' + esc(s.t) + '</bdi>' };
  }

  function typeQ(s, memory) {
    return { type: 'type', memory: memory && !!s.ar, target: s.t, ar: s.ar, typed: '', shift: false, hidden: false,
      html: '', big: false, cls: '', opts: null, ans: s.t };
  }

  function kind(q) {
    if (q.type === 'type') return 'type';
    if (q.multi) return q.ordered ? 'ord' : 'fill';
    return q.opts && q.opts.length === 2 && q.opts[0].t === 'صح' ? 'tf' : 'pick';
  }

  /* نأخذ كل مرة من أكبر مجموعة غير التي سبقت */
  function interleave(qs) {
    var groups = {}, out = [], last = 'type';
    qs.forEach(function (q) { var k = kind(q); (groups[k] = groups[k] || []).push(q); });
    while (out.length < qs.length) {
      var keys = shuffle(Object.keys(groups).filter(function (k) { return groups[k].length; }));
      var other = keys.filter(function (k) { return k !== last; });
      if (other.length) keys = other;
      keys.sort(function (a, b) { return groups[b].length - groups[a].length; });
      last = keys[0];
      out.push(groups[last].shift());
    }
    return out;
  }

  window.cueQuizMix = function (qs, lesson) {
    if (!qs || !qs.length) return qs;
    var want = Math.max(3, Math.min(8, Math.round(qs.length / 5))), used = {}, picked = [];
    var order = shuffle(qs.map(function (q, i) { return i; }).filter(function (i) { return !isOrd(qs[i]); }));
    qs.forEach(function (q) { if (isOrd(q)) used[sentence(q.correct.join(' '))] = 1; });
    order.sort(function (a, b) { return (arabic(qs[b]) ? 1 : 0) - (arabic(qs[a]) ? 1 : 0); });
    order.forEach(function (i) {
      var s = picked.length < want && fromQuestion(qs[i]);
      if (s && !used[s.t]) { used[s.t] = 1; picked.push({ i: i, s: s }); }
    });
    if (picked.length < want) {
      var seen = {}, extra = shuffle(fromCards(lesson).filter(function (s) { return !used[s.t] && !seen[s.t] && (seen[s.t] = 1); }));
      var free = order.filter(function (i) { return !picked.some(function (p) { return p.i === i; }); });
      free.sort(function (a, b) { return (kind(qs[a]) === 'pick' ? 0 : 1) - (kind(qs[b]) === 'pick' ? 0 : 1); });
      while (picked.length < want && extra.length && free.length) { var x = extra.shift(); used[x.t] = 1; picked.push({ i: free.shift(), s: x }); }
    }
    /* دروس الكلمات المفردة (الضمائر والأدوات): يكتب الكلمة أو العبارة القصيرة */
    for (var k = 0; k < order.length && picked.length < 3; k++) {
      var q = qs[order[k]], w = q.multi ? '' : norm(plain(q.ans));
      if (/^[A-Za-z']+( [A-Za-z']+){0,3}$/.test(w) && !used[w] && !picked.some(function (p) { return p.i === order[k]; })) {
        used[w] = 1;
        picked.push({ i: order[k], s: { t: w, ar: arabic(q) } });
      }
    }
    var list = qs.slice(), n = 0;
    picked.forEach(function (p) { list[p.i] = typeQ(p.s, n++ % 2 === 1); });

    var need = 4 - qs.filter(isOrd).length;
    if (need > 0) {
      var pool = [];
      order.forEach(function (i) { var x = fromQuestion(qs[i]); if (x) pool.push(x); });
      pool = shuffle(pool.concat(fromCards(lesson))).filter(function (x) { return orderable(x) && !used[x.t] && (used[x.t] = 1); });
      var spare = order.filter(function (i) { return list[i] === qs[i]; });
      while (need-- > 0 && pool.length && spare.length) list[spare.shift()] = orderQ(pool.shift());
    }
    return interleave(list);
  };

  function css() {
    if (document.getElementById('cue-typing-css')) return;
    var s = document.createElement('style');
    s.id = 'cue-typing-css';
    s.textContent =
      '.ty{display:flex;flex-direction:column;gap:10px;font-family:system-ui,sans-serif}' +
      '.ty-h{margin:0;text-align:center;font-weight:800;font-size:17px;color:var(--ink,#172033);line-height:1.8}' +
      '.ty-target,.ty-box{direction:ltr;text-align:left;border-radius:14px;padding:12px 14px;font-size:20px;line-height:1.6;color:var(--ink,#172033);user-select:none;-webkit-user-select:none}' +
      '.ty-target{background:var(--surface,#fff);border:2px dashed #2f5be7;font-weight:700}' +
      '.ty-box{background:var(--surface,#fff);border:2px solid var(--ink,#172033);min-height:58px;white-space:pre-wrap;overflow-wrap:anywhere}' +
      '.ty-box.ok{border-color:#136c34}.ty-box.bad{border-color:#b42318}' +
      '.ty-box mark{background:#fbd5d2;color:#8a120a;border-radius:3px}' +
      '.ty-cur{display:inline-block;width:2px;height:1.1em;vertical-align:-3px;background:#2f5be7}' +
      '.ty-ar{text-align:center;font-size:17px;color:var(--ink,#172033)}' +
      '.ty-kb{direction:ltr;display:flex;flex-direction:column;gap:6px;margin:0 -6px;touch-action:manipulation}' +
      '.ty-row{display:flex;gap:4px;justify-content:center}' +
      '.ty-kb button{flex:1;max-width:52px;min-width:0;height:46px;padding:0;border:0;border-radius:8px;background:var(--surface,#fff);color:var(--ink,#172033);box-shadow:0 2px 0 rgba(0,0,0,.28),0 0 0 1px rgba(0,0,0,.08);font:600 19px system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
      '.ty-kb button:active{transform:translateY(2px)}' +
      '.ty-kb button.w{max-width:68px;flex:1.5}.ty-kb button.sp{max-width:none;flex:5;font-size:15px}' +
      '.ty-kb button.on{background:#2f5be7;color:#fff}';
    document.head.appendChild(s);
  }

  function boxHtml(q, done) {
    var v = q.typed;
    if (!done) return esc(v) + '<span class="ty-cur"></span>';
    var t = q.target, k = 0;
    while (k < v.length && k < t.length && v[k] === t[k]) k++;
    if (norm(v) === t) return esc(v);
    return esc(v.slice(0, k)) + '<mark>' + esc(v.slice(k) || ' ') + '</mark>';
  }

  function keys(q) {
    function key(k, label, cls, name) {
      return '<button type="button" data-key="' + esc(k) + '"' + (cls ? ' class="' + cls + '"' : '') + (name ? ' aria-label="' + name + '"' : '') + '>' + (label || esc(k)) + '</button>';
    }
    function letters(s) { return s.split('').map(function (c) { return key(q.shift ? c.toUpperCase() : c); }).join(''); }
    return '<div class="ty-kb"><div class="ty-row">' + letters('qwertyuiop') + '</div><div class="ty-row">' + letters('asdfghjkl') + '</div>' +
      '<div class="ty-row">' + key('shift', '⇧', 'w' + (q.shift ? ' on' : ''), 'حرف كبير') + letters('zxcvbnm') + key('back', '⌫', 'w', 'حذف') + '</div>' +
      '<div class="ty-row">' + key(',') + key('.') + key('?') + key(' ', 'space', 'sp', 'مسافة') + key("'") + key('!') + '</div></div>';
  }

  window.cueType = {
    check: function (q) { return norm(q.typed) === q.target; },
    view: function (q, done) {
      css();
      live = done ? null : q;
      var waiting = q.memory && !q.hidden && !done;
      var word = !/[.?!]$/.test(q.target), what = word ? (q.target.indexOf(' ') < 0 ? 'الكلمة' : 'العبارة') : 'الجملة';
      var head = q.memory ? (waiting ? 'احفظ ' + what + ' التالية، ثم أخفِها واكتبها من ذاكرتك:' : 'اكتب ' + what + ' من ذاكرتك:') : 'اكتب ' + what + ' مطابقة لما يلي:';
      var h = '<div class="ty"><p class="ty-h">' + head + '</p>';
      if (!q.memory || waiting || done) h += '<div class="ty-target" lang="en">' + esc(q.target) + '</div>';
      if (q.ar) h += '<div class="ty-ar">' + esc(q.ar) + '</div>';
      if (waiting) return h + '<button type="button" class="gr-btn" data-key="hide">حفظتها، أخفِ ' + what + '</button></div>';
      h += '<div class="ty-box' + (done ? (window.cueType.check(q) ? ' ok' : ' bad') : '') + '" aria-live="polite" aria-label="ما كتبته">' + boxHtml(q, done) + '</div>';
      if (!done) h += keys(q) + '<button type="button" class="gr-btn" data-act="tcheck"' + (q.typed.trim() ? '' : ' disabled') + '>تأكيد الإجابة</button>';
      return h + '</div>';
    },
    note: function (q) {
      var v = norm(q.typed), t = q.target;
      if (v === t) return 'كتابتك مطابقة تمامًا.';
      if (v.toLowerCase() === t.toLowerCase()) return 'الكلمات صحيحة، لكن انتبه للحرف الكبير (زر ⇧).';
      if (v.replace(/[,.?!']/g, '').toLowerCase() === t.replace(/[,.?!']/g, '').toLowerCase()) return 'الكلمات صحيحة، لكن راجع علامات الترقيم.';
      return 'قارن ما كتبته بالأصل أعلاه؛ الجزء الملوّن هو بداية الاختلاف.';
    }
  };

  /* المفاتيح تحدّث الصندوق مباشرة دون إعادة رسم الصفحة */
  function press(k) {
    var q = live, root = document.querySelector('#pane-home .ty');
    if (!q || !root) return;
    if (k === 'hide') q.hidden = true;
    else if (k === 'shift') q.shift = !q.shift;
    else if (k === 'back') q.typed = q.typed.slice(0, -1);
    else if (q.typed.length < 90) { q.typed += k; if (/[a-z]/i.test(k)) q.shift = false; }
    var tmp = document.createElement('div');
    tmp.innerHTML = window.cueType.view(q, false);
    root.replaceWith(tmp.firstChild);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-key]');
    if (b) { e.preventDefault(); press(b.getAttribute('data-key')); }
  });
  /* لوحة مفاتيح الحاسوب غير مسموحة: لا يوجد حقل إدخال، ولا نستمع لها */
})();
