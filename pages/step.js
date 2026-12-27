// Ένα υλικό για όλη τη σελίδα: κουκκίδες που γίνονται εικόνα, repo που τις ενώνει, δρόμος που τις φέρνει στον πολίτη.
{
const home=document.getElementById('how'),$=s=>document.querySelector(s),$$=s=>[...(home||document).querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const C=v=>Math.max(0,Math.min(1,v)),E=v=>(v=C(v))<.5?4*v*v*v:1-(-2*v+2)**3/2,TEAL='#5fc9c1',MONO="'JetBrains Mono',Menlo,monospace";
const hx=n=>{let s='';while(s.length<n)s+=(Math.random()*16|0).toString(16);return s};
const HX=Array.from({length:40},()=>hx(4));
// ── ένας ρυθμός για όλες τις σκηνές, μόνο όσο φαίνονται ──
const scenes=[];let prev=0,run=false;
function scene(c,size,draw){const o={c,on:false,t:0,draw,fit(){const d=Math.min(2,devicePixelRatio||1);o.w=c.clientWidth;o.h=c.clientHeight;c.width=o.w*d;c.height=o.h*d;o.x=c.getContext('2d');o.x.setTransform(d,0,0,d,0,0);size&&size(o);draw(o,0)}};
  o.fit();new ResizeObserver(()=>{if(c.clientWidth!==o.w||c.clientHeight!==o.h)o.fit()}).observe(c);
  if(!still)new IntersectionObserver(e=>{o.on=e[0].isIntersecting;if(o.on&&!run){run=true;prev=performance.now();requestAnimationFrame(loop)}},{threshold:.15}).observe(c);
  scenes.push(o);return o}
function loop(n){const d=n-prev,a=scenes.filter(o=>o.on);if(!a.length){run=false;return}if(d>28){prev=n;a.forEach(o=>{o.t+=Math.min(.1,d/1000);o.draw(o)})}requestAnimationFrame(loop)}

// ── εικόνες των βημάτων: ζωγραφίζονται αόρατα 400x240 και γίνονται κουκκίδες ανά ομάδα ──
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
const bus=(g,x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);rr(g,0,0,92,52,9);g.fill();g.globalCompositeOperation='destination-out';[8,29,50].forEach(a=>g.fillRect(a,9,16,17));g.fillRect(71,9,14,32);g.globalCompositeOperation='source-over';g.beginPath();g.arc(22,54,9,0,7);g.arc(66,54,9,0,7);g.fill();g.restore()};
const park=(g,x,y,k)=>{rr(g,x,y,84*k,84*k,14);g.fill();g.globalCompositeOperation='destination-out';g.font=`700 ${72*k}px Inter,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('P',x+43*k,y+46*k);g.globalCompositeOperation='source-over'};
const F={
phone:{d(g,G,el){G(1);g.lineWidth=5;rr(g,232,8,118,224,18);g.stroke();G(2);g.lineWidth=6;g.beginPath();g.moveTo(256,186);g.bezierCurveTo(252,130,330,150,318,84);g.stroke();G(3);g.beginPath();g.arc(318,62,15,0,7);g.fill();G(4);rr(g,254,200,74,16,6);g.fill();G(5);g.lineWidth=4;g.setLineDash([4,10]);g.beginPath();g.moveTo(142,120);g.lineTo(226,120);g.stroke();g.setLineDash([]);G(6);el.dataset.side==='bus'?bus(g,26,88,1.15):park(g,34,72,1.1)},
 l(p,t){const c=t%5;return p.g===1?[.9,0]:p.g===2?[(200-p.y)/125<c-1.2?1:.28,1]:p.g===3?[c>2.2?1:.3,1,0,c>2.2&&c<2.8?-7*Math.sin((c-2.2)*5.2):0]:p.g===4?[c>3?1:.22,c>3]:p.g===5?[.35+.65*(Math.sin(p.x*.09-t*7)>.2),1]:[c<1.2?1:.72,c<1.2]}},
crowd:{d(g,G){let n=1;[[74,5],[142,6],[210,5]].forEach(([y,m])=>{for(let i=0;i<m;i++){const x=200+(i-(m-1)/2)*62;G(n++);g.beginPath();g.arc(x,y-31,11.5,0,7);g.fill();rr(g,x-20,y-14,40,27,[15,15,3,3]);g.fill()}})},
 l(p,t){const k=t*1.1,a=(Math.floor(k)*7)%16+1,b=(Math.floor(k+.5)*11)%16+1,f=k%1,on=p.g===a||p.g===b;return on?[1,1,0,-9*Math.sin(Math.PI*(p.g===a?f:(k+.5)%1))]:[.38,0]}},
zones:{d(g,G){const Z=[[[14,16],[128,10],[118,96],[22,112]],[[142,10],[262,16],[250,104],[132,96]],[[276,17],[388,30],[380,122],[264,106]],[[20,126],[118,110],[134,224],[30,228]],[[132,110],[250,118],[262,214],[148,224]],[[264,120],[380,136],[372,226],[276,214]]];
  Z.forEach((z,i)=>{G(i+1);g.save();g.beginPath();z.forEach(q=>g.lineTo(...q));g.closePath();g.lineWidth=4;g.stroke();g.clip();const cx=(z[0][0]+z[2][0])/2,cy=(z[0][1]+z[2][1])/2;g.lineWidth=5;g.beginPath();
   if(i===0)for(let a=20;a<130;a+=16){g.moveTo(a,0);g.lineTo(a,120)}if(i===1)for(let r=6;r<70;r+=15){g.moveTo(cx+r,cy);g.arc(cx,cy,r,0,7)}if(i===2)for(let a=200;a<520;a+=20){g.moveTo(a,0);g.lineTo(a-120,140)}
   if(i===3)for(let a=130;a<230;a+=26)for(let b=36;b<134;b+=26){g.moveTo(b+7,a);g.arc(b,a,6,0,7)}if(i===4)for(let a=122;a<230;a+=16){g.moveTo(120,a);g.lineTo(270,a)}if(i===5){for(let a=280;a<380;a+=24){g.moveTo(a,110);g.lineTo(a,230)}for(let a=134;a<230;a+=24){g.moveTo(260,a);g.lineTo(390,a)}}
   g.stroke();g.restore()})},
 l(p,t){const a=[1,5,3,4,2,6][Math.floor(t/1.3)%6],f=(t/1.3)%1;return p.g===a?[1,1,0,-7*Math.sin(Math.PI*f)]:[.4,0]}},
pay:{d(g,G){G(1);g.lineWidth=5;rr(g,24,58,172,112,14);g.stroke();rr(g,44,86,30,24,5);g.fill();g.fillRect(44,136,82,7);G(2);g.lineWidth=5;[18,32,46].forEach(r=>{g.beginPath();g.arc(214,114,r,-.75,.75);g.stroke()});G(3);g.lineWidth=5;rr(g,284,24,92,184,14);g.stroke();G(4);g.lineWidth=11;g.lineJoin='round';g.beginPath();g.moveTo(306,118);g.lineTo(324,138);g.lineTo(356,92);g.stroke();G(5);rr(g,304,176,52,12,5);g.fill()},
 l(p,t){const c=t%4,m=E((c-.4)/.9)-E((c-3)/.8),ok=c>1.5&&c<3.4;return p.g===1?[1,0,26*m]:p.g===2?[ok?.25:.25+.75*(Math.sin(Math.hypot(p.x-214,p.y-114)*.16-t*8)>0),1,26*m]:p.g===3?[.85,ok]:p.g===4?[ok?1:.14,1]:[ok?1:.3,ok]}},
data:{d(g,G){G(1);g.lineWidth=5;[-34,-17,0,17,34].forEach(o=>{g.beginPath();g.moveTo(6,120+o*2.6);g.bezierCurveTo(70,120+o*2.6,90,120+o*.3,136,120);g.stroke()});G(2);g.beginPath();g.arc(156,120,17,0,7);g.fill();G(3);g.lineWidth=7;g.beginPath();g.moveTo(176,114);g.bezierCurveTo(220,108,220,58,276,56);g.stroke();bus(g,288,28,1.05);G(4);g.beginPath();g.moveTo(176,126);g.bezierCurveTo(220,132,220,182,276,184);g.stroke();park(g,294,146,.92)},
 l(p,t){const c=t%6,up=c<3,k=c%3,w=3+(up?0:1);return p.g===1?[.25+.75*(Math.sin(p.x*.11-t*8)>.3),1]:p.g===2?[1,k>.7]:p.g===w?[k>.7+(p.x-176)/260?1:.3,1]:[.26,0]}},
unify:{d(g,G){[26,88,152,214].forEach((y,i)=>{G(i+1);g.lineWidth=7;g.beginPath();g.moveTo(8,y);g.bezierCurveTo(120,y,130,120+(i-1.5)*5,232,120+(i-1.5)*5);g.stroke()});G(5);g.lineWidth=8;g.beginPath();g.arc(304,120,68,0,7);g.stroke();G(6);g.beginPath();g.arc(304,120,40,0,7);g.fill()},
 l(p,t){const c=t%6;if(p.g<5){const h=c-(p.g-1)*.45;return[h>p.x/150?1:.25,h>p.x/150]}const a=(Math.atan2(p.y-120,p.x-304)+Math.PI)/6.283;return p.g===5?[c-2.9>a*1.2||(1-a)*1.2<c-2.9?1:.25,1]:[c>4?1:.2,1,0,0,c>4?1+.3*Math.sin((c-4)*3.1):.8]}}};
function sample(f,el){const c=document.createElement('canvas');c.width=400;c.height=240;const g=c.getContext('2d',{willReadFrequently:true}),G=n=>{g.fillStyle=g.strokeStyle=`rgb(${n*12},0,200)`};f.d(g,G,el);
  const a=g.getImageData(0,0,400,240).data,o=[];for(let r=0,y=2;y<240;y+=4.4,r++)for(let x=2+(r%2)*2.2;x<400;x+=4.4){const i=((y|0)*400+(x|0))*4;if(a[i+3]>150)o.push({x,y,g:Math.max(1,Math.round(a[i]/12)),d:Math.random(),a:Math.random()*6.283,m:90+Math.random()*190})}return o}
$$('.fig').forEach(el=>{const f=F[el.dataset.f],P=sample(f,el);
  scene(el,o=>{o.k=Math.min(o.w/400,o.h/240);o.ox=(o.w-400*o.k)/2;o.oy=(o.h-240*o.k)/2},o=>{const {x,k,ox,oy}=o,t=still?4.6:o.t;x.clearRect(0,0,o.w,o.h);
    for(const p of P){const e=E(t/1.7-p.d*.45),b=(1-e)*p.m,v=f.l(p,Math.max(0,t-1.6));const r=1.5*k*(v[4]||1)*(.72+.28*v[0]);x.globalAlpha=(.15+.85*v[0])*C(t*2.5);x.fillStyle=v[1]?TEAL:'#e6ecee';
      x.fillRect(ox+(p.x+(v[2]||0)*e+Math.cos(p.a+(1-e)*1.4)*b)*k-r,oy+(p.y+(v[3]||0)*e+Math.sin(p.a+(1-e)*1.4)*b*.7)*k-r,2*r,2*r)}x.globalAlpha=1})});

if(!home){
// ── το repo ──
const li=$$('.log li');
function graph(){
  const R=$('.repo'),o=R.getBoundingClientRect(),W=o.width,B=$('.face').getBoundingClientRect(),s=B.width/761,X=n=>B.left-o.left+n*s,Y=n=>B.top-o.top+n*s,ph=innerWidth<=1100;
  const step=ph?20:42,x0=ph?W-62:X(598),lane=i=>x0+i*step;
  const pt=li.map(e=>{const r=(ph?e.querySelector('h2'):e.querySelector('.fig')).getBoundingClientRect();return[lane(+e.dataset.l),r.top-o.top+(ph?Math.min(r.height,30)/2+2:r.height/2),r.right-o.left]});
  let out='',n=0;const line=(d,c,w,a=1)=>{out+=`<path id="q${n++}" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${a}"/>`;return n-1};
  const pulse=(i,t,b)=>{if(!still)out+=`<circle r="4" fill="#dffffc"><animateMotion dur="${t}s" begin="-${b}s" repeatCount="indefinite"><mpath href="#q${i}"/></animateMotion></circle>`};
  const txt=(x,y,t,c,a='start')=>{out+=`<text x="${x}" y="${y}" fill="${c}" text-anchor="${a}" font-family="${MONO}" font-weight="500" stroke="#050505" stroke-width="6" paint-order="stroke" font-size="${ph?12:14}">${t}</text>`};
  const L=pt[pt.length-1],y0=Y(330),y1=Y(690),src=[[497,126,330],[527,187,400],[552,262,470],[550,323,545],[521,511,640]];
  out+=`<defs><linearGradient id="tg" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${y0}" y2="${y1}"><stop offset="0" stop-color="${TEAL}" stop-opacity="0"/><stop offset="1" stop-color="${TEAL}"/></linearGradient></defs><g class="th">`;
  const th=src.map(([a,c,m])=>{const x=X(a),y=Y(c),e=Y(m),d=x0-x;return line(`M${x} ${y}C${x+d*.75} ${y+(e-y)*.08} ${x0} ${y+(e-y)*.4} ${x0} ${e}V${y1}`,TEAL,1.1,.6)});
  src.forEach(q=>out+=`<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="${ph?1.8:2.6}" fill="#dffffc"/>`);th.forEach((q,i)=>pulse(q,5+i*.8,i*1.3));
  if(!ph)['5fc9c1','b2077e','9d14f6'].forEach((h,i)=>txt(x0+18,Y([400,470,545][i])+5,h,`rgba(207,233,230,${.45+i*.2})`));out+='</g>';
  const tr=line(`M${x0} ${y0}V${L[1]}`,'url(#tg)',ph?2.2:2.6);
  const br=(i,j,k)=>{const a=pt[i],b=pt[j],c=pt[k],m=Math.min(70,(b[1]-a[1])*.6),z=Math.min(70,(c[1]-b[1])*.6);return line(`M${a[0]} ${a[1]}C${a[0]} ${a[1]+m*.6} ${b[0]} ${a[1]+m*.4} ${b[0]} ${a[1]+m}V${c[1]-z}C${b[0]} ${c[1]-z*.4} ${c[0]} ${c[1]-z*.6} ${c[0]} ${c[1]}`,'rgba(255,255,255,.62)',2)};
  pulse(tr,9,0);[br(0,1,2),br(2,3,5),br(2,4,5)].forEach((q,i)=>pulse(q,6+i,1+i*1.7));
  pt.forEach((q,i)=>{const m=li[i].dataset.l==='0',h=li[i].dataset.h,c=m?TEAL:'#cfe9e6';if(!ph)out+=`<path d="M${q[2]+8} ${q[1]}H${q[0]-18}" stroke="rgba(255,255,255,.34)" stroke-dasharray="2 7" stroke-width="1.5"/>`;
    out+=`<circle cx="${q[0]}" cy="${q[1]}" r="${ph?6:m?10:8}" fill="${m?TEAL:'#050505'}" stroke="${m?'#050505':'#fff'}" stroke-width="${m?4:2.5}"/>`;ph?txt(W-14,q[1]-16,h,c,'end'):txt(lane(2)+20,q[1]+5,h,c)});
  const g=$('.repo>svg');g.setAttribute('viewBox',`0 0 ${W} ${o.height}`);g.innerHTML=out}
graph();new ResizeObserver(graph).observe($('.repo'));document.fonts&&document.fonts.ready.then(graph);

// ── οι στάσεις του MOTION γίνονται Τεχνοφιλία. field.json: s στάσεις, l διαδρομές, h σημεία της μορφής (761x720) ──
fetch('/pages/field.json').then(r=>r.json()).then(D=>{
  const hero=$('.hero'),repo=$('.repo'),face=$('.face');let S,A,L;
  const o=scene($('#field'),()=>{const fx=face.offsetLeft,fy=face.offsetTop,fw=face.offsetWidth,s=fw/761,k=fw*.98/1000,oy=fy+face.offsetHeight*.46-206*k;
    S=[];for(let i=0;i<D.s.length;i+=2)S.push([fx+fw*.01+D.s[i]*k,oy+D.s[i+1]*k]);
    A=[];for(let i=0;i<D.h.length;i+=3)A.push([fx+D.h[i]*s,fy+D.h[i+1]*s,(.45+D.h[i+2]*.11)*Math.max(.62,s)]);
    A.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let q=7;const rnd=()=>(q=q*16807%2147483647)/2147483647;
    A.forEach(a=>{const g=rnd()*6.283,m=(.25+rnd()*rnd()*1.1)*fw*.42;a.push(rnd(),Math.cos(g)*m,Math.sin(g)*m*.8)});
    L=D.l.map(l=>{const p=[];for(let i=0;i<l.length;i+=2)p.push([fx+fw*.01+l[i]*k,oy+l[i+1]*k]);return p})},
  o=>{const x=o.x,W=o.w,u=still?14:o.t%30,m=u<20?(u-2.6)/3.6:1-(u-25)/3.6,f=C(u<20?(u-5.4)/1.8:(25.2-u)/1.2),map=C(u<20?(3-u)/.8:(u-28)/1.4),wide=innerWidth>1100;
    repo.style.setProperty('--f',f.toFixed(3));x.clearRect(0,0,W,o.h);
    if(map>0){x.strokeStyle=`rgba(95,201,193,${.5*map})`;x.lineWidth=1;L.forEach(l=>{x.beginPath();l.forEach(p=>x.lineTo(p[0],p[1]));x.stroke()})}
    for(let i=0;i<A.length&&i<S.length;i++){const a=A[i],s=S[i],e=E(m*1.45-a[3]*.45),b=Math.sin(e*3.1416),r=.85+(a[2]-.85)*e+b*.35,px=s[0]+(a[0]-s[0])*e+a[4]*b,py=s[1]+(a[1]-s[1])*e+a[5]*b,tw=e>=1?.55+.45*Math.sin(u*1.6+a[3]*40):1;
      x.fillStyle=b>.04&&a[3]>.6?TEAL:'#e6ecee';x.globalAlpha=tw*(1-.25*f)*(wide?C((px-W/2+10)/60):1);x.fillRect(px-r,py-r,2*r,2*r)}x.globalAlpha=1})}).catch(()=>{});

// ── η διαδρομή του πολίτη: σε κάθε απόφαση τα δεδομένα φτάνουν πρώτα ──
const day=$('.day');if(day){const it=[...day.querySelectorAll('div')],lab=it.map(e=>e.dataset.o.split('|'));
  let N,v,P;scene(day.querySelector('canvas'),o=>{v=innerWidth<=760;P=u=>v?[46+Math.sin(u*9)*10,u*o.h]:[-60+u*(o.w+120),142+Math.sin(u*7.2+.4)*34];
    N=it.map(e=>v?(e.offsetTop+16)/o.h:(e.offsetLeft+70+60)/(o.w+120))},
  o=>{const x=o.x,T=13,u=still?.97:(o.t%T)/T*1.12-.04,w=v?22:40;x.clearRect(0,0,o.w,o.h);
    const path=(a,b)=>{x.beginPath();for(let i=0;i<=80;i++){const q=P(a+(b-a)*i/80);x.lineTo(q[0],q[1])}};
    x.lineCap='round';x.textBaseline='middle';
    N.forEach((n,i)=>{const q=P(n),s=i%2?1:-1,k=v?.42:1,gone=C((u-n)*14),ex=v?q[0]-34:q[0]+185,ey=v?q[1]+46:q[1]+s*86;   // ο δρόμος που δεν χρειάστηκε
      x.beginPath();x.moveTo(q[0],q[1]);v?x.quadraticCurveTo(q[0]-4,q[1]+30,ex,ey):x.bezierCurveTo(q[0]+80,q[1]+6,q[0]+70,ey,ex,ey);x.lineWidth=w*.62;x.strokeStyle=`rgba(14,40,40,${.2-.12*gone})`;x.stroke();x.lineWidth=1.5;x.strokeStyle=`rgba(255,255,255,.9)`;x.setLineDash([7*k+2,9*k+2]);x.stroke();x.setLineDash([]);
      if(!v){x.font='400 15px Inter,sans-serif';x.textAlign='left';x.fillStyle=`rgba(26,26,26,${.8-.25*gone})`;x.fillText(lab[i][0],ex+24,ey)}});
    path(-.02,1.02);x.lineWidth=w;x.strokeStyle='#d5e5e3';x.stroke();if(u>0){path(-.02,Math.min(1.02,u));x.strokeStyle='#0e7c7b';x.stroke()}
    path(-.02,1.02);x.lineWidth=1.8;x.strokeStyle='#fff';x.setLineDash(v?[7,9]:[13,15]);x.lineDashOffset=-o.t*22;x.stroke();x.setLineDash([]);
    N.forEach((n,i)=>{const q=P(n),near=C(1-(n-u)*7)*(u<n+.02?1:C(1-(u-n-.02)*12)),lit=u>n;
      if(near>0&&!still)for(let j=0;j<(v?3:7);j++){const f=(o.t*.9+j/(v?3:7))%1,a=near*Math.min(1,f*4,(1-f)*5);x.font=`500 ${v?11:14}px ${MONO}`;x.textAlign='center';x.fillStyle=`rgba(14,124,123,${a})`;const sx=v?18:(j-3)*30;x.fillText(HX[(i*7+j+Math.floor(o.t*.9+j/7)*3)%HX.length],q[0]+sx*(1-f),q[1]-(v?64:132)*(1-f)-8)}
      const r=(v?9:14)+(lit?3*Math.max(0,1-(u-n)*20):0);x.beginPath();x.arc(q[0],q[1],r,0,7);x.fillStyle=lit?'#5fc9c1':'#fff';x.fill();x.lineWidth=3;x.strokeStyle='#0a3c3b';x.stroke();
      if(!v){const z=P(n+.115),a=C((u-n)*12);x.font='600 16px Inter,sans-serif';x.textAlign='center';const tw=x.measureText(lab[i][1]).width;x.globalAlpha=.35+.65*a;x.fillStyle=a>.5?'#0a3c3b':'#fff';x.beginPath();x.roundRect(z[0]-tw/2-14,z[1]-16+(i%2?-46:46),tw+28,32,16);x.fill();x.lineWidth=1.5;x.strokeStyle='#0a3c3b';x.stroke();x.fillStyle=a>.5?'#fff':'#0a3c3b';x.fillText(lab[i][1],z[0],z[1]+(i%2?-46:46)+1);x.globalAlpha=1}});
    if(u>-.02&&u<1.03){const q=P(u),g=x.createRadialGradient(q[0],q[1],0,q[0],q[1],w*.8);g.addColorStop(0,'rgba(223,255,252,.95)');g.addColorStop(1,'rgba(95,201,193,0)');x.fillStyle=g;x.beginPath();x.arc(q[0],q[1],w*.8,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(q[0],q[1],v?5:8,0,7);x.fill()}});
}


// ── τα νούμερα σαν πινακίδες στάσης ──
$$('.facts canvas').forEach((c,n)=>{let M,cw,rows=24,cols;scene(c,o=>{cw=o.h/(rows+3);cols=Math.floor(o.w/cw)-2;const q=document.createElement('canvas');q.width=cols;q.height=rows;const g=q.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.font=`600 ${Math.min(24,cols/c.dataset.n.length*1.5)}px Inter,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(c.dataset.n,cols/2,rows/2+1);const a=g.getImageData(0,0,cols,rows).data;M=[];for(let i=0;i<cols*rows;i++)M.push(a[i*4+3]/255)},
  o=>{const x=o.x,t=still?5:(o.t+n*-.35),c0=t%9,sh=Math.round((1-E(c0/1.6))*rows)+Math.round(E((c0-8.2)/.8)*-rows);x.clearRect(0,0,o.w,o.h);const ox=(o.w-cols*cw)/2,oy=(o.h-rows*cw)/2;
    for(let r=0;r<rows;r++)for(let i=0;i<cols;i++){const s=r-sh,on=t>0&&s>=0&&s<rows?M[s*cols+i]:0;x.fillStyle=on>.35?`rgba(127,233,224,${Math.min(1,on+.2)*(.9+.1*Math.sin(t*9+r))})`:'rgba(95,201,193,.13)';x.beginPath();x.arc(ox+(i+.5)*cw,oy+(r+.5)*cw,cw*.36,0,6.3);x.fill()}})});
}
self.stepScenes=scenes;
}
