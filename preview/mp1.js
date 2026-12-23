/* دُرّي — إشارات ملوّنة، بحث ذكي، تفسير في الصفحة، مفضلة الأذكار، خطة ختمة، شكل ثانٍ */
(function(){
'use strict';
if(window.__MP1_LOADED) return; window.__MP1_LOADED=1;

/* ===================== أدوات ===================== */
var AR='٠١٢٣٤٥٦٧٨٩';
function ar(n){ return String(n).replace(/[0-9]/g,function(d){ return AR[+d] }); }
function en(s){ return String(s==null?'':s).replace(/[٠-٩]/g,function(d){ return d.charCodeAt(0)-1632 }).replace(/[۰-۹]/g,function(d){ return d.charCodeAt(0)-1776 }); }
var DIAC=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
function norm(s){ return String(s==null?'':s).replace(DIAC,'').replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627').replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647').replace(/[^\u0621-\u064A0-9 ]/g,'').replace(/\s+/g,' ').trim(); }
function $(s,r){ return (r||document).querySelector(s); }
function $$(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
function elt(t,c,h){ var e=document.createElement(t); if(c) e.className=c; if(h!=null) e.innerHTML=h; return e; }
function store(k,d){ try{ var v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } }
function save(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
function pad2(n){ return n<10?'0'+n:''+n; }
function todayISO(){ var d=new Date(); return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate()); }
function dayISO(ts){ var d=new Date(ts); return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate()); }
function nowMin(){ var d=new Date(); return d.getHours()*60+d.getMinutes(); }
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

var K_BK='dorri.mpbk.v1', K_PLAN='dorri.mp.plan.v1', K_FAV='dorri.mp.adhkar.v1', K_THEME='dorri.mp.theme.v1';
var COLORS=[
 {id:'gold',  name:'ذهبي',    hex:'#c9a227'},
 {id:'green', name:'أخضر',    hex:'#3f8c5a'},
 {id:'blue',  name:'أزرق',    hex:'#2f6fa8'},
 {id:'violet',name:'بنفسجي',  hex:'#7a4fa8'},
 {id:'red',   name:'أحمر',    hex:'#b3402f'},
 {id:'orange',name:'برتقالي', hex:'#c2703a'}
];
function colorOf(id){ for(var i=0;i<COLORS.length;i++) if(COLORS[i].id===id) return COLORS[i]; return COLORS[0]; }

/* ===================== بيانات القرآن ===================== */
var B36='0123456789abcdefghijklmnopqrstuvwxyz';
var PAGEMAP='00000001000010000000000100000001000010000000100000000001000000001000100000001000000100000010000100001000000010001000000100000010000001000000010000001000100000001000000000100000100000010000100001000100000100000100000001000010001000010000010010001000000010010001000100100001000010000100000011000100000000100000100000010000001000000010000000100000010000000010000000010000001000001000000010000000010000000100000010000010000000000100000001000000010000100010000000100000001000000100000100000001000001000001000010010000100010010000001000100000010000001000000010000010000000010000100000010000100100000010001000000010000000100000100000010000010000001000000100000001000000010000100100100010001000100000100000001000010000100010000100000010000001000001000000100000100000010000100000001000010000100000010000000100000000010000000010000000100000000100000001000000100000000100001000000010000000010001000000100000000100000001000001000001000000100001000100001000001000000010000000000100000000001000000010000001000001000000010000010000000001000001000000010000010000000100000000100000000000000010000000001000000100000100000100000100010001000000100000001000000001000000010000000000100000001000000010000000010000000100000010000100000010000000010000000100000100000100000010000001000001000010000100010000001000000100000010000001000100000010000001000000100000100000010000100000100001000000100000100000001000001000010000000100000000100000000001000000010000000010000000100000000010000000010000000010000000100000010000001000000001000000001000000010000000100000000100000000100000000010000001000000001000000000010000000010000000001000000000100000001000000010000001000001000000001000000000010000010000000010000000100000000100000001000000010000100000001000010000000001000001000000010000010000100000001000001000000001000000001000000000100000000000000100000000000000010000000000000000000100000000000000000010000000000000000000100000000000000100000001000000000001000000010000000100000000000100000000010000000100000010000000100000100000000100000001000000010000000001000000100000000010000000001000000000010000000000100000000100000001000000001000000000010000000001000000010000000000100000000001000010000001000000100000000001000000010000000100000000000010000000010000000000000100000000000010000000000100000000000001000000000000100000000000010000000000001000000000001000000000000000000100000000000000100000000000000000000000010000000000000100000000000010000000000010000000000100000000001000000000000001000000000001000000000100000000010000000000000100000000001000000001000000000000100000000000000100000000100000000100000000001000000000010000100000000010000000100000010000000100000001000000001000000001000000010000010000000000000000100000000010000000000000010000000000000000100000000000000100000000000000100000000000000100000000000001000000000100000000010000001000100001000000100000000010000100100001000000001000000001000000000001000000000010000000000010000000000010000000001000000000000000000100000000000000000001000000000000000000001000000000000000000000010000000000000000000000000001000000000000000000000000100000000000000000000001000000000000000000000001000000000000000000000010000000000000000000010000000000001000000001000000000000100000000100000000001000000010000000000001000000000001000000000100000001000000010000001000000100000001000000100000000100000000001000000100000010000000001000000010000000010000001000000010000001000000100000000001000000000010000000001000000001000000010000000010000000010000000001000000000010000000100000000100000100000000001000000001000000000100000100000000100000010000000100001000000010000001000100000001000000000010000001000000100000001000000001000000010000000010000000010000000100000010000000000010000000100000100000000000010000000000000010000000000001000000000000010000000000000001000000000000100000000000000000000000100000000000000000000000000100000000000000000000000010000000000000000000000000100000000000000000000000100000000000000000000000000100000000000000000000000000001000000000000000100000000010000000000000001000000000000000000100000000000000000000010000000001000010000000000100000000010000000010000001000000001000000000010000001000000010000000010000000010000000100000010000000010000000010000000100000000001000000010000000000100000000100000000100000000100000001000000010000000001000010000001000000001000000000000100000010000000000010000000000010000000000100000000000001000000000000100000000000010000000000000001000000000000000001000000000000000000001000000000000000000010000000000001000000001000000000100000000010000000010000010000000100000010000000000100000001000000000100000000100000000100000100000001000010000100000010000001000000000000001000000000000000000010000000000000001000000000000000000000001000000000000000000001000000000000000000000010000000000000000100000000000000000100000000000000000000000001000000000000000001000000000000000000000001000000000000000000001000000000000000000000100000000000000000000000100000000000000000000001000000000000000000000000000100000000000000000000000010000000000000000000000000000000001000000000000000000000000010000000000000000000000100000001000000100000100001000001000010000000001000100000100000010000000100001000001000000100000000100000001000000100000010000000010000000010000100000010000001000010000000000010000000000000100000000000000000001000000000000000000000000010000000000000000010000000000000000000000000010000000000000000000000000010000000000000000000000000000010000000000000100000000000000000100000000000010000000000000010000000000000000001000000000000000000100000000000000000000000000001000000000000000000000000000100000000000000000000000001000000000000000000010000000000000000000000001000000000000000000000000000000100000000000000000000000000000100000000000000000000000001000000000000000000000000000001000000000000000000000000000000000000000100000000000000000000000000000010000000000000000000000100000000000000000000000000001000000000000000000000000001000000000000000000000010000000000000000000000000010000000000000000000000000000001000000000000000000000000010000000000000000000000000100000000000000000000000001000000000000000000000000100000000000000000000000001000000000000000010000000000000001000000000000000000000000100000000000000001000000000000010000000000000100000000000000';
var Q={names:[],cnt:[],txt:[],flat:[],page:[],ready:false,loading:null};
function buildQ(j){
  var surahs=j.surahs||[];
  Q.names=[];Q.cnt=[];Q.txt=[];Q.flat=[];Q.page=[];
  var i,a,s;
  for(i=0;i<surahs.length;i++){ Q.names.push(surahs[i].name); Q.txt.push(surahs[i].ayat); Q.cnt.push(surahs[i].ayat.length); }
  var pg=1;
  for(i=0;i<PAGEMAP.length;i++){ pg+=B36.indexOf(PAGEMAP.charAt(i)); Q.page.push(pg); }
  for(s=0;s<Q.txt.length;s++) for(a=0;a<Q.txt[s].length;a++) Q.flat.push({s:s,a:a,n:norm(Q.txt[s][a])});
  Q.ready=true;
}
function loadQ(){
  if(Q.ready) return Promise.resolve(Q);
  if(Q.loading) return Q.loading;
  Q.loading=fetch('./quran.json',{cache:'force-cache'}).then(function(r){ if(!r.ok) throw new Error('q'); return r.json(); })
    .then(function(j){ buildQ(j); return Q; })
    .catch(function(){ return fetch('./assets/quran-text.json',{cache:'force-cache'}).then(function(r){ return r.json(); }).then(function(j){
      var surahs=(j.s||[]).map(function(x){ return {name:x.name,ayat:x.a}; });
      buildQ({surahs:surahs}); return Q;
    }); });
  return Q.loading;
}
function pageOf(s,a){
  if(!Q.ready||!Q.cnt.length) return 0;
  var idx=0;
  for(var i=0;i<s;i++) idx+=Q.cnt[i];
  idx+=a;
  return Q.page[idx]||0;
}
function surahIndexByName(name){
  var n=norm(name);
  for(var i=0;i<Q.names.length;i++){
    var nn=norm(Q.names[i]);
    if(nn===n) return i;
    if(nn.replace(/^ال/,'')===n.replace(/^ال/,'')) return i;
  }
  return -1;
}
var TAF={ready:false,loading:null,data:null};
function loadTafsir(){
  if(TAF.ready) return Promise.resolve(TAF.data);
  if(TAF.loading) return TAF.loading;
  TAF.loading=fetch('./assets/tf-muy-Zr82.json',{cache:'force-cache'}).then(function(r){ if(!r.ok) throw new Error('t'); return r.json(); })
    .then(function(j){ TAF.data=j; TAF.ready=true; return j; });
  return TAF.loading;
}
function tafsirOf(s,a){
  if(!TAF.ready) return '';
  var arr=TAF.data[s]||[];
  return arr[a]||'';
}

/* ===================== الوقت النسبي ===================== */
function rel(ts){
  var d=Date.now()-ts; if(d<0) d=0;
  var m=Math.floor(d/60000);
  if(m<1) return 'الآن';
  if(m<60) return 'منذ '+ar(m)+' دقيقة';
  var h=Math.floor(m/60);
  if(h<24) return 'منذ '+ar(h)+' ساعة';
  var dd=Math.floor(h/24);
  if(dd===1) return 'منذ يوم';
  if(dd===2) return 'منذ يومين';
  if(dd<14) return 'منذ '+ar(dd)+' يوم';
  var w=Math.floor(dd/7);
  if(dd<60) return 'منذ '+ar(w)+' أسابيع';
  return 'منذ '+ar(Math.floor(dd/30))+' شهر';
}
function weekdayAr(d){
  return ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'][d.getDay()];
}

/* ===================== الشكل (الثيم) ===================== */
var THEME_KEY=K_THEME;
var BROWN={green:'#4a2614',deep:'#351b0e',mid:'#7c462b',gold:'#c39a3c',soft:'#e8c879',cream:'#faf6ea',paper:'#fffaf0',ink:'#2d221c',mute:'#6b7d75'};
var TEAL={green:'#017338',deep:'#006f30',mid:'#278b5a',gold:'#017338',soft:'#76bd9f',cream:'#e8f7f2',paper:'#ffffff',ink:'#123a2b',mute:'#4f7a68'};
var CMAP={
 '#4a2614':'#017338','#351b0e':'#006f30','#7c462b':'#278b5a','#c39a3c':'#017338','#e8c879':'#76bd9f',
 '#2b160b':'#0b3a29','#3a1f10':'#0f4531','#3a1d0e':'#0f4531','#5a3416':'#17604a','#8a5a1e':'#1f7357',
 '#a87f2a':'#017338','#b8872c':'#017338','#d9ae52':'#76bd9f','#f0d79b':'#b7e3d3','#f7e9cc':'#e8f7f2',
 '#f3ecdd':'#eef9f4','#f7ecd2':'#eef9f4','#fffaf0':'#fbfdfc','#faf6ea':'#e8f7f2','#f6efdc':'#eef9f4',
 '#f3e7bf':'#d3f3e8','#efe9d6':'#d3f3e8','#e2d6c2':'#ccf0e4','#e8dfd1':'#ccf0e4','#e4dac8':'#ccf0e4',
 '#d8c19a':'#a9dbc7','#8a7a66':'#4f7a68','#9a8a72':'#4f7a68','#6b4a24':'#0b5c3d','#7a4a12':'#0b5c3d',
 '#3d2413':'#006f30','#3a2a1a':'#123a2b','#3a3128':'#153a2c','#5c4a30':'#2b5f4a','#2b1a0c':'#0a3324',
 '#8d7456':'#4a7566','#a58a52':'#2b8a63','#b9a07a':'#6aa78f','#d6d0bb':'#cfe9df','#f2edeb':'#f2fbf7',
 '#e3dcc6':'#ccf0e4','#f6e7b8':'#ddf4ec','#f3dd8e':'#cdeade','#c9a227':'#017338','#fffdf6':'#ffffff',
 '#f6e7c8':'#e2f5ee','#cbb894':'#a7dbc8','#f2fbf8':'#f2fbf8','#faf6ea':'#e8f7f2'
};
var THEME_SKIP=/\.amal-(mushaf|lp|w|q|end|orn|zb|mdv|mdbk|mdhit|frame|sbanner|mushafpage|qcf)\b|\.dp-/;
var theme={cur:'brown',styleEl:null,orig:new WeakMap(),obs:null,cssCache:null};

function rgb2hsl(r,g,b){
  r/=255;g/=255;b/=255;
  var mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2;
  if(mx!==mn){
    var d=mx-mn;
    s=l>0.5?d/(2-mx-mn):d/(mx+mn);
    if(mx===r) h=((g-b)/d+(g<b?6:0));
    else if(mx===g) h=(b-r)/d+2;
    else h=(r-g)/d+4;
    h*=60;
  }
  return [h,s,l];
}
function hsl2rgb(h,s,l){
  h=((h%360)+360)%360;
  var c=(1-Math.abs(2*l-1))*s, x=c*(1-Math.abs((h/60)%2-1)), m=l-c/2, r=0,g=0,b=0;
  if(h<60){r=c;g=x;} else if(h<120){r=x;g=c;} else if(h<180){g=c;b=x;}
  else if(h<240){g=x;b=c;} else if(h<300){r=x;b=c;} else {r=c;b=x;}
  return [Math.round((r+m)*255),Math.round((g+m)*255),Math.round((b+m)*255)];
}
function hex2(n){ var s=n.toString(16); return s.length<2?'0'+s:s; }
function mapRGB(r,g,b){
  var hx='#'+hex2(r)+hex2(g)+hex2(b);
  if(CMAP[hx]){ var t=CMAP[hx]; return [parseInt(t.slice(1,3),16),parseInt(t.slice(3,5),16),parseInt(t.slice(5,7),16)]; }
  var hsl=rgb2hsl(r,g,b);
  if(hsl[1]>=0.10&&hsl[0]>=0&&hsl[0]<=52){
    var nh=148+(hsl[0]/52)*10;
    return hsl2rgb(nh,Math.min(1,hsl[1]*0.94),Math.min(1,hsl[2]*(hsl[2]<0.2?1.06:1)));
  }
  return null;
}
function mapColorVal(v){
  if(!v) return null;
  var s=String(v).toLowerCase(), out=s, changed=false;
  s.replace(/#([0-9a-f]{6})\b/g,function(m,h){
    var r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);
    var c=mapRGB(r,g,b);
    if(c){ out=out.split(m).join('#'+hex2(c[0])+hex2(c[1])+hex2(c[2])); changed=true; }
    return m;
  });
  s.replace(/rgba?\(([^)]*)\)/g,function(m,body){
    var parts=body.split(',').map(function(x){ return x.trim() });
    if(parts.length<3) return m;
    var r=parseInt(parts[0],10),g=parseInt(parts[1],10),b=parseInt(parts[2],10);
    var a=parts.length>3?parts[3]:null;
    var c=mapRGB(r,g,b);
    if(c){ var rep='rgba('+c[0]+', '+c[1]+', '+c[2]+(a!==null?', '+a:'')+')'; out=out.split(m).join(rep); changed=true; }
    return m;
  });
  return changed?out:null;
}
function buildThemeCSS(){
  var out=[];
  function walk(rules,media){
    for(var i=0;i<rules.length;i++){
      var r=rules[i];
      if(r.type===4&&r.cssRules){ walk(r.cssRules,r.conditionText||''); continue; }
      if(r.type!==1||!r.style||!r.selectorText) continue;
      if(THEME_SKIP.test(r.selectorText)) continue;
      var decls='', st=r.style, changed=false;
      for(var k=0;k<st.length;k++){
        var p=st[k], v=st.getPropertyValue(p);
        var nv=mapColorVal(v);
        if(nv){ decls+=p+':'+nv+' !important;'; changed=true; }
      }
      if(!changed) continue;
      if(media) out.push('@media '+media+'{'+r.selectorText+'{'+decls+'}}');
      else out.push(r.selectorText+'{'+decls+'}');
    }
  }
  for(var i=0;i<document.styleSheets.length;i++){
    var ss=document.styleSheets[i], rules=null;
    try{ rules=ss.cssRules; }catch(e){ continue; }
    if(!rules) continue;
    try{ walk(rules,''); }catch(e){}
  }
  return out.join('\n');
}
function remapInline(root){
  var nodes=root.querySelectorAll?root.querySelectorAll('[style]'):[];
  for(var i=-1;i<nodes.length;i++){
    var e=i<0?root:nodes[i];
    if(!e||!e.style||!e.style.length) continue;
    var st=e.style, rec=theme.orig.get(e);
    for(var k=0;k<st.length;k++){
      var p=st[k], v=st.getPropertyValue(p);
      var nv=mapColorVal(v);
      if(nv){
        if(!rec){ rec={}; theme.orig.set(e,rec); }
        if(!(p in rec)) rec[p]=v;
        st.setProperty(p,nv,st.getPropertyPriority(p));
      }
    }
  }
}
var SVG_ATTRS=['fill','stroke','stop-color','flood-color'];
function remapSvg(root){
  if(theme.cur!=='teal') return;
  var nodes=root.querySelectorAll?root.querySelectorAll('svg,svg *'):[];
  for(var i=0;i<nodes.length;i++){
    var e=nodes[i], rec=null;
    if(e.closest&&(e.closest('.amal-mushaf')||e.closest('.amal-mdview')||e.closest('.amal-mdw')||e.closest('.amal-mdn')||e.closest('.dp-wrap')||e.closest('.amal-mdpage'))) continue;
    for(var k=0;k<SVG_ATTRS.length;k++){
      var a=SVG_ATTRS[k], v=e.getAttribute&&e.getAttribute(a);
      if(!v) continue;
      var nv=mapColorVal(v);
      if(!nv) continue;
      rec=rec||theme.orig.get(e)||{};
      if(!('attr:'+a in rec)) rec['attr:'+a]=v;
      theme.orig.set(e,rec);
      e.setAttribute(a,nv);
    }
  }
}
function restoreInline(){
  var walker=document.createTreeWalker(document.body,4/*NodeFilter.SHOW_ELEMENT*/,null);
  var n=document.body;
  while(n){
    var rec=theme.orig.get(n);
    if(rec){
      for(var p in rec){ try{ if(p.indexOf('attr:')===0) n.setAttribute(p.slice(5),rec[p]); else if(n.style) n.style.setProperty(p,rec[p]); }catch(e){} }
      theme.orig.delete(n);
    }
    n=walker.nextNode();
  }
}
var REV=null;
function revMap(){
  if(REV) return REV;
  REV={};
  for(var k in CMAP){ if(!CMAP.hasOwnProperty(k)) continue; var t=CMAP[k]; if(!(t in REV)) REV[t]=k; }
  return REV;
}
function unmapVal(v){
  if(!v) return null;
  var rev=revMap(), s=String(v).toLowerCase(), out=s, changed=false;
  s.replace(/#([0-9a-f]{6})\b/g,function(m,h){
    if(rev['#'+h]){ out=out.split(m).join(rev['#'+h]); changed=true; }
    return m;
  });
  s.replace(/rgba?\(([^)]*)\)/g,function(m,body){
    var parts=body.split(',').map(function(x){ return x.trim() });
    if(parts.length<3) return m;
    var hx='#'+hex2(parseInt(parts[0],10))+hex2(parseInt(parts[1],10))+hex2(parseInt(parts[2],10));
    if(rev[hx]){ var a=parts.length>3?parts[3]:null; var c=rev[hx]; var rep='rgba('+parseInt(c.slice(1,3),16)+', '+parseInt(c.slice(3,5),16)+', '+parseInt(c.slice(5,7),16)+(a!==null?', '+a:'')+')'; out=out.split(m).join(rep); changed=true; }
    return m;
  });
  if(!changed){
    var m2=s.match(/^#([0-9a-f]{6})$/);
    if(m2){
      var rr=parseInt(m2[1].slice(0,2),16),gg=parseInt(m2[1].slice(2,4),16),bb=parseInt(m2[1].slice(4,6),16);
      var hsl=rgb2hsl(rr,gg,bb);
      if(hsl[0]>=140&&hsl[0]<=195&&hsl[1]>0.15){
        var br=hsl2rgb(hsl[0]-140,hsl[1],hsl[2]);
        out='#'+hex2(br[0])+hex2(br[1])+hex2(br[2]); changed=true;
      }
    }
  }
  return changed?out:null;
}
function unmapInline(){
  var nodes=document.querySelectorAll('[style]');
  for(var i=0;i<nodes.length;i++){
    var e=nodes[i], st=e.style;
    if(!st||!st.length) continue;
    for(var k=0;k<st.length;k++){
      var p=st[k], v=st.getPropertyValue(p), nv=unmapVal(v);
      if(nv) st.setProperty(p,nv,st.getPropertyPriority(p));
    }
  }
  var svgs=document.querySelectorAll('svg,svg *');
  for(var j=0;j<svgs.length;j++){
    for(var a=0;a<SVG_ATTRS.length;a++){
      var attr=SVG_ATTRS[a], val=svgs[j].getAttribute&&svgs[j].getAttribute(attr);
      if(!val) continue;
      var nv2=unmapVal(val);
      if(nv2) svgs[j].setAttribute(attr,nv2);
    }
  }
}
function setTheme(name,silent,paused){
  if(!paused) theme.cur=(name==='teal')?'teal':'brown';
  theme.paused=!!paused;
  try{ localStorage.setItem(K_THEME,theme.cur); }catch(e){}
  var eff=(theme.cur==='teal'&&!theme.paused)?'teal':'brown';
  var root=document.documentElement;
  if(eff==='brown'){
    if(theme.styleEl&&theme.styleEl.parentNode) theme.styleEl.parentNode.removeChild(theme.styleEl);
    theme.styleEl=null;
    root.removeAttribute('data-mp-theme');
    try{ restoreInline(); }catch(e){}
    try{ unmapInline(); }catch(e){}
    if(theme.obs){ theme.obs.disconnect(); theme.obs=null; }
    root.style.removeProperty('--amal-green');root.style.removeProperty('--amal-deep');root.style.removeProperty('--amal-mid');
    root.style.removeProperty('--amal-gold');root.style.removeProperty('--amal-soft');root.style.removeProperty('--amal-cream');
    root.style.removeProperty('--amal-paper');root.style.removeProperty('--amal-ink');root.style.removeProperty('--amal-mute');
  }else{
    root.setAttribute('data-mp-theme','teal');
    root.style.setProperty('--amal-green',TEAL.green);
    root.style.setProperty('--amal-deep',TEAL.deep);
    root.style.setProperty('--amal-mid',TEAL.mid);
    root.style.setProperty('--amal-gold',TEAL.gold);
    root.style.setProperty('--amal-soft',TEAL.soft);
    root.style.setProperty('--amal-cream',TEAL.cream);
    root.style.setProperty('--amal-paper',TEAL.paper);
    root.style.setProperty('--amal-ink',TEAL.ink);
    root.style.setProperty('--amal-mute',TEAL.mute);
    if(!theme.cssCache) theme.cssCache=buildThemeCSS();
    if(!theme.styleEl){
      theme.styleEl=document.createElement('style');
      theme.styleEl.id='mp-theme-css';
      document.head.appendChild(theme.styleEl);
    }
    theme.styleEl.textContent=theme.cssCache;
    try{ remapInline(document.body); remapSvg(document.body); }catch(e){}
    if(!theme.obs&&window.MutationObserver){
      theme.obs=new MutationObserver(function(muts){
        for(var i=0;i<muts.length;i++){
          var m=muts[i];
          if(m.type==='attributes'&&m.target&&m.target.style) remapInline(m.target);
          else if(m.addedNodes) for(var j=0;j<m.addedNodes.length;j++){ var nd=m.addedNodes[j]; if(nd.nodeType===1) remapInline(nd); }
        }
      });
      theme.obs.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style']});
    }
  }
  if(!silent) toast(theme.cur==='teal'?'الشكل: أخضر مائي':'الشكل: بني وذهبي');
}
function initTheme(){
  var t='brown';
  try{ t=localStorage.getItem(K_THEME)||'brown'; }catch(e){}
  if(t==='teal') setTheme('teal',true);
}

