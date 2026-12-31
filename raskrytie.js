/* Раскрытие раздела «Одна папка»: подтемы листаются вбок, каждая подтема это папка. Внизу на папке крупно её имя,
   над ним отдельные карточки тем. Длинное название и вопрос видны только на открытой теме. Рисунки лежат в risunki.js */
let raskr={}; // p номер подтемы, t номер открытой темы
const imyaP=u=>nr(u.name.split(':')[0]);
const NAKLON=[-3.5,2.8,-2.1,4.2,-4.2,2.1,3.5,-2.8,1.4,-3.5,2.8], SKOS=[0,2,-1.4,1.4,-2,.7,2,-.7,1.4,-1.4,.7]; // карточки лежат чуть неровно
// Имя из трёх и более слов при лучшем переносе на две строки: сколько букв в длинной строке
const shirina=n=>{const c=n.split(' ');return c.length<3?0:Math.min(...c.slice(1).map((_,i)=>Math.max(c.slice(0,i+1).join(' ').length,c.slice(i+1).join(' ').length)))};
function karta(u,j){
  const q=dan(u,j), pod=+u.n.split('.')[1], at=`class="kt ${KRASKI[(j+pod)%8]}${q.n.length>15?' dl':''}${shirina(q.n)>11?' dd':''}${q.o?' est':''}" data-p="${u.n}" data-t="${j}" aria-label="${esc(q.t)}${q.o?', можно читать':''}" style="--u:${NAKLON[j%11]}deg;--sm:${SKOS[j%11]}px"`;
  const v=`<b>${esc(q.n).replace(/\S+-\S+/g,m=>m.length<10?m.replace(/-/g,'-\u2060'):m)}</b><span class="ris${q.kl}">${q.d}</span>`;
  return q.o?`<a href="#oblozhka-${q.o}" ${at}>${v}</a>`:`<button type="button" data-d="tema" ${at}>${v}</button>`;
}
/* Раскладка папки по месту на экране. Меры в сотых долях ширины. Три карточки в ряд, а если тем мало и экран высокий, две крупные.
   Ряды на низком экране заходят друг за друга, рисунок занимает то, что видно под именем */
function razlozhit(s){
  const e=app.clientWidth/100;
  for(const p of $$('.pole',s)){
    const st=p.parentElement, n=p.children.length, A=(st.clientHeight-$('h2',st).offsetHeight)/e-5.4; if(A<0)continue;
    const vid=[[3,26.9,41,46,31,21.5,10.6],[2,41.2,46,58,36,33,14]].map(([kol,sh,min,max,shag,ris,im])=>{
      const r=Math.ceil(n/kol), S=Math.max(shag,Math.min(max+2.6,A/r)), vk=Math.max(min,Math.min(max,S-2.2));
      return {kol,S,vk,ris,ri:Math.min(ris,S-im-5),vlez:r*S<=A+.5};
    }), v=vid[1].vlez&&vid[1].ri>vid[0].ri*1.15?vid[1]:vid[0];
    p.classList.toggle('dva',v.kol===2); for(const [k,x] of [['--sh',v.S],['--vk',v.vk],['--ri',v.ri],['--rm',v.ris]])p.style.setProperty(k,x.toFixed(2)+'cqw'); p.style.setProperty('--kol',v.kol);
  }
}

