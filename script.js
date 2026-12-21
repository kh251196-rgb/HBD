const IMG={a:"images/image-1.jpg",b:"images/image-2.jpg",c:"images/image-3.jpg"};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
$$('[data-img]').forEach(i=>i.src=IMG[i.dataset.img]);
$$('[data-bg]').forEach(i=>i.style.backgroundImage=`url(${IMG[i.dataset.bg]})`);
document.body.classList.add('locked');
const ready=()=>$('#loader').classList.add('done');
Promise.race([Promise.all($$('img[data-img]').map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,3500))]).then(()=>setTimeout(ready,900));

/* birthday letters */
$('#hb').innerHTML='HAPPY BIRTHDAY, SARAH ♡'.split(' ').map((w,n,a)=>'<span class="w" aria-hidden="true">'+[...w].map((c,i)=>`<i style="transition-delay:${(a.slice(0,n).join('').length+i)*70}ms">${c}</i>`).join('')+'</span>').join(' ');

/* floating flowers */
$$('section').forEach((s,n)=>{for(let k=0;k<6;k++){const d=document.createElement('div');d.className='drift';d.dataset.par=(.04+k*.025)*(k%2?1:-1);
 d.style.cssText=`--s:${18+(k*13+n*7)%34}px;left:${k%2?84+(k*3)%12:1+(k*4+n)%11}%;top:${8+(k*15+n*5)%82}%`;
 d.innerHTML=`<svg style="animation-delay:-${k*1.7}s"><use href="#bloom"/></svg>`;s.prepend(d)}});

/* particles */
const cv=$('#fx'),cx=cv.getContext('2d');let W,H,bits=[];
function size(){const r=Math.min(devicePixelRatio,2);W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0)}
size();addEventListener('resize',size);
const dust=Array.from({length:calm?14:46},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2.2,p:Math.random()*6,v:.00015+Math.random()*.0004}));
function star(r){cx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.35:r*1.8;cx.lineTo(Math.cos(a)*q,Math.sin(a)*q)}cx.fill()}
function burst(x,y,n){if(calm)n/=5;for(let i=0;i<n;i++){const a=Math.random()*6.28,s=2+Math.random()*9;bits.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-4,r:3+Math.random()*5,a:Math.random()*6,t:0,life:130+Math.random()*110,kind:i%9===0?'f':i%3===0?'s':'c',c:['#d9b45f','#f6dc85','#fff3c4','#98a688','#c9a969'][i%5]})}}
let last=0;
function tick(t){const dt=Math.min(3,(t-last)/16.7||1);last=t;cx.clearRect(0,0,W,H);
 cx.fillStyle='#d8b253';dust.forEach(d=>{if(!calm)d.y=(d.y-d.v*dt+1)%1;cx.globalAlpha=.25+.55*Math.abs(Math.sin(t/900+d.p));cx.save();cx.translate(d.x*W+Math.sin(t/2000+d.p)*14,d.y*H);star(d.r);cx.restore()});
 bits=bits.filter(b=>(b.t+=dt)<b.life&&b.y<H+40);
 bits.forEach(b=>{b.vx*=.96;b.vy=b.vy*.96+.17*dt;b.x+=b.vx*dt+Math.sin((b.t+b.a*20)/14);b.y+=b.vy*dt;cx.globalAlpha=Math.min(1,(b.life-b.t)/40);cx.save();cx.translate(b.x,b.y);cx.rotate(b.a+b.t/18);cx.fillStyle=b.c;
  if(b.kind==='s')star(b.r*.7);else if(b.kind==='f'){cx.fillStyle='#fdeeb0';for(let i=0;i<5;i++){cx.rotate(1.2566);cx.beginPath();cx.ellipse(0,-b.r*1.1,b.r*.7,b.r*1.2,0,0,7);cx.fill()}cx.fillStyle='#c99a35';cx.beginPath();cx.arc(0,0,b.r*.6,0,7);cx.fill()}
  else cx.fillRect(-b.r,-b.r/3,b.r*2,b.r*.7*Math.abs(Math.cos(b.t/9))+1);cx.restore()});
 cx.globalAlpha=1;requestAnimationFrame(tick)}
requestAnimationFrame(tick);

/* open the book */
let timers=[];
function playReveal(){timers.forEach(clearTimeout);const s=$('#reveal');s.classList.remove('s1','s2','s3');$('#hero-art').classList.remove('in');
 timers=[[150,()=>{$('#hero-art').classList.add('in');s.classList.add('s1')}],[2600,()=>{s.classList.add('s2');const r=$('#hb').getBoundingClientRect();burst(r.left+r.width/2,Math.min(r.top+r.height/2,H*.8),110)}],[4400,()=>s.classList.add('s3')]].map(([d,f])=>setTimeout(f,d))}
$('#begin').onclick=()=>{$('#intro').classList.add('open');setTimeout(()=>{scrollTo({top:0,behavior:'instant'});$('#intro').classList.add('gone');document.body.classList.remove('locked');playReveal()},calm?100:2500)};
$('#again').onclick=()=>{scrollTo({top:0,behavior:'instant'});const i=$('#intro');i.classList.remove('open','gone');document.body.classList.add('locked')};

