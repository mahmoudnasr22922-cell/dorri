/* دُرّي — شاشة السبحة (v152) — مطابقة بصرية لمراجع محمود:
   خلفية #e3ede5، هيدر شفاف بأزرار دايرية، ذكر أخضر غامق كبير، حلقة رقيقة،
   حبات على قوس مفتوح + حبة إمام ذهبية بشرابة، موجة بسطح مموّج، هلال على ثيم غامق،
   نقش ذهبي/أخضر، عداد متقلب ببطاقتين + ٣٣ نقطة. كل الكود والأصول من عندنا. */
(function () {
  if (window.__DORRI_TASBIH) return;
  window.__DORRI_TASBIH = 1;

  var KEY = 'dorri.tasbih.v1';
  var D = [
    { t: 'سُبْحَانَ اللَّهِ' },
    { t: 'الْحَمْدُ لِلَّهِ' },
    { t: 'اللَّهُ أَكْبَرُ' },
    { t: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ' },
    { t: 'أَسْتَغْفِرُ اللَّهَ' },
    { t: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ' },
    { t: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ' }
  ];
  var SH = [['ring', 'الحلقة'], ['beads', 'الحبات'], ['wave', 'الموجة'], ['flip', 'العداد'], ['moon', 'الهلال'], ['naqsh', 'النقش']];
  var CO = [['layl', 'ليلي', '#1f2a44'], ['fayruz', 'فيروزي', '#2f8f8b'], ['ajami', 'عاجي', '#e8dcc2'], ['dhahabi', 'ذهبي', '#c9a24a'], ['zumurrud', 'زمردي', '#1f5c46']];
  var TGT = [['33', '٣٣ مرة', 'أذكار ما بعد الصلاة'], ['99', '٩٩ مرة', 'ثلاث دورات متتالية'], ['open', 'عدّ مفتوح', 'بلا حد، وتعيد العدّ متى شئت']];

  var INK = '#1b4a38', WATER = '#2b7457', GOLD = '#c9a24a', CARD = '#ffffff', BG = '#e3ede5';

  /* ثيم كامل لكل لون: خلفية، نص، هيدر، حدود، شكل، ماء، ورقة */
  var PALETTE = {
    layl:     { bg: '#16203a', ink: '#eef1f8', sub: '#a3b3d0', dim: 'rgba(255,255,255,.17)', track: 'rgba(255,255,255,.15)', chip: 'rgba(255,255,255,.10)', card: '#1f2b49', shape: '#d9b86a', water: '#2f6a86', hair: 'rgba(255,255,255,.10)', dark: true },
    fayruz:   { bg: '#e2f0ee', ink: '#11504e', sub: '#5d8b88', dim: '#c9dfdb', track: '#d4e7e3', chip: '#ffffff', card: '#ffffff', shape: '#2f8f8b', water: '#2f8f8b', hair: 'rgba(17,80,78,.09)', dark: false },
    ajami:    { bg: '#f6f0e2', ink: '#4a3b22', sub: '#8b7a5c', dim: '#e3d9c4', track: '#e8dfcc', chip: '#ffffff', card: '#ffffff', shape: '#a8905e', water: '#a8905e', hair: 'rgba(74,59,34,.08)', dark: false },
    dhahabi:  { bg: '#f1e8d3', ink: '#5a4419', sub: '#8a7548', dim: '#e3d8bd', track: '#e6dcc3', chip: '#ffffff', card: '#ffffff', shape: '#c9a24a', water: '#c9a24a', hair: 'rgba(90,68,25,.08)', dark: false },
    zumurrud: { bg: '#e3ede5', ink: '#1b4a38', sub: '#6d8a78', dim: '#cddcd1', track: '#dfe8e0', chip: '#fbfdfa', card: '#ffffff', shape: '#1f5c46', water: '#2b7457', hair: 'rgba(27,74,56,.08)', dark: false }
  };
  var NIGHT = { bg: '#16342a', ink: '#eaf4ec', sub: '#9dbdab', dim: 'rgba(255,255,255,.17)', track: 'rgba(255,255,255,.15)', chip: 'rgba(255,255,255,.10)', card: '#1c3a2e', shape: '#f0d191', water: '#2b7457', hair: 'rgba(255,255,255,.08)', dark: true };
  function palette() {
    var p = PALETTE[S.color] || PALETTE.zumurrud;
    if (S.shape === 'moon') { var n = {}; for (var k in NIGHT) n[k] = NIGHT[k]; n.shape = p.dark ? p.shape : p.shape; return n; }
    return p;
  }

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function dayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function colorOf(id) { for (var i = 0; i < CO.length; i++) if (CO[i][0] === id) return CO[i][2]; return GOLD; }
  function fxRead() { try { var o = JSON.parse(localStorage.getItem('amal.fx.v1') || 'null'); if (o && typeof o === 'object') return { sound: o.sound !== false, haptic: o.haptic !== false }; } catch (e) {} return { sound: true, haptic: true }; }
  function fxWrite(o) { try { localStorage.setItem('amal.fx.v1', JSON.stringify(o)); } catch (e) {} }

  var S = load();
  var DONE_AT = 0;
  function load() {
    var o = { shape: 'ring', color: 'zumurrud', target: '33', dhikr: 0, c: {}, cy: {}, total: 0, day: dayKey(), haptic: true, sound: true };
    try { var j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (j) for (var k in o) if (j[k] !== undefined && j[k] !== null) o[k] = j[k]; } catch (e) {}
    if (o.day !== dayKey()) { o.day = dayKey(); o.total = 0; o.c = {}; o.cy = {}; }
    var f = fxRead(); o.haptic = f.haptic; o.sound = f.sound;
    if (o.target !== 'open') o.target = +o.target === 99 ? '99' : '33';
    return o;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function num() { return S.c[S.dhikr] || 0; }
  function cyc() { return S.cy[S.dhikr] || 1; }
  function goal() { return S.target === 'open' ? 33 : +S.target; }
  function pct() { return Math.max(0, Math.min(1, num() / goal())); }
  function dark() { return S.shape === 'moon'; }

  var AC = null;
  function click() {
    if (!S.sound) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      var t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(1150, t);
      o.frequency.exponentialRampToValueAtTime(640, t + 0.05);
      g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + 0.07);
    } catch (e) {}
  }
  function buzz(ms) { if (!S.haptic) return; try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }

  /* ---------------- CSS ---------------- */
  function css() {
    if (document.getElementById('dt-css')) return;
    var st = document.createElement('style'); st.id = 'dt-css';
    st.textContent = [
      'html.dt-on,html.dt-on body{background:var(--dt-bg,#e3ede5)!important}',
      '#dt-host{--ink:' + INK + ';--water:' + WATER + ';--gold:' + GOLD + ';--c:' + GOLD + ';--bg:' + BG + ';--chip:#fbfdfa;--sub:#6d8a78;--dim:#cddcd1;--ringtrack:#dfe8e0;--card:#ffffff;--hair:rgba(27,74,56,.08);background:var(--bg);box-sizing:border-box;min-height:100dvh;margin:0 -16px -24px;padding:0 0 22px;direction:rtl;display:flex;flex-direction:column;font-family:AmalUI,Cairo,system-ui,sans-serif;color:var(--ink);}',
      '#dt-host.dt-dark{--ink:#e8f2ea;--sub:#9dbdab;--dim:rgba(255,255,255,.17);--ringtrack:rgba(255,255,255,.15);--chip:rgba(255,255,255,.10)}',
      '#dt-host *{box-sizing:border-box}',
      '#dt-host .dt-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 2px}',
      '#dt-host .dt-title{font-size:15px;font-weight:800;color:var(--ink)}',
      '#dt-host .dt-left{display:flex;align-items:center;gap:9px}',
      '#dt-host .dt-round{width:36px;height:36px;border-radius:50%;border:0;background:var(--chip);color:var(--ink);display:flex;align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(27,74,56,.08);padding:0}',
      '#dt-host .dt-round svg{width:18px;height:18px}',
      '#dt-host .dt-pill{border:0;background:var(--chip);color:var(--ink);font:inherit;font-weight:800;font-size:14px;border-radius:20px;padding:10px 16px;line-height:1;min-width:54px;box-shadow:0 1px 4px rgba(27,74,56,.08)}',
      '#dt-host .dt-dh{display:flex;align-items:center;justify-content:center;gap:0;padding:14px 8px 0;min-height:78px;max-width:330px;margin:0 auto}',
      '#dt-host .dt-tx{font-family:AmalQuran,serif;font-size:27px;line-height:1.7;text-align:center;color:var(--ink);flex:1;padding:0 4px}',
      '#dt-host .dt-ch{border:0;background:transparent;color:#b3c6b8;font-size:22px;line-height:1;padding:10px 4px;width:26px;flex:0 0 26px}',
      '#dt-host .dt-dots{display:flex;gap:6px;justify-content:center;align-items:center;margin:6px 0 0}',
      '#dt-host .dt-dots i{width:5px;height:5px;border-radius:50%;background:var(--dim);display:block;transition:all .25s}',
      '#dt-host .dt-dots i.on{width:15px;border-radius:3px;background:var(--ink)}',
      '#dt-host .dt-stagewrap{flex:1;display:flex;align-items:center;justify-content:center;min-height:0;padding:6px 0}',
      '#dt-host .dt-stage{position:relative;width:min(80vw,318px);height:min(80vw,318px);margin:0 auto;display:flex;align-items:center;justify-content:center;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .1s}',
      '#dt-host .dt-stage.tap{transform:scale(.978)}',
      '#dt-host .dt-stage svg.dt-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}',
      '#dt-host .dt-arc{stroke:var(--c)!important;transition:stroke-dashoffset .25s}',
      '#dt-host .dt-track{stroke:var(--ringtrack)!important}',
      '#dt-host .dt-num{font-family:AmalQuran,serif;font-weight:700;line-height:1.15;text-align:center}',
      '#dt-host .dt-numbig{font-size:64px;color:var(--ink)}',
      '#dt-host .dt-sub{font-size:12px;color:var(--sub);margin-top:4px;white-space:nowrap}',
      '#dt-host .dt-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none}',
      '#dt-host .dt-foot{display:flex;align-items:center;justify-content:center;gap:10px;padding:16px 20px 0;font-size:12px;color:var(--sub)}',
      '#dt-host .dt-foot b{color:var(--ink);font-size:13.5px;font-weight:800}',
      '#dt-host .dt-rst{border:0;background:transparent;color:var(--sub);font:inherit;font-size:11.5px;padding:6px 2px;text-decoration:underline;opacity:.85}',
      '#dt-host .dt-msg{position:absolute;left:0;right:0;bottom:46px;text-align:center;font-size:12px;color:var(--gold);font-weight:800;opacity:0;transition:opacity .3s;pointer-events:none}',
      '#dt-host .dt-msg.on{opacity:1}',
      /* wave */
      '#dt-host .dt-hair{fill:none;stroke:var(--hair)!important;stroke-width:1}',
      '#dt-host .dt-cup{fill:var(--card)}',
      '#dt-host .dt-w1{animation:dtw1 6s linear infinite}',
      '#dt-host .dt-w2{animation:dtw2 8s linear infinite}',
      '@keyframes dtw1{0%{transform:translateX(0)}100%{transform:translateX(-88px)}}',
      '@keyframes dtw2{0%{transform:translateX(0)}100%{transform:translateX(88px)}}',
      '#dt-host .dt-wnum{position:absolute;left:0;right:0;top:54%;text-align:center;pointer-events:none}',
      '#dt-host .dt-wnum .dt-num{color:#fff;font-size:58px}',
      '#dt-host .dt-wnum .dt-sub{color:rgba(255,255,255,.85)}',
      /* beads */
      '#dt-host .dt-bead{position:absolute;border-radius:50%;background:var(--card);box-shadow:0 2px 5px rgba(27,74,56,.10)}',
      '#dt-host .dt-bead.on{background:var(--c);box-shadow:none}',
      '#dt-host .dt-bead.lead{background:var(--gold);box-shadow:0 3px 8px rgba(201,162,74,.35)}',
      '#dt-host .dt-bead.imam{background:var(--gold)!important;box-shadow:0 3px 9px rgba(201,162,74,.4)}',
      '#dt-host .dt-imam{position:absolute;transform-origin:50% 50%}',
      '#dt-host .dt-tassel{position:absolute;left:50%;top:50%;width:26px;height:62px;margin-left:-13px;margin-top:1px;transform-origin:50% 0;animation:dtsway 3.4s ease-in-out infinite}',
      '#dt-host .dt-imam{position:absolute;width:0;height:0}',
      '@keyframes dtsway{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}',
      '#dt-host .dt-cardnum{background:var(--card);border-radius:26px;width:132px;height:132px;box-shadow:0 10px 26px rgba(27,74,56,.10);display:flex;flex-direction:column;align-items:center;justify-content:center}',
      '#dt-host .dt-cardnum .dt-num{font-size:52px;color:var(--ink)}',
      '#dt-host .dt-cardnum .dt-sub{color:var(--sub)}',
      /* naqsh */
      '#dt-host .dt-petal{transform-box:view-box;transform-origin:50% 50%}',
      /* moon */
      '#dt-host .dt-night{position:absolute;inset:0;border-radius:50%;background:#1c3a2e}',      '#dt-host .dt-star{position:absolute;border-radius:50%;background:#dff0e2;opacity:.5}',
      '#dt-host .dt-moonwrap{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}',
      '#dt-host .dt-bloom{transform-box:view-box;transform-origin:50% 50%;opacity:0;transform:scale(.6);transition:opacity .5s,transform .8s}',
      '#dt-host .dt-bloom.on{opacity:1;transform:scale(1)}',
      '#dt-host .dt-mnum{position:absolute;left:0;right:0;bottom:-62px;text-align:center}',
      '#dt-host .dt-mnum .dt-num{font-size:50px;color:#fff}',
      '#dt-host .dt-mnum .dt-sub{color:#a8c9b4}',
      /* flip */
      '#dt-host .dt-flip{display:flex;gap:10px;align-items:center;justify-content:center;perspective:600px;direction:ltr}',
      '#dt-host .dt-tile{position:relative;width:82px;height:110px;border-radius:20px;background:var(--c);color:var(--card);display:flex;align-items:center;justify-content:center;font-family:AmalQuran,serif;font-size:56px;padding-bottom:0;line-height:1;box-shadow:0 8px 18px rgba(39,82,65,.20);transform-style:preserve-3d}',
      '#dt-host .dt-tile:after{content:"";position:absolute;left:10px;right:10px;top:50%;height:1px;background:rgba(255,255,255,.20)}',
      '#dt-host .dt-tile span{display:block;line-height:1;transform:translateY(-4px)}',
      '#dt-host .dt-tile.fl{animation:dtflip .42s ease}',
      '@keyframes dtflip{0%{transform:rotateX(0)}45%{transform:rotateX(88deg)}55%{transform:rotateX(-88deg)}100%{transform:rotateX(0)}}',
      '#dt-host .dt-cap{font-size:12px;color:var(--sub);margin-top:14px;text-align:center}',
      '#dt-host .dt-pdots{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:222px;margin:10px auto 0}',
      '#dt-host .dt-pdots i{width:6.5px;height:6.5px;border-radius:50%;background:var(--dim);display:block}',
      '#dt-host .dt-pdots i.on{background:var(--c)}',
      '#dt-host .dt-pdots i.cur{background:var(--gold)}',
      /* sheet */
      '#dt-sheet{position:fixed;inset:0;z-index:2147482000;display:none;direction:rtl;font-family:AmalUI,Cairo,system-ui,sans-serif;color:var(--ink)}',
      '#dt-sheet.open{display:block}',
      '#dt-sheet .dt-bd{position:absolute;inset:0;background:rgba(10,30,22,.42)}',
      '#dt-sheet .dt-pn{position:absolute;left:0;right:0;bottom:0;max-height:92vh;overflow:auto;background:var(--card);border-radius:24px 24px 0 0;padding:6px 18px calc(env(safe-area-inset-bottom,0px) + 14px);box-shadow:0 -10px 34px rgba(10,30,22,.22)}',
      '#dt-sheet .dt-grab{width:40px;height:4px;border-radius:3px;background:var(--dim);margin:6px auto 14px}',
      '#dt-sheet h4{margin:20px 0 6px;font-size:16px;font-weight:800;color:var(--ink);text-align:right}',
      '#dt-sheet h5{margin:16px 0 8px;font-size:12.5px;font-weight:700;color:var(--sub);text-align:right}',
      '#dt-sheet .dt-hint{font-size:12px;color:var(--sub);text-align:right;margin:0 0 12px}',
      '#dt-sheet .dt-opt{display:flex;align-items:center;gap:12px;width:100%;text-align:right;border:1.5px solid var(--track);background:var(--card);border-radius:16px;padding:10px 14px;margin-bottom:9px;font:inherit}',
      '#dt-sheet .dt-opt.on{border-color:var(--c)}',
      '#dt-sheet .dt-rd{width:26px;height:26px;border-radius:50%;border:1.5px solid var(--dim);flex:0 0 26px;display:flex;align-items:center;justify-content:center}',
      '#dt-sheet .dt-opt.on .dt-rd{border-color:var(--c);background:var(--c)}',
      '#dt-sheet .dt-opt.on .dt-rd:after{content:"";width:11px;height:6px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(-45deg) translate(1px,-1px)}',
      '#dt-sheet .dt-ot{flex:1}',
      '#dt-sheet .dt-ot b{display:block;font-size:15px;color:var(--ink);font-weight:800}',
      '#dt-sheet .dt-ot small{display:block;font-size:12px;color:var(--sub);margin-top:3px}',
      '#dt-sheet .dt-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}',
      '#dt-sheet .dt-cell{display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:transparent;font:inherit;padding:0}',
      '#dt-sheet .dt-tile2{border:1.5px solid var(--track);background:var(--card);border-radius:16px;width:100%;aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;position:relative}',
      '#dt-sheet .dt-cell.on .dt-tile2{border-color:var(--c);border-width:2px}',
      '#dt-sheet .dt-cell span{font-size:11.5px;color:var(--ink);font-weight:700}',
      '#dt-sheet .dt-mini{width:56px;height:56px}',
      '#dt-sheet .dt-colors{display:flex;justify-content:space-between;gap:4px;margin-top:2px}',
      '#dt-sheet .dt-col{display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:transparent;font:inherit;padding:0;flex:1}',
      '#dt-sheet .dt-cw{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}',
      '#dt-sheet .dt-col.on .dt-cw{box-shadow:0 0 0 2px var(--card),0 0 0 3.5px #1b4a38}',
      '#dt-sheet .dt-col.on .dt-cw:after{content:"";width:13px;height:7px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(-45deg) translate(1px,-1px)}',
      '#dt-sheet .dt-col span{font-size:11px;color:var(--ink)}',
      '#dt-sheet .dt-sw{display:flex;align-items:center;justify-content:space-between;background:var(--card);border:1.5px solid var(--track);border-radius:16px;padding:13px 14px;margin-top:9px}',
      '#dt-sheet .dt-sw span{font-size:14px;color:var(--ink);font-weight:700}',
      '#dt-sheet .dt-knob{width:46px;height:27px;border-radius:20px;background:var(--dim);position:relative;transition:background .2s;flex:0 0 46px}',
      '#dt-sheet .dt-knob:after{content:"";position:absolute;top:3px;left:3px;width:21px;height:21px;border-radius:50%;background:var(--card);transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.18)}',
      '#dt-sheet .dt-sw.on .dt-knob{background:var(--c)}',
      '#dt-sheet .dt-sw.on .dt-knob:after{left:22px}',
      '#dt-sheet .dt-done{width:100%;margin-top:16px;border:0;border-radius:16px;background:var(--c);color:var(--bg);font:inherit;font-weight:800;font-size:15px;padding:13px}',
      '.amal-top.dt-hidden{display:none!important}',
      '.dt-kill{display:none!important}', 'html.dt-on .amal-nav,html.dt-on nav.amal-nav{display:none!important}'
    ].join('');
    document.head.appendChild(st);
  }

  /* ---------------- mini previews (sheet) ---------------- */
  function mini(shape) {
    var c = GREENV(), g = GOLD, ink = INK;
    function GREENV() { return colorOf(S.color); }
    if (shape === 'ring') return '<svg class="dt-mini" viewBox="0 0 52 52"><circle cx="26" cy="26" r="19" fill="none" stroke="#e3ebe4" stroke-width="4"/><circle cx="26" cy="26" r="19" fill="none" stroke="' + c + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="119.4" stroke-dashoffset="74" transform="rotate(-90 26 26)"/><circle cx="26" cy="7" r="2.6" fill="' + g + '"/></svg>';
    if (shape === 'wave') return '<svg class="dt-mini" viewBox="0 0 52 52"><circle cx="26" cy="26" r="19" fill="#f7fbf7" stroke="#e3ebe4"/><clipPath id="mwc"><circle cx="26" cy="26" r="19"/></clipPath><g clip-path="url(#mwc)"><path d="M-2 30q6 -4 12 0t12 0 12 0 12 0 12 0V52H-2z" fill="' + WATER + '"/></g></svg>';
    if (shape === 'beads') {
      var s = '<svg class="dt-mini" viewBox="0 0 52 52">';
      for (var i = 0; i < 13; i++) {
        var th = (315 - i * (270 / 12)) * Math.PI / 180;
        var x = 26 + 17 * Math.sin(th), y = 26 - 17 * Math.cos(th);
        s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (i === 0 ? 3.2 : 2.3) + '" fill="' + (i === 0 ? g : (i < 8 ? ink : '#e9f0e9')) + '"/>';
      }
      return s + '</svg>';
    }
    if (shape === 'naqsh') {
      var s2 = '<svg class="dt-mini" viewBox="0 0 52 52">';
      for (var p = 0; p < 8; p++) s2 += '<ellipse cx="26" cy="15" rx="4" ry="8.5" fill="' + (p % 2 ? ink : '#3f7a5f') + '" transform="rotate(' + (p * 45) + ' 26 26)"/>';
      return s2 + '<circle cx="26" cy="26" r="6" fill="' + g + '"/></svg>';
    }
    if (shape === 'moon') return '<svg class="dt-mini" viewBox="0 0 52 52"><rect x="3" y="3" width="46" height="46" rx="12" fill="#1c3a2e"/><defs><mask id="mwm"><rect width="52" height="52" fill="#000"/><circle cx="26" cy="26" r="15" fill="#fff"/><circle cx="35" cy="26" r="12" fill="#000"/></mask></defs><circle cx="26" cy="26" r="15" fill="#f0d191" mask="url(#mwm)"/></svg>';
    return '<svg class="dt-mini" viewBox="0 0 52 52"><rect x="6" y="10" width="18" height="30" rx="6" fill="#275241"/><rect x="28" y="10" width="18" height="30" rx="6" fill="#275241"/><text x="15" y="32" font-size="17" fill="#fff" text-anchor="middle" font-family="serif">٢</text><text x="37" y="32" font-size="17" fill="#fff" text-anchor="middle" font-family="serif">١</text></svg>';
  }

  /* ---------------- stage ---------------- */
  var host = null, pad = null, stageEl = null, sheet = null, appHeader = null;

  function wavePath(amp, len, y0) {
    var d = 'M-120 ' + y0, x = -120;
    while (x < 340) { d += ' q' + (len / 4) + ' -' + amp + ' ' + (len / 2) + ' 0 q' + (len / 4) + ' ' + amp + ' ' + (len / 2) + ' 0'; x += len; }
    return d + ' V240 H-120 Z';
  }

  function stageHTML() {
    var c = colorOf(S.color), g = goal(), n = num(), p = pct(), h = '';

    if (S.shape === 'ring') {
      var R = 47, C = 2 * Math.PI * R;
      h += '<svg class="dt-svg" viewBox="0 0 100 100">' +
        '<circle class="dt-track" cx="50" cy="50" r="' + R + '" fill="none" stroke-width="2"/>' +
        '<circle class="dt-arc" cx="50" cy="50" r="' + R + '" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="' + C.toFixed(2) + '" stroke-dashoffset="' + (C * (1 - p)).toFixed(2) + '" transform="rotate(-90 50 50)" data-arc style="stroke:var(--c)!important"/>' +
        '<circle cx="50" cy="3" r="2.2" fill="' + GOLD + '" data-head/>' +
        '</svg>';
      h += '<div class="dt-center"><div class="dt-num dt-numbig" data-num>' + ar(n) + '</div><div class="dt-sub" data-sub>من ' + ar(g) + '</div></div>';
    } else if (S.shape === 'wave') {
      var top = 100 - 92 * p;
      h += '<svg class="dt-svg" viewBox="0 0 100 100">' +
        '<circle class="dt-hair" cx="50" cy="50" r="49.5" stroke-width=".5"/>' +
        '<circle class="dt-hair" cx="50" cy="50" r="46.5" stroke-width=".5"/>' +
        '<circle class="dt-hair" cx="50" cy="50" r="43.5" stroke-width=".5"/>' +
        '<circle class="dt-cup" cx="50" cy="50" r="40"/>' +
        '<clipPath id="dtclip"><circle cx="50" cy="50" r="40"/></clipPath>' +
        '<g clip-path="url(#dtclip)"><g data-waterwrap style="transform:translateY(' + top.toFixed(1) + 'px)">' +
        '<g class="dt-w1"><path d="M-40 0 q3 -1.7 6 0 t6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 V120 H-40 Z" style="fill:var(--c)"/></g>' +
        '<g class="dt-w2" style="opacity:.45"><path d="M-40 1.4 q3 -1.2 6 0 t6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 V120 H-40 Z" style="fill:var(--c);opacity:.55"/></g>' +
        '</g></g></svg>';
      h += '<div class="dt-wnum"><div class="dt-num" data-num>' + ar(n) + '</div><div class="dt-sub" data-sub>من ' + ar(g) + '</div></div>';
    } else if (S.shape === 'beads') {
      var N = 15, R2 = 46, size = 8.8;
      var cnt = Math.round(p * N);
      h += '<div style="position:absolute;inset:0" data-beads>';
      for (var i = 0; i < N; i++) {
        var th = (315 - i * (270 / (N - 1))) * Math.PI / 180;
        var x = 50 + R2 * Math.sin(th), y = 50 - R2 * Math.cos(th);
        h += '<div class="dt-bead' + (i > 0 && i <= cnt ? ' on' : '') + (i === 0 ? ' imam' : '') + (i === cnt + 1 ? ' lead' : '') + '" data-b="' + i + '" style="left:' + x.toFixed(2) + '%;top:' + y.toFixed(2) + '%;width:' + size + '%;height:' + size + '%;margin:' + (-size / 2) + '% 0 0 ' + (-size / 2) + '%"></div>';
      }
      var th0 = 315 * Math.PI / 180, x0 = 50 + R2 * Math.sin(th0), y0 = 50 - R2 * Math.cos(th0);
      h += '<div class="dt-imam" style="left:' + x0.toFixed(2) + '%;top:' + y0.toFixed(2) + '%"><div class="dt-tassel">' +
        '<svg viewBox="0 0 26 62" width="26" height="62" fill="none" stroke="' + GOLD + '" stroke-width="1.5" stroke-linecap="round">' +
        '<path d="M13 2C12 18 4 34 2.5 58"/><path d="M13 2v56"/><path d="M13 2c1 16 9 32 10.5 56"/>' +
        '<circle cx="13" cy="2" r="1.8" fill="' + GOLD + '" stroke="none"/></svg></div></div>';
      h += '</div>';
      h += '<div class="dt-center"><div class="dt-cardnum"><div class="dt-num" data-num>' + ar(n) + '</div><div class="dt-sub" data-sub>من ' + ar(g) + '</div></div></div>';
    } else if (S.shape === 'naqsh') {
      var s = '<svg class="dt-svg" viewBox="0 0 100 100">';
      for (var q = 0; q < 8; q++) {
        s += '<g transform="rotate(' + (q * 45) + ' 50 50)"><g class="dt-petal" data-p="' + q + '" style="opacity:.3;transform:scale(.62)">' +
          '<ellipse cx="50" cy="28" rx="6.6" ry="17" style="fill:var(--c);opacity:' + (q % 2 ? '.7' : '1') + '"/>' +
          '<circle cx="50" cy="12.5" r="2.8" style="fill:var(--gold)"/></g></g>';
      }
      s += '<circle cx="50" cy="50" r="23" style="fill:var(--card)"/><circle cx="50" cy="50" r="23" fill="none" style="stroke:var(--track)" stroke-width=".8"/></svg>';
      h += s;
      h += '<div class="dt-center"><div class="dt-num" data-num style="font-size:46px">' + ar(n) + '</div><div class="dt-sub" data-sub>من ' + ar(g) + '</div></div>';
    } else if (S.shape === 'moon') {
      var dx = 6 + p * 46;
      var stars = '';
      var pts = [[18, 22, 1.4], [30, 12, 1.0], [72, 16, 1.5], [84, 30, 1.1], [12, 46, 1.2], [88, 54, 1.3], [22, 74, 1.4], [76, 82, 1.2], [46, 8, 1.0], [58, 90, 1.3], [8, 62, 1.0], [92, 74, 1.0]];
      for (var si = 0; si < pts.length; si++) stars += '<circle cx="' + pts[si][0] + '" cy="' + pts[si][1] + '" r="' + pts[si][2] + '" fill="#dff0e2" opacity="' + (0.28 + (si % 3) * 0.14).toFixed(2) + '"/>';
      h += '<svg class="dt-svg" viewBox="0 0 100 100">' +
        '<defs>' +
        '<radialGradient id="dtmg" cx="38%" cy="34%" r="72%"><stop offset="0%" stop-color="#fdf0cd"/><stop offset="55%" stop-color="#f2d79b"/><stop offset="100%" stop-color="#d9ad5c"/></radialGradient>' +
        '<mask id="dtmm"><rect width="100" height="100" fill="#000"/><circle cx="50" cy="50" r="27" fill="#fff"/><circle data-cut cx="' + (50 + dx).toFixed(1) + '" cy="50" r="25.5" fill="#000"/></mask>' +
        '</defs>' +
        '<circle cx="50" cy="50" r="49" style="fill:var(--card)"/>' +
        '<g>' + stars + '</g>' +
        '<g class="dt-bloom" data-bloom style="display:none">';
      for (var b2 = 0; b2 < 10; b2++) h += '<ellipse cx="50" cy="10" rx="3.6" ry="9" style="fill:var(--c)" opacity=".6" transform="rotate(' + (b2 * 36) + ' 50 50)"/>';
      h += '</g><circle cx="50" cy="50" r="27" fill="url(#dtmg)" mask="url(#dtmm)"/></svg>';
      h += '<div class="dt-mnum"><div class="dt-num" data-num>' + ar(n) + '</div><div class="dt-sub" data-sub>من ' + ar(g) + '</div></div>';
    } else {
      var s3 = String(n).padStart(2, '0');
      h += '<div class="dt-center"><div class="dt-flip"><div class="dt-tile"><span data-t0>' + ar(s3[0]) + '</span></div><div class="dt-tile"><span data-t1>' + ar(s3[1]) + '</span></div></div>';
      h += '<div class="dt-cap" data-cap>من ' + ar(g) + ' · الدورة ' + ar(cyc()) + '</div>';
      h += '<div class="dt-pdots" data-pdots>';
      for (var d = 0; d < g; d++) h += '<i class="' + (d < n ? 'on' : '') + (d === n ? ' cur' : '') + '"></i>';
      h += '</div></div>';
    }
    return h;
  }

  function buildStage() {
    if (!stageEl) return;
    stageEl.innerHTML = stageHTML();
    applyTheme();
  }

  function setVars(el, p) {
    if (!el) return;
    var r = el.style;
    r.setProperty('--ink', p.ink); r.setProperty('--sub', p.sub); r.setProperty('--dim', p.dim);
    r.setProperty('--track', p.track); r.setProperty('--ringtrack', p.track); r.setProperty('--chip', p.chip);
    r.setProperty('--card', p.card); r.setProperty('--bg', p.bg); r.setProperty('--c', p.shape);
    r.setProperty('--water', p.water); r.setProperty('--hair', p.hair); r.setProperty('--gold', GOLD);
  }
  function applyTheme() {
    var p = palette();
    if (host) { setVars(host, p); host.classList.toggle('dt-dark', !!p.dark); }
    setVars(sheet, p);
    document.documentElement.style.setProperty('--dt-bg', p.bg);
  }

  function paint() {
    if (!stageEl) return;
    var c = colorOf(S.color), g = goal(), n = num(), p = pct();
    var arc = stageEl.querySelector('[data-arc]');
    if (arc) {
      var R = 47, C = 2 * Math.PI * R;
      arc.setAttribute('stroke-dashoffset', (C * (1 - p)).toFixed(2));
      arc.style.stroke = 'var(--c)';
      var head = stageEl.querySelector('[data-head]');
      if (head) {
        var a = (-90 + p * 360) * Math.PI / 180;
        head.setAttribute('cx', (50 + R * Math.cos(a)).toFixed(2));
        head.setAttribute('cy', (50 + R * Math.sin(a)).toFixed(2));
        head.style.opacity = p > 0.01 ? 1 : 0.9;
      }
    }
    var ww = stageEl.querySelector('[data-waterwrap]');
    if (ww) ww.style.transform = 'translateY(' + (100 - 92 * p).toFixed(1) + 'px)';
    var beads = stageEl.querySelectorAll('[data-b]');
    var cnt = Math.round(p * beads.length);
    for (var i = 0; i < beads.length; i++) {
      beads[i].classList.toggle('on', i > 0 && i <= cnt);
      beads[i].classList.toggle('imam', i === 0);
      beads[i].classList.toggle('lead', i === cnt + 1);
    }
    var petals = stageEl.querySelectorAll('[data-p]');
    for (var q = 0; q < petals.length; q++) {
      var on = (q + 1) / petals.length <= p + 0.001;
      petals[q].style.opacity = on ? 1 : 0.3;
      petals[q].style.transform = 'scale(' + (on ? 1 : 0.62) + ')';
    }
    var cut = stageEl.querySelector('[data-cut]');
    var pm = (S.shape === 'moon' && DONE_AT && (Date.now() - DONE_AT) < 3000) ? 1 : p;
    if (cut) cut.setAttribute('cx', (50 + 6 + pm * 46).toFixed(1));
    var pdots = stageEl.querySelectorAll('[data-pdots] i');
    for (var d = 0; d < pdots.length; d++) {
      pdots[d].classList.toggle('on', d < n);
      pdots[d].classList.toggle('cur', d === n);
    }
    var dn = (DONE_AT && (Date.now() - DONE_AT) < 3000) ? g : n;
    var nums = stageEl.querySelectorAll('[data-num]');
    for (var k = 0; k < nums.length; k++) nums[k].textContent = ar(dn);
    var subs = stageEl.querySelectorAll('[data-sub]');
    for (var m = 0; m < subs.length; m++) subs[m].textContent = 'من ' + ar(g);
    var cap = stageEl.querySelector('[data-cap]');
    if (cap) cap.textContent = 'من ' + ar(g) + ' · الدورة ' + ar(cyc());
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
    m.textContent = text; m.classList.add('on');
    clearTimeout(msgT); msgT = setTimeout(function () { m.classList.remove('on'); }, 2200);
  }

  function tap(e) {
    if (e && e.target && e.target.closest && e.target.closest('[data-nocount]')) return;
    if (e && e.cancelable) e.preventDefault();
    if (S.day !== dayKey()) { S.day = dayKey(); S.total = 0; S.c = {}; S.cy = {}; }
    var g = goal(), n = num() + 1, done = false;
    S.total++;
    if (S.target !== 'open' && n >= g) { S.c[S.dhikr] = 0; S.cy[S.dhikr] = cyc() + 1; done = true; DONE_AT = Date.now(); }
    else S.c[S.dhikr] = n;
    save();
    click(); buzz(done ? 200 : 9);
    if (done) { flash('تمّت الدورة — تقبّل الله منك'); setTimeout(function () { if (stageEl) paint(); }, 3060); }
    if (stageEl) {
      stageEl.classList.add('tap');
      setTimeout(function () { if (stageEl) stageEl.classList.remove('tap'); }, 110);
      if (S.shape === 'flip') { var t1 = stageEl.querySelector('[data-t1]'); if (t1) { t1.classList.remove('fl'); void t1.offsetWidth; t1.classList.add('fl'); } }
      if (S.shape === 'moon' && done) { var bl = stageEl.querySelector('[data-bloom]'); if (bl) { bl.style.display = ''; bl.classList.add('on'); setTimeout(function () { bl.classList.remove('on'); bl.style.display = 'none'; }, 3000); } }
    }
    paint();
  }

  /* ---------------- host ---------------- */
  function hostHTML() {
    var h = '';
    h += '<div class="dt-head" data-nocount>';
    h += '<div class="dt-left"><button type="button" class="dt-pill" data-pill>' + (S.target === 'open' ? '∞' : ar(+S.target)) + '</button><button type="button" class="dt-round" data-gear aria-label="ثيم المسبحة"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.9-.9 1.9-1.9 0-.6-.2-1-.6-1.4-.4-.4-.6-.8-.6-1.3 0-1 .8-1.8 1.8-1.8h1.6A4.9 4.9 0 0 0 21 9.7C21 6 17 3 12 3z"/><circle cx="8" cy="9" r="1.2" fill="currentColor" stroke="none"/><circle cx="12.5" cy="7.2" r="1.2" fill="currentColor" stroke="none"/><circle cx="16.6" cy="9.4" r="1.2" fill="currentColor" stroke="none"/></svg></button></div>';
    h += '<div class="dt-title">خاتم التسبيح</div>';
    h += '<button type="button" class="dt-round" data-back aria-label="رجوع"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>';
    h += '</div>';
    h += '<div class="dt-dh" data-nocount><button type="button" class="dt-ch" data-prev aria-label="الذكر السابق">‹</button><div class="dt-tx" data-tx>' + esc(D[S.dhikr].t) + '</div><button type="button" class="dt-ch" data-next aria-label="الذكر التالي">›</button></div>';
    h += '<div class="dt-dots" data-nocount>';
    for (var i = 0; i < D.length; i++) h += '<i data-dd class="' + (i === S.dhikr ? 'on' : '') + '"></i>';
    h += '</div>';
    h += '<div class="dt-stagewrap"><div class="dt-stage" data-stage></div></div>';
    h += '<div class="dt-foot" data-nocount><span>مجموع اليوم <b data-total>' + ar(S.total) + '</b> تسبيحة</span><button type="button" class="dt-rst" data-rst>تصفير</button></div>';
    h += '<div class="dt-msg"></div>';
    return h;
  }

  function buildSheet() {
    if (sheet) return;
    sheet = document.createElement('div');
    sheet.id = 'dt-sheet';
    sheet.innerHTML = '<div class="dt-bd" data-close></div><div class="dt-pn"><div class="dt-grab"></div>' +
      '<h4 style="margin-top:2px">عدد التسبيحات</h4><div class="dt-hint">يُعاد العدّ تلقائيًا عند إتمام الدورة</div><div data-opts></div>' +
      '<h4>ثيم المسبحة</h4><h5>الشكل</h5><div class="dt-grid" data-shapes></div>' +
      '<h5>لون الحبات</h5><div class="dt-colors" data-colors></div>' +
      '<h5>أثناء التسبيح</h5><div class="dt-sw" data-sw><span>اهتزاز مع كل تسبيحة</span><i class="dt-knob"></i></div><div class="dt-sw" data-sw2><span>صوت النقر مع كل تسبيحة</span><i class="dt-knob"></i></div>' +
      '<button type="button" class="dt-done" data-close>تمّ</button></div>';
    document.body.appendChild(sheet);
    applyTheme();
    sheet.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) { closeSheet(); return; }
      var op = e.target.closest('[data-tg]');
      if (op) { S.target = op.getAttribute('data-tg'); save(); buildStage(); paint(); renderSheet(); return; }
      var sh = e.target.closest('[data-s]');
      if (sh) { S.shape = sh.getAttribute('data-s'); save(); buildStage(); paint(); renderSheet(); return; }
      var co = e.target.closest('[data-c]');
      if (co) { S.color = co.getAttribute('data-c'); save(); buildStage(); paint(); renderSheet(); return; }
      if (e.target.closest('[data-sw]')) { S.haptic = !S.haptic; fxWrite({ sound: S.sound, haptic: S.haptic }); save(); renderSheet(); buzz(12); return; }
      if (e.target.closest('[data-sw2]')) { S.sound = !S.sound; fxWrite({ sound: S.sound, haptic: S.haptic }); save(); renderSheet(); click(); }
    });
  }
  function renderSheet() {
    if (!sheet) return;
    var o = '';
    for (var i = 0; i < TGT.length; i++) o += '<button type="button" class="dt-opt' + (S.target === TGT[i][0] ? ' on' : '') + '" data-tg="' + TGT[i][0] + '"><i class="dt-rd"></i><span class="dt-ot"><b>' + TGT[i][1] + '</b><small>' + TGT[i][2] + '</small></span></button>';
    sheet.querySelector('[data-opts]').innerHTML = o;
    var s = '';
    for (var j = 0; j < SH.length; j++) s += '<button type="button" class="dt-cell' + (S.shape === SH[j][0] ? ' on' : '') + '" data-s="' + SH[j][0] + '"><span class="dt-tile2">' + mini(SH[j][0]) + '</span><span>' + SH[j][1] + '</span></button>';
    sheet.querySelector('[data-shapes]').innerHTML = s;
    var c = '';
    for (var k = 0; k < CO.length; k++) c += '<button type="button" class="dt-col' + (S.color === CO[k][0] ? ' on' : '') + '" data-c="' + CO[k][0] + '"><i class="dt-cw" style="background:' + CO[k][2] + '"></i><span>' + CO[k][1] + '</span></button>';
    sheet.querySelector('[data-colors]').innerHTML = c;
    sheet.querySelector('[data-sw]').classList.toggle('on', !!S.haptic);
    sheet.querySelector('[data-sw2]').classList.toggle('on', !!S.sound);
  }
  function openSheet() { buildSheet(); renderSheet(); sheet.classList.add('open'); hideNoise(); }
  function closeSheet() { if (sheet) sheet.classList.remove('open'); hideNoise(); }

  function hideNoise() {
    try {
      var host = document.getElementById('dt-host');
      var sheet = document.getElementById('dt-sheet');
      var vh = window.innerHeight || 800;
      var els = document.querySelectorAll('body *');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el === host || el === sheet) continue;
        if (host && el.contains(host)) continue;
        if (sheet && el.contains(sheet)) continue;
        if (el.closest && el.closest('#dt-host,#dt-sheet')) continue;
        var cs = getComputedStyle(el);
        var r = el.getBoundingClientRect();
        var nm = (el.className && typeof el.className === 'string') ? el.className : '';
        if (nm.indexOf('amal-nav') >= 0 || nm.indexOf('dt-kill') >= 0) { el.classList.add('dt-kill'); continue; }
        if (!r.height || r.height > 260) continue;
        if (r.bottom >= vh - 6 && (cs.position === 'fixed' || cs.position === 'static')) el.classList.add('dt-kill');
        else if (r.top <= 6 && r.height < 140 && (cs.position === 'fixed' || cs.position === 'sticky')) el.classList.add('dt-kill');
      }
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      var kill = [];
      while (w.nextNode()) {
        var n = w.currentNode;
        var t = (n.nodeValue || '').trim().toLowerCase();
        if (!t) continue;
        if (t === 'dhikr' || t === 'الذكر') {
          var pe = n.parentElement;
          if (pe && pe.closest && pe.closest('#dt-host,#dt-sheet')) continue;
          kill.push(n);
        }
      }
      for (var k = 0; k < kill.length; k++) kill[k].nodeValue = '';
    } catch (e) {}
  }


  function buildHost() {
    css();
    document.documentElement.classList.add('dt-on');
    host = document.createElement('div');
    host.id = 'dt-host';
    host.innerHTML = hostHTML();
    pad.parentNode.insertBefore(host, pad);
    pad.style.display = 'none';
    appHeader = document.querySelector('.amal-top');
    if (appHeader) appHeader.classList.add('dt-hidden');
    hideNoise();
    stageEl = host.querySelector('[data-stage]');
    buildStage(); paint();
    host.addEventListener('pointerdown', function (e) { if (e.target.closest('[data-nocount]')) return; tap(e); });
    host.querySelector('[data-pill]').addEventListener('click', function (e) { e.stopPropagation(); openSheet(); });
    host.querySelector('[data-gear]').addEventListener('click', function (e) { e.stopPropagation(); openSheet(); });
    host.querySelector('[data-back]').addEventListener('click', function (e) {
      e.stopPropagation();
      var nav = document.querySelectorAll('.amal-nav button, nav button');
      for (var i = 0; i < nav.length; i++) if ((nav[i].textContent || '').trim() === 'الرئيسية') { nav[i].click(); return; }
    });
    host.querySelector('[data-next]').addEventListener('click', function (e) { e.stopPropagation(); S.dhikr = (S.dhikr + 1) % D.length; save(); buildStage(); paint(); });
    host.querySelector('[data-prev]').addEventListener('click', function (e) { e.stopPropagation(); S.dhikr = (S.dhikr - 1 + D.length) % D.length; save(); buildStage(); paint(); });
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
    try {
      var k = document.querySelectorAll('.dt-kill');
      for (var i = 0; i < k.length; i++) k[i].classList.remove('dt-kill');
    } catch (e) {}
    if (host && host.parentNode) host.parentNode.removeChild(host);
    if (pad && pad.style) pad.style.display = '';
    if (appHeader) appHeader.classList.remove('dt-hidden');
    document.documentElement.classList.remove('dt-on', 'dt-night');
    host = null; stageEl = null; pad = null; appHeader = null;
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
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { if (S.day !== dayKey()) { S.day = dayKey(); S.total = 0; S.c = {}; S.cy = {}; save(); } if (host) { buildStage(); paint(); } } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  window.__dorriTasbih = { state: function () { return JSON.parse(JSON.stringify(S)); }, open: openSheet, tap: function () { tap(null); }, shape: function (s) { S.shape = s; save(); buildStage(); paint(); } };
})();
