/* ru: generated from ../fx.js by tools/i18n/build.py; edit the Kazakh source and tools/i18n/translations.json, then rebuild */
/* Анимациялар: центрифуга, құралдың қонуы, әрекет клиптері, таймер, тұнба, хаттама белгілері.
   Хаттаманың логикасына әсер етпейді: тек көрініс. */
(()=>{
const L=window.LAB,$=L.$,NS='http://www.w3.org/2000/svg';
const RM=matchMedia('(prefers-reduced-motion: reduce)'),calm=()=>RM.matches;
const fx=L.fx={};
const EASE='cubic-bezier(.4,0,.2,1)';
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);

/* әр құралдың түсі мен қимылы */
const COLOR={orcein:'#7b2d8e',giemsa:'#5a4aa8',dapi:'#3d5afe',probe:'#ff6b6b',tol:'#2f5fb0',ben:'#3a7bd0',fe:'#8a5a22',dnph:'#c9a227',
  trypsin:'#e9d98a',phyto:'#8fd3a8',colchicine:'#e3c27a',mg:'#7fb2ff',dntp:'#f0c419',buffer:'#e8ecf1'};
const CLEAR='rgba(215,232,248,.85)';
const KIND={pipette:'drop',buffer:'drop',mg:'drop',dntp:'drop',primer:'drop',taq:'drop',tmpl:'drop',probe:'drop',
  spatula:'scrape',cover:'lay',gox:'dip',balance:0};
const kindOf=item=>item in KIND?KIND[item]:'pour';

const layer=(w,h,html)=>{const d=document.createElement('div');d.className='fx';d.style.width=w+'px';d.style.height=h+'px';if(html)d.innerHTML=html;document.body.appendChild(d);return d};
const T=(c,w,h,r=0,k=1)=>`translate(${c.x-w/2}px,${c.y-h/2}px) rotate(${r}deg) scale(${k})`;
const restart=(el,c)=>{if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c);setTimeout(()=>el.classList.remove(c),900)};

/* svg ішіндегі нүктенің экрандағы орны (viewBox, meet) */
function spot(sv){
  const r=sv.getBoundingClientRect(),vb=sv.viewBox&&sv.viewBox.baseVal;
  if(!vb||!vb.width)return{x:r.left+r.width/2,y:r.top+r.height*.2,slide:false};
  const k=Math.min(r.width/vb.width,r.height/vb.height),ox=r.left+(r.width-vb.width*k)/2,oy=r.top+(r.height-vb.height*k)/2;
  const slide=vb.width>vb.height*1.8,px=slide?vb.width*.625:vb.width/2,py=slide?vb.height*.5:vb.height*.13;
  return{x:ox+px*k,y:oy+py*k,slide};
}
const targetSvg=drop=>{const t=document.querySelector(`[data-drop="${drop}"]`);return t&&t.querySelector('svg')};

/* ---------- құралдың қонуы, қайтуы, жарқыл ---------- */
fx.flash=(el,ok)=>{if(!el)return;const c=el.matches('#stage')?el:(el.querySelector('.card')||el);restart(c,ok?'fok':'fbad')};
fx.land=(g,r)=>{if(!g)return;if(calm()){g.remove();return}
  const w=parseFloat(g.style.width),h=parseFloat(g.style.height),cur=getComputedStyle(g).transform;
  g.animate([{transform:cur,opacity:.95},{transform:T({x:r.left+r.width/2,y:r.top+r.height/2},w,h,0,.25),opacity:0}],{duration:280,easing:'ease-in',fill:'forwards'}).onfinish=()=>g.remove()};
fx.back=(g,src)=>{if(!g)return;const s=src&&(src.querySelector('svg')||src);if(calm()||!s){g.remove();return}
  const r=s.getBoundingClientRect(),w=parseFloat(g.style.width),h=parseFloat(g.style.height),cur=getComputedStyle(g).transform;
  g.animate([{transform:cur},{transform:T({x:r.left+r.width/2,y:r.top+r.height/2},w,h,0,Math.min(1,r.height/h)),opacity:.3}],{duration:380,easing:EASE,fill:'forwards'}).onfinish=()=>g.remove()};

