(()=>{const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;opacity:.28';
document.body.prepend(c);const x=c.getContext('2d'),s='01<>[]{}/\\|#$%&*+=;:アイウエオ';let d=[];
function size(){c.width=innerWidth;c.height=innerHeight;d=Array.from({length:Math.ceil(c.width/14)},()=>Math.random()*c.height/16|0)}
addEventListener('resize',size);size();
setInterval(()=>{x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.09)';x.fillRect(0,0,c.width,c.height);
x.globalCompositeOperation='source-over';x.font='14px monospace';x.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--acc')||'#39ff14';
d.forEach((y,i)=>{x.fillText(s[Math.random()*s.length|0],i*14,y*16);d[i]=y*16>c.height&&Math.random()>.97?0:y+1})},60)})();