/* ===================== الاستايل ===================== */
var CSS=[
'#mp{position:fixed;inset:0;z-index:2147483600;background:var(--amal-cream,#faf6ea);display:none;flex-direction:column;direction:rtl;font-family:AmalUI,Cairo,system-ui,sans-serif;color:var(--amal-ink,#2d221c);overscroll-behavior:contain}',
'#mp.on{display:flex}',
'body.mp-open{overflow:hidden}',
'#mp .mp-head{position:relative;flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 9px;background:linear-gradient(180deg,var(--amal-paper,#fffaf0),var(--amal-cream,#faf6ea));border-bottom:1px solid var(--amal-soft,#e8dfd1)}',
'#mp .mp-ttl{flex:1;text-align:center;line-height:1.25;min-width:0}',
'#mp .mp-ttl b{display:block;font-size:16.5px;font-weight:800;color:var(--amal-green,#3d2413)}',
'#mp .mp-ttl span{display:block;font-size:11px;color:var(--amal-mute,#8a7a66);margin-top:2px}',
'#mp .mp-ib{width:36px;height:36px;min-width:36px;border-radius:50%;border:1px solid var(--amal-soft,#e2d6c2);background:var(--amal-paper,#fff);color:var(--amal-mid,#6b4a24);display:grid;place-items:center;padding:0;font-size:18px;line-height:1;font-family:inherit}',
'#mp .mp-ib:active{background:var(--amal-cream,#f3ebdc)}',
'#mp .mp-ib svg{width:18px;height:18px}',
'#mp .mp-scroll{flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:12px 14px calc(26px + env(safe-area-inset-bottom,0px))}',
'#mp section{display:none}#mp section.on{display:block}',
'#mp .mp-h{font-size:15px;font-weight:800;color:var(--amal-green,#3a2a1a);margin:2px 2px 9px}',
'#mp .mp-note{font-size:11.5px;line-height:1.85;color:var(--amal-mute,#8a7a66);margin:8px 2px}',
'/* نسخ عامة للعناصر اللي بتتحقن في شاشات التطبيق */',
'+.mp-cnt{display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--amal-mute,#8a7a66);margin:12px 2px 8px}',
'+.mp-cnt b{font-size:12px;font-weight:800;color:var(--amal-green,#3a2a1a)}',
'+.mp-cnt i{font-style:normal;background:var(--amal-soft,#f3ecdd);color:var(--amal-mid,#8a6a3a);border-radius:8px;padding:1px 7px;font-size:10.5px;font-weight:800}',
'+.mp-note{font-size:11.5px;line-height:1.85;color:var(--amal-mute,#8a7a66);margin:8px 2px}',
'#mp .mp-card{background:var(--amal-paper,#fff);border:1px solid var(--amal-soft,#efe9d6);border-radius:16px;padding:12px;margin:0 0 10px;box-shadow:0 2px 10px #4a26140d}',
'#mp .mp-row{display:flex;align-items:center;gap:10px;width:100%;text-align:right;background:var(--amal-paper,#fff);border:1px solid var(--amal-soft,#efe9d6);border-radius:14px;padding:10px 11px;margin:0 0 8px;font:inherit;color:inherit;min-height:52px}',
'#mp .mp-row:active{background:var(--amal-cream,#faf6ea)}',
'#mp .mp-dot{width:10px;height:10px;min-width:10px;border-radius:50%;box-shadow:0 0 0 3px #0000000d}',
'#mp .mp-rt{flex:1;min-width:0}',
'#mp .mp-rt b{display:block;font-size:13.5px;font-weight:800;color:var(--amal-green,#3a2a1a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'#mp .mp-rt small{display:block;font-size:11px;color:var(--amal-mute,#8a7a66);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'#mp .mp-tabs{display:flex;gap:6px;margin:0 0 12px;background:var(--amal-paper,#f3ecdd);border:1px solid var(--amal-soft,#e6dac2);border-radius:14px;padding:4px}',
'#mp .mp-tabs button{flex:1;border:0;background:transparent;font:inherit;font-size:12.5px;font-weight:800;color:var(--amal-mid,#8a6a3a);padding:9px 4px;border-radius:11px}',
'#mp .mp-tabs button.on{background:linear-gradient(180deg,var(--amal-soft,#e8c879),var(--amal-gold,#c39a3c));color:#fff;box-shadow:0 2px 8px #c39a3c33}',
'#mp .mp-empty{text-align:center;padding:30px 16px;color:var(--amal-mute,#8a7a66);font-size:12.5px;line-height:1.9}',
'#mp .mp-empty svg{width:44px;height:44px;stroke:var(--amal-soft,#d8c19a);margin:0 auto 10px;display:block}',
'#mp .mp-search{display:flex;align-items:center;gap:8px;background:var(--amal-paper,#fff);border:1px solid var(--amal-soft,#e2d6c2);border-radius:14px;padding:9px 12px;margin:0 0 12px}',
'#mp .mp-search svg{width:18px;height:18px;stroke:var(--amal-mid,#8a7a66);flex:0 0 auto}',
'#mp .mp-search input{flex:1;border:0;background:transparent;font:inherit;font-size:13.5px;color:var(--amal-ink,#2d221c);outline:none;min-width:0}',
'#mp .mp-search input::placeholder{color:var(--amal-mute,#a99a86)}',
'#mp .mp-cnt{display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--amal-mute,#8a7a66);margin:12px 2px 8px}',
'#mp .mp-cnt b{font-size:12px;font-weight:800;color:var(--amal-green,#3a2a1a)}',
'#mp .mp-cnt i{font-style:normal;background:var(--amal-soft,#f3ecdd);color:var(--amal-mid,#8a6a3a);border-radius:8px;padding:1px 7px;font-size:10.5px;font-weight:800}',
'#mp .mp-vq{font-family:ScheherazadeNew,Amiri,serif;font-size:19px;line-height:2.05;color:var(--amal-ink,#2b1a0c);margin:0 0 8px}',
'#mp .mp-vrow{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:right;background:var(--amal-paper,#fff);border:1px solid var(--amal-soft,#efe9d6);border-radius:14px;padding:10px 11px;margin:0 0 8px;font:inherit;color:inherit}',
'#mp .mp-vrow .mp-vq{font-size:16.5px;line-height:1.95;margin:0}',
'#mp .mp-vrow small{display:block;font-size:10.5px;color:var(--amal-mute,#8a7a66);margin-top:5px}',
'#mp .mp-surabtn{display:flex;align-items:center;gap:10px;width:100%;text-align:right;background:var(--amal-paper,#fff);border:1px solid var(--amal-soft,#efe9d6);border-radius:14px;padding:10px 11px;margin:0 0 8px;font:inherit;color:inherit}',
'#mp .mp-surabtn .n{width:30px;height:30px;min-width:30px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:800;background:var(--amal-cream,#f3ecdd);color:var(--amal-mid,#8a6a3a);border:1px solid var(--amal-soft,#e6dac2)}',
'#mp .mp-btn{width:100%;border:1px solid var(--amal-gold,#c39a3c);background:linear-gradient(180deg,var(--amal-paper,#fffaf0),var(--amal-cream,#f7ecd2));color:var(--amal-mid,#7a4a12);font:inherit;font-weight:800;font-size:13.5px;border-radius:14px;padding:13px 10px;display:flex;align-items:center;justify-content:center;gap:8px;margin:0 0 9px}',
'#mp .mp-btn svg{width:18px;height:18px;stroke:currentColor}',
'#mp .mp-btn.solid{border:0;background:linear-gradient(180deg,var(--amal-soft,#d9ae52),var(--amal-gold,#b8872c));color:#fff;box-shadow:0 4px 14px #c39a3c44}',
'#mp .mp-btn.ghost{background:transparent;border-color:var(--amal-soft,#e2d6c2);color:var(--amal-mid,#8a6a3a)}',
'#mp .mp-btn:active{transform:translateY(1px)}',
'#mp .mp-actions{display:flex;gap:8px;margin:0 0 10px}',
'#mp .mp-actions .mp-btn{margin:0}',
'/* خطة الختمة */',
'#mp .mp-hero{position:relative;overflow:hidden;border-radius:20px;padding:16px;margin:0 0 14px;background:radial-gradient(120% 120% at 85% 12%,var(--amal-mid,#5a3416) 0%,var(--amal-green,#3d200f) 55%,var(--amal-deep,#2b160b) 100%);color:var(--amal-soft,#f6e7c8);box-shadow:0 6px 18px #2b160b33}',
'#mp .mp-hero:after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 15% 110%,var(--amal-gold,#c39a3c)22,transparent 60%);pointer-events:none}',
'#mp .mp-htop{display:flex;align-items:flex-start;gap:12px;position:relative;z-index:1}',
'#mp .mp-htxt{flex:1;min-width:0}',
'#mp .mp-htxt b{display:block;font-size:17px;font-weight:800;color:var(--amal-paper,#f7e9cc)}',
'#mp .mp-htxt small{display:block;font-size:11.5px;color:var(--amal-soft,#d8c19a);margin-top:5px}',
'#mp .mp-hmark{width:52px;height:52px;min-width:52px;border-radius:14px;border:1px solid #ffffff33;background:#ffffff14;display:grid;place-items:center}',
'#mp .mp-hmark svg{width:32px;height:32px;stroke:var(--amal-soft,#e8c879)}',
'#mp .mp-bar{position:relative;z-index:1;height:8px;border-radius:6px;background:#ffffff24;margin:14px 0 8px;overflow:hidden}',
'#mp .mp-bar i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,var(--amal-gold,#c39a3c),var(--amal-soft,#e8c879));transition:width .3s}',
'#mp .mp-hfoot{position:relative;z-index:1;display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--amal-soft,#d8c19a)}',
'#mp .mp-hfoot b{color:var(--amal-paper,#f0d79b);font-weight:800}',
'#mp .mp-stats{display:flex;gap:8px;margin:0 0 12px}',
'#mp .mp-stat{flex:1;background:var(--amal-paper,#fff);border:1px solid var(--amal-soft,#efe9d6);border-radius:14px;padding:10px 8px;text-align:center}',
'#mp .mp-stat b{display:block;font-size:16px;font-weight:800;color:var(--amal-green,#3a2a1a)}',
'#mp .mp-stat small{display:block;font-size:10.5px;color:var(--amal-mute,#8a7a66);margin-top:3px}',
'#mp .mp-week{display:flex;gap:5px;align-items:flex-end;height:92px;padding:6px 2px 0;direction:ltr}',
'#mp .mp-wd{flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;height:100%;justify-content:flex-end}',
'#mp .mp-wd i{display:block;width:100%;max-width:26px;border-radius:6px 6px 3px 3px;background:linear-gradient(180deg,var(--amal-soft,#e8c879),var(--amal-gold,#c39a3c));min-height:4px}',
'#mp .mp-wd.today i{background:linear-gradient(180deg,var(--amal-gold,#c39a3c),var(--amal-mid,#a87f2a))}',
'#mp .mp-wd span{font-size:9.5px;color:var(--amal-mute,#8a7a66)}',
'#mp .mp-wd b{font-size:9.5px;color:var(--amal-mid,#8a6a3a);font-weight:800}',
'#mp .mp-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}',
'#mp .mp-chips button{border:1px solid var(--amal-soft,#e2d6c2);background:var(--amal-paper,#fff);color:var(--amal-mid,#8a6a3a);font:inherit;font-size:12px;font-weight:800;border-radius:11px;padding:8px 12px}',
'#mp .mp-chips button.on{background:linear-gradient(180deg,var(--amal-soft,#e8c879),var(--amal-gold,#c39a3c));color:#fff;border-color:transparent}',
'#mp .mp-sw{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;background:var(--amal-paper,#fff);border:1px solid var(--amal-soft,#efe9d6);border-radius:14px;padding:11px 12px;margin:0 0 8px;font:inherit;color:inherit;text-align:right}',
'#mp .mp-sw b{font-size:13px;font-weight:800;color:var(--amal-green,#3a2a1a);display:block}',
'#mp .mp-sw small{font-size:10.5px;color:var(--amal-mute,#8a7a66);display:block;margin-top:2px}',
'#mp .mp-sw i{width:40px;height:23px;min-width:40px;border-radius:12px;background:var(--amal-soft,#dcd2c0);position:relative;transition:background .2s}',
'#mp .mp-sw i:after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:17px;height:17px;border-radius:50%;background:#fff;transition:transform .2s}',
'#mp .mp-sw.on i{background:var(--amal-gold,#c39a3c)}',
'#mp .mp-sw.on i:after{transform:translateX(-17px)}',
'/* ورقة الإشارة */',
'.mp-sheet{position:fixed;inset:0;z-index:2147483700;display:none;align-items:flex-end;justify-content:center;direction:rtl;font-family:AmalUI,Cairo,system-ui,sans-serif}',
'.mp-sheet.on{display:flex}',
'.mp-sheet .bg{position:absolute;inset:0;background:#1a0f0780;backdrop-filter:blur(1px)}',
'.mp-sheet .box{position:relative;width:100%;max-width:520px;background:var(--amal-paper,#fffaf0);border-radius:22px 22px 0 0;padding:14px 16px calc(18px + env(safe-area-inset-bottom,0px));box-shadow:0 -8px 30px #2b160b33;animation:mp-up .22s ease-out}',
'@keyframes mp-up{from{transform:translateY(30px);opacity:.6}to{transform:none;opacity:1}}',
'.mp-sheet h4{margin:2px 0 12px;font-size:14.5px;font-weight:800;color:var(--amal-green,#3a2a1a);text-align:center}',
'.mp-sheet .mp-vq{font-size:17px;max-height:22vh;overflow:auto}',
'.mp-colors{display:flex;justify-content:space-between;gap:8px;margin:0 0 14px}',
'.mp-colors button{flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;border:0;background:transparent;font:inherit;padding:0}',
'.mp-colors span{width:34px;height:34px;border-radius:50%;box-shadow:0 0 0 2px #00000012;display:grid;place-items:center}',
'.mp-colors span svg{width:18px;height:18px;stroke:#fff;opacity:0}',
'.mp-colors button.on span svg{opacity:1}',
'.mp-colors button.on span{box-shadow:0 0 0 3px var(--amal-paper,#fff),0 0 0 5px currentColor}',
'.mp-colors small{font-size:10px;color:var(--amal-mute,#8a7a66)}',
'.mp-namein{width:100%;border:1px solid var(--amal-soft,#e2d6c2);background:var(--amal-cream,#faf6ea);border-radius:12px;padding:11px 12px;font:inherit;font-size:13px;color:var(--amal-ink,#2d221c);margin:0 0 12px;outline:none}',
'.mp-namein::placeholder{color:var(--amal-mute,#a99a86)}',
'.mp-sheet .mp-actions .mp-btn{padding:12px 8px}',
'/* التفسير داخل الصفحة */',
'.mp-tf{position:relative;z-index:40;background:var(--amal-paper,#fffdf6);border:1px solid var(--amal-soft,#e6d3a6);border-radius:14px;padding:11px 12px 12px;margin:8px 2px 12px;box-shadow:0 3px 14px #c39a3c1f;direction:rtl;font-family:AmalUI,Cairo,system-ui,sans-serif}',
'.mp-tf .h{display:flex;align-items:center;gap:8px;margin:0;position:sticky;top:0;z-index:6;background:var(--amal-paper,#fffdf6);padding:11px 0 9px;border-bottom:1px solid var(--amal-soft,#e6d3a6)}',
'.mp-tf .h b{flex:1;font-size:12.5px;font-weight:800;color:var(--amal-green,#3a2a1a)}',
'.mp-tf .h select{font:inherit;font-size:11px;border:1px solid var(--amal-soft,#e2d6c2);background:var(--amal-cream,#faf6ea);color:var(--amal-mid,#8a6a3a);border-radius:9px;padding:4px 6px;max-width:44%}',
'.mp-tf .h button{border:0;background:transparent;font-size:16px;color:var(--amal-mute,#8a7a66);padding:0 4px;line-height:1}',
'.mp-tf p{margin:0;font-size:13px;line-height:2;color:var(--amal-ink,#3a3128)}',
'.mp-tf:not(.fixed){max-height:40vh;overflow:auto;scroll-margin-top:120px}',
'.mp-tf .src{display:block;font-size:10px;color:var(--amal-mute,#9a8a72);margin-top:7px}',
'.mp-tf.fixed{position:fixed;left:10px;right:10px;bottom:calc(72px + env(safe-area-inset-bottom,0px));z-index:99990;margin:0;max-height:54vh;overflow:auto;padding:0 12px 12px;overscroll-behavior:contain}',
'.mp-hl{background:var(--amal-soft,#e8c879)!important;border-radius:8px}',
'body.mp-tf-open #stb,body.mp-tf-open #mds,body.mp-tf-open #mdmore,body.mp-tf-open #tad-fab{opacity:0!important;pointer-events:none!important}',
'/* مفضلة الأذكار */',
'.mp-fav{display:flex;align-items:center;justify-content:center;width:26px;height:26px;min-width:26px;border:0;background:#0000000a;border-radius:50%;padding:0;color:var(--amal-soft,#c9b48e)}',
'.mp-fav svg{width:17px;height:17px;stroke:currentColor;fill:none}',
'.mp-fav.on{color:#b3402f}',
'.mp-fav.on svg{fill:currentColor;stroke:currentColor}',
'.mp-favlist{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 14px}',
'.mp-favcard{width:calc(50% - 4px);min-width:0;overflow:hidden;background:var(--amal-paper,#fff);border:1px solid var(--amal-soft,#efe9d6);border-radius:14px;padding:9px 10px;text-align:right;font:inherit;color:inherit}',
'.mp-favcard b,#mp .mp-favcard i,#mp .mp-favcard small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}',
'#mp .mp-favcard b{display:block;font-size:11.5px;font-weight:800;color:var(--amal-green,#3a2a1a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'#mp .mp-favcard small{display:block;font-size:10px;color:var(--amal-mute,#8a7a66);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'#mp .mp-favcard i{display:block;font-family:ScheherazadeNew,Amiri,serif;font-style:normal;font-size:14px;line-height:1.7;color:var(--amal-ink,#2d221c);margin-top:5px;max-height:44px;overflow:hidden}',
'/* إعدادات الشكل */',
'.mp-themerow{display:flex;gap:8px;margin:0 0 12px}',
'.mp-themerow button{flex:1;border:1px solid var(--amal-soft,#e2d6c2);background:var(--amal-paper,#fff);border-radius:14px;padding:9px 8px;font:inherit;display:flex;align-items:center;gap:8px;justify-content:center;font-size:12px;font-weight:800;color:var(--amal-mid,#8a6a3a)}',
'.mp-themerow button.on{border-color:var(--amal-gold,#c39a3c);box-shadow:0 0 0 2px #c39a3c33}',
'.mp-themerow i{width:20px;height:20px;border-radius:50%;display:block;box-shadow:inset 0 0 0 2px #ffffff66}',
'/* توست */',
'html[data-mp-theme="teal"] .amal-scene img,html[data-mp-theme="teal"] .amal-homehero img,html[data-mp-theme="teal"] .amal-calli img{filter:hue-rotate(148deg) saturate(.82) brightness(1.04)}',
'html[data-mp-theme="teal"] .amal-scene{background:#123b32}',
'html[data-mp-theme="teal"]{--mp-brand:#017338;--mp-brand-d:#006f30;--mp-card-bd:#ccf0e4;--mp-empty:#d3f3e8}',
'html[data-mp-theme="teal"] body,html[data-mp-theme="teal"] .amal-main{background:linear-gradient(180deg,#e8f7f2 0%,#d0f1e6 100%)!important}',
'html[data-mp-theme="teal"] .amal-mdview img,html[data-mp-theme="teal"] .amal-mdn img,html[data-mp-theme="teal"] .amal-mdview svg,html[data-mp-theme="teal"] .amal-mdn{background-color:transparent}',
'html[data-mp-theme="teal"] .amal-mdview img{filter:none!important;mix-blend-mode:normal!important}',
'html[data-mp-theme="teal"] .amal-mushaf,html[data-mp-theme="teal"] .dp-wrap,html[data-mp-theme="teal"] .dp,html[data-mp-theme="teal"] .dp-canvas,html[data-mp-theme="teal"] .dp-outer,html[data-mp-theme="teal"] .dp-pb,html[data-mp-theme="teal"] .amal-main:has(.dp-wrap),html[data-mp-theme="teal"] .amal-main:has(.amal-mushaf),html[data-mp-theme="teal"] .amal-main:has(.amal-mdv),html[data-mp-theme="teal"] .amal-main:has(.amal-mdhit){--amal-green:#4a2614;--amal-deep:#351b0e;--amal-mid:#7c462b;--amal-gold:#c39a3c;--amal-soft:#e8c879;--amal-cream:#faf6ea;--amal-paper:#fffaf0;--amal-ink:#2d221c;--amal-mute:#6b7d75}',

'#mp-toast{position:fixed;left:50%;bottom:calc(86px + env(safe-area-inset-bottom,0px));transform:translate(-50%,14px);background:var(--amal-green,#3d200f);color:var(--amal-paper,#f7e9cc);font-family:AmalUI,Cairo,system-ui,sans-serif;font-size:12.5px;font-weight:700;padding:9px 16px;border-radius:20px;z-index:2147483800;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;box-shadow:0 6px 20px #2b160b44}',
'#mp-toast.on{opacity:1;transform:translate(-50%,0)}',
'/* كارت الرئيسية */',
'.mp-homecard{position:relative;display:flex;align-items:center;gap:11px;width:100%;text-align:right;background:linear-gradient(180deg,var(--amal-paper,#fffaf0),var(--amal-cream,#faf6ea));border:1px solid var(--amal-soft,#e8dfd1);border-radius:16px;padding:12px 13px;margin:0 0 12px;font:inherit;color:inherit;box-shadow:0 2px 10px #4a26140d}',
'.mp-homecard i{width:38px;height:38px;min-width:38px;border-radius:12px;display:grid;place-items:center;background:var(--amal-soft,#f3ecdd);color:var(--amal-mid,#8a6a3a)}',
'.mp-homecard i svg{width:21px;height:21px;stroke:currentColor}',
'.mp-homecard .t{flex:1;min-width:0}',
'.mp-homecard b{display:block;font-size:13.5px;font-weight:800;color:var(--amal-green,#3a2a1a)}',
'.mp-homecard small{display:block;font-size:11px;color:var(--amal-mute,#8a7a66);margin-top:3px}',
'.mp-homecard .go{font-size:11.5px;font-weight:800;color:var(--amal-gold,#a87f2a)}'
].join('\n');

