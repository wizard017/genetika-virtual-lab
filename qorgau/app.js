/* Презентация анимациялары. Әр бөлімнің SCENE функциясы бөлім ашылғаннан бергі уақытты (секунд) алады.
   Қозғалысты азайту параметрі қосулы болса, әр көріністің соңғы қалпы бір рет салынады. */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const {cl,sm,mix,pcrFrame,grid}=window.MOL;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.documentElement;
root.classList.add(calm?'calm':'anim');
const wanted=location.hash.slice(1); /* сілтемеде бөлім аты болса, содан басталады */
const secs=$$('main section'),out=x=>1-(1-cl(x))**3;
const rnd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
const fit=c=>{const d=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);return [x,w,h]};

/* ---------- хромосома моделі: зертхананың кариотиптеу модуліндегі ұзындықтар мен центромералар ---------- */
const LEN={1:248,2:242,3:198,4:190,5:181,6:171,7:159,8:145,9:138,10:134,11:135,12:133,13:114,14:107,15:102,16:90,17:83,18:80,19:59,20:64,21:47,22:51,X:156,Y:57};
const CI={1:.49,2:.39,3:.46,4:.28,5:.27,6:.39,7:.38,8:.32,9:.34,10:.30,11:.39,12:.27,13:.14,14:.15,15:.16,16:.41,17:.30,18:.23,19:.46,20:.44,21:.25,22:.27,X:.39,Y:.22};
const NAMES=[...Array(22)].map((_,i)=>String(i+1)).concat('X','Y');
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const MODEL={};
NAMES.forEach((n,i)=>{const g=rng(i*977+13),b=[];let t=.03,dark=false;while(t<.97){const w=.03+g()*.07;if(dark)b.push([t,Math.min(.97,t+w),.5+g()*.45]);else g();t+=w;dark=!dark}MODEL[n]={L:LEN[n],ci:CI[n],b}});

/* кариограммадағы жолақты хромосома */
const rod=(x,n,k,w)=>{
  const m=MODEL[n],len=m.L*k,top=-len/2,c=len*m.ci;
  const shape=()=>{x.beginPath();x.roundRect(-w/2,top,w,Math.max(2,c-1),Math.min(w,c)/2);x.roundRect(-w/2,top+c+1,w,len-c-1,w/2)};
  x.save();shape();x.clip();x.fillStyle='#eadff0';x.fillRect(-w,top,w*2,len);
  for(const b of m.b){x.fillStyle=`rgba(74,29,102,${b[2]})`;x.fillRect(-w,top+b[0]*len,w*2,(b[1]-b[0])*len)}
  x.restore();shape();x.strokeStyle='#4a1d66';x.lineWidth=1;x.stroke();
};

/* мұқабадағы X-пішінді метафазалық хромосома: алдын ала бөлек кенепке салынады */
const sprite=(n,size,far)=>{
  const m=MODEL[n],w=size*.13,len=size*(.35+.65*m.L/248),p=len*m.ci,q=len-p,c=document.createElement('canvas');c.width=size*.9;c.height=size*1.3;
  const x=c.getContext('2d');x.translate(c.width/2,c.height/2+p-len/2);
  const path=s=>{x.beginPath();x.moveTo(s*w*1.25,-p);x.quadraticCurveTo(s*w*.55,-p*.35,s*w*.5,0);x.quadraticCurveTo(s*w*.5,q*.45,s*w*1.45,q)};
  const [base,band,lite]=far?['#3a2c6b','#241b4c','#4a3a80']:['#b98ae0','#5e2a86','#ecd9fb'];
  for(const s of [-1,1]){
    x.lineCap='round';x.setLineDash([]);path(s);x.strokeStyle=base;x.lineWidth=w;x.stroke();
    x.lineCap='butt';x.strokeStyle=band;for(const b of m.b){x.globalAlpha=b[2];x.setLineDash([0,b[0]*len*1.03,(b[1]-b[0])*len,9999]);path(s);x.stroke()}
    x.globalAlpha=far?.5:.55;x.setLineDash([]);x.lineCap='round';x.save();x.translate(-w*.24,0);path(s);x.strokeStyle=lite;x.lineWidth=w*.16;x.stroke();x.restore();x.globalAlpha=1;
  }
  x.beginPath();x.ellipse(0,0,w*.72,w*.34,0,0,7);x.fillStyle=band;x.fill();
  return c;
};
const sky=(cv,seed,right)=>{
  let items=null,mx=0,my=0,px=0,py=0;
  cv.parentElement.addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  return t=>{
    const [x,w,h]=fit(cv),wide=w>899,S=wide?Math.min(h*.46,w*.27):Math.min(w*.42,h*.3);
    if(!items||items.w!==w||items.h!==h){
      const near=wide?[[.62,.3,'1',1],[.8,.24,'7',.8],[.92,.52,'3',1],[.71,.66,'X',.95],[.55,.72,'17',.7],[.87,.84,'11',.85],[.64,.98,'5',.8],[.97,.14,'20',.75]]:[[.2,.68,'1',1],[.55,.62,'7',.85],[.85,.72,'3',1],[.42,.86,'X',.9],[.78,.95,'11',.85],[.1,.93,'20',.8]];
      items=[];
      for(let i=0;i<(wide?16:9);i++)items.push({x:right?(wide?.45+rnd(i+seed)*.6:rnd(i+seed)):rnd(i+seed),y:wide||!right?rnd(i+seed+40):.55+rnd(i+seed+40)*.5,a:rnd(i+seed+80)*6.3,z:.35,im:sprite(NAMES[i*5%24],S*.55,true)});
      if(right)near.forEach(([a,b,n,k],i)=>items.push({x:a,y:b,a:(rnd(i+9)-.5)*2.4,z:1,im:sprite(n,S*k*(devicePixelRatio>1?1.5:1),false),d:S*k*.9}));
      items.w=w;items.h=h;
    }
    const low=right&&!wide?cl(cv.parentElement.querySelector('.who').getBoundingClientRect().bottom/h-cv.getBoundingClientRect().top/h+.02):0;
    px+=(mx-px)*.05;py+=(my-py)*.05;
    items.forEach((o,i)=>{
      const e=out((t-.05*i)/2.4),cx=w*(wide?.75:.5),cy=h*(wide?.5:.8);
      const X=mix(cx,o.x*w,e)+Math.sin(t*.3+i*1.7)*14*o.z-px*60*o.z,Y=mix(cy,(low?mix(low+S*.42/h,1,cl((o.y-.6)/.4)):o.y)*h,e)+Math.cos(t*.24+i*2.1)*16*o.z-py*40*o.z;
      const W=o.d||S*.5,H=W*1.3/.9,s=.3+.7*e;
      x.save();x.globalAlpha=cl(e*1.6)*(right?1:.55);x.translate(X,Y);x.rotate(o.a+(1-e)*2.5+Math.sin(t*.17+i)*.16);x.drawImage(o.im,-W*s/2,-H*s/2,W*s,H*s);x.restore();
    });
  };
};

