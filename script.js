// Rock Paper Scissors by Rene A. Mabaso
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,R=document.documentElement;
var AC=null,master=null,mut=false,lastH=0;
function ac(){if(AC)return AC;try{var C=window.AudioContext||window.webkitAudioContext;AC=new C();master=AC.createGain();master.gain.value=.75;var cp=AC.createDynamicsCompressor();master.connect(cp);cp.connect(AC.destination)}catch(e){AC=null}return AC}
['pointerdown','keydown','touchstart'].forEach(function(ev){addEventListener(ev,function(){var a=ac();if(a&&a.state==='suspended')a.resume();lsnd()},{passive:true})});
var SFXB={},ld=false;
function lsnd(){if(ld||!AC||!window.SFX_DATA)return;ld=true;Object.keys(SFX_DATA).forEach(function(k){try{var bin=atob(SFX_DATA[k]),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);AC.decodeAudioData(u.buffer,function(b){SFXB[k]=b},function(){})}catch(e){}})}
function P(n,o){o=o||{};var b=SFXB[n];if(!b)return;var s=AC.createBufferSource();s.buffer=b;s.playbackRate.value=o.rate||1;var g=AC.createGain();g.gain.value=o.vol==null?1:o.vol;s.connect(g);g.connect(master);s.start(AC.currentTime+(o.delay||0),o.off||0)}
function S(k){if(mut||!AC||AC.state!=='running')return;lsnd();
 switch(k){
 case 'click':P('click',{vol:.5});break;
 case 'key':P('tick',{vol:.9,rate:.95+Math.random()*.1});break;
 case 'flip':P('whoosh',{vol:.35,rate:1.25});break;
 case 'whoosh':P('whoosh',{vol:.7});break;
 case 'riser':P('riser',{vol:.55,off:1.35});break;
 case 'zap':P('th3',{vol:.6,rate:1.1+Math.random()*.2});break;
 case 'thunder':P(['th1','th2','th3'][Math.floor(Math.random()*3)],{vol:.7,rate:.92+Math.random()*.16});break;
 case 'slam':P('impact',{vol:1,rate:.6});P('whoosh',{vol:.25,rate:.5});break;
 case 'win':P('pop',{vol:.6});P('tada',{vol:.65,delay:.05});P('yay',{vol:.5,delay:.25});break;
 case 'lose':P('bell',{vol:.55,rate:.7});P('bell',{vol:.5,rate:.55,delay:.45});P('impact',{vol:.5,rate:.8,delay:.45});break;
 case 'draw':P('pop',{vol:.7,rate:.9});break;
 case 'tick':P('tick',{vol:.55,rate:.85+Math.random()*.4});break;
 case 'eq':P('bell',{vol:.5,rate:1.2});break;
 case 'err':P('impact',{vol:.6,rate:1.4});break;
 case 'theme':P('bell',{vol:.35,rate:1.6});P('whoosh',{vol:.3,delay:.02});break;
 case 'open':P('whoosh',{vol:.45,rate:.9});break;
 }}
window.S=S;
document.getElementById('snd').onclick=function(){var a=ac();if(a&&a.state==='suspended')a.resume();lsnd();mut=!mut;this.textContent=mut?'🔇':'🔊';this.setAttribute('aria-pressed',String(mut));if(!mut)setTimeout(function(){S('theme')},60)};
addEventListener('click',function(e){if(e.target.closest){if(e.target.closest('.ck'))S('key');else if(e.target.closest('.btn,.hc'))S('click')}});
var TH=[['guardian','Crimson Guardian'],['vigilante','Night Vigilante'],['titan','Emerald Titan'],['armor','Golden Armor']],ti=0,tt=document.getElementById('toast');
document.getElementById('theme').onclick=function(){ti=(ti+1)%TH.length;R.dataset.theme=TH[ti][0];S('theme');tt.textContent=TH[ti][1];tt.classList.add('show');clearTimeout(tt._t);tt._t=setTimeout(function(){tt.classList.remove('show')},1500)};