function injectShell(){
  if(document.getElementById('mp-css')) return;
  var st=elt('style'); st.id='mp-css'; st.textContent=CSS; document.head.appendChild(st);
  var d=elt('div'); d.id='mp'; d.setAttribute('aria-hidden','true');
  d.innerHTML=''
   +'<div class="mp-head"><button class="mp-ib" id="mp-back" type="button" aria-label="رجوع"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>'
   +'<div class="mp-ttl"><b id="mp-title">دُرّي</b><span id="mp-sub"></span></div>'
   +'<button class="mp-ib" id="mp-x" type="button" aria-label="إغلاق"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'
   +'<div class="mp-scroll" id="mp-scroll">'
   +'<section id="mp-s-bk"></section><section id="mp-s-search"></section><section id="mp-s-verse"></section>'
   +'</div>';
  document.body.appendChild(d);
  var sh=elt('div'); sh.id='mp-pick'; sh.className='mp-sheet'; document.body.appendChild(sh);
  var ts=elt('div'); ts.id='mp-toast'; document.body.appendChild(ts);
}
var toastT=null;
function toast(msg){
  var t=document.getElementById('mp-toast'); if(!t) return;
  t.textContent=msg; t.classList.add('on');
  clearTimeout(toastT); toastT=setTimeout(function(){ t.classList.remove('on'); },1700);
}

