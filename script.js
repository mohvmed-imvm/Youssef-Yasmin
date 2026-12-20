// كل اللي بتغيره لكل زبون هنا: الاسم والكلام وأسماء الصور والأغنية
var CONFIG = {
  to: "TO",
  name: "Youssef",
  greetName: "Youssef",
  coverTitle: "OUR|MEMORIES",   // عنوان الغلاف (إنجليزي) و | يعني سطر جديد
  song: "ScreenRecording_12-20-2026 17-10-32_1.m4a",
  photos: [
    "photo1.jpg",
    "photo2.jpg",
    "photo3.jpg",
    "photo4.jpg",
    "photo5.jpg",
    "photo6.jpg",
    "photo7.jpg"
  ],
  caption1: "اول صوره لينا مع اول خروجه كانت فيها فيها ميكس مشاعر رهيبه كنت حسا أن فراشه اليوم ال كنت بتقولي في احنا صحاب وعنيك بتقول عكس كده زي م متعوده اقولك كل سنه ونت طيب بطريقه مختلفه",
  caption2: "عمري مهنسي يوم مجتلي من اكتوبر مخصوص كورس الماني بتاعي وصلحتني وجبتلي ورد بحبو عوزا اقولك اني بحبك اوي أوي كل سنه ونت معايا وحبيبي وصحبي واخويا  أن شاء الله سنه جديده واشوفك أنجح واحد ف دنيا كلها نا ديما واثقه فيك",
  caption3: "اجمل يوم ف حياتي يوم قرائه فتحتنا حسيت اني اتولدت جديد",
  caption4: "بحبك",
  message: "كل سنة وأنت أجمل حاجة في يومي. الكتاب ده صغير، بس اللي جواه كبير.",
  letter: [
    "يوسف",
    "كل سنة وانت معايا، وكل سنة قلبك الحلو ده بياخدني مكان أحسن.",
    "مهما كتبت مش هعرف أوصف، بس عايزاك تعرف إني بشكر ربنا عليك كل يوم.",
    "عقبال سنين كتير وأنا جنبك."
  ],
  signature: "من كل قلبي",
  closing: "كل سنة وانت أحلى حاجة في حياتي",
  finalPhoto: 0,
  wish: "كل سنة وانت حبيبي. كل شمعة بتنطفي وأنا بتمنى أفضل معاك سنة كمان",
  credits: "",
  password: "199"   // الباسوورد بتاع الزبون
};

