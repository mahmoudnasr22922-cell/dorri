/* دُرّي — شاشة السبحة الجديدة (v150)
   الشكل والفكرة من مرجع محمود (تطبيق خِتام) بتصميم دُرّي الخاص: بني/ذهبي وخط المصحف.
   كل الكود والرسومات من عندنا — مفيش أي أصل أو كود منقول. */
(function () {
  if (window.__DORRI_TASBIH) return;
  window.__DORRI_TASBIH = 1;

  var KEY = 'dorri.tasbih.v1';
  var D = [
    { t: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ' },
    { t: 'سُبْحَانَ اللَّهِ الْعَظِيمِ' },
    { t: 'أَسْتَغْفِرُ اللَّهَ' },
    { t: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ' },
    { t: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ' },
    { t: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ' }
  ];
  var SH = [['ring', 'الحلقة'], ['wave', 'الموجة'], ['beads', 'الحبات'], ['naqsh', 'النقش'], ['moon', 'الهلال'], ['flip', 'العداد']];
  var CO = [['layl', 'ليلي', '#232840'], ['fayruz', 'فيروزي', '#2b8f8c'], ['ajami', 'عاجي', '#e6d6b4'], ['dhahabi', 'ذهبي', '#c39a3c'], ['zumurrud', 'زمردي', '#1f5c46']];
  var TGT = [['33', '٣٣ مرة', 'أذكار ما بعد الصلاة'], ['99', '٩٩ مرة', 'ثلاث دورات متتالية'], ['open', 'عدّ مفتوح', 'بلا حد، وتعيد العدّ من حيث شئت']];

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function dayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function colorOf(id) { for (var i = 0; i < CO.length; i++) if (CO[i][0] === id) return CO[i][2]; return '#c39a3c'; }

  function fxRead() { try { var o = JSON.parse(localStorage.getItem('amal.fx.v1') || 'null'); if (o && typeof o === 'object') return { sound: o.sound !== false, haptic: o.haptic !== false }; } catch (e) {} return { sound: true, haptic: true }; }
  function fxWrite(o) { try { localStorage.setItem('amal.fx.v1', JSON.stringify(o)); } catch (e) {} }

  var S = load();
  function load() {
    var o = { shape: 'ring', color: 'dhahabi', target: '33', dhikr: 0, c: {}, cy: {}, total: 0, day: dayKey(), haptic: true };
    try {
      var j = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (j) for (var k in o) if (j[k] !== undefined && j[k] !== null) o[k] = j[k];
    } catch (e) {}
    if (o.day !== dayKey()) { o.day = dayKey(); o.total = 0; o.c = {}; o.cy = {}; }
    var f = fxRead(); o.haptic = f.haptic; o.sound = f.sound;
    if (o.target !== 'open') o.target = +o.target === 99 ? '99' : '33';
    return o;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function num() { return S.c[S.dhikr] || 0; }
  function cyc() { return S.cy[S.dhikr] || 1; }
  function goal() { return S.target === 'open' ? 33 : +S.target; }
  function pct() { var g = goal(); return Math.max(0, Math.min(1, num() / g)); }

  var AC = null;
  function click() {
    if (!S.sound) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      var t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(1150, t);
      o.frequency.exponentialRampToValueAtTime(640, t + 0.05);
      g.gain.setValueAtTime(0.05, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + 0.07);
    } catch (e) {}
  }

  function buzz(ms) {
    if (!S.haptic) return;
    try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
  }

  /* ---------------- CSS ---------------- */
  function css() {
    if (document.getElementById('dt-css')) return;
    var st = document.createElement('style'); st.id = 'dt-css';
    st.textContent = [
      '#dt-host{--c:#c39a3c;padding:14px 16px 24px;direction:rtl;font-family:AmalUI,Cairo,system-ui,sans-serif;color:#2d221c}',
      '#dt-host *{box-sizing:border-box}',
      '#dt-host .dt-card{background:linear-gradient(180deg,#fffdf6,#f7efdd);border:1px solid #ecdfc4;border-radius:24px;padding:10px 14px 14px;box-shadow:0 10px 26px rgba(74,38,20,.10);overflow:hidden;position:relative;display:flex;flex-direction:column;min-height:calc(100dvh - 200px)}',
      '#dt-host .dt-card:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 42%,rgba(195,154,60,.14),transparent 62%);pointer-events:none}',
      '#dt-host .dt-top{display:flex;align-items:center;justify-content:space-between;gap:8px;position:relative;z-index:2}',
      '#dt-host .dt-t{font-size:15px;font-weight:800;color:#4a2614;letter-spacing:.2px}',
      '#dt-host .dt-acts{display:flex;align-items:center;gap:8px}',
      '#dt-host .dt-pill{border:1px solid #e0cfa8;background:#fffaf0;color:#4a2614;font:inherit;font-weight:800;font-size:14px;border-radius:20px;padding:7px 14px;line-height:1;min-width:52px}',
      '#dt-host .dt-ic{width:36px;height:36px;border-radius:50%;border:1px solid #e0cfa8;background:#fffaf0;color:#4a2614;display:flex;align-items:center;justify-content:center;padding:0}',
      '#dt-host .dt-ic svg{width:19px;height:19px}',
      '#dt-host .dt-dh{display:flex;align-items:center;justify-content:center;gap:6px;margin:8px 0 2px;min-height:96px;position:relative;z-index:2}',
      '#dt-host .dt-tx{font-family:AmalQuran,serif;font-size:23px;line-height:1.95;text-align:center;color:#4a2614;flex:1;padding:0 2px}',
      '#dt-host .dt-ch{border:0;background:transparent;color:#b9a173;font-size:26px;line-height:1;padding:6px 4px;width:30px;flex:0 0 30px}',
      '#dt-host .dt-dots{display:flex;gap:6px;justify-content:center;margin-bottom:4px;position:relative;z-index:2}',
      '#dt-host .dt-dots i{width:6px;height:6px;border-radius:50%;background:#e3d5b4;display:block;transition:background .2s,transform .2s}',
      '#dt-host .dt-dots i.on{background:#c39a3c;transform:scale(1.25)}',
      '#dt-host .dt-stage{position:relative;width:min(84vw,344px);height:min(84vw,344px);margin:auto;flex:0 0 auto;display:flex;align-items:center;justify-content:center;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .09s}',
      '#dt-host .dt-stage.tap{transform:scale(.972)}',
      '#dt-host .dt-stage svg.dt-svg{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;border-radius:50%}',
      '#dt-host .dt-num{font-family:AmalQuran,serif;font-weight:700;color:#4a2614;line-height:1.25;padding-bottom:14px;text-align:center;font-feature-settings:"ss01"}',
      '#dt-host .dt-numbig{font-size:46px}',
      '#dt-host .dt-sub{font-size:12.5px;color:#8a7551;margin-top:4px;letter-spacing:.2px;white-space:nowrap}',
      '#dt-host .dt-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;gap:0}',
      '#dt-host .dt-cardnum{background:#fffdf7;border-radius:22px;padding:16px 26px;box-shadow:0 8px 20px rgba(74,38,20,.13);text-align:center}',
      '#dt-host .dt-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;padding-top:10px;position:relative;z-index:2;font-size:12.5px;color:#7b6647}',
      '#dt-host .dt-foot b{color:#4a2614;font-size:14px}',
      '#dt-host .dt-rst{border:0;background:transparent;color:#a4895f;font:inherit;font-size:12.5px;padding:6px 8px;text-decoration:underline}',
      '#dt-host .dt-msg{position:absolute;left:0;right:0;bottom:8px;text-align:center;font-size:12.5px;color:#1f5c46;font-weight:700;opacity:0;transition:opacity .3s;pointer-events:none;z-index:3}',
      '#dt-host .dt-msg.on{opacity:1}',
      /* shapes */
      '#dt-host .dt-ring{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,var(--c) calc(var(--p,0) * 360deg),rgba(74,38,20,.10) 0);transition:background .2s linear}',
      '#dt-host .dt-ring:after{content:"";position:absolute;inset:12%;border-radius:50%;background:#fdf8ec;box-shadow:inset 0 1px 3px rgba(74,38,20,.06)}',
      '#dt-host .dt-thinring{position:absolute;inset:3%;border-radius:50%;background:conic-gradient(from 0deg,rgba(195,154,60,.6) calc(var(--p,0) * 360deg),transparent 0);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 3px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 3px))}',
      '#dt-host .dt-ringfill{fill:none;stroke-width:12;stroke-linecap:round;transition:stroke-dashoffset .45s cubic-bezier(.3,.8,.3,1)}',
      '#dt-host .dt-thin{fill:none;stroke:rgba(195,154,60,.35);stroke-width:2;transition:stroke-dashoffset .45s}',
      '#dt-host .dt-water{transition:y .5s cubic-bezier(.25,.9,.3,1)}',
      '#dt-host .dt-wavepath{animation:dtwave 3.4s linear infinite}',
      '@keyframes dtwave{0%{transform:translateX(0)}100%{transform:translateX(-100px)}}',
      '#dt-host .dt-rip{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;border:2px solid var(--c);opacity:.55;animation:dtrip .8s ease-out forwards;pointer-events:none}',
      '@keyframes dtrip{to{width:300px;height:300px;margin:-150px 0 0 -150px;opacity:0}}',
      '#dt-host .dt-bead{position:absolute;width:13px;height:13px;border-radius:50%;background:#e8dcc2;box-shadow:inset 0 1px 1px rgba(255,255,255,.7);transition:background .25s,transform .25s,box-shadow .25s}',
      '#dt-host .dt-bead.on{background:var(--c);box-shadow:0 2px 6px rgba(74,38,20,.25)}',
      '#dt-host .dt-bead.cur{transform:scale(1.5);box-shadow:0 0 0 4px rgba(195,154,60,.22),0 3px 8px rgba(74,38,20,.3)}',
      '#dt-host .dt-tassel{position:absolute;width:2px;height:16px;background:linear-gradient(#c39a3c,#e8c879);transform-origin:top center;animation:dtsway 1.8s ease-in-out infinite}',
      '@keyframes dtsway{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}',
      '#dt-host .dt-petal{transition:opacity .35s;opacity:.16}',
      '#dt-host .dt-petal.on{opacity:1}',
      '#dt-host .dt-bloom{opacity:0;transform:scale(.6);transform-box:view-box;transform-origin:50% 50%;transition:opacity .5s,transform .7s}',
      '#dt-host .dt-bloom.on{opacity:.95;transform:scale(1)}',
      '#dt-host .dt-flip{display:flex;gap:8px;align-items:center;justify-content:center}',
      '#dt-host .dt-tile{position:relative;width:62px;height:88px;border-radius:18px;background:var(--c);color:#fffdf7;display:flex;align-items:center;justify-content:center;font-family:AmalQuran,serif;font-size:50px;line-height:1;box-shadow:0 8px 18px rgba(74,38,20,.18);transition:transform .3s}',
      '#dt-host .dt-tile:after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(255,255,255,.28)}',
      '#dt-host .dt-tile.fl{animation:dtflip .34s ease}',
      '@keyframes dtflip{0%{transform:rotateX(0)}45%{transform:rotateX(88deg)}55%{transform:rotateX(-88deg)}100%{transform:rotateX(0)}}',
      '#dt-host .dt-pdots{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;max-width:260px;margin:10px auto 0}',
      '#dt-host .dt-pdots i{width:7px;height:7px;border-radius:50%;background:#e3d5b4;display:block;transition:background .2s}',
      '#dt-host .dt-pdots i.on{background:var(--c)}',
      /* sheet */
      '#dt-sheet{position:fixed;inset:0;z-index:2147482000;display:none;direction:rtl;font-family:AmalUI,Cairo,system-ui,sans-serif;color:#2d221c}',
      '#dt-sheet.open{display:block}',
      '#dt-sheet .dt-bd{position:absolute;inset:0;background:rgba(30,16,8,.42);opacity:0;transition:opacity .25s}',
      '#dt-sheet.open .dt-bd{opacity:1}',
      '#dt-sheet .dt-pn{position:absolute;left:0;right:0;bottom:0;max-height:88vh;overflow:auto;background:#fdfaf2;border-radius:24px 24px 0 0;padding:10px 18px calc(env(safe-area-inset-bottom,0px) + 22px);transform:translateY(100%);transition:transform .28s cubic-bezier(.2,.8,.2,1);box-shadow:0 -8px 30px rgba(30,16,8,.22)}',
      '#dt-sheet.open .dt-pn{transform:translateY(0)}',
      '#dt-sheet .dt-grab{width:44px;height:5px;border-radius:3px;background:#e0d2b4;margin:4px auto 12px}',
      '#dt-sheet h4{margin:16px 0 8px;font-size:15px;font-weight:800;color:#4a2614}',
      '#dt-sheet .dt-hint{font-size:12px;color:#8a7551;margin:-4px 0 8px}',
      '#dt-sheet .dt-opt{display:flex;align-items:center;gap:10px;width:100%;text-align:right;border:1.5px solid #e6dcc4;background:#fffdf7;border-radius:16px;padding:12px 14px;margin-bottom:8px;font:inherit}',
      '#dt-sheet .dt-opt.on{border-color:#c39a3c;background:#fffaee;box-shadow:0 4px 12px rgba(195,154,60,.16)}',
      '#dt-sheet .dt-rd{width:20px;height:20px;border-radius:50%;border:2px solid #d9c9a4;flex:0 0 20px;display:flex;align-items:center;justify-content:center}',
      '#dt-sheet .dt-opt.on .dt-rd{border-color:#1f5c46;background:#1f5c46}',
      '#dt-sheet .dt-opt.on .dt-rd:after{content:"";width:8px;height:8px;border-radius:50%;background:#fff}',
      '#dt-sheet .dt-ot{flex:1}',
      '#dt-sheet .dt-ot b{display:block;font-size:14.5px;color:#3a2a1c}',
      '#dt-sheet .dt-ot small{display:block;font-size:11.5px;color:#8a7551;margin-top:2px}',
      '#dt-sheet .dt-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}',
      '#dt-sheet .dt-tile2{border:1.5px solid #e6dcc4;background:#fffdf7;border-radius:16px;padding:8px 4px 6px;display:flex;flex-direction:column;align-items:center;gap:5px;font:inherit}',
      '#dt-sheet .dt-tile2.on{border-color:#c39a3c;background:#fffaee;box-shadow:0 4px 12px rgba(195,154,60,.16)}',
      '#dt-sheet .dt-tile2 span{font-size:11.5px;color:#5d4a33;font-weight:700}',
      '#dt-sheet .dt-mini{width:52px;height:52px}',
      '#dt-sheet .dt-colors{display:flex;justify-content:space-between;gap:6px}',
      '#dt-sheet .dt-col{display:flex;flex-direction:column;align-items:center;gap:5px;border:0;background:transparent;font:inherit;padding:0}',
      '#dt-sheet .dt-cw{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:2px solid transparent;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}',
      '#dt-sheet .dt-col.on .dt-cw{border-color:#4a2614}',
      '#dt-sheet .dt-col.on .dt-cw:after{content:"";width:12px;height:12px;border-radius:50%;background:#fff;opacity:.92}',
      '#dt-sheet .dt-col span{font-size:11px;color:#5d4a33}',
      '#dt-sheet .dt-sw{display:flex;align-items:center;justify-content:space-between;background:#fffdf7;border:1.5px solid #e6dcc4;border-radius:16px;padding:12px 14px;margin-top:4px}',
      '#dt-sheet .dt-sw span{font-size:14px;color:#3a2a1c;font-weight:700}',
      '#dt-sheet .dt-knob{width:46px;height:27px;border-radius:20px;background:#ded0b2;position:relative;transition:background .2s;flex:0 0 46px}',
      '#dt-sheet .dt-knob:after{content:"";position:absolute;top:3px;left:3px;width:21px;height:21px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.2)}',
      '#dt-sheet .dt-sw.on .dt-knob{background:#1f5c46}',
      '#dt-sheet .dt-sw.on .dt-knob:after{left:22px}',
      '#dt-sheet .dt-done{width:100%;margin-top:16px;border:0;border-radius:16px;background:#4a2614;color:#fffaf0;font:inherit;font-weight:800;font-size:15px;padding:13px}'
    ].join('');
    document.head.appendChild(st);
  }

  /* ---------------- mini previews for the sheet ---------------- */
  function mini(shape) {
    var c = '#c39a3c', w = 52;
    if (shape === 'ring') return '<svg class="dt-mini" viewBox="0 0 52 52"><circle cx="26" cy="26" r="20" fill="none" stroke="#eadfc6" stroke-width="7"/><circle cx="26" cy="26" r="20" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="125.6" stroke-dashoffset="72" transform="rotate(-90 26 26)"/></svg>';
    if (shape === 'wave') return '<svg class="dt-mini" viewBox="0 0 52 52"><circle cx="26" cy="26" r="21" fill="#f3ecdc"/><clipPath id="mwc"><circle cx="26" cy="26" r="21"/></clipPath><g clip-path="url(#mwc)"><rect x="0" y="30" width="52" height="26" fill="#1f5c46"/><path d="M0 30q6.5 -5 13 0t13 0 13 0 13 0v6H0z" fill="#1f5c46"/></g></svg>';
    if (shape === 'beads') {
      var s = '<svg class="dt-mini" viewBox="0 0 52 52">';
      for (var i = 0; i < 11; i++) {
        var a = (200 + i * (140 / 10)) * Math.PI / 180;
        var x = 26 + 18 * Math.cos(a), y = 26 + 18 * Math.sin(a);
        s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.6" fill="' + (i < 7 ? c : '#e6d9be') + '"/>';
      }
      return s + '</svg>';
    }
    if (shape === 'naqsh') {
      var s2 = '<svg class="dt-mini" viewBox="0 0 52 52">';
      for (var p = 0; p < 8; p++) s2 += '<ellipse cx="26" cy="26" rx="4.5" ry="11" fill="' + (p < 6 ? c : '#e6d9be') + '" transform="rotate(' + (p * 45) + ' 26 26) translate(0 -9)"/>';
      return s2 + '<circle cx="26" cy="26" r="4" fill="#4a2614"/></svg>';
    }
    if (shape === 'moon') return '<svg class="dt-mini" viewBox="0 0 52 52"><defs><mask id="mwm"><rect width="52" height="52" fill="#000"/><circle cx="26" cy="26" r="18" fill="#fff"/><circle cx="34" cy="26" r="15" fill="#000"/></mask></defs><circle cx="26" cy="26" r="18" fill="' + c + '" mask="url(#mwm)"/></svg>';
    return '<svg class="dt-mini" viewBox="0 0 52 52"><rect x="6" y="12" width="18" height="28" rx="5" fill="' + c + '"/><rect x="28" y="12" width="18" height="28" rx="5" fill="' + c + '"/><text x="15" y="33" font-size="17" fill="#fffdf7" text-anchor="middle" font-family="serif">٢</text><text x="37" y="33" font-size="17" fill="#fffdf7" text-anchor="middle" font-family="serif">١</text></svg>';
  }

  /* ---------------- stage builders ---------------- */
  var host = null, pad = null, stageEl = null, sheet = null;

  function stageHTML() {
    var c = colorOf(S.color);
    var g = goal(), n = num(), p = pct();
    var R = 47, CIRC = 2 * Math.PI * R;
    var thin = '<div class="dt-thinring" data-thinring style="--p:' + p.toFixed(3) + '"></div>';
    var h = (S.shape === 'flip') ? thin : '';

    if (S.shape === 'ring') {
      h += '<div class="dt-ring" data-ring style="--p:' + p.toFixed(3) + '"></div>';
      h += '<div class="dt-center"><div class="dt-num dt-numbig" data-num>' + ar(n) + '</div><div class="dt-sub" data-sub>من ' + ar(g) + ' · الدورة ' + ar(cyc()) + '</div></div>';
    } else if (S.shape === 'wave') {
      h += '<svg class="dt-svg" viewBox="0 0 200 200"><defs><clipPath id="dtclip"><circle cx="100" cy="100" r="76"/></clipPath></defs><circle cx="100" cy="100" r="76" fill="#f6efdf"/>' +
        '<g clip-path="url(#dtclip)"><rect class="dt-water" data-water x="-40" y="' + (176 - 152 * p).toFixed(1) + '" width="320" height="200" fill="' + c + '" opacity=".92"/>' +
        '<g data-wavewrap style="transform:translate(0,' + (176 - 152 * p).toFixed(1) + ')"><g class="dt-wavepath"><path d="M0 0q25 -10 50 0t50 0 50 0 50 0 50 0 50 0V200H0z" fill="' + c + '" opacity=".5"/></g></g></g>' +
        '<circle cx="100" cy="100" r="76" fill="none" stroke="rgba(74,38,20,.13)" stroke-width="2"/></svg>';
      h += '<div class="dt-center" style="padding-top:6px"><div class="dt-num" data-num style="font-size:52px;color:#3a2a1c;text-shadow:0 0 10px #fffdf7,0 0 18px #fffdf7,0 2px 6px rgba(255,253,247,.9)">' + ar(n) + '</div><div class="dt-sub" data-sub style="color:#fffdf7;opacity:.92;text-shadow:0 1px 4px rgba(0,0,0,.3)">من ' + ar(g) + '</div></div>';
    } else if (S.shape === 'beads') {
      var N = 33, span = 250, start = 145;
      h += '<svg class="dt-svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="82" fill="none" stroke="rgba(74,38,20,.06)" stroke-width="1"/></svg>';
      h += '<div style="position:absolute;inset:0" data-beads>';
      for (var i = 0; i < N; i++) {
        var a = (start + i * (span / (N - 1))) * Math.PI / 180;
        var x = 50 + 41 * Math.cos(a), y = 50 + 41 * Math.sin(a);
        h += '<div class="dt-bead' + (i < n ? ' on' : '') + (i === Math.min(n, N - 1) ? ' cur' : '') + '" data-b="' + i + '" style="left:' + x.toFixed(2) + '%;top:' + y.toFixed(2) + '%"></div>';
      }
      h += '</div>';
      h += '<div class="dt-center"><div class="dt-cardnum"><div class="dt-num dt-numbig" data-num>' + ar(n) + '</div><div class="dt-sub" data-sub>من ' + ar(g) + ' · الدورة ' + ar(cyc()) + '</div></div></div>';
    } else if (S.shape === 'naqsh') {
      var s = '<svg class="dt-svg" viewBox="0 0 200 200">';
      for (var q = 0; q < 8; q++) {
        var on = (q + 1) / 8 <= p + 0.001;
        s += '<g class="dt-petal' + (on ? ' on' : '') + '" data-p="' + q + '" transform="rotate(' + (q * 45) + ' 100 100)"><ellipse cx="100" cy="54" rx="13" ry="27" fill="' + c + '"/></g>';
      }
      s += '<circle cx="100" cy="100" r="42" fill="#fffdf7" stroke="rgba(195,154,60,.5)" stroke-width="1.5"/></svg>';
      h += s;
      h += '<div class="dt-center"><div class="dt-num dt-numbig" data-num>' + ar(n) + '</div><div class="dt-sub" data-sub>من ' + ar(g) + '</div></div>';
    } else if (S.shape === 'moon') {
      var dx = (1 - p) * 60;
      h += '<svg class="dt-svg" viewBox="0 0 200 200"><defs><mask id="dtmm"><rect width="200" height="200" fill="#000"/><circle cx="100" cy="100" r="66" fill="#fff"/><circle data-cut cx="' + (100 + dx).toFixed(1) + '" cy="100" r="62" fill="#000"/></mask></defs>' +
        '<g class="dt-bloom" data-bloom>';
      for (var b2 = 0; b2 < 12; b2++) h += '<ellipse cx="100" cy="100" rx="7" ry="20" fill="' + c + '" opacity=".5" transform="rotate(' + (b2 * 30) + ' 100 100) translate(0 -74)"/>';
      h += '</g><circle cx="100" cy="100" r="66" fill="' + c + '" mask="url(#dtmm)" style="filter:drop-shadow(0 6px 14px rgba(195,154,60,.35))"/></svg>';
      h += '<div class="dt-center"><div class="dt-num dt-numbig" data-num>' + ar(n) + '</div><div class="dt-sub" data-sub>من ' + ar(g) + '</div></div>';
    } else {
      var s3 = String(n).padStart(2, '0');
      h += '<div class="dt-center"><div class="dt-flip"><div class="dt-tile" data-t0>' + ar(s3[0]) + '</div><div class="dt-tile" data-t1>' + ar(s3[1]) + '</div></div><div class="dt-sub" data-sub>من ' + ar(g) + ' · الدورة ' + ar(cyc()) + '</div>';
      h += '<div class="dt-pdots" data-pdots>';
      for (var d = 0; d < g; d++) h += '<i class="' + (d < n ? 'on' : '') + '"></i>';
      h += '</div></div>';
    }
    return h;
  }

  function buildStage() {
    if (!stageEl) return;
    stageEl.style.setProperty('--c', colorOf(S.color));
    stageEl.innerHTML = stageHTML();
  }

  function paint() {
    if (!stageEl) return;
    var c = colorOf(S.color), g = goal(), n = num(), p = pct();
    stageEl.style.setProperty('--c', c);
    var ringEl = stageEl.querySelector('[data-ring]');
    if (ringEl) ringEl.style.setProperty('--p', p.toFixed(3));
    var thinEl = stageEl.querySelector('[data-thinring]');
    if (thinEl) thinEl.style.setProperty('--p', p.toFixed(3));
    var water = stageEl.querySelector('[data-water]');
    if (water) water.setAttribute('y', (176 - 152 * p).toFixed(1));
    var wave = stageEl.querySelector('[data-wavewrap]');
    if (wave) wave.style.transform = 'translate(0,' + (176 - 152 * p).toFixed(1) + ')';
    var beads = stageEl.querySelectorAll('[data-b]');
    for (var i = 0; i < beads.length; i++) {
      beads[i].classList.toggle('on', i < n);
      beads[i].classList.toggle('cur', i === Math.min(n, beads.length - 1));
    }
    var petals = stageEl.querySelectorAll('[data-p]');
    for (var q = 0; q < petals.length; q++) petals[q].classList.toggle('on', (q + 1) / petals.length <= p + 0.001);
    var cut = stageEl.querySelector('[data-cut]');
    if (cut) cut.setAttribute('cx', (100 + (1 - p) * 60).toFixed(1));
    var pdots = stageEl.querySelectorAll('[data-pdots] i');
    for (var d = 0; d < pdots.length; d++) pdots[d].classList.toggle('on', d < n);
    var nums = stageEl.querySelectorAll('[data-num]');
    for (var k = 0; k < nums.length; k++) nums[k].textContent = ar(n);
    var subs = stageEl.querySelectorAll('[data-sub]');
    for (var m = 0; m < subs.length; m++) subs[m].textContent = (S.target === 'open' ? 'من ' + ar(33) + ' · بلا حد' : 'من ' + ar(g) + ' · الدورة ' + ar(cyc()));
    if (S.shape === 'flip') {
      var s3 = String(n).padStart(2, '0'), t0 = stageEl.querySelector('[data-t0]'), t1 = stageEl.querySelector('[data-t1]');
      if (t0) t0.textContent = ar(s3[0]);
      if (t1) t1.textContent = ar(s3[1]);
    }
    paintChrome();
  }

  function paintChrome() {
    if (!host) return;
    var pill = host.querySelector('[data-pill]');
    if (pill) pill.textContent = S.target === 'open' ? '∞' : ar(+S.target);
    var tot = host.querySelector('[data-total]');
    if (tot) tot.textContent = ar(S.total);
    var dots = host.querySelectorAll('[data-dd] i');
    for (var i = 0; i < dots.length; i++) dots[i].classList.toggle('on', i === S.dhikr);
    var tx = host.querySelector('[data-tx]');
    if (tx) tx.textContent = D[S.dhikr].t;
  }

  /* ---------------- tap ---------------- */
  var msgT = null;
  function flash(text) {
    var m = host && host.querySelector('.dt-msg');
    if (!m) return;
    m.textContent = text;
    m.classList.add('on');
    clearTimeout(msgT);
    msgT = setTimeout(function () { m.classList.remove('on'); }, 2200);
  }

  function tap(e) {
    if (e && e.target && e.target.closest && e.target.closest('[data-nocount]')) return;
    if (e && e.cancelable) e.preventDefault();
    if (S.day !== dayKey()) { S.day = dayKey(); S.total = 0; S.c = {}; S.cy = {}; }
    var g = goal(), n = num() + 1;
    S.total++;
    var completed = false;
    if (S.target !== 'open' && n >= g) { S.c[S.dhikr] = 0; S.cy[S.dhikr] = cyc() + 1; completed = true; }
    else S.c[S.dhikr] = n;
    save();
    click();
    buzz(completed ? 220 : 9);
    if (completed) { flash('تمّت الدورة — تقبّل الله منك'); }
    if (stageEl) {
      stageEl.classList.add('tap');
      setTimeout(function () { if (stageEl) stageEl.classList.remove('tap'); }, 110);
      if (S.shape === 'wave') {
        var r = document.createElement('div'); r.className = 'dt-rip'; stageEl.appendChild(r);
        setTimeout(function () { if (r.parentNode) r.parentNode.removeChild(r); }, 820);
      }
      if (S.shape === 'flip') {
        var s3 = String(num()).padStart(2, '0'), prev = (n - 1);
        var t1 = stageEl.querySelector('[data-t1]');
        if (t1) { t1.classList.remove('fl'); void t1.offsetWidth; t1.classList.add('fl'); }
      }
      if (S.shape === 'moon' && completed) {
        var bl = stageEl.querySelector('[data-bloom]');
        if (bl) { bl.classList.add('on'); setTimeout(function () { bl.classList.remove('on'); }, 2600); }
      }
    }
    paint();
  }

  /* ---------------- host ---------------- */
  function hostHTML() {
    var h = '';
    h += '<div class="dt-card">';
    h += '<div class="dt-top" data-nocount><div class="dt-t">السبحة</div><div class="dt-acts"><button type="button" class="dt-pill" data-pill>' + (S.target === 'open' ? '∞' : ar(+S.target)) + '</button><button type="button" class="dt-ic" data-gear aria-label="إعدادات السبحة"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2.1" fill="#fffaf0"/><circle cx="15" cy="12" r="2.1" fill="#fffaf0"/><circle cx="8" cy="17" r="2.1" fill="#fffaf0"/></svg></button></div></div>';
    h += '<div class="dt-dh" data-nocount><button type="button" class="dt-ch" data-prev aria-label="الذكر السابق">›</button><div class="dt-tx" data-tx>' + esc(D[S.dhikr].t) + '</div><button type="button" class="dt-ch" data-next aria-label="الذكر التالي">‹</button></div>';
    h += '<div class="dt-dots" data-nocount>';
    for (var i = 0; i < D.length; i++) h += '<i data-dd class="' + (i === S.dhikr ? 'on' : '') + '"></i>';
    h += '</div>';
    h += '<div class="dt-stage" data-stage></div>';
    h += '<div class="dt-foot" data-nocount><span>مجموع اليوم <b data-total>' + ar(S.total) + '</b> تسبيحة</span><button type="button" class="dt-rst" data-rst>تصفير</button></div>';
    h += '<div class="dt-msg"></div>';
    h += '</div>';
    return h;
  }

  function buildSheet() {
    if (sheet) return;
    sheet = document.createElement('div');
    sheet.id = 'dt-sheet';
    sheet.innerHTML = '<div class="dt-bd" data-close></div><div class="dt-pn"><div class="dt-grab"></div>' +
      '<h4 style="margin-top:4px">عدد التسبيحات</h4><div class="dt-hint">يُعاد العدّ تلقائيًا عند إتمام الدورة</div><div data-opts></div>' +
      '<h4>شكل المسبحة</h4><div class="dt-grid" data-shapes></div>' +
      '<h4>لون الحبات</h4><div class="dt-colors" data-colors></div>' +
      '<h4>أثناء التسبيح</h4><div class="dt-sw" data-sw><span>اهتزاز مع كل تسبيحة</span><i class="dt-knob"></i></div><div class="dt-sw" data-sw2 style="margin-top:8px"><span>صوت النقر مع كل تسبيحة</span><i class="dt-knob"></i></div>' +
      '<button type="button" class="dt-done" data-close>تمّ</button></div>';
    document.body.appendChild(sheet);
    sheet.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) { closeSheet(); return; }
      var op = e.target.closest('[data-tg]');
      if (op) { S.target = op.getAttribute('data-tg'); save(); buildStage(); paint(); renderSheet(); return; }
      var sh = e.target.closest('[data-s]');
      if (sh) { S.shape = sh.getAttribute('data-s'); save(); buildStage(); paint(); renderSheet(); return; }
      var co = e.target.closest('[data-c]');
      if (co) { S.color = co.getAttribute('data-c'); save(); buildStage(); paint(); renderSheet(); return; }
      var sw = e.target.closest('[data-sw]');
      if (sw) { S.haptic = !S.haptic; fxWrite({ sound: S.sound, haptic: S.haptic }); save(); renderSheet(); buzz(12); return; }
      var sw2 = e.target.closest('[data-sw2]');
      if (sw2) { S.sound = !S.sound; fxWrite({ sound: S.sound, haptic: S.haptic }); save(); renderSheet(); click(); }
    });
  }
  function renderSheet() {
    if (!sheet) return;
    var o = '';
    for (var i = 0; i < TGT.length; i++) {
      o += '<button type="button" class="dt-opt' + (S.target === TGT[i][0] ? ' on' : '') + '" data-tg="' + TGT[i][0] + '"><i class="dt-rd"></i><span class="dt-ot"><b>' + TGT[i][1] + '</b><small>' + TGT[i][2] + '</small></span></button>';
    }
    sheet.querySelector('[data-opts]').innerHTML = o;
    var s = '';
    for (var j = 0; j < SH.length; j++) s += '<button type="button" class="dt-tile2' + (S.shape === SH[j][0] ? ' on' : '') + '" data-s="' + SH[j][0] + '">' + mini(SH[j][0]) + '<span>' + SH[j][1] + '</span></button>';
    sheet.querySelector('[data-shapes]').innerHTML = s;
    var c = '';
    for (var k = 0; k < CO.length; k++) c += '<button type="button" class="dt-col' + (S.color === CO[k][0] ? ' on' : '') + '" data-c="' + CO[k][0] + '"><i class="dt-cw" style="background:' + CO[k][2] + '"></i><span>' + CO[k][1] + '</span></button>';
    sheet.querySelector('[data-colors]').innerHTML = c;
    sheet.querySelector('[data-sw]').classList.toggle('on', !!S.haptic);
    sheet.querySelector('[data-sw2]').classList.toggle('on', !!S.sound);
  }
  function openSheet() { buildSheet(); renderSheet(); sheet.classList.add('open'); }
  function closeSheet() { if (sheet) sheet.classList.remove('open'); }

  function buildHost() {
    css();
    host = document.createElement('div');
    host.id = 'dt-host';
    host.innerHTML = hostHTML();
    pad.parentNode.insertBefore(host, pad);
    pad.style.display = 'none';
    stageEl = host.querySelector('[data-stage]');
    buildStage();
    paint();
    host.addEventListener('pointerdown', function (e) {
      if (e.target.closest('[data-nocount]')) return;
      tap(e);
    });
    host.querySelector('[data-pill]').addEventListener('click', function (e) { e.stopPropagation(); openSheet(); });
    host.querySelector('[data-gear]').addEventListener('click', function (e) { e.stopPropagation(); openSheet(); });
    host.querySelector('[data-next]').addEventListener('click', function (e) {
      e.stopPropagation(); S.dhikr = (S.dhikr + 1) % D.length; save(); buildStage(); paint();
    });
    host.querySelector('[data-prev]').addEventListener('click', function (e) {
      e.stopPropagation(); S.dhikr = (S.dhikr - 1 + D.length) % D.length; save(); buildStage(); paint();
    });
    var rstT = null;
    host.querySelector('[data-rst]').addEventListener('click', function (e) {
      e.stopPropagation();
      if (!rstT) { rstT = setTimeout(function () { rstT = null; }, 2500); this.textContent = 'اضغط تاني للتأكيد'; return; }
      clearTimeout(rstT); rstT = null;
      S.c = {}; S.cy = {}; S.total = 0; save(); buildStage(); paint(); this.textContent = 'تصفير';
    });
  }

  function unmount() {
    closeSheet();
    if (host && host.parentNode) host.parentNode.removeChild(host);
    if (pad && pad.style) pad.style.display = '';
    host = null; stageEl = null; pad = null;
  }

  function findPad() {
    var pads = document.querySelectorAll('.amal-pad');
    for (var i = 0; i < pads.length; i++) if (pads[i].querySelector('.amal-bead')) return pads[i];
    return null;
  }

  function scan() {
    var p = findPad();
    if (!p) { if (host) unmount(); return; }
    if (host && host.isConnected && p === pad) { if (p.style.display !== 'none') p.style.display = 'none'; return; }
    if (host) unmount();
    pad = p;
    try { buildHost(); } catch (e) { if (host && host.parentNode) host.parentNode.removeChild(host); host = null; pad = null; }
  }

  function boot() {
    scan();
    new MutationObserver(function () { scan(); }).observe(document.body, { childList: true, subtree: true });
    setInterval(scan, 1200);
    window.addEventListener('focus', function () { if (host) paint(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { if (S.day !== dayKey()) { S.day = dayKey(); S.total = 0; S.c = {}; S.cy = {}; save(); } if (host) { buildStage(); paint(); } } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.__dorriTasbih = { state: function () { return JSON.parse(JSON.stringify(S)); }, open: openSheet, tap: function () { tap(null); } };
})();