/* ---------- жағындыға тамған сұйықтықтың жайылуы ---------- */
fx.spread=(drop,col)=>{const sv=targetSvg(drop);if(!sv)return;const vb=sv.viewBox.baseVal;if(!vb||vb.width<vb.height*1.8)return;
  const e=document.createElementNS(NS,'ellipse');e.setAttribute('cx',vb.width*.625);e.setAttribute('cy',vb.height*.5);e.setAttribute('rx',vb.width*.275);e.setAttribute('ry',vb.height*.2);
  e.setAttribute('fill',col);e.style.transformBox='fill-box';e.style.transformOrigin='30% 50%';e.style.opacity=0;
  sv.insertBefore(e,sv.lastElementChild);
  e.animate([{transform:'scale(.04,.2)',opacity:.95},{transform:'scale(.5,.8)',opacity:.75,offset:.25},{transform:'scale(1)',opacity:.5,offset:.7},{transform:'scale(1)',opacity:0}],{duration:2000,easing:'ease-out',fill:'forwards'}).onfinish=()=>e.remove()};
fx.ripple=(p,col)=>{const d=layer(16,16);d.style.border=`2px solid ${col}`;d.style.borderRadius='50%';
  d.animate([{transform:`translate(${p.x-8}px,${p.y-8}px) scale(.3)`,opacity:1},{transform:`translate(${p.x-8}px,${p.y-8}px) scale(2.6,1.1)`,opacity:0}],{duration:600,easing:'ease-out',fill:'forwards'}).onfinish=()=>d.remove()};

/* ---------- әрекет клипі: құрал үлгіге барып, өз жұмысын жасайды ----------
   onLand — сұйықтық үлгіге тиген сәт (сол кезде сахна жаңа күйге ауысады). Клип болмаса 0 қайтарады. */
