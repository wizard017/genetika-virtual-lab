/* ru: generated from ../lab.js by tools/i18n/build.py; edit the Kazakh source and tools/i18n/translations.json, then rebuild */
window.LAB=(()=>{
const L={MODS:{},gen:0,mod:null,sel:null,busy:false,errs:0};
const $=L.$=q=>document.querySelector(q),$$=L.$$=q=>[...document.querySelectorAll(q)];
L.r=(a,b)=>a+Math.random()*(b-a);
L.pick=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- shared drawings ---------- */
L.BG=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><rect width="1600" height="900" fill="#2a3346"/><rect x="80" y="60" width="300" height="420" fill="#8ea2c2"/><rect x="420" y="60" width="300" height="420" fill="#93a7c6"/><rect x="560" y="300" width="560" height="260" fill="#cfd8e6" opacity=".55"/><rect x="1180" y="80" width="360" height="520" fill="#3b4760"/><g fill="#556683"><rect x="1200" y="200" width="320" height="10"/><rect x="1200" y="360" width="320" height="10"/></g><rect x="1240" y="300" width="40" height="60" rx="8" fill="#9fb3cc"/><rect x="1300" y="290" width="46" height="70" rx="8" fill="#b5c2d4"/><rect x="1380" y="455" width="50" height="75" rx="10" fill="#dfe6ee"/><rect x="1386" y="440" width="38" height="18" fill="#d8402e"/><rect x="1450" y="465" width="44" height="65" rx="10" fill="#e9eef3"/><rect x="1456" y="452" width="32" height="16" fill="#d8402e"/><rect x="0" y="560" width="1600" height="60" fill="#5c677c"/><rect x="0" y="620" width="1600" height="280" fill="#1c2232"/><g fill="#c8d2df" opacity=".7"><rect x="700" y="470" width="90" height="90" rx="14"/><rect x="900" y="500" width="60" height="60" rx="10"/><circle cx="1010" cy="520" r="34"/></g><rect x="1050" y="430" width="70" height="130" rx="14" fill="#dfe5ec" opacity=".7"/><rect x="1060" y="410" width="50" height="24" fill="#d8402e" opacity=".8"/><rect x="300" y="520" width="170" height="40" fill="#3e8ec7" opacity=".6"/></svg>`;
L.tube=o=>`<svg viewBox="0 0 90 300"><rect x="18" y="4" width="54" height="34" rx="6" fill="${o.cap||'url(#gRed)'}"/><rect x="18" y="30" width="54" height="8" fill="rgba(0,0,0,.25)"/><path d="M24 38h42v214a21 21 0 0 1-42 0z" fill="rgba(210,230,245,.12)" stroke="rgba(235,245,255,.75)" stroke-width="2"/>${o.liq?`<path class="liq" data-l="${o.lvl||120}" d="M26 ${o.lvl||120}h38v${252-(o.lvl||120)}a19 19 0 0 1-38 0z" fill="${o.liq}"/>`:''}${o.top?`<path d="M26 ${o.lvl||120}h38v${o.top}h-38z" fill="${o.topc}"/>`:''}${o.pel?`<ellipse class="pel" cx="45" cy="262" rx="12" ry="7" fill="${o.pelc||'#f2e6f0'}"/>`:''}<path d="M24 38h42v214a21 21 0 0 1-42 0z" fill="url(#gGlass)"/><rect x="30" y="46" width="5" height="200" rx="2.5" fill="#fff" opacity=".35"/>${o.lab?`<rect x="27" y="150" width="36" height="46" fill="#f4f6f8" opacity=".9"/><text x="45" y="170" text-anchor="middle" font-size="9" font-weight="700" fill="#333">${o.lab[0]}</text><text x="45" y="184" text-anchor="middle" font-size="9" font-weight="700" fill="#333">${o.lab[1]||''}</text>`:''}</svg>`;
L.micro=o=>`<svg viewBox="0 0 120 300"><path d="M30 40h60l-6 6v150l-20 80h-8l-20-80V46z" fill="rgba(210,230,245,.12)" stroke="rgba(235,245,255,.75)" stroke-width="2"/>${o.liq?`<path d="M33 ${o.lvl||150}h54v46l-20 78h-14l-20-78z" fill="${o.liq}"/>`:''}<path d="M30 40h60l-6 6v150l-20 80h-8l-20-80V46z" fill="url(#gGlass)"/><path d="M26 24h68v18H26z" fill="${o.cap||'#e9edf2'}"/><path d="M92 30q22 2 20 22" stroke="${o.cap||'#e9edf2'}" stroke-width="6" fill="none"/><text x="60" y="110" text-anchor="middle" font-family="JetBrains Mono" font-size="11" fill="#dfe6ee">0,2 мл</text></svg>`;
L.slide=o=>`<svg viewBox="0 0 320 120"><rect x="6" y="20" width="308" height="80" rx="5" fill="rgba(210,235,245,.16)" stroke="rgba(235,245,255,.8)" stroke-width="2"/><rect x="8" y="22" width="70" height="76" fill="#eef1f4" opacity=".85"/><text x="43" y="66" text-anchor="middle" font-family="JetBrains Mono" font-size="13" fill="#555">${o.no||'№ 07'}</text>${o.fill?`<ellipse cx="200" cy="60" rx="88" ry="24" fill="${o.fill}" opacity="${o.op||.8}"/>`:''}${o.dots?Array.from({length:26},(_,i)=>`<circle cx="${130+(i*37)%140}" cy="${44+(i*13)%34}" r="${2+(i%3)}" fill="${o.dots}"/>`).join(''):''}<rect x="6" y="20" width="308" height="80" rx="5" fill="url(#gGlass)" opacity=".7"/></svg>`;
L.bottle=(body,cap,lines,lc)=>{const B={amber:'url(#gAmber)',white:'url(#gWhite)',blue:'url(#gBlue)',green:'url(#gGreen)'}[body]||body,C={red:'url(#gRed)',blue:'#2e7de0',white:'#e8ecf1',black:'#25282e',yellow:'#e8b923'}[cap]||cap;
  return `<svg viewBox="0 0 80 120"><rect x="28" y="4" width="24" height="16" rx="3" fill="${C}"/><path d="M28 20h24v8l10 12v68a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6V40l10-12z" fill="${B}"/><rect x="20" y="52" width="40" height="34" fill="#f4f1ea"/>${lines.map((t,i)=>`<text x="40" y="${66+i*11-(lines.length-1)*5}" text-anchor="middle" font-size="${t.length>7?6.5:8}" font-weight="800" fill="${lc||'#333'}">${t}</text>`).join('')}</svg>`};
L.spatula=`<svg viewBox="0 0 80 120"><g transform="rotate(-30 40 60)"><rect x="33" y="4" width="14" height="112" rx="7" fill="url(#gWood)"/><ellipse class="scr" cx="40" cy="12" rx="6" ry="4" fill="#f4e8ef"/></g></svg>`;
L.balance=`<svg viewBox="0 0 80 120"><rect x="28" y="4" width="24" height="12" rx="3" fill="#8f98a3"/><path d="M30 16h20v84a10 10 0 0 1-20 0z" fill="rgba(160,205,240,.45)" stroke="#e8f1f8" stroke-width="1.5"/><path d="M30 16h20v84a10 10 0 0 1-20 0z" fill="url(#gGlass)"/></svg>`;
L.pipette=`<svg viewBox="0 0 80 120"><rect x="34" y="2" width="12" height="10" rx="3" fill="#4c7dff"/><rect x="37" y="10" width="6" height="12" fill="#bfc5cd"/><rect x="28" y="20" width="24" height="56" rx="10" fill="url(#gWhite)"/><rect x="31" y="34" width="18" height="10" rx="2" fill="#1d2a44"/><path d="M33 76h14l-5 40h-4z" fill="#f4f6f8" stroke="#cfd5dc"/></svg>`;
L.eppi=(c,t)=>`<svg viewBox="0 0 80 120"><path d="M24 22h32v42l-12 46h-8l-12-46z" fill="rgba(210,230,245,.2)" stroke="#e8f1f8" stroke-width="1.5"/><path d="M26 54h28v10l-11 42h-6l-11-42z" fill="${c}"/><rect x="20" y="14" width="40" height="10" rx="3" fill="${c}" opacity=".9"/><path d="M58 18q14 0 12 14" stroke="${c}" stroke-width="4" fill="none"/>${t?`<text x="40" y="44" text-anchor="middle" font-size="9" font-weight="800" fill="#eef2f7">${t}</text>`:''}</svg>`;
L.centSvg=`<svg viewBox="0 0 220 180"><ellipse cx="110" cy="170" rx="92" ry="8" fill="rgba(0,0,0,.35)"/><path d="M24 70q0-24 24-28h124q24 4 24 28v80q0 16-16 16H40q-16 0-16-16z" fill="url(#gWhite)"/><path d="M24 128h172v22q0 16-16 16H40q-16 0-16-16z" fill="url(#gWhiteV)" stroke="#c4c9d1"/><rect x="60" y="136" width="56" height="20" rx="3" fill="#0b1328"/><text id="cDisp" x="88" y="151" text-anchor="middle" font-family="JetBrains Mono" font-size="12" fill="#7fb2ff">0000</text><circle cx="140" cy="146" r="6" fill="#d3d8df" stroke="#9aa1ab"/><circle cx="160" cy="146" r="6" fill="#d3d8df" stroke="#9aa1ab"/><circle id="led" cx="178" cy="146" r="4" fill="#59616c"/><ellipse cx="110" cy="84" rx="70" ry="38" fill="#1b1f25"/><g id="rotor"><ellipse cx="110" cy="84" rx="56" ry="30" fill="url(#gRotor)"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<ellipse class="sl" ${i===0?'id="slotA"':i===6?'id="slotB"':''} cx="${(110+Math.cos(a)*42).toFixed(1)}" cy="${(84+Math.sin(a)*22).toFixed(1)}" rx="5" ry="3.4" fill="#111"/>`}).join('')}<ellipse id="cBlur" cx="110" cy="84" rx="42" ry="22" fill="none" stroke="#0e1014" stroke-width="9" style="opacity:0"/><ellipse cx="110" cy="84" rx="9" ry="5" fill="#c9ced6"/></g><g id="cLid" style="opacity:0"><ellipse cx="110" cy="84" rx="72" ry="40" fill="rgba(120,145,180,.32)" stroke="#d7dde6" stroke-width="2"/><ellipse cx="88" cy="70" rx="34" ry="9" fill="#fff" opacity=".16"/></g><path d="M40 40q-6-34 30-36h80q36 2 30 36" fill="none" stroke="#8a929d" stroke-width="5" opacity=".55"/></svg>`;
L.scopeSvg=`<svg viewBox="0 0 220 260"><ellipse cx="112" cy="250" rx="86" ry="7" fill="rgba(0,0,0,.4)"/><rect x="40" y="212" width="140" height="34" rx="14" fill="url(#gWhiteV)"/><path d="M140 214V130q0-40-34-58" stroke="url(#gWhite)" stroke-width="30" fill="none" stroke-linecap="round"/><rect x="48" y="150" width="98" height="12" rx="3" fill="#1d2026"/><rect x="62" y="146" width="70" height="5" fill="#3a3f48"/><circle cx="160" cy="176" r="15" fill="url(#gDark)"/><circle cx="160" cy="176" r="7" fill="#585f6a"/><rect x="72" y="196" width="50" height="10" rx="3" fill="#2a2e35"/><circle cx="97" cy="186" r="9" fill="#f3f1d6" opacity=".9"/><rect x="80" y="104" width="12" height="30" rx="3" fill="url(#gMetal)"/><rect x="96" y="108" width="11" height="28" rx="3" fill="url(#gMetal)"/><rect x="66" y="108" width="11" height="24" rx="3" fill="url(#gMetal)"/><ellipse cx="88" cy="102" rx="30" ry="10" fill="url(#gDark)"/><path d="M64 64h80l6 34H58z" fill="url(#gWhite)"/><g transform="rotate(-34 80 50)"><rect x="66" y="6" width="16" height="56" rx="5" fill="url(#gDark)"/><rect x="64" y="0" width="20" height="12" rx="4" fill="#111"/></g><g transform="rotate(-34 112 50)"><rect x="98" y="6" width="16" height="56" rx="5" fill="url(#gDark)"/><rect x="96" y="0" width="20" height="12" rx="4" fill="#111"/></g></svg>`;
L.thermoSvg=`<svg viewBox="0 0 220 200"><ellipse cx="110" cy="192" rx="90" ry="7" fill="rgba(0,0,0,.35)"/><rect x="28" y="10" width="164" height="176" rx="10" fill="url(#gWhite)"/><rect x="40" y="22" width="140" height="20" rx="3" fill="#0b1328"/><text id="tDisp" x="110" y="37" text-anchor="middle" font-family="JetBrains Mono" font-size="13" fill="#ff9a5c">37,0 °C</text><rect x="40" y="50" width="140" height="126" rx="6" fill="#1a2230" stroke="#aab2bd" stroke-width="3"/><rect x="44" y="54" width="132" height="118" rx="4" fill="url(#gGlass)" opacity=".5"/><g stroke="#8892a0" stroke-width="3"><line x1="48" y1="96" x2="172" y2="96"/><line x1="48" y1="136" x2="172" y2="136"/></g><g id="tIn" opacity="0"><rect x="96" y="104" width="12" height="30" rx="5" fill="#c0392b"/><rect x="94" y="100" width="16" height="7" rx="2" fill="#7f1d1d"/></g><rect x="180" y="96" width="6" height="40" rx="3" fill="#9aa1ab"/></svg>`;
L.ampSvg=`<svg viewBox="0 0 220 180"><ellipse cx="110" cy="172" rx="94" ry="7" fill="rgba(0,0,0,.35)"/><path d="M22 70h176v86q0 10-10 10H32q-10 0-10-10z" fill="url(#gWhite)"/><path d="M30 26h160l8 44H22z" fill="url(#gWhiteV)" stroke="#bfc5cd"/><rect x="34" y="84" width="152" height="40" rx="5" fill="#0b1328"/><text id="aDisp" x="110" y="109" text-anchor="middle" font-family="JetBrains Mono" font-size="14" fill="#7fe3b0">ГОТОВ</text><g fill="#c7ccd3"><rect x="40" y="136" width="26" height="14" rx="3"/><rect x="74" y="136" width="26" height="14" rx="3"/><rect x="108" y="136" width="26" height="14" rx="3"/></g><circle id="aLed" cx="172" cy="143" r="6" fill="#59616c"/><rect x="80" y="40" width="60" height="10" rx="5" fill="#9aa1ab"/></svg>`;
L.gelSvg=`<svg viewBox="0 0 220 170"><ellipse cx="110" cy="162" rx="96" ry="7" fill="rgba(0,0,0,.35)"/><path d="M18 60h184v84q0 12-12 12H30q-12 0-12-12z" fill="rgba(200,225,245,.22)" stroke="#dbe8ee" stroke-width="2"/><rect x="52" y="76" width="116" height="60" rx="3" fill="rgba(170,200,230,.45)"/><g fill="#0d1524">${[0,1,2,3,4].map(i=>`<rect x="${62+i*22}" y="82" width="12" height="5" rx="1"/>`).join('')}</g><rect x="24" y="44" width="16" height="30" rx="4" fill="#1d1f24"/><rect x="180" y="44" width="16" height="30" rx="4" fill="#c62828"/><path d="M32 44q0-26 40-30" stroke="#1d1f24" stroke-width="4" fill="none"/><path d="M188 44q0-26-40-30" stroke="#c62828" stroke-width="4" fill="none"/><text x="32" y="64" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">−</text><text x="188" y="64" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">+</text></svg>`;
L.wrap=(svg,cap)=>svg+(cap?`<div class="cap">${cap}</div>`:'');

/* ---------- shell ---------- */
L.lang=document.documentElement.lang||'kk';
L.langNav=()=>`<nav class="lang" aria-label="Language">${[['kk','ҚАЗ'],['ru','РУС'],['en','ENG']].map(([c,t])=>`<a href="?lang=${c}" data-lang="${c}" hreflang="${c}"${c===L.lang?' aria-current="true"':''}>${t}</a>`).join('')}</nav>`;
L.bar=(title,pill)=>`<header class="bar"><div class="row"><a class="back" href="#">← Главная</a><div class="brand"><i class="dot"></i>${title}</div></div><div class="row">${L.langNav()}<div class="pill" id="status">${pill||''}</div></div></header>`;
L.shell=(root,o)=>{
  root.innerHTML=L.bar(o.title)+`<main class="lab"><div class="bg" aria-hidden="true">${L.BG}</div>
  <aside class="panel" id="left"><div class="pt" id="pt"></div><ol class="steps" id="steps"></ol><label class="chk"><input type="checkbox" id="exam"> Режим контроля: скрыть шаги</label><div class="row" style="margin-top:6px"><button class="btn" id="restart">Новый пациент</button><span class="note" id="errs"></span></div></aside>
  <section class="center"><div class="timer" id="timer" role="timer" aria-live="off" hidden></div><div class="stage" id="stage" data-drop="sample" data-item="sample" tabindex="0" role="button" aria-label="Образец"></div><div class="msg" id="msg" role="status" aria-live="polite"></div><div class="hl">← ИНСТРУМЕНТ НА ОБРАЗЕЦ, ОБРАЗЕЦ НА АППАРАТ →</div><div class="tray" id="tray"></div></section>
  <aside class="panel app" id="app"></aside></main><div class="modal" id="modal" hidden></div>`;
  $('#exam').onchange=e=>$('#left').classList.toggle('exam',e.target.checked);
  $('#restart').onclick=()=>o.reset();
};
L.status=t=>{const s=$('#status');if(s)s.textContent='СТАТУС: '+t.toUpperCase()};
L.msg=(t,c='')=>{L.kind=c;const m=$('#msg');if(m){m.textContent=t;m.className='msg '+c}};
L.err=t=>{L.errs++;L.errTick=(L.errTick||0)+1;L.msg(t,'err');const e=$('#errs');if(e)e.textContent='Ошибки: '+L.errs};
L.later=(ms,txt,f)=>{L.busy=true;if(txt)L.status(txt);L.fx&&L.fx.timer(ms,txt);L.mod&&L.mod.render();const g=L.gen;setTimeout(()=>{if(g!==L.gen)return;L.busy=false;f();L.mod&&L.mod.render()},ms)};
L.steps=(list,i)=>{const prev=L._sg===L.gen?L._si:null;$('#steps').innerHTML=list.map((t,j)=>`<li class="${j<i?'done':j===i?'cur':''}${prev!=null&&i>prev?(j>=prev&&j<i?' tick':j===i?' pulse':''):''}">${t}</li>`).join('');L._si=i;L._sg=L.gen};
L.tray=items=>{$('#tray').innerHTML=items.map(t=>`<div class="it" data-item="${t.id}" tabindex="0" role="button" aria-label="${t.lab}"><div class="card">${t.svg}</div><span class="tag">${t.lab}</span></div>`).join('')};
L.apps=list=>{$('#app').innerHTML=list.map(a=>`<div data-drop="${a.id}" tabindex="0" role="button" aria-label="${a.lab}"><div class="card" id="card-${a.id}">${a.svg}</div><span class="tag">${a.lab.toUpperCase()}</span><div class="info" id="info-${a.id}"></div>${a.btn||''}</div>`).join('')};
L.info=(id,t)=>{const e=$('#info-'+id);if(e)e.textContent=t};
L.hilite=()=>$$('[data-item],[data-drop]').forEach(e=>e.classList.toggle('sel',!!L.sel&&e.dataset.item===L.sel));
L.wobble=el=>{el.classList.remove('wob');void el.offsetWidth;el.classList.add('wob');const led=el.querySelector('#led');if(led){led.setAttribute('fill','#ff5a5f');setTimeout(()=>{if(!L.busy)led.setAttribute('fill','#59616c')},900)}};
L.modal=html=>{const m=$('#modal');m.innerHTML=`<div class="mwrap">${html}</div>`;m.hidden=false;m.scrollTop=0;return m};
L.closeModal=()=>{const m=$('#modal');if(m)m.hidden=true;L.mod&&L.mod.render()};
L.resetCore=()=>{L.sel=null;L.busy=false;L.errs=0;L.gen++;const e=$('#errs');if(e)e.textContent=''};
L.patient=p=>{$('#pt').innerHTML=`<b>Пациент: ${p.who}</b><p>${p.info}</p><p>${p.task||''}</p>`};
L.label=el=>el.getAttribute('aria-label')||'Образец';

/* ---------- drag and tap ---------- */
let drag=null;
const modalOpen=()=>{const m=$('#modal');return m&&!m.hidden};
const canDrag=el=>!!el.dataset.item&&(!L.mod.canDrag||L.mod.canDrag(el.dataset.item));
document.addEventListener('pointerdown',e=>{
  if(!L.mod||!L.mod.act||modalOpen()||e.button>0||e.target.closest('button,a,input,select'))return;
  const el=e.target.closest('[data-item],[data-drop]');if(!el)return;
  drag={el,x:e.clientX,y:e.clientY,moved:false};
  if(canDrag(el))el.setPointerCapture(e.pointerId);
});
document.addEventListener('pointermove',e=>{
  if(!drag||!canDrag(drag.el))return;
  if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
  if(!drag.moved){const src=drag.el.querySelector('svg');if(!src)return;drag.moved=true;const r=src.getBoundingClientRect(),k=Math.min(1,150/Math.max(r.width,r.height));
    const g=document.createElement('div');g.className='ghost';g.style.width=r.width*k+'px';g.style.height=r.height*k+'px';g.innerHTML=src.outerHTML;document.body.appendChild(g);drag.g=g;drag.w=r.width*k/2;drag.h=r.height*k/2;drag.el.style.opacity=.35}
  drag.g.style.transform=`translate(${e.clientX-drag.w}px,${e.clientY-drag.h}px)`;
  const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drop]');
  if(drag.over&&drag.over!==t)drag.over.classList.remove('over');
  if(t&&t!==drag.el){t.classList.add('over');drag.over=t}else drag.over=null;
});
const end=cancel=>{
  if(!drag)return;const d=drag;drag=null;
  if(d.moved){d.el.style.opacity='';if(d.over){d.over.classList.remove('over');if(!cancel){L.sel=null;L.run(d.el.dataset.item,d.over,d.g,d.el);return}}L.fx.back(d.g,d.el);L.mod&&L.mod.render();return}
  if(!cancel)tap(d.el);
};
document.addEventListener('pointerup',()=>end(false));
document.addEventListener('pointercancel',()=>end(true));
document.addEventListener('keydown',e=>{if(!L.mod||!L.mod.act||modalOpen())return;const el=e.target.closest&&e.target.closest('[data-item],[data-drop]');if(el&&e.target===el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tap(el)}});
/* әрекетті орындап, анимациясын көрсету */
L.run=(item,tEl,ghost,srcEl)=>{
  const drop=tEl.dataset.drop,e0=L.errTick||0,b0=L.busy,st=$('#stage'),inStage=!!(st&&st.contains(tEl));
  const tr=(tEl.querySelector('.card')||tEl).getBoundingClientRect(),fromEl=ghost||(srcEl&&srcEl.querySelector('svg'))||srcEl,from=fromEl?fromEl.getBoundingClientRect():tr;
  const before=st?st.innerHTML:null;
  L.mod.act(item,drop);L.mod&&L.mod.render();
  const bad=(L.errTick||0)!==e0,did=!bad&&((!b0&&L.busy)||L.kind==='ok'),fresh=()=>document.querySelector(`[data-drop="${drop}"]`);
  if(bad){ghost?L.fx.back(ghost,srcEl):0;L.fx.flash(fresh(),0);return}
  if(!did){ghost&&L.fx.land(ghost,tr);return}
  let D=0;
  if(inStage&&item!=='sample'){
    const after=st.innerHTML,g=L.gen;
    if(after!==before)st.innerHTML=before;
    const rc=L._rc||0; /* клип біткенше сахна басқа себеппен қайта сызылмаса, жаңа күйді көрсетеміз */
    D=L.fx.clip(item,from,drop,()=>{if(g===L.gen&&(L._rc||0)===rc&&after!==before){L.mod.render()}L.fx.flash(fresh(),1)});
    if(!D&&after!==before)st.innerHTML=after;
  }
  if(D)ghost&&ghost.remove();else{ghost&&L.fx.land(ghost,tr);L.fx.flash(fresh(),1)}
};
function tap(el){
  const it=el.dataset.item,dr=el.dataset.drop;
  if(L.sel&&dr&&L.sel!==it){const a=L.sel;L.sel=null;L.run(a,el,null,document.querySelector(`[data-item="${a}"]`));return}
  if(L.sel&&L.sel===it){L.sel=null;L.msg('Выбор снят.');L.mod.render();return}
  if(it&&canDrag(el)){L.sel=it;L.msg(L.label(el)+' — выбрано. Теперь нажмите туда, куда это нужно перенести.');L.mod.render();return}
  L.msg('Сначала выберите инструмент или образец, затем нажмите на этот аппарат.');
}

/* ---------- centrifuge helper ---------- */
L.spin=(ms,txt,done)=>{$('#led').setAttribute('fill','#5fd49c');L.msg(txt);L.fx.centrifuge(ms);
  L.later(ms,'идёт центрифугирование',()=>{$('#led').setAttribute('fill','#59616c');$('#cDisp').textContent='0000';done();const g=L.gen;setTimeout(()=>{if(g===L.gen)L.fx.settle()},20)})};

/* ---------- home ---------- */
L.MODS.home={mount(root){
  const M=[
   ['express','Экспресс-метод','Половой хроматин: приготовить мазок из эпителия полости рта и подсчитать тельца Барра.',L.slide({fill:'#7b2d8e',op:.85})],
   ['karyotype','Кариотипирование','Культивирование лимфоцитов, подсчёт хромосом в метафазной пластинке, составление кариограммы.',`<svg viewBox="0 0 160 130">${[0,1,2,3,4,5].map(i=>`<g transform="translate(${18+i*24} ${20+(i%2)*10}) rotate(${(i-2.5)*8})"><rect width="10" height="${80-i*9}" rx="5" fill="#d9d2e6"/><rect y="${18-i}" width="10" height="5" fill="#5a3f7a"/><rect y="${40-i*3}" width="10" height="6" fill="#5a3f7a"/><rect x="-1" y="${30-i*2}" width="12" height="3" fill="#0b0f20"/></g>`).join('')}</svg>`],
   ['pcr','Полимеразная цепная реакция','Выделение дезоксирибонуклеиновой кислоты, реакционная смесь, амплификатор и гель-электрофорез.',L.gelSvg],
   ['fish','Флуоресцентная гибридизация in situ','Нанесение зонда, денатурация и гибридизация, подсчёт сигналов под флуоресцентным микроскопом.',`<svg viewBox="0 0 160 130"><circle cx="80" cy="65" r="56" fill="#02030a" stroke="#2a2f45" stroke-width="4"/><ellipse cx="62" cy="58" rx="24" ry="19" fill="#3b55e0" opacity=".8"/><ellipse cx="104" cy="80" rx="22" ry="17" fill="#3b55e0" opacity=".8"/><g style="filter:drop-shadow(0 0 4px #ff4b4b)" fill="#ff4b4b"><circle cx="54" cy="52" r="4"/><circle cx="70" cy="64" r="4"/><circle cx="60" cy="68" r="4"/><circle cx="98" cy="76" r="4"/><circle cx="110" cy="86" r="4"/></g><g style="filter:drop-shadow(0 0 4px #45ff7a)" fill="#45ff7a"><circle cx="66" cy="49" r="4"/><circle cx="50" cy="62" r="4"/><circle cx="108" cy="72" r="4"/><circle cx="96" cy="88" r="4"/></g></svg>`],
   ['biochem','Биохимический метод','Скрининговые пробы мочи: фенилкетонурия, алкаптонурия, галактоземия и другие болезни обмена веществ.',`<svg viewBox="0 0 160 130">${['#1f8a73','#e3a51a','#b8452a','#3a7bd0','#2a1a10','#8a3fa8'].map((c,i)=>`<g transform="translate(${14+i*23} 14)"><path d="M2 0h16v92a8 8 0 0 1-16 0z" fill="rgba(210,230,245,.12)" stroke="#e8f1f8" stroke-width="1.5"/><path d="M3.5 44h13v48a6.5 6.5 0 0 1-13 0z" fill="${c}"/></g>`).join('')}<rect x="6" y="80" width="148" height="10" rx="3" fill="#c9ced6"/></svg>`],
   ['pedigree','Генеалогический метод','Составление родословной по анамнезу, определение типа наследования и вероятности риска.',`<svg viewBox="0 0 160 130" fill="none" stroke="#e8ecf6" stroke-width="3"><rect x="22" y="12" width="26" height="26" fill="#e8ecf6"/><circle cx="125" cy="25" r="13"/><path d="M48 25h64M80 25v34M30 59h100M30 59v14M80 59v14M130 59v14"/><rect x="17" y="73" width="26" height="26"/><circle cx="80" cy="86" r="13" stroke-width="3"/><circle cx="80" cy="86" r="4" fill="#e8ecf6"/><rect x="117" y="73" width="26" height="26" fill="#e8ecf6"/><path d="M100 120l14-14" stroke="#4c7dff"/></svg>`]
  ];
  root.innerHTML=L.bar('ГЕНЕТИКА: ВИРТУАЛЬНАЯ ЛАБОРАТОРИЯ','6 МОДУЛЕЙ').replace('<a class="back" href="#">← Главная</a>','')+`<main class="home"><div class="bg" aria-hidden="true">${L.BG}</div><div class="in">
   <h1>Выполните методы медицинской генетики своими руками</h1>
   <p class="lead">В каждом модуле пациент выбирается случайно. Вы выполняете протокол в правильном порядке и сами интерпретируете результат. Причина ошибочного действия объясняется сразу.</p>
   <div class="mods">${M.map(m=>`<a class="mod" href="#${m[0]}"><div class="pic">${m[3]}</div><h3>${m[1]}</h3><p>${m[2]}</p><span class="go">НАЧАТЬ →</span></a>`).join('')}</div>
  </div></main>`;
  const bg=root.querySelector('.home');bg.style.position='relative';
}};

/* ---------- router ---------- */
L.start=()=>{
  const go=()=>{const h=location.hash.slice(1);L.gen++;L.mod=null;L.sel=null;L.busy=false;L.errs=0;window.scrollTo(0,0);const root=$('#root');(L.MODS[h]||L.MODS.home).mount(root);
    const M=L.mod;if(M&&M.render&&!M._fx){const r=M.render;M._fx=1;M.render=function(){L._rc=(L._rc||0)+1;const st=$('#stage'),b=st?st.innerHTML:null;const out=r.apply(this,arguments);if(st&&b!==null&&st.innerHTML!==b)L.fx.fade(st);return out}}};
  addEventListener('hashchange',go);go();
};
return L;
})();