/* ===================== حالة العرض ===================== */
var UI={view:'bk',open:false,sel:null,bkTab:'surah',q:'',planEdit:false};
function mpEl(){ return document.getElementById('mp'); }
function openUI(v){
  injectShell();
  var m=mpEl(); m.classList.add('on'); m.setAttribute('aria-hidden','false');
  document.body.classList.add('mp-open');
  UI.open=true;
  show(v||'bk');
}
function closeUI(){
  var m=mpEl(); if(!m) return;
  m.classList.remove('on'); m.setAttribute('aria-hidden','true');
  document.body.classList.remove('mp-open');
  UI.open=false;
  var pk=document.getElementById('mp-pick'); if(pk) pk.classList.remove('on');
  var tf=document.querySelectorAll('.mp-tf.fixed'); for(var i=0;i<tf.length;i++) tf[i].remove();
}
function show(v){
  UI.view=v;
  ['bk','search','plan','verse'].forEach(function(k){ var s=document.getElementById('mp-s-'+k); if(s) s.classList.toggle('on',k===v); });
  var back=document.getElementById('mp-back'); if(back) back.style.visibility=(v==='verse')?'visible':'hidden';
  var sc=document.getElementById('mp-scroll'); if(sc) sc.scrollTop=0;
  if(v==='bk') renderBk();
  if(v==='search') renderSearch();
}
function setHead(t,s){ var a=document.getElementById('mp-title'), b=document.getElementById('mp-sub'); if(a) a.textContent=t; if(b) b.textContent=s||''; }

/* ===================== الإشارات الملوّنة ===================== */
function bks(){ var l=store(K_BK,[]); return Array.isArray(l)?l:[]; }
function saveBkList(l){ save(K_BK,l); }
function bkOf(s,a){ var l=bks(); for(var i=0;i<l.length;i++) if(l[i].s===s&&l[i].a===a) return l[i]; return null; }
function addBk(s,a,c,n){
  var l=bks().filter(function(x){ return !(x.s===s&&x.a===a) });
  l.push({s:s,a:a,c:c,n:n||'',ts:Date.now()});
  saveBkList(l);
}
function delBk(s,a){ saveBkList(bks().filter(function(x){ return !(x.s===s&&x.a===a) })); }
function surahName(s){ return Q.names[s]||('سورة '+(s+1)); }

function renderBk(){
  setHead('إشاراتي','الإشارات المرجعية الملوّنة');
  var sec=document.getElementById('mp-s-bk'); if(!sec) return;
  var list=bks();
  var h='';
  if(!list.length){
    h+='<div class="mp-empty"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5h10V21l-5-3.5L7 21z"/></svg>'
     + 'لسه مفيش إشارات.<br>اضغط على أي آية في المصحف واختار «إشارة ملوّنة»، وارجع هنا تلاقيها مرتّبة.</div>';
    sec.innerHTML=h; return;
  }
  h+='<div class="mp-tabs">'
   +'<button type="button" data-tab="surah" class="'+(UI.bkTab==='surah'?'on':'')+'">السور</button>'
   +'<button type="button" data-tab="time" class="'+(UI.bkTab==='time'?'on':'')+'">الوقت</button>'
   +'<button type="button" data-tab="color" class="'+(UI.bkTab==='color'?'on':'')+'">اللون</button></div>';
  var rows=[],i;
  if(UI.bkTab==='surah'){
    rows=list.slice().sort(function(x,y){ return x.s-y.s || x.a-y.a });
    var last=-1;
    for(i=0;i<rows.length;i++){
      var r=rows[i];
      if(r.s!==last){ last=r.s; h+='<div class="mp-cnt"><b>'+esc(surahName(r.s))+'</b><i>'+ar(rows.filter(function(z){return z.s===r.s}).length)+'</i></div>'; }
      h+=bkRow(r);
    }
  }else if(UI.bkTab==='time'){
    rows=list.slice().sort(function(x,y){ return (y.ts||0)-(x.ts||0) });
    for(i=0;i<rows.length;i++) h+=bkRow(rows[i]);
  }else{
    for(var c=0;c<COLORS.length;c++){
      var grp=list.filter(function(x){ return x.c===COLORS[c].id });
      if(!grp.length) continue;
      grp.sort(function(x,y){ return (y.ts||0)-(x.ts||0) });
      h+='<div class="mp-cnt"><b>'+COLORS[c].name+'</b><i>'+ar(grp.length)+'</i></div>';
      for(i=0;i<grp.length;i++) h+=bkRow(grp[i]);
    }
  }
  h+='<p class="mp-note">'+ar(list.length)+' إشارة محفوظة على جهازك. اضغط على الإشارة تفتح الآية وتفسيرها.</p>';
  sec.innerHTML=h;
}
function bkRow(r){
  var col=colorOf(r.c);
  var verse=Q.ready?(Q.txt[r.s]&&Q.txt[r.s][r.a]||''):'';
  var title=r.n?esc(r.n):('سورة '+esc(surahName(r.s))+' · آية '+ar(r.a+1));
  var sub=(r.n?('سورة '+esc(surahName(r.s))+' · آية '+ar(r.a+1)+' · '):'')+(r.ts?rel(r.ts):'');
  return '<button type="button" class="mp-row" data-bk="'+r.s+':'+r.a+'">'
   +'<span class="mp-dot" style="background:'+col.hex+'"></span>'
   +'<span class="mp-rt"><b>'+title+'</b><small>'+sub+'</small>'
   +'<span class="mp-vq" style="font-size:13px;line-height:1.9;display:block;margin-top:4px;max-height:40px;overflow:hidden">'+esc(verse.slice(0,90))+'</span></span>'
   +'</button>';
}

