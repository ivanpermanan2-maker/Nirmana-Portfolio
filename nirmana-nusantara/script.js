// =========================================================
// Nirmana Nusantara — Logika Interaktif & Audio
// =========================================================

const IMG = 'assets/batik-utama.jpg';
const E=[
 {k:'Batik Parang Rusak',s:'Batik',f:[.297,.51],z:3.2,slot: 'assets/elemen-1.jpg',
  defs:[
   ['Motif klasik dari lingkungan keraton Jawa, diciptakan Sultan Agung dari Mataram pada abad ke-17 sebagai representasi kepemimpinan, keteguhan, dan semangat perjuangan.','Quddus dkk., 2025, hlm. 208'],
   ['Dibangun dari pola diagonal menyerupai huruf “S” yang berulang ritmis; “parang” berasal dari kata pereng (lereng), sedangkan “rusak” bermakna gerak yang terus-menerus.','Quddus dkk., 2025, hlm. 209'],
   ['Termasuk motif larangan: hanya dikenakan kalangan bangsawan karena dianggap bermuatan simbolik tinggi.','Quddus dkk., 2025, hlm. 208–209']],
  gen:['Parang termasuk kelompok pola batik tertua di Jawa, dikenali dari garis-garis diagonal yang tersusun berulang dan teratur. Pola ini lekat dengan tradisi keraton Surakarta dan Yogyakarta, dan variasinya (seperti Parang Barong dan Parang Kusumo) dahulu diatur siapa yang boleh memakainya.','Batik tulis dibuat dengan canting dan malam, lalu kain dicelup bertahap. Warna soga cokelat dan biru indigo menjadi ciri khas batik klasik Jawa.'],
  chips:['Pola diagonal','Batik tulis','Soga & indigo']},
 {k:'Gong',s:'Gamelan',f:[.837,.786],z:3.2,slot: 'assets/elemen-2.jpg',
  defs:[
   ['Gong tergolong ideofon, yakni alat musik pukul dalam kelompok instrumen gamelan, bersama saron, gambang, dan kenong.','Tjahyanto dkk., 2011, hlm. F-27'],
   ['Gamelan adalah seperangkat alat musik dari logam, kayu, atau bambu yang kebanyakan dibunyikan dengan dipukul.','Tjahyanto dkk., 2011, hlm. F-26']],
  gen:['Gong adalah instrumen berbentuk cakram logam dengan pencu di bagian tengah, umumnya ditempa dari perunggu (paduan tembaga dan timah). Dalam gamelan, gong ageng menandai akhir satu putaran lagu (gongan) sehingga berfungsi sebagai penanda struktur musikal.','Pembuatannya melalui penempaan dan penyetelan nada yang cermat; satu gong dapat dikerjakan oleh pandai gong berhari-hari. Gamelan dikenal luas di Jawa dan Bali.'],
  chips:['Perunggu','Penanda gongan','Jawa & Bali']},
 {k:'Keris Dhapur Parung Sari / Tilam Sari',s:'Keris',f:[.176,.433],z:3.4,slot: 'assets/elemen-3.jpg',
  defs:[
   ['“Dhapur” merujuk pada bentuk bilah keris, yaitu lurus dan lengkok (luk).','Sebatubun & Haryawan, 2024, hlm. 285'],
   ['Jumlah luk beragam dari luk 3 sampai luk 29, biasanya ganjil; dhapur yang diakui baku sekitar 150 jenis.','Sebatubun & Haryawan, 2024, hlm. 285'],
   ['Keris Indonesia ditetapkan UNESCO pada 25 November 2005 sebagai warisan budaya tak benda dunia; contoh dhapur dalam jurnal: Tilam Sari dan Parung Sari.','Sebatubun & Haryawan, 2024, hlm. 285']],
  note:'Jurnal menyebut dhapur “Parung Sari” dan “Tilam Sari”.',
  gen:['Keris adalah bilah tikam asimetris khas Nusantara yang berfungsi sebagai pusaka, penanda status, sekaligus pelengkap busana adat. Bilahnya ditempa oleh empu dari lapisan besi dan bahan pamor sehingga menghasilkan guratan khas pada permukaan.','Satu keris umumnya terdiri dari bilah (wilah), gagang (hulu), dan sarung (warangka). Makna dan fungsinya berbeda-beda antardaerah.'],
  chips:['Empu & pamor','Wilah · hulu · warangka','Pusaka']},
 {k:'Kain Ikat Tenun Troso Motif Lubeng',s:'Tenun Troso',f:[.213,.714],z:2.8,slot: 'assets/elemen-4.jpg',
  defs:[
   ['Motif Lubeng masuk kategori motif fauna dengan pola geometris, berbahan utama benang jenis lamen.','Putri & Syafii, 2024, hlm. 56'],
   ['Motif utamanya kalajengking yang distilisasi: empat kalajengking saling berhadapan membentuk pola persegi bersudut lancip.','Putri & Syafii, 2024, hlm. 56'],
   ['Tenun adalah kerajinan dari benang yang dibuat dengan memasukkan pakan secara melintang pada lungsi.','Putri & Syafii, 2024, hlm. 55']],
  gen:['Troso adalah desa di Jepara, Jawa Tengah, yang dikenal sebagai sentra tenun ikat. Pada teknik ikat, benang diikat dan dicelup sebelum ditenun sehingga motif muncul dari pola warna benang itu sendiri.','Kain tenun Troso banyak diolah menjadi busana, kain panjang, hingga suvenir, dengan ragam motif flora, fauna, dan geometris.'],
  chips:['Jepara','Tenun ikat','Pewarnaan benang']},
 {k:'Wayang Kulit Gatotkaca',s:'Wayang Kulit',f:[.505,.49],z:1.3,slot: 'assets/elemen-5.jpg',
  defs:[
   ['Wayang kulit purwa mencakup seni rupa (pewarnaan sungging), kriya seni (teknik tatah), dan seni pertunjukan (naskah drama serta musik).','Sari & Shokiyah, 2017, hlm. 77'],
   ['Wanda adalah ekspresi pada wajah dan bentuk tubuh tokoh wayang yang mengungkapkan watak dan kepribadiannya.','Sari & Shokiyah, 2017, hlm. 76']],
  gen:['Wayang kulit adalah seni pertunjukan bayangan dengan boneka dari kulit yang digerakkan dalang di balik layar (kelir), diiringi gamelan. UNESCO mengakui wayang sebagai mahakarya warisan budaya lisan dan takbenda pada 2003.','Dalam pewayangan Jawa, Gatotkaca dikenal sebagai ksatria Pringgodani, putra Bima, yang digambarkan perkasa dan mampu terbang.'],
  chips:['Dalang & kelir','Kulit ditatah','Diakui UNESCO 2003']}
];
const REFS=[
 {a:'Quddus dkk. (2025)',t:'Batik Parang Rusak',p:'hlm. 208–209',key:'Quddus'},
 {a:'Tjahyanto dkk. (2011)',t:'Gamelan / Gong',p:'hlm. F-26–F-27',key:'Tjahyanto'},
 {a:'Sebatubun & Haryawan (2024)',t:'Keris dan dhapur',p:'hlm. 285',key:'Sebatubun'},
 {a:'Putri & Syafii (2024)',t:'Tenun Troso motif Lubeng',p:'hlm. 55–56',key:'Putri'},
 {a:'Sari & Shokiyah (2017)',t:'Wayang kulit purwa',p:'hlm. 76–77',key:'Sari'}
];
const refIdx=c=>REFS.findIndex(r=>c.startsWith(r.key));
const scholarUrl=r=>'https://scholar.google.com/scholar?q='+encodeURIComponent(r.a+' '+r.t);

