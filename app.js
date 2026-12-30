
const h=document.getElementById('hero'),x=h.getContext('2d'),m={x:-999,y:-999,down:false};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let P=[],W,H;
function build(){
 W=h.width=h.clientWidth;H=h.height=h.clientHeight;if(!W){P=[];return}
 const o=document.createElement('canvas');o.width=W;o.height=H;
 const c=o.getContext('2d');c.font=`900 ${Math.min(W/3,H/2)}px sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('ARSH',W/2,H/2);
 const d=c.getImageData(0,0,W,H).data,s=W<600?7:10;P=[];
 for(let y=0;y<H;y+=s)for(let X=0;X<W;X+=s)if(d[(y*W+X)*4+3]>128)
  P.push({hx:X,hy:y,x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,ch:'@#%&*+=:'[Math.random()*8|0]});
}
function frame(){
 x.clearRect(0,0,W,H);x.font='12px monospace';
 for(const p of P){
  const dx=m.x-p.x,dy=m.y-p.y,d=Math.hypot(dx,dy)||1;
  if(m.down){p.vx+=dx/d*1.4;p.vy+=dy/d*1.4}
  else if(d<120){const f=(120-d)/120;p.vx+=(dx*.02-dy*.05)*f;p.vy+=(dy*.02+dx*.05)*f}
  p.vx+=(p.hx-p.x)*.012;p.vy+=(p.hy-p.y)*.012;p.vx*=.86;p.vy*=.86;p.x+=p.vx;p.y+=p.vy;
  if(calm){p.x=p.hx;p.y=p.hy}
  x.fillStyle=d<120?'#ffffff':'#39ff14';x.fillText(p.ch,p.x,p.y);
 }
 requestAnimationFrame(frame);
}
const move=e=>{const r=h.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top};
h.onpointermove=move;h.onpointerdown=e=>{move(e);m.down=true};
onpointerup=onpointercancel=()=>m.down=false;h.onpointerleave=()=>{m.x=m.y=-999;m.down=false};
addEventListener('resize',build);build();frame();

let repos=[['Glass-Dock','C#'],['Glass-Clock','C#'],['PYQViewer-DevOG','HTML'],['TSA','TypeScript']].map(([name,language])=>({name,language,html_url:'https://github.com/not-lost-soul/'+name}));
const box=document.getElementById('repos');
function cards(){
 box.textContent='';
 for(const r of repos){
  const a=document.createElement('a');a.className='card';a.href=r.html_url;
  const row=s=>'| '+String(s).slice(0,24).padEnd(24)+' |',e='+'+'-'.repeat(26)+'+';
  a.textContent=[e,row(r.name),row('lang: '+(r.language||'-')),row('stars: '+(r.stargazers_count??'-')),row('open ->'),e].join('\n');
  a.onpointermove=v=>{const b=a.getBoundingClientRect();a.style.transform=`translate(${(v.clientX-b.left-b.width/2)/14}px,${(v.clientY-b.top-b.height/2)/10}px)`};
  a.onpointerleave=()=>a.style.transform='';
  box.append(a);
 }
}
cards();
fetch('https://api.github.com/users/not-lost-soul/repos?sort=updated').then(r=>r.ok?r.json():Promise.reject()).then(d=>{repos=d.filter(r=>!r.fork&&!/^not-lost-soul/i.test(r.name));cards()}).catch(()=>{});

const pc=document.getElementById('pac'),g=pc.getContext('2d');let px=0;
function chomp(t){
 const w=pc.width=pc.clientWidth,text=repos.map(r=>r.name).join('  .  ');
 g.font='16px monospace';g.textBaseline='middle';
 px=calm?0:(px+1.6)%(Math.max(w,g.measureText(text).width)+60);
 g.fillStyle=getComputedStyle(document.body).color;g.fillText(text,0,25);
 g.clearRect(0,0,px,50);
 const a=calm?.6:Math.abs(Math.sin(t/110))*.7;
 g.fillStyle='#ffd866';g.beginPath();g.moveTo(px,25);g.arc(px,25,16,a,6.283-a);g.fill();
 requestAnimationFrame(chomp);
}
requestAnimationFrame(chomp);


const U='not-lost-soul',G='https://github.com/'+U,$=i=>document.getElementById(i);
const get=u=>fetch(u).then(r=>r.ok?r.json():Promise.reject());
const link=(t,u)=>{const a=document.createElement('a');a.textContent=t;a.href=u;return a};
const themes=[['#000800','#b6ffb6','#39ff14'],['#090b10','#d8dee9','#ffd866'],['#1a1026','#f5e9ff','#ff79c6'],['#f4f1ea','#222222','#b33a00']];let th=0;
function theme(n){th=typeof n==='number'?n:(th+1)%4;try{localStorage.setItem('th',th)}catch{}['--bg','--fg','--acc'].forEach((k,i)=>document.documentElement.style.setProperty(k,themes[th][i]))}
$('theme').onclick=()=>theme();try{theme(+localStorage.getItem('th')%4||0)}catch{}

const F={0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001001001001',8:'111101111101111',9:'111101111001111',':':'000010000010000'};
setInterval(()=>{const t=new Date().toTimeString().slice(0,8);$('clock').textContent=[0,1,2,3,4].map(r=>[...t].map(c=>F[c].substr(r*3,3).replace(/1/g,'#').replace(/0/g,' ')).join(' ')).join('\n')},1000);

const cv=$('map'),mg=cv.getContext('2d');let days=[],cells=[],pac,ghosts,dir=null,manual=0,score=0,tick=0,off=0;
function reset(){cells=days.map((d,i)=>({...d,x:(i+off)/7|0,y:(i+off)%7,left:d.count>0}));pac={x:0,y:3};ghosts=[{x:52,y:0,c:'#ff5c57'},{x:52,y:6,c:'#57c7ff'}];score=0}
function load(){get('https://github-contributions-api.jogruber.de/v4/'+U+'?y=last').then(d=>{days=d.contributions;off=new Date(days[0].date+'T00:00Z').getUTCDay();reset()}).catch(()=>{if(!days.length)$('score').textContent='contribution data is unavailable right now'})}
const step=(a,t)=>{if(a.x!==t.x)a.x+=Math.sign(t.x-a.x);else a.y+=Math.sign(t.y-a.y)};
setInterval(()=>{
 if(!days.length)return;tick++;const W=Math.max(...cells.map(c=>c.x))+1;
 if(Date.now()<manual&&dir){pac.x=(pac.x+dir[0]+W)%W;pac.y=(pac.y+dir[1]+7)%7}
 else{let best,b=1e9;for(const c of cells){const d=Math.abs(c.x-pac.x)+Math.abs(c.y-pac.y);if(c.left&&d<b){b=d;best=c}}if(best)step(pac,best)}
 for(const c of cells)if(c.left&&c.x===pac.x&&c.y===pac.y){c.left=false;score+=c.count}
 if(tick%3===0)ghosts.forEach((q,i)=>{Math.random()<.65?step(q,pac):q.y=(q.y+1+i)%7});
 if(ghosts.some(q=>q.x===pac.x&&q.y===pac.y)){pac={x:0,y:3};ghosts.forEach(q=>q.x=W-1)}
 if(!cells.some(c=>c.left))reset();
 const s=(cv.width=cv.clientWidth)/W;cv.height=s*7+4;
 for(const c of cells){mg.strokeStyle='#2442a8';mg.strokeRect(c.x*s,c.y*s,s,s);if(c.left){mg.fillStyle=['','#0e6b3a','#12934e','#26c165','#57f28b'][c.level];mg.fillRect(c.x*s+s*.2,c.y*s+s*.2,s*.6,s*.6)}}
 const X=q=>q.x*s+s/2,Y=q=>q.y*s+s/2,m=tick%2?.6:.1,an=dir&&Date.now()<manual?Math.atan2(dir[1],dir[0]):0;
 mg.fillStyle='#ffd866';mg.beginPath();mg.moveTo(X(pac),Y(pac));mg.arc(X(pac),Y(pac),s*.48,an+m,an+6.283-m);mg.fill();
 for(const q of ghosts){mg.fillStyle=q.c;mg.beginPath();mg.arc(X(q),Y(q),s*.42,3.14,0);mg.lineTo(X(q)+s*.42,Y(q)+s*.42);mg.lineTo(X(q)-s*.42,Y(q)+s*.42);mg.fill()}
 $('score').textContent=`eaten ${score} of ${days.reduce((a,d)=>a+d.count,0)} contributions from the last year`;
},130);
cv.onclick=e=>{const r=cv.getBoundingClientRect(),s=r.width/(Math.max(...cells.map(c=>c.x))+1),c=cells.find(c=>c.x===((e.clientX-r.left)/s|0)&&c.y===((e.clientY-r.top)/s|0));if(c)location.href=`${G}?tab=overview&from=${c.date}&to=${c.date}`};
addEventListener('keydown',e=>{if(e.target.id==='cmd')return;const k={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]}[e.key];const r=cv.getBoundingClientRect();if(k&&r.top<innerHeight&&r.bottom>0){e.preventDefault();dir=k;manual=Date.now()+5000}});

function live(){
 get('https://api.github.com/users/'+U).then(u=>{$('stats').replaceChildren(link(u.public_repos+' repos',G+'?tab=repositories'),link(u.followers+' followers',G+'?tab=followers'),link(u.following+' following',G+'?tab=following'))}).catch(()=>{});
 get('https://api.github.com/users/'+U+'/events/public?per_page=15').then(ev=>{$('feed').replaceChildren(...(ev.length?ev.map(e=>{const d=document.createElement('div');d.className='row';d.append(link(`${e.created_at.slice(0,10)}  ${e.type.replace('Event','')}  ${e.repo.name}`,'https://github.com/'+e.repo.name));return d}):['no recent public activity']))}).catch(()=>{$('feed').textContent='activity unavailable (GitHub rate limit). try later.'});
 load();
}
live();setInterval(live,300000);
setInterval(()=>{const n={};repos.forEach(r=>r.language&&(n[r.language]=(n[r.language]||0)+1));const t=Object.values(n).reduce((a,b)=>a+b,0);$('langs').textContent=Object.entries(n).map(([k,v])=>k.padEnd(12)+'█'.repeat(Math.round(v/t*24)).padEnd(25,'░')+v).join('\n');$('langs').style.whiteSpace='pre'},1500);

$('cmd').onkeydown=e=>{if(e.key!=='Enter')return;const[c,...a]=e.target.value.trim().toLowerCase().split(' ');e.target.value='';
 const r=repos.find(r=>r.name.toLowerCase()===a[0]);let out='unknown command. type help';
 if(c==='help')out='ls, open <repo>, github, theme, pacman, date, clear';
 if(c==='ls')out=repos.map(r=>r.name).join('  ');
 if(c==='open')r?location.href=r.html_url:out='no such repo. try ls';
 if(c==='github')location.href=G;
 if(c==='theme'){theme();out='theme changed'}
 if(c==='pacman'){location.href='pacman.html'}
 if(c==='date')out=new Date().toString();
 const t=$('term');c==='clear'?t.textContent='':t.textContent+=`\n> ${c} ${a.join(' ')}\n${out}`;t.scrollTop=1e9};

const tc=$('trail'),tx=tc.getContext('2d');let dots=[];
addEventListener('pointermove',e=>dots.push({x:e.clientX,y:e.clientY,l:20,c:'*+.:'[Math.random()*4|0]}));
(function trail(){tc.width=innerWidth;tc.height=innerHeight;tx.font='14px monospace';tx.fillStyle=themes[th][2];dots=dots.filter(d=>d.l-->0);for(const d of dots){tx.globalAlpha=d.l/20;tx.fillText(d.c,d.x+8,d.y+=1)}requestAnimationFrame(trail)})();


let at;const hc=document.getElementById('hero');
hc.addEventListener('pointerdown',e=>at={t:Date.now(),x:e.clientX,y:e.clientY});
hc.addEventListener('pointerup',e=>{if(!at||Date.now()-at.t>250||Math.hypot(e.clientX-at.x,e.clientY-at.y)>8)return;
 const r=hc.getBoundingClientRect();if(P.some(p=>Math.hypot(p.hx-(e.clientX-r.left),p.hy-(e.clientY-r.top))<14))location.href='https://www.youtube.com/watch?v=dQw4w9WgXcQ'});