/* reveals, navigation, parallax */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.rv,#trio').forEach(e=>io.observe(e));
const links=$$('nav a');
function onScroll(){let cur=0;$$('section').forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.5)cur=i});links.forEach((a,i)=>i===cur?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
 if(!calm)$$('[data-par]').forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)e.style.translate=`0 ${r.top*e.dataset.par}px`})}
addEventListener('scroll',onScroll,{passive:true});onScroll();
links.forEach(a=>a.onclick=e=>{e.preventDefault();$(a.getAttribute('href')).scrollIntoView({behavior:'smooth'})});

/* profiles light up their character */
$$('.profile').forEach(p=>{const on=v=>{$('#'+p.dataset.spot).classList.toggle('on',v);p.classList.toggle('on',v)};p.onpointerenter=p.onfocus=()=>on(true);p.onpointerleave=p.onblur=()=>on(false)});

/* letter */
const LETTER=`Dear Sarah,

I hope your birthday is as lovely as the little details that make it special.

Wishing you a year filled with beautiful surprises, new adventures, happy moments and dreams coming true.

You deserve a day full of smiles and a year full of wonderful things.

Enjoy your special chapter!

Happy Birthday ♡

— Dody`;
$('#ghost').textContent=LETTER;let n=0,typing;
const show=()=>{$('#typed').textContent=LETTER.slice(0,n);if(n<LETTER.length){const c=document.createElement('span');c.className='caret';$('#typed').append(c)}else{$('#skip').hidden=true}};
function type(){if(n>=LETTER.length)return;n++;show();typing=setTimeout(type,/[.!,]/.test(LETTER[n-1])?260:LETTER[n-1]==='\n'?180:34)}
$('#sheetwrap').inert=true;
$('#env').onclick=()=>{if($('#env').classList.contains('open'))return;$('#env').classList.add('open');$('#env').setAttribute('aria-expanded','true');$('#hint').textContent='A letter from Dody';const r=$('#env').getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,50);
 setTimeout(()=>{$('#sheetwrap').classList.add('open');$('#sheetwrap').inert=false},900);setTimeout(()=>{$('#sheetwrap').scrollIntoView({behavior:'smooth',block:'center'});if(calm)n=LETTER.length,show();else type()},1700)};
$('#skip').onclick=()=>{clearTimeout(typing);n=LETTER.length;show()};

/* cake */
const tier=(x,y,w,h)=>`<path d="M${x} ${y}h${w}v${h-10}q0 10-12 10h-${w-24}q-12 0-12-10z" fill="url(#cr)" stroke="#c9a969"/>`+
 `<path d="M${x} ${y}h${w}v12${Array.from({length:8},(_,i)=>`q-${w/32} ${i%2?30:16}-${w/16} 0q-${w/32}-10-${w/16} 0`).join('')}z" fill="#e6c670"/>`+
 Array.from({length:Math.floor(w/44)},(_,i)=>`<use href="#bloom" x="${x+14+i*(w-28)/Math.floor(w/44)}" y="${y+h-32}" width="26" height="26"/>`).join('');
$('#tiers').innerHTML=tier(45,226,270,68)+tier(80,170,200,58)+tier(115,122,130,50);
$('#candles').innerHTML=[132,156,180,204,228].map((x,i)=>{const y=i===2?64:i%2?72:80;return `<circle class="halo" cx="${x}" cy="${y-14}" r="38" fill="url(#glow)"/><rect x="${x-4}" y="${y}" width="8" height="${124-y}" rx="3" fill="#98a688"/><path d="M${x-4} ${y+10}l8-6M${x-4} ${y+26}l8-6" stroke="#fbf6e9" stroke-width="2"/><path class="flame" style="animation-delay:-${i*.23}s" d="M${x} ${y-28}C${x+11} ${y-13} ${x+8} ${y-2} ${x} ${y-2}S${x-11} ${y-13} ${x} ${y-28}Z" fill="#ffc94a"/><ellipse cx="${x}" cy="${y-8}" rx="3" ry="5" fill="#fff8d6"/>`}).join('');
let rain;
$('#wishbtn').onclick=()=>{$('#wish').classList.add('wished');clearInterval(rain);let k=0;const go=()=>{burst(W*(.2+Math.random()*.6),H*(.25+Math.random()*.3),80);if(++k>5)clearInterval(rain)};go();rain=setInterval(go,550);$('#wishbtn').textContent='Wish again ✨';
 setTimeout(()=>$('#msg').scrollIntoView({behavior:'smooth',block:'nearest'}),900)};

/* cursor */
if(matchMedia('(pointer: fine)').matches){const d=$('#cdot'),g=$('#cring');let x=-99,y=-99,a=-99,b=-99,m=0;
 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;document.body.classList.add('cursor-on');x=e.clientX;y=e.clientY;d.style.transform=`translate(${x}px,${y}px)`;g.classList.toggle('hot',!!e.target.closest('button,a,.profile'));
  if(!calm&&++m%5===0)bits.push({x,y,vx:0,vy:0,r:3,a:m,t:0,life:40,kind:'s',c:'#d9b45f'})});
 (function f(){a+=(x-a)*.18;b+=(y-b)*.18;g.style.transform=`translate(${a}px,${b}px)`;requestAnimationFrame(f)})()}
