/* دُرّي — تتبّع تلقائي لأعمال اليوم + تذكير
   يعتمد على مخازن التطبيق نفسها:
   amal.deeds.v1  { custom:[], log:{ "YYYY-MM-DD":[ids] } }
   amal.act.v1    { "YYYY-MM-DD":{ morn:1, eve:1, azk:n, dua:n, tasbih:n, page:n, salah:n } }
   dorri.ward.v1  { day, target, seen:[] }
*/
(function () {
  var DEEDS = 'amal.deeds.v1';
  var ACT = 'amal.act.v1';
  var WARD = 'dorri.ward.v1';
  var CFG = 'amal.remind.v1';
  var AUTO = { 'adhkar-am': 1, 'adhkar-pm': 1, quran: 1, tasbih: 1 };
  var TITLE = {
    'adhkar-am': 'أذكار الصباح',
    'adhkar-pm': 'أذكار المساء',
    quran: 'ورد القرآن',
    tasbih: 'السبحة',
    duha: 'صلاة الضحى',
    sadaqa: 'صدقة ولو بجنيه',
    mother: 'اتصال بأمي'
  };
  var HINT = {
    'adhkar-am': 'بتتعلّم لوحدها لما تخلّص أذكار الصباح',
    'adhkar-pm': 'بتتعلّم لوحدها لما تخلّص أذكار المساء',
    quran: 'بتتعلّم لوحدها لما تخلّص وردك من المصحف',
    tasbih: 'بتتعلّم لوحدها لما تخلّص دورة سبحة'
  };

  function today() {
    try { return new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' }); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
  }
  function read(k, d) {
    try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v && typeof v === 'object' ? v : d; }
    catch (e) { return d; }
  }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function cfg() {
    var c = read(CFG, {});
    if (!c.time) c.time = '20:00';
    if (!c.on) c.on = {};
    return c;
  }
  function doneToday() {
    var d = read(DEEDS, { custom: [], log: {} });
    return (d.log && d.log[today()]) || [];
  }
  function allIds() {
    var d = read(DEEDS, { custom: [], log: {} });
    var ids = ['adhkar-am', 'duha', 'quran', 'sadaqa', 'mother', 'adhkar-pm', 'tasbih'];
    var out = ids.slice();
    (d.custom || []).forEach(function (c) { out.push(c.id); });
    return out;
  }
  function titleOf(id) {
    if (TITLE[id]) return TITLE[id];
    var d = read(DEEDS, { custom: [] });
    var c = (d.custom || []).filter(function (x) { return x.id === id; })[0];
    return c ? c.t : id;
  }
  function mark(id) {
    var d = read(DEEDS, { custom: [], log: {} });
    if (!d.log) d.log = {};
    var day = today();
    var list = d.log[day] || [];
    if (list.indexOf(id) >= 0) return false;
    list = list.concat([id]);
    d.log[day] = list;
    var keys = Object.keys(d.log).sort().slice(-60);
    var log = {};
    keys.forEach(function (k) { log[k] = d.log[k]; });
    d.log = log;
    write(DEEDS, d);
    try { window.dispatchEvent(new Event('dorri:sync')); } catch (e) {}
    paint();
    return true;
  }
  function unmark(id) {
    var d = read(DEEDS, { custom: [], log: {} });
    var day = today();
    var list = (d.log && d.log[day]) || [];
    d.log[day] = list.filter(function (x) { return x !== id; });
    write(DEEDS, d);
    try { window.dispatchEvent(new Event('dorri:sync')); } catch (e) {}
    paint();
  }

  /* ---------- التتبّع التلقائي ---------- */
  function auto() {
    var day = today();
    var a = read(ACT, {})[day] || {};
    var w = read(WARD, {});
    if (a.morn) mark('adhkar-am');
    if (a.eve) mark('adhkar-pm');
    if (a.tasbih) mark('tasbih');
    if (w && w.day === day && (w.seen || []).length >= (w.target || 10)) mark('quran');
  }

  /* ---------- الإشعارات ---------- */
  var notified = '';
  function pending() {
    var done = doneToday();
    return allIds().filter(function (id) { return done.indexOf(id) < 0; });
  }
  function nowHM() {
    var d = new Date();
    return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
  }
  function maybeNotify() {
    var c = cfg();
    var day = today();
    if (notified === day) return;
    var p = pending();
    if (!p.length) return;
    if (nowHM() < c.time) return;
    notified = day;
    var names = p.map(titleOf).slice(0, 4).join('، ');
    var body = 'فاضل عليك النهاردة: ' + names + (p.length > 4 ? ' وكمان ' + (p.length - 4) : '');
    try {
      if (window.Notification && Notification.permission === 'granted') {
        var n = new Notification('دُرّي · أعمال اليوم', { body: body, tag: 'dorri-deeds-' + day, dir: 'rtl', lang: 'ar' });
        n.onclick = function () { try { window.focus(); n.close(); } catch (e) {} };
      }
    } catch (e) {}
  }
  function askPermission(btn) {
    if (!window.Notification) { if (btn) btn.textContent = 'المتصفح ده مش بيدعم الإشعارات'; return; }
    if (Notification.permission === 'granted') { if (btn) btn.textContent = 'التنبيهات مفعّلة ✓'; return; }
    if (Notification.permission === 'denied') { if (btn) btn.textContent = 'الإشعارات ممنوعة من إعدادات المتصفح'; return; }
    try {
      Notification.requestPermission().then(function (r) { paint(); });
    } catch (e) { paint(); }
  }

  /* ---------- الكارت ---------- */
  var card = null;
  function build() {
    var el = document.createElement('div');
    el.className = 'da-card';
    el.setAttribute('data-nocount', '');
    el.innerHTML =
      '<div class="da-top"><div class="da-ttl">عليك النهاردة</div><div class="da-sub" data-sub></div></div>' +
      '<div class="da-list" data-list></div>' +
      '<div class="da-foot"><label class="da-time">تذكير الساعة <input type="time" data-time></label>' +
      '<button type="button" class="da-bell" data-bell>فعّل التنبيهات</button></div>';
    el.querySelector('[data-time]').addEventListener('change', function (e) {
      var c = cfg(); c.time = e.target.value || '20:00'; write(CFG, c); notified = '';
      maybeNotify();
    });
    el.querySelector('[data-bell]').addEventListener('click', function (e) { askPermission(e.currentTarget); });
    el.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-do]') : null;
      if (!b) return;
      e.preventDefault(); e.stopPropagation();
      var id = b.getAttribute('data-do');
      if (doneToday().indexOf(id) >= 0) unmark(id); else mark(id);
    });
    return el;
  }
  function paint() {
    if (!card || !card.isConnected) return;
    var c = cfg();
    var done = doneToday();
    var ids = allIds();
    var p = ids.filter(function (id) { return done.indexOf(id) < 0; });
    var sub = card.querySelector('[data-sub]');
    if (sub) {
      sub.textContent = p.length ? ('فاضل ' + ar(p.length) + ' من ' + ar(ids.length)) : 'خلّصت كل حاجة النهاردة — تقبّل الله';
    }
    var list = card.querySelector('[data-list]');
    if (list) {
      var html = '';
      if (!p.length) {
        html = '<div class="da-done">خلّصت كل حاجة النهاردة — تقبّل الله</div>';
      } else {
        p.forEach(function (id) {
          var auto = AUTO[id] ? ' data-auto="1"' : '';
          html += '<button type="button" class="da-chip"' + auto + ' data-do="' + id + '">' +
            '<span class="da-chk"></span><span>' + titleOf(id) + '</span></button>';
        });
      }
      if (list.innerHTML !== html) list.innerHTML = html;
    }
    var ti = card.querySelector('[data-time]');
    if (ti && ti.value !== c.time) ti.value = c.time;
    var bell = card.querySelector('[data-bell]');
    if (bell) {
      if (!window.Notification) bell.textContent = 'الإشعارات مش مدعومة هنا';
      else if (Notification.permission === 'granted') bell.textContent = 'التنبيهات مفعّلة ✓';
      else if (Notification.permission === 'denied') bell.textContent = 'الإشعارات ممنوعة من المتصفح';
      else bell.textContent = 'فعّل التنبيهات';
    }
  }
  function ar(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

  function mount() {
    var pad = document.querySelector('.amal-pad');
    if (!pad) { card = null; return; }
    var hero = pad.querySelector('.amal-hero');
    if (!hero) { card = null; return; }
    if (card && card.isConnected && card.parentNode === pad) { paint(); return; }
    card = build();
    hero.parentNode.insertBefore(card, hero.nextSibling);
    paint();
  }

  /* ---------- الستايل ---------- */
  function style() {
    if (document.getElementById('da-style')) return;
    var s = document.createElement('style');
    s.id = 'da-style';
    s.textContent = [
      '.da-card{margin:12px 0 4px;border:1px solid var(--hair,#e2e8e0);background:var(--card,#fff);border-radius:16px;padding:12px 12px 8px;direction:rtl}',
      '.da-top{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:6px}',
      '.da-ttl{font-weight:800;font-size:14px;color:var(--ink,#1b4a38)}',
      '.da-sub{font-size:11.5px;color:var(--sub,#6d8a78)}',
      '.da-list{display:flex;flex-wrap:wrap;gap:6px}',
      '.da-done{font-size:12.5px;color:var(--sub,#6d8a78);padding:4px 2px}',
      '.da-chip{display:inline-flex;align-items:center;gap:6px;background:none;border:1px solid var(--hair,#e2e8e0);border-radius:999px;padding:6px 11px;font:inherit;font-size:12.5px;color:var(--ink,#1b4a38);cursor:pointer}',
      '.da-chip[data-auto]::after{content:"· تلقائي";font-size:9px;color:var(--sub,#6d8a78);opacity:.85}',
      '.da-chip .da-chk{width:13px;height:13px;border-radius:50%;border:1.5px solid var(--dim,#c9d8cd);flex:0 0 auto}',
      '.da-row{display:flex;align-items:center;gap:9px;width:100%;background:none;border:0;padding:7px 2px;font:inherit;font-size:13.5px;color:var(--ink,#1b4a38);text-align:start;cursor:pointer}',
      '.da-row .da-chk{width:20px;height:20px;border-radius:50%;border:1.6px solid var(--dim,#c9d8cd);display:flex;align-items:center;justify-content:center;font-size:12px;color:#fff;flex:0 0 auto}',
      '.da-row.on .da-chk{background:var(--c,#c9a24a);border-color:var(--c,#c9a24a)}',
      '.da-row.on .da-name{opacity:.6;text-decoration:line-through}',
      '.da-auto{font-style:normal;font-size:10px;color:var(--sub,#6d8a78);border:1px solid var(--hair,#e2e8e0);border-radius:8px;padding:0 4px;margin-inline-start:6px}',
      '.da-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid var(--hair,#eef2ec);margin-top:6px;padding-top:8px}',
      '.da-time{font-size:11.5px;color:var(--sub,#6d8a78);display:flex;align-items:center;gap:6px}',
      '.da-time input{font:inherit;font-size:12px;border:1px solid var(--hair,#e2e8e0);background:transparent;border-radius:8px;padding:3px 6px;color:var(--ink,#1b4a38)}',
      '.da-bell{font:inherit;font-size:11.5px;font-weight:700;background:none;border:1px solid var(--hair,#e2e8e0);border-radius:10px;padding:5px 9px;color:var(--ink,#1b4a38);cursor:pointer}'
    ].join('');
    document.head.appendChild(s);
  }

  /* ---------- التشغيل ---------- */
  /* ---------- تنظيف مفاتيح الشاشات اللاتينية اللي بتتطبع كنص ---------- */
  function stripKeys() {
    try {
      var scopes = document.querySelectorAll('.amal-scroll,.amal-pad,.amal-shell,.amal-mushaf,.amal-mdview');
      for (var i = 0; i < scopes.length; i++) {
        var w = document.createTreeWalker(scopes[i], NodeFilter.SHOW_TEXT, null);
        var kill = [], n2;
        while ((n2 = w.nextNode())) {
          var t = (n2.nodeValue || '').trim();
          if (!t || t.length > 19) continue;
          if (!/^[a-z][a-z0-9_.:-]*$/.test(t)) continue;
          var pe = n2.parentElement;
          if (pe && /^(INPUT|TEXTAREA|SCRIPT|STYLE|CODE|PRE)$/.test(pe.tagName)) continue;
          kill.push(n2);
        }
        for (var k = 0; k < kill.length; k++) {
          try { kill[k].parentNode.removeChild(kill[k]); } catch (e) {}
        }
      }
    } catch (e) {}
  }

  function boot() {
    style();
    auto();
    stripKeys();
    mount();
    window.addEventListener('amal-act', function () { auto(); });
    window.addEventListener('storage', function (e) {
      if (!e || e.key === DEEDS || e.key === ACT || e.key === WARD) { auto(); paint(); }
    });
    var queued = false;
    function kick() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        stripKeys();
        if (!card || !card.isConnected) mount(); else paint();
      });
    }
    try {
      new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var t = muts[i].target;
          if (card && (t === card || (t && t.nodeType === 1 && card.contains(t)))) return;
        }
        kick();
      }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    setInterval(function () { auto(); stripKeys(); mount(); maybeNotify(); }, 4000);
    setInterval(function () { if (card && card.isConnected) paint(); }, 15000);
    maybeNotify();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