const $=s=>document.querySelector(s);
const hero=$('#hero'),pic=$('#pic'),bubsEl=$('#bubs'),panel=$('#panel'),pw=$('#pw'),modal=$('#modal'),mc=$('#mc');
const NAV=56,FOOT=38;
let stage=1,active=-1,activeSlide=0,imgEl=null,M={},tk=0;
const pal=E.map(()=>[]);
const seen=new Set();
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');

document.documentElement.style.setProperty('--img',`url("${IMG}")`);
pic.src=IMG;

(function(){
  let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  const sizes=[210,270,340,430];
  const count=innerWidth<768?36:64;
  let html='';
  for(let i=0;i<count;i++)html+=`<div class="t" style="background-size:${sizes[Math.floor(rnd()*4)]}%;background-position:${(rnd()*100).toFixed(1)}% ${(rnd()*100).toFixed(1)}%"></div>`;
  $('#track').innerHTML=`<div class="grid">${html}</div><div class="grid">${html}</div>`;
})();

E.forEach((e,i)=>{
  const [fx,fy]=e.f,z=e.z;
  const px=Math.max(0,Math.min(100,(fx*z-.5)/(z-1)*100)),py=Math.max(0,Math.min(100,(fy*z-.5)/(z-1)*100));
  const d=document.createElement('div');d.className='bub';
  d.innerHTML=`<div class="fl"><button class="in" type="button" aria-label="${esc(e.k)}"><span class="ph" style="background-size:${z*100}%;background-position:${px}% ${py}%"></span></button><span class="no">${i+1}</span><span class="lb">${esc(e.s)}</span></div>`;
  d.querySelector('.in').onclick=()=>openDetail(i);
  bubsEl.appendChild(d);
});
const bubs=[...document.querySelectorAll('.bub')];
$('#dots').innerHTML=E.map((e,i)=>`<button type="button" title="${esc(e.s)}" aria-label="${esc(e.k)}" data-d="${i}"></button>`).join('');
document.querySelectorAll('#dots button').forEach(b=>b.onclick=()=>stage===3&&openDetail(+b.dataset.d));
function updateProg(){document.querySelectorAll('#dots button').forEach((b,i)=>b.classList.toggle('seen',seen.has(i)));bubs.forEach((b,i)=>b.classList.toggle('seen',seen.has(i)));$('#cnt').textContent=seen.size+'/5 dijelajahi'}

