/* قسم العمرة — دُرّي */
(function(){
'use strict';
if(window.__UM_LOADED) return; window.__UM_LOADED=1;
var CSS="\n#um{position:fixed;inset:0;z-index:2147483500;background:#f7f2e9;display:none;flex-direction:column;direction:rtl;font-family:AmalUI,Cairo,system-ui,sans-serif;color:#2d221c;overscroll-behavior:contain}\n#um.on{display:flex}\nbody.um-open{overflow:hidden}\nbody.um-open #amalX{display:none!important}\n#um .um-head{position:relative;flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 8px;background:linear-gradient(180deg,#fffaf0,#f7f2e9);border-bottom:1px solid #e8dfd1}\n#um .um-ttl{flex:1;text-align:center;line-height:1.25}\n#um .um-ttl b{display:block;font-size:17px;font-weight:800;color:#3d2413}\n#um .um-ttl span{display:block;font-size:11px;color:#8a7a66;margin-top:2px}\n#um .um-ib{width:38px;height:38px;min-width:38px;border-radius:50%;border:1px solid #e2d6c2;background:#fff;color:#6b4a24;display:grid;place-items:center;padding:0;box-shadow:0 1px 3px #4a261414}\n#um .um-ib:active{background:#f3ebdc}\n#um .um-ib svg{width:19px;height:19px}\n#um .um-prog{flex:0 0 auto;display:flex;gap:4px;padding:0 14px 9px;background:#f7f2e9}\n#um .um-prog i{flex:1;height:4px;border-radius:3px;background:#e4dac8;transition:background .25s}\n#um .um-prog i.d{background:#c39a3c}\n#um .um-prog i.c{background:#8a5a1e}\n#um .um-scroll{flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:2px 14px calc(24px + env(safe-area-inset-bottom,0px))}\n#um section{display:none}\n#um section.on{display:block}\n\n/* بطاقة الرحلة */\n#um .um-journey{position:relative;overflow:hidden;border-radius:20px;padding:16px 16px 14px;margin:10px 0 14px;background:radial-gradient(120% 120% at 85% 15%,#5a3416 0%,#3d200f 55%,#2b160b 100%);color:#f6e7c8;box-shadow:0 6px 18px #2b160b33}\n#um .um-journey:after{content:\"\";position:absolute;inset:0;background:radial-gradient(circle at 20% 110%,#c39a3c22,transparent 60%);pointer-events:none}\n#um .um-j-top{display:flex;align-items:flex-start;gap:12px;position:relative;z-index:1}\n#um .um-j-txt{flex:1;min-width:0}\n#um .um-j-txt b{display:block;font-size:17px;font-weight:800;color:#f7e9cc}\n#um .um-j-txt small{display:block;font-size:11.5px;color:#d8c19a;margin-top:5px;letter-spacing:.2px}\n#um .um-j-mark{width:54px;height:54px;min-width:54px;border-radius:14px;border:1px solid #c39a3c66;background:#ffffff0d;display:grid;place-items:center}\n#um .um-j-mark svg{width:34px;height:34px;stroke:#e8c879}\n#um .um-bar{position:relative;z-index:1;height:7px;border-radius:6px;background:#ffffff1f;margin:14px 0 7px;overflow:hidden}\n#um .um-bar i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#c39a3c,#e8c879);transition:width .35s}\n#um .um-j-foot{position:relative;z-index:1;display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:#d8c19a}\n#um .um-j-foot b{color:#f0d79b;font-weight:700}\n\n/* قائمة المراحل */\n#um .um-list{position:relative;margin:0 0 6px;padding-inline-start:6px}\n#um .um-list:before{content:\"\";position:absolute;top:14px;bottom:22px;inset-inline-start:24px;width:2px;background:linear-gradient(#c39a3c55,#c39a3c22);border-radius:2px}\n#um .um-row{position:relative;display:flex;align-items:center;gap:10px;width:100%;text-align:right;background:#fff;border:1px solid #efe9d6;border-radius:16px;padding:11px 12px;margin:0 0 9px;font:inherit;color:inherit;box-shadow:0 2px 8px #4a26140d;min-height:58px}\n#um .um-row.cur{border-color:#c39a3c;background:linear-gradient(180deg,#fffdf6,#fff8e8);box-shadow:0 3px 14px #c39a3c33}\n#um .um-num{position:relative;z-index:1;width:30px;height:30px;min-width:30px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:800;background:#f3ecdd;color:#8a6a3a;border:1px solid #e6dac2}\n#um .um-row.done .um-num{background:#c39a3c;border-color:#c39a3c;color:#fff}\n#um .um-row.cur .um-num{background:#3d200f;border-color:#3d200f;color:#f0d79b}\n#um .um-rtxt{flex:1;min-width:0}\n#um .um-rtxt b{display:block;font-size:14.5px;font-weight:800;color:#3a2a1a}\n#um .um-rtxt small{display:block;font-size:11.5px;color:#8a7a66;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#um .um-go{flex:0 0 auto;font-size:11.5px;font-weight:800;color:#fff;background:linear-gradient(180deg,#c39a3c,#a87f2a);border-radius:20px;padding:7px 14px;box-shadow:0 2px 8px #c39a3c44}\n#um .um-row .um-chk{width:18px;height:18px;stroke:#fff}\n\n/* شاشة المرحلة */\n#um .um-meta{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:#8a7a66;padding:8px 2px 6px}\n#um .um-meta b{color:#6b4a24;font-weight:800}\n#um .um-art{position:relative;border-radius:18px;background:radial-gradient(120% 120% at 70% 10%,#5a3416,#33190c 70%);border:1px solid #c39a3c33;padding:12px;margin:2px 0 14px;display:grid;place-items:center;min-height:120px;overflow:hidden}\n#um .um-art svg{width:100%;max-width:250px;height:auto;display:block}\n#um .um-art .um-artcap{position:absolute;inset-inline-start:12px;top:9px;font-size:10.5px;color:#d8c19a;background:#00000038;padding:3px 9px;border-radius:9px}\n#um .um-h3{font-size:15px;font-weight:800;color:#3a2a1a;margin:4px 2px 8px}\n#um .um-steps{list-style:none;margin:0 0 14px;padding:0}\n#um .um-steps li{display:flex;gap:9px;align-items:flex-start;padding:9px 0;border-bottom:1px dashed #e8dfd1;font-size:13.5px;line-height:1.85;color:#3a3128}\n#um .um-steps li:last-child{border-bottom:0}\n#um .um-steps i{width:22px;height:22px;min-width:22px;border-radius:50%;background:#f3ecdd;border:1px solid #e6dac2;color:#8a6a3a;font-style:normal;font-size:11px;font-weight:800;display:grid;place-items:center;margin-top:2px}\n#um .um-dua{position:relative;border-radius:16px;background:#fffdf6;border:1px solid #e6d3a6;padding:12px 14px 10px;margin:0 0 14px;box-shadow:0 2px 10px #c39a3c14}\n#um .um-dua .um-dl{display:inline-block;font-size:10.5px;font-weight:700;color:#8a5a1e;background:#f6ecd2;border-radius:9px;padding:3px 9px;margin-bottom:8px}\n#um .um-dua .amal-dq{margin:0;color:#2b1a0c}\n#um .um-dua .um-src{display:block;font-size:10.5px;color:#9a8a72;margin-top:8px}\n#um .um-note{border-radius:14px;background:#f3ecdd;border:1px solid #e6dac2;padding:11px 13px;font-size:12.5px;line-height:1.85;color:#5c4a30;margin:0 0 14px}\n#um .um-cta{display:flex;gap:9px;margin:0 0 12px}\n#um .um-cta button{flex:1;border:1px solid #c39a3c;background:linear-gradient(180deg,#fffaf0,#f7ecd2);color:#7a4a12;font:inherit;font-weight:800;font-size:13.5px;border-radius:14px;padding:13px 10px;display:flex;align-items:center;justify-content:center;gap:8px}\n#um .um-cta button svg{width:19px;height:19px;stroke:#a87f2a}\n#um .um-next{width:100%;border:0;border-radius:16px;background:linear-gradient(180deg,#d9ae52,#b8872c);color:#2b160b;font:inherit;font-weight:800;font-size:14.5px;padding:15px 12px;box-shadow:0 5px 16px #c39a3c44}\n#um .um-next:active{transform:translateY(1px)}\n\n/* الميقات */\n#um .um-map{position:relative;border-radius:18px;background:radial-gradient(120% 120% at 50% 45%,#4a2614,#2b160b 75%);border:1px solid #c39a3c33;padding:6px;margin:0 0 14px}\n#um .um-map svg{width:100%;height:auto;display:block}\n\n/* العدّادات */\n#um .um-dark{position:relative;border-radius:22px;background:radial-gradient(120% 120% at 50% 20%,#4a2614,#2b160b 72%);padding:14px 12px 16px;margin:8px 0 14px;box-shadow:0 8px 22px #2b160b40;overflow:hidden}\n#um .um-dark:before{content:\"\";position:absolute;inset:0;background:radial-gradient(circle at 50% 42%,#c39a3c14,transparent 62%);pointer-events:none}\n#um .um-ringwrap{position:relative;width:100%;max-width:280px;margin:2px auto 0;touch-action:manipulation}\n#um .um-ringwrap svg{width:100%;height:auto;display:block}\n#um .um-ringc{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none}\n#um .um-ringc .in{text-align:center;color:#f6e7c8}\n#um .um-ringc .lb{font-size:12.5px;color:#d8c19a;letter-spacing:.5px}\n#um .um-ringc .n{font-size:56px;font-weight:800;line-height:1.05;color:#f7e9cc;text-shadow:0 2px 10px #00000055}\n#um .um-ringc .of{font-size:13px;color:#d8c19a;margin-top:2px}\n#um .um-darkbtn{display:block;width:100%;max-width:280px;margin:12px auto 0;border:0;border-radius:16px;background:linear-gradient(180deg,#e8c879,#c39a3c);color:#2b160b;font:inherit;font-weight:800;font-size:15px;padding:14px;box-shadow:0 5px 16px #00000033}\n#um .um-darkbtn.ghost{background:transparent;border:1px solid #c39a3c88;color:#e8c879;box-shadow:none}\n#um .um-laps{display:flex;justify-content:center;gap:6px;margin:0 auto 10px;direction:ltr}\n#um .um-laps i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:800;background:#ffffff14;color:#cbb894;border:1px solid #ffffff1f}\n#um .um-laps i.d{background:linear-gradient(180deg,#e8c879,#c39a3c);color:#2b160b;border-color:#e8c879}\n#um .um-laps i.c{border-color:#e8c879;color:#f0d79b;box-shadow:0 0 0 3px #c39a3c33}\n#um .um-dtrack{position:relative;max-width:280px;margin:0 auto}\n#um .um-dtrack svg{width:100%;height:auto;display:block}\n#um .um-dinfo{text-align:center;color:#f6e7c8;margin-top:6px}\n#um .um-dinfo b{display:block;font-size:16px;font-weight:800}\n#um .um-dinfo small{display:block;font-size:12px;color:#d8c19a;margin-top:3px}\n#um .um-done{display:none;text-align:center;color:#f0d79b;font-weight:800;font-size:14px;margin-top:8px}\n#um .um-dark.done .um-done{display:block}\n#um .um-duadark{border-radius:16px;background:#fffdf6;border:1px solid #e6d3a6;padding:11px 13px 9px}\n#um .um-duadark .um-dl{display:inline-block;font-size:10.5px;font-weight:700;color:#8a5a1e;background:#f6ecd2;border-radius:9px;padding:3px 9px;margin-bottom:6px}\n#um .um-duadark .amal-dq{margin:0;font-size:19px;line-height:1.95;color:#2b1a0c}\n#um .um-hint{font-size:11.5px;color:#8a7a66;text-align:center;margin:10px 4px 0;line-height:1.8}\n";
var HTML="\n  <div class=\"um-head\">\n    <button class=\"um-ib\" id=\"um-back\" type=\"button\" aria-label=\"رجوع\">\n      <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 5l7 7-7 7\"/></svg>\n    </button>\n    <div class=\"um-ttl\"><b id=\"um-title\">العمرة</b><span id=\"um-sub\">دليل مناسك العمرة</span></div>\n    <button class=\"um-ib\" id=\"um-x\" type=\"button\" aria-label=\"إغلاق\">\n      <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg>\n    </button>\n  </div>\n  <div class=\"um-prog\" id=\"um-prog\"></div>\n  <div class=\"um-scroll\" id=\"um-scroll\">\n    <section id=\"um-home\" class=\"on\"></section>\n    <section id=\"um-stage\"></section>\n    <section id=\"um-tawaf\"></section>\n    <section id=\"um-sai\"></section>\n  </div>";
(function(){var s=document.createElement('style');s.id='um-css';s.textContent=CSS;document.head.appendChild(s);var d=document.createElement('div');d.id='um';d.setAttribute('aria-hidden','true');d.innerHTML=HTML;document.body.appendChild(d);})();


'use strict';

var AR='٠١٢٣٤٥٦٧٨٩';
function ar(n){ return String(n).replace(/[0-9]/g,function(d){return AR[+d]}); }
var K='dorri.umrah.v1';
var S={stage:1, done:[false,false,false,false,false,false,false], tawaf:0, sai:0};
try{ var raw=localStorage.getItem(K); if(raw){ var o=JSON.parse(raw); if(o&&typeof o==='object'){ S.stage=Math.min(7,Math.max(1,o.stage|0||1)); if(Array.isArray(o.done)) for(var i=0;i<7;i++) S.done[i]=!!o.done[i]; S.tawaf=Math.min(7,Math.max(0,o.tawaf|0)); S.sai=Math.min(7,Math.max(0,o.sai|0)); } } }catch(e){}
function save(){ try{ localStorage.setItem(K, JSON.stringify(S)); }catch(e){} }

/* نصوص القرآن من ملف التطبيق نفسه (assets/quran-text.json، رواية حفص) */
var AYAH={"corners": "وَمِنْهُم مَّن يَقُولُ رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةً وَفِى ٱلْـَٔاخِرَةِ حَسَنَةً وَقِنَا عَذَابَ ٱلنَّارِ", "maqam": "وَإِذْ جَعَلْنَا ٱلْبَيْتَ مَثَابَةً لِّلنَّاسِ وَأَمْنًا وَٱتَّخِذُوا۟ مِن مَّقَامِ إِبْرَٰهِـۧمَ مُصَلًّى ۖ وَعَهِدْنَآ إِلَىٰٓ إِبْرَٰهِـۧمَ وَإِسْمَٰعِيلَ أَن طَهِّرَا بَيْتِىَ لِلطَّآئِفِينَ وَٱلْعَٰكِفِينَ وَٱلرُّكَّعِ ٱلسُّجُودِ", "safa": "۞ إِنَّ ٱلصَّفَا وَٱلْمَرْوَةَ مِن شَعَآئِرِ ٱللَّهِ ۖ فَمَنْ حَجَّ ٱلْبَيْتَ أَوِ ٱعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَن يَطَّوَّفَ بِهِمَا ۚ وَمَن تَطَوَّعَ خَيْرًا فَإِنَّ ٱللَّهَ شَاكِرٌ عَلِيمٌ", "qabool": "وَإِذْ يَرْفَعُ إِبْرَٰهِـۧمُ ٱلْقَوَاعِدَ مِنَ ٱلْبَيْتِ وَإِسْمَٰعِيلُ رَبَّنَا تَقَبَّلْ مِنَّآ ۖ إِنَّكَ أَنتَ ٱلسَّمِيعُ ٱلْعَلِيمُ"};
var TALBIYA="لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لاَ شَرِيكَ لَكَ";

var KAABA='<svg viewBox="0 0 48 48" fill="none" stroke="#e8c879" stroke-width="1.7" stroke-linejoin="round"><path d="M24 8l13 6v20l-13 6-13-6V14z"/><path d="M11 14l13 6 13-6M24 20v20"/><path d="M11 18h26" stroke-width="2.2" opacity=".9"/><path d="M17 24h6v6h-6z" opacity=".55"/></svg>';

var ART={
 1:'<svg viewBox="0 0 260 120" fill="none" stroke="#e8c879" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M128 12c7 9 10 14 10 19a10 10 0 01-20 0c0-5 3-10 10-19z" opacity=".75"/><path d="M56 52h58l7 50H49z"/><path d="M72 56v42M98 56v42" opacity=".5"/><path d="M138 46h50l6 56h-62z"/><path d="M156 50v48M186 50v48" opacity=".5"/><path d="M214 34l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" stroke="#f0d79b" opacity=".8"/><path d="M34 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" opacity=".5"/></svg>',
 3:'<svg viewBox="0 0 260 120" fill="none" stroke="#e8c879" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="130" cy="62" rx="86" ry="34" stroke="#c39a3c" stroke-dasharray="6 7" opacity=".8"/><path d="M130 40l22 9v26l-22 9-22-9V49z"/><path d="M108 49l22 9 22-9M130 58v26"/><path d="M108 55h44" stroke-width="2.4"/><path d="M44 62h14m-6-6l6 6-6 6" stroke="#f0d79b"/></svg>',
 4:'<svg viewBox="0 0 260 120" fill="none" stroke="#e8c879" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M78 96V58a26 26 0 0152 0v38"/><path d="M70 96h68"/><path d="M92 96V66a12 12 0 0124 0v30" opacity=".55"/><path d="M166 62h34l-4 26a9 9 0 01-9 8h-8a9 9 0 01-9-8z"/><path d="M176 62V54a7 7 0 0114 0v8" opacity=".6"/><path d="M183 30c6 6 6 12 0 18" stroke="#f0d79b" opacity=".8"/></svg>',
 5:'<svg viewBox="0 0 260 120" fill="none" stroke="#e8c879" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M62 96c0-22 8-34 16-34s16 12 16 34z"/><path d="M166 96c0-22 8-34 16-34s16 12 16 34z"/><path d="M94 74h72" stroke="#c39a3c" stroke-dasharray="5 6"/><path d="M150 68l10 6-10 6" stroke="#f0d79b"/><path d="M120 46v14M128 46v14" opacity=".6"/><path d="M130 22v10" opacity=".5"/></svg>',
 6:'<svg viewBox="0 0 260 120" fill="none" stroke="#e8c879" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M96 100c0-16 6-28 14-40"/><path d="M120 100c0-16 6-28 14-40"/><path d="M144 100c0-16 6-28 14-40"/><circle cx="132" cy="46" r="10" opacity=".45"/><path d="M132 34v-8M132 58v8"/><path d="M170 66l22-14m-22 0l22 14" stroke="#f0d79b" stroke-width="2.2"/><circle cx="168" cy="59" r="4" stroke="#f0d79b"/><circle cx="168" cy="73" r="4" stroke="#f0d79b"/></svg>',
 7:'<svg viewBox="0 0 260 120" fill="none" stroke="#e8c879" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M112 34l18 8v34l-18 8-18-8V42z"/><path d="M94 42l18 8 18-8M112 50v34"/><path d="M94 48h36" stroke-width="2.2"/><path d="M170 44l5 11 12 2-9 9 2 12-10-6-11 6 2-12-9-9 12-2z" stroke="#f0d79b"/></svg>'
};

/* خريطة المواقيت */
var MAP='<svg viewBox="0 0 300 210" fill="none" stroke-linecap="round" stroke-linejoin="round">'+
 '<circle cx="150" cy="105" r="76" stroke="#c39a3c" stroke-dasharray="4 7" stroke-width="1.2" opacity=".55"/>'+
 '<circle cx="150" cy="105" r="44" stroke="#c39a3c" stroke-width="1" opacity=".3"/>'+
 '<path d="M150 105l0 0" />'+
 '<g transform="translate(138,92) scale(0.52)"><path d="M24 8l13 6v20l-13 6-13-6V14z" stroke="#e8c879" stroke-width="3" fill="none"/><path d="M11 18h26" stroke="#e8c879" stroke-width="4"/></g>'+
 '<text x="150" y="146" fill="#e8c879" font-family="AmalUI,Cairo,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle">مكة المكرمة</text>'+
 '<g font-family="AmalUI,Cairo,sans-serif" font-size="11" fill="#f0d79b">'+
 '<circle cx="150" cy="26" r="4" fill="#c39a3c" stroke="none"/><text x="150" y="16" text-anchor="middle" font-weight="700">ذو الحليفة</text><text x="150" y="40" text-anchor="middle" font-size="9.5" fill="#d8c19a">المدينة</text>'+
 '<circle cx="62" cy="72" r="4" fill="#c39a3c" stroke="none"/><text x="58" y="62" text-anchor="middle" font-weight="700">الجحفة</text><text x="58" y="86" text-anchor="middle" font-size="9.5" fill="#d8c19a">الشام ومصر والمغرب</text>'+
 '<circle cx="242" cy="66" r="4" fill="#c39a3c" stroke="none"/><text x="244" y="56" text-anchor="middle" font-weight="700">ذات عرق</text><text x="244" y="80" text-anchor="middle" font-size="9.5" fill="#d8c19a">العراق</text>'+
 '<circle cx="228" cy="150" r="4" fill="#c39a3c" stroke="none"/><text x="230" y="140" text-anchor="middle" font-weight="700">قرن المنازل</text><text x="230" y="164" text-anchor="middle" font-size="9.5" fill="#d8c19a">نجد والشرق</text>'+
 '<circle cx="74" cy="164" r="4" fill="#c39a3c" stroke="none"/><text x="72" y="154" text-anchor="middle" font-weight="700">يلملم</text><text x="72" y="178" text-anchor="middle" font-size="9.5" fill="#d8c19a">اليمن والجنوب</text>'+
 '</g>'+
 '<g stroke="#c39a3c" stroke-width="1" opacity=".45"><path d="M150 34v40M70 76l48 22M234 72l-56 24M222 144l-50-30M84 158l44-32"/></g>'+
 '</svg>';

var STAGES=[
 {n:1,t:'الاستعداد',s:'النية والاغتسال ولباس الإحرام',
  steps:['اغتسل وتنظّف، وقصّ أظافرك، وأزل ما تأمر الشريعة بإزالته قبل الإحرام.',
         'تطيّب في بدنك قبل الإحرام، واجتنب الطيب بعده.',
         'الرجل يلبس إزارًا ورداءً أبيضين، والمرأة تلبس ما شاءت من الثياب الساترة، ولا تلبس النقاب ولا القفازين.',
         'اعقد النية في قلبك للعمرة، والنية محلها القلب ولا يُشترط النطق بها.'],
  note:'إن كنت مسافرًا بالطائرة فاغتسل ولبس الإحرام قبل الرحلة، ولا تعقد النية إلا عند محاذاة الميقات.'},
 {n:2,t:'الإحرام من الميقات',s:'المواقيت والتلبية',
  map:true,
  steps:['أحرم قبل أن تتجاوز الميقات؛ فمن تجاوزه بغير إحرام لزمه دم.',
         'من كان في الطائرة أحرم عند محاذاة الميقات، ومن كان داخل المواقيت أحرم من مكانه.',
         'عقد النية والتلبية: «لَبَّيْكَ اللَّهُمَّ عُمْرَةً»، ثم داوم على التلبية.',
         'اجهر بالتلبية، وكرّرها حتى تشرع في الطواف.'],
  dua:{l:'التلبية',t:TALBIYA,s:'رواه البخاري ١٥٤٩ ومسلم ١١٨٤'}},
 {n:3,t:'الطواف',s:'سبعة أشواط حول الكعبة',
  steps:['ابدأ من الحجر الأسود، واستقبله وقل: «الله أكبر».',
         'اجعل الكعبة عن يسارك، وطف سبعة أشواط، كل شوط من الحجر إلى الحجر.',
         'الرمل (الإسراع) في الأشواط الثلاثة الأولى للرجل إن تيسّر، ثم امشِ على مهل.',
         'ادعُ بما شئت، وقل بين الركن اليماني والحجر الأسود الدعاء الآتي.'],
  dua:{l:'بين الركن اليماني والحجر الأسود',t:AYAH.corners,s:'سورة البقرة، الآية ٢٠١'},
  counter:'tawaf'},
 {n:4,t:'ركعتا الطواف وزمزم',s:'خلف مقام إبراهيم إن تيسّر',
  steps:['صلِّ ركعتين بعد الطواف خلف مقام إبراهيم إن تيسّر، وإلا ففي أي موضع من المسجد.',
         'اقرأ في الأولى سورة الكافرون، وفي الثانية سورة الإخلاص.',
         'اشرب من ماء زمزم ما تيسّر لك.'],
  dua:{l:'عند مقام إبراهيم',t:AYAH.maqam,s:'سورة البقرة، الآية ١٢٥'}},
 {n:5,t:'السعي',s:'سبعة أشواط بين الصفا والمروة',
  steps:['اصعد على الصفا واستقبل الكعبة، واقرأ الآية الآتية، ثم قل: «نبدأ بما بدأ الله به».',
         'امشِ سبعة أشواط: من الصفا إلى المروة شوط، ومن المروة إلى الصفا شوط.',
         'أسرع بين العلمين الأخضرين إن كنت رجلًا، ثم امشِ على مهل.',
         'ادعُ واذكر الله بما تيسّر في الطريق.'],
  dua:{l:'عند الصفا',t:AYAH.safa,s:'سورة البقرة، الآية ١٥٨'},
  counter:'sai'},
 {n:6,t:'الحلق أو التقصير',s:'وبه تتحلل',
  steps:['احلق رأسك كله أو قصّر من جميع الشعر.',
         'المرأة تقصّر من شعرها قدر أنملة.',
         'وبه تتحلل، وتُباح لك محظورات الإحرام، وتمّت عمرتك.'],
  note:'الحلق أفضل للرجل، والتقصير يجوز، وأيًّا كان فليعمّ به جميع الرأس.'},
 {n:7,t:'التمام',s:'تمام العمرة ودعاء الختام',
  steps:['اشكر الله على تمام النسك، وأكثر من الدعاء في المسجد الحرام.',
         'صلِّ ما تيسّر لك في الحرم، واشرب من زمزم.',
         'ادعُ بدعاء إبراهيم وإسماعيل عليهما السلام عند رفع القواعد.'],
  dua:{l:'دعاء الختام',t:AYAH.qabool,s:'سورة البقرة، الآية ١٢٧'}}
];

var $=function(id){ return document.getElementById(id); };
var um=$('um'), sc=$('um-scroll'), T=$('um-title'), SUB=$('um-sub'), PROG=$('um-prog');
var view='home';

function segs(){ var h=''; for(var i=0;i<7;i++){ h+='<i class="'+(i<doneCount()?'d':(i===S.stage-1?'c':''))+'"></i>'; } return h; }
function doneCount(){ var c=0; for(var i=0;i<7;i++) if(S.done[i]) c++; return c; }
function paintProg(){ PROG.innerHTML=segs(); PROG.style.display=(view==='tawaf'||view==='sai')?'none':''; }

function renderHome(){
  var dc=doneCount(), pct=Math.round(dc/7*100);
  var h='';
  h+='<div class="um-journey"><div class="um-j-top"><div class="um-j-txt"><b>رحلتك إلى العمرة</b><small>٧ مراحل واضحة · خطوة بخطوة · نحو ١٠ دقائق</small></div><div class="um-j-mark">'+KAABA+'</div></div>';
  h+='<div class="um-bar"><i style="width:'+Math.max(pct,4)+'%"></i></div>';
  h+='<div class="um-j-foot"><span>'+arabicStages(dc)+'</span><b>'+(dc>0?(ar(dc)+' من ٧'):'البداية')+'</b></div></div>';
  h+='<div class="um-list">';
  for(var i=0;i<7;i++){
    var st=STAGES[i], isCur=(S.stage===st.n && !S.done[i]), cls='um-row'+(S.done[i]?' done':'')+(isCur?' cur':'');
    h+='<button type="button" class="'+cls+'" data-stage="'+st.n+'">';
    h+='<span class="um-num">'+(S.done[i]?'<svg class="um-chk" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':ar(st.n))+'</span>';
    h+='<span class="um-rtxt"><b>'+st.t+'</b><small>'+st.s+'</small></span>';
    if(isCur) h+='<span class="um-go">تابع</span>';
    h+='</button>';
  }
  h+='</div>';
  h+='<div class="um-hint">التقدّم محفوظ على جهازك، وترجع من حيث توقفت.</div>';
  $('um-home').innerHTML=h;
}
function arabicStages(dc){
  if(dc===0) return 'لم تبدأ بعد';
  if(dc>=7) return 'تمّت العمرة';
  return (dc===1?'مرحلة واحدة':(dc===2?'مرحلتان':ar(dc)+' مراحل'))+' من ٧';
}

function renderStage(n){
  var st=STAGES[n-1], i=n-1;
  var next=(n<7)?STAGES[n].t:'';
  var h='';
  h+='<div class="um-meta"><span>المرحلة '+ar(n)+' من ٧</span><span>'+(n<7?('التالي: <b>'+next+'</b>'):'آخر مرحلة')+'</span></div>';
  if(st.map){ h+='<div class="um-map">'+MAP+'</div>'; }
  else if(ART[n]){ h+='<div class="um-art">'+ART[n]+'</div>'; }
  h+='<ul class="um-steps">';
  for(var k=0;k<st.steps.length;k++){ h+='<li><i>'+ar(k+1)+'</i><span>'+st.steps[k]+'</span></li>'; }
  h+='</ul>';
  if(st.dua){ h+='<div class="um-dua"><span class="um-dl">'+st.dua.l+'</span><p class="amal-dq">'+st.dua.t+'</p><span class="um-src">'+st.dua.s+'</span></div>'; }
  if(st.note){ h+='<div class="um-note">'+st.note+'</div>'; }
  if(st.counter==='tawaf'){ h+='<div class="um-cta"><button type="button" data-open="tawaf">'+ringIcon()+'<span>عدّاد الطواف ('+ar(S.tawaf)+' من ٧)</span></button></div>'; }
  if(st.counter==='sai'){ h+='<div class="um-cta"><button type="button" data-open="sai">'+saiIcon()+'<span>عدّاد السعي ('+ar(S.sai)+' من ٧)</span></button></div>'; }
  h+='<button type="button" class="um-next" id="um-next">'+(n<7?('التالي: '+next):'تمّت العمرة · ارجع للرحلة')+'</button>';
  $('um-stage').innerHTML=h;
}
function ringIcon(){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="8" stroke-dasharray="3 4"/><path d="M12 8.5l3 3.5-3 3.5"/></svg>'; }
function saiIcon(){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19V7M17 19V7M7 7l10 0"/><path d="M5 19h4M15 19h4"/></svg>'; }

/* ===== عدّاد الطواف ===== */
var RC=140, RR=104, RW=17, RGAP=7;
function ringSegs(n){
  var out='', step=360/7, r=RR;
  for(var i=0;i<7;i++){
    var a0=(-90+i*step+RGAP/2)*Math.PI/180, a1=(-90+(i+1)*step-RGAP/2)*Math.PI/180;
    var x0=RC+r*Math.cos(a0), y0=RC+r*Math.sin(a0), x1=RC+r*Math.cos(a1), y1=RC+r*Math.sin(a1);
    var on=(i<n), cur=(i===n && n<7);
    out+='<path d="M'+x0.toFixed(1)+' '+y0.toFixed(1)+' A'+r+' '+r+' 0 0 1 '+x1.toFixed(1)+' '+y1.toFixed(1)+'" stroke="'+(on?'#e8c879':(cur?'#c39a3c':'#ffffff14'))+'" stroke-width="'+RW+'" stroke-linecap="round" fill="none"/>';
  }
  return out;
}
function renderTawaf(){
  var n=S.tawaf, done=(n>=7);
  var h='';
  h+='<div class="um-dark'+(done?' done':'')+'">';
  h+='<div class="um-ringwrap" id="um-ring"><svg viewBox="0 0 280 280">'+ringSegs(n)+'</svg>';
  h+='<div class="um-ringc"><div class="in"><div class="lb">الشوط</div><div class="n">'+ar(n)+'</div><div class="of">من ٧</div></div></div></div>';
  h+='<div class="um-done">تمّ الطواف بحمد الله</div>';
  if(!done) h+='<button type="button" class="um-darkbtn" id="um-tw">أتممت الشوط</button>';
  else h+='<button type="button" class="um-darkbtn ghost" id="um-treset">طواف جديد</button>';
  h+='</div>';
  h+='<div class="um-duadark"><span class="um-dl">بين الركن اليماني والحجر الأسود</span><p class="amal-dq">'+AYAH.corners+'</p></div>';
  h+='<div class="um-hint">اضغط على الحلقة أو على زر «أتممت الشوط» لعدّ شوط. العدّ محفوظ لو قفلت التطبيق.</div>';
  $('um-tawaf').innerHTML=h;
}
/* ===== عدّاد السعي ===== */
function renderSai(){
  var n=S.sai, done=(n>=7);
  var pos=(n%2===0)?'safa':'marwa';           /* بعد عدد أشواط فردي يكون عند المروة */
  var dir=(n%2===0)?'safa2marwa':'marwa2safa';
  var h='';
  h+='<div class="um-dark'+(done?' done':'')+'">';
  h+='<div class="um-laps">';
  for(var i=0;i<7;i++){ h+='<i class="'+(i<n?'d':(i===n?'c':''))+'">'+ar(i+1)+'</i>'; }
  h+='</div>';
  h+='<div class="um-dtrack">'+saiTrack(n)+'</div>';
  h+='<div class="um-dinfo"><b>الشوط '+ar(Math.min(n+1,7))+' من ٧</b><small>'+(done?'تمّ السعي بحمد الله':(dir==='safa2marwa'?'من الصفا إلى المروة':'من المروة إلى الصفا'))+'</small></div>';
  if(!done) h+='<button type="button" class="um-darkbtn" id="um-sw">أتممت الشوط</button>';
  else h+='<button type="button" class="um-darkbtn ghost" id="um-sreset">سعي جديد</button>';
  h+='</div>';
  h+='<div class="um-duadark"><span class="um-dl">عند الصفا</span><p class="amal-dq">'+AYAH.safa+'</p></div>';
  h+='<div class="um-hint">كل شوط بين الصفا والمروة، والاتجاه يقلب تلقائيًا مع كل شوط.</div>';
  $('um-sai').innerHTML=h;
}
function saiTrack(n){
  var top=26, bot=214, x=80, y;
  if(n>=7) y=bot;
  else y=(n%2===0)?top:bot;
  var arrow=(n%2===0)?'<path d="M74 150l6 10 6-10" stroke="#f0d79b" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>':'<path d="M74 96l6-10 6 10" stroke="#f0d79b" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  var h='<svg viewBox="0 0 200 250" fill="none">';
  h+='<path d="M'+x+' '+top+'V'+bot+'" stroke="#ffffff22" stroke-width="6" stroke-linecap="round"/>';
  var prog=Math.min(n,7)/7;
  h+='<path d="M'+x+' '+top+'V'+(top+(bot-top)*prog)+'" stroke="#c39a3c" stroke-width="6" stroke-linecap="round" opacity=".85"/>';
  /* الصفا */
  h+='<path d="M52 22c0-10 12-18 28-18s28 8 28 18z" fill="#8a5a1e" stroke="#c39a3c" stroke-width="1.4"/>';
  h+='<text x="132" y="16" fill="#f0d79b" font-family="AmalUI,Cairo,sans-serif" font-size="13" font-weight="700" text-anchor="middle">الصفا</text>';
  h+='<text x="132" y="32" fill="#d8c19a" font-family="AmalUI,Cairo,sans-serif" font-size="10" text-anchor="middle">البداية</text>';
  /* المروة */
  h+='<path d="M52 218c0 10 12 18 28 18s28-8 28-18z" fill="#8a5a1e" stroke="#c39a3c" stroke-width="1.4"/>';
  h+='<text x="132" y="222" fill="#f0d79b" font-family="AmalUI,Cairo,sans-serif" font-size="13" font-weight="700" text-anchor="middle">المروة</text>';
  h+='<text x="132" y="238" fill="#d8c19a" font-family="AmalUI,Cairo,sans-serif" font-size="10" text-anchor="middle">النهاية</text>';
  /* العلمان الأخضران */
  h+='<g stroke="#e8c879" stroke-width="2" stroke-linecap="round" fill="none" opacity=".85">';
  h+='<path d="M66 104v34M94 104v34"/><circle cx="66" cy="101" r="3.4" fill="#e8c879" stroke="none"/><circle cx="94" cy="101" r="3.4" fill="#e8c879" stroke="none"/>';
  h+='</g>';
  h+='<text x="30" y="124" fill="#d8c19a" font-family="AmalUI,Cairo,sans-serif" font-size="10" text-anchor="middle" transform="rotate(-90 30 124)">العلمان الأخضران</text>';
  h+=arrow;
  h+='<circle cx="'+x+'" cy="'+y+'" r="11" fill="#f7e9cc" stroke="#c39a3c" stroke-width="3"/>';
  h+='</svg>';
  return h;
}

function show(v){
  view=v;
  $('um-back').style.visibility=(v==='home')?'hidden':'visible';
  ['home','stage','tawaf','sai'].forEach(function(k){ $('um-'+k).classList.toggle('on', k===v); });
  if(v==='home'){ T.textContent='العمرة'; SUB.textContent='دليل مناسك العمرة'; renderHome(); }
  if(v==='stage'){ T.textContent=STAGES[S.stage-1].t; SUB.textContent='المرحلة '+ar(S.stage)+' من ٧'; renderStage(S.stage); }
  if(v==='tawaf'){ T.textContent='عدّاد الطواف'; SUB.textContent='سبعة أشواط حول الكعبة'; renderTawaf(); }
  if(v==='sai'){ T.textContent='عدّاد السعي'; SUB.textContent='سبعة أشواط بين الصفا والمروة'; renderSai(); }
  paintProg();
  sc.scrollTop=0;
}
function open(){ um.classList.add('on'); document.body.classList.add('um-open'); um.setAttribute('aria-hidden','false'); show('home'); }
function close(){ um.classList.remove('on'); document.body.classList.remove('um-open'); um.setAttribute('aria-hidden','true'); }
function back(){
  if(view==='tawaf'||view==='sai'){ show('stage'); return; }
  if(view==='stage'){ show('home'); return; }
  close();
}

/* أحداث */
um.addEventListener('click', function(e){
  var t=e.target; if(!t||!t.closest) return;
  var row=t.closest('[data-stage]');
  if(row){ S.stage=+row.getAttribute('data-stage'); save(); show('stage'); return; }
  var op=t.closest('[data-open]');
  if(op){ var w=op.getAttribute('data-open'); if(w==='tawaf'){ renderTawaf(); show('tawaf'); } else { renderSai(); show('sai'); } return; }
  if(t.closest('#um-back')){ back(); return; }
  if(t.closest('#um-x')){ close(); return; }
  if(t.closest('#um-next')){
    var n=S.stage;
    S.done[n-1]=true;
    if(n<7){ S.stage=n+1; save(); show('stage'); }
    else { save(); show('home'); }
    return;
  }
  var ring=t.closest('#um-ring');
  if(ring){ if(S.tawaf<7){ S.tawaf++; save(); renderTawaf(); } return; }
  if(t.closest('#um-tw')){ if(S.tawaf<7){ S.tawaf++; save(); renderTawaf(); } return; }
  if(t.closest('#um-treset')){ S.tawaf=0; save(); renderTawaf(); return; }
  if(t.closest('#um-sw')){ if(S.sai<7){ S.sai++; save(); renderSai(); } return; }
  if(t.closest('#um-sreset')){ S.sai=0; save(); renderSai(); return; }
});
document.addEventListener('keydown', function(e){
  if(e.key==='Escape' && um.classList.contains('on')){ e.preventDefault(); back(); }
});
/* زرار الرجوع في أندرويد وسحب الحرف */
(function(){
  var prev=window.__dorriBack;
  window.__dorriBack=function(){ if(um.classList.contains('on')){ back(); return '1'; } return prev?prev():'0'; };
})();

/* كارت العمرة في الرئيسية */
function tile(){
  var first=document.querySelector('.amal-tile');
  if(!first) return;
  if(document.getElementById('um-tile')) return;
  var grid=first.parentElement; if(!grid) return;
  var b=document.createElement('button');
  b.type='button'; b.className='amal-tile g1'; b.id='um-tile'; b.setAttribute('data-hometile','umrah');
  b.innerHTML='<i><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3.2l7 3.2v11.2l-7 3.2-7-3.2V6.4z"/><path d="M5 9.6l7 3.2 7-3.2M12 12.8v10"/><path d="M5 8.4h14" stroke-width="2.1"/></svg></i><span>العمرة</span>';
  b.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); open(); }, true);
  grid.appendChild(b);
  /* علامة تقدّم صغيرة على الكارت */
  var dc=0; for(var i=0;i<7;i++) if(S.done[i]) dc++;
  if(dc>0 && dc<7){
    var badge=document.createElement('em');
    badge.textContent=ar(dc)+'/٧';
    badge.style.cssText='position:absolute;top:6px;inset-inline-end:8px;font-style:normal;font-size:9.5px;font-weight:800;color:#2b160b;background:linear-gradient(180deg,#e8c879,#c39a3c);border-radius:8px;padding:1px 6px;line-height:1.5';
    b.style.position='relative';
    b.appendChild(badge);
  }
}
function tick(){ try{ tile(); }catch(e){} }
new MutationObserver(function(){ if(!document.getElementById('um-tile')) setTimeout(tick,80); }).observe(document.body,{childList:true,subtree:true});
setTimeout(tick,700); setTimeout(tick,2000); setTimeout(tick,4500);
window.__openUmrah=open;
})();