/* ---------- көріністер ---------- */
const SCENE={},END={}; /* END: қозғалыссыз режимде көрсетілетін сәт */
SCENE.cover=sky($('#cover canvas'),3,true);END.cover=9;

SCENE.time=t=>{
  const u=sm((t-.3)/3.4),h=u*72,a=h/12*360;
  $('#p72').textContent=Math.round(h);
  const rot=(d,l,w)=>`<path d="M100 100v-${l}" stroke="#1b1730" stroke-width="${w}" stroke-linecap="round" transform="rotate(${d.toFixed(1)} 100 100)"/>`;
  $('#p1').innerHTML=`<circle cx="100" cy="100" r="88" fill="#fff"/><circle cx="100" cy="100" r="88" fill="none" stroke="#e6daee" stroke-width="14"/><circle cx="100" cy="100" r="88" fill="none" stroke="#7b2d8e" stroke-width="14" pathLength="1" stroke-dasharray="${u} 1" transform="rotate(-90 100 100)"/>${[...Array(12)].map((_,i)=>`<path d="M100 30v8" stroke="#524c66" stroke-width="4" transform="rotate(${i*30} 100 100)"/>`).join('')}${rot(a,38,8)}${rot(a*12,56,5)}<circle cx="100" cy="100" r="7" fill="#7b2d8e"/>`;
  const v=calm?.5:(t/7)%1,mxx=20+v*160,myy=112-Math.sin(v*Math.PI)*70,n=Math.sin(v*Math.PI);
  $('#p2').innerHTML=`<clipPath id="pc"><circle cx="100" cy="100" r="95"/></clipPath><g clip-path="url(#pc)"><rect width="200" height="200" fill="#6d4a9c"/><rect width="200" height="200" fill="#0b1024" opacity="${cl(n*1.7).toFixed(2)}"/>${[...Array(16)].map((_,i)=>`<circle cx="${10+rnd(i)*180}" cy="${10+rnd(i+30)*110}" r="${1.2+rnd(i+60)*1.6}" fill="#fff" opacity="${cl(n*1.4-.3+.3*Math.sin(t*3+i)).toFixed(2)}"/>`).join('')}<circle cx="${mxx}" cy="${myy}" r="17" fill="#f7edc8"/><circle cx="${mxx+5}" cy="${myy-4}" r="4" fill="#e3d6a4"/><circle cx="${mxx-6}" cy="${myy+5}" r="3" fill="#e3d6a4"/><rect y="140" width="200" height="60" fill="#2b1e52"/>${[...Array(9)].map((_,i)=>`<path d="M${22+i*20} ${170-Math.sin(i*.8+t)*13}V${170+Math.sin(i*.8+t)*13}" stroke="#8a78c4" stroke-width="3"/><circle cx="${22+i*20}" cy="${170-Math.sin(i*.8+t)*13}" r="5.5" fill="#ff5a5f"/><circle cx="${22+i*20}" cy="${170+Math.sin(i*.8+t)*13}" r="5.5" fill="#cba3ea"/>`).join('')}</g>`;
  /* алғашқы айналымда 13 қадам түгел жанады, кейін 9-қадамда қате кетеді */
  const c=calm?0:Math.floor(t/6),s=calm?6:t%6,bad=c%2===1,lim=bad?8:12,k=Math.min(lim,Math.floor((s-.4)/.26)),fail=bad&&k===lim,drop=fail?cl((s-3.4)/1.2):0;
  $('#p3').innerHTML=[...Array(13)].map((_,i)=>{const on=i<=k,x=6+i*14.6,y=176-i*13;return `<rect x="${x.toFixed(1)}" y="${(y+(on?drop*drop*(60+i*20):0)).toFixed(1)}" width="12.4" height="${190-y}" rx="3" opacity="${on?1-drop:1}" fill="${fail&&i===lim?'#e0303c':on?'#7b2d8e':'#e0d3e8'}"/>`}).join('');
};END.time=9;