function metrics(){
  const vw=innerWidth,vh=innerHeight;
  const isSmall=vw<640;
  const HINT=vh<520?FOOT+16:(isSmall?82:96);
  const H=vh-NAV-HINT;
  const b=Math.max(54,Math.min(100,Math.min(vw,H)*(isSmall?.145:.14)));
  // Ruang aman kiri & kanan agar label terpanjang ("WAYANG KULIT" pada sudut 198°) tidak terpotong di layar mobile
  const padX=isSmall?Math.max(50,Math.min(62,vw*.138)):Math.max(28,b/2+24);
  const Rv=(H-b-38)/1.809;
  const Rh=(vw/2-padX)/.951;
  const R=Math.max(58,Math.min(Rv,Rh));
  const D=Math.max(82,2*(.809*R-b/2+6));
  const top=NAV+Math.max(6,(H-(1.809*R+b+38))/2);
  M={vw,vh,H,b,R,D,cx:vw/2,cy:top+R+b/2,narrow:vw<820&&vh>=vw*.9};
}
function layout(){
  metrics();
  const {vw,vh,b,D,cx,cy,narrow}=M;
  let F,hx,hy,zm=1,fx=.5,fy=.5;
  if(active<0){F=D;hx=cx;hy=cy}
  else{
    const e=E[active];zm=e.z;[fx,fy]=e.f;
    if(narrow){F=Math.min(vw-32,(vh-NAV-FOOT)*.34);hx=vw/2;hy=NAV+12+F/2}
    else{F=Math.min(vh-NAV-FOOT-48,vw*.46);hx=vw-F/2-vw*.05;hy=NAV+(vh-NAV-FOOT)/2}
  }
  Object.assign(hero.style,{width:F+'px',height:F+'px',left:(hx-F/2)+'px',top:(hy-F/2)+'px'});
  const S=F*zm;
  Object.assign(pic.style,{width:S+'px',height:S+'px',left:(F/2-fx*S)+'px',top:(F/2-fy*S)+'px'});
  bubs.forEach(el=>{el.style.width=el.style.height=b+'px';el.style.left=(cx-b/2)+'px';el.style.top=(cy-b/2)+'px'});
  if(narrow)Object.assign(pw.style,{left:'12px',right:'12px',width:'auto',top:(NAV+12+F+10)+'px',alignItems:'flex-start'});
  else{
    const left=Math.max(20,vw*.05),imgLeft=hx-F/2;
    Object.assign(pw.style,{left:left+'px',right:'auto',width:Math.min(580,imgLeft-left-28)+'px',top:NAV+'px',alignItems:'center'});
  }
  if(stage===3&&active<0&&bubs[0].classList.contains('live'))placeBubbles(true,true);
}
function placeBubbles(spread,instant){
  bubs.forEach((el,i)=>{
    const a=(-90+i*72)*Math.PI/180;
    el.style.transitionDelay=instant?'0s':(spread?i*.045:0)+'s';
    el.style.transform=`translate3d(${spread?(Math.cos(a)*M.R).toFixed(1):0}px,${spread?(Math.sin(a)*M.R).toFixed(1):0}px,0) scale(${spread?1:.3})`;
  });
}
function spreadOut(delay){
  const t=++tk;
  setTimeout(()=>{
    if(t!==tk||stage!==3||active>=0)return;
    placeBubbles(true);
    setTimeout(()=>{if(t===tk&&stage===3&&active<0)bubs.forEach(el=>el.classList.add('live','front'))},850);
  },delay);
}