/* Экран раздела */
/* Крупное имя: одна, две или три строки, где буквы выйдут крупнее. data-v сколько высоты к ширине можно занять */
function stroki(t,k){ // самое ровное деление на k строк, после дефиса тоже можно перенести
  const c=t.split(/ |(?<=-)/), v=[]; if(c.length<k)return null; const s=a=>a.join(' ').replace(/- /g,'-');
  if(k===1)return [s(c)]; for(let i=1;i<=c.length-k+1;i++){const o=stroki(s(c.slice(i)),k-1); if(o)v.push([s(c.slice(0,i)),...o])}
  const d=a=>Math.max(...a.map(x=>x.length)); return v.sort((a,b)=>d(a)-d(b))[0]||null;
}
function krupno(e,sy,pre){
  kan.font='900 200px "Playfair Display",Didot,Georgia,serif'; let b=null;
  for(const k of [1,2,3]){const L=stroki(e.dataset.w,k); if(!L)break; const M=L.map(x=>kan.measureText(x)), w=Math.max(...M.map(m=>m.actualBoundingBoxLeft+m.actualBoundingBoxRight)), up=M[0].actualBoundingBoxAscent*sy, niz=M[k-1].actualBoundingBoxDescent*sy, h=up+niz+(k-1)*196*sy, m=Math.min(1,pre*w/h);
    if(!b||m/w>b.m/b.w*1.12)b={L,M,w,up,h,m,posl:M[k-1].actualBoundingBoxAscent*sy+niz}}
  const W=b.w/b.m; e.innerHTML=`<svg viewBox="0 ${-b.up} ${W} ${b.h}" aria-hidden="true">${b.L.map((x,i)=>`<text transform="translate(${b.M[i].actualBoundingBoxLeft} ${i*196*sy}) scale(1 ${sy})">${esc(x)}</text>`).join('')}</svg>`;
  return [b.h/W,b.posl/W];
}
const slova=k=>{for(const e of $$('[data-w]',k)){const [h,l]=krupno(e,+e.dataset.sy||1,+e.dataset.v||.46), s=e.parentElement.style; s.setProperty('--hw',h.toFixed(3));s.setProperty('--hl',l.toFixed(3))} vlez(k)};
function vPole(sv){ // у части рисунков детали выходят за поле 0–100: в раскрытой карточке поле берётся по самому рисунку
  const K=[0,0,100,100], N=sv.getScreenCTM().inverse();
  const ram=(g,x,y,w,h)=>{const m=N.multiply(g.getScreenCTM()), P=[[x,y],[x+w,y],[x,y+h],[x+w,y+h]], X=P.map(([a,b])=>m.a*a+m.c*b+m.e), Y=P.map(([a,b])=>m.b*a+m.d*b+m.f); return [Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]};
  for(const f of $$('path,circle,rect,ellipse,text',sv)){
    const q=f.getBBox(), c=getComputedStyle(f), t=c.stroke==='none'?0:parseFloat(c.strokeWidth)/2; if(!q.width&&!q.height)continue;
    let a=ram(f,q.x-t,q.y-t,q.width+t*2,q.height+t*2);
    for(let p=f.parentElement;p!==sv;p=p.parentElement)if(p.tagName==='svg'){const v=p.viewBox.baseVal, o=ram(p.parentElement,p.x.baseVal.value,p.y.baseVal.value,v.width,v.height); a=[Math.max(a[0],o[0]),Math.max(a[1],o[1]),Math.min(a[2],o[2]),Math.min(a[3],o[3])]} // обрезанная картинка считается по своему окну
    if(a[2]>a[0]&&a[3]>a[1]){K[0]=Math.min(K[0],a[0]);K[1]=Math.min(K[1],a[1]);K[2]=Math.max(K[2],a[2]);K[3]=Math.max(K[3],a[3])}
  }
  if(K[0]<-.5||K[1]<-.5||K[2]>100.5||K[3]>100.5)sv.setAttribute('viewBox',[K[0],K[1],K[2]-K[0],K[3]-K[1]].map(x=>x.toFixed(1)).join(' '));
}
function umestit(o){ // открытая тема видна целиком: сначала уступает рисунок, потом понемногу мельчает остальное
  const r=$('.om .ris',o), mera=n=>{r.style.width=r.style.height=n?n+'px':''};
  for(const [k,min] of [['',120],['tesn',104],['tesn tes2',84]]){
    o.classList.remove('tesn','tes2'); if(k)o.classList.add(...k.split(' ')); mera(0); const y=o.scrollHeight-o.clientHeight; if(y<=0)return;
    const n=r.offsetHeight-y-1; mera(Math.max(min,n)); if(n>=min)return;
  }
}
/* Мелкое имя: не больше --lin строк и не шире своего места, иначе буквы понемногу уменьшаются */
function vlez(k){
  const V=$$('.kt b',k), r=document.createRange(), strok=new Map(); let L=V; for(const b of L)b.style.fontSize='';
  for(let i=0;i<10&&L.length;i++){
    const P=L.map(b=>{const c=getComputedStyle(b); if(!b.offsetWidth)return 0; r.selectNodeContents(b); const f=parseFloat(c.fontSize), W=b.scrollWidth-b.clientWidth, H=b.scrollHeight-b.clientHeight, L=[...r.getClientRects()], vd=Math.max(...L.map(x=>x.width))-b.clientWidth+parseFloat(c.paddingLeft)+parseFloat(c.paddingRight); // поперёк строки буквы сами выступают за неё на пятую часть
      strok.set(b,L.length); return vd>1.8||W>f*.2&&c.whiteSpace==='nowrap'||H>f*.34||L.length>(+c.getPropertyValue('--lin')||2)?f*.94:0});
    L.forEach((b,j)=>{if(P[j])b.style.fontSize=P[j].toFixed(2)+'px'}); L=L.filter((_,j)=>P[j]);
  }
  for(const [b,n] of strok)b.parentElement.style.setProperty('--ln',n); // сколько строк заняло имя, рисунок берёт остальное
}
function raskrytie(r,s,podt){
  if(podt)raskr={p:podt}; if(!r.sub.some(u=>u.n===raskr.p))raskr={p:r.sub[0].n};
  s.className=`ekran prok nz pap${s.classList.contains('on')?' on':''}`; s.style.background=''; s.scrollTop=0;
  s.innerHTML=`<header class="nh"><div class="verh"><a href="#plan">‹\u00a0Весь план</a>${knProba}</div><h1 class="zag rz" tabindex="-1">${vp(r)}</h1>
  <div class="pag">${r.sub.map((u,i)=>`<button type="button" class="${KRASKI[i%8]}" data-d="str" data-p="${u.n}" aria-label="${esc(u.name)}"></button>`).join('')}</div></header>
  <div class="lenta">${r.sub.map((u,i)=>`<section class="str ${KRASKI[i%8]}" data-p="${u.n}"><h2 tabindex="-1">${imyaP(u)}</h2><div class="pole">${u.topics.map((_,j)=>karta(u,j)).join('')}</div></section>`).join('')}</div>`;
  const l=$('.lenta',s); vpisat(); razlozhit(s); slova(s); tekPodt(s,raskr.p); naStr(raskr.p,1); l.addEventListener('scroll',()=>sledit(l),{passive:true}); for(const x of ['touchstart','wheel','pointerdown'])l.addEventListener(x,()=>{if(edet)stoy(l)},{passive:true});
  if(raskr.t!=null)otkrytTemu(raskr.p,raskr.t,1);
}
function naStr(p,srazu){
  const l=$('#e-raz .lenta'), e=l&&$(`.str[data-p="${p}"]`,l); if(!e)return;
  const x=Math.max(0,Math.min(l.scrollWidth-l.clientWidth,e.offsetWidth>l.clientWidth?e.offsetLeft:e.offsetLeft-(l.clientWidth-e.offsetWidth)/2)), t=srazu||tiho();
  stoy(l); if(t){l.scrollTo({left:x,behavior:'instant'});return}
  const a=l.scrollLeft, t0=performance.now(), f=T=>{const k=Math.max(0,Math.min(1,(T-t0)/360)); l.scrollLeft=a+(x-a)*(1-Math.pow(1-k,3)); if(k<1)edet=requestAnimationFrame(f);else stoy(l)};
  tekPodt(l.closest('.ekran'),p); l.style.scrollSnapType='none'; edet=requestAnimationFrame(f);
}
let kadr=0, edet=0; // edet кадр собственного листания: встроенное вместе с прилипанием проскакивает мимо
function stoy(l){cancelAnimationFrame(edet);edet=0;l.style.scrollSnapType=''}
function sledit(l){if(edet)return; cancelAnimationFrame(kadr);kadr=requestAnimationFrame(()=>{
  const c=l.scrollLeft+l.clientWidth/2; let b=null,m=1e9; for(const e of $$('.str',l)){const d=Math.max(0,Math.abs(e.offsetLeft+e.offsetWidth/2-c)-e.offsetWidth/2); if(d<m){m=d;b=e}}
  if(b&&raskr.t==null)tekPodt(l.closest('.ekran'),b.dataset.p)})}