/* رسم خطوط البصمة */
(function(){
  var g=document.getElementById('fpR'); if(!g) return;
  var NS='http://www.w3.org/2000/svg', seed=23;
  function rnd(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
  function add(d,dash){ var p=document.createElementNS(NS,'path'); p.setAttribute('d',d);
    if(dash){ p.setAttribute('pathLength','100'); p.setAttribute('stroke-dasharray',dash); }
    g.appendChild(p); }
  for(var i=1;i<=12;i++){
    var r=i*3.1, l=50-r, rt=50+r*.96, y=48+i*.35, flare=i*i*.09;
    add('M'+(l-flare)+' 96 C'+(l-flare*.2)+' 78 '+l+' 66 '+l+' '+y+
        ' C'+l+' '+(y-r*1.38)+' '+rt+' '+(y-r*1.38)+' '+rt+' '+y+
        ' C'+rt+' '+(y+14)+' '+(rt+flare*.5)+' 76 '+(rt+flare*1.3)+' 94',
        (22+rnd()*30).toFixed(1)+' 2.4 '+(14+rnd()*24).toFixed(1)+' 2.4');
  }
  add('M50 49 V63');
})();


(function(){
'use strict';
var D=document, $=function(i){return D.getElementById(i)};
var C = (typeof CONFIG!=='undefined')?CONFIG:{};
function idle(fn){ if(window.requestIdleCallback) requestIdleCallback(fn,{timeout:1500}); else setTimeout(fn,700); }
var gs=$('gs'), sky=$('sky'), ctx=sky.getContext('2d');
var W=0,H=0,DPR=1,last=0,started=false,unlocked=false;
var glowS={}, stars=[], sparkles=[], amb=[], bgL=[], greet=[], greetOn=false, gFade=1, greetDone=false, greetFading=false;

function rnd(a,b){return a+Math.random()*(b-a)}

/* ── placeholder photos ───────────────────────────── */
function ph(){
  var s='<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">'
   +'<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">'
   +'<stop offset="0" stop-color="#f7ddc9"/><stop offset=".55" stop-color="#e9c3ab"/><stop offset="1" stop-color="#cf9f88"/>'
   +'</linearGradient></defs><rect width="400" height="500" fill="url(#g)"/>'
   +'<circle cx="200" cy="196" r="64" fill="#fff" opacity=".28"/>'
   +'<circle cx="200" cy="196" r="34" fill="#fff" opacity=".22"/>'
   +'<rect x="150" y="300" width="100" height="7" rx="3.5" fill="#fff" opacity=".4"/>'
   +'<text x="200" y="352" font-size="21" text-anchor="middle" fill="#8a6146" font-family="sans-serif">صورتك هنا</text>'
   +'</svg>';
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
}
var PLACEHOLDER=ph();

/* ── build pages ──────────────────────────────────── */
function photoPage(el,idx,cap){
  var src=(C.photos&&C.photos[idx])?C.photos[idx]:PLACEHOLDER;
  el.innerHTML='<div class="frame"><img alt="" src="'+src+'"></div>'+(cap?'<div class="cap">'+cap+'</div>':'');
}
/* ── scrapbook cover (all code, no image). change C.coverTitle for the title ── */
function buildCover(){
  var lines=(C.coverTitle||'OUR|MEMORIES').split('|');
  var bgs=['#fffaf2','#5b9be0','#ff6f61','#8fd6a0','#fffaf2','#ff9fcf','#2b2b30','#7cc4f2','#ffd166','#fffaf2'];
  var fgs={'#fffaf2':'#e2453c','#5b9be0':'#fff','#ff6f61':'#fff','#8fd6a0':'#1f6b3f','#ff9fcf':'#8c1f5c','#2b2b30':'#ffd166','#7cc4f2':'#fff','#ffd166':'#6b2a0e'};
  var fonts=['Georgia,serif','"Arial Black",Impact,sans-serif','"Courier New",monospace','"Trebuchet MS",sans-serif','Impact,"Arial Narrow",sans-serif','"Times New Roman",serif','"Comic Sans MS","Marker Felt",cursive','Verdana,sans-serif'];
  var seed=11; function r(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
  var t=$('cTitle'); t.innerHTML='';
  lines.forEach(function(L,li){
    var row=D.createElement('div'); row.className='c-row';
    var w=li===0?38:(236/L.length-2);
    L.split('').forEach(function(ch,i){
      var d=D.createElement('div'); d.className='sc';
      var bg=bgs[Math.floor(r()*bgs.length)];
      var h=w*(1.1+r()*.35);
      d.style.cssText='width:'+w.toFixed(0)+'px;height:'+h.toFixed(0)+'px;background:'+bg+';color:'+fgs[bg]+';font:'+(r()>.5?'900':'700')+' '+(h*.66).toFixed(0)+'px '+fonts[Math.floor(r()*fonts.length)]+';transform:translateY('+(r()*8-4).toFixed(1)+'px) rotate('+(r()*14-7).toFixed(1)+'deg)';
      d.textContent=ch; row.appendChild(d);
    });
    t.appendChild(row);
  });
  var NS='http://www.w3.org/2000/svg', st=$('cStk'); st.innerHTML='';
  var HC=['#ff5fa2','#f48fb1','#e8467c','#7fd1a3','#6bb6f0','#ffb74d','#b388eb','#ff7a7a'];
  var P=[[34,34,18],[250,30,22],[88,22,16],[148,34,14],[212,56,16],[40,86,20],[262,92,18],[116,76,13],[60,128,14],[270,138,16],
    [30,300,18],[84,332,20],[150,318,14],[226,322,18],[262,296,16],[46,368,16],[112,376,22],[200,372,16],[258,360,20],[168,352,12],[24,196,12],[276,214,14],[72,266,15],[238,268,14],[18,142,10],[286,190,10]];
  P.forEach(function(p,i){
    var x=p[0],y=p[1],z=p[2], kind=i%3;
    if(kind===2){
      var g=D.createElement('i'); var c=['#b57be0','#ffb347','#e8467c','#5fc3ee','#7fd1a3'][i%5];
      g.style.cssText='left:'+(x-z/2)+'px;top:'+(y-z/2)+'px;width:'+z+'px;height:'+z+'px;background:radial-gradient(circle at 32% 30%,#fff 0 8%,'+c+' 30%,rgba(60,20,50,.7) 100%)';
      st.appendChild(g); return;
    }
    var sv=D.createElementNS(NS,'svg'); sv.setAttribute('viewBox','0 0 24 22'); sv.style.cssText='left:'+(x-z/2)+'px;top:'+(y-z/2)+'px;width:'+z+'px;height:'+(z*22/24)+'px;transform:rotate('+((i*37)%50-25)+'deg)';
    var c2=HC[i%HC.length], c3=HC[(i+3)%HC.length], id='hp'+i;
    sv.innerHTML='<defs><pattern id="'+id+'" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="'+c2+'"/><circle cx="3" cy="3" r="1.4" fill="'+c3+'"/></pattern></defs>'
      +'<path d="M12 21C5 15.5 1 12 1 7.4 1 4 3.5 1.8 6.4 1.8c2.2 0 4.2 1.2 5.6 3.2 1.4-2 3.4-3.2 5.6-3.2C20.5 1.8 23 4 23 7.4 23 12 19 15.5 12 21z" fill="'+(i%2?'url(#'+id+')':c2)+'" stroke="rgba(255,255,255,.75)" stroke-width="1.2"/><path d="M6 5.5q2-1.6 3.4-.4" stroke="rgba(255,255,255,.7)" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
    st.appendChild(sv);
  });
}
function fillPages(){
  buildCover();
  photoPage($('pg1'),0,C.caption1);
  $('pg1').insertAdjacentHTML('afterbegin','<div class="to">'+(C.to||'')+' '+(C.name||'')+'</div>');
  photoPage($('pg2'),1,C.caption2);
  photoPage($('pg3'),2,C.caption3);
  photoPage($('pg4'),3,C.caption4);
  $('pg5').innerHTML='<div class="orn">✦</div><div class="msg-t">'+(C.message||'')+'</div>'
    +(C.signature?'<div class="sig">'+C.signature+'</div>':'');
  var ltr=(C.letter&&C.letter.length)?C.letter:["حط كلامك هنا"];
  $("pgL").innerHTML='<div class="lt-orn">✦</div><div class="lt-body">'
    +ltr.map(function(x){return "<p>"+x+"</p>"}).join("")+'</div><div class="lt-hr"></div>';
  $('base').innerHTML='<div class="gs-pg"><div class="orn">✦</div>'
    +'<div class="last-name">'+(C.name||'')+'</div><div class="rule"></div></div>';
  var cr=C.credits||''; $('credit').textContent=cr;
  if(!cr){ $('credit').style.display='none'; }   /* no name on the page unless the config asks for one */
}

/* ── canvas ───────────────────────────────────────── */
function makeGlow(){
  var cols=['255,214,150','255,186,124','255,150,180','255,236,196','255,120,170','255,204,120'];
  for(var k=0;k<cols.length;k++){
    var cv=D.createElement('canvas'); cv.width=cv.height=64; var g2=cv.getContext('2d');
    var rg=g2.createRadialGradient(32,32,0,32,32,32);
    rg.addColorStop(0,'rgba('+cols[k]+',.95)'); rg.addColorStop(.28,'rgba('+cols[k]+',.46)');
    rg.addColorStop(.58,'rgba('+cols[k]+',.14)'); rg.addColorStop(1,'rgba('+cols[k]+',0)');
    g2.fillStyle=rg; g2.fillRect(0,0,64,64); glowS[cols[k]]=cv;
  }
}
function makeStars(){
  if(!glowS['255,214,150']) makeGlow();
  /* warm bokeh lights, not a cold night sky */
  stars=[]; var n=Math.min(120,Math.round(W*H/5400));
  var bc=['255,214,150','255,186,124','255,150,180','255,236,196','255,120,170','255,204,120'];
  for(var i=0;i<n;i++){ var big=i<8; stars.push({x:rnd(0,W),y:rnd(0,H),r:big?rnd(6,13):rnd(1.1,4.2),p:rnd(0,6.28),s:rnd(.4,1.7),v:big?rnd(.04,.14):rnd(.05,.30),c:bc[i%bc.length],big:big}); }
  sparkles=[]; for(var k=0;k<15;k++) sparkles.push({x:rnd(0,W),y:rnd(0,H),r:rnd(2.6,6),p:rnd(0,6.28),s:rnd(.6,1.9),v:rnd(.04,.16)});
}
function drawStars(t){
  ctx.save(); ctx.globalCompositeOperation='lighter';
  for(var i=0;i<stars.length;i++){
    var s=stars[i], a=.22+.62*(.5+.5*Math.sin(t*.0009*s.s+s.p));
    s.y+=s.v; if(s.y>H+s.r){s.y=-s.r;s.x=rnd(0,W)}
    var spr=glowS[s.c]||glowS['255,214,150'], rr=s.r*(s.big?4.2:3.4);
    ctx.globalAlpha=Math.min(1,a*(s.big?.42:.85));
    ctx.drawImage(spr,s.x-rr,s.y-rr,rr*2,rr*2);
    ctx.globalAlpha=1;
  }
  for(var j=0;j<sparkles.length;j++){
    var q=sparkles[j]; q.y+=q.v; if(q.y>H+8){q.y=-8;q.x=rnd(0,W)}
    var tw=.15+.85*(.5+.5*Math.sin(t*.0017*q.s+q.p));
    ctx.save(); ctx.translate(q.x,q.y); ctx.rotate(t*.0003*q.s);
    var R=q.r*(.7+.5*tw), r2=R*.17;
    ctx.beginPath(); ctx.moveTo(0,-R); ctx.quadraticCurveTo(r2,-r2,R,0); ctx.quadraticCurveTo(r2,r2,0,R);
    ctx.quadraticCurveTo(-r2,r2,-R,0); ctx.quadraticCurveTo(-r2,-r2,0,-R); ctx.closePath();
    ctx.fillStyle='rgba(255,248,220,'+(tw*.85).toFixed(3)+')'; ctx.fill();
    ctx.beginPath(); ctx.arc(0,0,R*1.8,0,6.283); ctx.fillStyle='rgba(255,214,150,'+(tw*.12).toFixed(3)+')'; ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
function initAmb(){
  amb=[]; var n=Math.max(14,Math.round(Math.min(32,W*H/13500)));
  var ac=['255,224,150','255,150,190','255,248,225','255,190,110','255,120,170'];
  for(var i=0;i<n;i++) amb.push({x:rnd(0,W),y:rnd(0,H),r:rnd(2.2,5),v:rnd(7,26),rot:rnd(0,6.28),vr:rnd(-.025,.025),c:ac[i%ac.length],sw:rnd(0,6.28),a:rnd(.30,.62)});
}
function drawAmb(dt){
  if(!amb.length) return;
  for(var i=0;i<amb.length;i++){
    var p=amb[i]; p.y+=p.v*dt/60; p.x+=Math.sin(p.y*.012+p.sw)*.4*dt; p.rot+=p.vr*dt;
    if(p.y>H+10){ p.y=-10; p.x=rnd(0,W); }
    ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot); ctx.scale(1,Math.cos(p.y*.014+p.sw));
    ctx.fillStyle='rgba('+p.c+','+p.a.toFixed(2)+')'; ctx.fillRect(-p.a*4,-p.r,p.a*8,p.r*2);
    ctx.restore();
  }
}
function buildBunting(){
  var box=$('buntF'); if(!box||box.childNodes.length) return;
  var bc=['#f5c25b','#ff7fa8','#fff2e0','#ff9cc4','#ffb347','#ffe6b8'], n=15;
  for(var i=0;i<n;i++){
    var p=i/(n-1), d=D.createElement('i');
    d.style.cssText='left:'+(p*100).toFixed(2)+'%;top:'+(7+Math.sin(Math.PI*p)*17).toFixed(1)+'px;width:21px;height:26px;background:'+bc[i%bc.length]+
      ';transform:translateX(-50%) rotate('+((p-.5)*10).toFixed(1)+'deg)';
    box.appendChild(d);
  }
}
/* ── greeting: 3-2-1, dot rain, one word at a time ── */
var seq=[], seqT0=0, seqEnd=0, rain=[], rainA=0;
function initRain(){
  rain=[]; var rc=['255,226,150','255,150,190','255,248,225','255,190,110','255,120,170'];
  var n=Math.max(30,Math.min(62,Math.round(W*H/5400)));
  for(var i=0;i<n;i++){
    rain.push({x:Math.random()*W, y:Math.random()*(H*2)-H, r:2.4+Math.random()*3.4, v:40+Math.random()*130,
      a:.6+Math.random()*.4, rot:Math.random()*6.28, vr:(Math.random()-.5)*.09,
      c:rc[i%rc.length], sw:Math.random()*6.28, kind:i%4===0?1:0});
  }
}
function buildGreeting(){
  var nm=(C.greetName||C.name||'NAME');
  /* pacing: lead-in breath, 1.5s per number (5..1), a breath, then the words slower (total 17.7s) */
  var P=[['',700,0],['5',900,1],['4',900,1],['3',900,1],['2',900,1],['1',900,1],['',800,0],['HAPPY',1000,0],['BIRTHDAY',1500,0],['TO',1000,0],['',500,0],[nm,3000,0]];
  seq=[]; var t=0;
  for(var i=0;i<P.length;i++){ seq.push({txt:P[i][0],t0:t,d:P[i][1],num:P[i][2]}); t+=P[i][1]; }
  seqEnd=t; seqT0=performance.now(); initRain(); rainA=0;
  greetOn=true; gFade=1; greetDone=false; greetFading=false;
}
function easeBack(x){ var c1=1.9,c3=c1+1; return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2); }
function drawGreet(dt,t){
  if(!greetOn) return;
  var now=performance.now()-seqT0;
  /* dot rain */
  if(greetFading) rainA=Math.max(0,rainA-dt*.011); else rainA=Math.min(1,rainA+dt*.03);
  if(rainA>0){
    for(var i=0;i<rain.length;i++){
      var r=rain[i]; r.y+=r.v*dt/60; r.x+=Math.sin((r.y+r.sw*40)*.02)*.45*dt; r.rot+=r.vr*dt;
      if(r.y>H+14){ r.y=-14; r.x=Math.random()*W; r.v=40+Math.random()*130; }
      var al=r.a*rainA;
      ctx.save(); ctx.translate(r.x,r.y); ctx.rotate(r.rot);
      ctx.fillStyle='rgba('+r.c+','+al.toFixed(3)+')';
      ctx.shadowColor='rgba('+r.c+',.75)'; ctx.shadowBlur=r.kind?9:5;
      if(r.kind){ ctx.beginPath(); ctx.arc(0,0,r.r*.6,0,6.283); ctx.fill(); }
      else { ctx.scale(1,Math.cos(r.y*.02+r.sw)); ctx.fillRect(-r.r/2,-r.r*.95,r.r,r.r*1.9); }
      ctx.restore();
    }
  }
  if(greetFading){ if(rainA<=0) greetOn=false; return; }
  /* current word */
  var cur=null; for(var j=0;j<seq.length;j++){ if(now>=seq[j].t0&&now<seq[j].t0+seq[j].d){ cur=seq[j]; break; } }
  if(cur){
    var p=(now-cur.t0)/cur.d, sc, al2;
    var pin=Math.min(1,p*(cur.num?5:6));
    sc=(.55+.45*easeBack(pin))*(1+.07*p);
    al2=Math.min(1,p*9)*Math.min(1,(1-p)*8);
    var fs=cur.num?Math.min(W*.62,260):Math.min(W*.2,84);
    var font='900 '+fs+'px "Arial Black","Segoe UI Black","Helvetica Neue",Arial,sans-serif';
    ctx.font=font;
    var wdt=ctx.measureText(cur.txt).width, lim=W*.88;
    if(wdt>lim){ fs*=lim/wdt; font='900 '+fs+'px "Arial Black","Segoe UI Black","Helvetica Neue",Arial,sans-serif'; }
    ctx.save(); ctx.translate(W/2,H*.46); ctx.scale(sc,sc);
    ctx.font=font; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.globalAlpha=Math.max(0,al2);
    ctx.shadowColor='rgba(255,72,132,.92)'; ctx.shadowBlur=44;
    ctx.fillStyle='#ffbe45'; ctx.fillText(cur.txt,0,0);
    ctx.shadowColor='rgba(255,178,88,.95)'; ctx.shadowBlur=18; ctx.fillStyle='#ffd97a'; ctx.fillText(cur.txt,0,0);
    ctx.shadowBlur=0; ctx.fillStyle='rgba(255,248,224,.62)'; ctx.fillText(cur.txt,0,-fs*.02);
    ctx.restore();
  }
  if(now>=seqEnd&&!greetDone){ greetDone=true; onGreetingSettled(); }
}

function frame(t){
  if(!last) last=t;
  var dt=Math.min(2,Math.max(.4,(t-last)/16.67)); last=t;
  ctx.clearRect(0,0,W,H);
  drawStars(t); drawAmb(dt); drawGreet(dt,t); blowStep(dt); drawConf(dt);
  requestAnimationFrame(frame);
}

/* ── sizing ───────────────────────────────────────── */
var BOOK={closed:1,open:.62};
function layoutBook(){
  BOOK.closed=Math.min(W*.80/300,H*.52/420);
  BOOK.open=Math.min(W*.96/600,H*.40/420);
  applyBook();
}
var state='lock';
function applyBook(){
  var open=(state!=='closed'&&state!=='lock');
  $('bw').style.setProperty('--bs',(open?BOOK.open:BOOK.closed).toFixed(4));
  $('bw').style.setProperty('--bx',open?'0px':'-150px');
  $('book').style.setProperty('--ry',open?'0deg':'-7deg');
  $('book').style.setProperty('--rx',open?'0deg':'7deg');
}
function resize(){
  DPR=Math.min(window.devicePixelRatio||1,2);
  W=window.innerWidth; H=window.innerHeight;
  sky.width=Math.round(W*DPR); sky.height=Math.round(H*DPR);
  ctx.setTransform(DPR,0,0,DPR,0,0);
  makeStars(); initAmb(); layoutBook();
}

/* ── password lock ────────────────────────────────── */
var lastTxt='';
function setLockText(t,sub){
  if(t===lastTxt) return; lastTxt=t;
  var h=$('ltxt'); h.textContent=t;
  h.classList.remove('swap'); void h.offsetWidth; h.classList.add('swap');
  $('lsub').textContent=sub;
}
function buzz(p){ try{ if(navigator.vibrate) navigator.vibrate(p) }catch(e){} }
var pwIn=$('pwIn'), pwBox=$('pw'), pwDone=false;
function norm(x){ return String(x||'').trim().toLowerCase(); }
function tryPw(){
  if(pwDone) return;
  if(norm(pwIn.value)===norm(C.password)){
    pwDone=true; pwIn.blur(); pwBox.classList.add('ok');
    startAudio();   /* music starts the moment the password is right */
    setLockText('أهلاً بيكي','welcome');
    buzz([18,40,70]);
    $('flash').classList.add('go');
    setTimeout(unlock,480);
  } else {
    buzz([40,60,40]);
    pwBox.classList.remove('bad'); void pwBox.offsetWidth; pwBox.classList.add('bad');
    setLockText('الباسوورد غلط، جرّبي تاني','wrong password'); lastTxt='';
    pwIn.value=''; pwIn.focus();
  }
}
$('pwBtn').addEventListener('click',tryPw);
pwIn.addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); tryPw(); } });
pwIn.addEventListener('input',function(){ if(lastTxt!=='اول مره اتقابلنا') setLockText('شاطر كمل','هنفخك لو معرفتوش'); });