/* әр суретте жүз адам: үлесі қанша болса, сонша адам кезекпен боялады */
const crowd=$$('.crowd');
crowd.forEach(c=>{c.innerHTML=[...Array(100)].map((_,i)=>`<g transform="translate(${15+i%20*14.2} ${22+Math.floor(i/20)*38})"><circle cy="-8" r="4.6"/><path d="M-5.6 18V4a5.6 5.6 0 0 1 11.2 0v14z"/></g>`).join('')});
SCENE.gap=t=>crowd.forEach((c,k)=>{
  const p=+c.dataset.p,e=out((t-.6-k*.7)/2),n=Math.round(p*e);
  if(c.dataset.n!==''+n){c.dataset.n=n;[...c.children].forEach((g,i)=>g.setAttribute('fill',i<n?'#7b2d8e':'#d5c6de'))}
  c.parentElement.querySelector('.pc').textContent=(p*e).toFixed(1).replace('.',',');
});

const bars=$$('.vid i b'),DUR=[78,100,93,88,70,82];
SCENE.video=t=>{let p=calm?1e4:((t-1)*70)%(511+140);bars.forEach((b,i)=>{b.style.transform=`scaleX(${cl(p/DUR[i])})`;p-=DUR[i]})};

/* экранның қай бөлігіне жақындайды: [ортасы x, y, үлкейту] */
const VIEW=[[.118,.21,2.5],[.51,.86,1.7],[.89,.58,2.4],[.5,.5,1]],st=$$('.step'),zm=$('#zoom');
SCENE.flow=t=>{
  const i=calm?3:Math.floor(Math.max(0,t-.6)/3.4)%4;if(zm.dataset.i===''+i)return;zm.dataset.i=i;
  const [cx,cy,z]=VIEW[i],lim=(c)=>Math.min(0,Math.max(1-z,.5-c*z))*100;
  zm.className=zm.className.replace(/ s\d/,'')+' s'+(i+1);
  $('.zoom .base').style.transform=`translate(${lim(cx)}%,${lim(cy)}%) scale(${z})`;
  st.forEach((s,j)=>s.classList.toggle('now',j===i));
};
st.forEach((s,i)=>{s.style.cursor='pointer';s.onclick=()=>{if(!calm)begin.flow=performance.now()-(i*3.4+.7)*1000}});

SCENE.mistakes=t=>{
  const s=calm?3:t%11,shake=s>1.2&&s<4.4,fly=sm((s-4.9)/1.1),fast=cl((s-6.4)/1.6),jx=shake?Math.sin(s*71)*6:0,jy=shake?Math.cos(s*83)*5:0;
  const ang=shake?(s-1.2)**2*55:s<=1.2?0:s<6.4?563:563+(s-6.4)**2*230,good=s>6;
  const tube=(cx,cy,c)=>`<circle cx="${cx}" cy="${cy}" r="17" fill="#eef2fa"/><circle cx="${cx}" cy="${cy}" r="11" fill="${c}"/>`;
  const holes=[...Array(12)].map((_,i)=>`<circle cx="${Math.sin(i*Math.PI/6)*92}" cy="${-Math.cos(i*Math.PI/6)*92}" r="17" fill="#0b1024"/>`).join('');
  const r=ang*Math.PI/180,tx=Math.sin(r+Math.PI)*92,ty=-Math.cos(r+Math.PI)*92;
  $('#cent').innerHTML=`<ellipse cx="240" cy="312" rx="150" ry="12" fill="#060a18"/><g transform="translate(${240+jx} ${158+jy}) rotate(${jx*.5})"><rect x="-155" y="-150" width="310" height="300" rx="56" fill="#e9ecf3"/><path d="M-155 70h310v24a56 56 0 0 1-56 56h-198a56 56 0 0 1-56-56z" fill="#c9cfdd"/><rect x="-38" y="124" width="76" height="17" rx="4" fill="${shake?'#b3202c':good?'#137a55':'#26305c'}"/><circle r="128" fill="#1a2146"/><circle r="120" fill="#59627f"/><g transform="rotate(${ang.toFixed(1)})">${holes}${tube(0,-92,'#d2415a')}</g>${fly>=1?tube(tx.toFixed(1),ty.toFixed(1),'#4a80d0'):''}<circle r="26" fill="#c9cfdd"/><circle r="9" fill="#59627f"/>${good&&fast>.6?`<circle r="92" fill="none" stroke="#eef2fa" stroke-width="30" opacity="${(fast*.3).toFixed(2)}"/>`:''}</g>${fly<1?`<g transform="translate(${mix(480,240+tx,fly).toFixed(1)} ${(mix(158,158+ty,fly)-Math.sin(fly*Math.PI)*60).toFixed(1)})">${tube(0,0,'#4a80d0')}</g>`:''}`;
  const b=$('#toast'),m=good?'Центрифуга теңгерілді, енді бірқалыпты айналады.':'Центрифуга теңгерілмеген! Қарсы ұяға теңгергіш пробирка қойыңыз.';
  if(b.textContent!==m)b.textContent=m;b.classList.toggle('good',good);b.style.opacity=good||s>1.6?1:0;
};

