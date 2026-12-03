/* হোম পেজের স্লাইডার, কার্ড আর কার্ডের ভেতরের ভিডিও প্লেয়ার। তথ্য আসে js/data.js থেকে। */
var DATA=window.DATA;var $=function(s,r){return(r||document).querySelector(s)};
function ytId(u){var m=(u||'').match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/|\/v\/)([\w-]{11})/);return m?m[1]:''}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var PLAY='<span class="pl"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span>';
/* hero */
var trk=$('#trk'),dts=$('#dts'),cur=0,timer;
DATA.hero.forEach(function(h,i){
 var s=el('div','slide');if(h.img)s.style.backgroundImage='url("'+h.img+'")';else s.style.backgroundImage='linear-gradient(135deg,'+['#12315c','#4a0f33','#0c4a4f'][i%3]+',#070b12)';
 var c=el('div','cap');c.appendChild(el('h2','',h.title));c.appendChild(el('p','',h.desc));
 var b=el('a','btn','More Info');b.href=h.link||'#';c.appendChild(b);s.appendChild(c);trk.appendChild(s);
 var d=el('button');d.setAttribute('aria-label','স্লাইড '+(i+1));d.onclick=function(){go(i,1)};dts.appendChild(d);
});
function go(i,manual){var n=DATA.hero.length;cur=(i+n)%n;trk.style.transform='translateX(-'+cur*100+'%)';
 [].forEach.call(dts.children,function(d,k){d.classList.toggle('on',k===cur)});if(manual)auto()}
function auto(){clearInterval(timer);timer=setInterval(function(){go(cur+1)},5000)}
$('#hp').onclick=function(){go(cur-1,1)};$('#hx').onclick=function(){go(cur+1,1)};
var hero=$('#hero'),sx=0;
hero.addEventListener('mouseenter',function(){clearInterval(timer)});hero.addEventListener('mouseleave',auto);
hero.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
hero.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)go(cur+(d<0?1:-1),1)});
go(0);auto();
/* sections */
var main=$("#main-content");
var ARW=[['p','m15 18-6-6 6-6'],['n','m9 18 6-6-6-6']];
function head(sec,row){var h=el('div','head');h.appendChild(el('h2','',sec.title));
 if(sec.more){var m=el('a','more','More Info');m.href=sec.more;h.appendChild(m)}
 if(row)ARW.forEach(function(a){
  var b=el('button','arw');b.setAttribute('aria-label',a[0]=='p'?'আগের':'পরের');b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+a[1]+'"/></svg>';
  b.onclick=function(){row.scrollBy({left:(a[0]=='p'?-1:1)*row.clientWidth*.9,behavior:'smooth'})};h.appendChild(b)});
 return h}
/* সার্চে নাম/ক্যাটাগরি দিয়ে খুঁজে পাওয়ার জন্য কার্ডে লুকানো লেখা (চোখে দেখা যায় না) */
function addKw(card,sec,it){var k=el('span','kw',[sec.title,it.name,it.desc].join(' '));k.hidden=true;card.appendChild(k);return k}
/* Playlist কার্ড: ছবি/গানের সংখ্যা YouTube থেকে আসে, চাপলে playlist.html খোলে */
var plQ=[];
function mkPlCard(sec,it){
 var pid=YTP.id(it.yt),card=el(pid?'a':'div','card plc');
 if(pid)card.href='playlist.html?list='+encodeURIComponent(pid);
 var th=el('div','thumb');
 var first=it.img||(YTP.vid(it.yt)?'https://i.ytimg.com/vi/'+YTP.vid(it.yt)+'/hqdefault.jpg':'');   /* API Key না থাকলে যেটুকু পাওয়া যায় */
 if(first)th.style.backgroundImage='url("'+first+'")';
 th.insertAdjacentHTML('beforeend',PLAY);
 var cnt=el('span','cnt');cnt.hidden=true;th.appendChild(cnt);
 var inf=el('div','info'),nm=el('b','',it.name||'Playlist'),ds=el('span','',it.desc||'');
 inf.appendChild(nm);inf.appendChild(ds);card.appendChild(th);card.appendChild(inf);
 var kw=addKw(card,sec,it);
 if(pid)plQ.push({pid:pid,it:it,th:th,cnt:cnt,nm:nm,ds:ds,kw:kw,sec:sec});
 return card}