/* ── reveal ───────────────────────────────────────── */
function unlock(){
  if(unlocked) return; unlocked=true;
  $('lock').classList.add('out');
  buildBunting(); $('bunt').classList.add('on');
  setTimeout(function(){ $('lock').style.display='none'; },900);
  buildPages();   /* the book pages are needed later, never on the touch path */
  setTimeout(buildGreeting,260);
}
function onGreetingSettled(){
  setTimeout(function(){
    greetFading=true;
    $('char').classList.add('in');
    setTimeout(function(){
      $('char').classList.remove('in'); $('char').classList.add('out');
      state='closed'; applyBook();
      $('stage').classList.add('in'); $('bunt').classList.remove('on');
      $('credit').classList.add('on');
      setTimeout(function(){ hint('دوس على الكتاب'); },900);
    },1950);
  },450);
}

var heartPts=[];
function buildHeart(){
  /* real heart curve: x=16sin^3(t), y=13cos t-5cos 2t-2cos 3t-cos 4t. tiles sit on 3 nested outlines */
  var K=Math.min(W*.86/32,H*.34/29), ts=Math.min(W*.15,58), YM=-2.6;
  function P(t,sc){ var x=16*Math.pow(Math.sin(t),3), y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);
    return [x*K*sc,-(y-YM)*K*sc]; }
  heartPts=[];
  [[.90,.86],[.60,.92],[.30,1.0]].forEach(function(r){
    var N=240,pts=[],len=0,prev=null;
    for(var i=0;i<=N;i++){ var p=P(i/N*Math.PI*2,r[0]); if(prev) len+=Math.hypot(p[0]-prev[0],p[1]-prev[1]); pts.push([p[0],p[1],len]); prev=p; }
    var n=Math.max(3,Math.round(len/(ts*r[1])));
    for(var k=0;k<n;k++){ var target=len*k/n, j=0; while(j<pts.length-1&&pts[j][2]<target) j++; heartPts.push([pts[j][0],pts[j][1]]); }
  });
  heartPts.sort(function(a,b){return Math.atan2(a[1],a[0])-Math.atan2(b[1],b[0])});
  var hb=$('heart'); hb.innerHTML='';
  for(var i=0;i<heartPts.length;i++){
    var p=heartPts[i];
    var d=D.createElement('div'); d.className='gs-tile';
    d.style.setProperty('--t',ts.toFixed(1)+'px');
    d.style.setProperty('--x',p[0].toFixed(1)+'px');
    d.style.setProperty('--y',p[1].toFixed(1)+'px');
    d.style.setProperty('--r',(Math.random()*34-17).toFixed(1)+'deg');
    d.style.setProperty('--fr',(Math.random()*12-6).toFixed(1)+'deg');
    d.style.transitionDelay=(i*36)+'ms';
    var im=D.createElement('img'); im.alt='';
    im.src=(C.photos&&C.photos.length)?C.photos[i%C.photos.length]:PLACEHOLDER;
    d.appendChild(im); hb.appendChild(d);
  }
}
function showHeart(){
  state='heart';
  $('hint').classList.remove('on');
  buildHeart();
  $('stage').classList.add('away');
  var hb=$('heart');
  hb.classList.add('on');
  setTimeout(function(){ hb.classList.add('go'); },240);
  setTimeout(showGallery,240+heartPts.length*36+1500);
}
/* photo gallery: one photo at a time, swipe with the finger, then the cake */
var gal={i:0,n:0,x0:0,dx:0,drag:false,t:null,live:false,mv:0};
function buildGallery(){
  var ph=(C.photos&&C.photos.length)?C.photos:[PLACEHOLDER];
  var T=$('galT'), dots=$('galD'); T.innerHTML=''; dots.innerHTML='';
  gal.n=ph.length;
  for(var i=0;i<gal.n;i++){
    var s=D.createElement('div'); s.className='gs-gal-slide';
    var f=D.createElement('div'); f.className='gs-gal-ph';
    var im=D.createElement('img'); im.alt=''; im.draggable=false; im.onerror=(function(m){return function(){ m.onerror=null; m.src=PLACEHOLDER; }})(im); im.src=ph[i];
    f.appendChild(im); s.appendChild(f); T.appendChild(s);
    var d=D.createElement('div'); d.className='gs-gal-dot'; dots.appendChild(d);
  }
}
function galTimer(){
  if(gal.t){ clearTimeout(gal.t); gal.t=null; }
  if(!gal.live) return;
  var last=(gal.i===gal.n-1);
  gal.t=setTimeout(function(){
    gal.t=null; if(!gal.live) return;
    /* failsafe: if iPhone lost the finger-up event, don't stay stuck */
    if(gal.drag){ if(Date.now()-gal.mv<1200){ galTimer(); return; } gal.drag=false; }
    if(gal.i===gal.n-1) galDone(); else galSet(gal.i+1,true);
  }, last?5000:4200);
}
function galSet(i,anim){
  i=Math.max(0,Math.min(gal.n-1,i)); gal.i=i;
  var T=$('galT');
  T.style.transition=anim?'transform .5s cubic-bezier(.25,.9,.25,1)':'none';
  T.style.transform='translate3d('+(-i*100)+'%,0,0)';
  var ds=$('galD').children;
  for(var k=0;k<ds.length;k++) ds[k].className='gs-gal-dot'+(k===i?' on':'');
  var last=(i===gal.n-1);
  $('galHt').textContent=last?'يلا نكمل':'اسحب وشوف الصور';
  $('galH').className='gs-gal-hint on'+(last?' go':'');
  galTimer();
}
function showGallery(){
  state='gallery';
  $('heart').classList.add('fade');   /* the heart steps back so it never shows through the gap between photos */
  setTimeout(function(){ $('heart').style.display='none'; },1400);   /* free the GPU on iPhone */
  buildGallery(); gal.live=true;
  var g=$('gal'); g.className='gs-gal'; void g.offsetWidth; g.classList.add('in');
  galSet(0,false);
}
function galDone(){
  if(!gal.live) return;
  gal.live=false; state='galout';
  if(gal.t){ clearTimeout(gal.t); gal.t=null; }
  $('galH').className='gs-gal-hint';
  $('gal').classList.remove('in');
  setTimeout(showCake,520);
}
(function(){
  var g=$('gal');
  g.addEventListener('pointerdown',function(e){
    if(!gal.live) return;
    if(e.target.closest&&e.target.closest('#galH')) return;
    gal.drag=true; gal.x0=e.clientX; gal.dx=0; gal.mv=Date.now();
    try{ g.setPointerCapture(e.pointerId); }catch(er){}
    $('galT').style.transition='none';
    if(gal.t){ clearTimeout(gal.t); gal.t=null; }
  });
  g.addEventListener('pointermove',function(e){
    if(!gal.drag) return;
    gal.mv=Date.now();
    gal.dx=e.clientX-gal.x0;
    $('galT').style.transform='translate3d(calc('+(-gal.i*100)+'% + '+gal.dx.toFixed(1)+'px),0,0)';
  });
  function end(){
    if(!gal.drag) return; gal.drag=false;
    var w=W||390;
    if(gal.dx<-w*.14) galSet(gal.i+1,true);
    else if(gal.dx>w*.14) galSet(gal.i-1,true);
    else galSet(gal.i,true);
    gal.dx=0;
  }
  g.addEventListener('pointerup',end);
  g.addEventListener('pointercancel',end);
  g.addEventListener('lostpointercapture',end);
  $('galH').addEventListener('click',function(e){ e.stopPropagation(); if(gal.live&&gal.i===gal.n-1) galDone(); });
})();
function resetBook(){
  $('heart').classList.remove('go'); $('heart').classList.remove('on');
  $('hint').classList.remove('on');
  $('stage').classList.remove('away');
  state='closed'; applyBook();
  turnN=0;
  turn(4,false); setTimeout(function(){turn(3,false)},120); setTimeout(function(){turn(2,false)},240); setTimeout(function(){turn(1,false)},360);
  setTimeout(function(){ hint('دوس على الكتاب'); },700);
}