function palette(k){
  if(!imgEl)return;
  const e=E[k],W=imgEl.naturalWidth,H=imgEl.naturalHeight,rw=W/e.z,rh=H/e.z;
  const sx=Math.max(0,Math.min(W-rw,e.f[0]*W-rw/2)),sy=Math.max(0,Math.min(H-rh,e.f[1]*H-rh/2));
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  x.drawImage(imgEl,sx,sy,rw,rh,0,0,64,64);
  const d=x.getImageData(0,0,64,64).data,m={};
  for(let i=0;i<d.length;i+=4){const key=(d[i]>>5)*64+(d[i+1]>>5)*8+(d[i+2]>>5);const o=m[key]||(m[key]={n:0,r:0,g:0,b:0});o.n++;o.r+=d[i];o.g+=d[i+1];o.b+=d[i+2]}
  const arr=Object.values(m).sort((a,b)=>b.n-a.n).map(o=>[o.r/o.n,o.g/o.n,o.b/o.n]),out=[];
  for(const o of arr){if(out.every(p=>Math.hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2])>48))out.push(o);if(out.length===5)break}
  pal[k]=out.map(o=>'#'+o.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase());
}
const im=new Image();im.onload=()=>{imgEl=im;E.forEach((_,k)=>palette(k))};im.src=IMG;

let actx=null;
function playSoftTap(){
  try{
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    if(!actx)actx=new C();
    if(actx.state==='suspended')actx.resume();
    const t=actx.currentTime;
    const o=actx.createOscillator(),g=actx.createGain();
    o.type='triangle';
    o.frequency.setValueAtTime(540,t);
    o.frequency.exponentialRampToValueAtTime(240,t+.042);
    g.gain.setValueAtTime(.001,t);
    g.gain.linearRampToValueAtTime(.045,t+.005);
    g.gain.exponentialRampToValueAtTime(.0005,t+.048);
    o.connect(g);g.connect(actx.destination);
    o.start(t);o.stop(t+.05);
  }catch(e){}
}