/* 47 хромосома: шашыраңқы метафаза, содан кейін кариограмма */
const SET=NAMES.flatMap(n=>n==='X'||n==='Y'?[[n,0,1]]:n==='21'?[[n,0,3],[n,1,3],[n,2,3]]:[[n,0,2],[n,1,2]]),FORM='47,XY,+21';
SCENE.cyto=t=>{
  const [x,W,H]=fit($('#kcan')),C=W>700?12:6,R=24/C,cw=W/C,rows=[...Array(R)].map((_,r)=>Math.max(...NAMES.slice(r*C,r*C+C).map(n=>LEN[n]))),k=(H-R*32)/rows.reduce((a,b)=>a+b),w=Math.min(17,cw*.19);
  const base=rows.map((_,r)=>rows.slice(0,r+1).reduce((a,b)=>a+b)*k+r*32),e0=sm((t-2)/1),rx=Math.min(W*.46,H*.95),ry=H*.44;
  if(e0<1){x.globalAlpha=1-e0;x.beginPath();x.ellipse(W/2,H/2,rx,H*.5-2,0,0,7);x.fillStyle='#fff';x.fill();x.globalAlpha=1}
  x.font=`700 ${W>700?16:14}px "JetBrains Mono",monospace`;x.textAlign='center';
  NAMES.forEach((n,i)=>{const r=Math.floor(i/C),cx=(i%C+.5)*cw,on=sm((t-2.4-i*.09)/.5);x.globalAlpha=on;x.fillStyle='#8b7a9c';x.fillRect(cx-cw*.44,base[r]+3,cw*.88,2);x.fillStyle=n==='21'&&t>7?'#c2183a':'#1b1730';x.fillText(n,cx,base[r]+22)});
  const hi=sm((t-7)/.6);
  if(hi>0){const i=20,r=Math.floor(i/C),cx=(i%C+.5)*cw,h=LEN[21]*k+18,ww=w*4.6+8;x.globalAlpha=hi;x.fillStyle='#ffd5dc';x.beginPath();x.roundRect(cx-ww/2,base[r]-h+4,ww,h,10);x.fill();x.strokeStyle='#c2183a';x.lineWidth=2.5+Math.sin(t*4);x.stroke()}
  x.globalAlpha=1;
  SET.forEach(([n,j,m],i)=>{
    const id=NAMES.indexOf(n),r=Math.floor(id/C),q=i*2.399963,rad=Math.sqrt((i+.6)/47.5)*.9,sx=W/2+Math.cos(q)*rad*rx,sy=H/2+Math.sin(q)*rad*ry;
    const last=n==='21'&&j===2,go=sm((t-(last?6.1:2.6+id*.12+j*.05))/1.1),a=out((t-.03*i)/.7);if(a<=0)return;
    const tx=(id%C+.5)*cw+(j-(m-1)/2)*w*1.35,ty=base[r]-LEN[n]*k/2;
    x.save();x.translate(mix(sx+Math.sin(t+i)*3*(1-go),tx,go),mix(sy,ty,go)-Math.sin(go*Math.PI)*26);x.rotate((1-go)*(rnd(i+5)*5-2.5));const z=a*(1+Math.sin(go*Math.PI)*.18)*(1+(1-go)*(W>700?0:-.2));x.scale(z,z);rod(x,n,k,w);x.restore();
  });
  const c=calm?9:Math.floor(cl((t-7.4)/1.3)*9),f=$('#formula');
  const cnt=t<2?`${Math.min(47,Math.floor(t/1.5*47))} дана`:t<7.4?'47 хромосома':null,s=cnt||FORM.slice(0,c);
  if(f.dataset.s!==s){f.dataset.s=s;f.innerHTML=cnt?`<span style="font-size:.62em">${s}</span>`:s+(c<9?'<span class="caret"></span>':'')}
};END.cyto=20;

