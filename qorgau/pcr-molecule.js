/* ПТР молекулаларының сызбасы: виртуалды зертхананың mol.js файлынан алынған */
window.MOL=(()=>{
const cl=x=>x<0?0:x>1?1:x,sm=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,n1=x=>x.toFixed(1);
const HUE={A:'#5fd49c',T:'#ff8f8f',G:'#ffd166',C:'#7fb2ff'},PAIR={A:'T',T:'A',G:'C',C:'G'};
const SEQ='ATGCCGTAGGCTTACGATCCGTAAGC',N=SEQ.length,X=i=>70+i*20;
const ORIG='#d5dcf3',NEW='#ffa266',PRIM='#4fe0a4',POL='#b47ae6',PRB='#ff5d5d';
/* тұрақты «кездейсоқ» сандар: кадрдан кадрға секірмейді */
const rnd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};

/* бір тізбек: омыртқа сызығы және негіздер. dir=1: негіздер төмен қарайды */
function strand(from,to,base,y,dir,col,o={}){
  if(to<=from)return '';
  let line='',ticks='';
  for(let i=from;i<to;i++){const x=X(i),yy=y(i);line+=`${i===from?`M${n1(x-8)} ${n1(yy)}L`:'L'}${n1(x)} ${n1(yy)}`;
    ticks+=`<rect x="${n1(x-3)}" y="${n1(dir>0?yy:yy-11)}" width="6" height="11" rx="1.5" fill="${o.bad&&o.bad(i)?'#ff3b3b':HUE[base(i)]}"/>`}
  line+=`L${n1(X(to-1)+8)} ${n1(y(to-1))}`;
  return `<g${o.t?` transform="${o.t}"`:''}${o.op!=null?` opacity="${n1(o.op*10)/10}"`:''}>${ticks}<path d="${line}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}
const top=i=>SEQ[i],bot=i=>PAIR[SEQ[i]];
const ends=(y,a,b,op=1)=>`<g font-size="13" font-weight="600" fill="#a7aed0" opacity="${op.toFixed(2)}"><text x="${X(0)-32}" y="${n1(y+5)}">${a}</text><text x="${X(N-1)+18}" y="${n1(y+5)}">${b}</text></g>`;
/* ортадан шетке қарай ажырау */
const melt=t=>i=>sm(t*1.9-Math.abs(i-(N-1)/2)/((N-1)/2)*.9);
const breathe=(t,k)=>Math.sin(t*6.28+k*2.1);

/* ---------- полимеразалық тізбекті реакция ---------- */
const Y1=137,Y2=163,O1=66,O2=234,GAP=26,PL=6; /* PL: праймер ұзындығы */
function pcrFrame(s,ph,u,clock){
  const d=ph==='den'?u:ph==='idle'?0:1,m=s.open?melt(d):()=>0;
  const yt=i=>mix(Y1,O1,m(i)),yb=i=>mix(Y2,O2,m(i));
  let out='';
  if(s.t)out+=strand(0,N,top,yt,1,ORIG)+strand(0,N,bot,yb,-1,ORIG)+ends(yt(0),'5′','3′')+ends(yb(0),'3′','5′');
  if(ph==='idle')return out;
  /* бос нуклеотидтер */
  if(s.nt&&ph!=='den'){const f=ph==='ann'?sm(u*2):1;for(let i=0;i<18;i++){const mid=s.open||!s.t;
    const x=60+rnd(i)*520+breathe(clock*.13+rnd(i+50),i)*14,y=(mid?122+rnd(i+20)*56:(i%2?30+rnd(i+20)*60:210+rnd(i+20)*60))+breathe(clock*.17,i)*7;
    out+=`<rect x="${n1(x)}" y="${n1(y)}" width="6" height="9" rx="1.5" fill="${HUE['ATGC'[i%4]]}" opacity="${(.6*f).toFixed(2)}"/>`}}
  /* праймерлер: k=0 еркін, k=1 қосылған */
  const y2n=O2-GAP,y1n=O1+GAP;
  if(s.p&&(ph!=='den')){
    let k=ph==='ann'?(s.bind?sm((u-.25)/.55):.45*Math.sin(cl((u-.2)/.8)*Math.PI)):s.bind?(s.off?1-sm(u*1.6):1):0;
    const show=ph==='ann'?sm(u*5):1,w=(1-k)*6,mid=s.open||!s.t;
    const fx=mix(70,0,k),fy=mix(mid?168-y2n:268-y2n,0,k),rx=mix(-70,0,k),ry=mix(mid?132-y1n:30-y1n,0,k);
    out+=strand(0,PL,top,()=>y2n,1,PRIM,{op:show,t:`translate(${n1(fx+breathe(clock*.2,1)*w)} ${n1(fy+breathe(clock*.27,2)*w)}) rotate(${n1((1-k)*-9)} ${X(3)} ${y2n})`});
    out+=strand(N-PL,N,bot,()=>y1n,-1,PRIM,{op:show,t:`translate(${n1(rx+breathe(clock*.22,3)*w)} ${n1(ry+breathe(clock*.25,4)*w)}) rotate(${n1((1-k)*9)} ${X(N-3)} ${y1n})`});
    if(s.mis){const q=ph==='ann'?sm((u-.4)/.5):1,B=i=>'GTACTG'[i-8];
      out+=strand(8,14,B,()=>y1n,-1,PRIM,{op:Math.min(show,q*2),bad:i=>B(i)!==bot(i),t:`translate(${n1((1-q)*40)} ${n1((1-q)*58)}) rotate(${n1((1-q)*14)} ${X(11)} ${y1n})`})}
  }
  /* ұзару */
  if(ph==='ext'){
    const full=N-PL,p=s.grow?cl(u/(s.slow?1:.8))*full:0;
    const add=(count,at,base,y,dir,seed)=>{let g='',a=null;for(let j=0;j<count;j++){const e=p-j;if(e<=-2.5)break;const i=at(j);
        if(e<1){const q=sm((e+2.5)/3.5),sx=80+rnd(seed+j)*480,sy=128+rnd(seed+j+90)*44;g+=`<rect x="${n1(mix(sx,X(i)-3,q))}" y="${n1(mix(sy,dir>0?y:y-11,q))}" width="6" height="11" rx="1.5" fill="${HUE[base(i)]}"/>`}
        else a=j}
      if(a!==null){const i0=at(0),i1=at(a);g=strand(Math.min(i0,i1),Math.max(i0,i1)+1,base,()=>y,dir,NEW)+g}return g};
    if(s.grow){
      const lim=s.mis?N-PL-14:full;
      out+=add(full,j=>PL+j,top,y2n,1,1)+add(lim,j=>N-PL-1-j,bot,y1n,-1,200);
      if(s.mis)out+=add(8,j=>7-j,bot,y1n,-1,400);
    }
    if(s.enz){const f=sm(u*8)*(s.grow?1-sm((u-.88)/.12):1);
      const blob=(x,y)=>`<g opacity="${(f*.95).toFixed(2)}"><ellipse cx="${n1(x)}" cy="${n1(y)}" rx="27" ry="24" fill="${POL}" fill-opacity=".34" stroke="${POL}" stroke-width="2"/></g>`;
      if(s.bind&&!s.off){const q=s.grow?p:Math.sin(clock*9)*.06;
        out+=blob(X(Math.min(N-1,PL-.5+q)),O2-13)+blob(X(Math.max(s.mis?14:0,N-PL-.5-q)),O1+13);
        if(s.mis)out+=blob(X(Math.max(0,7.5-q)),O1+13)}
      else out+=blob(270+breathe(clock*.2,1)*16,s.open||!s.t?150:268)+blob(360+breathe(clock*.23,2)*16,s.open||!s.t?150:32)}
  }
  return out;
}
/* екі еселену: әр қос тізбектен екеуі шығады */
function grid(c,u){
  const cols=2**Math.floor(c/2),rows=2**Math.ceil(c/2),n=2**c,pc=2**Math.floor((c-1)/2),pr=2**Math.ceil((c-1)/2);
  const pos=(i,C,R)=>{const w=600/C,h=280/R,row=Math.floor(i/C),col=i%C;return {x:20+w*(col+.5),y:10+h*(row+.5),l:Math.min(500,w*.78)/2,g:Math.min(9,h*.17),s:Math.max(2.2,Math.min(5,h*.09))}};
  const k=sm(u/.6),born=sm((u-.45)/.45);let out='';
  for(let i=0;i<n;i++){
    const a=pos(i>>1,pc,pr),b=pos(i,cols,rows),up=i%2===0;
    const x=mix(a.x,b.x,k),l=mix(a.l,b.l,k),w=mix(a.s,b.s,k),yo=mix(a.y+(up?-a.g:a.g),b.y+(up?-b.g:b.g),k),yn=b.y+(up?b.g:-b.g);
    const old=i===0||i===n-1;
    out+=`<path d="M${n1(x-l)} ${n1(yo)}H${n1(x+l)}" stroke="${old?ORIG:NEW}" stroke-width="${n1(w)}" stroke-linecap="round"/><path d="M${n1(b.x-b.l)} ${n1(yn)}H${n1(b.x-b.l+2*b.l*born)}" stroke="${NEW}" stroke-width="${n1(w)}" stroke-linecap="round" opacity="${born.toFixed(2)}"/>`;
  }
  return out;
}

return {pcrFrame,grid,cl,sm,mix};
})();
