/* ru: generated from ../biochem.js by tools/i18n/build.py; edit the Kazakh source and tools/i18n/translations.json, then rebuild */
{
const L=LAB,$=L.$,$$=L.$$;
/* reagent: id, full name, short label on tube, base colour after adding (negative) */
const RG=[
 {id:'fe',name:'Хлорид железа, 10% (проба Фёллинга)',sh:'Хлорид железа',svg:L.bottle('amber','black',['FeCl₃','10%'],'#6b3a12'),neg:['#d6c05f','без изменений']},
 {id:'dnph',name:'2,4-динитрофенилгидразин',sh:'Динитрофенил­гидразин',svg:L.bottle('amber','red',['ДИНИТРО-','ФЕНИЛ-','ГИДРАЗИН'],'#8a5a00'),neg:['#e6d27a','прозрачно, осадка нет']},
 {id:'ben',name:'Реактив Бенедикта (нужно нагреть)',sh:'Реактив Бенедикта',svg:L.bottle('blue','white',['BENEDICT'],'#173d6b'),neg:['#3a7bd0','синий, без изменений'],heat:1},
 {id:'gox',name:'Глюкозооксидазная тест-полоска (выявляет только глюкозу)',sh:'Тест-полоска на глюкозу',svg:`<svg viewBox="0 0 80 120"><rect x="22" y="10" width="36" height="100" rx="6" fill="url(#gWhite)"/><rect x="26" y="4" width="28" height="10" rx="2" fill="#e8b923"/><g transform="rotate(14 40 60)"><rect x="36" y="20" width="8" height="80" fill="#fff" stroke="#ccc"/><rect x="36" y="84" width="8" height="10" fill="#d8e6a0"/></g></svg>`,neg:['#d8e6a0','цвет полоски не изменился'],strip:1},
 {id:'naoh',name:'Гидроксид натрия (щёлочь)',sh:'Гидроксид натрия',svg:L.bottle('white','blue',['NaOH','10%'],'#2e7de0'),neg:['#d6c05f','без изменений']},
 {id:'tol',name:'Толуидиновый синий (капельная проба на фильтровальной бумаге)',sh:'Толуидиновый синий',svg:L.bottle('blue','black',['ТОЛУИДИН','СИНИЙ'],'#173d6b'),neg:['#4a7fd0','синее пятно']}
];
const POS={
 pku_fe:['#1f8a73','зелёно-синий цвет'],alk_fe:['#1d2440','сине-чёрный цвет (быстро исчезает)'],
 dnph:['#e3a51a','жёлтый осадок',1],ben:['#b8452a','кирпично-красный осадок',1],alk_ben:['#4a2a18','буро-чёрный цвет'],
 gox:['#3f6b2f','полоска позеленела'],naoh:['#2a1a10','моча потемнела'],tol:['#8a3fa8','фиолетовое пятно']
};
const DX=['Фенилкетонурия','Алкаптонурия','Галактоземия','Лейциноз (болезнь «кленового сиропа»)','Мукополисахаридоз (синдром Гурлер)','Болезнь обмена веществ не выявлена'];
const P=[
 {dx:0,res:{fe:'pku_fe',dnph:'dnph'},who:'Мальчик, 8 месяцев',info:'Отставание в развитии, светлые кожа и волосы, «мышиный запах» от тела, был один эпизод судорог.',
  ex:'Не хватает фермента фенилаланингидроксилазы. Фенилаланин накапливается, и его продукт, фенилпировиноградная кислота, выводится с мочой: с хлоридом железа она даёт зелёно-синий цвет, с динитрофенилгидразином — жёлтый осадок. Наследуется аутосомно-рецессивно. Диагноз подтверждают по уровню фенилаланина в крови, лечение: диета с низким содержанием фенилаланина.'},
 {dx:1,res:{fe:'alk_fe',ben:'alk_ben',naoh:'naoh'},who:'Мужчина, 42 года',info:'Болят позвоночник и крупные суставы, ушной хрящ и склеры голубовато-серые. По словам матери, в детстве пятна мочи на пелёнках темнели.',
  ex:'Не хватает гомогентизатоксидазы. Гомогентизиновая кислота выводится с мочой, окисляется и темнеет на воздухе и в щёлочи, с хлоридом железа даёт сине-чёрный цвет и восстанавливает реактив Бенедикта. Она откладывается в хрящах и соединительной ткани, вызывая охроноз и артропатию. Наследуется аутосомно-рецессивно.'},
 {dx:2,res:{ben:'ben'},who:'Девочка, 3 недели',info:'Рвота после кормления, затяжная желтуха, увеличенная печень, начинает мутнеть хрусталик.',
  ex:'Не хватает галактозо-1-фосфатуридилтрансферазы. В моче есть редуцирующий сахар (проба Бенедикта положительная), но тест-полоска на глюкозу отрицательная: значит, этот сахар не глюкоза, а галактоза. Наследуется аутосомно-рецессивно. Лечение: полный отказ от молока и лактозы.'},
 {dx:3,res:{dnph:'dnph'},who:'Мальчик, 7 дней',info:'Плохо сосёт, сонливый, мышечный тонус меняется. От мочи и кожи исходит сладкий запах, похожий на кленовый сироп.',
  ex:'Не хватает ферментного комплекса, расщепляющего кетокислоты с разветвлённой цепью. Кетокислоты лейцина, изолейцина и валина накапливаются и дают жёлтый осадок с динитрофенилгидразином. Проба с хлоридом железа отрицательная, это отличает болезнь от фенилкетонурии. Наследуется аутосомно-рецессивно.'},
 {dx:4,res:{tol:'tol'},who:'Мальчик, 2 года',info:'Грубые черты лица, увеличены печень и селезёнка, ограничена подвижность суставов, помутнение роговицы, отставание в развитии.',
  ex:'Не хватает лизосомного фермента альфа-L-идуронидазы. Гликозаминогликаны (мукополисахариды) накапливаются в клетках и в большом количестве выводятся с мочой. Толуидиновый синий окрашивает их в фиолетовый цвет (метахромазия). Наследуется аутосомно-рецессивно.'},
 {dx:5,res:{},who:'Девочка, 1 месяц',info:'Обследуется повторно, так как неонатальный скрининг дал сомнительный результат. Жалоб нет, развивается хорошо.',
  ex:'Все пробы отрицательные. По скрининговым пробам наследственная болезнь обмена веществ не выявлена.'}
];
const STEPS=['Разлить мочу пипеткой в шесть пробирок','Добавить в каждую пробирку по одному реактиву','Нагреть пробу Бенедикта на водяной бане','Записать результаты в таблицу','Поставить диагноз'];
let s,pat;
const out=(rid,tube)=>{const code=pat.res[rid];if(rid==='ben'&&!tube.heated)return {c:RG[2].neg[0],t:'синий (ещё не нагрет)',pos:0};if(!code)return {c:RG.find(x=>x.id===rid).neg[0],t:RG.find(x=>x.id===rid).neg[1],pos:0};const p=POS[code];return {c:p[0],t:p[1],pos:1,ppt:p[2]}};
const idx=()=>!s.split?0:s.tubes.some(t=>!t.r)?1:s.tubes.some(t=>t.r==='ben'&&!t.heated)?2:s.done?5:s.table?4:3;
const next=()=>'Следующий шаг: '+STEPS[Math.min(idx(),4)].replace(/^./,c=>c.toLowerCase())+'.';
function tubeSvg(t){
  const o=t.r?out(t.r,t):{c:'#d6c05f'},ppt=o.ppt&&t.r?`<ellipse class="pp" cx="20" cy="128" rx="9" ry="5" fill="${o.c}"/>`:'',liq=o.ppt?'#e6d58a':o.c;
  return `<svg viewBox="0 0 40 150" width="40" height="150"><path d="M8 10h24v112a12 12 0 0 1-24 0z" fill="rgba(210,230,245,.12)" stroke="rgba(235,245,255,.8)" stroke-width="1.5"/><path class="lq" d="M9.5 70h21v52a10.5 10.5 0 0 1-21 0z" fill="${liq}" opacity=".88"/>${ppt}${t.r==='gox'?`<rect x="17" y="2" width="6" height="110" fill="#fff"/><rect x="17" y="96" width="6" height="12" fill="${o.c}"/>`:''}<path d="M8 10h24v112a12 12 0 0 1-24 0z" fill="url(#gGlass)"/></svg>`;
}
const M={
 canDrag:id=>id==='sample'?false:/^t\d$/.test(id)?s.tubes[+id[1]-1].r==='ben'&&!s.tubes[+id[1]-1].heated:true,
 render(){
  L.steps(STEPS,idx());
  const st=$('#stage'),old=s.split?s.tubes.map((_,i)=>{const q=st.querySelector(`[data-drop="t${i+1}"]`);return q?{c:q.querySelector('.lq')?.getAttribute('fill'),p:!!q.querySelector('.pp')}:null}):[];
  st.innerHTML=!s.split?L.wrap(`<svg viewBox="0 0 160 220"><rect x="40" y="8" width="80" height="20" rx="4" fill="#e8b923"/><path d="M34 26h92v170a16 16 0 0 1-16 16H50a16 16 0 0 1-16-16z" fill="rgba(210,230,245,.12)" stroke="rgba(235,245,255,.8)" stroke-width="2"/><path d="M37 80h86v116a13 13 0 0 1-13 13H50a13 13 0 0 1-13-13z" fill="#d6c05f" opacity=".85"/><rect x="50" y="110" width="60" height="40" fill="#f4f6f8"/><text x="80" y="135" text-anchor="middle" font-size="12" font-weight="800" fill="#333">МОЧА</text><path d="M34 26h92v170a16 16 0 0 1-16 16H50a16 16 0 0 1-16-16z" fill="url(#gGlass)"/></svg>`,'Утренняя порция мочи')
   :`<div><div class="row" style="justify-content:center;gap:14px;align-items:flex-end">${s.tubes.map((t,i)=>`<div data-drop="t${i+1}" data-item="t${i+1}" tabindex="0" role="button" aria-label="${i+1}-я пробирка${t.r?': '+RG.find(x=>x.id===t.r).sh:''}" style="text-align:center;border-radius:12px;padding:6px 4px;border:1.5px dashed ${t.r?'transparent':'var(--dash)'};width:74px">${tubeSvg(t)}<div class="cap" style="margin:2px 0 0">${i+1}</div><div class="note" style="font-size:11px;line-height:1.2;min-height:28px">${t.r?RG.find(x=>x.id===t.r).sh:'пусто'}${t.r==='ben'?(t.heated?' · нагрета':' · нужно нагреть'):''}</div></div>`).join('')}</div><div class="cap">Штатив с пробирками</div></div>`;
  st.setAttribute('aria-label',s.split?'Штатив':'Образец мочи');
  if(s.split&&!matchMedia('(prefers-reduced-motion: reduce)').matches)s.tubes.forEach((t,i)=>{const o=old[i];if(!o)return;const q=st.querySelector(`[data-drop="t${i+1}"]`),lq=q&&q.querySelector('.lq'),pp=q&&q.querySelector('.pp');if(!lq)return;
    const nc=lq.getAttribute('fill');if(o.c&&nc!==o.c)lq.animate([{fill:o.c},{fill:o.c,offset:.15},{fill:nc}],{duration:1800,easing:'ease-in-out'}); /* түс біртіндеп өзгереді */
    if(pp&&!o.p){pp.style.transformBox='fill-box';pp.style.transformOrigin='50% 100%';pp.animate([{transform:'scale(0)',opacity:0},{transform:'scale(0)',opacity:0,offset:.3},{transform:'scale(1)',opacity:1}],{duration:2000,easing:'ease-out'}); /* тұнба түзіледі */
      const sv=pp.ownerSVGElement;for(let k=0;k<9;k++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle'),y=74+Math.random()*40;c.setAttribute('cx',12+Math.random()*16);c.setAttribute('cy',y);c.setAttribute('r',.9+Math.random()*.8);c.setAttribute('fill',pp.getAttribute('fill'));sv.insertBefore(c,sv.lastElementChild);
        c.animate([{transform:'translateY(0)',opacity:0},{opacity:1,offset:.2},{transform:`translateY(${126-y}px)`,opacity:0}],{duration:1200+Math.random()*700,delay:300+Math.random()*500,easing:'ease-in',fill:'forwards'}).onfinish=()=>c.remove()}}
  });
  $$('#tray .it').forEach(e=>e.classList.toggle('used',s.tubes.some(t=>t.r===e.dataset.item)||(e.dataset.item==='pipette'&&s.split)));
  $('#tbl').disabled=idx()<3;
  L.hilite();
  if(!L.busy)L.status(s.done?'завершено':idx()>=3?'результат готов':'ожидает вашего действия');
 },
 act(a,b){
  if(L.busy)return L.msg('Подождите, идёт процесс…');
  if(a===b)return;
  if(a==='giemsa')return L.err('Краситель Гимзы предназначен для окраски клеток и хромосом. Продукты обмена веществ в моче мы определяем химическими реактивами.');
  if(a==='pipette'){if(b!=='sample')return L.err('Сначала пипеткой разливаем образец мочи по пробиркам.');if(s.split)return L.msg('Моча уже разлита. '+next());
    s.split=1;return L.msg('Моча разлита в шесть пробирок по 2 миллилитра. Добавьте в каждую пробирку по одному реактиву: каждая проба делается в отдельной пробирке.','ok')}
  const rg=RG.find(x=>x.id===a);
  if(rg){
    if(!s.split)return L.err('Реактив не добавляют в общий образец, иначе остальные пробы будут испорчены. Сначала разлейте мочу пипеткой по пробиркам.');
    if(!/^t\d$/.test(b))return L.err('Перенесите реактив на пустую пробирку в штативе.');
    const t=s.tubes[+b[1]-1];
    if(t.r)return L.err(`В этой пробирке уже есть ${RG.find(x=>x.id===t.r).sh.toLowerCase()} — для каждой пробы нужна отдельная пробирка.`);
    if(s.tubes.some(x=>x.r===a))return L.msg(rg.sh+' — уже в смеси.');
    t.r=a;const o=out(a,t);
    if(a==='naoh'&&o.pos){L.msg('Добавлен гидроксид натрия, наблюдайте…');return L.later(1500,'реакция',()=>L.msg(`${rg.sh}: ${o.t}.`,'ok'))}
    if(a==='ben')return L.msg('Добавлен реактив Бенедикта. Эта реакция идёт только при нагревании: перенесите пробирку на водяную баню.','ok');
    return L.msg(`${rg.sh} → ${o.t}.`,'ok');
  }
  if(/^t\d$/.test(a)&&b==='bath'){const t=s.tubes[+a[1]-1];if(t.r!=='ben')return L.err('Эту пробу нагревать не нужно.');
    L.msg('Пробирка на кипящей водяной бане, 3 минуты…');$('#card-bath').classList.add('boil');return L.later(2000,'нагревание',()=>{$('#card-bath').classList.remove('boil');t.heated=1;const o=out('ben',t);L.msg(`Проба Бенедикта: ${o.t}.`,'ok')})}
  if(b==='bath')return L.err('На водяную баню ставят только пробу, которую нужно нагревать.');
  return L.err('Такого действия нет в протоколе. '+next());
 },
 reset(){
  L.resetCore();pat=L.pick(P);s={split:0,tubes:[...Array(6)].map(()=>({r:null,heated:0}))};
  L.patient({...pat,task:'Определите продукты обмена веществ в моче с помощью скрининговых проб.'});
  L.closeModal();L.msg('Чтобы начать, перетащите пипетку на образец мочи в центре.');M.render();
 },
 mount(root){
  L.shell(root,{title:'БИОХИМИЧЕСКИЙ МЕТОД · СКРИНИНГ МОЧИ',reset:M.reset});
  L.tray([{id:'pipette',lab:'Пипетка',svg:L.pipette},...RG.map(x=>({id:x.id,lab:x.sh,svg:x.svg})),{id:'giemsa',lab:'Краситель Гимзы',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')}]);
  L.apps([{id:'bath',lab:'Водяная баня 100 °C',svg:`<svg viewBox="0 0 220 160"><ellipse cx="110" cy="152" rx="94" ry="7" fill="rgba(0,0,0,.35)"/><rect x="20" y="40" width="180" height="104" rx="10" fill="url(#gMetal)"/><rect x="30" y="48" width="160" height="60" rx="4" fill="#4a86c6" opacity=".8"/><g fill="#fff" opacity=".6"><circle cx="60" cy="70" r="4"/><circle cx="90" cy="62" r="3"/><circle cx="130" cy="74" r="4"/><circle cx="160" cy="64" r="3"/></g><rect x="70" y="116" width="80" height="20" rx="3" fill="#0b1328"/><text x="110" y="131" text-anchor="middle" font-family="JetBrains Mono" font-size="12" fill="#ff9a5c">100 °C</text><rect x="44" y="20" width="132" height="26" rx="4" fill="#9aa1ab"/>${[0,1,2,3,4].map(i=>`<circle cx="${62+i*24}" cy="33" r="7" fill="#2a2e35"/>`).join('')}</svg>`},{id:'log',lab:'Журнал результатов',svg:`<svg viewBox="0 0 220 160"><rect x="50" y="14" width="120" height="136" rx="6" fill="#f4f1ea"/><rect x="50" y="14" width="14" height="136" fill="#c9c2b2"/>${[0,1,2,3,4,5].map(i=>`<line x1="74" x2="158" y1="${40+i*18}" y2="${40+i*18}" stroke="#bbb" stroke-width="2"/>`).join('')}</svg>`,btn:'<button class="btn pri" id="tbl" style="margin-top:6px">Заполнить таблицу</button>'}]);
  $('#tbl').onclick=table;
  L.mod=M;M.reset();
 }
};
function table(){
  if(idx()<3)return L.err('Сначала завершите все пробы. '+next());
  s.table=1;M.render();L.status('запись результатов');
  const rows=s.tubes.map((t,i)=>{const rg=RG.find(x=>x.id===t.r),o=out(t.r,t);return {i,rg,o}});
  L.modal(`<h2>Таблица результатов</h2><p class="note" style="max-width:70ch">По цвету каждой пробирки отметьте, положительная проба или отрицательная.</p>
   <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;margin-top:10px">${rows.map(x=>`<tr style="border-bottom:1px solid var(--ln)"><td style="padding:8px 6px">${tubeSvg(s.tubes[x.i]).replace('width="40" height="150"','width="24" height="90"')}</td><td style="padding:8px 6px"><b>${x.i+1}. ${x.rg.name}</b><div class="note">${x.o.t}</div></td><td style="padding:8px 6px;white-space:nowrap" data-row="${x.i}"><button class="btn" data-v="1">Положительная</button> <button class="btn" data-v="0">Отрицательная</button></td></tr>`).join('')}</table></div>
   <div class="row" style="margin-top:12px"><button class="btn pri" id="chkT">Проверить таблицу</button><button class="btn" id="close">Вернуться к столу</button></div><p class="stat" id="tmsg"></p>
   <div id="dxBox" hidden><h3>Диагноз</h3><div class="row" id="dx">${DX.map((d,i)=>`<button class="btn" data-d="${i}">${d}</button>`).join('')}</div><div class="fb" id="dfb" hidden></div></div>`);
  const ans={};
  $('#close').onclick=L.closeModal;
  $('#modal').querySelector('table').onclick=e=>{const b=e.target.closest('[data-v]');if(!b||s.checked)return;const td=b.parentElement;ans[td.dataset.row]=+b.dataset.v;td.querySelectorAll('.btn').forEach(x=>x.classList.toggle('pri',x===b))};
  $('#chkT').onclick=()=>{if(Object.keys(ans).length<6)return $('#tmsg').textContent='Отметьте все шесть проб.';
    s.checked=1;let bad=0;rows.forEach(x=>{const ok=ans[x.i]===x.o.pos;if(!ok)bad++;$(`[data-row="${x.i}"]`).querySelectorAll('.btn').forEach(b=>{b.disabled=true;if(+b.dataset.v===x.o.pos)b.classList.add('good');else if(+b.dataset.v===ans[x.i])b.classList.add('bad')})});
    L.errs+=bad;$('#tmsg').innerHTML=bad?`<span style="color:var(--err)">${bad} из 6 проб оценены неверно. Правильные ответы отмечены зелёным.</span>`:'<span style="color:var(--ok)">Таблица заполнена верно.</span>';
    $('#chkT').disabled=true;$('#dxBox').hidden=false};
  $('#dx').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;const ok=+b.dataset.d===pat.dx,f=$('#dfb');f.hidden=false;s.done=1;M.render();
    f.innerHTML=(ok?'<b>Верно.</b> ':`<b>Неверно.</b> Правильный ответ: ${DX[pat.dx]}. `)+pat.ex+`<br><span class="note">Скрининговые пробы лишь указывают направление: диагноз подтверждают измерением активности фермента или уровня метаболитов в крови и генетическим анализом. Всего ошибок: ${L.errs}.</span>`;
    $$('#dx .btn').forEach(x=>{x.disabled=true;if(+x.dataset.d===pat.dx)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    L.msg(ok?'Работа завершена. Диагноз поставлен верно.':'Работа завершена. Прочитайте объяснение.',ok?'ok':'err')};
}
L.MODS.biochem=M;L._b={get pat(){return pat},get s(){return s}};
}