/* ПТР: зертханадағы молекулалық көрініс */
const ST={t:1,p:1,open:1,bind:1,enz:1,nt:1,grow:1},TV=[95,58,72],PH=[['den','95 °C','Қос тізбек екіге ажырайды.',2.6],['ann','58 °C','Праймерлер тізбектің өзіне сәйкес аймағына қосылады.',3],['ext','72 °C','Полимераза жаңа тізбекті ұзартады.',4.4]];
const num=v=>v>=1e9?(v/1e9).toFixed(1).replace('.',',')+' млрд':v>=1e6?(v/1e6).toFixed(0)+' млн':v>=1e4?(v/1e3).toFixed(0)+' мың':String(v);
SCENE.pcr=t=>{
  let u=calm?99:Math.max(0,t-.7)%24,h='',cap='',c=0,temp=0,part=0;
  for(let i=0;i<3&&!cap;i++){if(u<PH[i][3]){const q=u/PH[i][3];h=pcrFrame(ST,PH[i][0],q,t);cap=`<b>${PH[i][1]}.</b> ${PH[i][2]}`;temp=i;part=q;c=i===2&&q>.85?1:0}else u-=PH[i][3]}
  if(!cap){
    const g=Math.min(4,Math.floor(u/1.1));cap='<b>Әр циклде</b> көшірме саны екі еселенеді.';
    if(calm){h=grid(5,1);c=30}
    else{h=grid(2+g,g===4?cl((u-4.4)/1.1):u/1.1%1);c=u<5.5?2+g:Math.min(30,6+Math.floor((u-5.5)/.13))}
    const z=u*3%3;temp=calm?2:Math.floor(z);part=z%1;
  }
  $('#mol').innerHTML=h;const m=$('#mcap');if(m.dataset.c!==cap){m.dataset.c=cap;m.innerHTML=cap}
  $('#copies').textContent=num(2**c);$('#cyc').textContent=c;
  const Y=v=>168-(v-45)/55*140,X=i=>70+i*108,pts=TV.map((v,i)=>`${i?'L':'M'}${X(i)+(i?22:0)} ${Y(v)}H${X(i)+108}`).join('');
  const f=cl(part/.2),from=TV[(temp+2)%3],dy=calm?Y(72):mix(Y(from),Y(TV[temp]),f),dx=X(temp)+(calm?1:part)*108;
  $('#prof').innerHTML=`<path d="${pts}" fill="none" stroke="#cba3ea" stroke-width="5" stroke-linejoin="round"/>${TV.map((v,i)=>`<text x="${X(i)+62}" y="${Y(v)+(i===1?-12:28)}" text-anchor="middle" font-size="22" font-weight="700" font-family="JetBrains Mono" fill="${i===temp&&!calm?'#ffd166':'#b9c1d8'}">${v} °C</text>`).join('')}<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="16" fill="#ffd166" opacity=".25"/><circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="7" fill="#ffd166"/>`;
};

SCENE.gel=t=>{
  const u=out((t-.9)/3.6),uv=sm((t-4.4)/.8),Y=b=>108+(1-Math.log10(b/100))*250,y=b=>mix(44,Y(b),u);
  const band=(x,b,o)=>`<rect x="${x-6}" y="${(y(b)-6).toFixed(1)}" width="112" height="20" rx="8" fill="#ff8a3c" opacity="${(uv*o*.35).toFixed(2)}"/><rect x="${x}" y="${y(b).toFixed(1)}" width="100" height="8" rx="4" fill="${uv>.5?'#ffb36b':'#7f8fdc'}" opacity="${(cl((t-.9)*3)*mix(.45,1,uv)*o).toFixed(2)}"/>`;
  const L=[110,280,450],bp=[1000,900,800,700,600,500,400,300,200,100],q=sm((t-5.6)/.6);
  $('#gelsvg').innerHTML=`<rect width="640" height="400" rx="16" fill="#04050c"/>${L.map((x,i)=>`<rect x="${x}" y="40" width="100" height="16" rx="3" fill="#2f47b5" opacity="${(1-u*.55).toFixed(2)}"/><text x="${x+50}" y="28" text-anchor="middle" font-size="19" font-weight="600" fill="#b9c1d8">${['Маркер','Пациент','Бақылау'][i]}</text>`).join('')}${bp.map(b=>band(110,b,b===500?1:.65)+([1000,500,300,100].includes(b)?`<text x="96" y="${(Y(b)+11).toFixed(1)}" text-anchor="end" font-size="19" fill="#b9c1d8" opacity="${uv.toFixed(2)}">${b}</text>`:'')).join('')}${band(280,500,1)}<g opacity="${q.toFixed(2)}"><rect x="272" y="${Y(300)-7}" width="116" height="22" rx="8" fill="none" stroke="#ff7a80" stroke-width="3" stroke-dasharray="9 7" stroke-dashoffset="${(t*12%16).toFixed(1)}"/><text x="406" y="${Y(300)+11}" font-size="20" font-weight="700" fill="#ff9a9d">45-экзон жоқ</text></g>`;
};END.gel=8;