// rock paper scissors
(function(){var E=['✊','✋','✌️'],N=['Rock','Paper','Scissors'],s=[0,0,0],st=0,busy=false,dots=[],py=document.getElementById('py'),pc=document.getElementById('pc'),rr=document.getElementById('rr'),dt=document.getElementById('dt'),pw=document.getElementById('pw'),btns=document.querySelectorAll('#mv .btn'),cf=document.getElementById('cf'),cx=cf.getContext&&cf.getContext('2d'),pb=cf.parentNode;
function pop(el){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}
function up(){['sy','sd','sc'].forEach(function(id,i){var e=document.getElementById(id);if(e.textContent!=String(s[i])){e.textContent=s[i];pop(e)}});var ss=document.getElementById('ss'),v=st+(st>=3?' 🔥':'');if(ss.textContent!==v){ss.textContent=v;pop(ss)}dt.innerHTML=dots.slice(-10).map(function(d){return '<i class="'+d+'"></i>'}).join('')}
function clr(){[py,pc].forEach(function(p){p.className='pick'})}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function pow(t,c){if(!pw)return;pw.textContent=t;pw.className='pow '+(c||'');void pw.offsetWidth;pw.classList.add('show')}
function bolt(el,v){if(!cx||reduce)return;var w=pb.clientWidth,h=pb.clientHeight;cf.width=w;cf.height=h;var CS=getComputedStyle(document.documentElement),col=CS.getPropertyValue(v).trim(),a=el.getBoundingClientRect(),p0=pb.getBoundingClientRect(),tx=a.left-p0.left+a.width/2,ty=a.top-p0.top+a.height/2,x0=tx+(Math.random()-.5)*90,pts=[[x0,0]],n=14;for(var i=1;i<=n;i++){var k=i/n;pts.push([x0+(tx-x0)*k+(Math.random()-.5)*64*(1-k),ty*k])}var t0=performance.now();
 (function f(){var t=performance.now()-t0;cx.clearRect(0,0,w,h);if(t>440)return;var al=t<80?1:t<160?.2:t<240?1:Math.max(0,1-(t-240)/200);cx.save();cx.globalAlpha=al;cx.lineJoin='round';cx.strokeStyle=col;cx.shadowColor=col;cx.shadowBlur=0;cx.lineWidth=6;cx.beginPath();pts.forEach(function(p,i){i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1])});cx.stroke();cx.shadowBlur=0;cx.strokeStyle='#fff';cx.lineWidth=2;cx.stroke();cx.restore();requestAnimationFrame(f)})()}
var WINW=['POW!','BAM!','ZAP!','KA-BOOM!'],LOSEW=['OUCH!','CRASH!','DEFEAT!'],DRAWW=['CLASH!','STALEMATE!'];
function confetti(){if(!cx)return;var w=pb.clientWidth,h=pb.clientHeight;cf.width=w;cf.height=h;var CS=getComputedStyle(document.documentElement),cl=['--ac','--ac2','--ac3'].map(function(n){return CS.getPropertyValue(n).trim()}).concat(['#2fbf71','#ffffff']),a=py.getBoundingClientRect(),p0=pb.getBoundingClientRect(),ox=a.left-p0.left+a.width/2,oy=a.top-p0.top+a.height/2,P=[];
 for(var i=0;i<120;i++)P.push({x:ox,y:oy,vx:(Math.random()-.5)*11,vy:-4-Math.random()*9,r:Math.random()*6,s:4+Math.random()*6,c:cl[i%cl.length],vr:(Math.random()-.5)*.4});var t0=performance.now();
 (function f(){var t=performance.now()-t0;cx.clearRect(0,0,w,h);if(t>2400)return;P.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.28;p.vx*=.99;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=Math.max(0,1-t/2400);cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);cx.restore()});requestAnimationFrame(f)})()}
document.getElementById('mv').addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(!b||busy)return;busy=true;btns.forEach(function(x){x.disabled=true});
 var m=+b.getAttribute('data-m'),c=Math.floor(Math.random()*3);clr();py.textContent='✊';pc.textContent='✊';rr.className='res';rr.textContent='Rock… paper… scissors…';
 [py,pc].forEach(function(p){void p.offsetWidth;p.classList.add('sh')});
 var iv=setInterval(function(){pc.textContent=E[Math.floor(Math.random()*3)];S('tick')},85);
 setTimeout(function(){clearInterval(iv);clr();py.textContent=E[m];pc.textContent=E[c];[py,pc].forEach(function(p){void p.offsetWidth;p.classList.add('f')});
  var d=(m-c+3)%3;
  if(d===0){s[1]++;dots.push('d');rr.textContent='Draw: both chose '+N[m];py.classList.add('draw');pc.classList.add('draw');S('draw');pow(rnd(DRAWW),'')}
  else if(d===1){s[0]++;st++;dots.push('w');rr.textContent='Hero wins! '+N[m]+' beats '+N[c];rr.className='res w';py.classList.add('win');pc.classList.add('lose');bolt(pc,'--ac3');setTimeout(confetti,430);S('win');pow(rnd(WINW),'')}
  else{s[2]++;st=0;dots.push('l');rr.textContent='Villain wins. '+N[c]+' beats '+N[m];rr.className='res l';pc.classList.add('win');py.classList.add('lose');pb.classList.remove('shk2');void pb.offsetWidth;pb.classList.add('shk2');bolt(py,'--ac2');S('lose');pow(rnd(LOSEW),'lose')}
  up();busy=false;btns.forEach(function(x){x.disabled=false})},reduce?0:950)});
document.getElementById('rst').onclick=function(){if(busy)return;s=[0,0,0];st=0;dots=[];up();clr();py.textContent=pc.textContent='?';py.classList.add('idle');pc.classList.add('idle');rr.className='res';rr.textContent='Choose your move';if(pw)pw.className='pow'}})();