fx.clip=(item,from,drop,onLand)=>{
  const kind=kindOf(item);if(!kind||calm())return 0;
  const src=document.querySelector(`#tray [data-item="${item}"] svg`),sv=targetSvg(drop);if(!src||!sv)return 0;
  const P=spot(sv),col=COLOR[item]||CLEAR,F={x:from.left+from.width/2,y:from.top+from.height/2};
  const w=86,h=w*1.5,s=w/80,tool=layer(w,h,src.outerHTML);tool.style.transformOrigin='50% 50%';
  let D=1200,land=.45,K;
  const fin=()=>{tool.remove();extra.forEach(e=>e.remove())},extra=[];
  const liquid=kind==='pour'||kind==='drop',splash=()=>{onLand&&onLand();if(liquid)(P.slide?fx.spread(drop,col):fx.ripple(P,col));else if(kind==='scrape'&&!P.slide)fx.ripple(P,'rgba(242,230,240,.9)')};
  if(kind==='pour'){
    D=1350;land=.42;const mouth={x:-52.6*s,y:19.2*s},fall=P.slide?64:54,C={x:P.x-mouth.x,y:P.y-fall-mouth.y};
    K=[{transform:T(F,w,h)},{transform:T(C,w,h,-110),offset:.3},{transform:T(C,w,h,-110),offset:.76},{transform:T({x:C.x+40,y:C.y-30},w,h,-10,.9),opacity:0}];
    const st=layer(5,fall);st.style.background=col;st.style.borderRadius='3px';st.style.transformOrigin='50% 0';st.style.left=P.x-2.5+'px';st.style.top=P.y-fall+'px';extra.push(st);
    st.animate([{transform:'scaleY(0)',opacity:0},{transform:'scaleY(0)',opacity:.95,offset:.3},{transform:'scaleY(1)',opacity:.95,offset:.4},{transform:'scaleY(1)',opacity:.95,offset:.72},{transform:'scaleY(1)',opacity:0,offset:.8},{transform:'scaleY(1)',opacity:0}],{duration:D,fill:'forwards'});
  }else if(kind==='drop'){
    D=1150;land=.6;const tip=56*s,C={x:P.x,y:P.y-tip+(P.slide?-16:18)};
    K=[{transform:T(F,w,h)},{transform:T(C,w,h),offset:.35},{transform:T({x:C.x,y:C.y+5},w,h),offset:.48},{transform:T(C,w,h),offset:.58},{transform:T(C,w,h),offset:.72},{transform:T({x:C.x,y:C.y-40},w,h),opacity:0}];
    const dr=layer(9,12);dr.style.background=col;dr.style.borderRadius='50% 50% 50% 50% / 60% 60% 40% 40%';extra.push(dr);
    dr.animate([{transform:`translate(${P.x-4.5}px,${C.y+tip}px) scale(0)`,opacity:0},{transform:`translate(${P.x-4.5}px,${C.y+tip}px) scale(0)`,opacity:1,offset:.47},{transform:`translate(${P.x-4.5}px,${C.y+tip}px) scale(1)`,opacity:1,offset:.5},{transform:`translate(${P.x-4.5}px,${C.y+tip+10}px) scale(.8,1.2)`,opacity:1,offset:.6},{transform:`translate(${P.x-4.5}px,${C.y+tip+10}px) scale(0)`,opacity:0,offset:.62},{transform:`translate(${P.x-4.5}px,${C.y+tip+10}px) scale(0)`,opacity:0}],{duration:D,fill:'forwards'});
  }else if(kind==='scrape'){
    /* жасушалары бар ұшы төмен қарайды, үлгіге батып, шайылады */
    D=1400;land=.7;const C={x:P.x-24*s,y:P.y-41.6*s+(P.slide?-6:30)},up={x:C.x,y:C.y-60};
    K=[{transform:T(F,w,h)},{transform:T(up,w,h,180),offset:.28},{transform:T(C,w,h,180),offset:.4},{transform:T({x:C.x,y:C.y-12},w,h,186),offset:.5},{transform:T(C,w,h,174),offset:.6},{transform:T({x:C.x,y:C.y-12},w,h,186),offset:.68},{transform:T(C,w,h,180),offset:.76},{transform:T({x:up.x+20,y:up.y-20},w,h,150),opacity:0}];
  }else if(kind==='lay'){
    D=1000;land=.7;const C={x:P.x,y:P.y};
    K=[{transform:T(F,w,h)},{transform:T({x:C.x,y:C.y-50},w,h,0,.9),offset:.4},{transform:T(C,w,h,0,.8),opacity:.9,offset:.7},{transform:T(C,w,h,0,.8),opacity:0}];
  }else{ /* dip */
    D=1200;land=.5;const C={x:P.x,y:P.y-h*.3};
    K=[{transform:T(F,w,h)},{transform:T(C,w,h),offset:.3},{transform:T({x:C.x,y:C.y+34},w,h),offset:.48},{transform:T({x:C.x,y:C.y+34},w,h),offset:.6},{transform:T(C,w,h),offset:.76},{transform:T({x:C.x,y:C.y-40},w,h),opacity:0}];
  }
  /* пробирканың қақпағы ашылып, соңында қайта жабылады */
  const vb=sv.viewBox.baseVal;
  if(vb&&vb.width===90&&vb.height===300)[...sv.querySelectorAll(':scope>rect')].slice(0,2).forEach(c=>{c.style.transformBox='view-box';
    {const o=kind==='pour'?'translate(-48px,-2px) rotate(-42deg)':'translate(50px,-8px) rotate(40deg)';
    c.animate([{transform:'none'},{transform:o,offset:.22},{transform:o,offset:.84},{transform:'none'}],{duration:D,easing:EASE})}});
  tool.animate(K,{duration:D,easing:EASE,fill:'forwards'}).onfinish=fin;
  const g=L.gen;setTimeout(()=>{if(g===L.gen)splash()},D*land);
  return D;
};

/* ---------- центрифуга: үдеу, айналу, тежелу ---------- */
fx.centrifuge=ms=>{
  const card=$('#card-centrifuge'),lid=$('#cLid'),blur=$('#cBlur'),disp=$('#cDisp'),slots=L.$$('#rotor .sl');if(!slots.length)return;
  const g=L.gen,t0=performance.now(),up=Math.min(900,ms*.3),down=Math.min(1000,ms*.35);let th=0,last=t0;
  const place=a=>slots.forEach((e,i)=>{const q=i*Math.PI/6+a;e.setAttribute('cx',(110+Math.cos(q)*42).toFixed(1));e.setAttribute('cy',(84+Math.sin(q)*22).toFixed(1))});
  const stop=()=>{card&&card.classList.remove('hum');if(blur)blur.style.opacity=0;if(lid){lid.style.opacity=0;lid.style.transform=''}slots.forEach(e=>e.style.opacity='');place(0)};
  card&&!calm()&&card.classList.add('hum');
  const frame=now=>{
    if(g!==L.gen||!slots[0].isConnected)return stop();
    const t=now-t0,v=t<up?smooth(t/up):t>ms-down?smooth((ms-t)/down):1;
    th+=v*(calm()?.04:.5)*(now-last)/16.7;last=now;place(th);
    slots.forEach(e=>e.style.opacity=1-v*.75);
    if(blur)blur.style.opacity=v*.85;
    if(lid){const o=Math.max(0,Math.min(1,t/300,(ms-t)/300));lid.style.opacity=o;lid.style.transform=`translateY(${(1-o)*-10}px)`}
    if(disp)disp.textContent=String(Math.round(1000*v)).padStart(4,'0');
    if(t<ms)requestAnimationFrame(frame);else stop();
  };
  requestAnimationFrame(frame);
};