const sig=(x,y,c,a,p)=>a<=0?'':`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(24+p*5)*a}" fill="${c}" opacity=".24"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${10*a}" fill="${c}"/>`;
const nuc=t=>`<rect width="480" height="300" rx="16" fill="#04050c"/><g transform="translate(240 150) scale(${(.8+.2*out(t/1)).toFixed(3)}) translate(-240 -150)"><ellipse cx="240" cy="150" rx="164" ry="132" fill="#1c3192"/><ellipse cx="226" cy="138" rx="136" ry="106" fill="#2742b4"/><ellipse cx="206" cy="118" rx="86" ry="62" fill="#3554cc"/></g>`;
SCENE.fish=t=>{
  const A=[[168,104,0],[252,212,0],[318,120,0],[214,160,1],[290,176,1]],pl=i=>Math.sin(t*2.4+i*1.3),ap=i=>out((t-1.1-i*.65)/.5);
  $('#f1').innerHTML=nuc(t)+A.map(([x,y,g],i)=>sig(x,y,g?'#3fe08f':'#ff4d55',ap(i),pl(i))).join('');
  const r=A.filter((a,i)=>!a[2]&&ap(i)>0).length,g=A.filter((a,i)=>a[2]&&ap(i)>0).length;$('#f1t').textContent=`${r} қызыл, ${g} жасыл`;
  /* қызыл мен жасыл сигнал жақындап, бір нүктеде сарыға айналады */
  const s=cl((t-1.4)/.6),m=[sm((t-2.8)/1.6),sm((t-3.6)/1.6)],F=[[206,116],[272,204]],D=[[-66,34,70,-30],[74,18,-64,18]];
  let h=nuc(t)+sig(150,196,'#ff4d55',s,pl(1))+sig(332,96,'#3fe08f',s,pl(2)),y=0;
  F.forEach(([x,yy],i)=>{const k=1-m[i],[a,b,c,d]=D[i];if(m[i]<.97)h+=sig(x+a*k,yy+b*k,'#ff4d55',s,pl(3))+sig(x+c*k,yy+d*k,'#3fe08f',s,pl(4));else{y++;const f=cl((t-(4.4+i*.8))/.7);h+=sig(x,yy,'#ffe14a',1.12,pl(5+i))+(f<1?`<circle cx="${x}" cy="${yy}" r="${20+f*50}" fill="none" stroke="#ffe14a" stroke-width="3" opacity="${(1-f).toFixed(2)}"/>`:'')}});
  $('#f2').innerHTML=h;$('#f2t').textContent=y?`${3-y} қызыл, ${3-y} жасыл, ${y} сары`:'3 қызыл, 3 жасыл';
};

const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),blend=(a,b,k)=>{const p=hex(a),q=hex(b);return `rgb(${p.map((v,i)=>Math.round(mix(v,q[i],k)))})`};
SCENE.bioped=t=>{
  const F=['#2f9d7a','#e3cf7e','#4a80d0','#ccd78e','#cdb45e','#5a80cc'],RG=['#8a4b14','#f0a020','#3a78d8','#ffffff','#e8edf5','#3b5fc0'];
  $('#tubes').innerHTML=F.map((c,i)=>{const x=40+i*94,t0=.8+i*.75,d=cl((t-t0)/.55),k=sm((t-t0-.5)/1.3),p=i===1?sm((t-t0-1.2)/1.6):0,hit=d>=1&&t-t0<1.15?Math.sin((t-t0-.55)/.6*Math.PI):0;
    const body=`M${x} 70v216a35 35 0 0 0 70 0V70`;
    return `<path d="${body}" fill="#26305c"/><path d="M${x+5} ${170-hit*5}v116a30 30 0 0 0 60 0V${170-hit*5}q-30 ${hit*22} -60 0z" fill="${blend('#e2cc6c',c,k)}"/>${p?`<ellipse cx="${x+35}" cy="303" rx="${24*p}" ry="${12*p}" fill="#ee9a10"/>`:''}${p&&p<1?[0,1,2,3].map(j=>`<circle cx="${x+18+j*11}" cy="${190+((t*70+j*31)%100)}" r="3.5" fill="#ee9a10"/>`).join(''):''}<path d="${body}M${x-5} 70h80" fill="none" stroke="#dfe6f5" stroke-width="4" stroke-linecap="round"/><path d="M${x+14} 90v180" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".25"/>${d>0&&d<1?`<path d="M${x+35} ${mix(6,150,d*d)}q-12 18 0 24q12 -6 0 -24z" fill="${RG[i]}"/>`:''}<text x="${x+35}" y="363" text-anchor="middle" font-size="25" font-weight="700" fill="${i<2&&k>.6?'#ffd166':'#b9c1d8'}">${i+1}</text>`}).join('');
};END.bioped=20;