async function playGong(btn){
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  if(!actx)actx=new C();
  if(actx.state==='suspended')await actx.resume();
  const now=actx.currentTime;
  const comp=actx.createDynamicsCompressor();
  comp.connect(actx.destination);
  const master=actx.createGain();
  master.gain.setValueAtTime(.001,now);
  master.gain.linearRampToValueAtTime(.72,now+.025);
  master.gain.exponentialRampToValueAtTime(.0008,now+4.5);
  master.connect(comp);
  const hit=actx.createOscillator(),hg=actx.createGain();
  hit.type='triangle';
  hit.frequency.setValueAtTime(195,now);
  hit.frequency.exponentialRampToValueAtTime(82,now+.12);
  hg.gain.setValueAtTime(.55,now);
  hg.gain.exponentialRampToValueAtTime(.001,now+.16);
  hit.connect(hg);hg.connect(comp);
  hit.start(now);hit.stop(now+.17);
  [[110,.45],[111.8,.4],[220,.3],[222.5,.25],[330,.18],[440,.12],[554.4,.07]].forEach(([freq,amp])=>{
    const o=actx.createOscillator(),g=actx.createGain();
    o.type='sine';o.frequency.setValueAtTime(freq,now);
    g.gain.setValueAtTime(amp,now);
    o.connect(g);g.connect(master);
    o.start(now);o.stop(now+4.6);
  });
  if(btn){
    const sp=btn.querySelector('span');
    if(sp){sp.textContent='Memutar Simulasi Gong...';setTimeout(()=>{if(document.body.contains(sp))sp.textContent='Dengarkan Simulasi Gong'},2600)}
  }
}

function go(n){
  playSoftTap();
  stage=n;document.body.dataset.stage=n;
  if(n===3)enterOrbit();
  if(n===1)resetToIntro();
}
function enterOrbit(){
  active=-1;layout();
  bubs.forEach(el=>{el.classList.remove('live','front');el.classList.add('notr')});
  placeBubbles(false,true);
  void bubsEl.offsetWidth;
  bubs.forEach(el=>el.classList.remove('notr'));
  spreadOut(480);
}
function resetToIntro(){
  tk++;active=-1;
  panel.classList.remove('open');
  document.body.classList.remove('detail');
  closeModal();closePdf();pb++;
  $('#veil').classList.remove('on');$('#big').style.opacity='0';$('#cnt').classList.remove('hide');
  bubs.forEach(el=>el.classList.remove('live','front'));
  const s1=$('#s1');s1.classList.remove('boot');void s1.offsetWidth;s1.classList.add('boot');
  layout();
}
function setSlide(n){
  activeSlide=n;
  panel.querySelectorAll('.sl').forEach((s,i)=>s.classList.toggle('on',i===n));
  panel.querySelectorAll('.tabs button').forEach((b,i)=>b.classList.toggle('on',i===n));
  panel.scrollTop=0;
}
function openDetail(i){
  playSoftTap();
  const wasDetail=document.body.classList.contains('detail');
  active=i;activeSlide=0;tk++;const e=E[i];
  const isNew=!seen.has(i);seen.add(i);updateProg();
  if(isNew)$('#cnt').classList.add('hide');
  bubs.forEach(el=>el.classList.remove('live','front'));
  placeBubbles(false);
  document.body.classList.add('detail');
  const sw=(pal[i].length?pal[i]:['#44403C','#57534E','#78716C','#A8A29E','#D6D3D1']).map(h=>`<div><i style="background:${h}"></i><span>${h}</span></div>`).join('');
  panel.innerHTML=`<div class="top"><div class="navg"><button class="back" id="back" type="button">← Kembali</button><div class="tabs"><button class="on" type="button" data-t="0">1 · Referensi</button><button type="button" data-t="1">2 · Umum</button></div></div>
    <div class="navg"><button class="elnav" id="prevEl" type="button" title="Elemen sebelumnya" aria-label="Elemen sebelumnya">‹</button><button class="elnav" id="nextEl" type="button" title="Elemen berikutnya" aria-label="Elemen berikutnya">›</button></div></div>
   <div class="sl on">
    <p class="kick">Elemen ${i+1} dari 5</p><h2>${esc(e.k)}</h2>
    <h3>Pengertian</h3>${e.defs.map(d=>{const ri=refIdx(d[1]);const hr=ri>=0?scholarUrl(REFS[ri]):'#';return `<p class="d">${esc(d[0])} <a class="cite" href="${hr}" target="_blank" rel="noopener" title="Cari di Google Scholar">(${esc(d[1])})</a></p>`}).join('')}
    ${e.note?`<p class="note">Catatan: ${esc(e.note)}</p>`:''}
    ${i===1?'<button class="snd" id="gongBtn" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg><span>Dengarkan Simulasi Gong</span></button>':''}
    <h3>Color Palette</h3><div class="sw">${sw}</div>
    <div class="nx"><button type="button" data-t="1">Lanjut ke Slide 2 →</button></div>
   </div>
   <div class="sl">
    <p class="kick">Penjelasan umum · Elemen ${i+1}</p><h2>${esc(e.k)}</h2>
    <h3>Gambaran umum</h3>${e.gen.map(t=>`<p class="d">${esc(t)}</p>`).join('')}
    <div class="chips">${e.chips.map(c=>`<span>${esc(c)}</span>`).join('')}</div>
    <h3>Dokumentasi Visual</h3><figure class="gfig"><img src="${e.slot}" alt="${esc(e.k)}" decoding="async"></figure>
    <p class="note">Penjelasan pada slide ini berasal dari pengetahuan umum, bukan dari PDF jurnal.</p>
    <div class="nx"><button type="button" data-t="0">← Kembali ke Slide 1</button></div>
   </div>`;
  panel.scrollTop=0;
  $('#back').onclick=closeDetail;
  $('#prevEl').onclick=()=>openDetail((i+E.length-1)%E.length);
  $('#nextEl').onclick=()=>openDetail((i+1)%E.length);
  if($('#gongBtn'))$('#gongBtn').onclick=function(){playGong(this)};
  panel.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{playSoftTap();setSlide(+b.dataset.t)});
  layout();
  if(wasDetail)panel.classList.add('open');
  else setTimeout(()=>{if(active===i)panel.classList.add('open')},380);
  if(isNew)setTimeout(()=>{if(active===i&&stage===3)celebrate(seen.size);else $('#cnt').classList.remove('hide')},1200);
}