/* সব Playlist-এর তথ্য একবারেই আনা হয় (API-র ১টি অনুরোধ) */
function fillPlaylists(){
 if(!plQ.length)return;
 if(!YTP.hasKey){console.warn('Playlist-এর ছবি/সংখ্যার জন্য js/config.js-এ ytKey বসান');return}
 YTP.metas(plQ.map(function(x){return x.pid})).then(function(m){
  plQ.forEach(function(x){var d=m[x.pid];if(!d)return;
   if(!x.it.img&&d.cover)x.th.style.backgroundImage='url("'+d.cover+'")';
   if(!x.it.name)x.nm.textContent=d.title;            /* নাম না দিলে YouTube-এর Playlist নাম */
   if(!x.it.desc)x.ds.textContent=d.owner;            /* নাম না দিলে চ্যানেলের নাম */
   if(d.count!=null){x.cnt.textContent=d.count.toLocaleString('bn-BD')+' টি গান';x.cnt.hidden=false}
   x.kw.textContent=[x.sec.title,x.nm.textContent,x.ds.textContent].join(' ')})
 }).catch(function(e){console.warn('Playlist তথ্য আনা যায়নি:',e.message)})}

function mkCard(sec,it){
 if(sec.type=='playlist')return mkPlCard(sec,it);
 var id=ytId(it.yt),card=el('div','card'+(sec.type=='singer'?' sing':''));
 var th=el('div','thumb');var im=it.img||(id?'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg':'');   /* নিজের ছবি না দিলে YouTube লিংক থেকে ছবি আসে (সব ধরনের সেকশনে) */
 if(im)th.style.backgroundImage='url("'+im+'")';
 var inf=el('div','info');inf.appendChild(el('b','',it.name));inf.appendChild(el('span','',it.desc));
 card.appendChild(th);card.appendChild(inf);
 if(id||it.src){
  th.insertAdjacentHTML('beforeend',PLAY);
  th.tabIndex=0;th.setAttribute('role','button');th.setAttribute('aria-label',it.name+' চালান');
  th.onclick=function(){playInCard(card,th,it,id)};
  th.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();playInCard(card,th,it,id)}};
 }
 card._reset=null;
 addKw(card,sec,it);
 return card}
/* ===== সংবাদ সেকশন: data/news.json থেকে নিজে আসে (ফাইল একবারই আনা হয়, যত সেকশনই থাকুক) =====
   data.js-এ category: 'জাতীয়' / ['খেলা','বিনোদন'] / 'সব'; count; skip — এই তিনটি দিয়ে ঠিক হয় কোন সংবাদ দেখাবে। */
var NEWS_P=null;
function getNews(){
 return NEWS_P||(NEWS_P=fetch('data/news.json').then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(function(list){
  return list.map(function(n,i){var c={};for(var k in n)c[k]=n[k];c.id=n.id!=null?n.id:i+1;return c}).reverse()}))}   /* নতুন সংবাদ আগে */
/* সেকশনের ক্যাটাগরি তালিকা (খালি = সব ক্যাটাগরি) */
function catList(sec){
 var c=sec.category!=null?sec.category:sec.categories;if(c==null)return[];if(!Array.isArray(c))c=[c];
 return c.map(function(x){return String(x).trim()}).filter(function(x){return x&&x!=='all'&&x!=='সব'})}