/* ---------- центрифугадан кейін жасушалардың тұнуы ---------- */
fx.settle=()=>{
  if(calm())return;const sv=$('#stage svg');if(!sv)return;const pel=sv.querySelector('.pel');if(!pel)return;
  const liq=sv.querySelector('.liq'),lvl=liq?+liq.dataset.l:120;
  pel.style.transformBox='fill-box';pel.style.transformOrigin='50% 100%';
  pel.animate([{transform:'scale(.1,.2)',opacity:.2},{transform:'scale(1)',opacity:1}],{duration:1300,easing:'ease-out'});
  const cloud=document.createElementNS(NS,'path');cloud.setAttribute('d',`M26 ${lvl}h38v${252-lvl}a19 19 0 0 1-38 0z`);cloud.setAttribute('fill','rgba(238,228,240,.85)');
  pel.before(cloud);cloud.animate([{opacity:1},{opacity:0}],{duration:1300,easing:'ease-in',fill:'forwards'}).onfinish=()=>cloud.remove();
  for(let i=0;i<16;i++){
    const c=document.createElementNS(NS,'circle'),y=L.r(lvl+8,236);c.setAttribute('cx',L.r(31,59).toFixed(1));c.setAttribute('cy',y.toFixed(1));c.setAttribute('r',L.r(1,2).toFixed(1));c.setAttribute('fill','#f2e6f0');
    pel.before(c);c.animate([{transform:'translateY(0)',opacity:.9},{transform:`translateY(${262-y}px)`,opacity:0}],{duration:L.r(700,1200),delay:L.r(0,250),easing:'cubic-bezier(.5,0,1,1)',fill:'forwards'}).onfinish=()=>c.remove();
  }
};

/* ---------- жеделдетілген уақыт таймері ---------- */
fx.timer=(ms,txt)=>{
  const t=$('#timer');if(!t)return;
  const m=($('#msg')||{}).textContent||'',real=(m.match(/\d+(?:[,–-]\d+)?\s*(?:минут[аы]?|час(?:а|ов)?|секунд[аы]?|сут(?:ок|ки)?)|на ночь|всю ночь/i)||[])[0];
  const C=2*Math.PI*26;
  t.innerHTML=`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" class="tr0"/><circle cx="32" cy="32" r="26" class="tr1" style="stroke-dasharray:${C};stroke-dashoffset:0"/></svg><div class="tt"><b>${(ms/1000).toFixed(1).replace('.',',')} с</b><span>${txt||'процесс'}</span><i>${real?'Реальное время: '+real:'Время ускорено'}</i></div>`;
  t.hidden=false;const ring=t.querySelector('.tr1'),num=t.querySelector('b'),g=L.gen,t0=performance.now();
  const tick=now=>{
    if(g!==L.gen||!t.isConnected){t.hidden=true;return}
    const e=now-t0,p=Math.min(1,e/ms);ring.style.strokeDashoffset=C*p;num.textContent=Math.max(0,(ms-e)/1000).toFixed(1).replace('.',',')+' с';
    if(p<1)requestAnimationFrame(tick);else{num.textContent='✓';setTimeout(()=>{if(g===L.gen)t.hidden=true},500)}
  };
  requestAnimationFrame(tick);
};

