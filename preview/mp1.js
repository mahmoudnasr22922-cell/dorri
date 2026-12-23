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
  var KH_PHOTO='url(data:image/jpeg;base64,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) center 42%/cover no-repeat';
  var KH_NUM='font-family:AmalUI,\'Noto Naskh Arabic\',Cairo,system-ui,sans-serif;';
  var h='';
  /* الكارت الكبير */
  h+='<div style="position:relative;overflow:hidden;border-radius:24px;background:linear-gradient(180deg,#eefaf6 0%,#e5f7f0 58%,#dff4ec 100%);border:1px solid #d5f0e6;box-shadow:0 10px 26px #0173381f">'
   +'<div style="position:relative;height:236px;background:'+KH_PHOTO+'">'
   +'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.03) 50%,rgba(240,251,247,.26) 72%,rgba(233,249,243,.88) 91%,#e8f8f2 100%)"></div>'
   +'<div style="position:absolute;top:0;inset-inline:0;padding:11px 16px;display:flex;align-items:center;justify-content:space-between">'
   +'<span style="display:flex;align-items:center;gap:8px">'
   +'<span style="font-size:13.5px;font-weight:800;color:#0b3a29;text-shadow:0 1px 8px #ffffffdd">الختمة</span>'
   +'<button type="button" data-kp-open="'+Math.min(TOTAL_PAGES,1+pages)+'" aria-label="افتح المصحف" style="border:0;background:none;padding:0;margin:0;font-family:inherit;font-size:21px;line-height:1;font-weight:800;color:#0b3a29;text-shadow:0 1px 8px #ffffffdd">\u203a</button>'
   +'</span>'
   +'<span style="font-size:17px;font-weight:800;color:#0b3a29;opacity:.92;letter-spacing:1px;text-shadow:0 1px 8px #ffffffdd">\u2026</span>'
   +'</div></div>'
   +'<div style="position:relative;margin-top:-36px;padding:0 18px 16px">'
   +'<b style="display:block;font-size:64px;line-height:.92;font-weight:800;color:#017338;letter-spacing:-2px;'+KH_NUM+'">'+ar(pct)+'\u066a</b>'
   +'<div style="height:7px;border-radius:6px;background:#cfe9df;overflow:hidden;margin:14px 0 13px"><i style="display:block;height:100%;width:'+Math.max(pct,1)+'%;border-radius:6px;background:#017338"></i></div>'
   +'<b style="display:block;font-size:17px;font-weight:800;color:#0b3a29;'+KH_NUM+'">بقي '+ar(left)+' يوم</b>'
   +'<b style="display:block;font-size:12.5px;font-weight:600;color:#4f7a6b;margin-top:4px;'+KH_NUM+'">متقدم '+ar(pages)+' صفحة</b>'
   +'</div></div>';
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
  var row=document.querySelector('.amal-prow'); if(!row||!row.parentNode) return;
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
    h+='<div class="h2c" id="mp-h2-third" style="margin-top:10px;padding:8px 13px">'+thirdInner(th,true)+'</div>';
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