/* নিজের ছবি না পেলে (ফাইল নেই/ভাঙা) লোগো বসে, কার্ড ফাঁকা থাকে না */
function safeBg(th,src,fallback){
 th.style.backgroundImage='url("'+src+'")';
 var t=new Image();t.onerror=function(){th.style.backgroundImage='url("'+fallback+'")';th.classList.add('nofoto')};t.src=src}
function loadNews(sec,row,w){
 getNews().then(function(all){
  var cats=catList(sec),list=all;
  if(cats.length){
   list=all.filter(function(n){return cats.indexOf(n.category)>-1});
   var have={};all.forEach(function(n){have[n.category]=1});
   cats.forEach(function(c){if(!have[c])console.warn('সংবাদ সেকশন "'+sec.id+'": "'+c+'" নামে কোনো ক্যাটাগরি নেই। আছে: '+Object.keys(have).join(', '))})}
  var sk=Math.max(0,+sec.skip||0);
  list=list.slice(sk,sk+(+sec.count||8));
  list.forEach(function(n){
   var c=el('a','card');c.href='news/'+(n.slug||n.id)+'.html';
   var th=el('div','thumb');th.style.backgroundPosition='center 25%';
   safeBg(th,n.image||(window.SITE&&SITE.logo)||'images/site/logo.webp',(window.SITE&&SITE.logo)||'images/site/logo.webp');
   var inf=el('div','info');inf.appendChild(el('b','',n.title));inf.appendChild(el('span','',n.category+' · '+n.date));
   c.appendChild(th);c.appendChild(inf);row.appendChild(c)});
  if(!list.length)w.remove();
  var si=document.querySelector('.stv-search input');if(si&&si.value)si.dispatchEvent(new Event('input'))
 }).catch(function(e){console.warn('সংবাদ আনা যায়নি:',e.message);w.remove()})}

/* ===== Trending Songs ধরনের সেকশন (type: 'songlist') =====
   ছোট বর্গ ছবি + গানের নাম + শিল্পী। কম্পিউটারে ৩ কলাম × ৪ সারি, ট্যাবে ২×৪, ফোনে ১×৫। তীর বোতামে পাতা বদলায়, View All-এ সব একসাথে।
   ভিডিও লিংক হলে সেকশনের ওপরেই নিজস্ব প্লেয়ারে চলে (পপআপ নেই), Playlist লিংক হলে playlist.html খোলে। */
var SL=[];
function slRow(sec,it,play){
 var vid=ytId(it.yt),pid=YTP.id(it.yt),isList=!vid&&!it.src&&!!pid;
 var r=el(isList?'a':'div','card srow'),th=el('div','sth');
 var im=it.img||(vid?'https://i.ytimg.com/vi/'+vid+'/mqdefault.jpg':'');   /* mqdefault: কালো পাড় ছাড়া ছবি, বর্গে কেটে ঠিক বসে */
 if(im)th.style.backgroundImage='url("'+im+'")';
 th.insertAdjacentHTML('beforeend',PLAY);
 var inf=el('div','sti'),nm=el('b','',it.name||''),ds=el('span','',it.desc||'');
 inf.appendChild(nm);inf.appendChild(ds);r.appendChild(th);r.appendChild(inf);
 var kw=addKw(r,sec,it);
 if(isList){
  r.href='playlist.html?list='+encodeURIComponent(pid);
  /* Playlist-এর ছবি/নাম YouTube থেকে (API Key থাকলে) — নিজের ছবি/নাম দিলে সেটাই থাকে */
  plQ.push({pid:pid,it:it,th:th,cnt:el('span'),nm:nm,ds:ds,kw:kw,sec:sec})
 }else if(vid||it.src){
  r.tabIndex=0;r.setAttribute('role','button');r.setAttribute('aria-label',(it.name||'গান')+' চালান');
  r.onclick=function(){play(it,vid)};
  r.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();play(it,vid)}}}
 return r}