/* ── music ── */
var song=new Audio(C.song||'song.mp3'); song.loop=true; song.preload='auto';
var muted=false, wantPlay=false;
function tryPlay(){ if(wantPlay&&song.paused){ var p=song.play(); if(p&&p.catch) p.catch(function(){}); } }
function startAudio(){ wantPlay=true; tryPlay(); }
/* iPhone only allows sound right after a touch ends, so retry then */
['touchend','pointerup','click'].forEach(function(ev){ D.addEventListener(ev,tryPlay,true); });
function setVol(v){ try{ song.volume=v; }catch(e){} }
function swell(){ setVol(1); setTimeout(function(){ setVol(.8); },4500); }
$('snd').addEventListener('click',function(e){
  e.stopPropagation(); if(!wantPlay) startAudio();
  muted=!muted; song.muted=muted; $('snd').textContent=muted?'×':'♪'; $('snd').style.opacity=muted?.6:1;
});
$('snd').addEventListener('pointerdown',function(e){ e.stopPropagation(); });

/* ── cake, blow, confetti ── */
var conf=[], cakeReady=false, blow={on:false,p:0,done:false};
function showCake(){
  state='cake';
  $('heart').classList.add('lift');
  var ck=$('cake'); ck.classList.add('up');
  var fl=ck.querySelectorAll('.fl');
  [].forEach.call(fl,function(f,i){
    setTimeout(function(){ f.classList.add('lit'); f.querySelector('.glow').classList.add('on'); buzz(8); },1500+i*520);
  });
  setTimeout(function(){ hint('اطلب أمنيتك'); },1500+fl.length*520+300);
  setTimeout(function(){ cakeReady=true; hint('انفخ'); },1500+fl.length*520+300+2000);
}
function blowStep(dt){
  if(!cakeReady||blow.done) return;
  if(blow.on) blow.p=Math.min(1,blow.p+dt/54); else blow.p=Math.max(0,blow.p-dt/40);
  $('cake').style.setProperty('--lean',blow.p.toFixed(3));
  if(blow.on&&((blow.p*10|0)%3===0)&&Math.random()<.08) buzz(6);
  if(blow.p>=1) blowOut();
}
function smokeAt(el){
  var r=el.getBoundingClientRect(), g=gs.getBoundingClientRect();
  for(var k=0;k<3;k++){
    var d=D.createElement('div'); d.className='gs-smoke';
    d.style.left=(r.left-g.left+r.width/2+rnd(-4,4))+'px'; d.style.top=(r.top-g.top+r.height*.3)+'px';
    d.style.animationDelay=(k*.22)+'s'; gs.appendChild(d);
    setTimeout((function(n){ return function(){ if(n.parentNode) n.parentNode.removeChild(n); }; })(d),3200);
  }
}
function blowOut(){
  blow.done=true; blow.on=false; cakeReady=false;
  $('hint').classList.remove('on');
  var fl=$('cake').querySelectorAll('.fl');
  [].forEach.call(fl,function(f,i){
    setTimeout(function(){ smokeAt(f); f.classList.add('out'); f.querySelector('.glow').classList.remove('on'); },i*110);
  });
  $('cake').style.setProperty('--lean',0);
  buzz([20,40,60]);
  var f=$('flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go');
  setTimeout(function(){ burst(); swell(); },620);
  var parts=(String(C.wish||'').match(/[^.]+\.?/g)||[]).filter(Boolean);
  $('wish').innerHTML='<div class="card">'+parts.map(function(x){ return '<div>'+x+'</div>'; }).join('')+'</div>';
  setTimeout(function(){ $('wish').classList.add('on'); },900);
  setTimeout(finale,3600);
}
function finale(){
  var cols=[['#ff6fa8','#d93a7c'],['#ffd166','#e8a21a'],['#7cc4f2','#3a86d6'],['#b388eb','#7a4fd0'],['#8fd6a0','#3aa66a'],['#ff8a7a','#e0493b']];
  for(var i=0;i<9;i++){ (function(i){ setTimeout(function(){
    var b=D.createElement('div'); b.className='gs-balloon'; var c=cols[i%cols.length];
    b.style.cssText='left:'+(6+((i*37)%80))+'%;--s:'+(54+(i%3)*12)+'px;--c:'+c[0]+';--c2:'+c[1]+';--d:'+(7+(i%4))+'s;--dx:'+((i%2?1:-1)*(18+(i%3)*10))+'px';
    gs.appendChild(b); setTimeout(function(){ if(b.parentNode) b.parentNode.removeChild(b); },12000);
  },i*520); })(i); }
  setTimeout(function(){
    $('heart').classList.add('fade');
    var f=$('fin'); f.querySelector('img').src=(C.photos&&C.photos[C.finalPhoto||0])||PLACEHOLDER; f.classList.add('on');
    setTimeout(function(){ hint(C.closing||''); },1500);
    setTimeout(function(){ $('replay').classList.add('on'); },3000);
  },2600);
}
var replayBusy=false;
function replayNow(){
  if(replayBusy) return; replayBusy=true;
  song.pause();
  $('replay').classList.remove('on');
  $('hint').classList.remove('on');
  gs.style.transition='opacity .45s ease'; gs.style.opacity='0';
  /* a real reload is the only reset that is guaranteed clean: every timer, canvas, audio node and page state starts over */
  setTimeout(function(){ try{ location.reload(); }catch(e){} },480);
  setTimeout(function(){ gs.style.opacity='1'; replayBusy=false; },2600);
}
$('replay').addEventListener('pointerdown',function(e){ e.stopPropagation(); });
$('replay').addEventListener('click',function(e){ e.stopPropagation(); replayNow(); });
function burst(){
  var cx=W/2, cy=H*.62, cols=['255,120,175','255,214,150','255,255,255','255,190,90','255,150,200','255,236,196','255,176,110'];
  for(var i=0;i<230;i++){
    var a=rnd(-Math.PI*.95,-Math.PI*.05), sp=rnd(5,15);
    conf.push({x:cx+rnd(-20,20),y:cy,vx:Math.cos(a)*sp*1.1,vy:Math.sin(a)*sp,w:rnd(4,9),h:rnd(6,13),
      r:rnd(0,6.28),vr:rnd(-.25,.25),c:cols[i%cols.length],life:0,max:rnd(150,260),sw:rnd(0,6.28)});
  }
}
function drawConf(dt){
  if(!conf.length) return;
  for(var i=conf.length-1;i>=0;i--){
    var p=conf[i]; p.life+=dt; p.vy+=.22*dt; p.vx*=.992; p.vy*=.992; p.x+=p.vx*dt+Math.sin(p.life*.08+p.sw)*.6; p.y+=p.vy*dt; p.r+=p.vr*dt;
    var a=Math.max(0,1-Math.max(0,p.life-p.max*.6)/(p.max*.4));
    if(a<=0||p.y>H+30){ conf.splice(i,1); continue; }
    ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.r); ctx.scale(1,Math.cos(p.life*.14+p.sw));
    ctx.fillStyle='rgba('+p.c+','+a.toFixed(2)+')'; ctx.shadowColor='rgba('+p.c+',.8)'; ctx.shadowBlur=8;
    ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h); ctx.restore();
  }
}
var tapT=0;
gs.addEventListener('pointerdown',function(){ tapT=Date.now(); if(cakeReady&&!blow.done){ blow.on=true; } });
gs.addEventListener('pointercancel',function(){ blow.on=false; });
gs.addEventListener('pointerup',function(){
  blow.on=false;
  /* a quick tap anywhere blows the candles; holding also works */
  if(cakeReady&&!blow.done&&Date.now()-tapT<450){ blow.p=1; blow.on=true; return; }
  /* a tap anywhere turns the book */
  if(state==='closed'||state==='s1'||state==='s2'||state==='s3'||state==='s4'){
    var n=Date.now(); if(n-lastAdv<900) return; lastAdv=n; advance();
  }
});
var lastAdv=0;