function tekPodt(s,p){
  if(raskr.p!==p)raskr={p}; const b=$$('.pag button',s);
  for(const x of b){const on=x.dataset.p===p; on?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'); if(on){s.classList.remove(...KRASKI);s.classList.add(x.classList[0])}}
  $$('.str',s).forEach(x=>x.classList.toggle('tek',x.dataset.p===p));
}
function naTemu(b){
  const p=b.dataset.p, a=b.getBoundingClientRect(), g=app.getBoundingClientRect(), vid=Math.min(a.right,g.right)-Math.max(a.left,g.left);
  if(p!==raskr.p&&vid<a.width*.6){naStr(p);return} // выглянувший край соседней подтемы сначала листает к ней
  otkrytTemu(p,+b.dataset.t);
}
function otkrytTemu(p,t,srazu){
  const s=$('#e-raz'), u=D.razdely[+p.split('.')[0]-1].sub.find(x=>x.n===p), k=$(`.kt[data-p="${p}"][data-t="${t}"]`,s); if(!u||!k)return;
  const q=dan(u,t), kr=[...k.classList].find(c=>/^k-/.test(c));
  if(raskr.p!==p)tekPodt(s,p); raskr={p,t}; $('.ot',s)?.remove();
  s.insertAdjacentHTML('beforeend',`<div class="ot ${kr}" role="group" aria-label="${esc(q.t)}"><button type="button" class="oz" data-d="tema-zakr">‹\u00a0${imyaP(u)}</button>
  <div class="ol"><div class="om"><i class="d1"></i><i class="d2"></i><h2 class="w" tabindex="-1" data-w="${esc(q.n)}" aria-label="${esc(q.n)}"></h2><span class="ris">${$('.ris',k).innerHTML}</span></div>
  <div class="ox">${q.ost?`<p class="o1">${nr(esc(q.ost))}</p>`:''}<p class="o2">${nr(zagl(u.ask))}?</p><div class="o3"><span>Статьи пока нет</span><button type="button" class="btn" data-d="mysl" data-o="${esc(q.t)}">Записать мысль</button></div></div></div><i class="d3 ${KRASKI[(+p.split('.')[1]-1)%8]}${u.name.split(':')[0].length>28?' dm':''}" data-im="${esc(u.name.split(':')[0])}"></i></div>`);
  const o=$('.ot',s), m=$('.om',o); slova(o); const zn=$('.om .ris>svg',o); if(zn)vPole(zn); umestit(o); for(const x of $$('.nh,.lenta',s))x.inert=true;
  if(srazu)return; $('h2',o).focus({preventScroll:true}); if(tiho()){o.animate([{opacity:0},{opacity:1}],200);return}
  const a=k.getBoundingClientRect(), b=m.getBoundingClientRect(), c=getComputedStyle(m).transform, M=a.width/b.width; o.classList.add('idet');
  o.animate([{opacity:0},{opacity:1}],{duration:170,easing:'ease-out'});
  m.animate([{transformOrigin:'0 0',transform:`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${M})`},{transformOrigin:'0 0',transform:c==='none'?'none':c}],{duration:430,easing:PL}).finished.catch(()=>{}).then(()=>o.classList.remove('idet'));
}
function zakrytTemu(srazu){
  if(raskr.iz&&!srazu){location.hash=raskr.iz;return} // тему открыли из маршрута, туда и вернёмся
  const s=$('#e-raz'), o=$('.ot',s), t=raskr.t; raskr.t=null; for(const x of $$('.nh,.lenta',s))x.inert=false; if(!o)return;
  const f=()=>o.remove(); srazu?f():o.animate([{opacity:1},{opacity:0,transform:tiho()?'none':'scale(.94)'}],{duration:170,easing:'ease-in'}).finished.then(f,f);
  if(!srazu)$(`.kt[data-p="${raskr.p}"][data-t="${t}"]`,s)?.focus({preventScroll:true});
}
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||document.querySelector('dialog[open]')||!$('#e-raz.on.nz'))return; if(raskr.t!=null)zakrytTemu()});