// Gestur swipe horizontal pada panel detail untuk berpindah Slide 1 & 2 di layar sentuh
(function(){
  let sx=0,sy=0;
  panel.addEventListener('touchstart',e=>{
    if(e.touches.length!==1)return;
    sx=e.touches[0].clientX;
    sy=e.touches[0].clientY;
  },{passive:true});
  panel.addEventListener('touchend',e=>{
    if(active<0||!e.changedTouches.length)return;
    const dx=e.changedTouches[0].clientX-sx;
    const dy=e.changedTouches[0].clientY-sy;
    if(Math.abs(dx)>56&&Math.abs(dx)>Math.abs(dy)*1.5){
      if(dx<0&&activeSlide===0){playSoftTap();setSlide(1)}
      else if(dx>0&&activeSlide===1){playSoftTap();setSlide(0)}
    }
  },{passive:true});
})();

let pb=0;
function celebrate(n){
  const big=$('#big'),veil=$('#veil'),cnt=$('#cnt'),t=++pb;
  cnt.textContent=n+'/5 dijelajahi';cnt.classList.add('hide');
  big.innerHTML=`<span class="n">${n}</span>/5 dijelajahi`;
  big.style.transition='none';big.style.opacity='0';
  const w=big.offsetWidth,h=big.offsetHeight,x=(innerWidth-w)/2,y=(innerHeight-h)/2;
  big.style.transform=`translate3d(${x}px,${y+16}px,0) scale(.94)`;
  void big.offsetWidth;
  veil.classList.add('on');
  big.style.transition='transform .75s cubic-bezier(.2,.8,.2,1),opacity .65s ease';
  big.style.opacity='1';big.style.transform=`translate3d(${x}px,${y}px,0) scale(1)`;
  setTimeout(()=>{
    if(t!==pb)return;
    const r=cnt.getBoundingClientRect(),sc=r.width/w;
    big.style.transition='transform .85s cubic-bezier(.65,0,.25,1),opacity .3s ease .65s';
    big.style.transform=`translate3d(${r.left}px,${r.top+r.height/2-h*sc/2}px,0) scale(${sc})`;
    big.style.opacity='0';
    veil.classList.remove('on');
    setTimeout(()=>{if(t===pb)cnt.classList.remove('hide')},800);
  },1750);
}
function closeDetail(){
  if(active<0||stage!==3)return;
  playSoftTap();
  panel.classList.remove('open');
  active=-1;
  document.body.classList.remove('detail');
  layout();
  spreadOut(650);
}