const flip=(el,t,per)=>{const a=[...el.children],i=calm?0:Math.floor(t/per)%a.length;a.forEach((s,j)=>s.className=j===i?'now':j===(i+a.length-1)%a.length?'up':'')};
const op=$$('.opt'),why=$('.why'),chip=$$('#chips span');
SCENE.check=t=>{
  const s=t%12,done=calm||s>3;op.forEach((o,i)=>{o.classList.toggle('yes',done&&i===1);o.classList.toggle('no',done&&i!==1)});why.classList.toggle('show',calm||s>3.5);
  const left=calm?720:720-Math.floor(t);$('#clock').textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;$('#ring').setAttribute('stroke-dasharray',`${cl(1-(t%60)/60)} 1`);
  const p=t%9,hit=calm||p>4?4:p<1.2?-1:[0,3,1,5,2,0,3][Math.floor((p-1.2)/.4)];chip.forEach((c,i)=>c.classList.toggle('hit',i===hit));
  flip($('#gloss'),t,2.2);
};
SCENE.tech=t=>flip($('#langs'),t,2.4);
/* куәлік: толық бет, тақырыбы мен нөмірі, авторлары мен атауы, мөрі мен QR-коды */
const cert=$('#cert'),paper=$('#cert img');
SCENE.rights=t=>{
  $('#certno').textContent=Math.round(83027*out((t-.5)/1.6));
  const W=cert.clientWidth,H=cert.clientHeight,ph=W*1988/1406,i=calm||t<3?0:[1,2,3,0][Math.floor((t-3)/4)%4],key=[i,W,H].join();
  if(cert.dataset.k===key)return;cert.dataset.k=key;
  const z=i?1:H/ph,y=i?Math.max(H-ph,Math.min(0,H/2-[0,.27,.42,.84][i]*ph)):0;
  paper.style.transform=`translate(${(W-W*z)/2}px,${y}px) scale(${z})`;
};
const nums=$$('.four .big');
SCENE.result=t=>nums.forEach((n,i)=>{const v=Math.round(n.dataset.n*out((t-.3-i*.15)/1.8));if(n.textContent!==''+v)n.textContent=v});

SCENE.conclusion=t=>{const e=out((t-.8)/2);$('#r90').setAttribute('stroke-dasharray',`${.9*e} 1`);$('#t90').textContent=Math.round(90*e)+' %'};

/* ДНҚ спиралі солдан оңға қарай ұзарып, баяу айналады */
SCENE.future=t=>{
  const [x,w,h]=fit($('#helix')),R=h*.36,L=Math.max(230,h*1.5),grow=sm(t/3.6)*(w+40),st=Math.max(12,w/64),C=['#7b2d8e','#cba3ea','#2742b4','#ff5a5f'],pt=(px,s)=>{const f=px/L*6.283+t*.7+s*Math.PI;return [px,h/2+Math.sin(f)*R,Math.cos(f)]};
  const seg=[];
  for(let i=0,px=-20;px<grow;px+=st,i++){
    const a=pt(px,0),b=pt(px,1),m=(a[1]+b[1])/2;
    seg.push([0,()=>{x.lineWidth=5;x.strokeStyle=C[i%4];x.globalAlpha=.75;x.beginPath();x.moveTo(px,a[1]);x.lineTo(px,m);x.stroke();x.strokeStyle=C[(i+2)%4];x.beginPath();x.moveTo(px,m);x.lineTo(px,b[1]);x.stroke()}]);
    for(const s of [0,1]){const p=pt(px,s),q=pt(Math.min(px+st,grow),s);seg.push([p[2],()=>{x.globalAlpha=1;x.lineWidth=10+p[2]*4;x.strokeStyle=p[2]>0?'#4a1d66':'#a98abb';x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()}])}
  }
  x.lineCap='round';seg.sort((a,b)=>a[0]-b[0]).forEach(s=>s[1]());x.globalAlpha=1;
};

const QR=['11111110011000101100001111111','10000010101000101000001000001','10111010110110110000001011101','10111010111001001101101011101','10111010000111001011101011101','10000010001010101110001000001','11111110101010101010101111111','00000000111010010010100000000','10000010110001100110111001110','01110101001000110111010110110','00110011100110011100110110000','10111001111010100010001011000','10000110101000001000101100001','10111100111110011111101110011','00101010000111010010100001100','10000101111110100001001000101','00100011011111011100010101100','10100000001101011111111110111','11111011000000010001111011001','10100001011000101001100000000','10111111011110010111111110111','00000000110010110110100011000','11111110000010010101101011100','10000010011110011000100010010','10111010011001101001111111010','10111010001011011011100001101','10111010010010011101001111110','10000010010110000001001101101','11111110100101110100000111100'];
/* QR-кодтың шаршылары жан-жақтан ұшып келіп жиналады */
const qrScene=(id,seed)=>{
  const back=sky($(`#${id} .sky`),seed,false),cv=$(`#${id} .qr`);
  return t=>{
    back(t);const [x,w]=fit(cv),m=Math.floor(w/37),o=(w-m*29)/2;x.fillStyle='#0b1024';
    QR.forEach((row,r)=>{for(let c=0;c<29;c++)if(row[c]==='1'){const i=r*29+c,e=out((t-.4-rnd(i)*1.1)/1.2);if(e<=0)continue;const s=m*e+(e>=1?.4:0);x.fillRect(mix(rnd(i+7)*w,o+c*m,e),mix(rnd(i+3)*w,o+r*m,e),s,s)}});
  };
};
SCENE.open=qrScene('open',33);SCENE.finish=qrScene('finish',21);