/* গান চালানোর প্লেয়ার: সেকশনের ওপরেই, কার্ডের প্লেয়ারের একই কোড */
function slPlay(stage,it,vid){
 stopActive();stage.innerHTML='';stage.hidden=false;
 var card=el('div','slst'),th=el('div','thumb slth');
 if(vid)th.style.backgroundImage='url("https://i.ytimg.com/vi/'+vid+'/hqdefault.jpg")';
 th.insertAdjacentHTML('beforeend',PLAY);card.appendChild(th);
 var bar=el('div','slbar'),t=el('div','slt');t.appendChild(el('b','',it.name||''));t.appendChild(el('span','',it.desc||''));
 var x=el('button','slx');x.type='button';x.setAttribute('aria-label','প্লেয়ার বন্ধ করুন');x.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';
 x.onclick=function(){stopActive();stage.hidden=true;stage.innerHTML=''};
 bar.appendChild(t);bar.appendChild(x);stage.appendChild(card);stage.appendChild(bar);
 playInCard(card,th,it,vid);
 var r=stage.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)stage.scrollIntoView({block:'center',behavior:'smooth'})}
function mkSongList(sec,w){
 var items=sec.items||[],wrap=el('div','sl'),stage=el('div','sl-stage');stage.hidden=true;
 var vp=el('div','sl-vp'),trk=el('div','sl-trk');vp.appendChild(trk);
 var rows=items.map(function(it){return slRow(sec,it,function(i,v){slPlay(stage,i,v)})});
 /* মাথা: নাম, View All, আগের/পরের তীর */
 var h=el('div','head');h.appendChild(el('h2','',sec.title||''));
 var link=sec.more&&sec.more.charAt(0)!=='#',more;
 if(link){more=el('a','more','View All');more.href=sec.more}
 else{more=el('button','more','View All');more.type='button';more.setAttribute('aria-expanded','false')}
 h.appendChild(more);
 var pv,nx;
 ARW.forEach(function(a){
  var b=el('button','arw');b.type='button';b.setAttribute('aria-label',a[0]=='p'?'আগের':'পরের');
  b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+a[1]+'"/></svg>';
  if(a[0]=='p')pv=b;else nx=b;h.appendChild(b)});
 var per=0,page=0,all=false,userAll=false;
 function perPage(){var c=innerWidth>=1000?3:innerWidth>=640?2:1;return c*(c===1?5:4)}   /* css/home.css-এর 640 / 1000 এর সাথে মেলানো */
 function pages(){return trk.children.length}
 function jump(p,smooth){vp.scrollTo({left:p*vp.clientWidth,behavior:smooth?'smooth':'auto'})}
 function upd(){
  page=Math.max(0,Math.min(pages()-1,Math.round(vp.scrollLeft/(vp.clientWidth||1))));
  var hide=all||pages()<2;pv.hidden=nx.hidden=hide;pv.disabled=page<=0;nx.disabled=page>=pages()-1}
 function build(){
  var first=per?page*per:0;per=perPage();trk.innerHTML='';
  for(var i=0;i<rows.length;i+=per){var pg=el('div','sl-pg');rows.slice(i,i+per).forEach(function(r){pg.appendChild(r)});trk.appendChild(pg)}
  page=Math.floor(first/per);jump(page,false);upd()}
 function setAll(v){all=v;wrap.classList.toggle('all',all);if(!link){more.textContent=all?'Show Less':'View All';more.setAttribute('aria-expanded',String(all))}
  if(all)vp.scrollLeft=0;else jump(page,false);upd()}
 if(!link)more.onclick=function(){userAll=!userAll;setAll(userAll)};
 pv.onclick=function(){jump(page-1,true)};nx.onclick=function(){jump(page+1,true)};
 var raf=0;vp.addEventListener('scroll',function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(upd)});
 var lastPer=perPage();
 addEventListener('resize',function(){if(perPage()!==lastPer){lastPer=perPage();build()}else upd()});
 build();
 wrap.appendChild(stage);wrap.appendChild(vp);w.appendChild(h);w.appendChild(wrap);
 /* সার্চ চললে সব গান একসাথে দেখায় (নইলে অন্য পাতার মিল পাওয়া যেত না) */
 SL.push({search:function(on){setAll(on||userAll)}});
 return w}
