/* دُرّي — المكتبة: الكتب التسعة، التفاسير، القُرّاء */
(function(){
'use strict';
if(window.__MP2_LOADED) return; window.__MP2_LOADED=1;

var AR='٠١٢٣٤٥٦٧٨٩';
function ar(n){ return String(n).replace(/[0-9]/g,function(d){ return AR[+d] }); }
function $(s,r){ return (r||document).querySelector(s); }
function $$(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
function elt(t,c,h){ var e=document.createElement(t); if(c) e.className=c; if(h!=null) e.innerHTML=h; return e; }
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
var DIAC=/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g;
function norm(s){ return String(s==null?'':s).replace(DIAC,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/\s+/g,' '); }
function mb(n){ return ar((n/1048576).toFixed(1))+' م.ب'; }
function store(k,d){ try{ var v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } }
function save(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }

/* ===================== البيانات ===================== */
var CDN='https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@main/db/by_book/the_9_books/';
var BOOKS=[
 {id:'bukhari', name:'صحيح البخاري', size:12751095},
 {id:'muslim',  name:'صحيح مسلم',   size:11453925},
 {id:'abudawud',name:'سنن أبي داود', size:7876864},
 {id:'tirmidhi',name:'سنن الترمذي',  size:7660980},
 {id:'nasai',   name:'سنن النسائي',  size:7886743},
 {id:'ibnmajah',name:'سنن ابن ماجه', size:5723666},
 {id:'malik',   name:'موطأ مالك',    size:3266633},
 {id:'ahmed',   name:'مسند أحمد',    size:2377018},
 {id:'darimi',  name:'سنن الدارمي',  size:3054859}
];
var TFS=[
 {slug:'ar-tafsir-al-mukhtasar', name:'المختصر في التفسير', by:'مركز تفسير للدراسات القرآنية', size:2258310},
 {slug:'ar-tafsir-muyassar',     name:'التفسير الميسر',     by:'مجمع الملك فهد', size:3151034},
 {slug:'ar-tafsir-al-jalalayn',  name:'تفسير الجلالين',     by:'المحلي والسيوطي', size:3081246},
 {slug:'ar-tafsir-al-wasit',     name:'التفسير الوسيط',     by:'مجمع البحوث الإسلامية', size:18133632},
 {slug:'ar-tafsir-as-saadi',     name:'تفسير السعدي',       by:'عبد الرحمن السعدي', size:39045656},
 {slug:'ar-tafsir-al-baghawi',   name:'تفسير البغوي',       by:'البغوي', size:38629513},
 {slug:'ar-tafsir-al-tabari',    name:'تفسير الطبري',       by:'ابن جرير الطبري', size:61392111},
 {slug:'ar-tafseer-al-qurtubi',  name:'تفسير القرطبي',      by:'القرطبي', size:78047994},
 {slug:'ar-tafsir-ibn-kathir',   name:'تفسير ابن كثير',     by:'ابن كثير', size:89802658}
];
var TFCDN='https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/';
var MPQ='https://www.mp3quran.net/api/v3/reciters?language=ar';

/* ===================== التخزين ===================== */
var DB=null;
function db(){
  if(DB) return DB;
  DB=new Promise(function(res,rej){
    var r=indexedDB.open('dorri.mp2.v1',1);
    r.onupgradeneeded=function(){ var d=r.result; if(!d.objectStoreNames.contains('kv')) d.createObjectStore('kv'); };
    r.onsuccess=function(){ res(r.result); };
    r.onerror=function(){ rej(r.error); };
  });
  return DB;
}
function kvGet(k){ return db().then(function(d){ return new Promise(function(res){ var q=d.transaction('kv','readonly').objectStore('kv').get(k); q.onsuccess=function(){ res(q.result); }; q.onerror=function(){ res(null); }; }); }).catch(function(){ return null; }); }
function kvSet(k,v){ return db().then(function(d){ return new Promise(function(res,rej){ var tx=d.transaction('kv','readwrite'); tx.objectStore('kv').put(v,k); tx.oncomplete=function(){ res(true); }; tx.onerror=function(){ rej(tx.error); }; }); }).catch(function(){ return false; }); }
function kvDel(k){ return db().then(function(d){ return new Promise(function(res){ var tx=d.transaction('kv','readwrite'); tx.objectStore('kv').delete(k); tx.oncomplete=function(){ res(true); }; tx.onerror=function(){ res(false); }; }); }).catch(function(){ return false; }); }
function kvKeys(){ return db().then(function(d){ return new Promise(function(res){ var q=d.transaction('kv','readonly').objectStore('kv').getAllKeys(); q.onsuccess=function(){ res(q.result||[]); }; q.onerror=function(){ res([]); }; }); }).catch(function(){ return []; }); }

/* حالة التحميل في الذاكرة: id -> {pct, got, total, ctrl} */
var JOBS={};

/* تحميل بـ Range قابل للاستكمال: الأجزاء بتتخزن في kv تحت 'part:'+id */
function dlResumable(id, url, onProg){
  var key='part:'+id;
  return kvGet(key).then(function(st){
    st=st||{parts:[],got:0,total:0};
    function step(){
      return new Promise(function(resolve,reject){
        var ctrl=new AbortController(); JOBS[id]={ctrl:ctrl, got:st.got, total:st.total};
        var headers={};
        if(st.got>0) headers['Range']='bytes='+st.got+'-';
        fetch(url,{headers:headers, cache:'no-store'}).then(function(r){
          if(!r.ok && r.status!==206) throw new Error('http '+r.status);
          if(st.got>0 && r.status===200){ st.parts=[]; st.got=0; }
          var total=r.headers.get('content-length') ? (st.got + +r.headers.get('content-length')) : st.total;
          st.total=total;
          var rd=r.body && r.body.getReader ? r.body.getReader() : null;
          if(!rd){
            return r.arrayBuffer().then(function(buf){ st.parts.push(buf); st.got+=buf.byteLength; onProg(st.got,st.total); return finish(); });
          }
          return new Promise(function(res2,rej2){
            function pump(){
              rd.read().then(function(x){
                if(x.done){ res2(); return; }
                st.parts.push(x.value); st.got+=x.value.byteLength;
                if(JOBS[id]) JOBS[id].got=st.got;
                onProg(st.got, st.total);
                kvSet(key,{parts:st.parts,got:st.got,total:st.total});
                pump();
              }).catch(rej2);
            }
            pump();
          }).then(finish);
          function finish(){
            var blob=new Blob(st.parts,{type:'application/json'});
            return blob.text().then(function(txt){ return JSON.parse(txt); });
          }
        }).then(function(obj){ delete JOBS[id]; kvDel(key); resolve(obj); }).catch(function(e){ delete JOBS[id]; reject(e); });
      });
    }
    return step();
  });
}
function dlStop(id){ var j=JOBS[id]; if(j&&j.ctrl){ try{ j.ctrl.abort(); }catch(e){} } }

/* صوت: Cache Storage */
var ACACHE='dorri.mp2.audio.v1';
function audioKey(url){ return url; }
function audioHave(url){ if(!window.caches) return Promise.resolve(false); return caches.open(ACACHE).then(function(c){ return c.match(url); }).then(function(r){ return !!r; }).catch(function(){ return false; }); }
function audioGet(url){ return caches.open(ACACHE).then(function(c){ return c.match(url); }).then(function(r){ return r?r.blob():null; }).catch(function(){ return null; }); }
function audioDel(url){ return caches.open(ACACHE).then(function(c){ return c.delete(url); }).catch(function(){}); }
function audioPut(url, resp){ return caches.open(ACACHE).then(function(c){ return c.put(url, resp); }); }

/* ===================== ستايل ===================== */
var CSS=''
+'#mp2-ov{position:fixed;inset:0;z-index:2147482000;background:rgba(30,22,12,.55);display:flex;align-items:flex-end;justify-content:center;direction:rtl}'
+'#mp2-ov .mp2-sheet{width:100%;max-width:520px;max-height:88vh;background:var(--mp2-paper,#fbf7ee);border-radius:20px 20px 0 0;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 -8px 30px rgba(0,0,0,.25);font-family:inherit}'
+'#mp2-ov .mp2-hd{display:flex;align-items:center;gap:10px;padding:14px 16px 10px;border-bottom:1px solid var(--mp2-line,#e6d9bf);background:var(--mp2-paper,#fbf7ee);flex:0 0 auto}'
+'#mp2-ov .mp2-hd b{font-size:17px;color:var(--mp2-ink,#3a2c1c)}'
+'#mp2-ov .mp2-hd small{display:block;font-size:11px;color:var(--mp2-mut,#8b7a5e);margin-top:2px}'
+'#mp2-ov .mp2-x{margin-inline-start:auto;width:34px;height:34px;border-radius:50%;border:1px solid var(--mp2-line,#e6d9bf);background:#fff;color:var(--mp2-ink,#3a2c1c);font-size:16px;line-height:1}'
+'#mp2-ov .mp2-bd{overflow:auto;-webkit-overflow-scrolling:touch;padding:12px 14px 26px;flex:1 1 auto}'
+'#mp2-ov .mp2-row{display:flex;align-items:center;gap:10px;padding:11px 12px;border:1px solid var(--mp2-line,#e6d9bf);border-radius:14px;background:#fff;margin-bottom:9px}'
+'#mp2-ov .mp2-row .t{flex:1 1 auto;min-width:0}'
+'#mp2-ov .mp2-row .t b{display:block;font-size:14.5px;color:var(--mp2-ink,#3a2c1c)}'
+'#mp2-ov .mp2-row .t small{display:block;font-size:11px;color:var(--mp2-mut,#8b7a5e);margin-top:2px}'
+'#mp2-ov .mp2-btn{border:1px solid var(--mp2-gold,#c9a227);background:var(--mp2-gold,#c9a227);color:#fff;border-radius:10px;padding:7px 11px;font-size:12px;font-family:inherit;white-space:nowrap}'
+'#mp2-ov .mp2-btn.gh{background:#fff;color:var(--mp2-ink,#3a2c1c);border-color:var(--mp2-line,#e6d9bf)}'
+'#mp2-ov .mp2-btn.dl{background:#fff;color:#a33;border-color:#eccfcf}'
+'#mp2-ov .mp2-btn:disabled{opacity:.55}'
+'#mp2-ov .mp2-bar{height:5px;border-radius:3px;background:#efe6d4;overflow:hidden;margin-top:7px}'
+'#mp2-ov .mp2-bar i{display:block;height:100%;width:0;background:var(--mp2-gold,#c9a227);transition:width .2s}'
+'#mp2-ov .mp2-tag{font-size:10.5px;padding:2px 7px;border-radius:8px;background:#f3ecdc;color:#7d6a4a;white-space:nowrap}'
+'#mp2-ov .mp2-tag.on{background:#e7f2e3;color:#3f7a35}'
+'#mp2-ov .mp2-hd2{display:flex;gap:8px;align-items:center;margin-bottom:10px}'
+'#mp2-ov .mp2-in{flex:1 1 auto;border:1px solid var(--mp2-line,#e6d9bf);border-radius:12px;padding:9px 11px;font-family:inherit;font-size:13px;background:#fff;color:var(--mp2-ink,#3a2c1c)}'
+'#mp2-ov .mp2-sel{border:1px solid var(--mp2-line,#e6d9bf);border-radius:12px;padding:9px;font-family:inherit;font-size:12.5px;background:#fff;color:var(--mp2-ink,#3a2c1c);max-width:48%}'
+'#mp2-ov .mp2-h{font-size:13px;color:var(--mp2-ink,#3a2c1c);padding:4px 2px 8px;font-weight:700}'
+'#mp2-ov .mp2-txt{background:#fff;border:1px solid var(--mp2-line,#e6d9bf);border-radius:14px;padding:13px 14px;font-size:15px;line-height:2;color:#2f2415;white-space:pre-wrap}'
+'#mp2-ov .mp2-hd-item{border-bottom:1px dashed var(--mp2-line,#e6d9bf);padding:11px 2px;font-size:14.5px;line-height:2;color:#2f2415}'
+'#mp2-ov .mp2-hd-item .n{display:inline-block;min-width:34px;font-size:11px;color:#a08b62}'
+'#mp2-ov .mp2-chap{font-size:12.5px;font-weight:700;color:#7d6a4a;background:#f3ecdc;border-radius:9px;padding:6px 10px;margin:14px 0 6px}'
+'#mp2-ov .mp2-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}'
+'#mp2-ov .mp2-sq{border:1px solid var(--mp2-line,#e6d9bf);background:#fff;border-radius:11px;padding:8px 4px;font-family:inherit;font-size:11.5px;color:var(--mp2-ink,#3a2c1c);text-align:center;line-height:1.5;position:relative;min-height:52px}'
+'#mp2-ov .mp2-sq.off{background:#f6f0e3;border-color:#e0d3b6}'
+'#mp2-ov .mp2-sq .d{display:block;font-size:9.5px;color:#3f7a35}'
+'#mp2-ov .mp2-note{font-size:11px;color:var(--mp2-mut,#8b7a5e);padding:2px 2px 10px;line-height:1.7}'
+'#mp2-ov .mp2-empty{text-align:center;color:var(--mp2-mut,#8b7a5e);font-size:13px;padding:26px 10px}';

function injectCSS(){ if(document.getElementById('mp2-css')) return; var s=document.createElement('style'); s.id='mp2-css'; s.textContent=CSS; document.head.appendChild(s); }

var NAMES=["الفاتحة", "البقرة", "ال عمران", "النساء", "المائـدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه", "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان", "السجدة", "الأحزاب", "سبإ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة", "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الإنسان", "المرسلات", "النبإ", "النازعات", "عبس", "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد", "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات", "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر", "المسد", "الإخلاص", "الفلق", "الناس"];

/* ===================== شيت ===================== */
var OV=null, ONCLOSE=null, OPENED_AT=0;
function closeSheet(){
  if(OV){ OV.parentNode && OV.parentNode.removeChild(OV); OV=null; }
  var st=$('.mp2-audio'); if(st){ try{ st.pause(); }catch(e){} }
}
function sheet(title, sub, back){
  closeSheet();
  injectCSS();
  OV=elt('div',''); OV.id='mp2-ov';
  var s=elt('div','mp2-sheet');
  var hd=elt('div','mp2-hd');
  var tw=elt('div','');
  tw.appendChild(elt('b','',esc(title)));
  if(sub) tw.appendChild(elt('small','',esc(sub)));
  hd.appendChild(tw);
  var x=elt('button','mp2-x','✕'); x.type='button'; x.setAttribute('aria-label','إغلاق');
  x.onclick=function(){ closeSheet(); if(back) back(); };
  hd.appendChild(x);
  s.appendChild(hd);
  var bd=elt('div','mp2-bd');
  s.appendChild(bd);
  OV.appendChild(s);
  OPENED_AT=Date.now();
  OV.addEventListener('click',function(e){ if(e.target===OV){ if(Date.now()-OPENED_AT<500) return; closeSheet(); if(back) back(); } });
  document.body.appendChild(OV);
  return bd;
}
function row(parent, title, sub, right){
  var r=elt('div','mp2-row');
  var t=elt('div','t'); t.appendChild(elt('b','',esc(title)));
  var sm=elt('small','',esc(sub||'')); t.appendChild(sm);
  r.appendChild(t);
  if(right) r.appendChild(right);
  parent.appendChild(r);
  return {row:r, sub:sm, t:t};
}
function btn(label, cls, fn){ var b=elt('button','mp2-btn '+(cls||''),esc(label)); b.type='button'; b.onclick=fn; return b; }

/* ===================== كروت المكتبة ===================== */
function injectLibCards(){
  var list=$('.lib-list'); if(!list) return;
  if(list.querySelector('[data-mp2]')) return;
  var mk=function(key,ic,title,sub){
    var b=elt('button','lib-card', '<i>'+esc(ic)+'</i><b>'+esc(title)+'</b><small>'+esc(sub)+'</small>');
    b.type='button'; b.setAttribute('data-mp2',key);
    b.onclick=function(e){ e.preventDefault(); e.stopPropagation(); if(key==='books') booksScreen(); else if(key==='tf') tfScreen(); else recScreen(); };
    return b;
  };
  var cards=[mk('books','حد','الكتب التسعة','٩ كتب حديث تتحمّل وتشتغل أوفلاين'),
             mk('tf','فسر','التفاسير','٩ تفاسير، تحميل سورة سورة'),
             mk('rec','صوت','القُرّاء','٢٤٦ قارئ · تحميل السور')];
  for(var i=cards.length-1;i>=0;i--) list.insertBefore(cards[i], list.firstChild);
}
function watchLib(){
  injectLibCards();
  var mo=new MutationObserver(function(){ if($('.lib-list')) injectLibCards(); });
  mo.observe(document.body,{childList:true,subtree:true});
  setInterval(injectLibCards, 1200);
}

/* ===================== الكتب التسعة ===================== */
function booksScreen(){
  var bd=sheet('الكتب التسعة','نفس كتب الحديث الستة وزيادة · تتحمّل وتشتغل من غير نت');
  bd.appendChild(elt('div','mp2-note','الكتب التسعة كلها موجودة: البخاري، مسلم، أبو داود، الترمذي، النسائي، ابن ماجه، مالك، أحمد، الدارمي. النصوص من sunnah.com عبر مجموعة بيانات مفتوحة (hadith-json). كل كتاب بيتحمّل لوحده ويقعد على الجهاز، وتقدر تحذفه وقت ما تحب.'));
  var box=elt('div','');
  bd.appendChild(box);
  BOOKS.forEach(function(b){ box.appendChild(bookRow(b)); });
}
function bookRow(b){
  var r=elt('div','mp2-row');
  var t=elt('div','t');
  t.appendChild(elt('b','',esc(b.name)));
  var sm=elt('small','',mb(b.size)); t.appendChild(sm);
  var bar=elt('div','mp2-bar','<i></i>'); bar.style.display='none'; t.appendChild(bar);
  r.appendChild(t);
  var acts=elt('div','');
  acts.style.display='flex'; acts.style.gap='6px';
  r.appendChild(acts);
  function paint(){
    acts.innerHTML='';
    kvGet('book2:'+b.id).then(function(rec){
      if(rec){
        var tg=elt('span','mp2-tag on','محفوظ أوفلاين'); acts.appendChild(tg);
        acts.appendChild(btn('فتح','',function(){ openBook(b); }));
        acts.appendChild(btn('حذف','dl',function(){ kvDel('book2:'+b.id).then(function(){ paint(); }); }));
        sm.textContent=mb(b.size)+' · '+ar((rec.hadiths||[]).length)+' حديث';
      } else if(JOBS['book2:'+b.id]){
        acts.appendChild(btn('إيقاف','gh',function(){ dlStop('book2:'+b.id); setTimeout(paint,300); }));
        bar.style.display='block';
      } else {
        acts.appendChild(btn('تحميل','',function(){ startBook(b, paint, sm, bar); }));
        kvGet('part:book:'+b.id).then(function(p){ if(p&&p.got){ sm.textContent=mb(b.size)+' · اتنزّل '+mb(p.got)+'، كمّل'; acts.insertBefore(btn('إكمال','gh',function(){ startBook(b, paint, sm, bar); }),acts.firstChild); } });
      }
    });
  }
  paint();
  return r;
}
function startBook(b, paint, sm, bar){
  bar.style.display='block';
  var i=bar.querySelector('i');
  var k='book2:'+b.id;
  dlResumable(k, CDN+b.id+'.json', function(got,total){
    if(total&&got>total) total=0;
    var pct=total?Math.min(100,got/total*100):0;
    i.style.width=pct+'%';
    sm.textContent=mb(got)+(total?' من '+mb(total):'')+' · '+ar(Math.round(pct))+'٪';
  }).then(function(obj){
    var chs={};
    (obj.chapters||[]).forEach(function(c){ if(c.arabic) chs[c.id]=c.arabic; });
    var hs=obj.hadiths||[];
    for(var i=0;i<hs.length;i++){ var h=hs[i]; h.n=(h.idInBook!=null?h.idInBook:h.id); h.c=h.chapterId; h.t=h.arabic||''; delete h.arabic; delete h.english; delete h.bookId; delete h.idInBook; delete h.chapterId; }
    var rec={title:(obj.metadata&&obj.metadata.arabic&&obj.metadata.arabic.title)||b.name, chapters:chs, hadiths:hs, ts:Date.now(), size:b.size};
    bar.style.display='none';
    return kvSet(k,rec).then(function(){ paint(); });
  }).catch(function(e){
    sm.textContent='وقف التحميل · '+mb((JOBS[k]&&JOBS[k].got)||0)+' اتنزّل، جرّب «إكمال»';
    bar.style.display='none';
    paint();
  });
}
function openBook(b){
  var bd=sheet(b.name,'');
  bd.innerHTML='<div class="mp2-empty">بيتفتح…</div>';
  kvGet('book2:'+b.id).then(function(rec){
    if(!rec){ bd.innerHTML='<div class="mp2-empty">الكتاب مش محفوظ</div>'; return; }
    bd.innerHTML='';
    var hs=rec.hadiths||[], chs=rec.chapters||{};
    var tools=elt('div','mp2-hd2');
    var inp=elt('input','mp2-in'); inp.type='search'; inp.placeholder='دوّر في '+esc(b.name)+'…';
    tools.appendChild(inp);
    var sel=null;
    var chIds=Object.keys(chs);
    if(chIds.length){
      sel=elt('select','mp2-sel');
      var o0=elt('option','','كل الأبواب'); o0.value=''; sel.appendChild(o0);
      chIds.forEach(function(k){ var o=elt('option','',esc(chs[k])); o.value=k; sel.appendChild(o); });
      tools.appendChild(sel);
    }
    bd.appendChild(tools);
    var list=elt('div',''); bd.appendChild(list);
    var shown=0, filtered=hs, lastCh=null;
    function renderMore(){
      var slice=filtered.slice(shown, shown+30);
      slice.forEach(function(h){
        if(h.c!==lastCh && chs[h.c]){ lastCh=h.c; list.appendChild(elt('div','mp2-chap',esc(chs[h.c]))); }
        var d=elt('div','mp2-hd-item');
        d.innerHTML='<span class="n">'+esc(ar(h.n))+'</span>'+esc(h.t);
        list.appendChild(d);
      });
      shown+=slice.length;
      if(shown<filtered.length){
        var more=btn('المزيد ('+ar(filtered.length-shown)+')','gh',function(){ more.remove(); renderMore(); });
        list.appendChild(more);
      } else if(!filtered.length){ list.appendChild(elt('div','mp2-empty','مفيش نتائج')); }
    }
    function apply(){
      var raw=inp.value.trim(), q=norm(raw);
      var ch=sel?sel.value:'';
      list.innerHTML=''; shown=0; lastCh=null;
      filtered=!q&&!ch?hs:hs.filter(function(h){
        if(ch && String(h.c)!==ch) return false;
        if(!q) return true;
        return norm(h.t).indexOf(q)>=0 || String(h.n)===q;
      });
      renderMore();
    }
    var dT=null;
    inp.oninput=function(){ clearTimeout(dT); dT=setTimeout(apply,140); };
    if(sel) sel.onchange=apply;
    renderMore();
  });
}

/* ===================== التفاسير ===================== */
function tfScreen(){
  var bd=sheet('التفاسير','٩ تفاسير · التحميل سورة سورة، وبيشتغل من غير نت');
  bd.appendChild(elt('div','mp2-note','النصوص من spa5k/tafsir_api (ترخيص MIT) ومصدرها quran.com. الحجم اللي مكتوب هو حجم التفسير كامل لكل السور.'));
  var box=elt('div',''); bd.appendChild(box);
  TFS.forEach(function(t){ box.appendChild(tfRow(t)); });
}
function tfRow(t){
  var r=elt('div','mp2-row');
  var tt=elt('div','t');
  tt.appendChild(elt('b','',esc(t.name)));
  var sm=elt('small','',esc(t.by)+' · '+mb(t.size)); tt.appendChild(sm);
  var bar=elt('div','mp2-bar','<i></i>'); bar.style.display='none'; tt.appendChild(bar);
  r.appendChild(tt);
  var acts=elt('div',''); acts.style.display='flex'; acts.style.gap='6px'; r.appendChild(acts);
  function paint(){
    acts.innerHTML='';
    kvGet('tfstat:'+t.slug).then(function(st){
      var done=st&&st.done?st.done:0;
      if(done>=114){
        acts.appendChild(elt('span','mp2-tag on','محفوظ أوفلاين'));
        acts.appendChild(btn('فتح','',function(){ tfReader(t); }));
        acts.appendChild(btn('حذف','dl',function(){ tfDelete(t, paint); }));
        sm.textContent=esc(t.by)+' · '+mb(st.size||t.size);
      } else if(JOBS['tf:'+t.slug]){
        acts.appendChild(btn('إيقاف','gh',function(){ dlStop('tf:'+t.slug); }));
        bar.style.display='block';
      } else {
        acts.appendChild(btn('تحميل','',function(){ tfDownload(t, paint, sm, bar); }));
        if(done>0){
          sm.textContent=esc(t.by)+' · '+mb(t.size)+' · '+ar(done)+' سورة محفوظة';
          acts.insertBefore(btn('إكمال','gh',function(){ tfDownload(t, paint, sm, bar); }), acts.firstChild);
          acts.insertBefore(btn('حذف','dl',function(){ tfDelete(t, paint); }), acts.lastChild);
        }
      }
    });
  }
  paint();
  return r;
}
function tfDownload(t, paint, sm, bar){
  bar.style.display='block';
  if(JOBS['tf:'+t.slug]) return;
  var i=bar.querySelector('i');
  var k='tf:'+t.slug;
  JOBS[k]={ctrl:{abort:function(){ JOBS[k].stop=1; }}, got:0, total:t.size};
  paint();
  kvGet('tfstat:'+t.slug).then(function(st){
    st=st||{done:0,size:0};
    var n=1;
    function next(){
      if(JOBS[k].stop){ delete JOBS[k]; bar.style.display='none'; paint(); return; }
      if(n>114){ delete JOBS[k]; bar.style.display='none'; paint(); return; }
      fetch(TFCDN+t.slug+'/'+n+'.json',{cache:'force-cache'}).then(function(r){ if(!r.ok) throw new Error('x'); return r.text(); })
        .then(function(txt){
          return kvSet(k+':'+n, txt).then(function(){
            st.done=n; st.size=(st.size||0)+new Blob([txt]).size;
            kvSet('tfstat:'+t.slug, st);
            var pct=n/114*100; i.style.width=pct+'%';
            sm.textContent=ar(n)+' من ١١٤ سورة · '+mb(st.size);
            n++; setTimeout(next, 40);
          });
        }).catch(function(){ delete JOBS[k]; bar.style.display='none'; sm.textContent='وقف عند السورة '+ar(n)+' · جرّب «إكمال»'; paint(); });
    }
    next();
  });
}
function tfDelete(t, paint){
  kvKeys().then(function(keys){
    var ps=keys.filter(function(k){ return String(k).indexOf('tf:'+t.slug+':')===0 || k==='tfstat:'+t.slug; });
    Promise.all(ps.map(kvDel)).then(function(){ paint(); });
  });
}
function tfReader(t){
  var bd=sheet(t.name, t.by);
  var g=elt('div','mp2-grid'); bd.appendChild(g);
  kvGet('tfstat:'+t.slug).then(function(st){
    var done=st&&st.done?st.done:0;
    bd.insertBefore(elt('div','mp2-note', done>=114?'محفوظ أوفلاين · دوس على أي سورة':'بيتحمّل سورة سورة أول ما تفتحها، أو حمّله كله من الشاشة اللي قبل'), bd.firstChild);
    for(var n=1;n<=114;n++){
      (function(n){
        var b=elt('button','mp2-sq','<span>'+esc(NAMES[n-1]||n)+'</span><span class="d">'+ar(n)+'</span>');
        b.type='button';
        if(n<=done) b.className='mp2-sq off';
        b.onclick=function(){ tfSurah(t,n); };
        g.appendChild(b);
      })(n);
    }
  });
}
function tfSurah(t,n){
  var bd=sheet(t.name+' · '+NAMES[n-1], t.by);
  bd.innerHTML='<div class="mp2-empty">بيجيب التفسير…</div>';
  kvGet('tf:'+t.slug+':'+n).then(function(txt){
    if(txt){
      try{
        var arr=JSON.parse(txt); var out='';
        arr.forEach(function(x,i){ out+='● '+esc(x.text||'')+'\n\n'; });
        bd.innerHTML='<div class="mp2-txt">'+out+'</div>';
      }catch(e){ bd.innerHTML='<div class="mp2-empty">حصلت مشكلة في القراءة</div>'; }
      return;
    }
    fetch(TFCDN+t.slug+'/'+n+'.json').then(function(r){ if(!r.ok) throw new Error('x'); return r.text(); }).then(function(tx){
      kvSet('tf:'+t.slug+':'+n, tx);
      var arr=JSON.parse(tx), out='';
      arr.forEach(function(x){ out+='● '+esc(x.text||'')+'\n\n'; });
      bd.innerHTML='<div class="mp2-txt">'+out+'</div>';
    }).catch(function(){ bd.innerHTML='<div class="mp2-empty">محتاج نت أول مرة للسورة دي</div>'; });
  });
}

/* ===================== القُرّاء ===================== */
var RECS=null, DOWNLOADED={};
function loadReciters(){
  if(RECS) return Promise.resolve(RECS);
  var cached=store('dorri.mp2.reciters',null);
  if(cached&&cached.length) { RECS=cached; return Promise.resolve(RECS); }
  return fetch(MPQ).then(function(r){ return r.json(); }).then(function(d){
    RECS=(d.reciters||[]).map(function(x){
      return {id:x.id, name:x.name, moshaf:(x.moshaf||[]).map(function(m){ return {id:m.id,name:m.name,server:m.server,surah_list:m.surah_list,total:m.surah_total}; })};
    });
    save('dorri.mp2.reciters',RECS);
    return RECS;
  });
}
function recScreen(){
  var bd=sheet('القُرّاء','٢٤٦ قارئ · حمّل السور واسمعها من غير نت');
  bd.innerHTML='<div class="mp2-empty">بيجيب القُرّاء…</div>';
  loadReciters().then(function(list){
    bd.innerHTML='';
    var tools=elt('div','mp2-hd2');
    var inp=elt('input','mp2-in'); inp.type='search'; inp.placeholder='دوّر على قارئ…';
    tools.appendChild(inp); bd.appendChild(tools);
    var box=elt('div',''); bd.appendChild(box);
    function paint(q){
      box.innerHTML='';
      var f=list.filter(function(x){ return !q || norm(x.name||'').indexOf(q)>=0; });
      if(!f.length){ box.appendChild(elt('div','mp2-empty','مفيش قارئ بالاسم دا')); return; }
      f.slice(0,80).forEach(function(x){
        var r=elt('div','mp2-row');
        var t=elt('div','t');
        t.appendChild(elt('b','',esc(x.name)));
        t.appendChild(elt('small','',esc((x.moshaf[0]&&x.moshaf[0].name)||'')+' · '+ar(x.moshaf.length)+' مصحف'));
        r.appendChild(t);
        r.appendChild(btn('السور','',function(){ recMoshaf(x); }));
        box.appendChild(r);
      });
      if(f.length>80) box.appendChild(elt('div','mp2-note','فيه '+ar(f.length-80)+' قارئ كمان، اكتب الاسم في البحث.'));
    }
    inp.oninput=function(){ paint(norm(inp.value.trim())); };
    paint('');
  }).catch(function(){ bd.innerHTML='<div class="mp2-empty">محتاج نت أول مرة عشان تجيب لستة القُرّاء</div>'; });
}
function recMoshaf(x){
  if(x.moshaf.length<=1) { recSurahs(x, x.moshaf[0]); return; }
  var bd=sheet(x.name,'اختار المصحف');
  x.moshaf.forEach(function(m){
    var r=elt('div','mp2-row');
    var t=elt('div','t'); t.appendChild(elt('b','',esc(m.name)));
    t.appendChild(elt('small','',ar((m.surah_list||'').split(',').filter(Boolean).length)+' سورة'));
    r.appendChild(t);
    r.appendChild(btn('فتح','',function(){ recSurahs(x,m); }));
    bd.appendChild(r);
  });
}
function surahUrl(m,n){ return m.server + ('00'+n).slice(-3) + '.mp3'; }
function recSurahs(x,m){
  var bd=sheet(x.name, m.name);
  var note=elt('div','mp2-note','حمّل السورة مرة واحدة وتفضل على الجهاز. الأخضر = محفوظة.');
  bd.appendChild(note);
  var g=elt('div','mp2-grid'); bd.appendChild(g);
  var list=(m.surah_list||'').split(',').map(function(s){ return +s; }).filter(function(n){ return n>=1&&n<=114; });
  if(!list.length){ for(var i=1;i<=114;i++) list.push(i); }
  caches.open(ACACHE).then(function(c){ return c.keys(); }).then(function(reqs){
    var have={}; reqs.forEach(function(r){ have[r.url]=1; });
    list.forEach(function(n){
      var url=surahUrl(m,n);
      var b=elt('button','mp2-sq'+(have[url]?' off':''),'<span>'+esc(NAMES[n-1])+'</span><span class="d">'+ar(n)+(have[url]?' ✓':'')+'</span>');
      b.type='button';
      b.onclick=function(){ playSurah(x,m,n,url); };
      g.appendChild(b);
    });
  });
}
function playSurah(x,m,n,url){
  var bd=sheet(NAMES[n-1]+' · '+x.name, m.name);
  var st=elt('div','mp2-note',''); bd.appendChild(st);
  var player=elt('audio','mp2-audio'); player.controls=true; player.style.width='100%';
  bd.appendChild(player);
  var acts=elt('div',''); acts.style.display='flex'; acts.style.gap='8px'; acts.style.marginTop='12px';
  bd.appendChild(acts);
  var bar=elt('div','mp2-bar','<i></i>'); bar.style.display='none'; bd.appendChild(bar);
  audioGet(url).then(function(blob){
    if(blob){ player.src=URL.createObjectURL(blob); st.textContent='محفوظة على الجهاز · بتشتغل من غير نت'; acts.appendChild(btn('حذف من الجهاز','dl',function(){ audioDel(url).then(function(){ st.textContent='اتشالت من الجهاز'; }); })); }
    else{
      player.src=url;
      st.textContent='بتشتغل من النت · حمّلها عشان تسمعها أوفلاين';
      acts.appendChild(btn('تحميل السورة','',function(){ downloadSurah(url, bar, st); }));
    }
  });
}
function downloadSurah(url, bar, st){
  bar.style.display='block';
  var i=bar.querySelector('i');
  fetch(url).then(function(r){
    if(!r.ok) throw new Error('x');
    var total=+r.headers.get('content-length')||0;
    var rd=r.body.getReader(); var parts=[]; var got=0;
    return new Promise(function(res,rej){
      (function pump(){ rd.read().then(function(x){
        if(x.done){ res(new Blob(parts,{type:'audio/mpeg'})); return; }
        parts.push(x.value); got+=x.value.byteLength;
        if(total){ i.style.width=(got/total*100)+'%'; st.textContent=mb(got)+' من '+mb(total); }
        pump();
      }).catch(rej); })();
    });
  }).then(function(blob){
    return caches.open(ACACHE).then(function(c){ return c.put(url, new Response(blob,{headers:{'Content-Type':'audio/mpeg'}})); }).then(function(){
      st.textContent='اتحمّلت · '+mb(blob.size)+' · بتشتغل من غير نت';
      bar.style.display='none';
      var dlBtn=st.parentNode.querySelector('.mp2-btn');
      if(dlBtn) dlBtn.remove();
      try{ player.src=URL.createObjectURL(blob); }catch(e){}
    });
  }).catch(function(){ st.textContent='التحميل وقف، جرّب تاني'; bar.style.display='none'; });
}

/* ===================== تشغيل ===================== */
injectCSS();
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', watchLib); else watchLib();
setTimeout(watchLib, 800);
})();