/* ---------- қай бөлім ашық екенін бақылау ---------- */
const begin={},live=new Set();
let cur=0,raf=0;
const draw=(id,t)=>{const f=SCENE[id];if(f)f(t)};
const loop=now=>{raf=0;for(const id of live)draw(id,(now-begin[id])/1000);if(live.size)raf=requestAnimationFrame(loop)};
const start=s=>{s.classList.add('on');if(!SCENE[s.id])return;if(calm)return draw(s.id,END[s.id]||30);begin[s.id]=performance.now();live.add(s.id);if(!raf)raf=requestAnimationFrame(loop)};
const stop=s=>{live.delete(s.id);if(!calm&&deck())s.classList.remove('on');delete zm.dataset.i};
const deck=()=>innerWidth>899;
const N=secs.length,pos=$('#pos'),notes=$('#notes'),toc=$('#toc');
const show=i=>{cur=i;pos.textContent=`${i+1} / ${N}`;$('#line').style.transform=`scaleX(${(i+1)/N})`;notes.textContent=secs[i].querySelector('aside').textContent;notes.scrollTop=0;if(i||location.hash)try{history.replaceState(null,'','#'+secs[i].id)}catch(e){}};
const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting)start(e.target);else stop(e.target)}},{rootMargin:'-18% 0px -18% 0px'});
const mid=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)show(secs.indexOf(e.target))},{rootMargin:'-50% 0px -50% 0px'});
const go=i=>{i=Math.max(0,Math.min(N-1,i));secs[i].scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})};
let want=null,wt=0;
const step=d=>{const b=want??cur;want=Math.max(0,Math.min(N-1,b+d));clearTimeout(wt);wt=setTimeout(()=>want=null,900);go(want)};
if(calm)secs.forEach(s=>{start(s)});else secs.forEach(s=>io.observe(s));
const at=Math.max(0,secs.findIndex(s=>s.id===wanted));
if(at)secs[at].scrollIntoView({behavior:'auto'});
show(at);secs.forEach(s=>mid.observe(s));
if(calm){const re=new ResizeObserver(()=>['cover','open','cyto','rights','future','finish'].forEach(id=>draw(id,END[id]||30)));re.observe(document.body)}
if(document.fonts)document.fonts.ready.then(()=>{if(calm)draw('cyto',20)});

/* ---------- басқару ---------- */
const again=()=>{const s=secs[cur];if(calm)return;s.classList.remove('on');live.delete(s.id);delete zm.dataset.i;void s.offsetWidth;setTimeout(()=>start(s),260)};
const sheet=(el,btn,on)=>{el.hidden=!on;btn.setAttribute('aria-expanded',on)};
const tNotes=()=>{sheet(toc,pos,false);sheet(notes,$('#bnote'),notes.hidden)},tToc=()=>{sheet(notes,$('#bnote'),false);sheet(toc,pos,toc.hidden)};
const full=()=>{const p=document.fullscreenElement?document.exitFullscreen():root.requestFullscreen&&root.requestFullscreen();if(p&&p.catch)p.catch(()=>{})};
toc.innerHTML=secs.map((s,i)=>`<button data-i="${i}">${i+1}. ${s.dataset.t}</button>`).join('');
toc.onclick=e=>{const b=e.target.closest('button');if(b){sheet(toc,pos,false);go(+b.dataset.i)}};
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);$('#again').onclick=again;$('#bnote').onclick=tNotes;pos.onclick=tToc;
if(document.fullscreenEnabled)$('#full').onclick=full;else $('#full').hidden=true;
if(calm)$('#again').hidden=true;
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.target.isContentEditable)return;
  const k=e.key,c=e.code,btn=e.target.closest&&e.target.closest('button,a');
  if(k==='ArrowRight'||k==='PageDown'||(k==='ArrowDown'&&deck())||(k===' '&&!btn&&!e.shiftKey))step(1);
  else if(k==='ArrowLeft'||k==='PageUp'||(k==='ArrowUp'&&deck())||(k===' '&&!btn))step(-1);
  else if(k==='Home')go(0);else if(k==='End')go(N-1);
  else if(c==='KeyR')again();else if(c==='KeyN')tNotes();else if(c==='KeyF')full();
  else if(k==='Escape'){sheet(notes,$('#bnote'),false);sheet(toc,pos,false)}
  else return;
  e.preventDefault();
});

}