/* ===================== البحث الذكي ===================== */
function renderSearch(){
  setHead('بحث ذكي','في نص الآيات وأسماء السور');
  var sec=document.getElementById('mp-s-search'); if(!sec) return;
  sec.innerHTML='<div class="mp-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>'
   +'<input id="mp-q" type="search" inputmode="search" placeholder="اكتب كلمة أو اسم سورة" value="'+esc(UI.q)+'" aria-label="بحث" autocomplete="off"></div>'
   +'<div id="mp-qres"></div>';
  var inp=document.getElementById('mp-q');
  if(inp){
    inp.addEventListener('input',function(){ UI.q=inp.value; drawSearch(); });
    setTimeout(function(){ try{ inp.focus(); }catch(e){} },120);
  }
  drawSearch();
}
function drawSearch(){
  var box=document.getElementById('mp-qres'); if(!box) return;
  var q=norm(UI.q);
  if(!Q.ready){ box.innerHTML='<p class="mp-note">جارٍ تجهيز البحث…</p>'; return; }
  if(q.length<2){ box.innerHTML='<p class="mp-note">اكتب حرفين على الأقل. البحث شغّال بدون إنترنت في كل الـ'+ar(6236)+' آية.</p>'; return; }
  var sur=[],i;
  for(i=0;i<Q.names.length;i++){ if(norm(Q.names[i]).indexOf(q)>=0) sur.push(i); }
  var ay=[],short=q.length<=3;
  var re=short?new RegExp('(^| )'+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')):null;
  for(i=0;i<Q.flat.length;i++){ if(short?(re.test(Q.flat[i].n)):(Q.flat[i].n.indexOf(q)>=0)) ay.push(Q.flat[i]); }
  var h='';
  h+='<div class="mp-cnt"><b>السور</b><i>'+ar(sur.length)+'</i></div>';
  if(!sur.length) h+='<p class="mp-note" style="margin:0 2px 10px">مفيش سورة بالاسم دا.</p>';
  for(i=0;i<sur.length;i++){
    var s=sur[i];
    h+='<button type="button" class="mp-surabtn" data-sura="'+s+'"><span class="n">'+ar(s+1)+'</span>'
     +'<span class="mp-rt"><b>'+esc(Q.names[s])+'</b><small>'+ar(Q.cnt[s])+' آية · صفحة '+ar(pageOf(s,0))+'</small></span></button>';
  }
  h+='<div class="mp-cnt"><b>الآيات</b><i>'+ar(ay.length)+'</i></div>';
  if(!ay.length) h+='<p class="mp-note" style="margin:0 2px 10px">مفيش آية فيها الكلمة دي.</p>';
  var lim=Math.min(ay.length,40);
  for(i=0;i<lim;i++){
    var v=ay[i];
    h+='<button type="button" class="mp-vrow" data-verse="'+v.s+':'+v.a+'">'
     +'<span class="mp-rt"><span class="mp-vq">'+esc(Q.txt[v.s][v.a])+'</span>'
     +'<small>سورة '+esc(Q.names[v.s])+' · آية '+ar(v.a+1)+' · صفحة '+ar(pageOf(v.s,v.a))+'</small></span></button>';
  }
  if(ay.length>lim) h+='<p class="mp-note">بيظهر أول '+ar(lim)+' نتيجة من '+ar(ay.length)+'. ضيّق البحث شوية.</p>';
  box.innerHTML=h;
}

/* ===================== فتح الآية ===================== */
function openVerse(s,a){
  UI.sel={s:s,a:a};
  openUI('verse');
  renderVerse();
}
function renderVerse(){
  if(!UI.sel) return;
  var s=UI.sel.s,a=UI.sel.a;
  var sec=document.getElementById('mp-s-verse'); if(!sec) return;
  setHead('سورة '+surahName(s),'آية '+ar(a+1)+' · صفحة '+ar(pageOf(s,a)));
  var bk=bkOf(s,a);
  var h='';
  h+='<div class="mp-card"><p class="mp-vq" style="font-size:21px">'+esc(Q.ready?(Q.txt[s][a]||''):'')+'</p>'
   +'<small style="font-size:10.5px;color:var(--amal-mute,#8a7a66)">سورة '+esc(surahName(s))+' · الآية '+ar(a+1)+' · صفحة '+ar(pageOf(s,a))+'</small></div>';
  h+='<div class="mp-actions">'
   +'<button type="button" class="mp-btn solid" data-open-page="'+pageOf(s,a)+'">افتح في المصحف</button>'
   +'<button type="button" class="mp-btn" data-pick="'+s+':'+a+'">'+(bk?'تغيير الإشارة':'إشارة ملوّنة')+'</button></div>';
  if(bk) h+='<button type="button" class="mp-btn ghost" data-delbk="'+s+':'+a+'">إزالة الإشارة</button>';
  h+='<div id="mp-verse-tf"></div>';
  h+='<p class="mp-note">التفسير الميسر من نسخة محفوظة في التطبيق، ويعمل بدون إنترنت.</p>';
  sec.innerHTML=h;
  loadTafsir().then(function(){ var box=document.getElementById('mp-verse-tf'); if(!box) return;
    var t=tafsirOf(s,a);
    box.innerHTML=t?('<div class="mp-card"><div class="mp-cnt" style="margin:0 0 6px"><b>التفسير الميسر</b></div><p style="margin:0;font-size:13.5px;line-height:2">'+esc(t)+'</p><span class="mp-note" style="margin:6px 0 0">المصدر: التفسير الميسر — مجمع الملك فهد، عبر QuranEnc</span></div>'):'';
  }).catch(function(){});
}

/* ===================== ورقة الإشارة ===================== */
var PICK={s:0,a:0,c:'gold'};
function openPick(s,a){
  var sh=document.getElementById('mp-pick'); if(!sh) return;
  var ex=bkOf(s,a);
  PICK={s:s,a:a,c:ex?ex.c:'gold'};
  var h='<div class="bg" data-close="1"></div><div class="box">'
   +'<h4>'+(ex?'تعديل الإشارة':'إشارة مرجعية')+'</h4>'
   +'<p class="mp-vq" style="font-size:16px;max-height:18vh;overflow:auto;margin:0 0 8px">'+esc(Q.ready?Q.txt[s][a]:'')+'</p>'
   +'<div class="mp-colors" id="mp-cols">';
  for(var i=0;i<COLORS.length;i++){
    h+='<button type="button" data-c="'+COLORS[i].id+'" class="'+(PICK.c===COLORS[i].id?'on':'')+'" style="color:'+COLORS[i].hex+'">'
     +'<span style="background:'+COLORS[i].hex+'"><svg viewBox="0 0 24 24" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>'
     +'<small>'+COLORS[i].name+'</small></button>';
  }
  h+='</div>'
   +'<input class="mp-namein" id="mp-bkname" type="text" maxlength="40" placeholder="اسم للإشارة (اختياري)" value="'+esc(ex?ex.n:'')+'">'
   +'<div class="mp-actions"><button type="button" class="mp-btn solid" data-savebk="1">حفظ الإشارة</button>'
   +(ex?'<button type="button" class="mp-btn ghost" data-delbk="'+s+':'+a+'">إزالة</button>':'')
   +'<button type="button" class="mp-btn ghost" data-close="1">إلغاء</button></div>'
   +'</div>';
  sh.innerHTML=h; sh.classList.add('on');
  sh.onclick=function(e){
    var t=e.target;
    if(t.closest('[data-close]')){ sh.classList.remove('on'); return; }
    var c=t.closest('[data-c]');
    if(c){ PICK.c=c.getAttribute('data-c'); $$('.mp-colors button',sh).forEach(function(b){ b.classList.toggle('on',b===c); }); return; }
    if(t.closest('[data-savebk]')){
      var nm=$('#mp-bkname'); addBk(PICK.s,PICK.a,PICK.c,nm?nm.value.trim():'');
      sh.classList.remove('on'); toast('تم حفظ الإشارة'); if(window.__mpScan) window.__mpScan();
      closeAppPop();
      if(UI.open&&UI.view==='bk') renderBk();
      if(UI.open&&UI.view==='verse') renderVerse();
      return;
    }
    var d=t.closest('[data-delbk]');
    if(d){ var p=d.getAttribute('data-delbk').split(':'); delBk(+p[0],+p[1]); sh.classList.remove('on'); toast('تم حذف الإشارة'); if(window.__mpScan) window.__mpScan(); if(UI.open&&UI.view==='bk') renderBk(); if(UI.open&&UI.view==='verse') renderVerse(); }
  };
}
function closeAppPop(){ var pb=$('.amal-popback'); if(pb){ try{ pb.click(); }catch(e){} } }

/* ===================== خطة الختمة ===================== */
var TOTAL_PAGES=604;
function plan(){ var p=store(K_PLAN,null); return (p&&p.days)?p:null; }
function planPages(p){ var n=0; for(var k in p.log) n+=p.log[k]||0; return n; }
function savePlan(p){ save(K_PLAN,p); }
function khatmaHost(){
  /* الصفحة الأولى ما بتتلمسش: الكارت بيعيش في الصفحة التانية بس */
  if(!document.body.classList.contains('mp-p2')) return null;
  return document.getElementById('mp-h2-body');
}
function renderPlan(){
  var host=khatmaHost(); if(!host) return;
  var box=document.getElementById('mp-khplan');
  if(!box){ box=elt('div'); box.id='mp-khplan'; box.style.cssText='margin-top:14px'; host.appendChild(box); }
  box.innerHTML=planHTML();
}
function mountKhatmaPlan(){
  renderPlan();
  var mo=new MutationObserver(function(){
    var host=khatmaHost();
    if(!host) return;
    if(!host.querySelector('#mp-khplan')) renderPlan();
  });
  mo.observe(document.body,{childList:true,subtree:true});
  setInterval(function(){ var h=khatmaHost(); if(h&&!h.querySelector('#mp-khplan')) renderPlan(); },1200);
}
function kpWeek(){
  /* أسبوع يبدأ بالسبت */
  var now=new Date(), dow=now.getDay(); /* 0=أحد */
  var back=(dow+1)%7; /* السبت=6 => 0 */
  var start=new Date(now.getFullYear(),now.getMonth(),now.getDate()-back);
  var out=[];
  for(var i=0;i<7;i++){
    var d=new Date(start.getFullYear(),start.getMonth(),start.getDate()+i);
    out.push({d:d,iso:d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate()),name:['سبت','أحد','إتنين','ثلاثاء','أربعاء','خميس','جمعة'][i]});
  }
  return out;
}
function kpStreak(p){
  var n=0, d=new Date();
  for(var i=0;i<400;i++){
    var iso=d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
    if((p.log[iso]||0)>0) n++;
    else if(i>0) break;
    d.setDate(d.getDate()-1);
  }
  return n;
}
function ensureNumFace(){
  if(document.getElementById('mp-numface')) return;
  var st=document.createElement('style'); st.id='mp-numface';
  st.textContent="@font-face{font-family:'DorriNum';font-style:normal;font-weight:700;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2')}";
  document.head.appendChild(st);
}
function planHTML(){
  var p=plan();
  var virtual=!p;
  if(!p) p={days:30,daily:Math.ceil(TOTAL_PAGES/30),log:{},start:todayISO(),rem:{on:true,time:1200},_virtual:1};
  var pages=planPages(p), pct=Math.min(100,Math.round(pages/TOTAL_PAGES*100));
  var left=pages>=TOTAL_PAGES?0:(pages===0?p.days:Math.max(1,Math.ceil((TOTAL_PAGES-pages)/p.daily)));
  var today=todayISO();
  var started=new Date(p.start+'T00:00:00');
  var dayNo=Math.max(1,Math.min(p.days,Math.round((new Date(today+'T00:00:00')-started)/86400000)+1));
  var todayPages=p.log[today]||0, done=todayPages>=p.daily;
  var streak=kpStreak(p);
  var week=kpWeek();
  var KH_PHOTO='url(data:image/jpeg;base64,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)';
  ensureNumFace();
  var KH_NUM='font-family:AmalUI,\'Noto Naskh Arabic\',system-ui,sans-serif;';
  var NUM=function(s){ return '<span style="font-size:1.5em;font-weight:800;letter-spacing:0;line-height:1">'+s+'</span>'; };
  var h='';
  /* الكارت الكبير */
  h+='<div style="position:relative;border-radius:24px;overflow:hidden;background:linear-gradient(180deg,#eefaf6 0%,#e5f7f0 58%,#dff4ec 100%);border:1px solid #d5f0e6;box-shadow:0 10px 26px #0173381f">'
   +'<div style="padding-bottom:78%"></div>'
   +'<div style="position:absolute;left:0;right:0;top:0;inset:0;background:'+KH_PHOTO+';background-size:100% auto;background-position:center top;background-repeat:no-repeat;-webkit-mask-image:linear-gradient(180deg,#000 45%,rgba(0,0,0,.94) 60%,rgba(0,0,0,.62) 76%,rgba(0,0,0,.28) 88%,transparent 97%);mask-image:linear-gradient(180deg,#000 45%,rgba(0,0,0,.94) 60%,rgba(0,0,0,.62) 76%,rgba(0,0,0,.28) 88%,transparent 97%)"></div>'
   +'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(238,250,246,0) 30%,rgba(238,250,246,.22) 48%,rgba(238,250,246,.58) 68%,rgba(238,250,246,.7) 84%,#eefaf6 96%)"></div>'
   +'<div style="position:absolute;inset:0;display:flex;flex-direction:column;padding:0 16px 14px">'
   +'<div style="position:relative;height:60px;display:flex;align-items:center;padding-top:2px">'
   +'<button type="button" data-kp-p2="1" aria-label="الصفحة التانية" style="border:0;background:none;padding:0;margin:0;line-height:1;color:#0b3a29;display:grid;place-items:center;opacity:.9;text-shadow:0 1px 8px #ffffffdd"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button>'
   +'<span style="position:absolute;left:50%;transform:translateX(-50%);font-size:16px;font-weight:600;letter-spacing:.2px;color:#0b3a29;text-shadow:0 1px 8px #ffffffdd">دُرّي</span>'
   +'<span style="margin-inline-start:auto;font-size:16px;font-weight:700;color:#0b3a29;opacity:.9;letter-spacing:1px;text-shadow:0 1px 8px #ffffffdd">\u2026</span>'
   +'</div>'
   +'<div style="margin-top:auto;text-align:right">'
   +'<b style="display:block;font-size:46px;line-height:1.02;font-weight:800;color:#017338;letter-spacing:0;margin:0 0 8px;'+KH_NUM+'">'+NUM(ar(pct))+NUM('%')+'</b>'
   +'<div style="height:6px;width:34%;margin:0 0 10px auto;border-radius:6px;background:#cfe9df;overflow:hidden"><i style="display:block;height:100%;width:'+Math.max(pct,1)+'%;border-radius:6px;background:#017338"></i></div>'
   +(virtual?'<b style="display:block;font-size:18px;font-weight:800;color:#0b3a29;'+KH_NUM+'">لسه ما بدأتش</b>':'<b style="display:block;font-size:18px;font-weight:800;color:#0b3a29;'+KH_NUM+'">بقي '+NUM(ar(left))+' يوم</b>')
   +'<b style="display:block;font-size:12px;font-weight:600;color:#4f7a6b;margin-top:3px;'+KH_NUM+'">متقدم '+NUM(ar(pages))+' صفحة</b>'
   +'</div></div></div>';
  /* إحصائياتي */
  h+='<div style="margin-top:12px;background:#ffffff;border:1px solid #ccf0e4;border-radius:20px;padding:14px">'
   +'<div style="display:flex;align-items:center;gap:10px">'
   +'<div style="width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#e8f7f2;color:#017338"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5.5A1.5 1.5 0 014.5 4H10v16H4.5A1.5 1.5 0 013 18.5z"/><path d="M21 5.5A1.5 1.5 0 0019.5 4H14v16h5.5A1.5 1.5 0 0021 18.5z"/></svg></div>'
   +'<div style="flex:1"><b style="display:block;font-size:14px;color:#0b3a29">إحصائياتي</b><small style="display:block;font-size:11px;color:#5f7a72;margin-top:2px">تقدمك مع القرآن هذا الأسبوع</small></div>'
   +(streak?'<span style="display:inline-flex;align-items:center;gap:4px;background:#e8f7f2;color:#017338;border-radius:12px;padding:5px 9px;font-size:11.5px;font-weight:800">🔥 '+ar(streak)+'</span>':'')
   +'</div>';
  h+='<div style="display:flex;gap:6px;align-items:flex-start;margin-top:12px;direction:rtl">';
  for(var i=0;i<week.length;i++){
    var w=week[i], v=p.log[w.iso]||0, isToday=(w.iso===today);
    var pctDay=Math.min(100,Math.round(v/p.daily*100));
    h+='<div style="flex:1;text-align:center">'
     +'<div style="width:34px;height:34px;border-radius:50%;margin:0 auto;display:grid;place-items:center;font-size:11px;font-weight:800;'
     +(isToday?'background:conic-gradient(#017338 '+pctDay+'%,#d3f3e8 0);color:#0b3a29':'background:'+(v?'#017338':'#d3f3e8')+';color:'+(v?'#fff':'#8fb3a6'))
     +'">'+(v?ar(v):'')+'</div>'
     +'<span style="display:block;font-size:9.5px;color:#5f7a72;margin-top:5px">'+w.name+'</span></div>';
  }
  h+='</div></div>';
  /* تقدّم الختمة */
  h+='<div style="margin-top:12px;background:#ffffff;border:1px solid #ccf0e4;border-radius:18px;padding:12px 14px">'
   +'<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">'
   +'<span style="color:#017338"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/></svg></span>'
   +'<b style="font-size:12.5px;color:#0b3a29">تقدّم الختمة</b>'
   +'<small style="margin-inline-start:auto;font-size:11.5px;color:#5f7a72">اليوم '+ar(dayNo)+' من '+ar(p.days)+'</small>'
   +'<b style="font-size:12.5px;color:#017338">'+ar(pct)+'٪</b></div>'
   +'<div style="height:7px;border-radius:6px;background:#d3f3e8;overflow:hidden"><i style="display:block;height:100%;width:'+Math.max(pct,1)+'%;background:#017338;border-radius:6px"></i></div></div>';
  /* التذكير + الخطة */
  h+='<div style="margin-top:12px;background:#ffffff;border:1px solid #ccf0e4;border-radius:18px;overflow:hidden">'
   +'<div style="display:flex;align-items:center;gap:10px;padding:12px 14px">'
   +'<span style="width:34px;height:34px;border-radius:12px;display:grid;place-items:center;background:#e8f7f2;color:#017338"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 10-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 01-3.4 0"/></svg></span>'
   +'<div style="flex:1"><b style="display:block;font-size:12.5px;color:#0b3a29">التذكير اليومي</b><small style="display:block;font-size:11px;color:#5f7a72;margin-top:2px">'+hm(p.rem.time)+'</small></div>'
   +'<button type="button" data-kp-rem="1" style="width:46px;height:26px;border-radius:14px;border:0;background:'+(p.rem.on?'#017338':'#d3f3e8')+';position:relative;transition:.2s"><i style="position:absolute;top:3px;'+(p.rem.on?'inset-inline-start:23px':'inset-inline-start:3px')+';width:20px;height:20px;border-radius:50%;background:#fff;display:block"></i></button>'
   +'</div>';
  if(p.rem.on) h+='<div style="display:flex;gap:6px;flex-wrap:wrap;padding:0 14px 12px">'+[300,480,960,1200,1260,1320].map(function(m){ return '<button type="button" data-kp-remtime="'+m+'" style="border:1px solid '+(p.rem.time===m?'#017338':'#ccf0e4')+';background:'+(p.rem.time===m?'#017338':'#fff')+';color:'+(p.rem.time===m?'#fff':'#5f7a72')+';border-radius:10px;padding:6px 10px;font-family:inherit;font-size:11px;font-weight:700">'+hm(m)+'</button>'; }).join('')+'</div>';
  h+='<div style="border-top:1px solid #e8f7f2;display:flex;align-items:center;gap:10px;padding:12px 14px">'
   +'<span style="width:34px;height:34px;border-radius:12px;display:grid;place-items:center;background:#e8f7f2;color:#017338"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/></svg></span>'
   +'<div style="flex:1"><b style="display:block;font-size:12.5px;color:#0b3a29">الخطة</b><small style="display:block;font-size:11px;color:#5f7a72;margin-top:2px">كل الأيام ('+ar(p.days)+') · '+ar(p.daily)+' صفحة يوميًا</small></div>'
   +'<span style="color:#5f7a72;font-size:15px">‹</span></div>';
  if(virtual){
    h+='<div style="border-top:1px solid #e8f7f2;padding:12px 14px">'
     +'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">'+[3,7,15,30,60,90,120,180,240].map(function(d){ return '<button type="button" data-kp-days="'+d+'" style="border:1px solid '+(d===30?'#017338':'#ccf0e4')+';background:'+(d===30?'#017338':'#fff')+';color:'+(d===30?'#fff':'#5f7a72')+';border-radius:10px;padding:6px 10px;font-family:inherit;font-size:11px;font-weight:700">'+ar(d)+' يوم</button>'; }).join('')+'</div>'
     +'<div style="display:flex;gap:8px;align-items:center">'
     +'<input id="mp-kp-daysin" type="number" min="3" max="240" inputmode="numeric" placeholder="٣٠" style="flex:1;min-width:0;border:1px solid #ccf0e4;border-radius:12px;padding:10px 12px;font-family:inherit;font-size:14px;background:#fff;color:#0b3a29">'
     +'<button type="button" data-kp-start="1" style="border:0;border-radius:12px;background:#017338;color:#fff;font-family:inherit;font-size:13px;font-weight:800;padding:11px 18px">ابدأ الخطة</button></div>'
     +'<small id="mp-kp-out" style="display:block;color:#5f7a72;font-size:11px;margin-top:8px">الورد اليومي: '+ar(Math.ceil(TOTAL_PAGES/30))+' صفحة</small>'
     +'</div>';
  } else {
    h+='<div style="border-top:1px solid #e8f7f2;padding:10px 14px"><button type="button" data-kp-reset="1" style="border:0;background:none;color:#a33;font-family:inherit;font-size:11.5px;font-weight:700;padding:2px">إعادة ضبط الخطة</button></div>';
  }
  h+='</div>';
  h+='<small style="display:block;color:#5f7a72;font-size:10.5px;margin:10px 2px 0;line-height:1.7">الخطة محفوظة على جهازك، والتذكير بيظهر جوّه التطبيق لما تفتحه بعد ميعاده.</small>';
  return h;
}
function hm(m){ var h=Math.floor(m/60), mm=m%60; var ap=h<12?'ص':'م'; var hh=h%12; if(hh===0) hh=12; return ar(hh)+':'+ar(pad2(mm))+'\u00a0'+ap; }
function khatmaInfo(){
  try{
    var k=store('amal.khatma.v2',null); if(!k||!k.m||!k.m.length) return null;
    var me=k.me&&k.m.filter(function(x){return x.id===k.me})[0]||k.m[0];
    var total=Math.ceil(30/k.m.length);
    return {done:(me.d||[]).length,total:total,name:me.n};
  }catch(e){ return null; }
}
/* ===================== التفسير جوه الصفحة ===================== */
var TF_SRC=[{id:'ar.muyassar',name:'الميسر'},{id:'ar.jalalayn',name:'الجلالين'},{id:'ar.qurtubi',name:'القرطبي'},{id:'ar.baghawi',name:'البغوي'},{id:'ar.waseet',name:'الوسيط'}];
var tfSel={s:0,a:0,src:'ar.muyassar',el:null};
var tfHlEl=null;
function clearTfHl(){ if(tfHlEl&&tfHlEl.classList) tfHlEl.classList.remove('mp-hl'); tfHlEl=null; }
function openInlineTafsir(s,a){
  var prev=document.querySelectorAll('.mp-tf'); for(var i=0;i<prev.length;i++) prev[i].remove();
  document.body.classList.add('mp-tf-open');
  clearTfHl();
  var pb=document.querySelector('.amal-popback'); if(pb){ try{ pb.click(); }catch(e){} }
  var box=elt('div','mp-tf');
  box.classList.add('fixed');
  box.innerHTML='<div class="h"><b>التفسير · سورة '+esc(surahName(s))+' · آية '+ar(a+1)+'</b>'
   +'<select aria-label="اختيار التفسير">'+TF_SRC.map(function(x){ return '<option value="'+x.id+'"'+(x.id===tfSel.src?' selected':'')+'>'+x.name+'</option>' }).join('')+'</select>'
   +'<button type="button" data-tfclose="1" aria-label="إغلاق">×</button></div>'
   +'<p class="tfbody">جارٍ التحميل…</p><span class="src"></span>';
  tfSel={s:s,a:a,src:tfSel.src,el:box};
  document.body.appendChild(box);
  document.body.classList.add('mp-tf-open');
  clearTfHl();
  if(window.__mpLastLine&&window.__mpLastLine.classList){ window.__mpLastLine.classList.add('mp-hl'); tfHlEl=window.__mpLastLine; }
  box.addEventListener('click',function(e){
    if(e.target.closest('[data-tfclose]')){ box.remove(); document.body.classList.remove('mp-tf-open'); clearTfHl(); return; }
  });
  var sel=box.querySelector('select');
  if(sel) sel.addEventListener('change',function(){ tfSel.src=sel.value; fillTafsir(); });
  fillTafsir();
}
function fillTafsir(){
  var box=tfSel.el; if(!box||!box.parentNode) return;
  var body=box.querySelector('.tfbody'), srcEl=box.querySelector('.src');
  var s=tfSel.s,a=tfSel.a,id=tfSel.src;
  if(id==='ar.muyassar'){
    loadTafsir().then(function(){
      var t=tafsirOf(s,a);
      body.textContent=t||'التفسير غير متاح لهذه الآية.';
      srcEl.textContent='المصدر: التفسير الميسر — مجمع الملك فهد لطباعة المصحف الشريف، عبر QuranEnc';
    }).catch(function(){ body.textContent='تعذّر تحميل التفسير. جرّب تاني.'; });
    return;
  }
  body.textContent='جارٍ التحميل…';
  fetch('https://api.alquran.cloud/v1/ayah/'+(s+1)+':'+(a+1)+'/'+id).then(function(r){ return r.json(); }).then(function(j){
    var t=j&&j.data&&j.data.text;
    body.textContent=t||'التفسير غير متاح.';
    srcEl.textContent='المصدر: api.alquran.cloud — يحتاج إنترنت';
  }).catch(function(){ body.textContent='تعذّر التحميل. تأكد من الإنترنت أو استخدم التفسير الميسر.'; srcEl.textContent=''; });
}

