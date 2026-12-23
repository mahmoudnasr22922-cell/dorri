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
   +'<p class="mp-vq" style="font-size:16px;max-height:18vh;overflow:auto;margin:0 0 12px">'+esc(Q.ready?Q.txt[s][a]:'')+'</p>'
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
  var pads=document.querySelectorAll('.amal-pad');
  for(var i=0;i<pads.length;i++){
    var t=pads[i].textContent||'';
    if(t.indexOf('ختمة العيلة')>=0) return pads[i];
  }
  return null;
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
function planHTML(){
  var p=plan();
  var virtual=!p;
  if(!p) p={days:30,daily:Math.ceil(TOTAL_PAGES/30),log:{},start:todayISO(),rem:{on:true,time:1200},_virtual:1};
  var pages=planPages(p), pct=Math.min(100,Math.round(pages/TOTAL_PAGES*100));
  var left=Math.max(0,Math.ceil((TOTAL_PAGES-pages)/p.daily));
  var today=todayISO();
  var started=new Date(p.start+'T00:00:00');
  var dayNo=Math.max(1,Math.min(p.days,Math.round((new Date(today+'T00:00:00')-started)/86400000)+1));
  var todayPages=p.log[today]||0, done=todayPages>=p.daily;
  var streak=kpStreak(p);
  var week=kpWeek();
  var KH_BG='background:linear-gradient(180deg,rgba(1,115,56,.45) 0%,rgba(125,196,171,.30) 30%,rgba(145,195,171,.18) 56%,rgba(209,227,217,.74) 100%),url("assets/mosque-khatma.jpg") center/cover no-repeat #85c1ad;';
  var h='';
  /* الكارت الكبير */
  h+='<div style="position:relative;overflow:hidden;border-radius:24px;min-height:340px;display:flex;flex-direction:column;color:#fff;box-shadow:0 10px 26px #01733826;'+KH_BG+'">'
   +'<div style="position:relative;padding:14px 18px 0;display:flex;align-items:center;justify-content:space-between;font-weight:800;font-size:13.5px;color:#fff;text-shadow:0 1px 8px #06301f88">'
   +'<span>الختمة</span><span style="font-size:18px;line-height:1;opacity:.85">‹</span></div>'
   +'<div style="position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px 18px 0">'
   +'<b style="font-size:64px;font-weight:800;line-height:1;color:#fff;letter-spacing:-1px;text-shadow:0 3px 16px #06301f99">'+ar(pct)+'٪</b>'
   +'<div style="width:100%;height:12px;border-radius:9px;background:#ffffff66;overflow:hidden;margin-top:20px"><i style="display:block;height:100%;width:'+Math.max(pct,1)+'%;border-radius:9px;background:#017338"></i></div>'
   +'</div>'
   +'<div style="position:relative;margin:16px 12px 12px;background:rgba(6,48,31,.58);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border-radius:18px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px">'
   +'<div style="text-align:start"><b style="display:block;font-size:16.5px;font-weight:800;color:#fff">بقي '+ar(left)+' يوم</b>'
   +'<b style="display:block;font-size:12.5px;font-weight:700;color:#d9f3e7;margin-top:3px">متقدم '+ar(pages)+' صفحة</b></div>'
   +'<button type="button" data-kp-open="'+Math.min(TOTAL_PAGES,1+pages)+'" style="border:0;border-radius:15px;background:#fff;color:#017338;font-family:inherit;font-size:12.5px;font-weight:800;padding:12px 16px;box-shadow:0 4px 12px #06301f33">افتح الورد</button>'
   +'</div></div>';
  h+='<small style="display:block;text-align:center;color:#8fb3a6;font-size:9.5px;margin:6px 4px 0">صورة المسجد: <span dir="ltr">Emiliano Carchia · CC BY 3.0</span></small>';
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
  var first=$('.amal-tile'); if(!first) return;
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
function thirdInner(t){
  return '<div style="display:flex;align-items:stretch;gap:12px">'
   +'<div style="flex:1.15;text-align:start">'
   +'<b style="display:block;font-size:12.5px;font-weight:800;color:var(--amal-green,#3a2a1a)">بداية الثلث الأخير</b>'
   +'<b style="display:block;font-size:23px;font-weight:800;color:var(--amal-gold,#a87f2a);margin:6px 0 4px;letter-spacing:.5px">'+hm(t.third)+'</b>'
   +'<small style="display:block;font-size:10.5px;color:var(--amal-mute,#8a7a66)">قيام الليل يبدأ من هنا</small></div>'
   +'<div style="width:1px;background:var(--amal-soft,#e8dfd1)"></div>'
   +'<div style="flex:.85;text-align:start">'
   +'<b style="display:block;font-size:12.5px;font-weight:800;color:var(--amal-green,#3a2a1a)">نص الليل</b>'
   +'<b style="display:block;font-size:23px;font-weight:800;color:var(--amal-mid,#8a6a3a);margin:6px 0 4px;letter-spacing:.5px">'+hm(t.mid)+'</b>'
   +'<small style="display:block;font-size:10.5px;color:var(--amal-mute,#8a7a66)">من المغرب للفجر</small></div>'
   +'</div>';
}
function ensureThirdCard(){
  var row=document.querySelector('.amal-prow'); if(!row||!row.parentNode) return;
  var t=thirdTimes();
  var ex=document.getElementById('mp-third');
  if(!t){ if(ex) ex.remove(); return; }
  var sig=t.mid+'-'+t.third+'-'+todayISO();
  if(ex&&ex.getAttribute('data-sig')===sig) return;
  if(!ex){
    ex=elt('div'); ex.id='mp-third';
    ex.style.cssText='margin:10px 0 0;background:var(--amal-paper,#fffaf0);border:1px solid var(--amal-soft,#e8dfd1);border-radius:18px;padding:13px 15px;box-shadow:0 6px 16px #00000008';
    row.parentNode.insertBefore(ex,row.nextSibling);
  }
  ex.setAttribute('data-sig',sig);
  ex.innerHTML=thirdInner(t);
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
  var od=t.closest('[data-kp-open]');
  if(od){ openMadinah(+od.getAttribute('data-kp-open')); return; }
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
  var t=h2Times(), nx=h2Next(), th=thirdTimes();
  var chips='';
  if(t){
    for(var i=0;i<t.length;i++){
      chips+='<div class="h2chip'+(nx&&nx.i===i?' on':'')+'"><b>'+t[i].name+'</b><i>'+ar(t[i].txt)+'</i></div>';
    }
  }
  var h='';
  /* كارت الصلاة */
  h+='<div class="h2c" style="padding:15px 15px 13px;position:relative;overflow:hidden">'
   +'<small style="display:block;font-size:11.5px;font-weight:700;color:#5f7a72">'+(nx?(nx.tomorrow?'باقي على فجر بكرة':'باقي على '+nx.name):'مواقيت اليوم')+'</small>'
   +'<b id="mp-h2-cd" style="display:block;font-size:32px;font-weight:800;color:#017338;margin:2px 0 0;direction:ltr;unicode-bidi:isolate;text-align:start;line-height:1.15">'+(nx?h2Clock(nx.left):'--')+'</b>'
   +'<div style="display:flex;gap:6px;margin-top:13px">'+chips+'</div>'
   +'<div style="display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:11px;border-top:1px solid #eaf8f2">'
   +'<span style="font-size:11.5px;font-weight:700;color:#5f7a72">القاهرة</span>'
   +'<button type="button" id="mp-h2-times" style="border:0;background:none;font-family:inherit;font-size:11.5px;font-weight:800;color:#017338;padding:2px">كل المواقيت وتغيير المنطقة</button></div>'
   +'</div>';
  /* كارت الثلث الأخير */
  if(th){
    h+='<div class="h2c" id="mp-h2-third" style="margin-top:12px;padding:14px 16px">'+thirdInner(th)+'</div>';
  }
  /* دواير السور */
  h+='<div class="h2t">سور مختارة<span style="flex:1;height:1px;background:#c9ebdf"></span></div>';
  h+='<div class="h2cir">'+P2_SURAHS.map(function(s){ return '<button type="button" data-h2s="'+s.p+'" data-h2n="'+esc(s.n)+'">'+esc(s.n)+'</button>'; }).join('')+'</div>';
  /* آية اليوم */
  h+='<div class="h2t">آية اليوم<span style="flex:1;height:1px;background:#c9ebdf"></span></div>';
  h+='<div class="h2c" style="padding:16px 16px 13px">'
   +'<p id="mp-h2-ayah" style="margin:0;font-size:17px;line-height:2.05;color:#0b3a29;text-align:center">جارٍ التحميل…</p>'
   +'<div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;padding-top:10px;border-top:1px solid #eaf8f2">'
   +'<span id="mp-h2-ayref" style="font-size:11.5px;font-weight:800;color:#017338"></span>'
   +'<span style="font-size:9.5px;color:#8fb3a6">نص القرآن: تنزيل · CC BY 3.0</span></div></div>';
  /* دعاء اليوم */
  var day=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/86400000);
  var du=P2_DUAS[day%P2_DUAS.length];
  h+='<div class="h2t">دعاء اليوم<span style="flex:1;height:1px;background:#c9ebdf"></span></div>';
  h+='<div class="h2c" style="padding:16px 16px 13px">'
   +'<p style="margin:0;font-size:15.5px;line-height:2.05;color:#0b3a29;text-align:center">'+esc(du.t)+'</p>'
   +'<div style="margin-top:10px;padding-top:10px;border-top:1px solid #eaf8f2;text-align:center">'
   +'<span style="font-size:10px;color:#8fb3a6">'+esc(du.s)+'</span></div></div>';
  return h;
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
  el.onclick=function(e){
    var b=e.target.closest?e.target.closest('[data-h2s],[id="mp-h2-times"]'):null;
    if(!b) return;
    if(b.id==='mp-h2-times'){ showH2(false); setTimeout(function(){ var pr=document.querySelector('.amal-prow'); if(pr) pr.click(); },260); return; }
    if(b.getAttribute('data-h2s')){ showH2(false); setTimeout(function(){ h2OpenSurah(b.getAttribute('data-h2n'),+b.getAttribute('data-h2s')); },260); }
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
  if(!m){ if(!h2.retry){ h2.retry=setTimeout(function(){ h2.retry=null; try{ mountH2(); }catch(e){} },700); } return; }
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
    try{ hidePrayerNote(); }catch(e){}
  },1200);
}
window.__mp1h2={show:showH2,mount:mountH2,build:h2Build,active:h2Active,html:h2HTML};

})();