var usedIds={};
DATA.sections.forEach(function(sec){
 /* একই id দুইবার থাকলে দ্বিতীয়টির পেছনে -2, -3 বসে (একই id দুইটি হলে লিংক/স্ক্রল ভুল জায়গায় যায়) */
 var base=sec.id||sec.type||'sec',uid=base,k=2;while(usedIds[uid])uid=base+'-'+k++;usedIds[uid]=1;
 if(uid!==base)console.warn('data.js-এ id "'+base+'" একাধিকবার আছে; এটি "'+uid+'" করা হলো। প্রতিটি সেকশনের id আলাদা দিন।');
 var w=el('section','sec');w.id=uid;
 if(sec.type=='news'){
  var cs=catList(sec);
  if(!sec.title)sec.title=cs.length?cs.join(' / ')+' সংবাদ':'সর্বশেষ সংবাদ';
  if(!sec.more)sec.more=cs.length===1?'News.html?cat='+encodeURIComponent(cs[0]):'News.html'}
 if(sec.type=='songlist'){main.appendChild(mkSongList(sec,w));return}
 if(sec.type=='steps'){
  w.appendChild(head(sec));
  var g=el('div','steps');
  sec.items.forEach(function(it,i){var d=el('div','step');d.appendChild(el('i','',String(i+1)));d.appendChild(el('b','',it.name));d.appendChild(el('span','',it.desc));g.appendChild(d)});
  w.appendChild(g);
  if(sec.links){var cta=el('div','cta');sec.links.forEach(function(l,i){var a=el('a','btn'+(i?' alt':''),l[0]);a.href=l[1];cta.appendChild(a)});w.appendChild(cta)}
 }else if(sec.type=='faq'){
  w.appendChild(head(sec));
  var f=el('div','faq');
  sec.items.forEach(function(it){var d=document.createElement('details');d.className='qa';d.appendChild(el('summary','',it.q));d.appendChild(el('p','',it.a));f.appendChild(d)});
  w.appendChild(f);
 }else{
  var row=el('div','row');w.appendChild(head(sec,row));w.appendChild(row);
  if(sec.type=='news')loadNews(sec,row,w);
  else sec.items.forEach(function(it){row.appendChild(mkCard(sec,it))});
  /* দ্বিতীয় লাইন: data.js-এ items2 থাকলে একই সেকশনে নিচে আরেকটি লাইন, নিজের তীর বোতামসহ */
  if(sec.items2&&sec.items2.length){
   var row2=el('div','row row2');
   var h2=head({title:sec.title2||''},row2);if(!sec.title2)h2.classList.add('sub');
   w.appendChild(h2);w.appendChild(row2);
   sec.items2.forEach(function(it){row2.appendChild(mkCard(sec,it))});
  }
 }
 main.appendChild(w)});
fillPlaylists();
/* সার্চ: কোনো সেকশনে মিল না পেলে পুরো সেকশন (শিরোনামসহ) লুকিয়ে ফেলা, মুছলে আবার দেখানো */
function syncSecs(){[].forEach.call(document.querySelectorAll('section.sec'),function(w){
 var cs=w.querySelectorAll('.card');if(!cs.length)return;
 w.style.display=[].some.call(cs,function(c){return c.style.display!=='none'})?'':'none'})}
(function(){var si=document.querySelector('.stv-search input');if(!si)return;
 si.addEventListener('input',function(){var on=!!si.value.trim();SL.forEach(function(x){x.search(on)});setTimeout(syncSecs,0)});
 if(si.form)si.form.addEventListener('submit',function(){setTimeout(syncSecs,0)});
 setTimeout(syncSecs,60)})();