const MODALS={
  tentang:()=>`<p class="kick">Tentang</p><h2>Nirmana Nusantara</h2>
    <dl class="info"><dt>Nama</dt><dd>Ivan Permana Kusuma</dd><dt>NIM</dt><dd>2690343065</dd><dt>Kelas</dt><dd>RJ26B</dd>
    <dt>Mata Kuliah</dt><dd>Nirmana Dwimatra</dd><dt>Dosen</dt><dd>Ibu Pratiwi Kusumowardhani, S.Ds., M.Ds.</dd><dt>Tahun</dt><dd>2026</dd></dl>
    <h3>Tujuan</h3><p class="d">Memperkenalkan kekayaan dan keragaman budaya Indonesia melalui representasi visual ragam budaya Nusantara. Sekaligus menjadi sarana eksplorasi kreativitas dalam mengolah unsur-unsur budaya ke dalam karya seni.</p>
    <h3>Konsep</h3><p class="d">Mengusung konsep Nirmana Keragaman Budaya yang merangkum berbagai identitas dan karakteristik budaya Nusantara. Seluruh elemen disusun menjadi satu kesatuan komposisi visual yang harmonis.</p>
    <h3>Teknik Pembuatan</h3><p class="d">Dibuat secara manual dengan teknik melukis menggunakan cat poster Sakura. Menggunakan lima warna utama, yaitu merah, biru, kuning, hitam, dan putih, yang dikombinasikan untuk menghasilkan variasi warna sesuai kebutuhan karya.</p>`,
  referensi:()=>`<p class="kick">Referensi</p><h2>Daftar Pustaka</h2><p class="d ph3">Klik sumber untuk menelusuri di Google Scholar.</p>
    <ol class="refs">${REFS.map(r=>`<li><a class="refa" href="${scholarUrl(r)}" target="_blank" rel="noopener"><b>${esc(r.a)}</b> — ${esc(r.t)} <em>(${esc(r.p)})</em><span class="op">Buka di Google Scholar ↗</span></a></li>`).join('')}</ol>`,
  kontak:()=>`<p class="kick">Kontak</p><h2>Hubungi Saya</h2>
    <dl class="info"><dt>Email</dt><dd><a href="mailto:ivanpermanakusuma@gmail.com">ivanpermanakusuma@gmail.com</a></dd>
    <dt>Instagram</dt><dd><a href="https://instagram.com/lvansq" target="_blank" rel="noopener">@lvansq</a></dd><dt>Lokasi</dt><dd>Kota Bogor</dd></dl>
    <h3>Kirim Pesan</h3>
    <div class="frm"><label>Nama<input id="fn" type="text" placeholder="Nama Anda" autocomplete="name"></label>
    <label>Pesan<textarea id="fm" placeholder="Tulis pesan..."></textarea></label><button type="button" id="fs">Kirim lewat Email</button><p id="fmsg"></p></div>`
};
function openModal(name){
  playSoftTap();
  mc.innerHTML=MODALS[name]();
  mc.querySelectorAll('li[data-r]').forEach(li=>{const f=()=>openPdf(+li.dataset.r);li.onclick=f;li.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();f()}}});
  const fs=$('#fs');
  if(fs)fs.onclick=()=>{
    const n=$('#fn').value.trim(),m=$('#fm').value.trim();
    if(!m){$('#fmsg').textContent='Tulis pesan terlebih dahulu.';return}
    location.href='mailto:ivanpermanakusuma@gmail.com?subject='+encodeURIComponent('Pesan dari web Nirmana Nusantara')+'&body='+encodeURIComponent((n?'Nama: '+n+'\n\n':'')+m);
    $('#fmsg').textContent='Membuka aplikasi email Anda...';
  };
  modal.classList.add('show');modal.setAttribute('aria-hidden','false');
}
function closeModal(){modal.classList.remove('show');modal.setAttribute('aria-hidden','true')}
const pdfv=$('#pdfv'),pdfBlob={};let pdfCur=-1;
function openPdf(i){
  if(i<0)return;
  pdfCur=i;const r=REFS[i],src=pdfBlob[i]||r.pdf;
  $('#ptitle').textContent=r.a+' — '+r.t;
  $('#pnew').href=src;
  const sch='https://scholar.google.com/scholar?q='+encodeURIComponent(r.a+' '+r.t);
  $('#pbody').innerHTML=`<object data="${src}" type="application/pdf"><div class="pfb"><p>PDF belum dapat ditampilkan di sini.</p><p>Letakkan file di <code>${r.pdf}</code> (satu folder dengan index.html), pilih dari perangkat Anda, atau telusuri di Google Scholar.</p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="pb" id="pick2" type="button">Pilih file PDF</button><a class="pb" href="${sch}" target="_blank" rel="noopener">Cari di Google Scholar ↗</a></div></div></object>`;
  const p2=$('#pick2');if(p2)p2.onclick=()=>$('#pfile').click();
  pdfv.classList.add('show');pdfv.setAttribute('aria-hidden','false');
}
function closePdf(){
  pdfv.classList.remove('show');pdfv.setAttribute('aria-hidden','true');
  setTimeout(()=>{if(!pdfv.classList.contains('show'))$('#pbody').innerHTML=''},400);
}
$('#px').onclick=closePdf;
$('#pfile').onchange=ev=>{const f=ev.target.files[0];if(!f)return;pdfBlob[pdfCur]=URL.createObjectURL(f);ev.target.value='';openPdf(pdfCur)};

