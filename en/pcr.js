/* en: generated from ../pcr.js by tools/i18n/build.py; edit the Kazakh source and tools/i18n/translations.json, then rebuild */
{
const L=LAB,$=L.$,$$=L.$$;
const CASES=[
 {id:'sry+',who:'Newborn, 3 days old',info:'The external genitalia are ambiguous. To determine genetic sex we look for the SRY gene on the Y chromosome.',target:'SRY gene',tsize:250,has:1,
  q:'What does the result show?',opts:['SRY gene detected: Y-chromosome material is present','SRY gene not detected: no Y-chromosome material','The reaction failed and must be repeated'],ok:0,ex:'The patient\'s lane shows both the internal control (500 base pairs) and the SRY gene (250 base pairs). So the newborn has Y-chromosome material.'},
 {id:'sry-',who:'Newborn, 5 days old',info:'The external genitalia are ambiguous. To determine genetic sex we look for the SRY gene on the Y chromosome.',target:'SRY gene',tsize:250,has:0,
  q:'What does the result show?',opts:['SRY gene detected: Y-chromosome material is present','SRY gene not detected: no Y-chromosome material','The reaction failed and must be repeated'],ok:1,ex:'The internal control band (500 base pairs) is present, so the reaction worked. There is no SRY band, so no Y-chromosome material was detected.'},
 {id:'dmd-',who:'Boy, 6 years old',info:'Falls often, has trouble climbing stairs, enlarged calf muscles, pushes on his legs with his hands to stand up from the floor (Gowers\' sign). We test exon 45 of the dystrophin gene.',target:'Dystrophin gene, exon 45',tsize:300,has:0,
  q:'What does the result show?',opts:['Deletion of exon 45 detected','No deletion detected','The reaction failed and must be repeated'],ok:0,ex:'The internal control band is present but the exon 45 band is missing. A boy has one X chromosome, so a missing band means a deletion. This is typical of Duchenne muscular dystrophy.'},
 {id:'dmd+',who:'Boy, 5 years old',info:'Tires quickly when running. There is Duchenne muscular dystrophy in the family, so we test exon 45 of the dystrophin gene.',target:'Dystrophin gene, exon 45',tsize:300,has:1,
  q:'What does the result show?',opts:['Deletion of exon 45 detected','No deletion detected','The reaction failed and must be repeated'],ok:1,ex:'Both the internal control band and the exon 45 band are present. This exon is not deleted. To fully rule out the diagnosis, other exons must be tested too.'}
];
const COMP=[['buffer','Buffer',L.eppi('#e8ecf1','BUFFER')],['mg','Magnesium chloride',L.eppi('#7fb2ff','MgCl₂')],['dntp','Nucleotides',L.eppi('#f0c419')],['primer','Primers',L.eppi('#5fd49c')],['taq','Taq polymerase',L.eppi('#e2452f')],['tmpl','Template',L.eppi('#b77ce0')],['water','Nuclease-free water',L.eppi('#cfe6f7','H₂O')]];
const NEED=['mg','dntp','primer','taq','tmpl'];
const WHY={mg:'magnesium ions are a cofactor the polymerase needs',dntp:'without nucleotides no new strand can be built',primer:'without primers the polymerase cannot start synthesis',taq:'without polymerase no new strand is synthesized',tmpl:'without a template there is nothing to copy'};
const STEPS=['Add lysis solution to the blood','Centrifuge and extract the deoxyribonucleic acid','Assemble the reaction mix','Put it in the thermal cycler and choose the program','Move the product to the electrophoresis chamber','Load the samples into the wells and switch on the current','Read the result under ultraviolet light'];
let s,cs;
const next=()=>'Next step: '+STEPS[Math.min(s.k,6)].replace(/^./,c=>c.toLowerCase())+'.';
const M={
 canDrag:id=>!(id==='sample'&&s.inC)&&!(id==='balance'&&s.balIn)&&!(id==='tmpl'&&s.k<2),
 render(){
  L.steps(STEPS,s.k);
  const st=$('#stage');st.classList.toggle('empty',!!s.inC);
  const chips=COMP.map(c=>`<span class="chip${s.mix.has(c[0])?' on':''}">${s.mix.has(c[0])?'✓ ':''}${c[1].split(' (')[0]}</span>`).join('');
  st.innerHTML=s.inC?'SAMPLE IN THE CENTRIFUGE':s.k<2?L.wrap(L.tube({cap:'#7b4fd0',liq:s.k?'rgba(150,20,30,.7)':'rgba(120,10,20,.88)',lvl:150,lab:['BLOOD','']}),s.k?'Lysate':'Blood in a tube with anticoagulant'):
    `<div>${L.micro({liq:s.mix.size?(s.k>=4?'rgba(183,124,224,.55)':'rgba(200,220,240,.55)'):0,lvl:Math.max(150,200-s.mix.size*7)})}<div class="cap">${s.k>=4?'Amplification product':'Reaction tube, 0.2 ml'}</div>${s.k===2?`<div class="chips" style="justify-content:center">${chips}</div>`:''}</div>`;
  st.setAttribute('aria-label',s.k<2?'Blood tube':'Reaction tube');
  $$('#tray .it').forEach(e=>{const id=e.dataset.item;e.hidden=(s.k<2&&COMP.some(c=>c[0]===id))||(s.k>=2&&(id==='lysis'||id==='balance'));e.classList.toggle('used',s.mix.has(id))});
  $('#slotA').setAttribute('fill',s.inC?'#7b4fd0':'#111');$('#slotB').setAttribute('fill',s.balIn?'#a9b3be':'#111');
  $('.it[data-item=balance]').classList.toggle('used',!!s.balIn);
  $('#startC').disabled=L.busy||!s.inC;
  L.info('amp',s.k>=4?'Program finished':'');
  L.hilite();
  if(!L.busy)L.status(s.k>=6?'interpreting the result':s.k>=4?'product ready':'waiting for your action');
 },
 act(a,b){
  if(L.busy)return L.msg('Please wait, a process is running…');
  if(a===b)return;const k=s.k;
  if(a==='giemsa')return L.err('Giemsa stain is for staining chromosomes. The deoxyribonucleic acid in the gel is shown by a fluorescent dye that was added to the gel beforehand.');
  if(a==='balance'&&b==='centrifuge'){if(s.balIn)return;s.balIn=1;return L.msg(s.inC?'The centrifuge is balanced. Press the “Start” button.':'The balance tube is in the opposite slot.','ok')}
  const comp=COMP.find(c=>c[0]===a);
  if(comp&&b==='sample'){
    if(k<2)return L.err('First the deoxyribonucleic acid must be extracted from the blood. '+next());
    if(k>2)return L.err('The reaction mix has already been amplified; no more components are added to it.');
    if(s.mix.has(a))return L.msg(comp[1]+' is already in the mix.');
    s.mix.add(a);const left=COMP.length-s.mix.size;
    return L.msg(comp[1]+' added. '+(left?`Still ${left} components left.`:'All components added. Move the tube to the thermal cycler.'),'ok');
  }
  switch(a+'>'+b){
  case 'lysis>sample': if(k>0)return L.msg('The lysis solution has already been added. '+next());
    s.k=1;return L.msg('The lysis solution dissolved the cell and nuclear membranes and the deoxyribonucleic acid was released into solution. Now centrifuge.','ok');
  case 'sample>centrifuge':
    if(k===0)return L.err('The cells are not broken open yet. Add the lysis solution first.');
    if(k>1)return L.err('The reaction tube does not need centrifuging at this stage. '+next());
    s.inC=1;return L.msg(s.balIn?'The tube is in its slot. Press the “Start” button.':'The tube is in its slot. Put a balance tube in the opposite slot.','ok');
  case 'sample>amp':
    if(k<2)return L.err('Blood is not put straight into the thermal cycler. '+next());
    if(k>3)return L.msg('Amplification is already complete. '+next());
    if(!s.mix.size)return L.err('The tube is empty. Assemble the reaction mix first.');
    return openAmp();
  case 'sample>gel':
    if(k<4)return L.err(k<2?'Electrophoresis needs the amplification product. '+next():'Run the amplification first. '+next());
    return openGel();
  default: return L.err('This action is not in the protocol. '+next());
  }
 },
 reset(){
  L.resetCore();cs=L.pick(CASES);s={k:0,mix:new Set(),gel:{}};
  L.patient({...cs,task:'Target region: '+cs.target+' and the beta-globin gene as the internal control.'});
  L.closeModal();L.msg('To begin, drag the lysis solution onto the blood tube in the centre.');M.render();
 },
 mount(root){
  L.shell(root,{title:'POLYMERASE CHAIN REACTION',reset:M.reset});
  L.tray([{id:'lysis',lab:'Lysis solution',svg:L.bottle('white','blue',['LYSIS','BUFFER'],'#2e7de0')},{id:'balance',lab:'Balance tube',svg:L.balance},...COMP.map(c=>({id:c[0],lab:c[1],svg:c[2]})),{id:'giemsa',lab:'Giemsa stain',svg:L.bottle('blue','white',['GIEMSA'],'#173d6b')}]);
  L.apps([{id:'centrifuge',lab:'Centrifuge',svg:L.centSvg,btn:'<button class="btn pri" id="startC" style="margin-top:6px">Start</button>'},{id:'amp',lab:'Thermal cycler',svg:L.ampSvg},{id:'gel',lab:'Electrophoresis chamber',svg:L.gelSvg}]);
  $('#startC').onclick=()=>{if(L.busy)return;if(!s.inC)return L.err('There is no tube in the centrifuge.');
    if(!s.balIn){L.wobble($('#card-centrifuge'));return L.err('The centrifuge is not balanced! Put a balance tube in the opposite slot.')}
    L.spin(2600,'The lysate is spun through a column and washed (several steps shortened)…',()=>{s.inC=0;s.k=2;L.msg('The deoxyribonucleic acid is extracted and purified. It is on the shelf as “Template”. Now add the components to the reaction tube in the centre.','ok')});
  };
  L.mod=M;M.reset();
 }
};

/* ---------- amplifier ---------- */
function openAmp(){
  L.status('choosing the program');
  const sel=(id,lab,opts)=>`<label>${lab}<select class="btn" id="${id}"><option value="">choose</option>${opts.map(o=>`<option>${o}</option>`).join('')}</select></label>`;
  L.modal(`<h2>Thermal cycler</h2><p class="note" style="max-width:70ch">One cycle has three stages. Choose the temperature of each stage and the number of cycles.</p>
   <div class="prog">${sel('den','Denaturation, °C',[55,72,95])}${sel('ann','Primer annealing, °C',[40,58,95])}${sel('ext','Strand extension, °C',[58,72,95])}${sel('cyc','Number of cycles',[10,30,60])}</div>
   <div class="gelbox"><svg id="prof" viewBox="0 0 600 200" aria-label="Temperature profile"></svg></div>
   <div class="ampvis"><div class="gelbox"><div class="note" id="ph">What happens in one cycle</div><svg id="dna" viewBox="0 0 300 130" aria-label="Diagram of the cycle stages"></svg></div><div class="gelbox"><div class="note">Product accumulation (linear scale)</div><svg id="grow" viewBox="0 0 300 130" aria-label="Product accumulation graph"></svg></div></div>
   <div class="row" style="margin-top:12px;align-items:flex-end"><div><div class="note">Cycle</div><div class="cyc" id="cy">0</div></div><div style="margin-left:24px"><div class="note">Copies from one molecule</div><div class="cyc" id="cp">1</div></div></div>
   <p class="stat" id="amsg"></p>
   <div class="row"><button class="btn pri" id="run">Start</button><button class="btn" id="close">Back to the bench</button></div>`);
  $('#close').onclick=L.closeModal;
  const prof=()=>{const v=['den','ann','ext'].map(i=>+$('#'+i).value||25);const y=t=>180-(t-20)/80*160;
    let p=`M10 ${y(25)}`,x=10;for(let c=0;c<3;c++){[[v[0],50],[v[1],50],[v[2],50]].forEach(([t,w])=>{p+=` L${x+8} ${y(t)} L${x+w} ${y(t)}`;x+=w})}
    $('#prof').innerHTML=`<g stroke="rgba(255,255,255,.1)">${[20,40,60,80,100].map(t=>`<line x1="0" x2="600" y1="${y(t)}" y2="${y(t)}"/>`).join('')}</g>${[95,72,58,40].map(t=>`<text x="590" y="${y(t)-4}" text-anchor="end" font-size="11" fill="#6f7a96">${t} °C</text>`).join('')}<path d="${p}" fill="none" stroke="#ff9a5c" stroke-width="3"/><text x="10" y="196" font-size="11" fill="#6f7a96">First 3 cycles</text>`};
  $$('.prog select').forEach(x=>x.onchange=prof);prof();
  dnaDraw(0,0,{den:95,ann:58,ext:72},0);growDraw(0,1,0);
  $('#run').onclick=()=>{
    const v={den:+$('#den').value,ann:+$('#ann').value,ext:+$('#ext').value,cyc:+$('#cyc').value};
    if(!v.den||!v.ann||!v.ext||!v.cyc)return $('#amsg').innerHTML='<span style="color:var(--err)">Choose all the parameters.</span>';
    $('#run').disabled=true;$('#close').disabled=true;$$('.prog select').forEach(x=>x.disabled=true);$('#aLed').setAttribute('fill','#5fd49c');
    const ok=v.den===95&&v.ann!==95&&v.ext!==95,fmt=n=>n>=1e9?(n/1e9).toLocaleString('en-US',{maximumFractionDigits:1})+' billion':n>=1e6?(n/1e6).toLocaleString('en-US',{maximumFractionDigits:1})+' million':n.toLocaleString('en-US');
    /* көрініс үшін: алғашқы 2 цикл баяу, қалғаны жылдам. Нәтиже бұрынғыдай есептеледі. */
    const slow=matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.min(2,v.cyc),dur=[...Array(v.cyc)].map((_,i)=>i<slow?1500:Math.max(40,3500/Math.max(1,v.cyc-slow)));
    const st=[0];dur.forEach(d=>st.push(st[st.length-1]+d));const total=st[v.cyc],T=[v.den,v.ann,v.ext];
    const prof=$('#prof');prof.insertAdjacentHTML('beforeend','<circle id="pdot" r="7" fill="#ffd166" stroke="#0a0d18" stroke-width="2"/>');const dot=$('#pdot');
    const py=t=>180-(t-20)/80*160;
    const g=L.gen,t0=performance.now();let shown=-1;
    const frame=now=>{
      if(g!==L.gen)return;
      const e=Math.min(total,now-t0);let c=0;while(c<v.cyc&&st[c+1]<=e)c++;
      const p=c<v.cyc?(e-st[c])/dur[c]:1,ph=Math.min(2,Math.floor(p*3)),pp=p*3-ph;
      const prev=ph?T[ph-1]:(c?v.ext:25),temp=pp<.16?prev+(T[ph]-prev)*(pp/.16):T[ph];
      const x=10+((c%3)+p)*150;dot.setAttribute('cx',Math.min(460,x));dot.setAttribute('cy',py(c>=v.cyc?v.ext:temp));
      $('#aDisp').textContent=Math.round(c>=v.cyc?v.ext:temp)+' °C';
      if(c!==shown){shown=c;$('#cy').textContent=c;$('#cp').textContent=fmt(ok?2**c:1);growDraw(c,v.cyc,ok)}
      if(c<v.cyc){$('#ph').textContent=`Cycle ${c+1} · ${['Denaturation','Primer annealing','Strand extension'][ph]} · ${T[ph]} °C`+(c<slow?'':' · accelerated');dnaDraw(ph,pp,v,c<slow)}
      if(e<total)requestAnimationFrame(frame);else{dot.remove();$('#ph').textContent=`${v.cyc} cycles completed`;finishAmp(v)}
    };
    requestAnimationFrame(frame);
  };
}
/* бір цикл кезеңдерінің схемасы: тізбектердің ажырауы, праймерлердің қосылуы, тізбектің ұзаруы */
function dnaDraw(ph,pp,v,clear){
  const sv=$('#dna');if(!sv)return;const sm=t=>t*t*(3-2*t);
  const denOK=v.den===95,annOK=denOK&&v.ann!==95,extOK=annOK&&v.ext!==95;
  const sep=ph===0?(denOK?sm(Math.min(1,pp*1.4)):.08*Math.sin(pp*Math.PI)):denOK?1:0;
  const yT=52-24*sep,yB=78+24*sep;
  const prim=ph===0?0:ph===1?(annOK?sm(Math.min(1,pp*1.3)):.35):annOK?1:.35,grow=ph===2&&extOK?sm(pp):0;
  let o=`<g stroke-width="5" stroke-linecap="round"><line x1="30" y1="${yT}" x2="270" y2="${yT}" stroke="#5b7cff"/><line x1="30" y1="${yB}" x2="270" y2="${yB}" stroke="#b77ce0"/></g>`;
  o+=`<g stroke="#8892a0" stroke-width="2" opacity="${1-sep}">${[...Array(16)].map((_,i)=>`<line x1="${38+i*15}" x2="${38+i*15}" y1="${yT+4}" y2="${yB-4}"/>`).join('')}</g>`;
  if(prim){const dy=(1-prim)*-16,drift=annOK?0:(pp*20);o+=`<g stroke="#ff6b6b" stroke-width="5" stroke-linecap="round" opacity="${annOK?1:.45}"><line x1="${230+drift}" x2="${268+drift}" y1="${yT+9+dy}" y2="${yT+9+dy}"/><line x1="${32-drift}" x2="${70-drift}" y1="${yB-9-dy}" y2="${yB-9-dy}"/></g>`}
  if(grow)o+=`<g stroke="#5fd49c" stroke-width="5" stroke-linecap="round"><line x1="230" x2="${230-grow*198}" y1="${yT+9}" y2="${yT+9}"/><line x1="70" x2="${70+grow*198}" y1="${yB-9}" y2="${yB-9}"/></g>`;
  const why=ph===0&&!denOK?'The strands did not separate: temperature too low':ph===1&&!annOK?(denOK?'The primers could not anneal':'The strands did not separate, so the primers cannot anneal'):ph===2&&!extOK?'No new strand was built':'';
  o+=`<text x="150" y="124" text-anchor="middle" font-size="12" fill="${why?'#ff7f86':'#9ba6bf'}">${why||['The double strand separates','The primers anneal to the template','The polymerase builds the new strand'][ph]}</text>`;
  o+=`<g font-size="10" fill="#6f7a96"><text x="276" y="${yT+4}">3′</text><text x="14" y="${yT+4}">5′</text><text x="276" y="${yB+4}">5′</text><text x="14" y="${yB+4}">3′</text></g>`;
  sv.innerHTML=o;
}
/* өнімнің жиналу графигі */
function growDraw(c,n,ok){
  const sv=$('#grow');if(!sv)return;const X=i=>30+i/n*255,Yv=i=>108-(ok?2**(i-n):0)*92;
  const pts=[...Array(c+1)].map((_,i)=>`${X(i).toFixed(1)},${Yv(i).toFixed(1)}`).join(' ');
  sv.innerHTML=`<g stroke="rgba(255,255,255,.15)"><line x1="30" y1="108" x2="290" y2="108"/><line x1="30" y1="10" x2="30" y2="108"/></g><text x="290" y="124" text-anchor="end" font-size="11" fill="#6f7a96">cycles: ${c} / ${n}</text><text x="34" y="20" font-size="11" fill="#6f7a96">copies</text>${c?`<polyline points="${pts}" fill="none" stroke="${ok?'#ffb36b':'#ff7f86'}" stroke-width="3"/><circle cx="${X(c)}" cy="${Yv(c)}" r="4.5" fill="${ok?'#ffd166':'#ff7f86'}"/>`:''}`;
}
function finishAmp(v){
  const notes=[];let q=1,extra=0,smear=0;
  if(v.den!==95){q=0;notes.push(`At denaturation, ${v.den} °C is not enough: the double strand does not separate and the primers cannot anneal. The strands separate at 94–95 °C.`)}
  if(v.ann===95){q=0;notes.push('At 95 °C the primers cannot anneal to the template. The annealing temperature is usually 55–65 °C.')}
  if(v.ann===40){extra=1;notes.push('The annealing temperature is too low: the primers also bind non-specific sites and give extra bands.')}
  if(v.ext===95){q=0;notes.push('At 95 °C the strand does not extend. The optimal temperature for Taq polymerase is 72 °C.')}
  if(v.ext===58&&q)q=Math.min(q,.45),notes.push('At 58 °C the polymerase works slowly and there will be little product. The efficient temperature is 72 °C.');
  if(v.cyc===10&&q)q=Math.min(q,.3),notes.push('10 cycles are too few: the product shows faintly in the gel. Usually 25–35 cycles are enough.');
  if(v.cyc===60&&q)smear=1,notes.push('Too many cycles: the reagents run out and non-specific products accumulate.');
  const miss=NEED.filter(x=>!s.mix.has(x));
  if(miss.length){q=0;notes.push('Missing from the mix: '+miss.map(x=>COMP.find(c=>c[0]===x)[1].split(' (')[0].toLowerCase()+' ('+WHY[x]+')').join('; ')+'.')}
  if(!s.mix.has('buffer')&&q)q=Math.min(q,.5),notes.push('No buffer added: the pH and salt content are unfavourable, so there is little product.');
  s.res={q,extra,smear,notes};s.k=4;
  $('#aDisp').textContent='READY';$('#aLed').setAttribute('fill','#59616c');
  $('#amsg').innerHTML='The program is finished. The result will show in gel electrophoresis.';$('#close').disabled=false;
  L.msg('Amplification is complete. Move the tube to the electrophoresis chamber.','ok');M.render();
}

/* ---------- gel ---------- */
const Y=bp=>70+(Math.log10(1000)-Math.log10(bp))/1*250;
function openGel(){
  L.status('electrophoresis');
  const g=s.gel;g.wells=g.wells||[null,null,null,null,null];g.pick=null;
  const items=[['marker','Marker (100–1000 base pairs)'],['patient','Patient sample'],['neg','Negative control (no template)']];
  L.modal(`<h2>Gel electrophoresis</h2><p class="note" style="max-width:72ch">Select a sample, then tap a well. Load all three samples, check that the electrodes are placed correctly and switch on the current.</p>
   <div class="chips" id="smp">${items.map(i=>`<button class="chip" data-s="${i[0]}">${i[1]}</button>`).join('')}</div>
   <div class="gelbox"><svg id="gelv" viewBox="0 0 600 360" aria-label="Agarose gel"></svg></div>
   <div id="pol" class="row" style="margin-top:12px"><span>On which electrode's side should the wells be?</span><button class="btn" data-p="neg">Negative electrode (cathode, black)</button><button class="btn" data-p="pos">Positive electrode (anode, red)</button></div>
   <p class="stat" id="gmsg"></p>
   <div class="row"><button class="btn pri" id="cur" disabled>Switch on the current</button><button class="btn" id="uv" disabled>View under ultraviolet light</button><button class="btn" id="close">Back to the bench</button></div>
   <div id="interp" hidden><h3 style="margin-top:16px">${cs.q}</h3><div class="row" id="opts">${cs.opts.map((o,i)=>`<button class="btn" data-o="${i}">${o}</button>`).join('')}</div><div class="fb" id="gfb" hidden></div></div>`);
  $('#close').onclick=L.closeModal;
  const bandsOf=w=>{const r=[];if(w==='marker')for(let bp=100;bp<=1000;bp+=100)r.push({bp,o:bp===500?.95:.65});
    if(w==='patient'&&s.res.q){r.push({bp:500,o:s.res.q});if(cs.has)r.push({bp:cs.tsize,o:s.res.q});if(s.res.extra)r.push({bp:170,o:.45},{bp:720,o:.35})}return r};
  const lanes=(phase,t)=>{
    let out=`<rect x="20" y="20" width="560" height="320" rx="8" fill="${phase==='uv'?'#07060c':'rgba(170,200,230,.35)'}"/><text x="26" y="16" font-size="12" fill="#ccc">− cathode</text><text x="574" y="356" text-anchor="end" font-size="12" fill="#ff8a8a">+ anode</text>`;
    g.wells.forEach((w,i)=>{const x=80+i*105;out+=`<rect class="well" data-w="${i}" x="${x-26}" y="34" width="52" height="16" rx="2" fill="${w?'#2a3c8f':'#0d1524'}" stroke="${g.pick?'#ffd166':'none'}" style="cursor:pointer"/><text x="${x}" y="68" text-anchor="middle" font-size="11" fill="${phase==='uv'?'#888':'#223'}">${w?{marker:'Marker',patient:'Patient',neg:'Control'}[w]:i+1}</text>`;
      if(!w||!phase)return;
      if(phase==='run'){ /* бояғыш шебі көрінеді; ДНҚ жолақтары әлі көрінбейді, олардың жолы шартты түрде бозғылт көрсетіледі */
        out+=bandsOf(w).map(b=>`<rect x="${x-24}" y="${50+t*(Y(b.bp)-50)}" width="48" height="${b.h||7}" rx="2" fill="#eef4ff" opacity="${(.22*b.o).toFixed(2)}"/>`).join('');
        out+=`<rect x="${x-24}" y="${50+t*262}" width="48" height="6" rx="2" fill="#3a56d4" opacity=".85"/><rect x="${x-24}" y="${50+t*150}" width="48" height="5" rx="2" fill="#4a2f8f" opacity=".55"/>`;return}
      const band=(bp,o,h=7)=>`<rect class="bnd" data-l="${i}" x="${x-24}" y="${Y(bp)}" width="48" height="${h}" rx="2" fill="#ffb36b" opacity="${o}" filter="url(#glow)"/>`;
      if(w==='marker')for(let bp=100;bp<=1000;bp+=100)out+=band(bp,bp===500?.95:.65)+(phase==='uv'?`<text x="${x-30}" y="${Y(bp)+7}" text-anchor="end" font-size="10" fill="#888">${bp}</text>`:'');
      if(w==='patient'&&s.res.q){out+=band(500,s.res.q);if(cs.has)out+=band(cs.tsize,s.res.q);if(s.res.extra)out+=band(170,.45)+band(720,.35);if(s.res.smear)out+=`<rect x="${x-24}" y="${Y(900)}" width="48" height="${Y(120)-Y(900)}" fill="#ffb36b" opacity=".12"/>`}
    });
    if(phase==='run'){ /* электродтардағы көпіршіктер: катодта көбірек */
      out+=`<g stroke-width="3"><line x1="30" y1="27" x2="570" y2="27" stroke="#1d1f24"/><line x1="30" y1="333" x2="570" y2="333" stroke="#c62828"/></g><g fill="none" stroke="rgba(255,255,255,.75)" stroke-width="1.2">`;
      for(let k=0;k<26;k++){const bx=36+(k*97)%528,ph=(t*9+k*.37)%1;out+=`<circle cx="${bx}" cy="${27-ph*16}" r="${1.4+(k%3)*.6}" opacity="${1-ph}"/>`}
      for(let k=0;k<13;k++){const bx=40+(k*131)%520,ph=(t*7+k*.53)%1;out+=`<circle cx="${bx}" cy="${333-ph*14}" r="${1.2+(k%2)*.6}" opacity="${1-ph}"/>`}
      out+='</g>'}
    return `<defs><filter id="glow"><feGaussianBlur stdDeviation="1.6"/></filter></defs>`+out;
  };
  const draw=(phase,t)=>{$('#gelv').innerHTML=lanes(phase,t)};draw();
  $('#smp').onclick=e=>{const b=e.target.closest('[data-s]');if(!b||g.ran)return;g.pick=b.dataset.s;$$('#smp .chip').forEach(x=>x.classList.toggle('on',x===b));$('#gmsg').textContent='Now tap an empty well.';draw()};
  $('#gelv').onclick=e=>{const w=e.target.closest('.well');if(!w||g.ran)return;if(!g.pick)return $('#gmsg').textContent='Select a sample first.';
    const i=+w.dataset.w;g.wells=g.wells.map(x=>x===g.pick?null:x);g.wells[i]=g.pick;g.pick=null;$$('#smp .chip').forEach(x=>x.classList.remove('on'));
    const ready=['marker','patient','neg'].every(x=>g.wells.includes(x));$('#gmsg').textContent=ready?'All samples are loaded.':'';$('#cur').disabled=!ready||!g.pol;draw();loadFx(i)};
  const loadFx=i=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const sv=$('#gelv'),x=80+i*105,NS='http://www.w3.org/2000/svg';
    const tip=document.createElementNS(NS,'path');tip.setAttribute('d',`M${x-5} -40h10l-3 36h-4z`);tip.setAttribute('fill','#e9edf2');
    const dr=document.createElementNS(NS,'circle');dr.setAttribute('cx',x);dr.setAttribute('cy',0);dr.setAttribute('r',4);dr.setAttribute('fill','#2a3c8f');
    sv.append(tip,dr);const w=sv.querySelector(`.well[data-w="${i}"]`);
    tip.animate([{transform:'translateY(-20px)',opacity:0},{transform:'translateY(34px)',opacity:1,offset:.4},{transform:'translateY(34px)',opacity:1,offset:.7},{transform:'translateY(-20px)',opacity:0}],{duration:900,easing:'ease-in-out'}).onfinish=()=>tip.remove();
    dr.animate([{transform:'translateY(0)',opacity:0},{transform:'translateY(0)',opacity:1,offset:.45},{transform:'translateY(42px) scale(1.6,.6)',opacity:.9,offset:.7},{transform:'translateY(42px) scale(2.6,.6)',opacity:0}],{duration:900,easing:'ease-in'}).onfinish=()=>dr.remove();
    if(w)w.animate([{fill:'#0d1524'},{fill:'#0d1524',offset:.65},{fill:'#5a72ff',offset:.8},{fill:'#2a3c8f'}],{duration:900})};
  $('#pol').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;
    if(b.dataset.p==='pos'){L.errs++;return $('#gmsg').innerHTML='<span style="color:var(--err)">Deoxyribonucleic acid is negatively charged because of its phosphate groups, so it moves toward the positive electrode. If the wells are on the positive side, the sample runs out of the gel.</span>'}
    g.pol=1;$$('#pol .btn').forEach(x=>{x.disabled=true;if(x===b)x.classList.add('good')});
    $('#gmsg').textContent='Correct: molecules move from cathode to anode, and small fragments travel faster.';
    $('#cur').disabled=!['marker','patient','neg'].every(x=>g.wells.includes(x))};
  $('#cur').onclick=()=>{g.ran=1;$('#cur').disabled=true;s.k=5;M.render();$('#gmsg').textContent='The current is on. The blue dye front is moving. Deoxyribonucleic acid bands are visible only under ultraviolet light; in the picture their path is shown faintly.';
    const gen=L.gen,t0=performance.now(),D=matchMedia('(prefers-reduced-motion: reduce)').matches?600:3600;
    const f=now=>{if(gen!==L.gen)return;const t=Math.min(1,(now-t0)/D);draw('run',t);if(t<1)return requestAnimationFrame(f);s.k=6;M.render();$('#uv').disabled=false;$('#gmsg').textContent='Electrophoresis is finished (120 volts, 30 minutes, time accelerated).'};requestAnimationFrame(f)};
  $('#uv').onclick=()=>{draw('uv');uvFx();$('#uv').disabled=true;$('#interp').hidden=false;$('#gmsg').textContent='Compare the band positions with the marker. The internal control band should be at 500 base pairs.'};
  function uvFx(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const sv=$('#gelv'),NS='http://www.w3.org/2000/svg';
    const fl=document.createElementNS(NS,'rect');fl.setAttribute('x',20);fl.setAttribute('y',20);fl.setAttribute('width',560);fl.setAttribute('height',320);fl.setAttribute('rx',8);fl.setAttribute('fill','#7b5cff');sv.append(fl);
    fl.animate([{opacity:.55},{opacity:0}],{duration:900,easing:'ease-out',fill:'forwards'}).onfinish=()=>fl.remove();
    sv.querySelectorAll('.bnd').forEach(b=>b.animate([{opacity:0},{opacity:0,offset:.2},{opacity:b.getAttribute('opacity')}],{duration:1300+(+b.dataset.l)*250,easing:'ease-out'}))}
  $('#opts').onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;
    const right=s.res.q?cs.ok:2,ok=+b.dataset.o===right,f=$('#gfb');f.hidden=false;
    const fail='The patient\'s lane has no internal control band either, so the reaction failed and the result cannot be interpreted.';
    f.innerHTML=(ok?'<b>Correct.</b> ':'<b>Wrong.</b> ')+(s.res.q?cs.ex:fail)+(s.res.notes.length?'<br><br><b>Notes on the protocol:</b><br>'+s.res.notes.join('<br>'):'')+`<br><span class="note">Mistakes during preparation: ${L.errs}.</span>`;
    $$('#opts .btn').forEach(x=>{x.disabled=true;if(+x.dataset.o===right)x.classList.add('good');else if(x===b)x.classList.add('bad')});
    L.msg(ok?'Work finished. The result was interpreted correctly.':'Work finished. Read the explanation.',ok?'ok':'err')};
  if(g.ran){draw('uv');$('#interp').hidden=false;$('#cur').disabled=true;$('#pol').hidden=true}
}
L.MODS.pcr=M;L._p={get cs(){return cs},get s(){return s}};
}