/* কার্ডের ভেতরেই প্লেয়ার (পপআপ নেই)। YouTube-এর নিজস্ব বোতাম/শিরোনাম লুকানো, নিজস্ব কন্ট্রোল বার। */
var ytQ=[],ytReady=false,ytLoading=false,activeCard=null;
function loadYT(cb){
 if(window.YT&&YT.Player){cb();return}
 ytQ.push(cb);if(ytLoading)return;ytLoading=true;
 var prev=window.onYouTubeIframeAPIReady;
 window.onYouTubeIframeAPIReady=function(){ytReady=true;if(prev)try{prev()}catch(e){}ytQ.splice(0).forEach(function(f){f()})};
 var t=document.createElement('script');t.src='https://www.youtube.com/iframe_api';t.async=true;
 t.onerror=function(){ytLoading=false;ytQ=[];toast('ভিডিও লোড হয়নি, ইন্টারনেট দেখুন')};
 document.head.appendChild(t)}
function toast(m){var t=el('div','toast',m);document.body.appendChild(t);setTimeout(function(){t.remove()},2600)}
function fmt(s){s=Math.max(0,Math.floor(s||0));var m=Math.floor(s/60),x=s%60;return m+':'+(x<10?'0':'')+x}
var ICON={
 play:'<svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z" style="fill:currentColor;stroke:none"/></svg>',
 pause:'<svg viewBox="0 0 24 24"><path d="M7 5v14M17 5v14"/></svg>',
 vol:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7"/></svg>',
 mute:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6"/></svg>',
 full:'<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
 exit:'<svg viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>'};

function stopActive(){if(activeCard&&activeCard._reset)activeCard._reset();activeCard=null}