/* ── book ─────────────────────────────────────────── */
function hint(t){ $('htxt').textContent=t; $('hint').classList.add('on'); }
var turnN=0;
function turn(i,open){
  var el=D.querySelector('.gs-leaf[data-i="'+i+'"]');
  el.classList.add('turning');
  if(open){
    /* the leaf you just turned lands on top of the ones already turned, so the left page is the newest */
    el.classList.add('turned'); el.style.zIndex=String(40+(++turnN)); el.style.setProperty('--z',(turnN*1.2).toFixed(1)+'px');
  } else {
    el.classList.remove('turned'); el.style.zIndex=String(30-(i-1)*10); el.style.setProperty('--z',((5-i)*1.2).toFixed(1)+'px');
  }
  setTimeout(function(){ el.classList.remove('turning'); },1100);
}
function advance(){
  if(state==='lock') return;
  if(state==='closed'){ state='s1'; applyBook(); turn(1,true); setTimeout(function(){hint('المس عشان تقلب الصفحة')},700); }
  else if(state==='s1'){ state='s2'; turn(2,true); }
  else if(state==='s2'){ state='s3'; turn(3,true); setTimeout(function(){hint('المس عشان تقلب الصفحة')},700); }
  else if(state==='s3'){ state='s4'; turn(4,true); setTimeout(function(){hint('المس وشوف المفاجأة')},700); }
  else if(state==='s4'){ showHeart(); }
}
[].forEach.call(D.querySelectorAll('.gs-leaf'),function(el,i){ el.style.zIndex=String(30-i*10); el.style.setProperty('--z',((4-i)*1.2).toFixed(1)+'px'); });



/* ── go ───────────────────────────────────────────── */
var pagesDone=false;
function buildPages(){ if(pagesDone) return; pagesDone=true; fillPages(); }
idle(buildPages);
resize();
window.addEventListener('resize',resize);
window.addEventListener('orientationchange',function(){ setTimeout(resize,260); });
requestAnimationFrame(frame);
})();