/* ===================== ربط مع التطبيق ===================== */
function parsePop(pop){
  if(!pop||!Q.ready) return null;
  var t=pop.querySelector('.amal-popt'); if(!t) return null;
  var m=(t.textContent||'').match(/^(.*?)\s*·\s*آية\s*([٠-٩0-9]+)/);
  if(!m) return null;
  var s=surahIndexByName(m[1]);
  if(s<0) return null;
  var a=parseInt(en(m[2]),10)-1;
  if(!Q.txt[s]||a<0||a>=Q.txt[s].length) return null;
  return {s:s,a:a};
}
var BK_ICON='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3.5h10V21l-5-3.5L7 21z"/><path d="M9.5 8h5"/></svg>';
function enhancePop(){
  var pops=$$('.amal-pop');
  for(var i=0;i<pops.length;i++){
    var pop=pops[i];
    if(pop.getAttribute('data-mp')==='1') continue;
    pop.setAttribute('data-mp','1');
    var btns=$$('button',pop);
    if(!btns.length) continue;
    var b=elt('button'); b.type='button'; b.setAttribute('data-mpbk','1');
    b.innerHTML=BK_ICON+'إشارة ملوّنة';
    pop.insertBefore(b,btns[btns.length-1]);
  }
}
/* متابعة الآية اللي اتضغط عليها، عشان التفسير يتفتح تحتها */
document.addEventListener('click',function(e){
  var t=e.target; if(!t||!t.closest) return;
  var line=t.closest('.amal-lp');
  if(line&&line.closest('.amal-mushaf')){ window.__mpLastLine=line; window.__mpMode='text'; return; }
  if(t.closest('.amal-mdv')||t.closest('.amal-mdhit')||t.closest('.amal-mdbk')||t.closest('svg[viewBox]')){ window.__mpMode='md'; }
},true);
/* اعتراض «التفسير» عشان يفتح جوه الصفحة */
document.addEventListener('click',function(e){
  var t=e.target; if(!t||!t.closest) return;
  var pop=t.closest('.amal-pop'); if(!pop) return;
  var btn=t.closest('button'); if(!btn) return;
  if(!/^التفسير/.test((btn.textContent||'').trim())) return;
  var sel=parsePop(pop);
  if(!sel) return;
  e.preventDefault(); e.stopPropagation();
  openInlineTafsir(sel.s,sel.a);
},true);
/* زر الإشارة جوه قائمة الآية */
document.addEventListener('click',function(e){
  var t=e.target; if(!t||!t.closest) return;
  var b=t.closest('[data-mpbk]'); if(!b) return;
  var pop=b.closest('.amal-pop'); var sel=parsePop(pop);
  e.preventDefault(); e.stopPropagation();
  if(!sel){ toast('مش عارف أحدد الآية، جرّب تاني'); return; }
  openPick(sel.s,sel.a);
},true);

/* ===================== مفضلة الأذكار ===================== */
function favs(){ var l=store(K_FAV,[]); return Array.isArray(l)?l:[]; }
function saveFavs(l){ save(K_FAV,l); }
function favKey(sec,txt){ return sec+'|'+norm(txt).slice(0,120); }
function isFav(k){ var l=favs(); for(var i=0;i<l.length;i++) if(l[i].k===k) return true; return false; }
function toggleFav(k,sec,txt){
  var l=favs(), found=-1;
  for(var i=0;i<l.length;i++) if(l[i].k===k){ found=i; break; }
  if(found>=0){ l.splice(found,1); saveFavs(l); toast('اتشالت من المفضلة'); }
  else{ l.push({k:k,sec:sec,t:txt.slice(0,160),ts:Date.now()}); saveFavs(l); toast('اتضافت للمفضلة'); }
  return found<0;
}
var HEART='<svg viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.3-7-9.2A3.9 3.9 0 0112 8a3.9 3.9 0 017 2.8C19 15.7 12 20 12 20z"/></svg>';
function enhanceAdhkar(){
  var pad=$('.amal-pad'); if(!pad) return;
  /* شاشة أنواع الأذكار: شريط المفضلة */
  var akg=$('.amal-akg',pad);
  if(akg&&!$('#mp-favstrip',pad)){
    var l=favs();
    if(l.length){
      var wrap=elt('div'); wrap.id='mp-favstrip';
      var h='<div class="mp-cnt"><b>المفضلة</b><i>'+ar(l.length)+'</i></div><div class="mp-favlist">';
      l.slice().sort(function(x,y){ return (y.ts||0)-(x.ts||0) }).slice(0,8).forEach(function(f){
        h+='<button type="button" class="mp-favcard" data-favgo="'+encodeURIComponent(f.k)+'"><b>'+esc(f.sec)+'</b><i>'+esc(f.t.slice(0,60))+'</i><small>اضغط للفتح</small></button>';
      });
      h+='</div>';
      wrap.innerHTML=h;
      akg.parentNode.insertBefore(wrap,akg);
    }
  }
  /* بطاقات الذكر: قلب لكل ذكر */
  var cards=$$('.amal-dua',pad).filter(function(c){ return c.querySelector('.amal-dtap'); });
  if(!cards.length) return;
  var h3=$('h3.amal-h',pad);
  var secName=h3?h3.textContent.trim():'الأذكار';
  cards.forEach(function(c){
    if(c.getAttribute('data-mpfav')==='1') return;
    c.setAttribute('data-mpfav','1');
    var p=c.querySelector('p'); if(!p) return;
    var txt=p.textContent||'';
    var k=favKey(secName,txt);
    if(c.style.position!=='relative'&&getComputedStyle(c).position==='static') c.style.position='relative';
    var b=elt('button','mp-fav'+(isFav(k)?' on':'')); b.type='button'; b.setAttribute('aria-label','مفضلة');
    b.innerHTML=HEART;
    b.style.position='absolute'; b.style.top='2px'; b.style.insetInlineEnd='4px';
    b.addEventListener('click',function(ev){
      ev.preventDefault(); ev.stopPropagation();
      var on=toggleFav(k,secName,txt);
      b.classList.toggle('on',on);
      var strip=$('#mp-favstrip'); if(strip) strip.remove();
      enhanceAdhkar();
    });
    c.appendChild(b);
  });
}
function goToFav(k){
  var l=favs(), f=null;
  for(var i=0;i<l.length;i++) if(l[i].k===k) f=l[i];
  if(!f) return;
  var cat=$$('.amal-akc').filter(function(b){ return norm(b.textContent)===norm(f.sec); })[0];
  if(!cat){ toast('القسم مش موجود'); return; }
  cat.click();
  setTimeout(function(){
    var cards=$$('.amal-dua').filter(function(c){ return c.querySelector('.amal-dtap'); });
    var target=null;
    for(var i=0;i<cards.length;i++){ var p=cards[i].querySelector('p'); if(p&&norm(p.textContent).slice(0,120)===k.split('|')[1]){ target=cards[i]; break; } }
    if(target){
      target.scrollIntoView({behavior:'smooth',block:'center'});
      target.style.transition='box-shadow .3s'; target.style.boxShadow='0 0 0 2px var(--amal-gold,#c39a3c)';
      setTimeout(function(){ target.style.boxShadow=''; },2200);
    }
  },900);
}