/* ---------- сахнадағы үлгі ауысқанда жұмсақ ауысу ---------- */
fx.fade=st=>{if(calm())return;const c=st.firstElementChild;if(c)c.animate([{opacity:.25,transform:'scale(.97)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})};

/* ================= МОДУЛЬДЕРДІҢ ЖЕКЕ АНИМАЦИЯЛАРЫ ================= */

/* ---------- микроскоп: ашылғанда фокусқа келу, үлкейту, май, келесі өріс, сүзгі ---------- */
const cvOf=el=>{const m=el.closest('#modal');return m&&m.querySelector('.eye canvas')};
const snap=cv=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;c.getContext('2d').drawImage(cv,0,0);c.className='snap';cv.after(c);return c};
fx.focus=(cv,kind)=>{if(!cv||calm())return;
  const K={open:[{filter:'blur(14px) brightness(.25)',transform:'scale(1.06)'},{filter:'blur(3px) brightness(.9)',transform:'scale(1)',offset:.55},{filter:'blur(5px)',offset:.72},{filter:'blur(0) brightness(1)',transform:'scale(1)'}],
    in:[{filter:'blur(9px) brightness(1.15)',transform:'scale(.6)'},{filter:'blur(2px)',transform:'scale(1.05)',offset:.55},{filter:'blur(4px)',transform:'scale(.99)',offset:.75},{filter:'blur(0)',transform:'scale(1)'}],
    out:[{filter:'blur(9px)',transform:'scale(1.7)'},{filter:'blur(2px)',transform:'scale(.97)',offset:.6},{filter:'blur(0)',transform:'scale(1)'}]}[kind];
  cv.animate(K,{duration:kind==='open'?1100:700,easing:'ease-out'})};
const lastMag=new WeakMap();
new MutationObserver(list=>{for(const r of list){const b=r.target;if(b.getAttribute('aria-pressed')!=='true')continue;
  const box=b.parentElement;if(!box||!b.closest('#modal'))continue;const cv=cvOf(b);if(!cv)continue;
  if(box.id==='mag'){const m=+b.dataset.m,prev=lastMag.get(box);lastMag.set(box,m);if(prev===m)continue;fx.focus(cv,prev==null?'open':m>prev?'in':'out')}
  else if(box.id==='filt'&&lastMag.get(box)!==b.dataset.f){const first=!lastMag.has(box);lastMag.set(box,b.dataset.f);if(first){fx.focus(cv,'open');continue}}
}}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
/* басу оқиғаларын модульдің өз өңдегішінен бұрын ұстаймыз (capture) */
document.addEventListener('click',e=>{
  if(calm())return;const t=e.target.closest&&e.target.closest('#next,#nextF,#oil,#filt [data-f]');if(!t||t.disabled)return;const cv=cvOf(t);if(!cv)return;
  const eye=cv.parentElement;
  if(t.id==='oil'){ /* иммерсиялық май тамшысы */
    const d=document.createElement('div');d.className='oil';eye.appendChild(d);
    d.animate([{transform:'translate(-50%,-160%) scale(.6)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.45},{transform:'translate(-50%,-50%) scale(5,4)',opacity:.35,offset:.75},{transform:'translate(-50%,-50%) scale(9,8)',opacity:0}],{duration:900,easing:'ease-in'}).onfinish=()=>d.remove();
    return}
  const sn=snap(cv);
  if(t.matches('[data-f]')){ /* сүзгі ауысты: ескі кескін сөніп, жаңа сигналдар жанады */
    if(t.getAttribute('aria-pressed')==='true'){sn.remove();return}
    sn.animate([{opacity:1},{opacity:0}],{duration:450,easing:'ease-in',fill:'forwards'}).onfinish=()=>sn.remove();
    cv.animate([{filter:'brightness(.15)'},{filter:'brightness(.5)',offset:.4},{filter:'brightness(1.25)',offset:.8},{filter:'brightness(1)'}],{duration:900,easing:'ease-out'});return}
  /* келесі өріс: препарат жылжиды */
  setTimeout(()=>{
    if(!sn.isConnected)return;const same=(()=>{try{return sn.toDataURL()===cv.toDataURL()}catch(_){return false}})();
    if(same){sn.remove();return}
    sn.animate([{transform:'translateX(0)'},{transform:'translateX(-100%)'}],{duration:650,easing:EASE,fill:'forwards'}).onfinish=()=>sn.remove();
    cv.animate([{transform:'translateX(100%)',filter:'blur(3px)'},{transform:'translateX(0)',filter:'blur(1px)',offset:.85},{transform:'translateX(0)',filter:'blur(0)'}],{duration:750,easing:EASE});
  },0);
},true);

/* ---------- аппарат дисплейіндегі температура біртіндеп өзгереді ---------- */
fx.ramp=(sel,from,to,ms)=>{const el=typeof sel==='string'?$(sel):sel;if(!el)return;const g=L.gen,t0=performance.now();
  const f=now=>{if(g!==L.gen||!el.isConnected)return;const p=calm()?1:Math.min(1,(now-t0)/ms),v=from+(to-from)*smooth(p);el.textContent=Math.round(v)+' °C';if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
})();