function playInCard(card,th,it,id){
 if(card.classList.contains('playing'))return;
 stopActive();
 var keep=th.innerHTML;                       /* থাম্বনেইল ও প্লে বোতাম ফেরত আনার জন্য */
 var box=el('div','vbox');
 card.classList.add('playing');card._thumbHTML=keep;
 th.classList.add('live');th.removeAttribute('role');th.removeAttribute('tabindex');th.onclick=null;th.onkeydown=null;
 th.innerHTML='';th.appendChild(box);
 activeCard=card;
 var pl=null,tick=null,pop=false;
 function reset(){
  clearInterval(tick);document.removeEventListener('keydown',onKey);
  if(document.fullscreenElement===box&&document.exitFullscreen)document.exitFullscreen();
  if(pl&&pl.destroy)try{pl.destroy()}catch(e){}
  card.classList.remove('playing');th.classList.remove('live','fs');box.classList.remove('fs');
  th.innerHTML=keep;th.tabIndex=0;th.setAttribute('role','button');
  th.onclick=function(){playInCard(card,th,it,id)};
  th.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();playInCard(card,th,it,id)}};
  card._reset=null}
 card._reset=reset;

 /* অডিও ফাইল */
 if(it.src){
  var au=document.createElement('audio');au.controls=true;au.autoplay=true;au.src=it.src;au.className='aud';box.appendChild(au);
  au.onended=reset;return}

 /* YouTube */
 var host=el('div','yt');var yh=el('div');host.appendChild(yh);box.appendChild(host);
 var shield=el('div','shield');                /* YouTube-এর হোভার/শিরোনাম/লিংক ঢেকে রাখে, চাপলে প্লে/পজ */
 var big=el('div','bigp',null);big.innerHTML=ICON.play;
 var load=el('div','ld');load.innerHTML='<i></i>';
 var bar=el('div','ctl');
 var bp=el('button','cb');bp.setAttribute('aria-label','প্লে/পজ');bp.innerHTML=ICON.pause;
 var tm=el('span','tm','0:00');
 var rg=document.createElement('input');rg.type='range';rg.min=0;rg.max=1000;rg.value=0;rg.className='seek';rg.setAttribute('aria-label','সিক');
 var bm=el('button','cb vv');bm.setAttribute('aria-label','সাউন্ড');bm.innerHTML=ICON.vol;
 var bf=el('button','cb');bf.setAttribute('aria-label','ফুলস্ক্রিন');bf.innerHTML=ICON.full;
 [bp,tm,rg,bm,bf].forEach(function(x){bar.appendChild(x)});
 [shield,big,load,bar].forEach(function(x){box.appendChild(x)});
 box.classList.add('wait');

 function sync(){
  if(!pl||!pl.getPlayerState)return;
  var st=pl.getPlayerState(),d=pl.getDuration()||0,c=pl.getCurrentTime()||0;
  var playing=st===1||st===3;
  box.classList.toggle('paused',!playing);box.classList.toggle('wait',st===3||st===-1);
  bp.innerHTML=playing?ICON.pause:ICON.play;
  if(!pop){rg.value=d?Math.round(c/d*1000):0;rg.style.setProperty('--p',(d?c/d*100:0)+'%')}
  tm.textContent=fmt(c)+' / '+fmt(d)}
 function toggle(){if(!pl||!pl.getPlayerState)return;var st=pl.getPlayerState();if(st===1||st===3)pl.pauseVideo();else pl.playVideo();setTimeout(sync,80)}
 shield.onclick=toggle;big.onclick=toggle;bp.onclick=toggle;
 rg.oninput=function(){pop=true;rg.style.setProperty('--p',rg.value/10+'%')};
 rg.onchange=function(){var d=pl.getDuration()||0;pl.seekTo(d*rg.value/1000,true);pop=false;sync()};
 bm.onclick=function(){if(pl.isMuted()){pl.unMute();bm.innerHTML=ICON.vol}else{pl.mute();bm.innerHTML=ICON.mute}};
 /* ফুলস্ক্রিন: কম্পিউটার/অ্যান্ড্রয়েডে আসল ফুলস্ক্রিন, iPhone-এ (যেখানে নেই) পুরো স্ক্রিন জুড়ে দেখানো */
 function inFs(){return box.classList.contains('fs')||document.fullscreenElement===box||document.webkitFullscreenElement===box}
 function exitFs(){
  if(document.fullscreenElement===box&&document.exitFullscreen)document.exitFullscreen();
  else if(document.webkitFullscreenElement===box&&document.webkitExitFullscreen)document.webkitExitFullscreen();
  box.classList.remove('fs');th.classList.remove('fs');document.documentElement.classList.remove('vfs');bf.innerHTML=ICON.full}
 bf.onclick=function(){
  if(inFs()){exitFs();return}
  var rq=box.requestFullscreen||box.webkitRequestFullscreen;
  var done=function(){bf.innerHTML=ICON.exit};
  if(rq){try{var r=rq.call(box);if(r&&r.then)r.then(done,function(){soft()});else done();return}catch(e){}}
  soft();
  function soft(){box.classList.add('fs');th.classList.add('fs');document.documentElement.classList.add('vfs');done()}};
 document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&!box.classList.contains('fs'))bf.innerHTML=ICON.full});
 function onKey(e){if(e.key==='Escape'&&box.classList.contains('fs'))exitFs()}
 document.addEventListener('keydown',onKey);

 loadYT(function(){
  if(activeCard!==card)return;
  pl=new YT.Player(yh,{host:'https://www.youtube-nocookie.com',videoId:id,width:'100%',height:'100%',
   playerVars:{autoplay:1,controls:0,modestbranding:1,rel:0,iv_load_policy:3,playsinline:1,fs:0,disablekb:1,cc_load_policy:0,enablejsapi:1,origin:location.origin},
   events:{
    onReady:function(e){e.target.playVideo();tick=setInterval(sync,300)},
    onStateChange:function(e){if(e.data===0)reset();else sync()},
    onError:function(){toast('এই ভিডিওটি এখানে চালানো যাচ্ছে না');reset()}}});
  var f=host.querySelector('iframe');if(f)f.setAttribute('title',it.name)})
}