/* ===================== كروت الرئيسية ===================== */
var TILES=[
 {id:'mp-tile-bk',label:'إشاراتي',g:'g2',icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5h10V21l-5-3.5L7 21z"/><path d="M9.5 8h5"/></svg>',act:function(){ openUI('bk'); }},
 {id:'mp-tile-sr',label:'بحث',g:'g4',icon:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',act:function(){ openUI('search'); }},
];
function ensureTiles(){
  var host=document.getElementById('mp-h2-body');
  if(!host||!document.body.classList.contains('mp-p2')) return;
  var first=host.querySelector('.amal-tile'); if(!first) return;
  var grid=first.parentElement; if(!grid) return;
  TILES.forEach(function(t){
    var ex=document.getElementById(t.id);
    if(!ex){
      var b=elt('button','amal-tile '+t.g); b.type='button'; b.id=t.id;
      b.innerHTML='<i>'+t.icon+'</i><span>'+t.label+'</span>';
      b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); t.act(); },true);
      grid.appendChild(b);
      ex=b;
    }
    if(t.id==='mp-tile-bk'){
      var n=bks().length;
      var badge=ex.querySelector('em.mp-badge');
      if(n>0){
        if(!badge){ badge=elt('em','mp-badge'); badge.style.cssText='position:absolute;top:6px;inset-inline-end:8px;font-style:normal;font-size:9.5px;font-weight:800;color:#fff;background:var(--amal-gold,#c39a3c);border-radius:8px;padding:1px 6px;line-height:1.5'; ex.style.position='relative'; ex.appendChild(badge); }
        badge.textContent=ar(n);
      }else if(badge) badge.remove();
    }
  });
}
/* ===================== بداية الثلث الأخير ونص الليل ===================== */
function prayerCacheToday(){
  try{
    var now=new Date(), today=String(now.getDate()), ym=now.getFullYear()+'-'+pad2(now.getMonth()+1);
    var fallback=null, nextFallback=null;
    for(var i=0;i<localStorage.length;i++){
      var k=localStorage.key(i); if(k.indexOf('amal.cal.v1:')!==0) continue;
      var j=null; try{ j=JSON.parse(localStorage.getItem(k)||'{}'); }catch(e){ continue; }
      if(!j) continue;
      if(j[today]&&j[today].Fajr&&j[today].Maghrib){
        var nx=j[String(now.getDate()+1)]||j[String(now.getDate()+1)+'']||null;
        if(k.slice(-7)===ym) return {today:j[today], next:nx};
        fallback={today:j[today], next:nx};
      }
    }
    return fallback;
  }catch(e){ return null; }
}
function hhmm(t){
  if(!t) return 0;
  var p=String(t).split(':'); return (+p[0])*60+(+p[1]||0);
}
function thirdTimes(){
  var c=prayerCacheToday(); if(!c) return null;
  var mg=hhmm(c.today.Maghrib), fj=hhmm(c.today.Fajr);
  var fjNext = c.next && c.next.Fajr ? hhmm(c.next.Fajr) : fj;
  var night = (fjNext + 1440) - mg;      /* من المغرب لفجر بكرة */
  if(!(night>0)) night = (fj + 1440) - mg;
  if(!(night>0)) return null;
  var mid = mg + night/2;
  var third = mg + (night*2)/3;
  return {mid:Math.round(mid)%1440, third:Math.round(third)%1440};
}
function prayerCardEl(){
  var a=document.querySelector('.amal-pt1')||document.querySelector('[class*="amal-pt1"]');
  if(!a) return null;
  var cur=a;
  for(var i=0;i<4&&cur.parentElement;i++){
    cur=cur.parentElement;
    if(cur.querySelectorAll('[class*="amal-pt1"]').length>=4) return cur;
  }
  return a.parentElement||null;
}
function thirdInner(t,green){
  var lab=green?'#5f7a72':'var(--amal-mute,#8a7a66)';
  var v1=green?'#017338':'var(--amal-gold,#a87f2a)';
  var v2=green?'#017338':'var(--amal-mid,#8a6a3a)';
  return '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;line-height:1.4">'
   +'<span style="font-size:10.5px;font-weight:700;color:'+lab+';white-space:nowrap">بداية الثلث الأخير'
   +'<b style="font-size:12px;font-weight:800;color:'+v1+';margin-inline-start:4px">'+hm(t.third)+'</b></span>'
   +'<span style="font-size:10px;font-weight:700;color:'+lab+';white-space:nowrap;opacity:.9">نص الليل'
   +'<b style="font-size:11px;font-weight:800;color:'+v2+';margin-inline-start:3px">'+hm(t.mid)+'</b></span>'
   +'</div>';
}
function ensureThirdCard(){
  var host=document.getElementById('mp-h2-body');
  if(!host||!document.body.classList.contains('mp-p2')) return;
  var row=host.querySelector('.amal-prow'); if(!row||!row.parentNode) return;
  var t=thirdTimes();
  var ex=document.getElementById('mp-third');
  if(!t){ if(ex) ex.remove(); return; }
  var sig=t.mid+'-'+t.third+'-'+todayISO();
  if(ex&&ex.getAttribute('data-sig')===sig) return;
  if(!ex){
    ex=elt('div'); ex.id='mp-third';
    ex.style.cssText='margin:10px 0 0;background:var(--amal-paper,#fffaf0);border:1px solid var(--amal-soft,#e8dfd1);border-radius:13px;padding:8px 13px;box-shadow:0 4px 12px #00000008';
    row.parentNode.insertBefore(ex,row.nextSibling);
  }
  ex.setAttribute('data-sig',sig);
  ex.innerHTML=thirdInner(t,true);
}
/* صف الشكل في الإعدادات */
function ensureSettingsRow(){
  var pset=$('.amal-pset'); if(!pset) return;
  if($('#mp-theme-row',pset)) return;
  var anchor=null;
  var hs=$$('h3.amal-h',pset);
  for(var i=0;i<hs.length;i++){ if(/شكل صفحة المواقيت/.test(hs[i].textContent)){ anchor=hs[i]; break; } }
  var wrap=elt('div'); wrap.id='mp-theme-row';
  wrap.innerHTML='<h3 class="amal-h">شكل التطبيق</h3><div class="mp-themerow">'
   +'<button type="button" data-theme="brown" class="'+(theme.cur==='brown'?'on':'')+'"><i style="background:linear-gradient(135deg,#4a2614 50%,#c39a3c 50%)"></i>بني وذهبي</button>'
   +'<button type="button" data-theme="teal" class="'+(theme.cur==='teal'?'on':'')+'"><i style="background:linear-gradient(135deg,#2f7d6b 50%,#8fd0bd 50%)"></i>أخضر مائي</button>'
   +'</div><p class="mp-note" style="margin-top:-4px">الشكل بيتغيّر في كل التطبيق، وممكن تقلب بينهم بسحب يمين أو شمال في الرئيسية.</p>';
  if(anchor&&anchor.parentNode) anchor.parentNode.insertBefore(wrap,anchor);
  else pset.appendChild(wrap);
}

/* ===================== فتح المصحف على صفحة ===================== */
function openMadinah(page){
  page=Math.max(1,Math.min(604,page||1));
  try{ localStorage.setItem('amal.madinah.v1',String(page)); }catch(e){}
  closeUI();
  var home=$$('button').filter(function(b){ return b.textContent.trim()==='الرئيسية'; })[0];
  if(home){ try{ home.click(); }catch(e){} }
  setTimeout(function(){
    var t=$$('.amal-tile').filter(function(x){ return x.textContent.trim().indexOf('مصحف المدينة')===0; })[0];
    if(t) t.click(); else toast('افتح «مصحف المدينة» من الرئيسية');
  },360);
}

/* ===================== أحداث عامة ===================== */
document.addEventListener('click',function(e){
  var t=e.target; if(!t||!t.closest) return;
  if(t.closest('#mp-x')){ closeUI(); return; }
  if(t.closest('#mp-back')){ if(UI.view==='verse') show('bk'); else closeUI(); return; }
  var row=t.closest('[data-bk]');
  if(row){ var p=row.getAttribute('data-bk').split(':'); openVerse(+p[0],+p[1]); return; }
  var vr=t.closest('[data-verse]');
  if(vr){ var q=vr.getAttribute('data-verse').split(':'); openVerse(+q[0],+q[1]); return; }
  var sb=t.closest('[data-sura]');
  if(sb){ var s=+sb.getAttribute('data-sura'); openMadinah(pageOf(s,0)); return; }
  var op=t.closest('[data-open-page]');
  if(op){ openMadinah(+op.getAttribute('data-open-page')); return; }
  var pk=t.closest('[data-pick]');
  if(pk){ var z=pk.getAttribute('data-pick').split(':'); openPick(+z[0],+z[1]); return; }
  var db=t.closest('[data-delbk]');
  if(db){ var d=db.getAttribute('data-delbk').split(':'); delBk(+d[0],+d[1]); toast('اتشالت الإشارة'); if(UI.view==='bk') renderBk(); if(UI.view==='verse') renderVerse(); return; }
  var tb=t.closest('[data-tab]');
  if(tb){ UI.bkTab=tb.getAttribute('data-tab'); renderBk(); return; }
  var th=t.closest('[data-theme]');
  if(th){ setTheme(th.getAttribute('data-theme')); $$('.mp-themerow button').forEach(function(b){ b.classList.toggle('on',b.getAttribute('data-theme')===theme.cur); }); return; }
  var fg=t.closest('[data-favgo]');
  if(fg){ goToFav(decodeURIComponent(fg.getAttribute('data-favgo'))); return; }
  if(t.closest('[data-kp-p2]')){ if(window.__mp1h2) window.__mp1h2.show(true); return; }
  if(t.closest('[data-kp-done]')){ markPortion(); return; }
  if(t.closest('[data-kp-reset]')){ if(confirm('إعادة ضبط خطة الختمة؟')){ try{ localStorage.removeItem(K_PLAN); }catch(err){} renderPlan(); } return; }
  if(t.closest('[data-kp-start]')){
    var days=UI.kdays||0;
    var inp=document.getElementById('mp-kp-daysin');
    if(inp&&inp.value) days=parseInt(en(inp.value),10);
    if(!days) days=30;
    days=Math.max(3,Math.min(240,days));
    startPlan(days);
    return;
  }
  var dy=t.closest('[data-kp-days]');
  if(dy){ UI.kdays=+dy.getAttribute('data-kp-days'); $$('#mp-kp-days button').forEach(function(b){ b.classList.toggle('on',b===dy); }); var out=document.getElementById('mp-kp-out'); if(out) out.textContent='الورد اليومي: '+ar(Math.ceil(TOTAL_PAGES/UI.kdays))+' صفحة'; return; }
  if(t.closest('[data-kp-rem]')){ var pp=plan(); if(pp){ pp.rem.on=!pp.rem.on; savePlan(pp); renderPlan(); } return; }
  var rm=t.closest('[data-kp-remtime]');
  if(rm){ var p2=plan(); if(p2){ p2.rem.time=+rm.getAttribute('data-kp-remtime'); savePlan(p2); renderPlan(); } return; }
  var dy=t.closest('[data-days]');
  if(dy){ UI.days=+dy.getAttribute('data-days'); $$('#mp-days button').forEach(function(b){ b.classList.toggle('on',b===dy); }); var out=document.getElementById('mp-dailyout'); if(out) out.textContent='الورد اليومي: '+ar(Math.ceil(TOTAL_PAGES/UI.days))+' صفحة'; return; }
  var rt=t.closest('[data-rem-toggle]');
  if(rt){ var pp=plan(); if(pp){ pp.rem.on=!pp.rem.on; savePlan(pp); renderPlan(); } return; }
  var rm=t.closest('[data-rem]');
  if(rm){ var p2=plan(); if(p2){ p2.rem.time=+rm.getAttribute('data-rem'); savePlan(p2); renderPlan(); } return; }
},false);
document.addEventListener('input',function(e){
  var t=e.target; if(!t) return;
  if(t.id==='mp-kp-daysin'){ var d=parseInt(en(t.value),10); var out=document.getElementById('mp-kp-out'); if(out) out.textContent='الورد اليومي: '+(d>=3&&d<=240?ar(Math.ceil(TOTAL_PAGES/d)):'—')+' صفحة'; }
},false);
function startPlan(days){
  var daily=Math.ceil(TOTAL_PAGES/days);
  var p={days:days,daily:daily,start:todayISO(),log:{},rem:{on:true,time:1260},created:Date.now()};
  savePlan(p); renderPlan(); toast('بدأت خطة '+ar(days)+' يوم');
}
function markPortion(){
  var p=plan(); if(!p) return;
  var today=todayISO(), cur=p.log[today]||0;
  if(cur>=p.daily) return;
  p.log[today]=p.daily;
  savePlan(p); renderPlan(); toast('تمّ ورد النهاردة');
}
/* رجوع */
(function(){
  var prev=window.__dorriBack;
  window.__dorriBack=function(){
    if(UI.open){
      if(UI.view==='verse'){ show('bk'); return '1'; }
      closeUI(); return '1';
    }
    return prev?prev():'0';
  };
})();
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){
    var m=mpEl();
    if(m&&m.classList.contains('on')){ if(UI.view==='verse') show('bk'); else closeUI(); }
  }
});
/* سحب يمين/شمال في الرئيسية لتغيير الشكل */
(function(){
  var sx=0,sy=0,st=0,active=false,lastTouch=0;
  function canStart(t){
    if(UI.open) return false;
    if(!document.querySelector('.amal-tile')) return false;
    if(document.querySelector('.amal-menu')) return false;
    if(t&&t.closest&&(t.closest('.amal-tile')||t.closest('.amal-menu')||t.closest('input')||t.closest('.mp-tf'))) return false;
    return true;
  }
  function begin(x,y,t){ if(!canStart(t)) return; sx=x; sy=y; st=Date.now(); active=true; }
  var lastToggle=0;
  function toggleTheme(){
    var now=Date.now();
    if(now-lastToggle<700) return;
    lastToggle=now;
    setTheme(theme.cur==='teal'?'brown':'teal');
    $$('.mp-themerow button').forEach(function(b){ b.classList.toggle('on',b.getAttribute('data-theme')===theme.cur); });
  }
  function finish(x,y){
    if(!active) return; active=false;
    var dx=x-sx, dy=y-sy;
    if(Math.abs(dx)>70&&Math.abs(dy)<60&&(Date.now()-st)<2500) toggleTheme();
  }
  document.addEventListener('touchstart',function(e){
    if(!e.touches||e.touches.length!==1) return;
    lastTouch=Date.now();
    begin(e.touches[0].clientX,e.touches[0].clientY,e.target);
  },{passive:true});
  document.addEventListener('touchend',function(e){
    if(!active) return;
    lastTouch=Date.now();
    var t=e.changedTouches&&e.changedTouches[0]; if(!t) return;
    finish(t.clientX,t.clientY);
  },{passive:true});
  document.addEventListener('pointerdown',function(e){
    if(e.pointerType&&e.pointerType!=='mouse') return;
    begin(e.clientX,e.clientY,e.target);
  },true);
  document.addEventListener('pointerup',function(e){
    if(e.pointerType&&e.pointerType!=='mouse') return;
    finish(e.clientX,e.clientY);
  },true);
  document.addEventListener('mousedown',function(e){ begin(e.clientX,e.clientY,e.target); },true);
  document.addEventListener('mouseup',function(e){ finish(e.clientX,e.clientY); },true);
})();