document.querySelectorAll('#menu [data-m]').forEach(b=>b.onclick=()=>openModal(b.dataset.m));
$('#replay').onclick=()=>go(1);
$('#brand').onclick=()=>closeDetail();
$('#mx').onclick=()=>{playSoftTap();closeModal()};
modal.onclick=ev=>{if(ev.target===modal){playSoftTap();closeModal()}};

const act=(el,fn)=>{el.onclick=fn;el.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();fn()}}};
act($('#welcome'),()=>stage===1&&go(2));
act($('#go3'),()=>stage===2&&go(3));
addEventListener('keydown',ev=>{if(ev.key==='Escape'){if(pdfv.classList.contains('show'))closePdf();else if(modal.classList.contains('show'))closeModal();else closeDetail()}});
if(matchMedia('(hover:hover)').matches)document.body.classList.add('hov');
addEventListener('orientationchange',()=>setTimeout(layout,250));
addEventListener('resize',layout);
layout();

$('#backHome').addEventListener('click',ev=>{
  ev.preventDefault();
  try{
    const k='inp_card_states',s=JSON.parse(sessionStorage.getItem(k))||{};
    s[1]='done';
    sessionStorage.setItem(k,JSON.stringify(s));
  }catch(e){}

  let target=new URL('../index.html#beranda',location.href).href;
  try{
    if(document.referrer){
      const ref=new URL(document.referrer);
      if(ref.origin===location.origin&&!ref.pathname.includes('/nirmana-nusantara/')){
        ref.hash='#beranda';
        target=ref.href;
      }
    }
  }catch(e){}

  location.href=target;
});