/* ===================== تشغيل ===================== */
var scanT=null;
function scan(){
  try{ if(theme.cur==='teal'&&!theme.paused){ remapInline(document.body); remapSvg(document.body); } }catch(e){}
  try{ enhancePop(); }catch(e){}
  try{ enhanceAdhkar(); }catch(e){}
  try{ ensureTiles(); }catch(e){}
  try{ mountKhatmaPlan(); }catch(e){}
  try{ ensureThirdCard(); }catch(e){}
  try{ mountH2(); window.__h2mounted=!!document.getElementById('mp-h2'); }catch(e){ window.__h2err=String(e&&e.message||e); }
  try{ ensureSettingsRow(); }catch(e){}
}
function scheduleScan(){
  clearTimeout(scanT);
  scanT=setTimeout(scan,260);
}
function boot(){
  injectShell();
  initTheme();
  loadQ().then(function(){ scheduleScan(); }).catch(function(){});
  loadTafsir().catch(function(){});
  if(window.MutationObserver){
    var obs=new MutationObserver(function(muts){
      for(var i=0;i<muts.length;i++){
        var m=muts[i];
        var t=m.target;
        if(t&&t.id&&String(t.id).indexOf('mp-')===0) continue;
        if(t&&t.closest&&t.closest('#mp,#mp-pick,#mp-toast')) continue;
        scheduleScan(); return;
      }
    });
    obs.observe(document.body,{childList:true,subtree:true});
  }
  window.__mpScan=scheduleScan;
  scheduleScan();
  setTimeout(scan,900); setTimeout(scan,2200); setTimeout(scan,4500);
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
window.__mp1={open:openUI,theme:setTheme,bk:bks,plan:plan};
/* ===================== الرئيسية التانية (خضرا فاتحة) ===================== */
var K_H2='dorri.mp.home.v1';
var P2_KEYS=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'];
var P2_NAMES=['الفجر','الشروق','الظهر','العصر','المغرب','العشاء'];
var P2_SURAHS=[{n:'الملك',p:562},{n:'الواقعة',p:535},{n:'الدخان',p:496},{n:'يس',p:440},{n:'الكهف',p:293},{n:'البقرة',p:2}];
var P2_AYAT=[[2,255],[18,10],[36,82],[67,1],[56,96],[44,3],[59,22],[39,53],[13,28],[65,3],[3,159],[94,5]];
var P2_DUAS=[{"t": "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ", "s": "الترمذي، 5/ 466، برقم 3391، وانظر: صحيح الترمذي 3/142."}, {"t": "حَسْبِيَ اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ عَلَيهِ تَوَكَّلتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ", "s": "أخرجه ابن السني، برقم 71 مرفوعاً، وأبو داود موقوفاً، 4/ 321، برقم 5081، وصحّح إسناده شعيب وعبدالقادر الأرناؤوط. انظر: زاد المعاد 2/376."}, {"t": "اللَّهُمَّ عَالِمَ الغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطانِ وَشَرَكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءاً، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ", "s": "الترمذي، برقم 3392، وأبو داود، برقم 5067،. وانظر: صحيح الترمذي، 3/142."}, {"t": "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغيثُ أَصْلِحْ لِي شَأْنِيَ كُلَّهُ وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ", "s": "الحاكم وصححه، ووافقه الذهبي، 1/545، وانظر: صحيح الترغيب والترهيب، 1/273."}, {"t": "أَصْبَحْنا عَلَى فِطْرَةِ الْإِسْلاَمِ، وَعَلَى كَلِمَةِ الْإِخْلاَصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشرِكِينَ", "s": "أحمد، 3/ 406، و407، برقم 15360، ورقم 15563، وابن السني في عمل اليوم والليلة، برقم 34، وانظر: صحيح الجامع، 4/209."}, {"t": "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً، وَرِزْقاً طَيِّباً، وَعَمَلاً مُتَقَبَّلاً", "s": "أخرجه ابن السني في ((عمل اليوم والليلة)) برقم (54)، وابن ماجة برقم (925)، وحسن إسناده عبدالقادر وشعيب الأرناؤوط، في تحقيق ((زاد المعاد)) (2/375)."}, {"t": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ", "s": "مسلم، 4/ 2090، برقم 2726."}, {"t": "لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ", "s": "رواه البخاري (٦٣٨٤) عن أبي موسى الأشعري رضي الله عنه. المصدر: sunnah.com/bukhari:6384"}, {"t": "لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", "s": "رواه مسلم (٢٦٩١) عن أبي هريرة رضي الله عنه. المصدر: sunnah.com/muslim:2691"}, {"t": "أمسينا على فطرة الإسلام، وَعَلَى كَلِمَةِ الْإِخْلاَصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشرِكِينَ", "s": "أحمد، 3/ 406، و407، برقم 15360، ورقم 15563، وابن السني في عمل اليوم والليلة، برقم 34، وانظر: صحيح الجامع، 4/209."}];
var h2={el:null,timer:null,quran:null,ayah:null,built:false};

function h2CSS(){
  if(document.getElementById('mp-h2css')) return;
  var st=document.createElement('style'); st.id='mp-h2css';
  st.textContent=''
   +'body.mp-p2 .amal-top{background:linear-gradient(180deg,#eaf9f4 0%,#d9f4ea 100%)!important;color:#017338!important;box-shadow:0 1px 0 #ccf0e4!important}'
   +'body.mp-p2 .amal-top .amal-logo{color:#017338!important}'
   +'body.mp-p2 .amal-top .amal-badge{background:#ffffff!important;color:#017338!important;box-shadow:0 2px 8px #0173381f!important}'
   +'body.mp-p2 .amal-top .amal-sub,body.mp-p2 .amal-top small{color:#5f7a72!important}'
   +'body.mp-p2 .amal-top *{text-shadow:none!important}'
   +'body.mp-p2 .amal-nav{background:#fbfdfc!important;border-top:1px solid #d3f3e8!important;box-shadow:0 -6px 18px #0173380d!important}'
   +'body.mp-p2 .amal-nav button,body.mp-p2 .amal-nav a{color:#8fb3a6!important}'
   +'body.mp-p2 .amal-nav button.on,body.mp-p2 .amal-nav button[aria-current],body.mp-p2 .amal-nav a.on{color:#017338!important}'
   +'#mp-h2{position:absolute;inset:0;display:none;overflow-y:auto;-webkit-overflow-scrolling:touch;'
   +'--amal-paper:#ffffff;--amal-cream:#eefaf5;--amal-soft:#ccf0e4;--amal-green:#017338;--amal-deep:#006f30;--amal-mid:#3f7a68;--amal-gold:#0b6b3a;--amal-ink:#0b3a29;--amal-mute:#6f8f84;'
   +'background:linear-gradient(180deg,#e8f7f2 0%,#dff5ee 45%,#d0f1e6 100%);padding:16px 14px 96px;'
   +'font-family:inherit;color:#0b3a29;box-sizing:border-box}'
   +'#mp-h2 *{box-sizing:border-box}'
   +'#mp-h2 .h2c{background:#fff;border:1px solid #ccf0e4;border-radius:22px;box-shadow:0 8px 22px #0173380f}'
   +'#mp-h2 .h2t{font-size:12.5px;font-weight:800;color:#5f7a72;margin:16px 4px 8px;display:flex;align-items:center;gap:6px}'
   +'#mp-h2 .h2chip{border:1px solid #d3f3e8;background:#f4fcf8;border-radius:13px;padding:6px 2px;text-align:center;flex:1;min-width:0}'
   +'#mp-h2 .h2chip.on{background:#017338;border-color:#017338;box-shadow:0 6px 14px #01733833}'
   +'#mp-h2 .h2chip b{display:block;font-size:9.5px;font-weight:700;color:#5f7a72;white-space:nowrap}'
   +'#mp-h2 .h2chip.on b{color:#d8f2e6}'
   +'#mp-h2 .h2chip i{display:block;font-style:normal;font-size:11px;font-weight:800;color:#0b3a29;margin-top:3px;direction:ltr;unicode-bidi:isolate}'
   +'#mp-h2 .h2chip.on i{color:#fff}'
   +'#mp-h2 .h2cir{display:grid;grid-template-columns:repeat(6,1fr);gap:7px;padding:2px 0 4px}'
   +'#mp-h2 .h2cir button{width:100%;aspect-ratio:1/1;border-radius:50%;border:0;font-family:inherit;font-size:9.8px;font-weight:800;color:#0b3a29;line-height:1.1;'
   +'background:linear-gradient(150deg,#7dc4ab 0%,#92cfb4 55%,#b1dbc7 100%);box-shadow:0 6px 14px #0173381f,inset 0 0 0 2px #ffffff88}'
   +'#mp-h2 .h2cir button:active{transform:scale(.96)}';
  document.head.appendChild(st);
}

function h2Times(){
  var c=prayerCacheToday(); if(!c) return null;
  var out=[];
  for(var i=0;i<P2_KEYS.length;i++){
    var v=c.today[P2_KEYS[i]]; if(!v) continue;
    out.push({name:P2_NAMES[i],key:P2_KEYS[i],min:hhmm(v),txt:v});
  }
  return out.length?out:null;
}
function h2Next(){
  var t=h2Times(); if(!t) return null;
  var now=new Date(), cur=now.getHours()*60+now.getMinutes()+now.getSeconds()/60;
  for(var i=0;i<t.length;i++){
    if(t[i].key==='Sunrise') continue;
    if(t[i].min>cur) return {i:i,name:t[i].name,txt:t[i].txt,left:Math.round((t[i].min-cur)*60)};
  }
  var f=t[0];
  return {i:0,name:f.name,txt:f.txt,left:Math.round(((f.min+1440)-cur)*60),tomorrow:true};
}
function h2t(txt){ return ar(String(txt||'').replace(/^0/,'')); }
function h2Clock(sec){
  sec=Math.max(0,Math.round(sec));
  var h=Math.floor(sec/3600), m=Math.floor((sec%3600)/60), s=sec%60;
  return ar(h)+':'+ar(pad2(m))+':'+ar(pad2(s));
}
function h2DateLine(){
  try{
    var f=new Intl.DateTimeFormat('ar-EG-u-nu-arab',{weekday:'long',day:'numeric',month:'long'});
    var g=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-arab',{day:'numeric',month:'long',year:'numeric'});
    return f.format(new Date())+' · '+g.format(new Date())+' هـ';
  }catch(e){ return ''; }
}
function h2HTML(){
  return '<div id="mp-h2-body"></div>';
}
function h2Clone(){
  var body=document.getElementById('mp-h2-body'); if(!body) return;
  var pad=document.querySelector('.amal-pad');
  if(!pad){ body.innerHTML='<div style="padding:20px;text-align:center;color:#5f7a72">جارٍ التحميل…</div>'; return; }
  body.innerHTML=pad.innerHTML;
  var ids=body.querySelectorAll('[id]');
  for(var i=0;i<ids.length;i++) ids[i].removeAttribute('id');
  try{ ensureThirdCard(); }catch(e){}
  try{ renderPlan(); }catch(e){}
  try{ ensureTiles(); }catch(e){}
}
function h2Path(el,root){
  var p=[]; while(el&&el!==root&&el.parentNode){ p.unshift([].indexOf.call(el.parentNode.children,el)); el=el.parentNode; }
  return p;
}
function h2Follow(root,path){
  var el=root;
  for(var i=0;i<path.length&&el;i++){ el=el.children[path[i]]; }
  return el;
}

function h2AyahLoad(){
  var day=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/86400000);
  var pick=P2_AYAT[day%P2_AYAT.length];
  function paint(q){
    try{
      var s=q.s[pick[0]-1]; var txt=s.a[pick[1]-1];
      var el=document.getElementById('mp-h2-ayah'); if(el) el.textContent=txt;
      var rf=document.getElementById('mp-h2-ayref'); if(rf) rf.textContent='سورة '+s.name.replace(/^ٱل/,'ال')+' · آية '+ar(pick[1]);
    }catch(e){}
  }
  if(h2.quran){ paint(h2.quran); return; }
  if(h2.ayah) return;
  h2.ayah=fetch('assets/quran-text.json').then(function(r){ return r.json(); }).then(function(j){ h2.quran=j; h2.ayah=null; paint(j); }).catch(function(){ h2.ayah=null; });
}
function h2Tick(){
  var nx=h2Next(); var el=document.getElementById('mp-h2-cd');
  if(el&&nx) el.textContent=h2Clock(nx.left);
}
function h2Build(){
  var el=h2.el; if(!el) return;
  el.innerHTML=h2HTML();
  h2Clone();
  el.onclick=function(e){
    var body=document.getElementById('mp-h2-body'); if(!body||!body.contains(e.target)) return;
    var pad=document.querySelector('.amal-pad'); if(!pad) return;
    var tgt=h2Follow(pad,h2Path(e.target,body));
    if(tgt&&tgt!==pad){ e.preventDefault(); e.stopPropagation(); try{ tgt.click(); }catch(err){} }
  };
  h2AyahLoad();
  if(!h2.timer) h2.timer=setInterval(function(){ if(h2Active()) h2Tick(); },1000);
}
function h2OpenSurah(name,page){
  try{
    var nav=[].slice.call(document.querySelectorAll('.amal-nav button,.amal-nav a')).filter(function(x){ return /المصحف/.test(x.textContent||''); })[0];
    if(nav) nav.click(); else if(window.__dorriSetView) window.__dorriSetView('mushaf');
    setTimeout(function(){
      var rows=[].slice.call(document.querySelectorAll('[class*="amal-mrow"],[class*="amal-srow"],.amal-list button'));
      for(var i=0;i<rows.length;i++){ if((rows[i].textContent||'').indexOf(name)>=0){ rows[i].click(); return; } }
    },700);
  }catch(e){}
}
function hidePrayerNote(){
  var ns=document.querySelectorAll('.pt-note, .amal-pad small, .amal-pad p');
  for(var i=0;i<ns.length;i++){
    var t=ns[i].textContent||'';
    if(t.indexOf('aladhan')>=0||t.indexOf('مواقيت تقريبية')>=0){ ns[i].style.display='none'; ns[i].setAttribute('data-mp-hid','1'); }
  }
}
function h2Active(){ return document.body.classList.contains('mp-p2'); }
function showH2(on,silent){
  h2CSS();
  if(!h2.el) return;
  if(on){
    if(!h2.el.parentNode){ var m=document.querySelector('.amal-main'); if(!m) return; m.appendChild(h2.el); }
    if(window.__dorriView&&window.__dorriView!=='home'){
      var hb=[].slice.call(document.querySelectorAll('.amal-nav button,.amal-nav a')).filter(function(x){ return /الرئيسية/.test(x.textContent||''); })[0];
      if(hb){ hb.click(); setTimeout(function(){ try{ h2Build(); }catch(e){} },420); }
    }
    h2.el.style.display='block'; document.body.classList.add('mp-p2');
    var sc=document.querySelector('.amal-scroll'); if(sc) sc.style.display='none';
    if(!h2.built){ h2.built=true; }
    h2Build();
    if(!silent) save(K_H2,'2');
  }else{
    h2.el.style.display='none'; document.body.classList.remove('mp-p2');
    var sc2=document.querySelector('.amal-scroll'); if(sc2) sc2.style.display='';
    if(!silent) save(K_H2,'1');
  }
}

function mountH2(){
  h2CSS();
  var m=document.querySelector('.amal-main');
  if(!m){ if(!h2.retry){ h2.retry=setInterval(function(){ if(document.querySelector('.amal-main')){ clearInterval(h2.retry); h2.retry=null; try{ mountH2(); }catch(e){} } },500); } return; }
  m.style.position='relative';
  if(!h2.el){ h2.el=elt('div'); h2.el.id='mp-h2'; }
  if(!h2.el.parentNode) m.appendChild(h2.el);
  /* سحب يمين/شمال بين الصفحتين */
  if(!h2.bound){
    h2.bound=true;
    var sx=0,sy=0,tr=false;
    document.addEventListener('touchstart',function(e){
      if(e.touches.length!==1) return;
      if(window.__dorriView&&window.__dorriView!=='home') return;
      sx=e.touches[0].clientX; sy=e.touches[0].clientY; tr=true;
    },{passive:true});
    document.addEventListener('touchend',function(e){
      if(!tr) return; tr=false;
      if(window.__dorriView&&window.__dorriView!=='home') return;
      var t=e.changedTouches[0], dx=t.clientX-sx, dy=t.clientY-sy;
      if(Math.abs(dx)<55||Math.abs(dy)>70) return;
      if(!h2Active()&&dx<0) showH2(true);
      else if(h2Active()&&dx>0) showH2(false);
    },{passive:true});
  }
  /* رجّع آخر صفحة */
  var want=store(K_H2,'1');
  if(want==='2'){ if(!window.__dorriView||window.__dorriView==='home') showH2(true,true); }
  setInterval(function(){
    var m2=document.querySelector('.amal-main'); if(!m2) return;
    if(h2.el&&!h2.el.parentNode){ m2.style.position='relative'; m2.appendChild(h2.el); if(h2Active()) h2.el.style.display='block'; }
    if(h2Active()){
      var sc=document.querySelector('.amal-scroll'); if(sc&&sc.style.display!=='none') sc.style.display='none';
    }
    /* ملاحظة المواقيت سايبينها زي الأصل في الصفحة الأولى */
  },1200);
}
window.__mp1h2={show:showH2,mount:mountH2,build:h2Build,active:h2Active,html:h2HTML};

})();
